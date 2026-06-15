'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/core/utils';
import { Search, ListFilter, SlidersHorizontal, Plus, TrendingUp, HelpCircle, MoreHorizontal, Copy, Archive, X, Check, AlertTriangle } from 'lucide-react';
import { useMyStudies, useInvitedStudies, useInvitations, MyStudy, fetchStudyById } from '@/features/dashboard';
import { useRouter } from 'next/navigation';
import CreateStudyModal from './CreateStudyModal';

// ─── Study folder icon with status dot ───────────────────────────────────────
const StudyIconSmall = ({ active = true }: { active?: boolean }) => (
    <div className="w-[34px] h-[32px] relative shrink-0">
        <Image
            src="/images/dashboard/container.svg"
            alt="Study"
            width={34}
            height={32}
            className="object-contain"
        />
        {/* Status Indicator Layer - Added on top if needed, or if container.svg doesn't have it */}
        <div
            className="absolute w-[12px] h-[12px] left-[22px] top-[0px] rounded-[52px] flex items-center justify-center bg-[#13B268]/15"
            style={{ zIndex: 10 }}
        >
            <div className="absolute w-[6px] h-[6px] rounded-full" style={{ background: active ? '#13B268' : '#909090' }} />
        </div>
    </div>
);

// ─── Role pill colour map ─────────────────────────────────────────────────────
const ROLE_COLOURS: Record<string, { bg: string; text: string; border: string }> = {
    Monitor: { bg: 'rgba(230,93,83,0.12)', text: '#E65D53', border: 'rgba(230,93,83,0.25)' },
    Investigator: { bg: 'rgba(52,141,225,0.12)', text: '#348DE1', border: 'rgba(52,141,225,0.25)' },
    Admin: { bg: 'rgba(52,141,225,0.12)', text: '#348DE1', border: 'rgba(52,141,225,0.25)' },
    default: { bg: 'rgba(144,144,144,0.12)', text: '#909090', border: 'rgba(144,144,144,0.25)' },
};
function getRoleStyle(role?: string) {
    return ROLE_COLOURS[role ?? ''] ?? ROLE_COLOURS.default;
}

// ─── Expanded study details panel ────────────────────────────────────────────
const ExpandedPanel = ({ item, onLaunch }: { item: any; onLaunch: () => void }) => {
    const role = item.role ?? 'Monitor';
    const roleStyle = getRoleStyle(role);
    const studyId = item.studyId ?? item.id ?? 'SG56902';
    const createdBy = item.createdBy ?? 'System Admin';
    const lastAccessed = item.lastAccessed ?? '10th Jan 26';
    const queries = item.queries ?? 4;
    const activity = item.activity ?? 'High';
    const status = item.status ?? 'Active';

    return (
        <div
            className="w-full px-6 pb-5 flex flex-col gap-4"
            style={{ borderTop: '1px dashed rgba(54,65,83,0.5)' }}
        >
            {/* Row 1 — section label row ────────────────────────────────── */}
            <div className="flex items-center justify-between pt-3">
                {/* Left: section label */}
                <div className="flex items-center gap-2">
                    <div className="w-[7px] h-[7px] bg-[#909090] shrink-0" />
                    <span className="text-[13px] font-bold text-[#909090] font-inter uppercase tracking-wider">
                        Study Details
                    </span>
                </div>

                {/* Right: status badge */}
                <span
                    className="px-3 py-[3px] rounded-[8px] text-[12px] font-bold font-inter border"
                    style={{
                        background: status === 'Active' ? 'rgba(34,197,94,0.12)' : 'rgba(144,144,144,0.12)',
                        color: status === 'Active' ? '#22C55E' : '#909090',
                        borderColor: status === 'Active' ? 'rgba(34,197,94,0.25)' : 'rgba(144,144,144,0.25)',
                    }}
                >
                    {status}
                </span>
            </div>

            {/* Row 2 — meta fields row ────────────────────────────────────── */}
            <div className="flex items-center justify-between gap-4">
                {/* Left cluster: Study ID + Created By + Role */}
                <div className="flex items-center gap-5 min-w-0">
                    {/* Study ID */}
                    <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[13px] text-[#909090] font-inter">Study ID:</span>
                        <span className="text-[13px] font-bold text-text-header font-inter ml-1">{studyId}</span>
                    </div>

                    {/* Created By */}
                    <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[13px] text-[#909090] font-inter">Created By:</span>
                        <span className="text-[13px] font-bold text-text-header font-inter ml-1">{createdBy}</span>
                    </div>

                    {/* Role */}
                    <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[13px] text-[#909090] font-inter">Role:</span>
                        <span
                            className="ml-1 px-3 py-[3px] rounded-[8px] text-[12px] font-bold font-inter border"
                            style={{ background: roleStyle.bg, color: roleStyle.text, borderColor: roleStyle.border }}
                        >
                            {role}
                        </span>
                    </div>
                </div>

                {/* Right: Last Accessed */}
                <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[13px] text-[#909090] font-inter">Last Accessed:</span>
                    <span className="text-[13px] font-semibold text-text-header font-inter ml-1">{lastAccessed}</span>
                </div>
            </div>

            {/* Row 2 — stats + action buttons ───────────────── */}
            <div className="flex items-center justify-between gap-3">
                {/* Left: stat pills */}
                <div className="flex items-center gap-3">
                    {/* Queries pill */}
                    <div className="h-[52px] px-5 flex items-center gap-3 bg-white dark:bg-[#1C2230] border border-[#348DE1]/30 dark:border-[#348DE1]/50 rounded-[14px] shadow-sm">
                        <HelpCircle className="w-[18px] h-[18px] text-[#348DE1]" />
                        <span className="text-[14px] font-semibold text-[#348DE1] font-inter">Queries</span>
                        <span className="text-[22px] font-extrabold text-[#348DE1] font-inter leading-none">
                            {String(queries).padStart(2, '0')}
                        </span>
                    </div>

                    {/* Activity pill */}
                    <div className="h-[52px] px-5 flex items-center gap-3 bg-white dark:bg-[#1C2230] border border-[#348DE1]/30 dark:border-[#348DE1]/50 rounded-[14px] shadow-sm">
                        <TrendingUp className="w-[18px] h-[18px] text-[#348DE1]" />
                        <span className="text-[14px] font-semibold text-[#348DE1] font-inter">Activity</span>
                        <span className="text-[14px] font-bold text-[#348DE1] font-inter">{activity}</span>
                    </div>
                </div>

                {/* Right: action buttons */}
                <div className="flex items-center gap-3">

                    {/* Manage Team */}
                    <button className="h-[44px] px-5 bg-transparent border border-[#348DE1]/40 dark:border-[#348DE1]/60 hover:bg-[#348DE1]/10 text-[#348DE1] rounded-[12px] text-[13px] font-semibold font-inter transition-colors shadow-sm">
                        Manage Team
                    </button>

                    {/* View Reports */}
                    <button className="h-[44px] px-5 bg-transparent border border-[#348DE1]/40 dark:border-[#348DE1]/60 hover:bg-[#348DE1]/10 text-[#348DE1] rounded-[12px] text-[13px] font-semibold font-inter transition-colors shadow-sm">
                        View reports
                    </button>
                </div>
            </div>
        </div>
    );
};

// ─── Clone Modal ─────────────────────────────────────────────────────────────
const CloneStudyModal = ({ title, onClose, onConfirm }: { title: string; onClose: () => void; onConfirm: (name: string) => void }) => {
    const [cloneName, setCloneName] = React.useState(`${title} (Copy)`);
    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-[440px] bg-white dark:bg-[#141B2C] rounded-[24px] border border-[#EDF2F7] dark:border-[#364153] shadow-[0_24px_64px_rgba(0,0,0,0.25)] p-7 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-[12px] bg-[#348DE1]/10 border border-[#348DE1]/20 flex items-center justify-center">
                            <Copy className="w-4 h-4 text-[#348DE1]" />
                        </div>
                        <div>
                            <h2 className="text-[17px] font-bold text-[#242A35] dark:text-white leading-tight">Clone Study</h2>
                            <p className="text-[13px] text-[#637381] dark:text-[#909090] mt-0.5">A full copy will be created</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-[#909090] hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex flex-col gap-2 mb-5">
                    <label className="text-[12px] font-semibold uppercase tracking-wider text-[#637381] dark:text-[#909090]">New Study Name</label>
                    <input
                        type="text"
                        value={cloneName}
                        onChange={e => setCloneName(e.target.value)}
                        autoFocus
                        className="w-full h-[48px] px-4 rounded-[14px] bg-[#F8FAFC] dark:bg-[#1C2130] border border-[#DDE3EE] dark:border-[#364153] text-[14px] font-medium text-[#242A35] dark:text-white outline-none focus:ring-2 focus:ring-[#348DE1]/30 focus:border-[#348DE1]/40 transition-all"
                    />
                </div>

                <div className="flex items-center gap-2.5 px-4 py-3 rounded-[12px] bg-[#348DE1]/5 border border-[#348DE1]/15 mb-6">
                    <Check className="w-3.5 h-3.5 text-[#348DE1] shrink-0" />
                    <p className="text-[12px] text-[#637381] dark:text-[#909090] leading-relaxed">Visits, forms, and configuration will be copied. Subject data will not be included.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={onClose} className="flex-1 h-[42px] rounded-[12px] border border-[#DDE3EE] dark:border-[#364153] text-[14px] font-semibold text-[#637381] dark:text-[#909090] hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                        Cancel
                    </button>
                    <button
                        onClick={() => onConfirm(cloneName)}
                        disabled={!cloneName.trim()}
                        className="flex-1 h-[42px] rounded-[12px] bg-[#348DE1] hover:bg-[#2563EB] disabled:opacity-40 disabled:cursor-not-allowed text-white text-[14px] font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                        <Copy className="w-3.5 h-3.5" />
                        Clone Study
                    </button>
                </div>
            </div>
        </div>
    );
};

// ─── Archive Modal ────────────────────────────────────────────────────────────
const ArchiveStudyModal = ({ title, onClose, onConfirm }: { title: string; onClose: () => void; onConfirm: () => void }) => (
    <div className="fixed inset-0 z-[200] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-[420px] bg-white dark:bg-[#141B2C] rounded-[24px] border border-[#EDF2F7] dark:border-[#364153] shadow-[0_24px_64px_rgba(0,0,0,0.25)] p-7 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[12px] bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center">
                        <Archive className="w-4 h-4 text-[#F59E0B]" />
                    </div>
                    <div>
                        <h2 className="text-[17px] font-bold text-[#242A35] dark:text-white leading-tight">Archive Study</h2>
                        <p className="text-[13px] text-[#637381] dark:text-[#909090] mt-0.5">This action can be undone later</p>
                    </div>
                </div>
                <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-[#909090] hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="flex items-start gap-3 px-4 py-3.5 rounded-[12px] bg-[#F59E0B]/10 border border-[#F59E0B]/20 mb-6">
                <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                    <p className="text-[13px] font-semibold text-[#242A35] dark:text-white mb-0.5">&quot;{title}&quot; will be archived</p>
                    <p className="text-[12px] text-[#637381] dark:text-[#909090] leading-relaxed">
                        The study will be hidden from active listings. All data is preserved and can be restored at any time.
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button onClick={onClose} className="flex-1 h-[42px] rounded-[12px] border border-[#DDE3EE] dark:border-[#364153] text-[14px] font-semibold text-[#637381] dark:text-[#909090] hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="flex-1 h-[42px] rounded-[12px] bg-[#F59E0B] hover:bg-[#D97706] text-white text-[14px] font-semibold transition-colors flex items-center justify-center gap-2"
                >
                    <Archive className="w-3.5 h-3.5" />
                    Archive
                </button>
            </div>
        </div>
    </div>
);

// ─── Study list item (collapsed + expandable) ─────────────────────────────────
interface StudyListItemProps {
    item: any;
    type: 'my' | 'invited' | 'pending';
}

const StudyListItem = ({ item, type }: StudyListItemProps) => {
    const router = useRouter();
    const [expanded, setExpanded] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [showCloneModal, setShowCloneModal] = useState(false);
    const [showArchiveModal, setShowArchiveModal] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const title = type === 'pending' ? item.studyName : item.title;

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleLaunch = () => {
        router.push(`/dashboard/study-details?id=${item.id}`);
    };

    return (
        <>
        <div className={cn(
            "w-full bg-[#F9FAFC] dark:bg-[#101624] rounded-[16px] transition-all border-none outline outline-[2px] outline-white dark:outline-transparent",
            expanded ? "shadow-md" : "hover:shadow-md"
        )}>
            {/* ── Collapsed header row ── */}
            <div className="w-full px-[20px] py-[20px] flex items-center justify-between">
                {/* 1. Left Area: Icon + Title */}
                <div className="flex flex-[1.5] items-center gap-[16px] min-w-0 pr-4">
                    <StudyIconSmall active={type !== 'pending' && item.status === 'Active'} />
                    <span className="text-[16px] font-medium text-[#364153] dark:text-[#DEDEDE] font-inter truncate">
                        {title}
                    </span>
                </div>

                {/* 2. Center Area: Metadata Pills */}
                <div className="flex flex-1 items-center justify-center shrink-0">
                    <div className="flex items-center gap-[8px]">
                        {type !== 'pending' && (
                            <>
                                <div className="px-[12px] h-[30px] flex items-center justify-center bg-white/[0.08] rounded-[12px] outline outline-1 outline-white/[0.08] text-[13px] font-medium text-[#909090] font-inter whitespace-nowrap">
                                    Subjects: {item.subjects || 0}
                                </div>
                                <div className="px-[12px] h-[30px] flex items-center justify-center bg-white/[0.08] rounded-[12px] outline outline-1 outline-white/[0.08] text-[13px] font-medium text-[#909090] font-inter whitespace-nowrap">
                                    Queries: {item.queries || 0}
                                </div>
                            </>
                        )}
                        {type === 'pending' && (
                            <div className="px-[12px] h-[30px] flex items-center justify-center bg-white/[0.08] rounded-[12px] outline outline-1 outline-white/[0.08] text-[13px] font-medium text-[#909090] font-inter whitespace-nowrap">
                                Invited by: {item.invitedBy}
                            </div>
                        )}
                    </div>
                </div>

                {/* 3. Right Area: Actions */}
                <div className="flex flex-1 items-center justify-end shrink-0 gap-[12px]">
                    {type === 'pending' ? (
                        <div className="flex gap-[8px]">
                            <button className="h-[38px] px-[20px] bg-success text-white rounded-[16px] text-[14px] font-semibold">Accept</button>
                            <button className="h-[38px] px-[20px] bg-error/10 text-error rounded-[16px] text-[14px] font-semibold">Reject</button>
                        </div>
                    ) : (
                        <button
                            onClick={handleLaunch}
                            className="h-[38px] px-[20px] bg-[#192A46] hover:bg-[#242A35] text-white rounded-[12px] text-[14px] font-semibold transition-colors flex items-center justify-center"
                        >
                            Launch
                        </button>
                    )}

                    {/* 3-dot menu — My Studies only */}
                    {type === 'my' && (
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={(e) => { e.stopPropagation(); setMenuOpen(p => !p); }}
                                className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                                    menuOpen ? "bg-[#348DE1]/10 text-[#348DE1]" : "text-[#909090] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#348DE1]"
                                )}
                            >
                                <MoreHorizontal className="w-4 h-4" />
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 top-[calc(100%+6px)] w-[160px] bg-[#1C2130] border border-white/8 rounded-[14px] shadow-[0_8px_32px_rgba(0,0,0,0.4)] z-[50] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setMenuOpen(false); setShowCloneModal(true); }}
                                        className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-[#DEDEDE] hover:bg-white/5 transition-colors"
                                    >
                                        <Copy className="w-3.5 h-3.5 text-[#348DE1]" />
                                        Clone
                                    </button>
                                    <div className="mx-3 h-px bg-white/5" />
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setMenuOpen(false); setShowArchiveModal(true); }}
                                        className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-[#DEDEDE] hover:bg-white/5 transition-colors"
                                    >
                                        <Archive className="w-3.5 h-3.5 text-[#909090]" />
                                        Archive
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    <button
                        onClick={() => setExpanded(e => !e)}
                        className="w-5 h-5 flex items-center justify-center outline-none cursor-pointer"
                        aria-label={expanded ? 'Collapse' : 'Expand'}
                    >
                        <div className={cn("w-[8px] h-[8px] border-l-[2px] border-b-[2px] border-[#B9B9B9] -rotate-45 transform transition-transform duration-200", expanded ? "rotate-135 translate-y-[2px]" : "")} />
                    </button>
                </div>
            </div>

            {/* ── Expanded details panel ── */}
            {expanded && type !== 'pending' && (
                <ExpandedPanel item={item} onLaunch={handleLaunch} />
            )}
        </div>

        {showCloneModal && (
            <CloneStudyModal
                title={title}
                onClose={() => setShowCloneModal(false)}
                onConfirm={(name) => { console.log('Clone as:', name); setShowCloneModal(false); }}
            />
        )}
        {showArchiveModal && (
            <ArchiveStudyModal
                title={title}
                onClose={() => setShowArchiveModal(false)}
                onConfirm={() => { console.log('Archive:', item.id); setShowArchiveModal(false); }}
            />
        )}
        </>
    );
};


// ─── Main section ─────────────────────────────────────────────────────────────
export default function StudyListSection() {
    const [activeTab, setActiveTab] = useState<'my' | 'invited' | 'pending'>('my');
    const [searchQuery, setSearchQuery] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const [filterBy, setFilterBy] = useState('All');
    const [sortBy, setSortBy] = useState('Name (A-Z)');
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);
    const [showSortDropdown, setShowSortDropdown] = useState(false);

    const filterRef = useRef<HTMLDivElement>(null);
    const sortRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
                setShowFilterDropdown(false);
            }
            if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
                setShowSortDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const { data: myStudies, isLoading: loadingMy } = useMyStudies();
    const { data: invitedStudies, isLoading: loadingInvited } = useInvitedStudies();
    const { data: invitations, isLoading: loadingPending } = useInvitations();

    const getItems = () => {
        switch (activeTab) {
            case 'my': return myStudies || [];
            case 'invited': return invitedStudies || [];
            case 'pending': return invitations || [];
            default: return [];
        }
    };

    const isLoading = activeTab === 'my' ? loadingMy : activeTab === 'invited' ? loadingInvited : loadingPending;

    const filteredItems = getItems().filter((item: any) => {
        if (!item) return false;
        const title = activeTab === 'pending' ? item.studyName : item.title;
        if (!title) return false;
        const matchesSearch = title.toLowerCase().includes((searchQuery || '').toLowerCase());
        const matchesStatus = activeTab === 'pending' || filterBy === 'All' || item.status === filterBy;
        return matchesSearch && matchesStatus;
    }).sort((a: any, b: any) => {
        const titleA = activeTab === 'pending' ? (a.studyName || '') : (a.title || '');
        const titleB = activeTab === 'pending' ? (b.studyName || '') : (b.title || '');
        switch (sortBy) {
            case 'Name (A-Z)': return titleA.localeCompare(titleB);
            case 'Name (Z-A)': return titleB.localeCompare(titleA);
            case 'Recently Accessed': return 0;
            case 'Date Created': return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
            default: return 0;
        }
    });

    return (
        <div className="w-full px-[20px] py-4">
            <div className="bg-white/40 dark:bg-[#0A0E1B] border border-white dark:border-white/5 shadow-dashboard rounded-[32px] p-8 backdrop-blur-[6px] flex flex-col gap-8 transition-all">
                {/* Header Controls */}
                <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-[6px] shrink-0">
                        <div className="w-[6px] h-[6px] bg-[#909090] dark:bg-[#B9B9B9] rounded-sm" />
                        <span className="text-[14px] font-bold text-[#909090] dark:text-[#B9B9B9] uppercase font-inter tracking-[0.02em]">All Studies</span>
                    </div>

                    <div className="flex-1 max-w-[1059px] flex justify-end gap-2 items-center">
                        {/* Search Bar */}
                        <div className="flex-1 h-[48px] px-4 bg-white dark:bg-[#364153]/20 border border-[#DEDEDE] dark:border-transparent rounded-[12px] flex items-center gap-2 relative shadow-sm dark:shadow-none">
                            <div className="w-[20px] h-[20px] relative flex justify-center items-center shrink-0">
                                <Search className="w-4 h-4 text-[#909090]" strokeWidth={2.5} />
                            </div>
                            <input
                                type="text"
                                placeholder="Search by study name"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-full bg-transparent border-none text-[14px] font-medium text-[#909090] dark:text-white placeholder:text-[#909090] dark:placeholder:text-[#DEDEDE]/40 outline-none font-inter"
                            />
                        </div>

                        {/* Dropdown controls */}
                        <div className="flex items-center">
                            {/* Sort Dropdown */}
                            <div className="relative" ref={sortRef}>
                                <div
                                    className="w-[48px] h-[48px] flex justify-center items-center rounded-full cursor-pointer hover:bg-white/5 transition-colors"
                                    onClick={() => { setShowSortDropdown(!showSortDropdown); setShowFilterDropdown(false); }}
                                >
                                    <SlidersHorizontal className={cn("w-4 h-4", showSortDropdown ? "text-brand-primary" : "text-[#909090]")} strokeWidth={2.5} />
                                </div>
                                {showSortDropdown && (
                                    <div className="absolute top-12 right-0 w-[200px] bg-bg-card border border-border-primary shadow-lg rounded-[16px] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                        {['Name (A-Z)', 'Name (Z-A)', 'Recently Accessed', 'Date Created'].map((option) => (
                                            <div
                                                key={option}
                                                onClick={() => { setSortBy(option); setShowSortDropdown(false); }}
                                                className={cn(
                                                    "px-4 py-2 text-sm font-medium cursor-pointer transition-colors hover:bg-brand-primary/10",
                                                    sortBy === option ? "text-brand-primary bg-brand-primary/5" : "text-text-primary"
                                                )}
                                            >
                                                {option}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Filter Dropdown */}
                            <div className="relative" ref={filterRef}>
                                <div
                                    className="w-[48px] h-[48px] flex justify-center items-center rounded-full cursor-pointer hover:bg-white/5 transition-colors"
                                    onClick={() => { setShowFilterDropdown(!showFilterDropdown); setShowSortDropdown(false); }}
                                >
                                    <ListFilter className={cn("w-[16px] h-[16px]", showFilterDropdown ? "text-brand-primary" : "text-[#909090]")} strokeWidth={2.5} />
                                </div>
                                {showFilterDropdown && (
                                    <div className="absolute top-12 right-0 w-[180px] bg-bg-card border border-border-primary shadow-lg rounded-[16px] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                        {['All', 'Active', 'Draft', 'Cancelled', 'Archived'].map((option) => (
                                            <div
                                                key={option}
                                                onClick={() => { setFilterBy(option); setShowFilterDropdown(false); }}
                                                className={cn(
                                                    "px-4 py-2 text-sm font-medium cursor-pointer transition-colors hover:bg-brand-primary/10",
                                                    filterBy === option ? "text-brand-primary bg-brand-primary/5" : "text-text-primary"
                                                )}
                                            >
                                                {option}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Create Study Button */}
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="flex items-center justify-center gap-[4px] h-[48px] px-[19px] py-[12px] bg-gradient-to-br from-[#684CF7] via-[#348DE1] to-[#348DE1] text-white rounded-[12px] text-[14px] font-bold transition-all active:scale-95 shrink-0"
                        >
                            <Plus className="w-[24px] h-[24px] stroke-[2]" />
                            <span>Create Study</span>
                        </button>
                    </div>
                </div>

                {/* Content Area: Side Nav + List */}
                <div className="flex gap-8">
                    {/* Side Navigation */}
                    <div className="flex flex-col gap-2 w-auto shrink-0 mt-2">
                        <button
                            onClick={() => setActiveTab('my')}
                            className={cn(
                                "w-full min-w-[124px] px-6 py-[19px] flex flex-col items-center justify-center rounded-[16px] transition-all duration-300 focus:outline-none border",
                                activeTab === 'my'
                                    ? "bg-[#348DE1]/[0.08] border-[#348DE1] shadow-[0px_8px_15px_rgba(52,141,225,0.25)]"
                                    : "bg-white dark:bg-[#101624] border-transparent hover:bg-black/5 dark:hover:bg-white/5 shadow-dashboard dark:shadow-none"
                            )}
                        >
                            <SidebarIconPerson active={activeTab === 'my'} />
                            <span className={cn(
                                "text-[14px] font-medium whitespace-nowrap mt-1",
                                activeTab === 'my' ? "text-[#348DE1]" : "text-[#909090] dark:text-[#DEDEDE]"
                            )}>My Studies</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('invited')}
                            className={cn(
                                "w-full min-w-[124px] px-6 py-[19px] flex flex-col items-center justify-center rounded-[16px] transition-all duration-300 focus:outline-none border",
                                activeTab === 'invited'
                                    ? "bg-[#348DE1]/[0.08] border-[#348DE1] shadow-[0px_8px_15px_rgba(52,141,225,0.25)]"
                                    : "bg-white dark:bg-[#101624] border-transparent hover:bg-black/5 dark:hover:bg-white/5 shadow-dashboard dark:shadow-none"
                            )}
                        >
                            <SidebarIconArrow active={activeTab === 'invited'} />
                            <span className={cn(
                                "text-[14px] font-medium whitespace-nowrap mt-1",
                                activeTab === 'invited' ? "text-[#348DE1]" : "text-[#909090] dark:text-[#DEDEDE]"
                            )}>Invited</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('pending')}
                            className={cn(
                                "w-full min-w-[124px] px-6 py-[19px] flex flex-col items-center justify-center rounded-[16px] transition-all duration-300 focus:outline-none border",
                                activeTab === 'pending'
                                    ? "bg-[#348DE1]/[0.08] border-[#348DE1] shadow-[0px_8px_15px_rgba(52,141,225,0.25)]"
                                    : "bg-white dark:bg-[#101624] border-transparent hover:bg-black/5 dark:hover:bg-white/5 shadow-dashboard dark:shadow-none"
                            )}
                        >
                            <SidebarIconClock active={activeTab === 'pending'} />
                            <span className={cn(
                                "text-[14px] font-medium whitespace-nowrap mt-1",
                                activeTab === 'pending' ? "text-[#348DE1]" : "text-[#909090] dark:text-[#DEDEDE]"
                            )}>Pending</span>
                        </button>
                    </div>

                    {/* Items List */}
                    <div className="flex-1 flex flex-col gap-[10px] mt-2">
                        {isLoading ? (
                            Array(5).fill(0).map((_, i) => (
                                <div key={i} className="w-full h-[76px] animate-pulse bg-gray-200/50 rounded-[20px]" />
                            ))
                        ) : (
                            filteredItems.map((item: any) => (
                                <StudyListItem key={item.id} item={item} type={activeTab} />
                            ))
                        )}
                        {!isLoading && filteredItems.length === 0 && (
                            <div className="py-20 text-center text-gray-3 font-inter">No {activeTab} studies found.</div>
                        )}
                    </div>
                </div>
            </div>

            <CreateStudyModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSuccess={() => { }}
            />
        </div>
    );
}

// ─── Sidebar icon assets ──────────────────────────────────────────────────────
const SidebarIconPerson = ({ active }: { active: boolean }) => (
    <div className="relative w-[34px] h-[36px] flex items-center justify-center transition-all">
        <Image
            src={active
                ? "/images/dashboard/container/container/mystudiesactive.svg"
                : "/images/dashboard/container/container/container/mystudiesinactive.svg"
            }
            alt="My Studies"
            width={34}
            height={36}
            className="object-contain"
        />
    </div>
);

const SidebarIconArrow = ({ active }: { active: boolean }) => (
    <div className="relative w-[34px] h-[36px] flex items-center justify-center transition-all">
        <Image
            src={active
                ? "/images/dashboard/container/container/container/invitedstudiesactive.svg"
                : "/images/dashboard/container/container/container/invitedstudiesinactive.svg"
            }
            alt="Invited Studies"
            width={34}
            height={36}
            className="object-contain"
        />
    </div>
);

const SidebarIconClock = ({ active }: { active: boolean }) => (
    <div className="relative w-[34px] h-[36px] flex items-center justify-center transition-all">
        <Image
            src={active
                ? "/images/dashboard/container/container/container/pendinginvitationactive.svg"
                : "/images/dashboard/container/container/container/pendinginvitationinactive.svg"
            }
            alt="Pending Invitations"
            width={34}
            height={36}
            className="object-contain"
        />
    </div>
);
