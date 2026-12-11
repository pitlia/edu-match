import React from 'react';
import { Link } from '@inertiajs/react';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-stone-200 bg-white py-6 text-xs text-stone-600 mb-14 md:mb-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#0F4C5C]" aria-hidden="true" />
                    <span className="font-semibold text-stone-900">EduMatch</span>
                    <span>&copy; 2026. Sistem Rekomendasi Penjurusan &amp; PPDB SMK.</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/tes-penjurusan" className="hover:text-[#0F4C5C] transition-colors">
                        Tes Penjurusan
                    </Link>
                    <Link href="/katalog-jurusan" className="hover:text-[#0F4C5C] transition-colors">
                        Katalog Jurusan
                    </Link>
                    <Link href="/validasi-ta" className="hover:text-[#0F4C5C] transition-colors">
                        Validasi TA
                    </Link>
                </div>
            </div>
        </footer>
    );
}
