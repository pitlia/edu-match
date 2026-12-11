<?php

namespace App\Http\Controllers;

use App\Models\Assessment;
use App\Models\Criterion;
use App\Models\Major;
use App\Models\Registration;
use App\Models\RiasecQuestion;
use App\Services\SmarterSpkService;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class EduMatchController extends Controller
{
    protected SmarterSpkService $spkService;

    public function __construct(SmarterSpkService $spkService)
    {
        $this->spkService = $spkService;
    }

    /**
     * Dashboard / Halaman Utama EduMatch PPDB
     */
    public function index(): Response
    {
        $majors = Major::with('criteriaWeights.criterion')->get();
        $totalQuota = $majors->sum('quota');
        $totalEnrolled = $majors->sum('enrolled_count');
        $recentAssessmentsCount = Assessment::count();

        return Inertia::render('Dashboard', [
            'majors' => $majors,
            'stats' => [
                'total_quota' => $totalQuota,
                'total_enrolled' => $totalEnrolled,
                'remaining_quota' => max(0, $totalQuota - $totalEnrolled),
                'assessments_count' => $recentAssessmentsCount,
            ],
        ]);
    }

    /**
     * Halaman Tes Penjurusan (SPK SMARTER)
     */
    public function assessment(): Response
    {
        $criteria = Criterion::all();
        $majors = Major::all(['id', 'code', 'name', 'badge_color']);

        // Bank Butir Instrumen RIASEC Dinamis dari Database
        $riasecQuestions = RiasecQuestion::where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn ($q) => [
                'id' => $q->code,
                'category' => $q->category,
                'text' => $q->text,
            ])
            ->values();

        return Inertia::render('Assessment', [
            'criteria' => $criteria,
            'majors' => $majors,
            'riasecQuestions' => $riasecQuestions,
        ]);
    }

    /**
     * Proses Hitung SPK SMARTER
     */
    public function storeAssessment(Request $request)
    {
        $validated = $request->validate([
            'student_name' => 'required|string|max:100',
            'student_nisn' => 'nullable|string|max:20',
            'phone' => 'nullable|string|max:20',
            'academic' => 'required|array',
            'academic.MAT' => 'required|numeric|min:0|max:100',
            'academic.IPA' => 'required|numeric|min:0|max:100',
            'academic.BIND' => 'required|numeric|min:0|max:100',
            'academic.BING' => 'required|numeric|min:0|max:100',
            'riasec_answers' => 'required|array',
        ]);

        // Hitung skor kategori RIASEC dari jawaban 1-5 (skala Likert) dikonversi ke skala 0-100
        $riasecSums = [
            'RIASEC_R' => ['sum' => 0, 'count' => 0],
            'RIASEC_I' => ['sum' => 0, 'count' => 0],
            'RIASEC_A' => ['sum' => 0, 'count' => 0],
            'RIASEC_S' => ['sum' => 0, 'count' => 0],
            'RIASEC_E' => ['sum' => 0, 'count' => 0],
            'RIASEC_C' => ['sum' => 0, 'count' => 0],
        ];

        foreach ($validated['riasec_answers'] as $qId => $item) {
            $cat = $item['category'] ?? null;
            $val = (float)($item['value'] ?? 3); // 1 to 5
            if (isset($riasecSums[$cat])) {
                $riasecSums[$cat]['sum'] += $val;
                $riasecSums[$cat]['count'] += 1;
            }
        }

        $criteriaValues = [
            'MAT' => (float)$validated['academic']['MAT'],
            'IPA' => (float)$validated['academic']['IPA'],
            'BIND' => (float)$validated['academic']['BIND'],
            'BING' => (float)$validated['academic']['BING'],
        ];

        foreach ($riasecSums as $cat => $data) {
            if ($data['count'] > 0) {
                // Konversi rata-rata Likert (1 - 5) ke skala 0 - 100: ((avg - 1) / 4) * 100
                $avg = $data['sum'] / $data['count'];
                $criteriaValues[$cat] = round((($avg - 1) / 4) * 100, 2);
            } else {
                $criteriaValues[$cat] = 50.0;
            }
        }

        // Eksekusi SPK SMARTER Multi-Profil
        $spkResult = $this->spkService->evaluate($criteriaValues);

        $assessment = Assessment::create([
            'session_id' => Str::uuid()->toString(),
            'student_name' => $validated['student_name'],
            'student_nisn' => $validated['student_nisn'],
            'phone' => $validated['phone'],
            'academic_scores' => $validated['academic'],
            'riasec_answers' => $validated['riasec_answers'],
            'criteria_values' => $criteriaValues,
            'results' => $spkResult,
            'recommended_major_id' => $spkResult['primary_recommendation']['major_id'] ?? null,
            'alternative_major_id' => $spkResult['alternative_recommendation']['major_id'] ?? null,
        ]);

        return redirect()->route('assessment.result', ['id' => $assessment->id]);
    }

    /**
     * Halaman Hasil Rekomendasi Tes
     */
    public function result(int $id): Response
    {
        $assessment = Assessment::with(['recommendedMajor', 'alternativeMajor'])->findOrFail($id);
        $majors = Major::all()->keyBy('id');

        return Inertia::render('Result', [
            'assessment' => $assessment,
            'majors' => $majors,
        ]);
    }

    /**
     * Katalog Jurusan (Profil 4 Kejuruan)
     */
    public function majorsCatalog(): Response
    {
        $majors = Major::with('criteriaWeights.criterion')->get();

        return Inertia::render('Majors', [
            'majors' => $majors,
        ]);
    }

    /**
     * Form Pendaftaran PPDB Siswa Baru
     */
    public function registerForm(Request $request): Response
    {
        $assessmentId = $request->query('assessment_id');
        $selectedMajorId = $request->query('major_id');
        $assessment = $assessmentId ? Assessment::find($assessmentId) : null;
        $majors = Major::all();

        return Inertia::render('Register', [
            'assessment' => $assessment,
            'majors' => $majors,
            'selectedMajorId' => $selectedMajorId ? (int) $selectedMajorId : null,
        ]);
    }

    /**
     * Simpan Pendaftaran PPDB
     */
    public function storeRegistration(Request $request)
    {
        $request->merge([
            'nisn' => trim((string) $request->input('nisn')),
        ]);

        $validated = $request->validate([
            'assessment_id' => 'nullable|exists:assessments,id',
            'full_name' => 'required|string|max:100',
            'nisn' => 'required|string|max:20|unique:registrations,nisn',
            'email' => 'nullable|email|max:100',
            'phone' => 'required|string|max:20',
            'origin_school' => 'required|string|max:100',
            'first_choice_major_id' => 'required|exists:majors,id',
            'second_choice_major_id' => 'nullable|exists:majors,id',
            'documents' => 'nullable|array',
            'kk_file' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
            'ijazah_file' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
            'pasfoto_file' => 'nullable|file|mimes:jpg,jpeg,png|max:2048',
            'notes' => 'nullable|string',
        ], [
            'nisn.unique' => 'NISN ini sudah terdaftar sebelumnya. Satu siswa hanya dapat mendaftar satu kali.',
        ]);

        $regNumber = 'PPDB-' . date('Y') . '-' . strtoupper(Str::random(6));

        $storedDocuments = $validated['documents'] ?? [];
        foreach (['kk_file' => 'kartu_keluarga', 'ijazah_file' => 'ijazah_skl', 'pasfoto_file' => 'pasfoto'] as $inputKey => $docKey) {
            if ($request->hasFile($inputKey)) {
                $file = $request->file($inputKey);
                $storedPath = $file->store('ppdb-documents', 'public');
                $storedDocuments[$docKey] = [
                    'original_name' => $file->getClientOriginalName(),
                    'path' => $storedPath,
                    'url' => '/storage/' . $storedPath,
                ];
            }
        }

        $registration = Registration::create([
            'registration_number' => $regNumber,
            'assessment_id' => $validated['assessment_id'] ?? null,
            'full_name' => $validated['full_name'],
            'nisn' => $validated['nisn'],
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'],
            'origin_school' => $validated['origin_school'],
            'first_choice_major_id' => $validated['first_choice_major_id'],
            'second_choice_major_id' => $validated['second_choice_major_id'] ?? null,
            'documents' => !empty($storedDocuments) ? $storedDocuments : null,
            'notes' => $validated['notes'] ?? null,
            'status' => 'submitted',
        ]);

        // Perbarui jumlah terdaftar di jurusan pilihan pertama jika kuota masih ada
        $firstMajor = Major::find($validated['first_choice_major_id']);
        if ($firstMajor && !$firstMajor->is_full) {
            $firstMajor->increment('enrolled_count');
        }

        return redirect()->route('registration.proof', ['number' => $registration->registration_number]);
    }

    /**
     * Bukti Tanda Terima Pendaftaran PPDB
     */
    public function registrationProof(string $number): Response
    {
        $registration = Registration::with(['firstChoiceMajor', 'secondChoiceMajor', 'assessment'])
            ->where('registration_number', $number)
            ->firstOrFail();

        return Inertia::render('RegistrationProof', [
            'registration' => $registration,
        ]);
    }
}
