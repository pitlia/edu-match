import React from 'react';
import { usePage } from '@inertiajs/react';
import { Home, Compass, BookOpen, UserPlus, FlaskConical } from 'lucide-react';
import Header from '../Components/Layout/Header';
import Footer from '../Components/Layout/Footer';
import MobileBottomNav from '../Components/Layout/MobileBottomNav';

export default function AppLayout({ children }) {
    const { url } = usePage();

    const navItems = [
        { name: 'Dashboard', shortName: 'Beranda', href: '/', icon: Home, active: url === '/' },
        { name: 'Tes Penjurusan', shortName: 'Tes', href: '/tes-penjurusan', icon: Compass, active: url.startsWith('/tes-penjurusan') },
        { name: 'Katalog Jurusan', shortName: 'Jurusan', href: '/katalog-jurusan', icon: BookOpen, active: url === '/katalog-jurusan' },
        { name: 'Pendaftaran', shortName: 'Daftar', href: '/pendaftaran', icon: UserPlus, active: url.startsWith('/pendaftaran') },
        { name: 'Validasi TA', shortName: 'Validasi', href: '/validasi-ta', icon: FlaskConical, active: url === '/validasi-ta' },
    ];

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-stone-900 flex flex-col font-sans selection:bg-[#0F4C5C] selection:text-white">
            <Header navItems={navItems} />

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                {children}
            </main>

            <MobileBottomNav navItems={navItems} />

            <Footer />
        </div>
    );
}
