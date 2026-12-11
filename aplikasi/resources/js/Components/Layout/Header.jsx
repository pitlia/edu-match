import React, { useState, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { GraduationCap } from 'lucide-react';
import Sidebar from './Sidebar';

export default function Header({ navItems }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const triggerRef = useRef(null);

    const handleClose = () => {
        setSidebarOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <>
            <header className="sticky top-0 z-40 bg-white border-b border-stone-200 border-t-2 border-t-[#0F4C5C] shadow-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 gap-4">
                        <div className="flex items-center gap-3">
                            <button
                                ref={triggerRef}
                                type="button"
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 hover:text-[#0F4C5C] transition-colors"
                                aria-label={sidebarOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                                aria-expanded={sidebarOpen}
                            >
                                <div className="w-5 h-3.5 flex flex-col justify-between" aria-hidden="true">
                                    <span
                                        className={`h-0.5 w-full bg-current rounded-sm transition-transform duration-200 origin-center ${
                                            sidebarOpen ? 'rotate-45 translate-y-[6px]' : ''
                                        }`}
                                    />
                                    <span
                                        className={`h-0.5 w-full bg-current rounded-sm transition-opacity duration-150 ${
                                            sidebarOpen ? 'opacity-0' : 'opacity-100'
                                        }`}
                                    />
                                    <span
                                        className={`h-0.5 w-full bg-current rounded-sm transition-transform duration-200 origin-center ${
                                            sidebarOpen ? '-rotate-45 -translate-y-[6px]' : ''
                                        }`}
                                    />
                                </div>
                            </button>

                            <Link href="/" className="flex items-center gap-2.5 group">
                                <div className="w-9 h-9 rounded-lg bg-[#0F4C5C] text-white flex items-center justify-center">
                                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <div>
                                    <span className="font-bold text-base tracking-tight text-stone-900 group-hover:text-[#0F4C5C] transition-colors block leading-none">
                                        EduMatch
                                    </span>
                                    <span className="text-[11px] text-stone-600 hidden sm:block mt-0.5">
                                        SPK SMARTER &amp; PPDB SMK
                                    </span>
                                </div>
                            </Link>
                        </div>

                        <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    aria-current={item.active ? 'page' : undefined}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        item.active
                                            ? 'bg-[#EEF6F8] text-[#0F4C5C] font-semibold'
                                            : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center">
                            <Link
                                href="/tes-penjurusan"
                                className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#0F4C5C] hover:bg-[#0B3B48] active:bg-[#082C36] transition-colors"
                            >
                                <span className="hidden sm:inline">Mulai Tes Penjurusan</span>
                                <span className="sm:hidden">Mulai Tes</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <Sidebar
                isOpen={sidebarOpen}
                onClose={handleClose}
                navItems={navItems}
            />
        </>
    );
}
