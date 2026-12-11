import React from 'react';

export default function AcademicScoresStep({ data, onAcademicChange, onNext, onPrev }) {
    const subjects = [
        {
            key: 'MAT',
            label: 'Matematika',
            hint: 'Prioritas utama untuk RPL (logika dan algoritma).',
        },
        {
            key: 'IPA',
            label: 'Ilmu Pengetahuan Alam (IPA)',
            hint: 'Prioritas utama untuk ATPH (sains terapan dan biologi).',
        },
        {
            key: 'BIND',
            label: 'Bahasa Indonesia',
            hint: 'Mendukung komunikasi verbal, literasi, dan narasi visual.',
        },
        {
            key: 'BING',
            label: 'Bahasa Inggris',
            hint: 'Mendukung dokumentasi teknis dan istilah industri.',
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-bold text-[#111827]">Nilai rapor akademik (0 - 100)</h2>
                <p className="text-sm text-[#6B7280] mt-1">
                    Geser atau sesuaikan rata-rata nilai semester 1-5 untuk 4 mata pelajaran pokok.
                </p>
            </div>

            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {subjects.map((subject) => (
                    <div key={subject.key} className="py-5">
                        <div className="flex items-baseline justify-between gap-4 mb-2">
                            <label htmlFor={`score-${subject.key}`} className="font-semibold text-sm text-[#111827]">
                                {subject.label}
                            </label>
                            <span className="text-lg font-extrabold text-[#144E5A] tabular-nums">
                                {data.academic[subject.key]}
                            </span>
                        </div>
                        <input
                            id={`score-${subject.key}`}
                            type="range"
                            min="0"
                            max="100"
                            value={data.academic[subject.key]}
                            onChange={(e) => onAcademicChange(subject.key, e.target.value)}
                            className="w-full accent-[#144E5A] mb-1.5"
                        />
                        <p className="text-xs text-[#6B7280]">{subject.hint}</p>
                    </div>
                ))}
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
                <button
                    type="button"
                    onClick={onPrev}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#D1D5DB] bg-white hover:bg-gray-50 text-[#111827] font-semibold text-sm transition-colors"
                >
                    Kembali
                </button>
                <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white font-semibold text-sm transition-colors"
                >
                    Lanjut ke kuesioner minat
                </button>
            </div>
        </div>
    );
}
