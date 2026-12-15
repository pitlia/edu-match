import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function Register({ assessment, majors = [], selectedMajorId = null }) {
    const recommendedMajorId = selectedMajorId || assessment?.recommended_major_id || (majors[0]?.id ?? '');
    const alternativeMajorId = assessment?.alternative_major_id || (majors.find((m) => m.id !== recommendedMajorId)?.id ?? '');

    const { data, setData, post, processing, errors } = useForm({
        assessment_id: assessment?.id || '',
        full_name: assessment?.student_name || '',
        nisn: assessment?.student_nisn || '',
        email: '',
        phone: assessment?.phone || '',
        origin_school: '',
        first_choice_major_id: recommendedMajorId,
        second_choice_major_id: alternativeMajorId,
        kk_file: null,
        ijazah_file: null,
        pasfoto_file: null,
        notes: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/pendaftaran', { forceFormData: true });
    };

    const documentFields = [
        { id: 'kk_file', key: 'kk_file', title: 'Kartu Keluarga (KK)', hint: 'PDF / JPG / PNG maks. 2MB', accept: '.pdf,.jpg,.jpeg,.png' },
        { id: 'ijazah_file', key: 'ijazah_file', title: 'Ijazah / SKL SMP', hint: 'PDF / JPG / PNG maks. 2MB', accept: '.pdf,.jpg,.jpeg,.png' },
        { id: 'pasfoto_file', key: 'pasfoto_file', title: 'Pasfoto 3x4', hint: 'JPG / PNG maks. 2MB', accept: '.jpg,.jpeg,.png' },
    ];

    return (
        <AppLayout>
            <Head title="Formulir Pendaftaran PPDB" />

            <div className="max-w-3xl mx-auto space-y-8 pt-4">
                <div className="border-b border-[#E5E7EB] pb-6">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                        Pendaftaran PPDB
                    </h1>
                    <p className="text-sm text-[#6B7280] mt-1.5">
                        Lengkapi data calon siswa, pilih program keahlian, dan lampirkan berkas persyaratan.
                    </p>
                </div>

                {assessment && (
                    <div className="p-4 rounded-xl bg-[#EEF5F7] border border-[#C6DCE1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="text-xs text-[#111827]">
                            <span className="font-bold block">Terhubung dengan hasil tes SMARTER</span>
                            <span className="text-[#4B5563]">Pilihan jurusan diisi otomatis berdasarkan skor kecocokan Anda.</span>
                        </div>
                        <Link
                            href={`/tes-penjurusan/hasil/${assessment.id}`}
                            className="text-xs font-semibold text-[#144E5A] underline underline-offset-4 shrink-0"
                        >
                            Lihat skor tes
                        </Link>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                    <section className="space-y-4">
                        <h2 className="text-base font-bold text-[#111827] pb-2 border-b border-[#E5E7EB]">
                            1. Identitas siswa
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label htmlFor="full_name" className="block text-xs font-semibold text-[#111827] mb-1.5">
                                    Nama lengkap <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="full_name"
                                    type="text"
                                    required
                                    value={data.full_name}
                                    onChange={(e) => setData('full_name', e.target.value)}
                                    className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A]"
                                    placeholder="Nama sesuai ijazah SMP"
                                />
                                {errors.full_name && <p className="text-rose-700 text-xs mt-1">{errors.full_name}</p>}
                            </div>

                            <div>
                                <label htmlFor="nisn" className="block text-xs font-semibold text-[#111827] mb-1.5">
                                    NISN <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="nisn"
                                    type="text"
                                    required
                                    aria-invalid={Boolean(errors.nisn)}
                                    aria-describedby={errors.nisn ? 'nisn_error' : undefined}
                                    value={data.nisn}
                                    onChange={(e) => setData('nisn', e.target.value)}
                                    className={`w-full min-h-[44px] bg-white border rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A] ${
                                        errors.nisn ? 'border-rose-600' : 'border-[#D1D5DB]'
                                    }`}
                                    placeholder="10 digit NISN"
                                />
                                {errors.nisn && (
                                    <p id="nisn_error" role="alert" className="text-rose-700 text-xs mt-1.5 font-medium">
                                        {errors.nisn}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="origin_school" className="block text-xs font-semibold text-[#111827] mb-1.5">
                                    Asal sekolah (SMP / MTs) <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="origin_school"
                                    type="text"
                                    required
                                    value={data.origin_school}
                                    onChange={(e) => setData('origin_school', e.target.value)}
                                    className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A]"
                                    placeholder="Nama sekolah asal"
                                />
                                {errors.origin_school && <p className="text-rose-700 text-xs mt-1">{errors.origin_school}</p>}
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-xs font-semibold text-[#111827] mb-1.5">
                                    No. WhatsApp / HP <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="phone"
                                    type="text"
                                    required
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A]"
                                    placeholder="08xxxxxxxxxx"
                                />
                                {errors.phone && <p className="text-rose-700 text-xs mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs font-semibold text-[#111827] mb-1.5">
                                    Email (opsional)
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] placeholder-[#9CA3AF] focus:border-[#144E5A]"
                                    placeholder="email@example.com"
                                />
                                {errors.email && <p className="text-rose-700 text-xs mt-1">{errors.email}</p>}
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-base font-bold text-[#111827] pb-2 border-b border-[#E5E7EB]">
                            2. Pilihan program keahlian
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="first_choice_major_id" className="block text-xs font-semibold text-[#111827] mb-1.5">
                                    Pilihan 1 (Utama) <span className="text-rose-700">*</span>
                                </label>
                                <select
                                    id="first_choice_major_id"
                                    value={data.first_choice_major_id}
                                    onChange={(e) => setData('first_choice_major_id', e.target.value)}
                                    className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#144E5A]"
                                >
                                    {majors.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.code} - {m.name} (Sisa: {Math.max(0, m.quota - m.enrolled_count)})
                                        </option>
                                    ))}
                                </select>
                                {errors.first_choice_major_id && (
                                    <p className="text-rose-700 text-xs mt-1">{errors.first_choice_major_id}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="second_choice_major_id" className="block text-xs font-semibold text-[#111827] mb-1.5">
                                    Pilihan 2 (Cadangan)
                                </label>
                                <select
                                    id="second_choice_major_id"
                                    value={data.second_choice_major_id}
                                    onChange={(e) => setData('second_choice_major_id', e.target.value)}
                                    className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#144E5A]"
                                >
                                    <option value="">Tanpa pilihan cadangan</option>
                                    {majors.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.code} - {m.name} (Sisa: {Math.max(0, m.quota - m.enrolled_count)})
                                        </option>
                                    ))}
                                </select>
                                {errors.second_choice_major_id && (
                                    <p className="text-rose-700 text-xs mt-1">{errors.second_choice_major_id}</p>
                                )}
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-base font-bold text-[#111827] pb-2 border-b border-[#E5E7EB]">
                            3. Dokumen persyaratan (opsional)
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {documentFields.map((doc) => {
                                const selectedFile = data[doc.key];
                                return (
                                    <div key={doc.id} className="p-4 rounded-xl border border-[#E5E7EB] bg-[#F7F9FA] flex flex-col justify-between gap-3">
                                        <div>
                                            <label htmlFor={doc.id} className="text-xs font-bold text-[#111827] block">
                                                {doc.title}
                                            </label>
                                            <span className="text-[11px] text-[#6B7280] block mt-0.5">{doc.hint}</span>
                                        </div>

                                        <div>
                                            <input
                                                id={doc.id}
                                                type="file"
                                                accept={doc.accept}
                                                onChange={(e) => setData(doc.key, e.target.files?.[0] || null)}
                                                className="sr-only"
                                            />
                                            <label
                                                htmlFor={doc.id}
                                                className="inline-flex items-center justify-center w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-[#D1D5DB] hover:border-[#144E5A] text-xs font-semibold text-[#111827] transition-colors"
                                            >
                                                {selectedFile ? 'Ganti berkas' : 'Pilih berkas'}
                                            </label>
                                            <p className="text-[11px] mt-1.5 truncate text-[#6B7280]">
                                                {selectedFile ? selectedFile.name : 'Belum dipilih'}
                                            </p>
                                            {errors[doc.key] && (
                                                <p className="text-rose-700 text-[11px] mt-1">{errors[doc.key]}</p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <div className="pt-5 border-t border-[#E5E7EB] flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-lg bg-[#FFC542] hover:bg-[#F5B82E] text-[#111827] font-semibold text-sm transition-colors disabled:opacity-50"
                        >
                            {processing ? 'Menyimpan pendaftaran...' : 'Kirim pendaftaran PPDB'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
