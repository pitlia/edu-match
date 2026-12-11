import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import PrimaryRecommendationCard from '../Components/Result/PrimaryRecommendationCard';
import AlternativeRecommendationCard from '../Components/Result/AlternativeRecommendationCard';
import MajorRankingList from '../Components/Result/MajorRankingList';
import SmarterMathBreakdown from '../Components/Result/SmarterMathBreakdown';

export default function Result({ assessment }) {
    const results = assessment.results;
    const ranking = results.ranking || [];
    const primary = results.primary_recommendation;
    const alternative = results.alternative_recommendation;

    return (
        <AppLayout>
            <Head title={`Hasil Rekomendasi - ${assessment.student_name}`} />

            <div className="max-w-4xl mx-auto space-y-8 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E7EB] pb-6">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                            Hasil rekomendasi penjurusan
                        </h1>
                        <p className="text-sm text-[#6B7280] mt-1.5">
                            Calon siswa: <span className="text-[#111827] font-semibold">{assessment.student_name}</span>
                            {assessment.student_nisn && ` (NISN: ${assessment.student_nisn})`}
                        </p>
                    </div>

                    <div className="flex items-center gap-2 print:hidden">
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="min-h-[40px] px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-[#111827] text-xs font-semibold border border-[#D1D5DB] transition-colors"
                        >
                            Cetak hasil
                        </button>
                        <Link
                            href="/tes-penjurusan"
                            className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-[#111827] text-xs font-semibold border border-[#D1D5DB] transition-colors"
                        >
                            Tes ulang
                        </Link>
                    </div>
                </div>

                <PrimaryRecommendationCard primary={primary} assessmentId={assessment.id} />

                <AlternativeRecommendationCard alternative={alternative} assessmentId={assessment.id} />

                <MajorRankingList ranking={ranking} />

                <SmarterMathBreakdown ranking={ranking} />
            </div>
        </AppLayout>
    );
}
