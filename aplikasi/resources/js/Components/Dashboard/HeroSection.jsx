import React from 'react';
import { Link } from '@inertiajs/react';

export default function HeroSection({ stats }) {
    const percentFilled = stats.total_quota > 0
        ? Math.min(100, Math.round((stats.total_enrolled / stats.total_quota) * 100))
        : 0;

    return (
        <section
            aria-label="Ringkasan PPDB dan Tes Penjurusan"
            className="rounded-[24px] sm:rounded-[28px] bg-[#144E5A] px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14 mb-10 sm:mb-16"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                    <h1 className="text-[2rem] sm:text-[2.75rem] lg:text-[3.1rem] font-extrabold tracking-tight text-white leading-[1.12] mb-5">
                        Temukan jurusan SMK yang pas dengan nilai dan minatmu
                    </h1>

                    <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-lg mb-7 sm:mb-8">
                        Isi nilai akademik dan tes minat RIASEC. EduMatch membandingkannya dengan 4 program keahlian memakai metode SMARTER dan bobot ROC.
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <Link
                            href="/tes-penjurusan"
                            className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-lg font-semibold text-sm bg-[#FFC542] hover:bg-[#F5B82E] active:bg-[#E5A91E] text-[#111827] transition-colors"
                        >
                            Mulai tes penjurusan
                        </Link>

                        <Link
                            href="/katalog-jurusan"
                            className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-lg font-semibold text-sm border border-white/45 hover:bg-white/10 text-white transition-colors"
                        >
                            Lihat katalog
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-5 flex lg:justify-end">
                    <div className="w-full lg:max-w-[340px] rounded-2xl bg-white p-6 sm:p-7 text-[#111827]">
                        <h2 className="text-xs font-bold text-[#111827]">
                            Kuota PPDB saat ini
                        </h2>

                        <div className="text-5xl sm:text-[3.5rem] font-extrabold text-[#144E5A] tabular-nums leading-none mt-3">
                            {stats.remaining_quota}
                        </div>
                        <p className="text-sm text-[#374151] mt-2">
                            kursi masih tersedia
                        </p>

                        <div
                            className="h-2.5 w-full bg-[#E3EBEE] rounded-full overflow-hidden mt-4"
                            role="progressbar"
                            aria-valuenow={percentFilled}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label="Persentase keterisian kuota PPDB"
                        >
                            <div
                                className="h-full bg-[#144E5A] rounded-full transition-all duration-300"
                                style={{ width: `${percentFilled}%` }}
                            />
                        </div>

                        <p className="text-xs text-[#6B7280] mt-2.5 tabular-nums">
                            {stats.total_enrolled} siswa terdaftar dari {stats.total_quota} kursi
                        </p>

                        <div className="border-t border-[#E5E7EB] mt-4 pt-4 text-xs text-[#6B7280]">
                            Tes selesai dihitung:{' '}
                            <span className="font-bold text-[#111827] tabular-nums">
                                {stats.assessments_count}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
