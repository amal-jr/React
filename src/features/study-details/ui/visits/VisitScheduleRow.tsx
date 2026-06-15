'use client';

import { Calendar, ChevronDown, ChevronRight, Layers, Shield, Info, Check } from 'lucide-react';
import { cn } from '@/core/utils';

interface VisitScheduleRowProps {
    visit: any;
    index: number;
    expandedVisitId: string | null;
    onToggleExpand: (id: string | null) => void;
    onSelectForm: (form: any) => void;
    onNavigate?: () => void;
}

export default function VisitScheduleRow({ visit, index, expandedVisitId, onToggleExpand, onSelectForm, onNavigate }: VisitScheduleRowProps) {
    const isExpanded = expandedVisitId === visit.id;
    const progress = (visit.completedForms / visit.totalForms) * 100;

    const mockForms = [
        { name: 'Basic Checkup', status: 'Completed', sdvStatus: 'completed', queries: 0 },
        { name: 'Basic Checkup', status: 'Completed', sdvStatus: 'completed', queries: 0 },
        { name: 'Blood Test Details', status: 'In-Progress', sdvStatus: 'pending', queries: 1 },
    ];

    return (
        <div className="flex flex-col">
            <div
                onClick={() => onToggleExpand(isExpanded ? null : visit.id)}
                className={cn(
                    "grid grid-cols-[1fr_1fr_100px_100px_30px] items-center px-5 py-4 cursor-pointer transition-all group",
                    index % 2 === 0 ? "bg-gray-50 dark:bg-[#141B2C]" : "bg-white dark:bg-[#0A0E1B]"
                )}
            >
                <div className="flex items-center gap-2">
                    <div className="w-[32px] h-[32px] flex items-center justify-center">
                        <Calendar className="w-[18px] h-[18px] text-[#348DE1]" />
                    </div>
                    <span className="text-[14px] font-bold text-gray-900 dark:text-[#DEDEDE] font-inter">{visit.name}</span>
                </div>

                <div className="flex items-center gap-3">
                    {visit.status === 'Completed' ? (
                        <div className="h-[30px] px-3 bg-[rgba(19,178,104,0.08)] border border-[rgba(19,178,104,0.08)] rounded-[12px] flex items-center justify-center">
                            <span className="text-[13px] font-medium text-[#13B268]">Completed</span>
                        </div>
                    ) : visit.status === 'In-Progress' ? (
                        <div className="h-[30px] px-3 bg-[rgba(248,112,38,0.08)] border border-[rgba(248,112,38,0.08)] rounded-[12px] flex items-center justify-center">
                            <span className="text-[13px] font-medium text-[#F87026]">In-Progress</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 flex-1 max-w-[160px]">
                            <div className="h-[4px] bg-[#747474] rounded-[8px] flex-1 overflow-hidden">
                                <div className="h-full bg-[#13B268]" style={{ width: `${progress}%` }} />
                            </div>
                            <div className="flex items-center gap-0.5 text-[14px] font-inter">
                                <span className="font-semibold text-[#13B268]">{visit.completedForms}</span>
                                <span className="text-[#B9B9B9]">/</span>
                                <span className="text-gray-900 dark:text-[#DEDEDE]">{visit.totalForms}</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-center">
                    <div className="h-[30px] px-2.5 bg-[rgba(52,141,225,0.08)] rounded-[12px] flex items-center gap-1.5">
                        <Shield className="w-[14px] h-[14px] text-[#909090]" />
                        <span className="text-[14px] font-semibold text-[#909090]">1/2</span>
                    </div>
                </div>

                <div className="flex items-center justify-center">
                    <div className="h-[30px] px-2.5 bg-[rgba(52,141,225,0.08)] rounded-[12px] flex items-center gap-1.5">
                        <Info className="w-[14px] h-[14px] text-[#909090]" />
                        <span className="text-[14px] font-semibold text-[#909090]">0</span>
                    </div>
                </div>

                <div className="flex items-center justify-center">
                    <ChevronDown className={cn("w-5 h-5 text-[#747474] transition-all", isExpanded && "rotate-180 text-white")} />
                </div>
            </div>

            {isExpanded && (
                <div className="mx-5 mb-5 mt-2 bg-[#050713]/40 border border-[#364153]/50 rounded-[20px] overflow-hidden flex flex-col">
                    {/* Sub-headers */}
                    <div className="grid grid-cols-[1fr_1fr_100px_100px_30px] px-8 py-4 border-b border-[#364153]/20">
                        <span className="text-[13px] font-bold text-[#747474] font-inter">Forms</span>
                        <span className="text-[13px] font-bold text-[#747474] font-inter">Status</span>
                        <span className="text-[13px] font-bold text-[#747474] font-inter text-center">SDV Status</span>
                        <span className="text-[13px] font-bold text-[#747474] font-inter text-center">Queries</span>
                        <div />
                    </div>

                    <div className="flex flex-col">
                        {mockForms.map((form, fIdx) => (
                            <div
                                key={fIdx}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectForm(form.name);
                                    if (onNavigate) onNavigate();
                                }}
                                className={cn(
                                    "grid grid-cols-[1fr_1fr_100px_100px_30px] px-8 py-4 items-center transition-all cursor-pointer group hover:bg-white/5",
                                    fIdx !== mockForms.length - 1 && "border-b border-[#364153]/20"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <Layers className="w-4 h-4 text-[#348DE1]" />
                                    <span className="text-[14px] font-bold text-[#348DE1] font-inter">{form.name}</span>
                                </div>

                                <div>
                                    {form.status === 'Completed' ? (
                                        <div className="h-[30px] w-fit px-4 bg-[rgba(19,178,104,0.08)] border border-[rgba(19,178,104,0.08)] rounded-[12px] flex items-center justify-center">
                                            <span className="text-[13px] font-medium text-[#13B268]">Completed</span>
                                        </div>
                                    ) : (
                                        <div className="h-[30px] w-fit px-4 bg-[rgba(248,112,38,0.08)] border border-[rgba(248,112,38,0.08)] rounded-[12px] flex items-center justify-center">
                                            <span className="text-[13px] font-medium text-[#F87026]">In-Progress</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-center">
                                    {form.sdvStatus === 'completed' ? (
                                        <div className="w-5 h-5 rounded-full bg-[#13B268]/10 flex items-center justify-center border border-[#13B268]/20">
                                            <Check className="w-3 h-3 text-[#13B268]" />
                                        </div>
                                    ) : (
                                        <span className="text-[#747474] text-[14px]">...</span>
                                    )}
                                </div>

                                <div className="flex justify-center">
                                    {form.queries === 0 ? (
                                        <div className="w-5 h-5 rounded-full bg-[#13B268]/10 flex items-center justify-center border border-[#13B268]/20">
                                            <Check className="w-3 h-3 text-[#13B268]" />
                                        </div>
                                    ) : (
                                        <span className="text-[#747474] text-[14px]">...</span>
                                    )}
                                </div>

                                <div className="flex justify-center">
                                    <ChevronRight className="w-5 h-5 text-[#747474] group-hover:text-white transition-all" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
