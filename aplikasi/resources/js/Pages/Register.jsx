import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import { CheckCircle2, FileText, User, GraduationCap, Upload } from 'lucide-react';

export default function Register({ assessment, majors = [] }) {
    const recommendedMajorId = assessment?.recommended_major_id || (majors[0]?.id ?? '');
    const alternativeMajorId = assessment?.alternative_major_id || (majors[1]?.id ?? '');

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
        {
            id: 'kk_file',
            key: 'kk_file',
            title: 'Kartu Keluarga (KK)',
            hint: 'PDF / JPG / PNG maks. 2MB',
            accept: '.pdf,.jpg,.jpeg,.png',
        },
        {
            id: 'ijazah_file',
            key: 'ijazah_file',
            title: 'Ijazah / SKL SMP',
            hint: 'PDF / JPG / PNG maks. 2MB',
            accept: '.pdf,.jpg,.jpeg,.png',
        },
        {
            id: 'pasfoto_file',
            key: 'pasfoto_file',
            title: 'Pasfoto Berwarna 3x4',
            hint: 'JPG / PNG maks. 2MB',
            accept: '.jpg,.jpeg,.png',
        },
    ];

    return (
        <AppLayout>
            <Head title="Formulir Pendaftaran PPDB" />

            <div className="max-w-3xl mx-auto space-y-6">
                <div className="border-b border-stone-200 pb-5">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                        Formulir Registrasi Calon Siswa Baru (PPDB)
                    </h1>
                    <p className="text-sm text-stone-600 mt-1">
                        Lengkapi biodata calon peserta didik, konfirmasi pilihan jurusan, dan unggah berkas persyaratan.
                    </p>
                </div>

                {assessment && (
                    <div className="p-4 rounded-xl bg-[#EEF6F8] border border-[#C8E0E6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-[#0F4C5C] text-white flex items-center justify-center shrink-0">
                                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <span className="text-xs font-bold text-stone-900 block">
                                    Terhubung dengan Hasil Asesmen SPK SMARTER
                                </span>
                                <p className="text-xs text-stone-700">
                                    Pilihan jurusan utama &amp; cadangan telah diisi otomatis dari hasil tes Anda.
                                </p>
                            </div>
                        </div>
                        <Link
                            href={`/tes-penjurusan/hasil/${assessment.id}`}
                            className="text-xs text-[#0F4C5C] font-semibold underline underline-offset-4 shrink-0"
                        >
                            Lihat Rincian Skor
                        </Link>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-6">
                    <div className="space-y-4">
                        <h2 className="text-base font-bold text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
                            <User className="w-4 h-4 text-[#0F4C5C]" aria-hidden="true" />
                            Identitas Pribadi
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                                <label htmlFor="full_name" className="block text-xs font-semibold text-stone-800 mb-1.5">
                                    Nama Lengkap Siswa <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="full_name"
                                    type="text"
                                    required
                                    value={data.full_name}
                                    onChange={(e) => setData('full_name', e.target.value)}
                                    className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C]"
                                    placeholder="Nama lengkap sesuai ijazah SMP"
                                />
                                {errors.full_name && <p className="text-rose-700 text-xs mt-1">{errors.full_name}</p>}
                            </div>

                            <div>
                                <label htmlFor="nisn" className="block text-xs font-semibold text-stone-800 mb-1.5">
                                    NISN <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="nisn"
                                    type="text"
                                    required
                                    value={data.nisn}
                                    onChange={(e) => setData('nisn', e.target.value)}
                                    className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C]"
                                    placeholder="10 digit NISN"
                                />
                                {errors.nisn && <p className="text-rose-700 text-xs mt-1">{errors.nisn}</p>}
                            </div>

                            <div>
                                <label htmlFor="origin_school" className="block text-xs font-semibold text-stone-800 mb-1.5">
                                    Asal Sekolah (SMP / MTs) <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="origin_school"
                                    type="text"
                                    required
                                    value={data.origin_school}
                                    onChange={(e) => setData('origin_school', e.target.value)}
                                    className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C]"
                                    placeholder="Nama SMP / MTs asal"
                                />
                                {errors.origin_school && <p className="text-rose-700 text-xs mt-1">{errors.origin_school}</p>}
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-xs font-semibold text-stone-800 mb-1.5">
                                    No. Handphone / WhatsApp <span className="text-rose-700">*</span>
                                </label>
                                <input
                                    id="phone"
                                    type="text"
                                    required
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C]"
                                    placeholder="08xxxxxxxxxx"
                                />
                                {errors.phone && <p className="text-rose-700 text-xs mt-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs font-semibold text-stone-800 mb-1.5">
                                    Alamat Email Aktif
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-500 focus:bg-white focus:border-[#0F4C5C]"
                                    placeholder="email@example.com"
                                />
                                {errors.email && <p className="text-rose-700 text-xs mt-1">{errors.email}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-2">
                        <h2 className="text-base font-bold text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
                            <GraduationCap className="w-4 h-4 text-[#0F4C5C]" aria-hidden="true" />
                            Pilihan Program Keahlian
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="first_choice_major_id" className="block text-xs font-semibold text-stone-800 mb-1.5">
                                    Pilihan 1 (Utama) <span className="text-rose-700">*</span>
                                </label>
                                <select
                                    id="first_choice_major_id"
                                    value={data.first_choice_major_id}
                                    onChange={(e) => setData('first_choice_major_id', e.target.value)}
                                    className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 focus:bg-white focus:border-[#0F4C5C]"
                                >
                                    {majors.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.name} ({m.code}) - Sisa Pagu: {Math.max(0, m.quota - m.enrolled_count)}
                                        </option>
                                    ))}
                                </select>
                                {errors.first_choice_major_id && (
                                    <p className="text-rose-700 text-xs mt-1">{errors.first_choice_major_id}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="second_choice_major_id" className="block text-xs font-semibold text-stone-800 mb-1.5">
                                    Pilihan 2 (Alternatif Cadangan)
                                </label>
                                <select
                                    id="second_choice_major_id"
                                    value={data.second_choice_major_id}
                                    onChange={(e) => setData('second_choice_major_id', e.target.value)}
                                    className="w-full min-h-[44px] bg-[#FAF9F6] border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 focus:bg-white focus:border-[#0F4C5C]"
                                >
                                    <option value="">Tanpa Pilihan Cadangan</option>
                                    {majors.map((m) => (
                                        <option key={m.id} value={m.id}>
                                            {m.name} ({m.code}) - Sisa Pagu: {Math.max(0, m.quota - m.enrolled_count)}
                                        </option>
                                    ))}
                                </select>
                                {errors.second_choice_major_id && (
                                    <p className="text-rose-700 text-xs mt-1">{errors.second_choice_major_id}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-2">
                        <h2 className="text-base font-bold text-stone-900 flex items-center gap-2 border-b border-stone-200 pb-3">
                            <FileText className="w-4 h-4 text-[#0F4C5C]" aria-hidden="true" />
                            Kelengkapan Dokumen (Opsional saat Pengisian Awal)
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {documentFields.map((doc) => {
                                const selectedFile = data[doc.key];
                                return (
                                    <div
                                        key={doc.id}
                                        className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200 flex flex-col justify-between gap-3"
                                    >
                                        <div>
                                            <label htmlFor={doc.id} className="text-xs font-bold text-stone-900 block mb-1">
                                                {doc.title}
                                            </label>
                                            <span className="text-[11px] text-stone-600 block">{doc.hint}</span>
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
                                                className="inline-flex items-center justify-center gap-1.5 w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-white border border-stone-300 hover:bg-stone-100 text-xs font-semibold text-stone-800 transition-colors"
                                            >
                                                <Upload className="w-3.5 h-3.5 text-[#0F4C5C]" aria-hidden="true" />
                                                <span>{selectedFile ? 'Ganti Berkas' : 'Pilih Berkas'}</span>
                                            </label>
                                            <p className="text-[11px] mt-1.5 truncate text-stone-600">
                                                {selectedFile ? selectedFile.name : 'Belum ada file dipilih'}
                                            </p>
                                            {errors[doc.key] && (
                                                <p className="text-rose-700 text-[11px] mt-1">{errors[doc.key]}</p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="pt-5 border-t border-stone-200 flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white font-semibold text-sm transition-colors disabled:opacity-50"
                        >
                            {processing ? 'Menyimpan Registrasi...' : 'Kirim Pendaftaran PPDB'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
