import React from 'react';
import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="border-t border-[#E5E7EB] bg-white py-6 text-xs text-[#6B7280] print:hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                    <span className="font-bold text-[#111827]">EduMatch</span> &copy; 2026 &bull; SPK SMARTER &amp; PPDB SMK
                </div>
                <div className="flex items-center gap-5">
                    <Link href="/tes-penjurusan" className="hover:text-[#144E5A] transition-colors">
                        Tes Penjurusan
                    </Link>
                    <Link href="/katalog-jurusan" className="hover:text-[#144E5A] transition-colors">
                        Katalog Jurusan
                    </Link>
                    <Link href="/pendaftaran" className="hover:text-[#144E5A] transition-colors">
                        Pendaftaran
                    </Link>
                </div>
            </div>
        </footer>
    );
}
