<?php

namespace Database\Seeders;

use App\Models\Criterion;
use App\Models\GroundTruthSample;
use App\Models\Major;
use App\Models\MajorCriteriaWeight;
use App\Models\RiasecQuestion;
use App\Models\User;
use App\Services\SmarterSpkService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class EduMatchSeeder extends Seeder
{
    public function run(): void
    {
        $spkService = new SmarterSpkService();

        // 1. Majors
        $majorsData = [
            [
                'code' => 'RPL',
                'name' => 'Rekayasa Perangkat Lunak',
                'description' => 'Fokus pada pengembangan aplikasi web, mobile, sistem komputasi awan, dan rekayasa kecerdasan buatan terapan.',
                'quota' => 72,
                'enrolled_count' => 48,
                'badge_color' => 'indigo',
                'icon' => 'Code2',
                'facilities' => [
                    'Laboratorium iMac & PC High-End',
                    'Akses Cloud Server & High-Speed Internet',
                    'Dev Studio & Co-Working Space',
                    'Perangkat VR/AR Development Kit',
                ],
                'career_prospects' => [
                    'Fullstack Web Developer',
                    'Mobile Application Developer (Flutter/React Native)',
                    'Software Quality Assurance (QA)',
                    'Database Administrator & DevOps Junior',
                ],
            ],
            [
                'code' => 'DKV',
                'name' => 'Desain Komunikasi Visual (Multimedia)',
                'description' => 'Mempelajari perancangan identitas visual, ilustrasi digital, videografi, motion graphics, dan UI/UX interaktif.',
                'quota' => 72,
                'enrolled_count' => 65,
                'badge_color' => 'purple',
                'icon' => 'Palette',
                'facilities' => [
                    'Studio Fotografi & Green Screen',
                    'Drawing Tablet Wacom & Display Display Pen',
                    'Laboratorium Rendering Video & 3D Animation',
                    'Audio Recording & Dubbing Booth',
                ],
                'career_prospects' => [
                    'UI/UX Designer & Product Designer',
                    'Motion Designer & Video Editor',
                    '2D/3D Digital Illustrator',
                    'Creative Director & Content Creator',
                ],
            ],
            [
                'code' => 'TB',
                'name' => 'Tata Busana (Fashion Design)',
                'description' => 'Menghasilkan perancang busana profesional, penguasaan pola digital, teknik draping, tekstil, dan industri busana siap pakai.',
                'quota' => 36,
                'enrolled_count' => 20,
                'badge_color' => 'rose',
                'icon' => 'Scissors',
                'facilities' => [
                    'Workshop Jahit Industri & Mesin Digital',
                    'Studio Pola & Manekin Standar Internasional',
                    'Ruang Catwalk & Pameran Busana',
                    'Laboratorium Sablon & Pewarnaan Tekstil',
                ],
                'career_prospects' => [
                    'Fashion Designer & Stylist',
                    'Pattern Maker & Production Supervisor',
                    'Wirausaha Butik & Clothing Line',
                    'Costume Designer Perfilman',
                ],
            ],
            [
                'code' => 'ATPH',
                'name' => 'Agribisnis Tanaman Perkebunan & Hortikultura',
                'description' => 'Teknologi pertanian modern, smart farming berbasis IoT, budidaya hidroponik, bioteknologi tanaman, dan agribisnis komoditas bernilai tinggi.',
                'quota' => 36,
                'enrolled_count' => 14,
                'badge_color' => 'emerald',
                'icon' => 'Leaf',
                'facilities' => [
                    'Smart Greenhouse IoT & Sensor Iklim Otomatis',
                    'Lahan Praktik Perkebunan & Tanaman Buah',
                    'Laboratorium Kultur Jaringan & Bioteknologi',
                    'Pusat Pasca Panen & Kemasan Produk Agribisnis',
                ],
                'career_prospects' => [
                    'Smart Farming & Precision Agriculture Specialist',
                    'Manajer Kebun & Nursery Supervisor',
                    'Agronomist & Konsultan Hortikultura',
                    'Wirausaha Agribisnis Komoditas Ekspor',
                ],
            ],
        ];

        $majorModels = [];
        foreach ($majorsData as $mData) {
            $majorModels[$mData['code']] = Major::updateOrCreate(['code' => $mData['code']], $mData);
        }

        // 2. Criteria
        $criteriaData = [
            // Akademik
            ['code' => 'MAT', 'name' => 'Matematika', 'category' => 'academic', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Logika angka, pemecahan masalah algoritmis, dan analitis formal'],
            ['code' => 'IPA', 'name' => 'Ilmu Pengetahuan Alam', 'category' => 'academic', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Konsep sains, biologi terapan, sifat material, dan logika ilmiah'],
            ['code' => 'BIND', 'name' => 'Bahasa Indonesia', 'category' => 'academic', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Kemampuan literasi, narasi, penulisan deskripsi, dan tata bahasa'],
            ['code' => 'BING', 'name' => 'Bahasa Inggris', 'category' => 'academic', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Komunikasi global, dokumentasi teknis, dan istilah spesifik industri'],
            
            // RIASEC Psychometric
            ['code' => 'RIASEC_R', 'name' => 'Minat Realistis (Praktek/Fisik)', 'category' => 'psychometric', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Aktivitas fisik nyata, mesin, tumbuhan, dan alat kerja langsung'],
            ['code' => 'RIASEC_I', 'name' => 'Minat Investigatif (Logika/Analisis)', 'category' => 'psychometric', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Pemecahan teka-teki logika, riset mandiri, eksperimen, dan coding'],
            ['code' => 'RIASEC_A', 'name' => 'Minat Artistik (Kreativitas/Visual)', 'category' => 'psychometric', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Imajinasi, estetika visual, rancang pola warna, dan kreasi orisinal'],
            ['code' => 'RIASEC_S', 'name' => 'Minat Sosial (Komunikasi/Relasi)', 'category' => 'psychometric', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Kolaborasi tim, empati, membantu orang lain, dan kepedulian lingkungan'],
            ['code' => 'RIASEC_E', 'name' => 'Minat Enterprising (Wirausaha/Persuasi)', 'category' => 'psychometric', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Inisiatif bisnis, kepemimpinan tim, negosiasi, dan penjualan produk'],
            ['code' => 'RIASEC_C', 'name' => 'Minat Konvensional (Ketelitian/Sistematis)', 'category' => 'psychometric', 'type' => 'benefit', 'min_val' => 0, 'max_val' => 100, 'description' => 'Kerapian, ketelitian detail ukuran, kepatuhan prosedur, dan dokumentasi rapi'],
        ];

        $criteriaModels = [];
        foreach ($criteriaData as $cData) {
            $criteriaModels[$cData['code']] = Criterion::updateOrCreate(['code' => $cData['code']], $cData);
        }

        // 3. Multi-profil Prioritas Urutan Kriteria per Jurusan
        $k = count($criteriaData); // 10 kriteria
        $rocWeights = $spkService->calculateRocWeights($k);

        $priorities = [
            'RPL' => [
                'MAT',        // 1. Matematika (Logika)
                'RIASEC_I',   // 2. Investigatif (Problem Solving)
                'RIASEC_C',   // 3. Konvensional (Ketelitian sintaks)
                'BING',       // 4. Bahasa Inggris (Dokumentasi coding)
                'IPA',        // 5. IPA
                'RIASEC_A',   // 6. Artistik (UI/UX dasar)
                'BIND',       // 7. Bahasa Indonesia
                'RIASEC_E',   // 8. Enterprising
                'RIASEC_S',   // 9. Sosial
                'RIASEC_R',   // 10. Realistis
            ],
            'DKV' => [
                'RIASEC_A',   // 1. Artistik (Estetika & visual)
                'RIASEC_I',   // 2. Investigatif (Riset tren desain)
                'BIND',       // 3. Bahasa Indonesia (Copywriting visual)
                'BING',       // 4. Bahasa Inggris
                'RIASEC_C',   // 5. Konvensional (Piksel & presisi layout)
                'RIASEC_E',   // 6. Enterprising (Pitching ide kreatif)
                'MAT',        // 7. Matematika
                'RIASEC_S',   // 8. Sosial
                'RIASEC_R',   // 9. Realistis
                'IPA',        // 10. IPA
            ],
            'TB' => [
                'RIASEC_A',   // 1. Artistik (Desain mode & kombinasi warna)
                'RIASEC_C',   // 2. Konvensional (Ketelitian ukuran pola & jahit)
                'RIASEC_E',   // 3. Enterprising (Wirausaha butik & branding)
                'RIASEC_R',   // 4. Realistis (Pengoperasian mesin jahit & tekstil)
                'BIND',       // 5. Bahasa Indonesia
                'RIASEC_S',   // 6. Sosial
                'BING',       // 7. Bahasa Inggris
                'MAT',        // 8. Matematika
                'RIASEC_I',   // 9. Investigatif
                'IPA',        // 10. IPA
            ],
            'ATPH' => [
                'RIASEC_R',   // 1. Realistis (Praktik fisik, perkebunan, alat)
                'IPA',        // 2. IPA (Biologi tumbuhan, hara, iklim)
                'RIASEC_I',   // 3. Investigatif (Analisis hama & nutrisi hidroponik)
                'RIASEC_C',   // 4. Konvensional (Disiplin jadwal tanam & panen)
                'RIASEC_E',   // 5. Enterprising (Bisnis & pemasaran hasil tani)
                'MAT',        // 6. Matematika
                'BIND',       // 7. Bahasa Indonesia
                'RIASEC_S',   // 8. Sosial
                'BING',       // 9. Bahasa Inggris
                'RIASEC_A',   // 10. Artistik
            ],
        ];

        foreach ($priorities as $mCode => $critCodes) {
            $major = $majorModels[$mCode];
            foreach ($critCodes as $rankIndex => $critCode) {
                $rankOrder = $rankIndex + 1;
                $weight = $rocWeights[$rankOrder] ?? 0.0;
                $criterion = $criteriaModels[$critCode];

                MajorCriteriaWeight::updateOrCreate(
                    [
                        'major_id' => $major->id,
                        'criteria_id' => $criterion->id,
                    ],
                    [
                        'rank_order' => $rankOrder,
                        'roc_weight' => $weight,
                    ]
                );
            }
        }

        // 4. Default Admin / Panitia PPDB Account
        User::updateOrCreate(
            ['email' => 'admin@edumatch.sch.id'],
            [
                'name' => 'Admin Panitia PPDB',
                'password' => Hash::make('admin12345'),
            ]
        );

        // 5. Bank Butir Instrumen RIASEC (Dinamis di DB)
        $riasecQuestions = [
            ['code' => 'q_r1', 'category' => 'RIASEC_R', 'text' => 'Saya senang merakit, memperbaiki, atau mengotak-atik perangkat fisik dan mesin.'],
            ['code' => 'q_r2', 'category' => 'RIASEC_R', 'text' => 'Saya lebih suka bekerja di luar ruangan atau laboratorium praktik daripada duduk seharian.'],
            ['code' => 'q_r3', 'category' => 'RIASEC_R', 'text' => 'Saya tertarik mempelajari cara kerja tanaman, tanah, atau alat-alat teknologi budidaya.'],
            ['code' => 'q_i1', 'category' => 'RIASEC_I', 'text' => 'Saya tertantang memecahkan masalah logika matematika, teka-teki logika, atau algoritma.'],
            ['code' => 'q_i2', 'category' => 'RIASEC_I', 'text' => 'Saya suka mencari tahu cara kerja program komputer atau menganalisis data empiris.'],
            ['code' => 'q_i3', 'category' => 'RIASEC_I', 'text' => 'Saya senang mengeksplorasi eksperimen ilmiah dan mencari solusi dari fenomena sains.'],
            ['code' => 'q_a1', 'category' => 'RIASEC_A', 'text' => 'Saya gemar menggambar, mendesain grafis, atau mengedit foto/video secara kreatif.'],
            ['code' => 'q_a2', 'category' => 'RIASEC_A', 'text' => 'Saya peka terhadap keindahan estetika, keserasian warna, dan gaya berpakaian/busana.'],
            ['code' => 'q_a3', 'category' => 'RIASEC_A', 'text' => 'Saya menyukai kebebasan berekspresi secara visual tanpa terikat aturan yang monoton.'],
            ['code' => 'q_s1', 'category' => 'RIASEC_S', 'text' => 'Saya merasa nyaman berdiskusi, membantu orang lain, dan bekerja sama dalam kelompok.'],
            ['code' => 'q_s2', 'category' => 'RIASEC_S', 'text' => 'Saya senang mengajari teman yang kesulitan memahami suatu topik pelajaran.'],
            ['code' => 'q_e1', 'category' => 'RIASEC_E', 'text' => 'Saya tertarik merintis bisnis, menjual produk, atau mempromosikan ide ke orang lain.'],
            ['code' => 'q_e2', 'category' => 'RIASEC_E', 'text' => 'Saya percaya diri memimpin suatu regu atau kelompok dalam menyelesaikan proyek.'],
            ['code' => 'q_c1', 'category' => 'RIASEC_C', 'text' => 'Saya teliti memeriksa detail kecil, ukuran presisi, dan kesalahan dalam pekerjaan.'],
            ['code' => 'q_c2', 'category' => 'RIASEC_C', 'text' => 'Saya menyukai pekerjaan yang tertata rapi, sistematis, dan mengikuti panduan baku.'],
        ];

        foreach ($riasecQuestions as $index => $q) {
            RiasecQuestion::updateOrCreate(
                ['code' => $q['code']],
                [
                    'category' => $q['category'],
                    'text' => $q['text'],
                    'sort_order' => $index + 1,
                    'is_active' => true,
                ]
            );
        }

        // 6. Dataset Ground Truth Awal (10 Sampel Historis di DB)
        $groundTruthSamples = [
            [
                'student_name' => 'Ahmad Fauzi',
                'actual_major_code' => 'RPL',
                'scores' => ['MAT' => 92, 'IPA' => 84, 'BIND' => 78, 'BING' => 85, 'RIASEC_R' => 45, 'RIASEC_I' => 95, 'RIASEC_A' => 50, 'RIASEC_S' => 55, 'RIASEC_E' => 60, 'RIASEC_C' => 88],
            ],
            [
                'student_name' => 'Citra Kirana',
                'actual_major_code' => 'DKV',
                'scores' => ['MAT' => 65, 'IPA' => 60, 'BIND' => 85, 'BING' => 88, 'RIASEC_R' => 40, 'RIASEC_I' => 70, 'RIASEC_A' => 96, 'RIASEC_S' => 75, 'RIASEC_E' => 65, 'RIASEC_C' => 70],
            ],
            [
                'student_name' => 'Dewi Lestari',
                'actual_major_code' => 'TB',
                'scores' => ['MAT' => 60, 'IPA' => 55, 'BIND' => 80, 'BING' => 70, 'RIASEC_R' => 75, 'RIASEC_I' => 50, 'RIASEC_A' => 92, 'RIASEC_S' => 65, 'RIASEC_E' => 85, 'RIASEC_C' => 90],
            ],
            [
                'student_name' => 'Bambang Supriyanto',
                'actual_major_code' => 'ATPH',
                'scores' => ['MAT' => 70, 'IPA' => 88, 'BIND' => 72, 'BING' => 65, 'RIASEC_R' => 94, 'RIASEC_I' => 80, 'RIASEC_A' => 40, 'RIASEC_S' => 60, 'RIASEC_E' => 75, 'RIASEC_C' => 78],
            ],
            [
                'student_name' => 'Eko Prasetyo',
                'actual_major_code' => 'RPL',
                'scores' => ['MAT' => 88, 'IPA' => 80, 'BIND' => 74, 'BING' => 82, 'RIASEC_R' => 50, 'RIASEC_I' => 90, 'RIASEC_A' => 60, 'RIASEC_S' => 50, 'RIASEC_E' => 55, 'RIASEC_C' => 85],
            ],
            [
                'student_name' => 'Fani Anggraini',
                'actual_major_code' => 'DKV',
                'scores' => ['MAT' => 70, 'IPA' => 65, 'BIND' => 82, 'BING' => 85, 'RIASEC_R' => 45, 'RIASEC_I' => 65, 'RIASEC_A' => 94, 'RIASEC_S' => 70, 'RIASEC_E' => 60, 'RIASEC_C' => 72],
            ],
            [
                'student_name' => 'Gita Maharani',
                'actual_major_code' => 'TB',
                'scores' => ['MAT' => 58, 'IPA' => 62, 'BIND' => 76, 'BING' => 74, 'RIASEC_R' => 70, 'RIASEC_I' => 55, 'RIASEC_A' => 90, 'RIASEC_S' => 60, 'RIASEC_E' => 82, 'RIASEC_C' => 88],
            ],
            [
                'student_name' => 'Hadi Sucipto',
                'actual_major_code' => 'ATPH',
                'scores' => ['MAT' => 68, 'IPA' => 90, 'BIND' => 70, 'BING' => 60, 'RIASEC_R' => 92, 'RIASEC_I' => 85, 'RIASEC_A' => 42, 'RIASEC_S' => 58, 'RIASEC_E' => 70, 'RIASEC_C' => 80],
            ],
            [
                'student_name' => 'Intan Permata',
                'actual_major_code' => 'RPL',
                'scores' => ['MAT' => 95, 'IPA' => 86, 'BIND' => 80, 'BING' => 90, 'RIASEC_R' => 40, 'RIASEC_I' => 94, 'RIASEC_A' => 55, 'RIASEC_S' => 60, 'RIASEC_E' => 50, 'RIASEC_C' => 92],
            ],
            [
                'student_name' => 'Joko Widodo',
                'actual_major_code' => 'ATPH',
                'scores' => ['MAT' => 65, 'IPA' => 85, 'BIND' => 75, 'BING' => 62, 'RIASEC_R' => 90, 'RIASEC_I' => 78, 'RIASEC_A' => 45, 'RIASEC_S' => 65, 'RIASEC_E' => 80, 'RIASEC_C' => 75],
            ],
        ];

        foreach ($groundTruthSamples as $sample) {
            GroundTruthSample::updateOrCreate(
                ['student_name' => $sample['student_name']],
                [
                    'actual_major_code' => $sample['actual_major_code'],
                    'scores' => $sample['scores'],
                ]
            );
        }
    }
}
