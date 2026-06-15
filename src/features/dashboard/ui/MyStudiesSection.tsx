'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MoreVertical, Copy, Archive, X, Check, AlertTriangle } from 'lucide-react';
import { StudyFolderIcon, CalendarIcon, ActivityIcon, ArrowRightIcon, SearchIcon, SortIcon, FilterIcon, PlusIcon } from './icons/Icons';
import CreateStudyModal from './CreateStudyModal';
import { useMyStudies, MyStudy } from '@/features/dashboard';

/* ─── Clone Modal ────────────────────────────────────────────── */
function CloneStudyModal({ title, onClose, onConfirm }: { title: string; onClose: () => void; onConfirm: (name: string) => void }) {
    const [cloneName, setCloneName] = React.useState(`${title} (Copy)`);

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-[440px] bg-bg-card rounded-[24px] border border-border-primary shadow-[0_24px_64px_rgba(0,0,0,0.25)] p-7 animate-in fade-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-[12px] bg-[#348DE1]/10 border border-[#348DE1]/20 flex items-center justify-center">
                            <Copy className="w-4 h-4 text-[#348DE1]" />
                        </div>
                        <div>
                            <h2 className="text-[17px] font-bold text-text-primary leading-tight">Clone Study</h2>
                            <p className="text-[13px] text-text-muted mt-0.5">A full copy will be created</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:bg-bg-muted transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Input */}
                <div className="flex flex-col gap-2 mb-6">
                    <label className="text-[12px] font-semibold uppercase tracking-wider text-text-muted">New Study Name</label>
                    <input
                        type="text"
                        value={cloneName}
                        onChange={e => setCloneName(e.target.value)}
                        autoFocus
                        className="w-full h-[48px] px-4 rounded-[14px] bg-bg-muted border border-border-primary text-[14px] font-medium text-text-primary outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary/40 transition-all"
                    />
                </div>

                {/* Info note */}
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-[12px] bg-[#348DE1]/5 border border-[#348DE1]/15 mb-6">
                    <Check className="w-3.5 h-3.5 text-[#348DE1] shrink-0" />
                    <p className="text-[12px] text-text-secondary leading-relaxed">Visits, forms, and configuration will be copied. Subject data will not be included.</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <button onClick={onClose} className="flex-1 h-[42px] rounded-[12px] border border-border-primary text-[14px] font-semibold text-text-secondary hover:bg-bg-muted transition-colors">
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
}

/* ─── Archive Modal ──────────────────────────────────────────── */
function ArchiveStudyModal({ title, onClose, onConfirm }: { title: string; onClose: () => void; onConfirm: () => void }) {
    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-[420px] bg-bg-card rounded-[24px] border border-border-primary shadow-[0_24px_64px_rgba(0,0,0,0.25)] p-7 animate-in fade-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-[12px] bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center">
                            <Archive className="w-4 h-4 text-[#F59E0B]" />
                        </div>
                        <div>
                            <h2 className="text-[17px] font-bold text-text-primary leading-tight">Archive Study</h2>
                            <p className="text-[13px] text-text-muted mt-0.5">This action can be undone later</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:bg-bg-muted transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Warning box */}
                <div className="flex items-start gap-3 px-4 py-3.5 rounded-[12px] bg-[#F59E0B]/8 border border-[#F59E0B]/20 mb-6">
                    <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                        <p className="text-[13px] font-semibold text-text-primary mb-0.5">
                            &quot;{title}&quot; will be archived
                        </p>
                        <p className="text-[12px] text-text-secondary leading-relaxed">
                            The study will be hidden from active listings. All data is preserved and the study can be restored at any time.
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <button onClick={onClose} className="flex-1 h-[42px] rounded-[12px] border border-border-primary text-[14px] font-semibold text-text-secondary hover:bg-bg-muted transition-colors">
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
}

// Study Card Component
interface MyStudyCardProps {
    id: string;
    title: string;
    createDate: string;
    role?: string;
    lastAccessed: string;
    subjects: number;
    queries: number;
    status?: string;
    studyId?: string;
    showRecent?: boolean;
}

function MyStudyCard({ id, title, createDate, lastAccessed, subjects, queries, studyId, showRecent = false }: MyStudyCardProps) {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [showCloneModal, setShowCloneModal] = React.useState(false);
    const [showArchiveModal, setShowArchiveModal] = React.useState(false);
    const menuRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleClone = (e: React.MouseEvent) => {
        e.stopPropagation();
        setMenuOpen(false);
        setShowCloneModal(true);
    };

    const handleArchive = (e: React.MouseEvent) => {
        e.stopPropagation();
        setMenuOpen(false);
        setShowArchiveModal(true);
    };

    return (
        <div
            className="w-full md:min-w-[320px] p-6 bg-bg-card rounded-[24px] flex flex-col gap-3 flex-shrink-0 transition-all duration-300 shadow-card border border-border-primary hover:bg-brand-light/10 hover:border-brand-primary hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.10)]"
        >
            <div className="flex items-start gap-4 min-h-[102px]">
                {/* Icon Container */}
                <div
                    className="w-[46px] h-[46px] flex items-center justify-center rounded-[12px] flex-shrink-0 bg-gradient-to-br from-brand-light/5 to-brand-light/30 border border-brand-primary/20"
                >
                    <StudyFolderIcon className="w-6 h-6 text-brand-primary" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-3">
                    <div className="flex items-start justify-between">
                        <div className="flex flex-col gap-1">
                            <div className="text-text-primary text-base font-bold leading-[22px]">
                                {title} {studyId && <span className="text-text-muted text-[13px] font-medium">({studyId})</span>}
                            </div>
                            <div className="flex items-center gap-1">
                                <CalendarIcon className="w-4 h-4 text-text-muted" />
                                <p className="text-text-secondary text-[14px] font-normal leading-5">
                                    Create Date:
                                </p>
                                <p className="text-text-secondary text-[14px] font-normal leading-5">
                                    {createDate}
                                </p>
                            </div>
                        </div>

                        {/* Active Badge + 3-dot menu */}
                        <div className="flex items-center gap-2">
                            <div className="h-[34px] px-4 rounded-[24px] flex gap-2 items-center bg-success/10 border border-success/20">
                                <div className="w-2 h-2 rounded-full bg-success opacity-65"></div>
                                <p className="text-success text-[14px] font-bold leading-[19px]">Active</p>
                            </div>

                            {/* 3-dot menu */}
                            <div className="relative" ref={menuRef}>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setMenuOpen(p => !p); }}
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:bg-bg-muted hover:text-text-primary transition-colors"
                                >
                                    <MoreVertical className="w-4 h-4" />
                                </button>

                                {menuOpen && (
                                    <div className="absolute right-0 top-[calc(100%+6px)] w-[160px] bg-[#1C2130] border border-white/5 rounded-[14px] shadow-xl z-[50] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                                        <button
                                            onClick={handleClone}
                                            className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-[#DEDEDE] hover:bg-white/5 transition-colors"
                                        >
                                            <Copy className="w-3.5 h-3.5 text-[#348DE1]" />
                                            Clone
                                        </button>
                                        <div className="mx-3 h-px bg-white/5" />
                                        <button
                                            onClick={handleArchive}
                                            className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-[#DEDEDE] hover:bg-white/5 transition-colors"
                                        >
                                            <Archive className="w-3.5 h-3.5 text-[#909090]" />
                                            Archive
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Meta Pills Row */}
                    <div className="flex items-center gap-2 h-[44px]">
                        <div
                            className="flex-1 px-5 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-r from-success/10 to-transparent"
                        >
                            <p className="text-text-primary text-[14px] font-normal leading-5">Subjects:</p>
                            <p className="text-text-primary text-[14px] font-bold leading-[19px]">{subjects}</p>
                        </div>
                        <div
                            className="flex-1 px-5 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-r from-success/10 to-transparent"
                        >
                            <p className="text-text-primary text-[14px] font-normal leading-5">Queries:</p>
                            <p className="text-text-primary text-[14px] font-bold leading-[19px]">{queries}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row: Last Accessed + Recent Badge + Launch Button */}
            <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between h-5">
                    <div className="flex items-center gap-1">
                        <ActivityIcon className="w-4 h-4 text-text-muted" />
                        <p className="text-text-primary text-[14px] font-normal leading-5">Last Accessed:</p>
                        <p className="text-text-primary text-[14px] font-normal leading-5">{lastAccessed}</p>
                    </div>
                    {showRecent && (
                        <div className="h-[26px] px-2 bg-brand-light/20 rounded-lg flex items-center gap-2">
                            <p className="text-brand-primary text-[14px] font-medium leading-5">Recent</p>
                        </div>
                    )}
                </div>

                {/* Launch Button */}
                <button
                    onClick={() => {
                        router.push(`/dashboard/study-details?id=${id}`);
                    }}
                    className="group w-full h-10 rounded-xl flex items-center justify-center gap-2.5 cursor-pointer bg-bg-card border border-border-primary hover:border-brand-primary/40 hover:bg-brand-light/15 transition-all duration-200"
                >
                    <p className="text-text-primary group-hover:text-brand-primary text-[14px] font-bold leading-[19px] transition-colors duration-200">Launch</p>
                    <ArrowRightIcon className="w-4 h-4 text-text-primary group-hover:text-brand-primary transition-colors duration-200" />
                </button>
            </div>

            {/* Modals */}
            {showCloneModal && (
                <CloneStudyModal
                    title={title}
                    onClose={() => setShowCloneModal(false)}
                    onConfirm={(name) => {
                        console.log('Clone as:', name);
                        setShowCloneModal(false);
                    }}
                />
            )}
            {showArchiveModal && (
                <ArchiveStudyModal
                    title={title}
                    onClose={() => setShowArchiveModal(false)}
                    onConfirm={() => {
                        console.log('Archive:', id);
                        setShowArchiveModal(false);
                    }}
                />
            )}
        </div>
    );
}

// Toast Component
const ToastNotification = ({ show, onClose, message }: { show: boolean; onClose: () => void; message: string }) => {
    if (!show) return null;
    return (
        <div className="fixed top-6 right-[40px] flex items-center gap-3 px-5 py-3 bg-bg-card border border-brand-primary/30 rounded-[20px] shadow-card z-[110] animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="w-[34px] h-[34px] rounded-full bg-brand-light/20 flex items-center justify-center flex-shrink-0">
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M1 5L5 9L13 1" stroke="currentColor" className="text-brand-primary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <span className="text-text-primary text-[15px] font-semibold font-[family-name:var(--font-inter)]">{message}</span>
            <button
                onClick={onClose}
                className="ml-4 p-1 text-text-muted hover:bg-bg-muted rounded-full transition-colors"
                aria-label="Close notification"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
};

// My Studies Section Component
export default function MyStudiesSection() {
    const { data: studies, isLoading } = useMyStudies();

    const [isCreateModalOpen, setIsCreateModalOpen] = React.useState(false);
    const [showAll, setShowAll] = React.useState(false);
    const [showToast, setShowToast] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [isSortOpen, setIsSortOpen] = React.useState(false);
    const [isFilterOpen, setIsFilterOpen] = React.useState(false);
    const [currentSort, setCurrentSort] = React.useState('Name (A-Z)');
    const [currentFilter, setCurrentFilter] = React.useState('All');

    const sortRef = React.useRef<HTMLDivElement>(null);
    const filterRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sortRef.current && !sortRef.current.contains(event.target as Node)) setIsSortOpen(false);
            if (filterRef.current && !filterRef.current.contains(event.target as Node)) setIsFilterOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleCreateSuccess = (_studyId: string) => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const filterOptions = ['All', 'Active', 'Draft', 'Cancelled', 'Archived'];
    const sortOptions = ['Name (A-Z)', 'Name (Z-A)', 'Recently Accessed', 'Date Created'];

    const filteredStudies = studies?.filter(study => {
        const matchesSearch = study.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = currentFilter === 'All' || study.status === currentFilter;
        return matchesSearch && matchesFilter;
    }) || [];

    // Sorting logic
    const sortedStudies = [...filteredStudies].sort((a, b) => {
        if (currentSort === 'Name (A-Z)') return a.title.localeCompare(b.title);
        if (currentSort === 'Name (Z-A)') return b.title.localeCompare(a.title);
        if (currentSort === 'Date Created') return new Date(b.createDate).getTime() - new Date(a.createDate).getTime();
        return 0; // Recently Accessed would need real timestamps
    });

    const displayedStudies = showAll ? sortedStudies : sortedStudies.slice(0, 3);

    return (
        <div className="w-[calc(100%+80px)] -ml-[40px] max-md:w-[calc(100%+48px)] max-md:-ml-6 flex flex-col gap-6 mb-10 relative">
            <ToastNotification
                show={showToast}
                onClose={() => setShowToast(false)}
                message="Study created successfully"
            />
            {/* Section Header */}
            <div className="flex items-center justify-between px-[60px] max-md:px-6 max-md:flex-col max-md:items-start max-md:gap-6">
                {/* Left Side: Title & Count */}
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-text-muted"></div>
                    <p className="text-text-muted text-[14px] font-semibold leading-[25px] uppercase tracking-wider">
                        My Studies
                    </p>
                    <div className="h-[26px] px-2 rounded-lg flex items-center justify-center border border-brand-light">
                        <p className="text-brand-primary text-[14px] font-medium">
                            {isLoading ? '...' : studies?.length || 0}
                        </p>
                    </div>
                </div>

                {/* Right Side: Search, Controls & Create */}
                <div className="flex items-center gap-3 max-md:flex-col max-md:w-full">
                    {/* Search Field */}
                    <div className="relative w-[320px] max-md:w-full">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2">
                            <SearchIcon className="w-5 h-5 text-[#99A1AF]" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by study name"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-12 pl-[56px] pr-4 bg-[#F0F0F0] border-none rounded-2xl text-[14px] font-medium text-text-primary placeholder:text-[#6A7282] outline-none transition-all focus:ring-1 focus:ring-brand-primary/30"
                        />
                    </div>

                    {/* Filter & Sort Icons group */}
                    <div className="flex items-center gap-0.5 relative">
                        {/* Sort Dropdown Container */}
                        <div className="relative" ref={sortRef}>
                            <button 
                                onClick={() => { setIsSortOpen(!isSortOpen); setIsFilterOpen(false); }}
                                className={`h-12 w-12 flex items-center justify-center bg-[#F0F0F0] hover:bg-black/5 transition-colors rounded-l-2xl group ${isSortOpen ? 'bg-black/5' : ''}`}
                            >
                                <SortIcon className={`w-[15px] h-[12px] transition-colors ${isSortOpen ? 'text-brand-primary' : 'text-text-muted group-hover:text-text-primary'}`} />
                            </button>

                            {/* Sort Dropdown Menu */}
                            {isSortOpen && (
                                <div className="absolute top-[56px] right-0 w-[220px] p-2 bg-[#242A35] shadow-[0px_8px_15px_rgba(167,180,193,0.20)] border border-[#F0F0F0] rounded-[16px] z-[120] flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-200">
                                    <div className="flex flex-col gap-1">
                                        {sortOptions.map((option) => (
                                            <button
                                                key={option}
                                                onClick={() => { setCurrentSort(option); setIsSortOpen(false); }}
                                                className={`w-full h-10 px-4 rounded-xl flex items-center justify-between transition-all duration-300 ${
                                                    currentSort === option 
                                                    ? 'bg-[radial-gradient(ellipse_100%_238%_at_100%_56%,rgba(177,191,232,0.3)_0%,rgba(177,191,232,0.05)_33%,rgba(177,191,232,0.1)_100%)] text-brand-primary' 
                                                    : 'hover:bg-white/5 text-[#F0F0F0]'
                                                }`}
                                            >
                                                <span className="text-[14px] font-medium leading-5">{option}</span>
                                                {currentSort === option && (
                                                    <div className="w-[2px] h-7 bg-brand-light shadow-[0_0_8px_rgba(177,191,232,0.6)] blur-[1px]"></div>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="w-px h-6 bg-border-primary/50 self-center absolute left-12 z-10 pointer-events-none"></div>

                        {/* Filter Dropdown Container */}
                        <div className="relative" ref={filterRef}>
                            <button 
                                onClick={() => { setIsFilterOpen(!isFilterOpen); setIsSortOpen(false); }}
                                className={`h-12 w-12 flex items-center justify-center bg-[#F0F0F0] hover:bg-black/5 transition-colors rounded-r-2xl group ${isFilterOpen ? 'bg-black/5' : ''}`}
                            >
                                <FilterIcon className={`w-4 h-4 transition-colors ${isFilterOpen ? 'text-brand-primary' : 'text-text-muted group-hover:text-text-primary'}`} />
                            </button>

                            {/* Filter Dropdown Menu */}
                            {isFilterOpen && (
                                <div className="absolute top-[56px] right-0 w-[200px] p-2 bg-[#242A35] shadow-[0px_8px_15px_rgba(167,180,193,0.20)] border border-[#F0F0F0] rounded-[16px] z-[120] flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-200">
                                    <div className="flex flex-col gap-1">
                                        {filterOptions.map((option) => (
                                            <button
                                                key={option}
                                                onClick={() => { setCurrentFilter(option); setIsFilterOpen(false); }}
                                                className={`w-full h-10 px-4 rounded-xl flex items-center justify-between transition-all duration-300 ${
                                                    currentFilter === option 
                                                    ? 'bg-[radial-gradient(ellipse_100%_238%_at_100%_56%,rgba(177,191,232,0.3)_0%,rgba(177,191,232,0.05)_33%,rgba(177,191,232,0.1)_100%)] text-brand-primary' 
                                                    : 'hover:bg-white/5 text-[#F0F0F0]'
                                                }`}
                                            >
                                                <span className="text-[14px] font-medium leading-5">{option}</span>
                                                {currentFilter === option && (
                                                    <div className="w-[2px] h-7 bg-brand-light shadow-[0_0_8px_rgba(177,191,232,0.6)] blur-[1px]"></div>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Create Study Button */}
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="h-12 px-5 rounded-2xl flex gap-1.5 items-center justify-center cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all max-md:w-full bg-gradient-to-r from-brand-light to-brand-primary shadow-pill"
                    >
                        <PlusIcon className="w-6 h-6 text-white" />
                        <span className="text-white text-[14px] font-bold leading-[19px] whitespace-nowrap">
                            Create Study
                        </span>
                    </button>
                </div>
            </div>

            {/* Study Cards - Grid/Flex Layout */}
            <div className="pl-[60px] max-md:px-6 flex flex-col gap-8 pr-[40px]">
                <div className="flex md:grid lg:grid-cols-3 max-md:flex-col overflow-x-auto md:overflow-x-visible pt-4 pb-4 md:pb-0 gap-[18px] max-md:gap-6 no-scrollbar">
                    {isLoading ? (
                        <>
                            <div className="w-full md:min-w-[320px] h-[200px] bg-gray-100 animate-pulse rounded-[24px]" />
                            <div className="w-full md:min-w-[320px] h-[200px] bg-gray-100 animate-pulse rounded-[24px]" />
                            <div className="w-full md:min-w-[320px] h-[200px] bg-gray-100 animate-pulse rounded-[24px]" />
                        </>
                    ) : (
                        displayedStudies?.map((study: MyStudy) => (
                            <MyStudyCard key={study.id} {...study} />
                        ))
                    )}
                </div>

                {/* Show More Button */}
                <div className="flex justify-center">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="h-12 px-5 py-3 bg-bg-card border border-border-primary rounded-2xl flex items-center justify-center hover:bg-bg-muted transition-colors shadow-pill"
                    >
                        <p className="text-text-primary text-[14px] font-bold leading-[19px] text-center whitespace-nowrap">
                            {showAll ? 'Show Less' : 'Show More'}
                        </p>
                    </button>
                </div>
            </div>

            {/* Create Study Modal */}
            <CreateStudyModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSuccess={handleCreateSuccess}
            />
        </div>
    );
}
