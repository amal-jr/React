'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { StudyFolderIcon, CalendarIcon, ClockIcon, ActivityIcon, ArrowRightIcon } from './icons/Icons';
import { useInvitedStudies, InvitedStudy, fetchStudyById } from '@/features/dashboard';

// Invited Study Card Component

interface InvitedStudyCardProps {
    id: string;
    title: string;
    createDate: string;
    role: string;
    lastAccessed: string;
    subjects: number;
    studyId?: string;
    showRecent?: boolean;
}

function InvitedStudyCard({ id, title, createDate, role, lastAccessed, subjects, studyId, showRecent = false }: InvitedStudyCardProps) {
    const router = useRouter();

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

                        {/* Active Badge */}
                        <div
                            className="h-[34px] px-4 rounded-[24px] flex gap-2 items-center bg-success/10 border border-success/20"
                        >
                            <div className="w-2 h-2 rounded-full bg-success opacity-65"></div>
                            <p className="text-success text-[14px] font-bold leading-[19px]">
                                Active
                            </p>
                        </div>
                    </div>

                    {/* Stats Pills Row - Only Subjects (Full Width Style, Green Gradient) */}
                    <div className="flex items-center gap-2 h-[44px]">
                        <div
                            className="w-full px-5 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-r from-success/10 to-transparent"
                        >
                            <p className="text-text-primary text-[14px] font-normal leading-5">Subjects:</p>
                            <p className="text-text-primary text-[14px] font-bold leading-[19px]">{subjects}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col gap-3">
                {/* Last Accessed & Recent Badge */}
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

                {/* Requested Role Row - Above Launch Button */}
                <div className="flex items-center gap-1">
                    <div className="w-4 h-4 flex items-center justify-center text-brand-primary">
                        <div className="w-2.5 h-2.5 rounded-full border border-current"></div>
                    </div>
                    <p className="text-text-primary text-[14px] font-normal leading-5">Requested Role:</p>
                    <div className="h-[26px] px-2 bg-bg-card border border-warning/50 rounded-lg flex items-center">
                        <p className="text-warning text-[14px] font-medium leading-5">
                            {role}
                        </p>
                    </div>
                </div>

                {/* Launch Button */}
                <button
                    onClick={() => {
                        router.push(`/dashboard/study-details?id=${id}`);
                    }}
                    className="group w-full h-10 rounded-xl flex items-center justify-center gap-2.5 cursor-pointer bg-bg-card border border-border-primary hover:border-brand-primary/40 hover:bg-brand-light/15 transition-all duration-200 shadow-pill"
                >
                    <p className="text-text-primary group-hover:text-brand-primary text-[14px] font-bold leading-[19px] transition-colors duration-200">Launch</p>
                    <ArrowRightIcon className="w-4 h-4 text-text-primary group-hover:text-brand-primary transition-colors duration-200" />
                </button>
            </div>
        </div>
    );
}

// Invited Studies Section Component
export default function InvitedStudiesSection() {
    const { data: studies, isLoading } = useInvitedStudies();

    const [showAll, setShowAll] = React.useState(false);

    const displayedStudies = showAll ? studies : studies?.slice(0, 3);

    return (
        <div className="w-[calc(100%+80px)] -ml-[40px] max-md:w-[calc(100%+48px)] max-md:-ml-6 flex flex-col gap-6 mb-10">
            {/* Section Header */}
            <div className="flex items-center justify-between px-[60px] max-md:px-6 max-md:flex-col max-md:items-start max-md:gap-4">
                <div className="h-[26px] flex items-center gap-2 py-3">
                    <div className="w-1.5 h-1.5 bg-text-muted"></div>
                    <p className="text-text-muted text-[14px] font-semibold leading-[25px] uppercase text-center">
                        Invited Studies
                    </p>
                    <div
                        className="h-[26px] px-2 bg-transparent rounded-lg flex items-center border border-brand-primary/30"
                    >
                        <p className="text-brand-primary text-[14px] font-medium leading-[20px]">
                            {isLoading ? '...' : studies?.length || 0}
                        </p>
                    </div>
                </div>
            </div>

            {/* Study Cards - Grid/Flex Layout */}
            <div className="pl-[60px] max-md:px-6 flex flex-col gap-8 pr-[40px] overflow-hidden">
                <div className="flex md:grid lg:grid-cols-3 max-md:flex-col overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 gap-[18px] max-md:gap-6 no-scrollbar">
                    {isLoading ? (
                        <>
                            <div className="w-full md:min-w-[320px] h-[200px] bg-gray-100 animate-pulse rounded-[24px]" />
                            <div className="w-full md:min-w-[320px] h-[200px] bg-gray-100 animate-pulse rounded-[24px]" />
                            <div className="w-full md:min-w-[320px] h-[200px] bg-gray-100 animate-pulse rounded-[24px]" />
                        </>
                    ) : (
                        displayedStudies?.map((study: InvitedStudy) => (
                            <InvitedStudyCard key={study.id} {...study} />
                        ))
                    )}
                </div>

                {/* View More Button */}
                <div className="flex justify-center">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="h-12 px-5 py-3 bg-bg-card border border-border-primary rounded-2xl flex items-center justify-center hover:bg-bg-muted transition-colors shadow-pill"
                    >
                        <p className="text-text-primary text-[14px] font-bold leading-[19px] text-center whitespace-nowrap">
                            {showAll ? 'View Less' : 'View More Invited Studies'}
                        </p>
                    </button>
                </div>
            </div>
        </div>
    );
}
