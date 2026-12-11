import React from 'react';
import { Link } from '@inertiajs/react';
import { CheckCircle2, AlertTriangle, UserCheck } from 'lucide-react';

export default function PrimaryRecommendationCard({ primary, assessmentId }) {
    if (!primary) return null;
    const isPrimaryFull = primary.is_full;

    return (
        <div className="rounded-2xl border border-[#144E5A] bg-[#144E5A] p-6 sm:p-8 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white/15 text-white border border-white/25 inline-block mb-3">
                        Rekomendasi Utama (Peringkat #1)
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                        {primary.name} ({primary.code})
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-100 max-w-xl leading-relaxed">
                        Profil nilai akademik dan minat RIASEC Anda menunjukkan kecocokan tertinggi pada kompetensi keahlian ini berdasarkan bobot ROC multi-profil.
                    </p>
                </div>

                <div className="flex flex-col items-center justify-center p-5 bg-[#0B3B48] rounded-xl border border-white/20 min-w-[160px]">
                    <span className="text-xs text-stone-200 font-medium mb-1">Skor Kecocokan</span>
                    <div className="text-4xl sm:text-5xl font-extrabold text-white tabular-nums">
                        {primary.percentage}%
                    </div>
                </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    {isPrimaryFull ? (
                        <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-100 bg-amber-900/50 px-3 py-1.5 rounded-md border border-amber-300/40">
                            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                            <span className="tabular-nums">
                                Pagu Penuh ({primary.enrolled_count}/{primary.quota}). Pertimbangkan jurusan cadangan.
                            </span>
                        </div>
                    ) : (
                        <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-100 bg-emerald-900/50 px-3 py-1.5 rounded-md border border-emerald-300/40">
                            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                            <span className="tabular-nums">
                                Kuota Tersedia ({primary.enrolled_count}/{primary.quota} Terisi &bull; Sisa {primary.remaining_quota} Kursi)
                            </span>
                        </div>
                    )}
                </div>

                <Link
                    href={`/pendaftaran?assessment_id=${assessmentId}`}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#FFC542] text-[#111827] font-bold text-sm hover:bg-[#F5B82E] transition-colors"
                >
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                    Lanjut Daftar dengan Rekomendasi Ini
                </Link>
            </div>
        </div>
    );
}
