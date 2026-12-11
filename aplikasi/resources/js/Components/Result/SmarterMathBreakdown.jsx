import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function SmarterMathBreakdown({ ranking = [] }) {
    const [open, setOpen] = useState(false);

    return (
        <section aria-label="Rincian perhitungan SMARTER" className="rounded-xl bg-[#F1F5F6] overflow-hidden">
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#E7EEF0] transition-colors"
            >
                <span className="font-bold text-sm text-[#111827]">
                    Rincian perhitungan SMARTER
                </span>
                {open ? (
                    <ChevronUp className="w-4 h-4 text-[#111827] shrink-0" aria-hidden="true" />
                ) : (
                    <ChevronDown className="w-4 h-4 text-[#111827] shrink-0" aria-hidden="true" />
                )}
            </button>

            {open && (
                <div className="p-5 bg-white border border-t-0 border-[#E5E7EB] rounded-b-xl space-y-6">
                    {ranking.map((maj) => (
                        <div key={maj.code} className="space-y-2.5">
                            <h4 className="font-bold text-xs text-[#144E5A]">
                                {maj.name} ({maj.code})
                            </h4>
                            <div className="overflow-x-auto border border-[#E5E7EB] rounded-xl">
                                <table className="w-full text-left text-xs text-[#374151]">
                                    <thead className="bg-[#F7F9FA] text-[#4B5563] font-semibold border-b border-[#E5E7EB]">
                                        <tr>
                                            <th className="p-2.5">Rank</th>
                                            <th className="p-2.5">Kriteria</th>
                                            <th className="p-2.5">Nilai</th>
                                            <th className="p-2.5">Utilitas</th>
                                            <th className="p-2.5">Bobot ROC</th>
                                            <th className="p-2.5 text-right">Skor (%)</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#E5E7EB]">
                                        {maj.criteria_breakdown?.map((cb) => (
                                            <tr key={cb.code}>
                                                <td className="p-2.5 font-bold text-[#144E5A] tabular-nums">#{cb.rank}</td>
                                                <td className="p-2.5 font-medium text-[#111827]">{cb.name} ({cb.code})</td>
                                                <td className="p-2.5 tabular-nums">{cb.raw_value}</td>
                                                <td className="p-2.5 tabular-nums">{cb.utility}</td>
                                                <td className="p-2.5 tabular-nums">{cb.weight}</td>
                                                <td className="p-2.5 text-right font-semibold text-[#111827] tabular-nums">{cb.weighted_score}%</td>
                                            </tr>
                                        ))}
                                        <tr className="bg-[#F7F9FA] font-bold text-[#111827]">
                                            <td colSpan="5" className="p-2.5 text-right">Total skor {maj.code}:</td>
                                            <td className="p-2.5 text-right text-[#144E5A] tabular-nums">{maj.percentage}%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
