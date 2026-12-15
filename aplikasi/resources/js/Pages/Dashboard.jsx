import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import HeroSection from '../Components/Dashboard/HeroSection';

export default function Dashboard({ majors = [], stats }) {
    return (
        <AppLayout>
            <Head title="PPDB SMK & SPK Penjurusan SMARTER" />

            <HeroSection stats={stats} />

            <section aria-label="Program keahlian" className="pb-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start">
                    <div className="lg:col-span-4">
                        <h2 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[#111827]">
                            Program keahlian
                        </h2>
                        <p className="hidden sm:block text-sm text-[#6B7280] mt-2.5 leading-relaxed max-w-xs">
                            Setiap jurusan punya urutan prioritas kriteria dan bobot ROC sendiri.
                        </p>
                    </div>

                    <div className="lg:col-span-8">
                        {majors.length === 0 ? (
                            <div className="border-t border-[#E5E7EB] py-8">
                                <p className="text-sm font-semibold text-[#111827]">
                                    Belum ada data program keahlian.
                                </p>
                                <p className="text-xs text-[#6B7280] mt-1">
                                    Jalankan seeder database (EduMatchSeeder) untuk memuat daftar jurusan.
                                </p>
                            </div>
                        ) : (
                            <ul className="border-t border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                                {majors.map((major) => (
                                    <li key={major.id}>
                                        <Link
                                            href={`/katalog-jurusan#major-${major.code}`}
                                            className="flex items-center justify-between gap-4 py-5 sm:py-6 group"
                                        >
                                            <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                                                <span className="w-16 sm:w-20 shrink-0 text-lg sm:text-xl font-extrabold text-[#144E5A] tabular-nums">
                                                    {major.code}
                                                </span>
                                                <span className="text-sm sm:text-base font-medium text-[#111827] group-hover:text-[#144E5A] transition-colors">
                                                    {major.name}
                                                </span>
                                            </div>
                                            <span className="hidden sm:inline text-xs font-semibold text-[#111827] group-hover:text-[#144E5A] transition-colors shrink-0">
                                                Lihat jurusan
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
