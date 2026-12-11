import React from 'react';
import { Link } from '@inertiajs/react';

export default function HeroSection({ stats }) {
    return (
        <section
            aria-label="Ringkasan PPDB dan Tes Penjurusan"
            className="rounded-xl border border-stone-200 bg-white p-6 sm:p-10 mb-12"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-8">
                    <p className="text-xs font-semibold text-[#0F4C5C] mb-3">
                        Sistem Pendukung Keputusan Penjurusan SMK
                    </p>
                    <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-stone-900 leading-[1.15] mb-4">
                        Pemetaan Jurusan SMK Berbasis Nilai Akademik &amp; Minat RIASEC
                    </h1>

                    <p className="text-stone-600 text-sm sm:text-base mb-7 leading-relaxed max-w-2xl">
                        EduMatch menghitung kecocokan calon siswa terhadap 4 program keahlian menggunakan metode SMARTER dengan pembobotan Rank Order Centroid (ROC) multi-profil serta validasi sisa kuota PPDB.
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/tes-penjurusan"
                            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg font-semibold text-sm bg-[#0F4C5C] hover:bg-[#0B3B48] active:bg-[#082C36] text-white transition-colors"
                        >
                            Mulai Tes Penjurusan
                        </Link>

                        <Link
                            href="/katalog-jurusan"
                            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg font-semibold text-sm bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 transition-colors"
                        >
                            Lihat Katalog Jurusan
                        </Link>
                    </div>
                </div>

                {/* Ringkasan Kuota & Aktivitas PPDB */}
                <div className="lg:col-span-4 rounded-xl border border-stone-200 bg-[#FAF9F6] p-5">
                    <h2 className="text-xs font-semibold text-stone-700 pb-3 border-b border-stone-200">
                        Status Kuota PPDB Saat Ini
                    </h2>
                    <dl className="divide-y divide-stone-200 text-sm">
                        <div className="py-3 flex items-baseline justify-between gap-4">
                            <dt className="text-stone-600">Total Pagu Kuota</dt>
                            <dd className="text-xl font-bold text-stone-900 tabular-nums">{stats.total_quota}</dd>
                        </div>
                        <div className="py-3 flex items-baseline justify-between gap-4">
                            <dt className="text-stone-600">Siswa Terdaftar</dt>
                            <dd className="text-xl font-bold text-[#0F4C5C] tabular-nums">{stats.total_enrolled}</dd>
                        </div>
                        <div className="py-3 flex items-baseline justify-between gap-4">
                            <dt className="text-stone-600">Sisa Kursi Tersedia</dt>
                            <dd className="text-xl font-bold text-emerald-700 tabular-nums">{stats.remaining_quota}</dd>
                        </div>
                        <div className="pt-3 flex items-baseline justify-between gap-4">
                            <dt className="text-stone-600">Tes Selesai Dihitung</dt>
                            <dd className="text-xl font-bold text-stone-900 tabular-nums">{stats.assessments_count}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    );
}
