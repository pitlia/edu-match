import React from 'react';
import { Code2, Palette, Scissors, Leaf, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function MajorCard({ major }) {
    const iconMap = {
        Code2,
        Palette,
        Scissors,
        Leaf,
    };

    const IconComponent = iconMap[major.icon] || Code2;
    const percentFilled = major.quota > 0
        ? Math.min(100, Math.round((major.enrolled_count / major.quota) * 100))
        : 0;

    return (
        <article className="rounded-xl border border-stone-200 bg-white p-5 flex flex-col justify-between hover:border-[#0F4C5C]/50 transition-colors">
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#EEF6F8] border border-[#C8E0E6] flex items-center justify-center text-[#0F4C5C]">
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-800 border border-stone-200 tabular-nums">
                        {major.code}
                    </span>
                </div>

                <h3 className="font-bold text-base text-stone-900 mb-2 leading-snug">
                    {major.name}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed mb-5">
                    {major.description}
                </p>
            </div>

            <div>
                <div className="space-y-1.5 mb-3.5">
                    <div className="flex justify-between text-xs">
                        <span className="text-stone-600">Keterisian Kuota</span>
                        <span className="font-semibold text-stone-900 tabular-nums">
                            {major.enrolled_count} / {major.quota} ({percentFilled}%)
                        </span>
                    </div>
                    <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-300 ${
                                major.is_full ? 'bg-amber-600' : 'bg-[#0F4C5C]'
                            }`}
                            style={{ width: `${percentFilled}%` }}
                        />
                    </div>
                </div>

                {major.is_full ? (
                    <div className="flex items-center gap-1.5 text-xs text-amber-800 font-medium bg-amber-50 px-3 py-1.5 rounded-md border border-amber-200">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                        <span>Pagu Penuh (Gunakan Cadangan)</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-medium bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">Sisa {major.remaining_quota} Kursi Tersedia</span>
                    </div>
                )}
            </div>
        </article>
    );
}
