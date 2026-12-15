import React from 'react';
import { Link } from '@inertiajs/react';

export default function PrimaryRecommendationCard({ primary, second, assessmentId }) {
    if (!primary) return null;

    const isPrimaryFull = primary.is_full;
    const margin = second
        ? Math.max(0, Number(primary.percentage) - Number(second.percentage)).toFixed(2)
        : null;

    return (
        <section
            aria-label="Rekomendasi Utama"
            className="rounded-[24px] bg-[#144E5A] px-6 py-7 sm:px-9 sm:py-8 text-white"
        >
            <p className="text-xs text-white/80">
                Peringkat 1 untuk kamu
            </p>
            <h2 className="text-2xl sm:text-[1.85rem] font-extrabold tracking-tight text-white mt-1.5 leading-snug">
                {primary.name}
            </h2>

            <div className="text-5xl sm:text-[3.75rem] font-extrabold tracking-tight text-white tabular-nums leading-none mt-4">
                {primary.percentage}%
            </div>

            <p className="text-xs sm:text-sm text-white/80 mt-2 tabular-nums">
                skor kecocokan{margin !== null ? `, unggul ${margin} poin dari peringkat 2` : ''}
            </p>

            <div
                className="mt-3 h-2.5 w-full bg-white/15 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={Math.round(primary.percentage)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Skor kecocokan ${primary.name}`}
            >
                <div
                    className="h-full bg-[#FFC542] rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(0, primary.percentage))}%` }}
                />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className={`text-xs sm:text-sm tabular-nums ${isPrimaryFull ? 'text-[#FFC542] font-medium' : 'text-white/90'}`}>
                    {isPrimaryFull
                        ? `Kuota penuh: ${primary.enrolled_count} dari ${primary.quota} terisi (pertimbangkan pilihan cadangan)`
                        : `Kuota tersedia: sisa ${primary.remaining_quota} kursi (${primary.enrolled_count} dari ${primary.quota} terisi)`}
                </p>

                <Link
                    href={`/pendaftaran?assessment_id=${assessmentId}&major_id=${primary.major_id}`}
                    className="min-h-[42px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#FFC542] hover:bg-[#F5B82E] text-[#111827] font-bold text-xs sm:text-sm transition-colors shrink-0"
                >
                    Daftar jurusan {primary.code}
                </Link>
            </div>
        </section>
    );
}
