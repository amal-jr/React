'use client';

import { useState } from 'react';
import { MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { SiteDetail } from '@/features/dashboard';

interface SiteConfigCardProps {
    site: SiteDetail;
    onEdit: (site: SiteDetail) => void;
    onDelete: (id: string) => void;
}

export default function SiteConfigCard({ site, onEdit, onDelete }: SiteConfigCardProps) {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <div
            onClick={() => onEdit(site)}
            className="w-full p-5 bg-white dark:bg-[#242A35] border border-gray-100 dark:border-[#2A3443] rounded-[20px] shadow-sm dark:shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] flex items-start gap-4 transition-all hover:bg-gray-50 dark:hover:bg-[#2A3443]/50 cursor-pointer group relative"
        >
            {/* State Abbreviation Container */}
            <div className="w-[53px] h-[53px] bg-gray-50 dark:bg-[#2A3443] rounded-full flex items-center justify-center shrink-0">
                <span className="text-[18px] font-bold text-gray-400 dark:text-[#B9B9B9] font-inter uppercase">
                    {typeof site.state === 'object' ? (site.state.name?.substring(0, 2) || '??') : (site.state?.substring(0, 2) || '??')}
                </span>
            </div>

            {/* Text Content */}
            <div className="flex-1 flex flex-col gap-3 min-w-0">
                <div className="flex flex-col gap-1">
                    <span className="text-[16px] font-semibold text-[#242A35] dark:text-[#DEDEDE] leading-[18px] truncate font-inter">
                        {site.siteName}
                    </span>
                    <div className="flex items-center gap-2.5">
                        <span className="text-[13px] font-medium text-[#909090] leading-[14px] font-inter">
                            Site No: {site.siteNo || 'N/A'}
                        </span>
                        <span className="text-[13px] text-gray-300 dark:text-[#747474] font-inter">|</span>
                        <span className="text-[13px] font-medium text-[#909090] leading-[14px] font-inter">
                            PI: {(() => {
                                const pi = site.PrincipalInvestigator ||
                                           (site as any).principalInvestigator ||
                                           (site as any).sourceName ||
                                           (site as any).investigator ||
                                           (site as any).pi ||
                                           (site as any).leadInvestigator;
                                if (!pi) return site.externalId || 'N/A';
                                if (typeof pi === 'object') return pi.name || pi.fullName || 'N/A';
                                return pi;
                            })()}
                        </span>
                    </div>
                </div>
            </div>

            {/* More Options */}
            <div className="relative">
                <button
                    onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[#909090] hover:bg-black/5 dark:hover:bg-white/5 transition-colors shrink-0"
                >
                    <MoreVertical className="w-4 h-4" />
                </button>

                {showMenu && (
                    <>
                        <div className="fixed inset-0 z-[10]" onClick={() => setShowMenu(false)} />
                        <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-[#1C2130] rounded-xl shadow-xl border border-gray-100 dark:border-white/5 z-[20] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                            <button
                                onClick={(e) => { e.stopPropagation(); onEdit(site); setShowMenu(false); }}
                                className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-[#242A35] dark:text-[#DEDEDE] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            >
                                <Edit2 className="w-3.5 h-3.5 text-[#348DE1]" />
                                Edit
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); onDelete(site.id); setShowMenu(false); }}
                                className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-red-500 hover:bg-red-500/5 transition-colors"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
