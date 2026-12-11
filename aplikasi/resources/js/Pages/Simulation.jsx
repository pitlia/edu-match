import React, { useState } from 'react';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function Simulation({ samples = [], metrics }) {
    const { flash } = usePage().props;
    const [selectedSample, setSelectedSample] = useState(samples[0] || null);
    const csvForm = useForm({
        csv_file: null,
        replace_existing: false,
    });

    const handleCsvImport = (e) => {
        e.preventDefault();
        csvForm.post('/validasi-ta/import-csv', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => csvForm.reset('csv_file'),
        });
    };

    const downloadCsvTemplate = () => {
        const header = 'student_name,actual_major_code,MAT,IPA,BIND,BING,RIASEC_R,RIASEC_I,RIASEC_A,RIASEC_S,RIASEC_E,RIASEC_C\n';
        const row = 'Budi Santoso,RPL,90,82,78,86,45,92,50,55,60,88\n';
        const blob = new Blob([header + row], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'template-ground-truth-edumatch.csv';
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <AppLayout>
            <Head title="Validasi TA - SMARTER SPK" />

            <div className="space-y-10 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E7EB] pb-6">
                    <div className="max-w-2xl">
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                            Validasi model SMARTER
                        </h1>
                        <p className="text-sm text-[#6B7280] mt-1.5">
                            Uji akurasi terhadap {metrics.total_samples} sampel ground truth dari database serta uji sensitivitas Spearman pada perturbasi skor &plusmn;5%.
                        </p>
                    </div>

                    <Link
                        href="/tes-penjurusan"
                        className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-lg bg-[#FFC542] hover:bg-[#F5B82E] text-[#111827] text-sm font-semibold transition-colors shrink-0"
                    >
                        Coba asesmen siswa
                    </Link>
                </div>

                {flash?.success && (
                    <div className="p-3.5 rounded-xl bg-[#EEF5F7] border border-[#C6DCE1] text-xs font-semibold text-[#144E5A]">
                        {flash.success}
                    </div>
                )}

                {/* Strip Metrik Terhitung */}
                <dl className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#E5E7EB] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
                    <div className="py-5 sm:px-5 first:sm:pl-0">
                        <dt className="text-xs text-[#6B7280]">Akurasi ground truth</dt>
                        <dd className="text-3xl font-extrabold text-[#144E5A] tabular-nums mt-1">
                            {metrics.accuracy}%
                        </dd>
                    </div>
                    <div className="py-5 sm:px-5">
                        <dt className="text-xs text-[#6B7280]">Prediksi cocok</dt>
                        <dd className="text-3xl font-extrabold text-[#111827] tabular-nums mt-1">
                            {metrics.correct_predictions}/{metrics.total_samples}
                        </dd>
                    </div>
                    <div className="py-5 sm:px-5">
                        <dt className="text-xs text-[#6B7280]">Rata-rata Spearman (r_s)</dt>
                        <dd className="text-3xl font-extrabold text-[#144E5A] tabular-nums mt-1">
                            {metrics.spearman_avg}
                        </dd>
                    </div>
                    <div className="py-5 sm:px-5 last:sm:pr-0">
                        <dt className="text-xs text-[#6B7280]">Ketahanan peringkat #1</dt>
                        <dd className="text-3xl font-extrabold text-[#111827] tabular-nums mt-1">
                            {metrics.rank_reversal_resist}%
                        </dd>
                    </div>
                </dl>

                {/* Import CSV Dataset */}
                <form
                    onSubmit={handleCsvImport}
                    className="p-5 rounded-2xl bg-[#F7F9FA] border border-[#E5E7EB] flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                    <div className="space-y-1">
                        <h2 className="text-sm font-bold text-[#111827]">Import dataset Ground Truth (CSV)</h2>
                        <p className="text-xs text-[#6B7280]">
                            Unggah data siswa asli dari Excel/CSV untuk menghitung ulang akurasi dan sensitivitas secara dinamis.
                        </p>
                        <button
                            type="button"
                            onClick={downloadCsvTemplate}
                            className="text-xs font-semibold text-[#144E5A] underline underline-offset-4"
                        >
                            Unduh contoh template CSV
                        </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <input
                            type="file"
                            accept=".csv,.txt"
                            onChange={(e) => csvForm.setData('csv_file', e.target.files?.[0] || null)}
                            className="text-xs text-[#374151] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border file:border-[#D1D5DB] file:bg-white file:text-xs file:font-semibold"
                        />
                        <label className="flex items-center gap-1.5 text-xs text-[#4B5563]">
                            <input
                                type="checkbox"
                                checked={csvForm.data.replace_existing}
                                onChange={(e) => csvForm.setData('replace_existing', e.target.checked)}
                                className="accent-[#144E5A]"
                            />
                            Ganti data lama
                        </label>
                        <button
                            type="submit"
                            disabled={csvForm.processing || !csvForm.data.csv_file}
                            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white text-xs font-semibold disabled:opacity-50"
                        >
                            {csvForm.processing ? 'Mengimpor...' : 'Import CSV'}
                        </button>
                    </div>
                    {csvForm.errors.csv_file && (
                        <p className="text-rose-700 text-xs">{csvForm.errors.csv_file}</p>
                    )}
                </form>

                {samples.length === 0 ? (
                    <div className="py-10 text-center border-b border-[#E5E7EB]">
                        <p className="text-sm font-semibold text-[#111827]">Belum ada data sampel uji.</p>
                        <p className="text-xs text-[#6B7280] mt-1">
                            Unggah file CSV di atas untuk menjalankan evaluasi model SMARTER.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                        <div className="lg:col-span-8 space-y-3">
                            <div>
                                <h2 className="text-base font-bold text-[#111827]">
                                    Matriks pengujian ({samples.length} sampel)
                                </h2>
                                <p className="text-xs text-[#6B7280] mt-0.5">
                                    Pilih nama siswa untuk melihat rincian peringkat 4 jurusan.
                                </p>
                            </div>

                            <div className="overflow-x-auto border-y border-[#E5E7EB]">
                                <table className="w-full text-left text-xs text-[#374151]">
                                    <thead className="bg-[#F7F9FA] text-[#4B5563] font-semibold border-b border-[#E5E7EB]">
                                        <tr>
                                            <th className="py-3 px-3">Nama sampel</th>
                                            <th className="py-3 px-3">Riil</th>
                                            <th className="py-3 px-3">Prediksi</th>
                                            <th className="py-3 px-3">Skor</th>
                                            <th className="py-3 px-3 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#E5E7EB]">
                                        {samples.map((s) => {
                                            const isSelected = selectedSample?.id === s.id;
                                            return (
                                                <tr key={s.id} className={isSelected ? 'bg-[#EEF5F7]' : 'hover:bg-[#F7F9FA]'}>
                                                    <td className="py-2 px-2">
                                                        <button
                                                            type="button"
                                                            aria-pressed={isSelected}
                                                            onClick={() => setSelectedSample(s)}
                                                            className="w-full text-left px-2 py-1.5 rounded-md font-semibold text-[#111827] hover:text-[#144E5A] transition-colors"
                                                        >
                                                            {s.name}
                                                        </button>
                                                    </td>
                                                    <td className="py-3 px-3 font-semibold text-[#374151]">{s.actual}</td>
                                                    <td className="py-3 px-3 font-bold text-[#144E5A]">{s.predicted}</td>
                                                    <td className="py-3 px-3 font-semibold text-[#111827] tabular-nums">{s.percentage}%</td>
                                                    <td className="py-3 px-3 text-right space-x-3 whitespace-nowrap">
                                                        <span className={`font-semibold ${s.is_match ? 'text-emerald-700' : 'text-amber-700'}`}>
                                                            {s.is_match ? 'Akurat' : 'Meleset'}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => router.delete(`/validasi-ta/samples/${s.id}`, { preserveScroll: true })}
                                                            className="text-rose-700 hover:underline font-medium"
                                                        >
                                                            Hapus
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="lg:col-span-4 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FA] p-6 space-y-5">
                            <div className="border-b border-[#E5E7EB] pb-3">
                                <span className="text-xs text-[#6B7280] block">Detail sampel terpilih</span>
                                <h3 className="font-bold text-base text-[#111827] mt-0.5">{selectedSample?.name}</h3>
                            </div>

                            <div className="flex justify-between text-xs">
                                <span className="text-[#6B7280]">Riil / Prediksi</span>
                                <span className="font-bold text-[#144E5A]">
                                    {selectedSample?.actual} / {selectedSample?.predicted}
                                </span>
                            </div>

                            <div className="space-y-3">
                                {selectedSample?.ranking?.map((r) => (
                                    <div key={r.code} className="space-y-1 text-xs">
                                        <div className="flex justify-between items-baseline gap-2">
                                            <span className="font-semibold text-[#111827]">
                                                #{r.rank} {r.code}
                                            </span>
                                            <span className="font-bold text-[#144E5A] tabular-nums">
                                                {r.percentage}%
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[#E3EBEE] rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#144E5A] rounded-full"
                                                style={{ width: `${r.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                <div className="border-t border-[#E5E7EB] pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                    <div>
                        <h3 className="font-bold text-[#144E5A] mb-1">1. Rank Order Centroid (ROC)</h3>
                        <p className="font-mono text-[#111827] mb-1">w_k = (1/K) * &sum;(1/i)</p>
                        <p className="text-[#6B7280]">Pembobotan dari urutan prioritas kriteria per jurusan.</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-[#144E5A] mb-1">2. Fungsi Utilitas SMART</h3>
                        <p className="font-mono text-[#111827] mb-1">u(x) = (x - C_min) / (C_max - C_min)</p>
                        <p className="text-[#6B7280]">Normalisasi linier nilai mentah ke rentang [0, 1].</p>
                    </div>
                    <div>
                        <h3 className="font-bold text-[#144E5A] mb-1">3. Korelasi Spearman</h3>
                        <p className="font-mono text-[#111827] mb-1">r_s = 1 - (6&sum;d_i^2) / (n(n^2 - 1))</p>
                        <p className="text-[#6B7280]">Mengukur stabilitas urutan peringkat saat skor diuji &plusmn;5%.</p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
