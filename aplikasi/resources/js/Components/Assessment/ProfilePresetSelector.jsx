import React from 'react';

export default function ProfilePresetSelector({ onSelectProfile }) {
    const presets = [
        { id: 'rpl', label: 'RPL' },
        { id: 'dkv', label: 'DKV' },
        { id: 'tb', label: 'TB' },
        { id: 'atph', label: 'ATPH' },
    ];

    return (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[#6B7280] font-medium mr-1">Isi contoh:</span>
            {presets.map((preset) => (
                <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectProfile(preset.id)}
                    className="min-h-[34px] px-2.5 py-1 rounded-md border border-[#E5E7EB] bg-white hover:border-[#144E5A] hover:text-[#144E5A] text-[#374151] font-semibold transition-colors"
                >
                    {preset.label}
                </button>
            ))}
        </div>
    );
}
