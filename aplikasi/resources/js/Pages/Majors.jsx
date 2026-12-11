import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import MajorDetailCard from '../Components/Majors/MajorDetailCard';

export default function Majors({ majors = [] }) {
    return (
        <AppLayout>
            <Head title="Katalog Program Keahlian SMK" />

            <div className="max-w-6xl mx-auto space-y-8">
                <div className="border-b border-stone-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="max-w-2xl">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                            Katalog Program Keahlian SMK
                        </h1>
                        <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                            Pelajari deskripsi kompetensi, fasilitas praktik, prospek karir lulusan, serta keterisian pagu masing-masing jurusan sebelum mendaftar.
                        </p>
                    </div>
                    <Link
                        href="/tes-penjurusan"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white text-sm font-semibold transition-colors shrink-0"
                    >
                        Uji Kecocokan Jurusan
                    </Link>
                </div>

                {majors.length === 0 ? (
                    <div className="rounded-xl border border-stone-200 bg-white p-10 text-center">
                        <p className="text-sm font-semibold text-stone-900">Katalog jurusan belum tersedia.</p>
                        <p className="text-xs text-stone-600 mt-1">
                            Data program keahlian belum dimuat ke database. Jalankan seeder untuk menambahkan data awal.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {majors.map((major) => (
                            <MajorDetailCard key={major.id} major={major} />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
