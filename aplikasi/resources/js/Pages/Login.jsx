import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <AppLayout>
            <Head title="Masuk Admin / Panitia PPDB" />

            <div className="max-w-md mx-auto pt-8 sm:pt-12">
                <div className="mb-6">
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#111827]">
                        Masuk panel admin
                    </h1>
                    <p className="text-sm text-[#6B7280] mt-1">
                        Khusus panitia PPDB untuk mengelola kuota jurusan, bobot ROC, bank soal RIASEC, dan verifikasi pendaftar.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 border-t border-[#E5E7EB] pt-6">
                    <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-[#111827] mb-1.5">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            required
                            autoFocus
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@edumatch.sch.id"
                            className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#144E5A]"
                        />
                        {errors.email && <p className="text-rose-700 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-xs font-semibold text-[#111827] mb-1.5">
                            Kata sandi
                        </label>
                        <input
                            id="password"
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Masukkan kata sandi"
                            className="w-full min-h-[44px] bg-white border border-[#D1D5DB] rounded-lg px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#144E5A]"
                        />
                        {errors.password && <p className="text-rose-700 text-xs mt-1">{errors.password}</p>}
                    </div>

                    <label className="flex items-center gap-2 text-xs text-[#4B5563]">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded border-[#D1D5DB] accent-[#144E5A]"
                        />
                        Tetap masuk di perangkat ini
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full min-h-[44px] py-2.5 px-4 rounded-lg bg-[#144E5A] hover:bg-[#0F3D47] text-white font-semibold text-sm transition-colors disabled:opacity-50"
                    >
                        {processing ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>

                <p className="text-xs text-[#6B7280] mt-6 p-3.5 rounded-xl bg-[#F7F9FA] border border-[#E5E7EB]">
                    Akun default seeder: <strong className="text-[#111827]">admin@edumatch.sch.id</strong> / <strong className="text-[#111827]">admin12345</strong>
                </p>
            </div>
        </AppLayout>
    );
}
