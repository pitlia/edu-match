import React from 'react';

export default function RiasecQuizStep({
    riasecQuestions,
    data,
    onRiasecSelect,
    onPrev,
    processing,
}) {
    const likertLabels = [
        { val: 1, label: 'Sangat tidak suka' },
        { val: 2, label: 'Tidak suka' },
        { val: 3, label: 'Netral' },
        { val: 4, label: 'Suka' },
        { val: 5, label: 'Sangat suka' },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-bold text-[#111827]">Kuesioner minat RIASEC</h2>
                <p className="text-sm text-[#6B7280] mt-1">
                    Pilih skala 1 (sangat tidak suka) sampai 5 (sangat suka) untuk tiap pernyataan.
                </p>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 py-3 px-4 rounded-xl bg-[#F7F9FA] border border-[#E5E7EB] text-xs text-[#4B5563]">
                {likertLabels.map((l) => (
                    <span key={l.val} className="tabular-nums">
                        <strong className="text-[#144E5A]">{l.val}</strong> = {l.label}
                    </span>
                ))}
            </div>

            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {riasecQuestions.map((q, idx) => {
                    const currentVal = data.riasec_answers[q.id]?.value || 3;

                    return (
                        <fieldset key={q.id} className="py-5">
                            <legend className="sr-only">
                                Pernyataan {idx + 1}: {q.text}
                            </legend>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <p className="text-sm text-[#111827] leading-relaxed">
                                    <span className="font-bold text-[#144E5A] tabular-nums mr-2">
                                        {idx + 1}.
                                    </span>
                                    {q.text}
                                </p>

                                <div className="grid grid-cols-5 gap-1.5 shrink-0 sm:w-56">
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
                                                className={`min-h-[42px] rounded-lg text-xs font-bold transition-colors border tabular-nums ${
                                                    isSelected
                                                        ? 'bg-[#144E5A] border-[#144E5A] text-white'
                                                        : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#144E5A] hover:text-[#144E5A]'
                                                }`}
                                            >
                                                {val}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </fieldset>
                    );
                })}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                    type="button"
                    onClick={onPrev}
                    className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#D1D5DB] bg-white hover:bg-gray-50 text-[#111827] font-semibold text-sm transition-colors"
                >
                    Kembali ke nilai
                </button>

                <button
                    type="submit"
                    disabled={processing}
                    className="min-h-[46px] inline-flex items-center justify-center px-7 py-2.5 rounded-lg bg-[#FFC542] hover:bg-[#F5B82E] text-[#111827] font-semibold text-sm transition-colors disabled:opacity-50"
                >
                    {processing ? 'Menghitung SPK SMARTER...' : 'Hitung rekomendasi jurusan'}
                </button>
            </div>
        </div>
    );
}
