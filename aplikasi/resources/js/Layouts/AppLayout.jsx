import React from 'react';
import { usePage } from '@inertiajs/react';
import { Home, Compass, BookOpen, UserPlus, FlaskConical } from 'lucide-react';
import Header from '../Components/Layout/Header';
import Footer from '../Components/Layout/Footer';

export default function AppLayout({ children }) {
    const { url } = usePage();

    const navItems = [
        { name: 'Dashboard', href: '/', icon: Home, active: url === '/' },
        { name: 'Tes Penjurusan', href: '/tes-penjurusan', icon: Compass, active: url.startsWith('/tes-penjurusan') },
        { name: 'Katalog Jurusan', href: '/katalog-jurusan', icon: BookOpen, active: url === '/katalog-jurusan' },
        { name: 'Pendaftaran', href: '/pendaftaran', icon: UserPlus, active: url.startsWith('/pendaftaran') },
        { name: 'Validasi TA', href: '/validasi-ta', icon: FlaskConical, active: url === '/validasi-ta' },
    ];

    return (
        <div className="min-h-screen bg-white text-[#111827] flex flex-col font-sans selection:bg-[#144E5A] selection:text-white">
            <Header navItems={navItems} />

            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-16">
                {children}
            </main>

            <Footer />
        </div>
    );
}
