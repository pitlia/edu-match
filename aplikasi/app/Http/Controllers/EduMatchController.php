<?php

namespace App\Http\Controllers;

use App\Models\Assessment;
use App\Models\Criterion;
use App\Models\GroundTruthSample;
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
        $assessment = $assessmentId ? Assessment::find($assessmentId) : null;
        $majors = Major::all();

        return Inertia::render('Register', [
            'assessment' => $assessment,
            'majors' => $majors,
        ]);
    }

    /**
     * Simpan Pendaftaran PPDB
     */
    public function storeRegistration(Request $request)
    {
        $validated = $request->validate([
            'assessment_id' => 'nullable|exists:assessments,id',
            'full_name' => 'required|string|max:100',
            'nisn' => 'required|string|max:20',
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

    /**
     * Laboratorium Validasi Ground Truth & Analisis Sensitivitas (Modul Khusus TA)
     */
    public function simulation(): Response
    {
        $majors = Major::with('criteriaWeights.criterion')->get();
        $criteria = Criterion::all();

        // Dataset Ground Truth Dinamis dari Database
        $groundTruthSamples = GroundTruthSample::orderBy('id')->get();

        $evaluatedSamples = [];
        $correctPredictions = 0;
        $spearmanScores = [];
        $stableTopChoiceCount = 0;

        foreach ($groundTruthSamples as $sample) {
            $scores = $sample->scores ?? [];
            $eval = $this->spkService->evaluate($scores);
            $predictedMajor = $eval['primary_recommendation']['code'] ?? null;
            $isMatch = ($predictedMajor === $sample->actual_major_code);
            if ($isMatch) {
                $correctPredictions++;
            }

            // Uji sensitivitas nyata: perturbasi skor ±5% lalu ukur korelasi Spearman & kestabilan peringkat #1
            $perturbedScores = [];
            foreach ($scores as $code => $score) {
                $delta = str_starts_with($code, 'RIASEC_') ? 0.95 : 1.05;
                $perturbedScores[$code] = min(100, max(0, round($score * $delta, 2)));
            }
            $perturbedEval = $this->spkService->evaluate($perturbedScores);

            $baseRanks = [];
            foreach ($eval['ranking'] as $item) {
                $baseRanks[$item['code']] = $item['rank'];
            }
            $perturbedRanks = [];
            foreach ($perturbedEval['ranking'] as $item) {
                $perturbedRanks[$item['code']] = $item['rank'];
            }

            $spearmanScores[] = $this->spkService->calculateSpearman($baseRanks, $perturbedRanks);
            if (($perturbedEval['primary_recommendation']['code'] ?? null) === $predictedMajor) {
                $stableTopChoiceCount++;
            }

            $evaluatedSamples[] = [
                'id' => $sample->id,
                'name' => $sample->student_name,
                'actual' => $sample->actual_major_code,
                'predicted' => $predictedMajor,
                'is_match' => $isMatch,
                'percentage' => $eval['primary_recommendation']['percentage'] ?? 0,
                'ranking' => $eval['ranking'],
            ];
        }

        $total = $groundTruthSamples->count();
        $accuracy = $total > 0 ? round(($correctPredictions / $total) * 100, 2) : 0;
        $spearmanAvg = count($spearmanScores) > 0
            ? round(array_sum($spearmanScores) / count($spearmanScores), 4)
            : 0;
        $rankReversalResist = $total > 0
            ? round(($stableTopChoiceCount / $total) * 100, 2)
            : 0;

        return Inertia::render('Simulation', [
            'majors' => $majors,
            'criteria' => $criteria,
            'samples' => $evaluatedSamples,
            'metrics' => [
                'total_samples' => $total,
                'correct_predictions' => $correctPredictions,
                'accuracy' => $accuracy,
                'spearman_avg' => $spearmanAvg,
                'rank_reversal_resist' => $rankReversalResist,
            ],
        ]);
    }

    /**
     * Import Dataset Ground Truth dari file CSV
     */
    public function importGroundTruthCsv(Request $request)
    {
        $request->validate([
            'csv_file' => 'required|file|mimes:csv,txt|max:2048',
            'replace_existing' => 'nullable|boolean',
        ]);

        $file = $request->file('csv_file');
        $handle = fopen($file->getRealPath(), 'r');
        if (!$handle) {
            return back()->withErrors(['csv_file' => 'File CSV tidak dapat dibaca.']);
        }

        $header = fgetcsv($handle);
        if (!$header) {
            fclose($handle);
            return back()->withErrors(['csv_file' => 'File CSV kosong.']);
        }

        $normalizedHeader = array_map(fn ($col) => trim(preg_replace('/^\xEF\xBB\xBF/', '', (string) $col)), $header);
        $scoreKeys = ['MAT', 'IPA', 'BIND', 'BING', 'RIASEC_R', 'RIASEC_I', 'RIASEC_A', 'RIASEC_S', 'RIASEC_E', 'RIASEC_C'];

        $rowsToInsert = [];
        while (($row = fgetcsv($handle)) !== false) {
            if (count($row) !== count($normalizedHeader)) {
                continue;
            }
            $assoc = array_combine($normalizedHeader, $row);
            $name = trim((string) ($assoc['student_name'] ?? $assoc['nama'] ?? ''));
            $actual = strtoupper(trim((string) ($assoc['actual_major_code'] ?? $assoc['actual_major'] ?? $assoc['jurusan'] ?? '')));
            if ($name === '' || $actual === '') {
                continue;
            }

            $scores = [];
            foreach ($scoreKeys as $key) {
                $scores[$key] = isset($assoc[$key]) ? max(0, min(100, (float) $assoc[$key])) : 50.0;
            }

            $rowsToInsert[] = [
                'student_name' => $name,
                'actual_major_code' => $actual,
                'scores' => $scores,
            ];
        }
        fclose($handle);

        if (empty($rowsToInsert)) {
            return back()->withErrors(['csv_file' => 'Tidak ada baris valid ditemukan. Pastikan kolom student_name, actual_major_code, dan skor kriteria sesuai.']);
        }

        if ($request->boolean('replace_existing')) {
            GroundTruthSample::truncate();
        }

        foreach ($rowsToInsert as $item) {
            GroundTruthSample::updateOrCreate(
                ['student_name' => $item['student_name']],
                [
                    'actual_major_code' => $item['actual_major_code'],
                    'scores' => $item['scores'],
                ]
            );
        }

        return back()->with('success', count($rowsToInsert) . ' sampel ground truth berhasil diimpor.');
    }

    /**
     * Hapus satu sampel Ground Truth
     */
    public function deleteGroundTruthSample(int $id)
    {
        GroundTruthSample::findOrFail($id)->delete();

        return back()->with('success', 'Sampel ground truth berhasil dihapus.');
    }
}
