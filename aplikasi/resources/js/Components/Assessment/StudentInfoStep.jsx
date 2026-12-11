import React from 'react';
import { User } from 'lucide-react';

export default function StudentInfoStep({ data, setData, errors, onNext }) {
    return (
        <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-stone-200 pb-4">
                <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                    <User className="w-5 h-5 text-[#0F4C5C]" aria-hidden="true" />
                    Informasi Calon Peserta Didik
                </h2>
                <p className="text-xs text-stone-600 mt-1">
                    Data ini digunakan untuk menyimpan riwayat hasil evaluasi dan mencetak bukti rekomendasi.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                    <label htmlFor="student_name" className="block text-xs font-semibold text-stone-800 mb-1.5">
                        Nama Lengkap Siswa <span className="text-rose-700">*</span>
                    </label>
                    <input
                        id="student_name"
                        type="text"
                        required
                        placeholder="Nama lengkap sesuai rapor"
                        value={data.student_name}
                        onChange={(e) => setData('student_name', e.target.value)}
                        className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C] transition-colors"
                    />
                    {errors.student_name && (
                        <p className="text-rose-700 text-xs mt-1">{errors.student_name}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="student_nisn" className="block text-xs font-semibold text-stone-800 mb-1.5">
                        Nomor Induk Siswa Nasional (NISN)
                    </label>
                    <input
                        id="student_nisn"
                        type="text"
                        placeholder="10 digit nomor NISN"
                        value={data.student_nisn}
                        onChange={(e) => setData('student_nisn', e.target.value)}
                        className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C] transition-colors"
                    />
                    {errors.student_nisn && (
                        <p className="text-rose-700 text-xs mt-1">{errors.student_nisn}</p>
                    )}
                </div>

                <div>
                    <label htmlFor="student_phone" className="block text-xs font-semibold text-stone-800 mb-1.5">
                        No. WhatsApp / HP Siswa / Wali
                    </label>
                    <input
                        id="student_phone"
                        type="text"
                        placeholder="08xxxxxxxxxx"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C] transition-colors"
                    />
                    {errors.phone && (
                        <p className="text-rose-700 text-xs mt-1">{errors.phone}</p>
                    )}
                </div>
            </div>

            <div className="pt-4 border-t border-stone-200 flex justify-end">
                <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white font-semibold text-sm transition-colors"
                >
                    Lanjut ke Nilai Rapor
                </button>
            </div>
        </div>
    );
}
