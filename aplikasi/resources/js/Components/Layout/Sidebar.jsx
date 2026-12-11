import React, { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { X } from 'lucide-react';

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
                className={`fixed inset-0 z-50 bg-[#111827]/40 transition-opacity duration-200 ${
                    isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />

            <aside
                aria-label="Menu Navigasi Mobile"
                aria-hidden={!isOpen}
                className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-white border-l border-[#E5E7EB] shadow-xl flex flex-col transition-transform duration-200 ease-out ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between h-16 px-5 border-b border-[#E5E7EB]">
                    <Link
                        href="/"
                        onClick={onClose}
                        tabIndex={isOpen ? 0 : -1}
                        className="font-extrabold text-lg tracking-tight text-[#111827]"
                    >
                        EduMatch
                    </Link>

                    <button
                        type="button"
                        onClick={onClose}
                        tabIndex={isOpen ? 0 : -1}
                        className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-lg text-[#4B5563] hover:text-[#111827] hover:bg-gray-100 transition-colors"
                        aria-label="Tutup menu navigasi"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                <nav aria-label="Daftar Halaman" className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={onClose}
                            tabIndex={isOpen ? 0 : -1}
                            aria-current={item.active ? 'page' : undefined}
                            className={`flex items-center min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                                item.active
                                    ? 'bg-[#EEF5F7] text-[#144E5A] font-semibold'
                                    : 'text-[#374151] hover:text-[#111827] hover:bg-gray-100 font-medium'
                            }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-[#E5E7EB]">
                    <Link
                        href="/tes-penjurusan"
                        onClick={onClose}
                        tabIndex={isOpen ? 0 : -1}
                        className="w-full min-h-[44px] flex items-center justify-center py-2.5 px-4 rounded-lg bg-[#FFC542] hover:bg-[#F5B82E] text-[#111827] font-semibold text-sm transition-colors"
                    >
                        Mulai tes penjurusan
                    </Link>
                </div>
            </aside>
        </>
    );
}
