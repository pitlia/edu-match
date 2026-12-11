import React, { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function Majors({ majors = [] }) {
    const [selectedCode, setSelectedCode] = useState(majors[0]?.code || null);

    useEffect(() => {
        if (typeof window === 'undefined' || majors.length === 0) return;
        const hash = window.location.hash;
        if (hash && hash.startsWith('#major-')) {
            const codeFromHash = hash.replace('#major-', '').toUpperCase();
            if (majors.some((m) => m.code.toUpperCase() === codeFromHash)) {
                setSelectedCode(codeFromHash);
            }
        }
    }, [majors]);

    const selectedMajor = majors.find((m) => m.code === selectedCode) || majors[0] || null;
    const remainingSelected = selectedMajor
        ? Math.max(0, selectedMajor.quota - selectedMajor.enrolled_count)
        : 0;
    const percentFilled = selectedMajor && selectedMajor.quota > 0
        ? Math.min(100, Math.round((selectedMajor.enrolled_count / selectedMajor.quota) * 100))
        : 0;

    return (
        <AppLayout>
            <Head title="Katalog Program Keahlian SMK" />

            <div className="pt-4 sm:pt-6 space-y-7">
                <h1 className="text-2xl sm:text-[2rem] font-extrabold tracking-tight text-[#111827]">
                    Katalog program keahlian
                </h1>

                {majors.length === 0 || !selectedMajor ? (
                    <div className="py-10 text-center border-y border-[#E5E7EB]">
                        <p className="text-sm font-semibold text-[#111827]">Katalog jurusan belum tersedia.</p>
                        <p className="text-xs text-[#6B7280] mt-1">
                            Jalankan seeder database (EduMatchSeeder) untuk memuat data awal.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        {/* Left Column: Selector List */}
                        <div
                            role="tablist"
                            aria-label="Pilih program keahlian"
                            className="lg:col-span-4 space-y-3"
                        >
                            {majors.map((major) => {
                                const isActive = major.code === selectedMajor.code;
                                const remaining = Math.max(0, major.quota - major.enrolled_count);

                                return (
                                    <button
                                        key={major.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setSelectedCode(major.code)}
                                        className={`w-full text-left rounded-2xl px-5 py-4 sm:py-5 transition-colors ${
                                            isActive
                                                ? 'bg-[#144E5A] text-white'
                                                : 'bg-[#F1F5F6] hover:bg-[#E5ECEE] text-[#111827]'
                                        }`}
                                    >
                                        <div className="flex items-baseline justify-between gap-2">
                                            <span
                                                className={`text-lg sm:text-xl font-extrabold tracking-tight ${
                                                    isActive ? 'text-white' : 'text-[#111827]'
                                                }`}
                                            >
                                                {major.code}
                                            </span>
                                            <span
                                                className={`text-xs tabular-nums ${
                                                    isActive ? 'text-white/85' : 'text-[#4B5563]'
                                                }`}
                                            >
                                                {remaining} kursi tersisa
                                            </span>
                                        </div>
                                        <p
                                            className={`text-xs mt-1.5 leading-snug ${
                                                isActive ? 'text-white/90' : 'text-[#374151]'
                                            }`}
                                        >
                                            {major.name}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Right Column: Selected Major Detail */}
                        <div role="tabpanel" className="lg:col-span-8">
                            <h2 className="text-2xl sm:text-[1.85rem] font-extrabold tracking-tight text-[#111827] leading-tight">
                                {selectedMajor.name}
                            </h2>
                            <p className="text-sm sm:text-[15px] text-[#4B5563] leading-relaxed mt-3 max-w-2xl">
                                {selectedMajor.description}
                            </p>

                            {/* Quota & Actions */}
                            <div className="mt-6">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-extrabold text-[#144E5A] tabular-nums">
                                        {remainingSelected}
                                    </span>
                                    <span className="text-xs sm:text-sm text-[#374151] tabular-nums">
                                        kursi tersisa, {selectedMajor.enrolled_count} dari {selectedMajor.quota} terisi
                                    </span>
                                </div>

                                <div
                                    className="mt-2.5 h-2 w-full max-w-md bg-[#E3EBEE] rounded-full overflow-hidden"
                                    role="progressbar"
                                    aria-valuenow={percentFilled}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-label={`Keterisian kuota ${selectedMajor.name}`}
                                >
                                    <div
                                        className={`h-full rounded-full transition-all duration-300 ${
                                            selectedMajor.is_full ? 'bg-amber-600' : 'bg-[#144E5A]'
                                        }`}
                                        style={{ width: `${percentFilled}%` }}
                                    />
                                </div>

                                <div className="mt-4 flex flex-wrap items-center gap-3">
                                    <Link
                                        href={`/pendaftaran?major_id=${selectedMajor.id}`}
                                        className="min-h-[42px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white text-sm font-semibold transition-colors"
                                    >
                                        Daftar jurusan ini
                                    </Link>
                                    <Link
                                        href="/tes-penjurusan"
                                        className="min-h-[42px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-white hover:bg-gray-50 text-[#111827] border border-[#CBD5E1] text-sm font-semibold transition-colors"
                                    >
                                        Tes kecocokan
                                    </Link>
                                </div>
                            </div>

                            {/* Facilities & Career Prospects */}
                            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-sm font-bold text-[#111827] pb-3 border-b border-[#E5E7EB]">
                                        Fasilitas &amp; laboratorium
                                    </h3>
                                    <ul className="divide-y divide-[#E5E7EB]">
                                        {selectedMajor.facilities?.map((facility, idx) => (
                                            <li key={idx} className="py-3.5 text-sm text-[#1F2937]">
                                                {facility}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-[#111827] pb-3 border-b border-[#E5E7EB]">
                                        Prospek karir lulusan
                                    </h3>
                                    <ul className="divide-y divide-[#E5E7EB]">
                                        {selectedMajor.career_prospects?.map((career, idx) => (
                                            <li key={idx} className="py-3.5 text-sm text-[#1F2937]">
                                                {career}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
