import React from 'react';
import { Link } from '@inertiajs/react';

export default function AlternativeRecommendationCard({ alternative, assessmentId }) {
    if (!alternative) return null;

    return (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                <div className="flex items-center gap-2.5 text-xs">
                    <span className="font-bold text-[#144E5A]">Pilihan cadangan (#2)</span>
                    <span className="text-[#6B7280]">&bull;</span>
                    <span className="font-bold text-[#111827] tabular-nums">{alternative.percentage}% cocok</span>
                </div>
                <h3 className="font-bold text-[#111827] text-base sm:text-lg mt-1">
                    {alternative.name} ({alternative.code})
                </h3>
                <p className="text-xs text-[#6B7280] mt-1 tabular-nums">
                    Alternatif kedua jika kuota pilihan pertama terpenuhi. Sisa kuota: {alternative.remaining_quota} kursi.
                </p>
            </div>

            <Link
                href={`/pendaftaran?assessment_id=${assessmentId}&major_id=${alternative.major_id}`}
                className="min-h-[42px] inline-flex items-center justify-center px-4 py-2 rounded-lg border border-[#D1D5DB] bg-white hover:border-[#144E5A] hover:text-[#144E5A] text-[#111827] text-xs font-semibold transition-colors shrink-0 self-start sm:self-center"
            >
                Pilih cadangan ini
            </Link>
        </div>
    );
}
