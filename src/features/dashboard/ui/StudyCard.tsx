'use client';

import { StudyFolderIcon, ClockIcon, ArrowRightIcon } from './icons/Icons';
import { useRouter } from 'next/navigation';

interface StudyCardProps {
    id: string;
    studyName: string;
    createDate: string;
    status: 'Active' | 'Inactive';
    subjects: number;
    queries: number;
    lastAccessed: string;
    isRecent?: boolean;
}

export default function StudyCard({ id, studyName, createDate, status, subjects, queries, lastAccessed, isRecent }: StudyCardProps) {
    const router = useRouter();
    return (
        <div
            className="w-[520px] p-6 bg-bg-card rounded-[24px] flex flex-col gap-3 flex-shrink-0 transition-all duration-300 shadow-card outline outline-1 outline-border-primary -outline-offset-1 hover:bg-brand-light/10 hover:outline-brand-primary hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.10)]"
        >
            <div className="flex items-start gap-4 h-[102px]">
                {/* Icon */}
                <div
                    className="w-[46px] h-[46px] rounded-xl flex items-center justify-center pr-[0.02px] flex-shrink-0 bg-gradient-to-br from-brand-light/5 to-brand-light/30 border border-brand-primary/20"
                >
                    <StudyFolderIcon className="w-6 h-6 text-brand-primary" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-3">
                    <div className="flex items-start justify-between">
                        <div className="flex flex-col gap-1">
                            <div className="text-text-primary text-base font-bold leading-[22px]">
                                {studyName}
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="w-4 h-4 flex items-center justify-center text-text-muted">
                                    <div className="w-2.5 h-2.5 rounded-full border border-current"></div>
                                </div>
                                <div className="text-text-secondary text-[14px] font-normal leading-5">
                                    Create Date:
                                </div>
                                <div className="text-text-secondary text-[14px] font-normal leading-5">
                                    {createDate}
                                </div>
                            </div>
                        </div>

                        {/* Status Badge */}
                        <div
                            className="h-[34px] px-4 rounded-[24px] flex items-center gap-2 bg-success/10 border border-success/20"
                        >
                            <div className="w-2 h-2 rounded-full bg-success opacity-65"></div>
                            <div className="text-success text-[14px] font-bold leading-[19px]">
                                {status}
                            </div>
                        </div>
                    </div>

                    {/* Stats Pills */}
                    <div className="flex items-center gap-2 h-[44px]">
                        <div
                            className="flex-1 px-5 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-br from-success/10 to-transparent"
                        >
                            <div className="text-text-primary text-[14px] font-normal leading-5">Subjects:</div>
                            <div className="text-text-primary text-[14px] font-bold leading-[19px]">{subjects}</div>
                        </div>
                        <div
                            className="flex-1 px-5 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-br from-success/10 to-transparent"
                        >
                            <div className="text-text-primary text-[14px] font-normal leading-5">Queries:</div>
                            <div className="text-text-primary text-[14px] font-bold leading-[19px]">{queries}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between h-5">
                <div className="flex items-center gap-1">
                    <ClockIcon className="w-4 h-4 text-brand-primary" />
                    <div className="text-text-primary text-[14px] font-normal leading-5">Last Accessed:</div>
                    <div className="text-text-primary text-[14px] font-normal leading-5">{lastAccessed}</div>
                </div>
                {isRecent && (
                    <div className="h-[26px] px-2 bg-brand-light/20 rounded-lg flex items-center gap-2">
                        <div className="text-brand-primary text-[14px] font-medium leading-5">Recent</div>
                    </div>
                )}
            </div>

            {/* Launch Button */}
            <button
                onClick={() => router.push(`/dashboard/study-details?id=${id}`)}
                className="group w-full h-10 rounded-xl flex items-center justify-center gap-2.5 cursor-pointer bg-bg-card border border-border-primary hover:border-brand-primary/40 hover:bg-brand-light/15 transition-all duration-200 shadow-pill"
            >
                <div className="text-text-primary group-hover:text-brand-primary text-[14px] font-bold leading-[19px] transition-colors duration-200">Launch</div>
                <ArrowRightIcon className="w-4 h-4 text-text-primary group-hover:text-brand-primary transition-colors duration-200" />
            </button>
        </div>
    );
}
