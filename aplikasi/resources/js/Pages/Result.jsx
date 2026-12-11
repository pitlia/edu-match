import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import PrimaryRecommendationCard from '../Components/Result/PrimaryRecommendationCard';
import MajorRankingList from '../Components/Result/MajorRankingList';
import SmarterMathBreakdown from '../Components/Result/SmarterMathBreakdown';

export default function Result({ assessment }) {
    const results = assessment.results || {};
    const ranking = results.ranking || [];
    const primary = results.primary_recommendation;
    const second = ranking[1] || null;
    const alternative = results.alternative_recommendation;

    return (
        <AppLayout>
            <Head title={`Hasil Rekomendasi - ${assessment.student_name}`} />

            <div className="max-w-3xl mx-auto space-y-8 pt-4 sm:pt-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-[2rem] font-extrabold tracking-tight text-[#111827] leading-tight">
                            Hasil rekomendasi penjurusan
                        </h1>
                        <p className="text-sm text-[#4B5563] mt-1">
                            {assessment.student_name}
                            {assessment.student_nisn ? `, NISN ${assessment.student_nisn}` : ''}
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5 print:hidden">
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="min-h-[40px] px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-[#111827] text-xs font-semibold border border-[#CBD5E1] transition-colors"
                        >
                            Cetak hasil
                        </button>
                        <Link
                            href="/tes-penjurusan"
                            className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-lg bg-white hover:bg-gray-50 text-[#111827] text-xs font-semibold border border-[#CBD5E1] transition-colors"
                        >
                            Tes ulang
                        </Link>
                    </div>
                </div>

                <PrimaryRecommendationCard
                    primary={primary}
                    second={second}
                    assessmentId={assessment.id}
                />

                <MajorRankingList
                    ranking={ranking}
                    alternative={alternative}
                    assessmentId={assessment.id}
                />

                <SmarterMathBreakdown ranking={ranking} />
            </div>
        </AppLayout>
    );
}
