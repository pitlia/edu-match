import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import HeroSection from '../Components/Dashboard/HeroSection';
import MajorCard from '../Components/Dashboard/MajorCard';
import StepTimeline from '../Components/Dashboard/StepTimeline';

export default function Dashboard({ majors = [], stats }) {
    return (
        <AppLayout>
            <Head title="PPDB SMK & SPK Penjurusan SMARTER" />

            <HeroSection stats={stats} />

            <section aria-label="Program Keahlian" className="mb-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
                            Program Keahlian Tersedia
                        </h2>
                        <p className="text-stone-600 text-sm mt-1">
                            Setiap jurusan memiliki urutan prioritas kriteria dan bobot ROC independen.
                        </p>
                    </div>
                    <Link
                        href="/katalog-jurusan"
                        className="text-sm font-semibold text-[#0F4C5C] hover:text-[#0B3B48] underline underline-offset-4"
                    >
                        Lihat detail fasilitas &amp; prospek karir
                    </Link>
                </div>

                {majors.length === 0 ? (
                    <div className="rounded-xl border border-stone-200 bg-white p-8 text-center">
                        <p className="text-sm font-semibold text-stone-900">Belum ada data program keahlian.</p>
                        <p className="text-xs text-stone-600 mt-1">
                            Jalankan seeder database (EduMatchSeeder) untuk memuat daftar jurusan dan bobot kriteria.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {majors.map((major) => (
                            <MajorCard key={major.id} major={major} />
                        ))}
                    </div>
                )}
            </section>

            <StepTimeline />
        </AppLayout>
    );
}
