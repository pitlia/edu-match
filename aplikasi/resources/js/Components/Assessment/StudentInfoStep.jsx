import React from 'react';

export default function StudentInfoStep({ data, setData, errors, clearErrors, onNext }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-bold text-[#111827]">Data diri calon siswa</h2>
                <p className="text-sm text-[#6B7280] mt-1">
                    Digunakan untuk menyimpan hasil evaluasi dan menghubungkannya ke formulir PPDB.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                    <label htmlFor="student_name" className="block text-xs font-semibold text-[#111827] mb-1.5">
                        Nama lengkap <span className="text-rose-700">*</span>
                    </label>
                    <input
                        id="student_name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.student_name)}
                        aria-describedby={errors.student_name ? 'student_name_error' : undefined}
                        placeholder="Nama lengkap sesuai rapor"
                        value={data.student_name}
                        onChange={(e) => {
                            setData('student_name', e.target.value);
                            if (errors.student_name && e.target.value.trim()) {
                                clearErrors?.('student_name');
                            }
                        }}
                        className={`w-full min-h-[44px] bg-white border rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A] transition-colors ${
                            errors.student_name ? 'border-rose-600' : 'border-[#D1D5DB]'
                        }`}
                    />
                    {errors.student_name && (
                        <p id="student_name_error" role="alert" className="text-rose-700 text-xs mt-1.5 font-medium">
                            {errors.student_name}
                        </p>
                    )}
                </div>

                <div>
                    <label htmlFor="student_nisn" className="block text-xs font-semibold text-[#111827] mb-1.5">
                        NISN (opsional)
                    </label>
                    <input
                        id="student_nisn"
                        type="text"
                        placeholder="10 digit nomor NISN"
                        value={data.student_nisn}
                        onChange={(e) => setData('student_nisn', e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A] transition-colors"
                    />
                    {errors.student_nisn && (
                        <p className="text-rose-700 text-xs mt-1">{errors.student_nisn}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="student_phone" className="block text-xs font-semibold text-[#111827] mb-1.5">
                        No. WhatsApp / HP (opsional)
                    </label>
                    <input
                        id="student_phone"
                        type="text"
                        placeholder="08xxxxxxxxxx"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A] transition-colors"
                    />
                    {errors.phone && (
                        <p className="text-rose-700 text-xs mt-1">{errors.phone}</p>
                    )}
                </div>
            </div>

            <div className="pt-5 border-t border-[#E5E7EB] flex justify-end">
                <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white font-semibold text-sm transition-colors"
                >
                    Lanjut ke nilai rapor
                </button>
            </div>
        </div>
    );
}
