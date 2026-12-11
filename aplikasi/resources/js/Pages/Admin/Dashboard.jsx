import React, { useState } from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function AdminDashboard({ majors = [], questions = [], registrations = [] }) {
    const { auth, flash } = usePage().props;
    const [activeTab, setActiveTab] = useState('majors');
    const [selectedMajorId, setSelectedMajorId] = useState(majors[0]?.id || null);

    // Major edit form state
    const [editingMajorId, setEditingMajorId] = useState(null);
    const majorForm = useForm({
        name: '',
        quota: 72,
        enrolled_count: 0,
        description: '',
    });

    // ROC priority reorder state
    const currentMajor = majors.find((m) => m.id === selectedMajorId) || majors[0] || null;
    const [weightOrder, setWeightOrder] = useState(() =>
        currentMajor?.criteria_weights?.map((cw) => cw.criteria_id) || []
    );

    // New RIASEC question form
    const questionForm = useForm({
        category: 'RIASEC_I',
        text: '',
    });

    const startEditMajor = (m) => {
        setEditingMajorId(m.id);
        majorForm.setData({
            name: m.name,
            quota: m.quota,
            enrolled_count: m.enrolled_count,
            description: m.description,
        });
    };

    const submitEditMajor = (e, id) => {
        e.preventDefault();
        majorForm.put(`/admin/majors/${id}`, {
            preserveScroll: true,
            onSuccess: () => setEditingMajorId(null),
        });
    };

    const handleSelectMajorForRoc = (majorId) => {
        setSelectedMajorId(majorId);
        const found = majors.find((m) => m.id === majorId);
        setWeightOrder(found?.criteria_weights?.map((cw) => cw.criteria_id) || []);
    };

    const moveCriterion = (index, direction) => {
        const next = [...weightOrder];
        const target = index + direction;
        if (target < 0 || target >= next.length) return;
        [next[index], next[target]] = [next[target], next[index]];
        setWeightOrder(next);
    };

    const saveRocOrder = () => {
        if (!currentMajor) return;
        router.put(`/admin/majors/${currentMajor.id}/weights`, {
            ordered_criteria_ids: weightOrder,
        }, { preserveScroll: true });
    };

    const submitQuestion = (e) => {
        e.preventDefault();
        questionForm.post('/admin/questions', {
            preserveScroll: true,
            onSuccess: () => questionForm.reset('text'),
        });
    };

    const handleStatusChange = (registrationId, status) => {
        router.patch(`/admin/registrations/${registrationId}/status`, { status }, { preserveScroll: true });
    };

    const tabs = [
        { id: 'majors', label: 'Jurusan & kuota' },
        { id: 'roc', label: 'Prioritas & bobot ROC' },
        { id: 'questions', label: `Soal RIASEC (${questions.length})` },
        { id: 'registrations', label: `Pendaftaran (${registrations.length})` },
    ];

    return (
        <AppLayout>
            <Head title="Panel Admin - EduMatch" />

            <div className="space-y-8 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E7EB] pb-6">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827]">
                            Panel admin &amp; panitia PPDB
                        </h1>
                        <p className="text-sm text-[#6B7280] mt-1">
                            Masuk sebagai <strong className="text-[#111827]">{auth?.user?.name}</strong> ({auth?.user?.email})
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => router.post('/logout')}
                        className="min-h-[40px] px-4 py-2 rounded-lg border border-[#D1D5DB] bg-white hover:bg-gray-50 text-xs font-semibold text-[#111827] transition-colors self-start sm:self-auto"
                    >
                        Keluar
                    </button>
                </div>

                {flash?.success && (
                    <div className="p-3.5 rounded-xl bg-[#EEF5F7] border border-[#C6DCE1] text-xs font-semibold text-[#144E5A]">
                        {flash.success}
                    </div>
                )}

                {/* Tabs */}
                <div className="flex border-b border-[#E5E7EB] gap-6 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-3 text-sm whitespace-nowrap border-b-2 transition-colors ${
                                activeTab === tab.id
                                    ? 'border-[#144E5A] text-[#111827] font-semibold'
                                    : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab 1: Majors & Quota */}
                {activeTab === 'majors' && (
                    <div className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
                        {majors.map((major) => (
                            <div key={major.id} className="py-5">
                                {editingMajorId === major.id ? (
                                    <form onSubmit={(e) => submitEditMajor(e, major.id)} className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                            <div className="sm:col-span-1">
                                                <label className="block text-xs font-semibold text-[#111827] mb-1">
                                                    Nama jurusan ({major.code})
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={majorForm.data.name}
                                                    onChange={(e) => majorForm.setData('name', e.target.value)}
                                                    className="w-full min-h-[40px] border border-[#D1D5DB] rounded-lg px-3 py-2 text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-[#111827] mb-1">
                                                    Pagu kuota
                                                </label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    required
                                                    value={majorForm.data.quota}
                                                    onChange={(e) => majorForm.setData('quota', Number(e.target.value))}
                                                    className="w-full min-h-[40px] border border-[#D1D5DB] rounded-lg px-3 py-2 text-sm tabular-nums"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-[#111827] mb-1">
                                                    Siswa terdaftar
                                                </label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    required
                                                    value={majorForm.data.enrolled_count}
                                                    onChange={(e) => majorForm.setData('enrolled_count', Number(e.target.value))}
                                                    className="w-full min-h-[40px] border border-[#D1D5DB] rounded-lg px-3 py-2 text-sm tabular-nums"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-[#111827] mb-1">
                                                Deskripsi
                                            </label>
                                            <textarea
                                                rows="2"
                                                required
                                                value={majorForm.data.description}
                                                onChange={(e) => majorForm.setData('description', e.target.value)}
                                                className="w-full border border-[#D1D5DB] rounded-lg px-3 py-2 text-sm"
                                            />
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                type="submit"
                                                disabled={majorForm.processing}
                                                className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white text-xs font-semibold"
                                            >
                                                Simpan perubahan
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setEditingMajorId(null)}
                                                className="min-h-[38px] px-4 py-1.5 rounded-lg border border-[#D1D5DB] bg-white text-xs font-semibold text-[#374151]"
                                            >
                                                Batal
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div>
                                            <div className="flex items-baseline gap-3">
                                                <span className="font-extrabold text-base text-[#144E5A]">{major.code}</span>
                                                <span className="font-bold text-sm text-[#111827]">{major.name}</span>
                                            </div>
                                            <p className="text-xs text-[#6B7280] mt-1 tabular-nums">
                                                Terdaftar {major.enrolled_count} dari {major.quota} kursi (sisa {Math.max(0, major.quota - major.enrolled_count)})
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => startEditMajor(major)}
                                            className="min-h-[38px] px-4 py-1.5 rounded-lg border border-[#D1D5DB] bg-white hover:border-[#144E5A] text-xs font-semibold text-[#111827] self-start sm:self-center"
                                        >
                                            Edit jurusan
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Tab 2: ROC Priority & Weights */}
                {activeTab === 'roc' && currentMajor && (
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-2">
                                {majors.map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => handleSelectMajorForRoc(m.id)}
                                        className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                            currentMajor.id === m.id
                                                ? 'bg-[#144E5A] text-white'
                                                : 'bg-[#F1F5F6] text-[#111827] hover:bg-[#E5ECEE]'
                                        }`}
                                    >
                                        {m.code}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={saveRocOrder}
                                className="min-h-[40px] px-5 py-2 rounded-lg bg-[#FFC542] hover:bg-[#F5B82E] text-[#111827] text-xs font-semibold transition-colors"
                            >
                                Simpan &amp; hitung ulang ROC
                            </button>
                        </div>

                        <ul className="border-y border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                            {weightOrder.map((critId, idx) => {
                                const cw = currentMajor.criteria_weights?.find((w) => w.criteria_id === critId);
                                if (!cw) return null;
                                return (
                                    <li key={critId} className="py-3 flex items-center justify-between gap-4 text-sm">
                                        <div className="flex items-baseline gap-3">
                                            <span className="w-7 font-bold text-[#144E5A] tabular-nums">#{idx + 1}</span>
                                            <span className="font-semibold text-[#111827]">{cw.criterion?.name}</span>
                                            <span className="text-xs text-[#6B7280]">({cw.criterion?.code})</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs text-[#6B7280] tabular-nums">
                                                Bobot saat ini: {cw.roc_weight}
                                            </span>
                                            <div className="flex gap-1">
                                                <button
                                                    type="button"
                                                    disabled={idx === 0}
                                                    onClick={() => moveCriterion(idx, -1)}
                                                    className="min-h-[32px] px-2.5 rounded border border-[#D1D5DB] text-xs font-semibold disabled:opacity-40"
                                                >
                                                    Naik
                                                </button>
                                                <button
                                                    type="button"
                                                    disabled={idx === weightOrder.length - 1}
                                                    onClick={() => moveCriterion(idx, 1)}
                                                    className="min-h-[32px] px-2.5 rounded border border-[#D1D5DB] text-xs font-semibold disabled:opacity-40"
                                                >
                                                    Turun
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                )}

                {/* Tab 3: RIASEC Questions */}
                {activeTab === 'questions' && (
                    <div className="space-y-6">
                        <form onSubmit={submitQuestion} className="p-5 rounded-xl bg-[#F7F9FA] border border-[#E5E7EB] space-y-3">
                            <h2 className="text-sm font-bold text-[#111827]">Tambah butir pertanyaan RIASEC</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                                <select
                                    value={questionForm.data.category}
                                    onChange={(e) => questionForm.setData('category', e.target.value)}
                                    className="min-h-[42px] bg-white border border-[#D1D5DB] rounded-lg px-3 text-sm"
                                >
                                    <option value="RIASEC_R">Realistic (R)</option>
                                    <option value="RIASEC_I">Investigative (I)</option>
                                    <option value="RIASEC_A">Artistic (A)</option>
                                    <option value="RIASEC_S">Social (S)</option>
                                    <option value="RIASEC_E">Enterprising (E)</option>
                                    <option value="RIASEC_C">Conventional (C)</option>
                                </select>
                                <input
                                    type="text"
                                    required
                                    placeholder="Tulis teks pernyataan minat bakat..."
                                    value={questionForm.data.text}
                                    onChange={(e) => questionForm.setData('text', e.target.value)}
                                    className="sm:col-span-2 min-h-[42px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 text-sm"
                                />
                                <button
                                    type="submit"
                                    disabled={questionForm.processing}
                                    className="min-h-[42px] px-4 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white text-sm font-semibold"
                                >
                                    Tambah soal
                                </button>
                            </div>
                        </form>

                        <ul className="border-y border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                            {questions.map((q, idx) => (
                                <li key={q.id} className="py-3.5 flex items-center justify-between gap-4 text-sm">
                                    <div>
                                        <span className="text-xs font-bold text-[#144E5A] mr-2 tabular-nums">
                                            {idx + 1}. [{q.category.replace('RIASEC_', '')}]
                                        </span>
                                        <span className="text-[#111827]">{q.text}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/questions/${q.id}`, { preserveScroll: true })}
                                        className="text-xs font-semibold text-rose-700 hover:underline shrink-0"
                                    >
                                        Hapus
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Tab 4: PPDB Registrations & Verification */}
                {activeTab === 'registrations' && (
                    <div className="overflow-x-auto border-y border-[#E5E7EB]">
                        {registrations.length === 0 ? (
                            <div className="py-10 text-center text-sm text-[#6B7280]">
                                Belum ada pendaftaran PPDB yang masuk.
                            </div>
                        ) : (
                            <table className="w-full text-left text-xs text-[#374151]">
                                <thead className="bg-[#F7F9FA] text-[#4B5563] font-semibold border-b border-[#E5E7EB]">
                                    <tr>
                                        <th className="py-3 px-3">No. Daftar</th>
                                        <th className="py-3 px-3">Nama &amp; Sekolah</th>
                                        <th className="py-3 px-3">Pilihan Jurusan</th>
                                        <th className="py-3 px-3">Berkas</th>
                                        <th className="py-3 px-3 text-right">Status Verifikasi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E5E7EB]">
                                    {registrations.map((reg) => {
                                        const docs = reg.documents && typeof reg.documents === 'object'
                                            ? Object.entries(reg.documents)
                                            : [];
                                        return (
                                            <tr key={reg.id}>
                                                <td className="py-3 px-3 font-bold text-[#144E5A] tabular-nums whitespace-nowrap">
                                                    {reg.registration_number}
                                                </td>
                                                <td className="py-3 px-3">
                                                    <div className="font-semibold text-[#111827]">{reg.full_name}</div>
                                                    <div className="text-[#6B7280]">{reg.origin_school} &bull; {reg.nisn}</div>
                                                </td>
                                                <td className="py-3 px-3">
                                                    <div className="font-semibold text-[#111827]">
                                                        1. {reg.first_choice_major?.code || '-'}
                                                    </div>
                                                    {reg.second_choice_major && (
                                                        <div className="text-[#6B7280]">
                                                            2. {reg.second_choice_major.code}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="py-3 px-3">
                                                    {docs.length === 0 ? (
                                                        <span className="text-[#6B7280]">Belum diunggah</span>
                                                    ) : (
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {docs.map(([key, val]) => {
                                                                const url = typeof val === 'object' ? val.url : null;
                                                                const label = typeof val === 'object' ? val.original_name : val;
                                                                return url ? (
                                                                    <a
                                                                        key={key}
                                                                        href={url}
                                                                        target="_blank"
                                                                        rel="noreferrer"
                                                                        className="text-[#144E5A] underline underline-offset-2"
                                                                    >
                                                                        {label}
                                                                    </a>
                                                                ) : (
                                                                    <span key={key}>{label}</span>
                                                                );
                                                            })}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="py-3 px-3 text-right">
                                                    <select
                                                        aria-label={`Status untuk ${reg.full_name}`}
                                                        value={reg.status}
                                                        onChange={(e) => handleStatusChange(reg.id, e.target.value)}
                                                        className="min-h-[34px] bg-white border border-[#D1D5DB] rounded-md px-2.5 py-1 text-xs font-semibold text-[#111827]"
                                                    >
                                                        <option value="submitted">Menunggu Verifikasi</option>
                                                        <option value="verified">Terverifikasi</option>
                                                        <option value="accepted">Diterima</option>
                                                        <option value="rejected">Ditolak</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
