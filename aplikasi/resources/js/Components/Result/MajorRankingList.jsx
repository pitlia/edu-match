import React from 'react';
import { Link } from '@inertiajs/react';

export default function MajorRankingList({ ranking = [], alternative, assessmentId }) {
    const otherChoices = ranking.slice(1);
    if (otherChoices.length === 0) return null;

    return (
        <section aria-label="Pilihan lainnya" className="pt-1">
            <h3 className="text-sm sm:text-base font-bold text-[#111827] mb-3">
                Pilihan lainnya
            </h3>

            <div className="border-t border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                {otherChoices.map((item) => {
                    const isAlternative = alternative && item.major_id === alternative.major_id;

                    return (
                        <div key={item.code} className="py-5">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-start gap-4 min-w-0">
                                    <span className="text-sm text-[#4B5563] tabular-nums w-4 pt-0.5 shrink-0">
                                        {item.rank}
                                    </span>
                                    <div className="min-w-0">
                                        <div className="font-bold text-sm text-[#111827] leading-snug">
                                            {item.name}
                                        </div>
                                        <div className="text-xs text-[#6B7280] mt-0.5 tabular-nums">
                                            {item.is_full ? 'Kuota penuh' : `Sisa ${item.remaining_quota} kursi`}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-3 pl-8 sm:pl-0 shrink-0">
                                    {isAlternative && (
                                        <Link
                                            href={`/pendaftaran?assessment_id=${assessmentId}&major_id=${item.major_id}`}
                                            className="min-h-[36px] inline-flex items-center justify-center px-3.5 py-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#144E5A] hover:text-[#144E5A] text-xs font-semibold text-[#111827] transition-colors"
                                        >
                                            Pilih sebagai cadangan
                                        </Link>
                                    )}
                                    <span className="text-base sm:text-lg font-extrabold text-[#111827] tabular-nums w-16 text-right">
                                        {item.percentage}%
                                    </span>
                                </div>
                            </div>

                            <div className="mt-3 ml-8 h-1.5 bg-[#E5EBEE] rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[#7F989E] rounded-full transition-all duration-300"
                                    style={{ width: `${Math.min(100, Math.max(0, item.percentage))}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
