import React from 'react';
import { Link } from '@inertiajs/react';

export default function MajorDetailCard({ major }) {
    const percentFilled = major.quota > 0
        ? Math.min(100, Math.round((major.enrolled_count / major.quota) * 100))
        : 0;
    const remaining = Math.max(0, major.quota - major.enrolled_count);

    return (
        <article
            id={`major-${major.code}`}
            className="scroll-mt-24 py-8 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
        >
            <div className="lg:col-span-4 space-y-3">
                <span className="text-xl font-extrabold text-[#144E5A] block leading-none">
                    {major.code}
                </span>
                <h2 className="text-xl font-bold text-[#111827] leading-snug">
                    {major.name}
                </h2>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                    {major.description}
                </p>

                <div className="pt-2 space-y-2">
                    <div className="flex justify-between text-xs">
                        <span className="text-[#6B7280]">Kuota terdaftar</span>
                        <span className="font-bold text-[#111827] tabular-nums">
                            {major.enrolled_count} / {major.quota} ({remaining} tersisa)
                        </span>
                    </div>
                    <div className="h-2 w-full bg-[#E3EBEE] rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full ${major.is_full ? 'bg-amber-600' : 'bg-[#144E5A]'}`}
                            style={{ width: `${percentFilled}%` }}
                        />
                    </div>
                </div>

                <div className="pt-3 flex flex-wrap gap-2.5">
                    <Link
                        href={`/pendaftaran?major_id=${major.id}`}
                        className="min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white text-xs font-semibold transition-colors"
                    >
                        Daftar jurusan ini
                    </Link>
                    <Link
                        href="/tes-penjurusan"
                        className="min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-lg border border-[#D1D5DB] bg-white hover:border-[#144E5A] text-[#111827] text-xs font-semibold transition-colors"
                    >
                        Tes kecocokan
                    </Link>
                </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <h3 className="text-xs font-bold text-[#111827] mb-3">
                        Fasilitas &amp; laboratorium
                    </h3>
                    <ul className="space-y-2 text-sm text-[#374151]">
                        {major.facilities?.map((f, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <span className="text-[#144E5A] font-bold">&bull;</span>
                                <span>{f}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-xs font-bold text-[#111827] mb-3">
                        Prospek karir lulusan
                    </h3>
                    <ul className="space-y-2 text-sm text-[#374151]">
                        {major.career_prospects?.map((c, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <span className="text-[#144E5A] font-bold">&bull;</span>
                                <span>{c}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    );
}
