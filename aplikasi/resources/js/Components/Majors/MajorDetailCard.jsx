import React from 'react';
import { Link } from '@inertiajs/react';
import { Code2, Palette, Scissors, Leaf, CheckCircle2, Briefcase, Wrench } from 'lucide-react';

export default function MajorDetailCard({ major }) {
    const iconMap = {
        Code2,
        Palette,
        Scissors,
        Leaf,
    };

    const Icon = iconMap[major.icon] || Code2;
    const percentFilled = major.quota > 0
        ? Math.min(100, Math.round((major.enrolled_count / major.quota) * 100))
        : 0;

    return (
        <article
            id={`major-${major.code}`}
            className="scroll-mt-24 rounded-2xl border border-[#E5E7EB] bg-white p-6 flex flex-col justify-between"
        >
            <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-lg bg-[#EEF6F8] border border-[#C8E0E6] text-[#0F4C5C] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-stone-900 leading-snug">{major.name}</h2>
                            <span className="text-xs font-semibold text-stone-600 tabular-nums">
                                Kode Jurusan: {major.code}
                            </span>
                        </div>
                    </div>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed mb-5">
                    {major.description}
                </p>

                <div className="mb-5">
                    <h3 className="text-xs font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
                        <Wrench className="w-3.5 h-3.5 text-[#0F4C5C]" aria-hidden="true" />
                        Fasilitas &amp; Laboratorium
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {major.facilities?.map((f, i) => (
                            <li key={i} className="flex items-center gap-2 text-xs text-stone-700 bg-[#FAF9F6] px-2.5 py-2 rounded-lg border border-stone-200">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#0F4C5C]" aria-hidden="true" />
                                <span>{f}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mb-5">
                    <h3 className="text-xs font-semibold text-stone-700 mb-2 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-[#0F4C5C]" aria-hidden="true" />
                        Prospek Karir Lulusan
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                        {major.career_prospects?.map((c, i) => (
                            <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-md bg-stone-100 text-stone-800 border border-stone-200">
                                {c}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="bg-[#FAF9F6] p-4 rounded-lg border border-stone-200 mb-5">
                    <div className="flex justify-between items-center text-xs mb-2">
                        <span className="text-stone-600">Pagu Kuota: {major.quota} Siswa</span>
                        <span className="font-bold text-stone-900 tabular-nums">
                            {major.enrolled_count} Terdaftar ({percentFilled}%)
                        </span>
                    </div>
                    <div className="h-2 w-full bg-stone-200 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all ${major.is_full ? 'bg-amber-600' : 'bg-[#0F4C5C]'}`}
                            style={{ width: `${percentFilled}%` }}
                        />
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-stone-200 flex items-center gap-3">
                <Link
                    href="/tes-penjurusan"
                    className="flex-1 min-h-[42px] inline-flex items-center justify-center py-2 px-4 rounded-lg bg-white hover:bg-stone-100 text-stone-800 text-xs font-semibold border border-stone-300 transition-colors"
                >
                    Uji Kecocokan
                </Link>
                <Link
                    href={`/pendaftaran?major_id=${major.id}`}
                    className="flex-1 min-h-[42px] inline-flex items-center justify-center py-2 px-4 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white text-xs font-semibold transition-colors"
                >
                    Daftar Jurusan Ini
                </Link>
            </div>
        </article>
    );
}
