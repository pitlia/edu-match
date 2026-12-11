import React from 'react';

export default function MajorRankingList({ ranking }) {
    return (
        <section aria-label="Peringkat 4 Program Keahlian" className="space-y-4 pt-2">
            <div>
                <h3 className="text-lg font-bold text-[#111827]">
                    Perbandingan skor 4 program keahlian
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                    Hasil agregasi fungsi utilitas SMART dan pembobotan ROC masing-masing jurusan.
                </p>
            </div>

            <div className="border-t border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                {ranking.map((item, idx) => {
                    const isFirst = idx === 0;

                    return (
                        <div key={item.code} className="py-4">
                            <div className="flex items-baseline justify-between gap-4 mb-2">
                                <div className="flex items-baseline gap-3 min-w-0">
                                    <span className={`text-sm font-extrabold tabular-nums w-7 shrink-0 ${isFirst ? 'text-[#144E5A]' : 'text-[#6B7280]'}`}>
                                        #{item.rank}
                                    </span>
                                    <span className="font-semibold text-sm text-[#111827]">
                                        {item.name}
                                    </span>
                                    <span className="text-xs font-bold text-[#144E5A]">
                                        {item.code}
                                    </span>
                                </div>
                                <span className="text-sm font-extrabold text-[#111827] tabular-nums shrink-0">
                                    {item.percentage}%
                                </span>
                            </div>

                            <div className="h-2 w-full bg-[#E3EBEE] rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-300 ${
                                        isFirst ? 'bg-[#144E5A]' : 'bg-[#94A3B8]'
                                    }`}
                                    style={{ width: `${item.percentage}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
