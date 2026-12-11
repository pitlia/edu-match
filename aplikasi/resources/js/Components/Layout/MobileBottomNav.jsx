import React from 'react';
import { Link } from '@inertiajs/react';

export default function MobileBottomNav({ navItems }) {
    return (
        <nav
            aria-label="Navigasi Mobile"
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-stone-200 px-1 py-1 grid grid-cols-5 gap-0.5"
        >
            {navItems.map((item) => {
                const Icon = item.icon;
                return (
                    <Link
                        key={item.name}
                        href={item.href}
                        aria-current={item.active ? 'page' : undefined}
                        className={`min-h-[48px] flex flex-col items-center justify-center px-1 py-1 rounded-lg text-[11px] leading-tight transition-colors ${
                            item.active
                                ? 'bg-[#EEF6F8] text-[#0F4C5C] font-semibold'
                                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                        }`}
                    >
                        <Icon className="w-5 h-5 mb-0.5 shrink-0" aria-hidden="true" />
                        <span className="truncate max-w-full">{item.shortName || item.name}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
