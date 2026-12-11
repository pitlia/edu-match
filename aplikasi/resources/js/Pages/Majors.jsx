import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import MajorDetailCard from '../Components/Majors/MajorDetailCard';

export default function Majors({ majors = [] }) {
    return (
        <AppLayout>
            <Head title="Katalog Program Keahlian SMK" />

            <div className="space-y-8 pt-4">
                <div className="border-b border-[#E5E7EB] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="max-w-xl">
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                            Katalog program keahlian
                        </h1>
                        <p className="text-sm text-[#6B7280] mt-1.5 leading-relaxed">
                            Deskripsi kompetensi, fasilitas praktik, prospek karir, dan sisa kuota untuk 4 jurusan SMK.
                        </p>
                    </div>
                    <Link
                        href="/tes-penjurusan"
                        className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-lg bg-[#FFC542] hover:bg-[#F5B82E] text-[#111827] text-sm font-semibold transition-colors shrink-0"
                    >
                        Uji kecocokan jurusan
                    </Link>
                </div>

                {majors.length === 0 ? (
                    <div className="py-10 text-center border-b border-[#E5E7EB]">
                        <p className="text-sm font-semibold text-[#111827]">Katalog jurusan belum tersedia.</p>
                        <p className="text-xs text-[#6B7280] mt-1">
                            Jalankan seeder database (EduMatchSeeder) untuk memuat data awal.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-[#E5E7EB]">
                        {majors.map((major) => (
                            <MajorDetailCard key={major.id} major={major} />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
