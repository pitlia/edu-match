<?php

namespace Tests\Feature;

use App\Models\Major;
use App\Models\Registration;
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

    public function test_duplicate_nisn_registration_is_rejected(): void
    {
        $major = Major::firstOrFail();
        $initialEnrolled = $major->enrolled_count;

        $payload = [
            'full_name' => 'Siti Aisyah',
            'nisn' => '0011223344',
            'phone' => '081300001111',
            'origin_school' => 'SMPN 2 Karanganyar',
            'first_choice_major_id' => $major->id,
        ];

        $this->post('/pendaftaran', $payload)->assertStatus(302);

        $duplicateResponse = $this->from('/pendaftaran')->post('/pendaftaran', [
            ...$payload,
            'full_name' => 'Siti Aisyah Duplikat',
            'nisn' => ' 0011223344 ',
        ]);

        $duplicateResponse->assertRedirect('/pendaftaran');
        $duplicateResponse->assertSessionHasErrors('nisn');
        $this->assertDatabaseCount('registrations', 1);
        $this->assertEquals($initialEnrolled + 1, $major->fresh()->enrolled_count);
    }
}
