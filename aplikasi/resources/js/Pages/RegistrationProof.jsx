import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function RegistrationProof({ registration }) {
    const firstMajor = registration.first_choice_major;
    const secondMajor = registration.second_choice_major;

    return (
        <AppLayout>
            <Head title={`Bukti Pendaftaran - ${registration.registration_number}`} />

            <div className="max-w-2xl mx-auto space-y-8 pt-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                        Pendaftaran berhasil dikirim
                    </h1>
                    <p className="text-sm text-[#6B7280] mt-1.5">
                        Simpan nomor dan bukti pendaftaran berikut untuk proses verifikasi PPDB.
                    </p>
                </div>

                <div className="rounded-2xl border border-[#E5E7EB] overflow-hidden bg-white print:border-black">
                    <div className="bg-[#144E5A] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <div className="font-extrabold text-lg tracking-tight">Bukti Pendaftaran PPDB</div>
                            <p className="text-xs text-white/80">EduMatch &bull; Tahun Ajaran 2026/2027</p>
                        </div>
                        <div className="sm:text-right">
                            <span className="text-[11px] text-white/75 block">No. Pendaftaran</span>
                            <span className="font-bold text-sm tabular-nums text-[#FFC542]">
                                {registration.registration_number}
                            </span>
                        </div>
                    </div>

                    <div className="p-6 space-y-6">
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pb-6 border-b border-[#E5E7EB]">
                            <div className="sm:col-span-2">
                                <dt className="text-xs text-[#6B7280]">Nama lengkap</dt>
                                <dd className="font-bold text-[#111827] mt-0.5">{registration.full_name}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#6B7280]">NISN</dt>
                                <dd className="font-semibold text-[#111827] tabular-nums mt-0.5">{registration.nisn}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#6B7280]">Asal sekolah</dt>
                                <dd className="font-semibold text-[#111827] mt-0.5">{registration.origin_school}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#6B7280]">No. WhatsApp / HP</dt>
                                <dd className="font-semibold text-[#111827] tabular-nums mt-0.5">{registration.phone}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#6B7280]">Tanggal registrasi</dt>
                                <dd className="font-semibold text-[#111827] mt-0.5">
                                    {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </dd>
                            </div>
                        </dl>

                        <div className="space-y-3 pb-6 border-b border-[#E5E7EB]">
                            <span className="text-xs font-bold text-[#111827] block">Pilihan program keahlian</span>

                            <div className="flex items-baseline justify-between gap-4 py-2">
                                <div>
                                    <span className="text-xs text-[#6B7280] block">Pilihan 1 (Utama)</span>
                                    <span className="font-bold text-sm text-[#111827]">
                                        <span className="text-[#144E5A] mr-2">{firstMajor?.code}</span>
                                        {firstMajor?.name}
                                    </span>
                                </div>
                                <span className="text-xs text-[#6B7280] tabular-nums shrink-0">
                                    Pagu: {firstMajor?.quota}
                                </span>
                            </div>

                            {secondMajor && (
                                <div className="flex items-baseline justify-between gap-4 py-2 border-t border-[#E5E7EB]">
                                    <div>
                                        <span className="text-xs text-[#6B7280] block">Pilihan 2 (Cadangan)</span>
                                        <span className="font-medium text-sm text-[#374151]">
                                            <span className="font-bold text-[#144E5A] mr-2">{secondMajor?.code}</span>
                                            {secondMajor?.name}
                                        </span>
                                    </div>
                                    <span className="text-xs text-[#6B7280] tabular-nums shrink-0">
                                        Pagu: {secondMajor?.quota}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="text-xs text-emerald-800 font-semibold">
                            Status: Terdaftar &amp; menunggu verifikasi berkas
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 print:hidden">
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white font-semibold text-sm transition-colors"
                    >
                        Cetak bukti pendaftaran
                    </button>

                    <Link
                        href="/"
                        className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-lg bg-white hover:bg-gray-50 text-[#111827] font-semibold text-sm border border-[#D1D5DB] transition-colors"
                    >
                        Kembali ke dashboard
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
