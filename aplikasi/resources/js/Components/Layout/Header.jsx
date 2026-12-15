import React, { useState, useRef } from 'react';
import { Link } from '@inertiajs/react';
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
            <header className="sticky top-0 z-40 bg-white print:hidden">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
                        <Link
                            href="/"
                            className="font-extrabold text-xl tracking-tight text-[#111827] hover:text-[#144E5A] transition-colors"
                        >
                            EduMatch
                        </Link>

                        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-6 lg:gap-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    aria-current={item.active ? 'page' : undefined}
                                    className={`text-sm py-1.5 border-b-2 transition-colors ${
                                        item.active
                                            ? 'border-[#144E5A] text-[#111827] font-semibold'
                                            : 'border-transparent text-[#374151] hover:text-[#111827] font-normal'
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center">
                            <Link
                                href="/tes-penjurusan"
                                className="hidden md:inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#144E5A] hover:bg-[#0F3D47] active:bg-[#0B2E36] transition-colors"
                            >
                                Mulai tes
                            </Link>

                            <button
                                ref={triggerRef}
                                type="button"
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="md:hidden min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-lg text-[#111827] hover:bg-gray-100 transition-colors"
                                aria-label={sidebarOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                                aria-expanded={sidebarOpen}
                            >
                                <div className="w-5 h-3.5 flex flex-col justify-between" aria-hidden="true">
                                    <span
                                        className={`h-0.5 w-full bg-current transition-transform duration-200 origin-center ${
                                            sidebarOpen ? 'rotate-45 translate-y-[6px]' : ''
                                        }`}
                                    />
                                    <span
                                        className={`h-0.5 w-full bg-current transition-opacity duration-150 ${
                                            sidebarOpen ? 'opacity-0' : 'opacity-100'
                                        }`}
                                    />
                                    <span
                                        className={`h-0.5 w-full bg-current transition-transform duration-200 origin-center ${
                                            sidebarOpen ? '-rotate-45 -translate-y-[6px]' : ''
                                        }`}
                                    />
                                </div>
                            </button>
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
