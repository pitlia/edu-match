import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function SmarterMathBreakdown({ ranking }) {
    const [open, setOpen] = useState(false);

    return (
        <section aria-label="Transparansi Perhitungan" className="rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden">
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-[#F7F9FA] transition-colors"
            >
                <div>
                    <h4 className="font-bold text-sm text-[#111827]">Rincian perhitungan matematis SMARTER</h4>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                        Matriks bobot ROC, nilai utilitas u(x), dan kontribusi skor per kriteria.
                    </p>
                </div>
                {open ? (
                    <ChevronUp className="w-5 h-5 text-[#6B7280] shrink-0" aria-hidden="true" />
                ) : (
                    <ChevronDown className="w-5 h-5 text-[#6B7280] shrink-0" aria-hidden="true" />
                )}
            </button>

            {open && (
                <div className="p-5 sm:p-6 pt-4 border-t border-[#E5E7EB] space-y-6">
                    {ranking.map((maj) => (
                        <div key={maj.code} className="space-y-2.5">
                            <h5 className="font-bold text-xs text-[#144E5A]">
                                {maj.name} ({maj.code})
                            </h5>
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
