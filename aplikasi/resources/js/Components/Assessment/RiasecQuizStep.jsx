import React from 'react';
import { Brain, ArrowLeft, Check } from 'lucide-react';

export default function RiasecQuizStep({
    riasecQuestions,
    data,
    onRiasecSelect,
    onPrev,
    processing,
}) {
    const likertLabels = [
        { val: 1, label: 'Sangat Tidak Suka' },
        { val: 2, label: 'Tidak Suka' },
        { val: 3, label: 'Netral' },
        { val: 4, label: 'Suka' },
        { val: 5, label: 'Sangat Suka' },
    ];

    return (
        <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-stone-200 pb-4">
                <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-[#0F4C5C]" aria-hidden="true" />
                    Kuesioner Minat &amp; Kepribadian (RIASEC Holland Model)
                </h2>
                <p className="text-xs text-stone-600 mt-1">
                    Pilih skala 1 sampai 5 yang paling menggambarkan diri Anda untuk setiap pernyataan berikut.
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 p-3 bg-[#FAF9F6] rounded-lg border border-stone-200 text-xs text-stone-700">
                {likertLabels.map((l) => (
                    <div key={l.val} className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-md bg-white border border-stone-300 text-[#0F4C5C] font-bold flex items-center justify-center text-[11px] tabular-nums">
                            {l.val}
                        </span>
                        <span>{l.label}</span>
                    </div>
                ))}
            </div>

            <div className="space-y-3.5">
                {riasecQuestions.map((q, idx) => {
                    const currentVal = data.riasec_answers[q.id]?.value || 3;

                    return (
                        <fieldset
                            key={q.id}
                            className="bg-[#FAF9F6] border border-stone-200 p-4 sm:p-5 rounded-xl"
                        >
                            <legend className="sr-only">
                                Pernyataan {idx + 1}: {q.text}
                            </legend>
                            <div className="flex items-start gap-3 mb-4">
                                <span className="text-xs font-bold text-[#0F4C5C] bg-[#EEF6F8] px-2 py-0.5 rounded-md border border-[#C8E0E6] tabular-nums shrink-0">
                                    #{idx + 1}
                                </span>
                                <p className="text-sm font-medium text-stone-900 leading-relaxed">
                                    {q.text}
                                </p>
                            </div>

                            <div className="grid grid-cols-5 gap-2 sm:gap-3 max-w-md ml-auto">
                                {[1, 2, 3, 4, 5].map((val) => {
                                    const isSelected = currentVal === val;
                                    const labelObj = likertLabels.find((item) => item.val === val);
                                    return (
                                        <button
                                            key={val}
                                            type="button"
                                            aria-pressed={isSelected}
                                            aria-label={`Skala ${val}: ${labelObj?.label}`}
                                            onClick={() => onRiasecSelect(q.id, q.category, val)}
                                            className={`min-h-[44px] py-2 rounded-lg text-xs font-bold transition-colors flex flex-col items-center justify-center gap-0.5 border tabular-nums ${
                                                isSelected
                                                    ? 'bg-[#0F4C5C] border-[#0F4C5C] text-white'
                                                    : 'bg-white border-stone-300 text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                                            }`}
                                        >
                                            <span>{val}</span>
                                            {isSelected && <Check className="w-3 h-3 text-white" aria-hidden="true" />}
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>
                    );
                })}
            </div>

            <div className="pt-5 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                    type="button"
                    onClick={onPrev}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-semibold text-sm transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Kembali ke Nilai
                </button>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-7 py-2.5 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white font-semibold text-sm transition-colors disabled:opacity-50"
                >
                    {processing ? 'Menghitung SPK SMARTER...' : 'Hitung Rekomendasi Jurusan'}
                </button>
            </div>
        </div>
    );
}
