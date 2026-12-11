<?php

namespace App\Http\Controllers;

use App\Models\Criterion;
use App\Models\Major;
use App\Models\MajorCriteriaWeight;
use App\Models\Registration;
use App\Models\RiasecQuestion;
use App\Services\SmarterSpkService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    public function __construct(protected SmarterSpkService $spkService)
    {
    }

    public function dashboard(): Response
    {
        $majors = Major::with(['criteriaWeights.criterion'])->orderBy('id')->get();
        $criteria = Criterion::orderBy('id')->get();
        $questions = RiasecQuestion::orderBy('sort_order')->orderBy('id')->get();
        $registrations = Registration::with(['firstChoiceMajor', 'secondChoiceMajor'])
            ->latest()
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'majors' => $majors,
            'criteria' => $criteria,
            'questions' => $questions,
            'registrations' => $registrations,
        ]);
    }

    public function updateMajor(Request $request, Major $major): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:120',
            'quota' => 'required|integer|min:1|max:1000',
            'enrolled_count' => 'required|integer|min:0|max:1000',
            'description' => 'required|string',
        ]);

        $major->update($validated);

        return back()->with('success', "Data jurusan {$major->code} berhasil diperbarui.");
    }

    public function updateMajorWeights(Request $request, Major $major): RedirectResponse
    {
        $validated = $request->validate([
            'ordered_criteria_ids' => 'required|array|min:1',
            'ordered_criteria_ids.*' => 'required|integer|exists:criteria,id',
        ]);

        $orderedIds = array_values(array_unique($validated['ordered_criteria_ids']));
        $rocWeights = $this->spkService->calculateRocWeights(count($orderedIds));

        foreach ($orderedIds as $index => $criteriaId) {
            $rankOrder = $index + 1;
            MajorCriteriaWeight::updateOrCreate(
                [
                    'major_id' => $major->id,
                    'criteria_id' => $criteriaId,
                ],
                [
                    'rank_order' => $rankOrder,
                    'roc_weight' => $rocWeights[$rankOrder] ?? 0.0,
                ]
            );
        }

        return back()->with('success', "Urutan prioritas dan bobot ROC untuk {$major->code} berhasil dihitung ulang.");
    }

    public function storeQuestion(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'category' => 'required|in:RIASEC_R,RIASEC_I,RIASEC_A,RIASEC_S,RIASEC_E,RIASEC_C',
            'text' => 'required|string|max:500',
        ]);

        $nextOrder = ((int) RiasecQuestion::max('sort_order')) + 1;
        $shortCat = strtolower(substr($validated['category'], -1));
        $code = 'q_' . $shortCat . '_' . Str::lower(Str::random(4));

        RiasecQuestion::create([
            'code' => $code,
            'category' => $validated['category'],
            'text' => $validated['text'],
            'sort_order' => $nextOrder,
            'is_active' => true,
        ]);

        return back()->with('success', 'Pertanyaan RIASEC baru berhasil ditambahkan.');
    }

    public function deleteQuestion(RiasecQuestion $question): RedirectResponse
    {
        $question->delete();

        return back()->with('success', 'Pertanyaan RIASEC berhasil dihapus.');
    }

    public function updateRegistrationStatus(Request $request, Registration $registration): RedirectResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:draft,submitted,verified,accepted,rejected',
        ]);

        $registration->update(['status' => $validated['status']]);

        return back()->with('success', "Status pendaftaran {$registration->registration_number} diperbarui menjadi {$validated['status']}.");
    }
}
