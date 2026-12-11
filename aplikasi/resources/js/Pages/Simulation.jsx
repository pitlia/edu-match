import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import { CheckCircle2, XCircle, BarChart2, Layers } from 'lucide-react';

export default function Simulation({ samples = [], metrics }) {
    const [selectedSample, setSelectedSample] = useState(samples[0] || null);

    return (
        <AppLayout>
            <Head title="Laboratorium Validasi TA - SMARTER SPK" />

            <div className="max-w-6xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-6">
                    <div>
                        <p className="text-xs font-semibold text-[#0F4C5C] mb-1.5">
                            Modul Pengujian Empiris Tugas Akhir
                        </p>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                            Validasi Ground Truth &amp; Uji Sensitivitas Model
                        </h1>
                        <p className="text-sm text-stone-600 mt-1 max-w-2xl">
                            Evaluasi kecocokan prediksi SMARTER terhadap {metrics.total_samples} sampel siswa historis serta uji kestabilan peringkat Spearman di bawah perturbasi skor &plusmn;5%.
                        </p>
                    </div>

                    <Link
                        href="/tes-penjurusan"
                        className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white text-sm font-semibold transition-colors shrink-0"
                    >
                        Coba Asesmen Siswa
                    </Link>
                </div>

                {/* Ringkasan Metrik Terhitung */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-5 rounded-xl bg-white border border-stone-200">
                        <dt className="text-xs font-semibold text-stone-600 mb-1">Akurasi Ground Truth</dt>
                        <dd className="text-3xl font-extrabold text-emerald-700 tabular-nums">
                            {metrics.accuracy}%
                        </dd>
                        <span className="text-xs text-stone-600 mt-1 block">
                            Target evaluasi: &ge; 80%
                        </span>
                    </div>

                    <div className="p-5 rounded-xl bg-white border border-stone-200">
                        <dt className="text-xs font-semibold text-stone-600 mb-1">Prediksi Cocok</dt>
                        <dd className="text-3xl font-extrabold text-stone-900 tabular-nums">
                            {metrics.correct_predictions} / {metrics.total_samples}
                        </dd>
                        <span className="text-xs text-stone-600 mt-1 block">Sampel historis teruji</span>
                    </div>

                    <div className="p-5 rounded-xl bg-white border border-stone-200">
                        <dt className="text-xs font-semibold text-stone-600 mb-1">Rata-rata Spearman (r_s)</dt>
                        <dd className="text-3xl font-extrabold text-[#0F4C5C] tabular-nums">
                            {metrics.spearman_avg}
                        </dd>
                        <span className="text-xs text-stone-600 mt-1 block">
                            Dihitung pada perturbasi skor &plusmn;5%
                        </span>
                    </div>

                    <div className="p-5 rounded-xl bg-white border border-stone-200">
                        <dt className="text-xs font-semibold text-stone-600 mb-1">Ketahanan Peringkat #1</dt>
                        <dd className="text-3xl font-extrabold text-stone-900 tabular-nums">
                            {metrics.rank_reversal_resist}%
                        </dd>
                        <span className="text-xs text-stone-600 mt-1 block">
                            Konsistensi pilihan utama saat uji sensitivitas
                        </span>
                    </div>
                </dl>

                {/* Matriks Sampel & Detail Peringkat */}
                {samples.length === 0 ? (
                    <div className="rounded-xl border border-stone-200 bg-white p-10 text-center">
                        <p className="text-sm font-semibold text-stone-900">Belum ada data sampel uji.</p>
                        <p className="text-xs text-stone-600 mt-1">
                            Tambahkan dataset ground truth di controller untuk menjalankan evaluasi model.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 rounded-xl border border-stone-200 bg-white p-6 space-y-4">
                            <div>
                                <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
                                    <BarChart2 className="w-5 h-5 text-[#0F4C5C]" aria-hidden="true" />
                                    Matriks Pengujian Ground Truth ({samples.length} Sampel)
                                </h2>
                                <p className="text-xs text-stone-600 mt-1">
                                    Pilih nama sampel untuk meninjau rincian peringkat 4 jurusan hasil komputasi SMARTER.
                                </p>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs text-stone-700">
                                    <thead className="bg-stone-100 text-stone-700 font-semibold border-y border-stone-200">
                                        <tr>
                                            <th className="p-3">Nama Sampel</th>
                                            <th className="p-3">Jurusan Riil</th>
                                            <th className="p-3">Prediksi</th>
                                            <th className="p-3">Skor</th>
                                            <th className="p-3 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone-200">
                                        {samples.map((s, idx) => {
                                            const isSelected = selectedSample?.name === s.name;
                                            return (
                                                <tr
                                                    key={idx}
                                                    className={isSelected ? 'bg-[#EEF6F8]' : 'hover:bg-[#FAF9F6]'}
                                                >
                                                    <td className="p-2">
                                                        <button
                                                            type="button"
                                                            aria-pressed={isSelected}
                                                            onClick={() => setSelectedSample(s)}
                                                            className="w-full text-left px-2 py-1.5 rounded-md font-semibold text-stone-900 hover:text-[#0F4C5C] transition-colors"
                                                        >
                                                            {s.name}
                                                        </button>
                                                    </td>
                                                    <td className="p-3">
                                                        <span className="font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-800 border border-stone-200">
                                                            {s.actual}
                                                        </span>
                                                    </td>
                                                    <td className="p-3">
                                                        <span className="font-bold px-2 py-0.5 rounded-md bg-[#EEF6F8] text-[#0F4C5C] border border-[#C8E0E6]">
                                                            {s.predicted}
                                                        </span>
                                                    </td>
                                                    <td className="p-3 font-semibold text-stone-900 tabular-nums">
                                                        {s.percentage}%
                                                    </td>
                                                    <td className="p-3 text-right">
                                                        {s.is_match ? (
                                                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                                                <CheckCircle2 className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                                                                Akurat
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                                                                <XCircle className="w-3 h-3 text-amber-700" aria-hidden="true" />
                                                                Meleset
                                                            </span>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="rounded-xl border border-stone-200 bg-white p-6 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
                                    <h3 className="font-bold text-sm text-stone-900">Detail Evaluasi Sampel</h3>
                                    <span className="text-xs text-[#0F4C5C] font-bold">{selectedSample?.name}</span>
                                </div>

                                <div className="space-y-2.5 mb-5 text-xs">
                                    <div className="flex justify-between">
                                        <span className="text-stone-600">Jurusan Riil (Ground Truth):</span>
                                        <span className="font-bold text-stone-900">{selectedSample?.actual}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-stone-600">Prediksi Model SMARTER:</span>
                                        <span className="font-bold text-[#0F4C5C]">{selectedSample?.predicted}</span>
                                    </div>
                                </div>

                                <span className="text-xs font-semibold text-stone-700 block mb-3">
                                    Peringkat 4 Jurusan
                                </span>

                                <div className="space-y-2.5">
                                    {selectedSample?.ranking?.map((r) => (
                                        <div key={r.code} className="p-3 rounded-lg bg-[#FAF9F6] border border-stone-200 text-xs">
                                            <div className="flex justify-between items-center mb-1.5 gap-2">
                                                <span className="font-semibold text-stone-900">
                                                    #{r.rank} {r.name} ({r.code})
                                                </span>
                                                <span className="font-bold text-[#0F4C5C] tabular-nums shrink-0">
                                                    {r.percentage}%
                                                </span>
                                            </div>
                                            <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-[#0F4C5C] rounded-full"
                                                    style={{ width: `${r.percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-5 border-t border-stone-200 mt-5 text-xs text-stone-600 leading-relaxed">
                                Bobot Rank Order Centroid membedakan prioritas kriteria antar-jurusan secara konsisten.
                            </div>
                        </div>
                    </div>
                )}

                <div className="rounded-xl border border-stone-200 bg-white p-6 space-y-4">
                    <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                        <Layers className="w-5 h-5 text-[#0F4C5C]" aria-hidden="true" />
                        Formulasi Matematis SMARTER
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-lg bg-[#FAF9F6] border border-stone-200">
                            <span className="font-bold text-[#0F4C5C] block mb-1">1. Rank Order Centroid (ROC)</span>
                            <p className="font-mono text-stone-900 mb-2">w_k = (1/K) * &sum;(1/i)</p>
                            <span className="text-stone-600">Pembobotan berdasarkan urutan prioritas kriteria per jurusan.</span>
                        </div>
                        <div className="p-4 rounded-lg bg-[#FAF9F6] border border-stone-200">
                            <span className="font-bold text-[#0F4C5C] block mb-1">2. Fungsi Utilitas SMART</span>
                            <p className="font-mono text-stone-900 mb-2">u(x) = (x - C_min) / (C_max - C_min)</p>
                            <span className="text-stone-600">Normalisasi linier nilai kriteria ke rentang utilitas [0, 1].</span>
                        </div>
                        <div className="p-4 rounded-lg bg-[#FAF9F6] border border-stone-200">
                            <span className="font-bold text-[#0F4C5C] block mb-1">3. Korelasi Spearman</span>
                            <p className="font-mono text-stone-900 mb-2">r_s = 1 - (6&sum;d_i^2) / (n(n^2 - 1))</p>
                            <span className="text-stone-600">Mengukur kestabilan urutan peringkat saat skor diberi perturbasi &plusmn;5%.</span>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
