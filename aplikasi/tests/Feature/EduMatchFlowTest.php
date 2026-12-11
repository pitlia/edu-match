<?php

namespace Tests\Feature;

use App\Models\Criterion;
use App\Models\Major;
use App\Models\Registration;
use App\Models\User;
use Database\Seeders\EduMatchSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class EduMatchFlowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(EduMatchSeeder::class);
    }

    public function test_dashboard_page_loads_successfully(): void
    {
        $response = $this->get('/');
        $response->assertStatus(200);
    }

    public function test_assessment_page_loads_successfully(): void
    {
        $response = $this->get('/tes-penjurusan');
        $response->assertStatus(200);
    }

    public function test_submit_assessment_computes_smarter_and_redirects(): void
    {
        $payload = [
            'student_name' => 'Budi Santoso',
            'student_nisn' => '0098765432',
            'phone' => '081299998888',
            'academic' => [
                'MAT' => 95,
                'IPA' => 88,
                'BIND' => 80,
                'BING' => 85,
            ],
            'riasec_answers' => [
                'q_i1' => ['category' => 'RIASEC_I', 'value' => 5],
                'q_i2' => ['category' => 'RIASEC_I', 'value' => 5],
                'q_c1' => ['category' => 'RIASEC_C', 'value' => 5],
            ],
        ];

        $response = $this->post('/tes-penjurusan', $payload);
        $response->assertStatus(302);

        $this->assertDatabaseHas('assessments', [
            'student_name' => 'Budi Santoso',
        ]);
    }

    public function test_registration_flow_and_proof_generation(): void
    {
        $major = Major::first();

        $payload = [
            'full_name' => 'Siti Aisyah',
            'nisn' => '0011223344',
            'email' => 'siti@example.com',
            'phone' => '081300001111',
            'origin_school' => 'SMPN 2 Karanganyar',
            'first_choice_major_id' => $major->id,
        ];

        $response = $this->post('/pendaftaran', $payload);
        $response->assertStatus(302);

        $this->assertDatabaseHas('registrations', [
            'full_name' => 'Siti Aisyah',
            'nisn' => '0011223344',
        ]);
    }

    public function test_simulation_lab_loads_successfully(): void
    {
        $response = $this->get('/validasi-ta');
        $response->assertStatus(200);
    }

    public function test_registration_stores_uploaded_document_physically(): void
    {
        Storage::fake('public');
        $major = Major::first();
        $kkFile = UploadedFile::fake()->create('kartu_keluarga.pdf', 120, 'application/pdf');

        $response = $this->post('/pendaftaran', [
            'full_name' => 'Rina Kartika',
            'nisn' => '0055667788',
            'phone' => '081234567899',
            'origin_school' => 'SMPN 3 Surakarta',
            'first_choice_major_id' => $major->id,
            'kk_file' => $kkFile,
        ]);

        $response->assertStatus(302);
        $registration = Registration::where('nisn', '0055667788')->firstOrFail();
        $this->assertNotNull($registration->documents['kartu_keluarga']['path'] ?? null);
        Storage::disk('public')->assertExists($registration->documents['kartu_keluarga']['path']);
    }

    public function test_ground_truth_csv_import_adds_samples_to_database(): void
    {
        $csvContent = "student_name,actual_major_code,MAT,IPA,BIND,BING,RIASEC_R,RIASEC_I,RIASEC_A,RIASEC_S,RIASEC_E,RIASEC_C\n";
        $csvContent .= "Nadia Putri,DKV,72,66,88,90,40,70,95,75,68,72\n";
        $csvFile = UploadedFile::fake()->createWithContent('samples.csv', $csvContent);

        $response = $this->post('/validasi-ta/import-csv', [
            'csv_file' => $csvFile,
        ]);

        $response->assertStatus(302);
        $this->assertDatabaseHas('ground_truth_samples', [
            'student_name' => 'Nadia Putri',
            'actual_major_code' => 'DKV',
        ]);
    }

    public function test_admin_routes_require_authentication_and_allow_crud(): void
    {
        $this->get('/admin')->assertRedirect('/login');

        $admin = User::where('email', 'admin@edumatch.sch.id')->firstOrFail();
        $this->actingAs($admin)->get('/admin')->assertStatus(200);

        $major = Major::firstOrFail();
        $this->actingAs($admin)->put("/admin/majors/{$major->id}", [
            'name' => $major->name,
            'quota' => 80,
            'enrolled_count' => $major->enrolled_count,
            'description' => $major->description,
        ])->assertStatus(302);
        $this->assertDatabaseHas('majors', ['id' => $major->id, 'quota' => 80]);

        $criteriaIds = Criterion::orderBy('id')->pluck('id')->all();
        $this->actingAs($admin)->put("/admin/majors/{$major->id}/weights", [
            'ordered_criteria_ids' => $criteriaIds,
        ])->assertStatus(302);

        $this->actingAs($admin)->post('/admin/questions', [
            'category' => 'RIASEC_I',
            'text' => 'Saya senang menganalisis pola data dalam penelitian.',
        ])->assertStatus(302);
        $this->assertDatabaseHas('riasec_questions', [
            'text' => 'Saya senang menganalisis pola data dalam penelitian.',
        ]);
    }
}
