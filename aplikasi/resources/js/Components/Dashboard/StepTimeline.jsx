import React from 'react';
import { Link } from '@inertiajs/react';

export default function StepTimeline() {
    const ppdbSteps = [
        {
            num: '01',
            title: 'Isi Nilai Rapor & Tes Minat',
            desc: 'Input 4 mata pelajaran akademik (MAT, IPA, B. Indonesia, B. Inggris) dan jawab 15 butir instrumen RIASEC.',
        },
        {
            num: '02',
            title: 'Kalkulasi SPK SMARTER',
            desc: 'Sistem menghitung bobot Rank Order Centroid (ROC) multi-profil per jurusan serta normalisasi utilitas SMART.',
        },
        {
            num: '03',
            title: 'Hasil & Validasi Kuota',
            desc: 'Lihat peringkat kecocokan 4 jurusan, rincian bobot perhitungan, rekomendasi utama, dan cadangan bila kuota penuh.',
        },
        {
            num: '04',
            title: 'Pendaftaran & Bukti PPDB',
            desc: 'Lengkapi formulir pendaftaran dengan hasil tes terlampir, unggah berkas persyaratan, dan cetak tanda terima.',
        },
    ];

    return (
        <section aria-label="Alur Pendaftaran" className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200">
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
                        Alur Asesmen &amp; Pendaftaran PPDB
                    </h2>
                    <p className="text-sm text-stone-600 mt-1">
                        Empat tahap berjenjang mulai dari pengisian instrumen hingga penerbitan bukti registrasi.
                    </p>
                </div>
                <Link
                    href="/tes-penjurusan"
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white font-semibold text-xs sm:text-sm transition-colors shrink-0"
                >
                    Mulai Langkah Pertama
                </Link>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-stone-200 mt-6">
                {ppdbSteps.map((step) => (
                    <li key={step.num} className="py-5 md:py-0 md:px-5 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0">
                        <span className="text-sm font-bold text-[#0F4C5C] tabular-nums block mb-2">
                            Langkah {step.num}
                        </span>
                        <h3 className="font-semibold text-sm text-stone-900 mb-1.5">{step.title}</h3>
                        <p className="text-xs text-stone-600 leading-relaxed">{step.desc}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
