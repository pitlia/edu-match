import React, { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { GraduationCap, X } from 'lucide-react';

export default function Sidebar({ isOpen, onClose, navItems }) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <>
            <div
                onClick={onClose}
                aria-hidden="true"
                className={`fixed inset-0 z-50 bg-stone-900/45 transition-opacity duration-200 ${
                    isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />

            <aside
                aria-label="Menu Navigasi Samping"
                aria-hidden={!isOpen}
                className={`fixed top-0 left-0 bottom-0 z-50 w-72 sm:w-80 bg-white border-r border-stone-200 shadow-xl flex flex-col transition-transform duration-200 ease-out ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between h-16 px-5 border-b border-stone-200">
                    <Link
                        href="/"
                        onClick={onClose}
                        tabIndex={isOpen ? 0 : -1}
                        className="flex items-center gap-2.5 group"
                    >
                        <div className="w-9 h-9 rounded-lg bg-[#0F4C5C] text-white flex items-center justify-center">
                            <GraduationCap className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                            <span className="font-bold text-base tracking-tight text-stone-900 block leading-none">
                                EduMatch
                            </span>
                            <span className="block text-[11px] text-stone-600 mt-0.5">PPDB &amp; SPK SMARTER</span>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={onClose}
                        tabIndex={isOpen ? 0 : -1}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                        aria-label="Tutup menu samping"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                <nav aria-label="Daftar Halaman" className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
                    <div className="px-3 pb-2 text-xs font-semibold text-stone-600">
                        Menu Navigasi
                    </div>

                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={onClose}
                                tabIndex={isOpen ? 0 : -1}
                                aria-current={item.active ? 'page' : undefined}
                                className={`flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                    item.active
                                        ? 'bg-[#0F4C5C] text-white font-semibold'
                                        : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                                }`}
                            >
                                <Icon className={`w-4 h-4 shrink-0 ${item.active ? 'text-white' : 'text-stone-600'}`} aria-hidden="true" />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-stone-200 bg-[#FAF9F6] space-y-3">
                    <Link
                        href="/tes-penjurusan"
                        onClick={onClose}
                        tabIndex={isOpen ? 0 : -1}
                        className="w-full min-h-[44px] flex items-center justify-center py-2.5 px-4 rounded-lg bg-[#0F4C5C] hover:bg-[#0B3B48] text-white font-semibold text-sm transition-colors"
                    >
                        Mulai Tes Penjurusan
                    </Link>

                    <div className="text-center text-xs text-stone-600">
                        &copy; 2026 EduMatch &bull; Versi 1.0
                    </div>
                </div>
            </aside>
        </>
    );
}
