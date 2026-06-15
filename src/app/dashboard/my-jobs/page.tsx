'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import { Job, JobStatus } from '@/features/dashboard/domain/types';
import { DownloadIcon } from '@/features/dashboard/ui/icons/Icons';

// ── Icons ────────────────────────────────────────────────────────────────────

const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
        <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 17.5L13.9167 13.9167" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const JobsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
        <line x1="12" y1="2" x2="12" y2="6"></line>
        <line x1="12" y1="18" x2="12" y2="22"></line>
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
        <line x1="2" y1="12" x2="6" y2="12"></line>
        <line x1="18" y1="12" x2="22" y2="12"></line>
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
    </svg>
);

const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// ── Mock Data ─────────────────────────────────────────────────────────────────

// Updated status names to match latest Figma screenshot (In Queue, In-Progress)
const MOCK_JOBS: any[] = [
    {
        id: '1',
        type: 'Downloading subject data',
        fileName: 'Subjects_Pediatric.xlsx',
        studyName: 'Pediatric Asthma Study',
        date: '06/03/2026',
        time: '09:45 pm',
        status: 'In Queue',
    },
    {
        id: '2',
        type: 'Downloading subject data',
        fileName: 'Subjects_Pediatric.xlsx',
        studyName: 'Pediatric Asthma Study',
        date: '06/03/2026',
        time: '09:45 pm',
        status: 'In Queue',
    },
    {
        id: '3',
        type: 'Downloading subject data',
        fileName: 'Subjects_Pediatric.xlsx',
        studyName: 'CRX-902 Cardiovascular',
        date: '06/03/2026',
        time: '09:45 pm',
        status: 'In-Progress',
    },
    {
        id: '4',
        type: 'Downloading user data',
        fileName: 'Subjects_Pediatric.xlsx',
        studyName: 'Global Respiratory Pharmacutical',
        date: '06/03/2026',
        time: '09:45 pm',
        status: 'Failed',
    },
    {
        id: '5',
        type: 'Downloading user data',
        fileName: 'Subjects_Pediatric.xlsx',
        studyName: 'NeuroLync Phase II Safety',
        date: '06/03/2026',
        time: '09:45 pm',
        status: 'Completed',
        hasDownload: true,
    },
    {
        id: '6',
        type: 'Downloading user data',
        fileName: 'Subjects_Pediatric.xlsx',
        studyName: 'NeuroLync Phase II Safety',
        date: '06/03/2026',
        time: '09:45 pm',
        status: 'Completed',
        hasDownload: true,
    },
    {
        id: '7',
        type: 'Downloading user data',
        fileName: 'User_Records_Alpha.xlsx',
        studyName: 'CRX-902 Cardiovascular',
        date: '07/03/2026',
        time: '10:15 am',
        status: 'Completed',
        hasDownload: true,
    },
    {
        id: '8',
        type: 'Downloading subject data',
        fileName: 'Lab_Results_B.pdf',
        studyName: 'CRX-902 Cardiovascular',
        date: '07/03/2026',
        time: '11:30 am',
        status: 'Completed',
        hasDownload: true,
    },
    {
        id: '9',
        type: 'Downloading subject data',
        fileName: 'Study_Protocol_v2.docx',
        studyName: 'Pediatric Asthma Study',
        date: '08/03/2026',
        time: '02:20 pm',
        status: 'Completed',
        hasDownload: true,
    },
    {
        id: '10',
        type: 'Downloading user data',
        fileName: 'Audit_Log_Q1.xlsx',
        studyName: 'NeuroLync Phase II Safety',
        date: '08/03/2026',
        time: '04:50 pm',
        status: 'Failed',
    },
    {
        id: '11',
        type: 'Downloading subject data',
        fileName: 'Patient_Consent_Forms.zip',
        studyName: 'Global Respiratory Pharmacutical',
        date: '09/03/2026',
        time: '08:10 am',
        status: 'In-Progress',
    },
    {
        id: '12',
        type: 'Downloading user data',
        fileName: 'Staff_Access_Report.xlsx',
        studyName: 'Pediatric Asthma Study',
        date: '09/03/2026',
        time: '01:00 pm',
        status: 'In Queue',
    },
];

// ── Status Badge ──────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<string, { rowBg: string, rowBorder: string, iconGradStart: string, iconGradEnd: string, iconColorHex: string, badgeBg: string, badgeText: string }> = {
    'In Queue': { rowBg: 'bg-white', rowBorder: 'border-black/10', iconGradStart: 'rgba(116,116,116,0.05)', iconGradEnd: 'rgba(116,116,116,0.2)', iconColorHex: '#747474', badgeBg: 'bg-[#747474]/15', badgeText: 'text-[#747474]' },
    'In-Progress': { rowBg: 'bg-white', rowBorder: 'border-black/10', iconGradStart: 'rgba(236,137,83,0.05)', iconGradEnd: 'rgba(236,137,83,0.2)', iconColorHex: '#EC8953', badgeBg: 'bg-[#EC8953]/15', badgeText: 'text-[#EC8953]' },
    'Failed': { rowBg: 'bg-[#E65D53]/5', rowBorder: 'border-[#E65D53]/15', iconGradStart: 'rgba(230,93,83,0.05)', iconGradEnd: 'rgba(230,93,83,0.2)', iconColorHex: '#E65D53', badgeBg: 'bg-[#E65D53]/15', badgeText: 'text-[#E65D53]' },
    'Completed': { rowBg: 'bg-white', rowBorder: 'border-black/10', iconGradStart: 'rgba(19,178,104,0.05)', iconGradEnd: 'rgba(19,178,104,0.2)', iconColorHex: '#13B268', badgeBg: 'bg-[#13B268]/15', badgeText: 'text-[#13B268]' },
};

// ── Job Row ───────────────────────────────────────────────────────────────────

function JobRow({ job }: { job: any }) {
    const isFailed = job.status === 'Failed';
    const isInProgress = job.status === 'In-Progress';
    const isCompleted = job.status === 'Completed';

    const config = STATUS_CONFIG[job.status] || STATUS_CONFIG['In Queue'];

    return (
        <div className={`flex flex-col md:grid md:grid-cols-[2fr_2fr_1.5fr_1fr_auto] items-stretch md:items-center gap-4 md:gap-[40px] rounded-[16px] px-4 md:px-[10px] py-4 md:py-[10px] md:pr-5 border transition-all duration-200 shadow-sm ${config.rowBg} ${config.rowBorder}`}>
            {/* Top Row: Icon + Details + Status (Mobile Only Status) */}
            <div className="flex items-start justify-between md:contents">
                <div className="flex items-center gap-4 min-w-0 md:col-span-1">
                    <div
                        className="w-[46px] h-[46px] shrink-0 rounded-[12px] flex items-center justify-center overflow-hidden"
                        style={{ background: `linear-gradient(229deg, ${config.iconGradStart} 0%, ${config.iconGradEnd} 100%)` }}
                    >
                        <JobsIcon className="w-6 h-6" style={{ color: config.iconColorHex }} />
                    </div>
                    <div className="flex flex-col min-w-0 gap-0.5">
                        <div className="flex items-center gap-2 max-w-full">
                            <p className="text-[16px] font-semibold text-[#364153] leading-[22px] truncate">Downloading {job.type.includes('user') ? 'user' : 'subject'} data</p>
                            {/* Mobille status badge inline with title */}
                            <div className="md:hidden flex-shrink-0">
                                <div className={`inline-flex items-center px-2 h-[22px] rounded-[6px] ${config.badgeBg}`}>
                                    <span className={`text-[11px] font-medium leading-4 ${config.badgeText} whitespace-nowrap`}>
                                        {job.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className="text-[14px] text-[#747474] font-normal leading-[20px] truncate">File Name: {job.fileName}</p>
                    </div>
                </div>
            </div>

            <div className="h-[0.5px] bg-[#DEDEDE]/50 md:hidden" />

            {/* Study Row */}
            <div className="flex flex-col md:flex-row md:items-center md:col-span-1">
                <p className="text-[13px] font-semibold text-[#909090] md:hidden mb-1">Study:</p>
                <p className="text-[14px] font-bold text-[#597A99] leading-[19px] truncate cursor-pointer hover:underline">
                    {job.studyName}
                </p>
            </div>

            {/* Bottom Row: Submitted Date & Action (grouped on mobile) */}
            <div className="flex items-end justify-between md:contents">
                <div className="flex flex-col md:flex-row md:items-center md:col-span-1 gap-1 md:gap-[14px]">
                    <p className="text-[13px] font-semibold text-[#909090] md:hidden">Submitted:</p>
                    <div className="flex items-center gap-2">
                        <span className="text-[14px] text-[#909090] font-normal leading-[20px] whitespace-nowrap">{job.date}</span>
                        <span className="text-[14px] text-[#DEDEDE] font-normal leading-[20px]">|</span>
                        <span className="text-[14px] text-[#909090] font-normal leading-[20px] whitespace-nowrap">{job.time}</span>
                    </div>
                </div>

                {/* Status - Desktop only */}
                <div className="hidden md:flex items-center md:col-span-1">
                    <div className={`inline-flex items-center px-2 h-[26px] rounded-[8px] ${config.badgeBg} flex-shrink-0`}>
                        <span className={`text-[14px] font-medium leading-5 ${config.badgeText} whitespace-nowrap`}>
                            {job.status}
                        </span>
                    </div>
                </div>

                {/* Action button: Bottom right on mobile, end of row on desktop */}
                <div className="flex justify-end md:col-span-1">
                    <button
                        disabled={!isCompleted}
                        className={`w-[34px] h-[34px] md:w-[38px] md:h-[38px] rounded-full flex items-center justify-center transition-all ${isCompleted ? 'bg-white border border-[#B9B9B9] cursor-pointer hover:bg-gray-50' : 'bg-transparent border border-[#F0F0F0] cursor-default'}`}
                    >
                        <DownloadIcon className={`w-[12px] h-[12px] md:w-[14px] md:h-[14px] ${isCompleted ? 'text-[#364153]' : 'text-[#DEDEDE]'}`} />
                    </button>
                </div>
            </div>
        </div>
    );
}

// ── Dropdowns ─────────────────────────────────────────────────────────────────

function useClickOutside(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
    useEffect(() => {
        const listener = (event: MouseEvent | TouchEvent) => {
            if (!ref.current || ref.current.contains(event.target as Node)) {
                return;
            }
            handler();
        };
        document.addEventListener('mousedown', listener);
        document.addEventListener('touchstart', listener);
        return () => {
            document.removeEventListener('mousedown', listener);
            document.removeEventListener('touchstart', listener);
        };
    }, [ref, handler]);
}

function FilterDropdown({
    label,
    options,
    value,
    onChange,
    width = "md:w-[266px]",
    hasSearch = false
}: {
    label: string,
    options: string[],
    value: string,
    onChange: (val: string) => void,
    width?: string,
    hasSearch?: boolean
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const ref = useRef<HTMLDivElement>(null);

    useClickOutside(ref, () => setIsOpen(false));

    const displayValue = value || label;
    const filteredOptions = hasSearch
        ? options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()))
        : options;

    return (
        <div className={`relative w-full ${width}`} ref={ref}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full h-[48px] rounded-[12px] border-[0.3px] border-[#DEDEDE] pl-5 pr-10 bg-white text-left focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all flex items-center justify-between"
            >
                <span className="text-[14px] font-medium text-[#747474] truncate">{displayValue}</span>
                <svg width="10" height="6" viewBox="0 0 12 8" fill="none" className={`text-[#B9B9B9] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white rounded-[16px] shadow-[0px_10px_30px_rgba(0,0,0,0.1)] border border-[#F0F0F0] py-2 z-50 overflow-hidden">
                    {hasSearch && (
                        <div className="px-3 pb-2 pt-1 max-lg:p-[10px] border-b border-[#F0F0F0]/50 mb-2">
                            <div className="relative">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-[14px] h-[14px] text-[#99A1AF]" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full h-[36px] bg-[#F2F4F7] rounded-[8px] pl-9 pr-3 text-[13px] text-[#364153] placeholder-[#909090] focus:outline-none"
                                />
                            </div>
                        </div>
                    )}

                    <div className="max-h-[220px] overflow-y-auto overflow-x-hidden p-1.5">
                        {filteredOptions.map((opt) => (
                            <div
                                key={opt}
                                onClick={() => {
                                    onChange(opt);
                                    setIsOpen(false);
                                    setSearch('');
                                }}
                                className={`w-full px-3 py-[7px] flex items-center gap-3 cursor-pointer rounded-[8px] transition-colors ${value === opt ? 'bg-[#F2F4F8]' : 'hover:bg-[#F8FAFC]'}`}
                            >
                                {!hasSearch && (
                                    <div className={`w-[18px] h-[18px] rounded-[6px] border flex items-center justify-center shrink-0 transition-colors ${value === opt ? 'bg-[#8AA4C8] border-[#8AA4C8]' : 'border-[#DEDEDE] bg-white'}`}>
                                        {value === opt && (
                                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                                <path d="M1 4L3.66667 6.66667L9 1.33333" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                    </div>
                                )}
                                <span className={`text-[14px] leading-5 truncate ${value === opt ? 'font-medium text-[#111827]' : 'font-medium text-[#364153]'}`}>
                                    {opt}
                                </span>
                            </div>
                        ))}
                        {filteredOptions.length === 0 && (
                            <div className="px-4 py-3 text-[13px] text-[#909090] text-center">No options found</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// ── Page ──────────────────────────────────────────────────────────────────────

function MyJobsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const source = searchParams.get('source');
    const isFromStudyDetails = source === 'study-details';

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStudy, setSelectedStudy] = useState(isFromStudyDetails ? 'CRX-902 Cardiovascular' : 'All Studies');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [visibleCount, setVisibleCount] = useState(5);

    const STUDY_OPTIONS = ['All Studies', 'CRX-902 Cardiovascular', 'NeuroLync Phase II Safety', 'Pediatric Asthma Study', 'Global Respiratory Pharmaceutical'];
    const STATUS_OPTIONS = ['All', 'In Queue', 'In-Progress', 'Completed', 'Failed'];

    const filteredJobs = MOCK_JOBS.filter(job => {
        const matchesSearch = job.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.type.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStudy = selectedStudy === 'All Studies' || job.studyName === selectedStudy;
        const matchesStatus = selectedStatus === 'All' || job.status === selectedStatus;
        return matchesSearch && matchesStudy && matchesStatus;
    });

    const hasMore = visibleCount < filteredJobs.length;

    const handleShowMore = () => {
        setVisibleCount(filteredJobs.length);
    };

    const handleShowLess = () => {
        setVisibleCount(5);
    };

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Top Navigation Bar */}
            <div className="h-[70px] bg-white/95 backdrop-blur-[10px] shadow-[0px_8px_20px_rgba(153,161,174,0.1)] border-b border-white flex items-center px-10 sticky top-0 z-[100]">
                <button
                    onClick={() => router.push(isFromStudyDetails ? '/dashboard/study-details' : '/dashboard')}
                    className="h-[48px] px-3 py-3 rounded-xl border border-[#DEDEDE] bg-white flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm group"
                >
                    <div className="w-6 h-6 flex items-center justify-center">
                        <ChevronLeftIcon className="w-5 h-5 text-[#B9B9B9] group-hover:text-[#364153] transition-colors" />
                    </div>
                    <span className="text-[16px] text-[#364153] font-medium leading-6">
                        {isFromStudyDetails ? 'Back to Study Details' : 'Back to Dashboard'}
                    </span>
                </button>
            </div>

            <main className="max-w-[1366px] mx-auto px-10 max-md:px-6 pt-[90px] pb-10">
                {/* Main Card */}
                <div className="bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#F9FAFB] rounded-[24px] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] outline outline-4 outline-white -outline-offset-4 overflow-hidden flex flex-col pt-7">

                    {/* Title Section */}
                    <div className="px-7 h-16 flex flex-col justify-start items-start gap-1">
                        <h1 className="text-[24px] font-bold text-[#364153] leading-[34px]">My Jobs</h1>
                        <div className="flex items-center gap-2">
                            <span className="text-[16px] text-[#747474] font-normal leading-[26px]">Total Jobs</span>
                            <div className="h-[26px] px-2 rounded-lg border border-[#B1BFE8] flex items-center justify-center">
                                <span className="text-[#597A99] text-[14px] font-medium leading-5">{MOCK_JOBS.length}</span>
                            </div>
                            <span className="text-[16px] text-[#747474] font-normal leading-[26px]">across all your studies</span>
                        </div>
                    </div>

                    {/* Controls Bar */}
                    <div className="flex max-md:flex-col items-center gap-4 px-7 py-5">
                        {/* Search Input */}
                        <div className="relative flex-1 group h-[36px] w-full max-lg:p-[10px] max-lg:h-auto">
                            <div className="absolute left-3 max-lg:left-5 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center">
                                <SearchIcon className="w-4 h-4 text-[#99A1AF]" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search job by name or file"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-full max-lg:h-9 bg-[#F0F0F0] rounded-full px-3 pl-9 text-[14px] text-[#6A7282] font-medium placeholder-[#6A7282] focus:outline-none transition-all"
                            />
                        </div>

                        <div className="flex max-sm:flex-col items-center gap-4 w-full md:w-auto">
                            {!isFromStudyDetails && (
                                <FilterDropdown
                                    label="All Study"
                                    options={STUDY_OPTIONS}
                                    value={selectedStudy === 'All Studies' ? '' : selectedStudy}
                                    onChange={setSelectedStudy}
                                    width="md:w-[266px]"
                                />
                            )}

                            <FilterDropdown
                                label="All Status"
                                options={STATUS_OPTIONS}
                                value={selectedStatus === 'All' ? '' : selectedStatus}
                                onChange={setSelectedStatus}
                                width="md:w-[190px]"
                            />
                        </div>
                    </div>

                    {/* Jobs List Section wrapper */}
                    <div className="bg-gradient-to-br from-[#ECF3F9] via-[#FAFAF9] to-[#F9FAFB] rounded-b-[24px] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] outline outline-4 outline-white -outline-offset-4 flex flex-col px-7 py-5">
                        {/* Table Header Row */}
                        <div className="hidden md:grid md:grid-cols-[2fr_2fr_1.5fr_1fr_auto] items-center gap-[40px] px-3 py-3 w-full mb-2">
                            <div className="text-[13px] font-semibold text-[#909090] leading-[19px]">Job Details</div>
                            <div className="text-[13px] font-semibold text-[#909090] leading-[19px]">Study Name</div>
                            <div className="text-[13px] font-semibold text-[#909090] leading-[19px]">Submitted Date</div>
                            <div className="text-[13px] font-semibold text-[#909090] leading-[19px]">Status</div>
                            <div className="w-[38px]"></div>
                        </div>

                        <div className="flex flex-col space-y-2">
                            {(() => {
                                if (filteredJobs.length === 0) {
                                    return (
                                        <div className="h-[100px] flex items-center justify-center bg-white/50 rounded-2xl border border-dashed border-[#DEDEDE]">
                                            <span className="text-[#909090] text-[14px] font-medium italic">No data found</span>
                                        </div>
                                    );
                                }

                                return filteredJobs.slice(0, visibleCount).map((job) => (
                                    <JobRow key={job.id} job={job} />
                                ));
                            })()}
                        </div>
                    </div>
                </div>

                {/* Show More/Less Jobs */}
                <div className="mt-[20px] flex justify-center gap-4 pb-[90px]">
                    {hasMore && (
                        <button
                            onClick={handleShowMore}
                            className="h-[48px] px-5 py-3 bg-white rounded-[16px] border border-[#DEDEDE] flex flex-col justify-center items-center gap-10 transition-all shadow-sm hover:bg-gray-50 outline outline-1 outline-[#DEDEDE] -outline-offset-1"
                        >
                            <span className="text-center text-[#364153] text-[14px] font-bold font-sans leading-[19px]">Show More Jobs</span>
                        </button>
                    )}
                    {visibleCount > 5 && (
                        <button
                            onClick={handleShowLess}
                            className="h-[48px] px-5 py-3 bg-white rounded-[16px] border border-[#DEDEDE] flex flex-col justify-center items-center gap-10 transition-all shadow-sm hover:bg-gray-50 outline outline-1 outline-[#DEDEDE] -outline-offset-1"
                        >
                            <span className="text-center text-[#364153] text-[14px] font-bold font-sans leading-[19px]">Show Less</span>
                        </button>
                    )}
                </div>
                {visibleCount === 5 && filteredJobs.length <= 5 && filteredJobs.length > 0 && <div className="pb-[90px]" />}
            </main>
        </div>
    );
}

export default function MyJobsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <MyJobsContent />
        </Suspense>
    );
}

