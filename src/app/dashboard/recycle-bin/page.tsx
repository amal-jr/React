'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import {
    ChevronLeftIcon,
    StudyFolderIcon,
} from '@/features/dashboard/ui/icons/Icons';

// --- Components ---

const ComplianceAlert = () => (
    <div className="w-full h-auto p-5 bg-[#EC8953]/[0.08] rounded-[16px] outline outline-1 outline-[#EC8953] flex items-center gap-5">
        <div className="w-[34px] h-[34px] bg-[#EC8953]/[0.15] rounded-lg outline outline-1 outline-[#EC8953] flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6" stroke="#EC8953" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
        <div className="flex flex-col gap-1">
            <h3 className="text-[#EC8953] text-[16px] font-bold leading-[22px]">Compliance Policy</h3>
            <p className="text-[#364153] text-[14px] font-normal leading-[20px]">
                Infrastructure items are retained for exactly 30 days post-deletion before permanent erasure. Restored items inherit their original encryption keys and site assignments.
            </p>
        </div>
    </div>
);

const SuccessToast = ({ message, onClose }: { message: string, onClose: () => void }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed top-10 right-10 max-md:right-6 max-sm:right-4 max-sm:left-4 z-[100] animate-in fade-in slide-in-from-right-5 duration-300">
            <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-[0px_8px_20px_rgba(153,161,174,0.15)] border border-[#E3F0EA] min-w-[320px] max-sm:min-w-0">
                <div className="w-8 h-8 rounded-full bg-[#E3F0EA] flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 7L5 11L15 1" stroke="#597A99" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <span className="text-[#597A99] text-[16px] font-medium flex-1">{message}</span>
                <button onClick={onClose} className="text-[#364153]/40 hover:text-[#364153] transition-colors">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

const ConfirmRestoreModal = ({ itemName, onConfirm, onCancel }: { itemName: string, onConfirm: () => void, onCancel: () => void }) => (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[#101727]/10 backdrop-blur-[12.5px]" onClick={onCancel} />
        <div className="relative w-full max-w-[450px] bg-white/[0.95] rounded-[24px] shadow-[0px_25px_50px_rgba(54, 65, 83, 0.35)] outline outline-1 outline-[#E3F0EA] outline-offset-[-1px] backdrop-blur-[10px] flex flex-col gap-8 pb-[30px] animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="w-full p-7 bg-gradient-to-br from-[#D4E1ED]/10 via-[#D4E1ED]/20 to-[#D4E1ED] flex flex-col gap-5 outline outline-1 outline-[#E3F0EA] outline-offset-[-1px] rounded-t-[24px]">
                <div className="w-full flex justify-between items-center">
                    <h2 className="text-[#364153] text-[20px] font-bold leading-[26px]">Confirm Restoration</h2>
                </div>
                <div className="text-[#242A35] text-[16px] font-normal leading-[26px]">
                    Are you sure you want to restore "
                    <span className="font-semibold leading-relaxed">{itemName}</span>
                    "?
                </div>
            </div>
            <div className="px-5 flex max-sm:flex-col items-center gap-3">
                <button
                    onClick={onCancel}
                    className="flex-1 h-12 w-full px-5 py-3 rounded-2xl bg-white outline outline-1 outline-[#B1BFE8] outline-offset-[-1px] text-[#364153] text-[14px] font-bold hover:bg-[#F8FAFC] transition-colors flex items-center justify-center whitespace-nowrap"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="flex-[2] max-sm:flex-1 h-12 w-full px-[19px] py-3 rounded-2xl bg-gradient-to-br from-[#B1BFE8] to-[#597A99] text-white text-[14px] font-bold hover:opacity-90 transition-opacity flex items-center justify-center whitespace-nowrap"
                >
                    Confirm Restoration
                </button>
            </div>
        </div>
    </div>
);

interface SubItem {
    title: string;
    daysRemaining: number;
}

interface RecycleItemProps {
    title: string;
    type: 'Study' | 'Form';
    detail: string;
    daysRemaining?: number;
    subItems?: SubItem[];
    onRestore: (name: string) => void;
}

const RecycleBinItem = ({ title, type, detail, daysRemaining, subItems, onRestore }: RecycleItemProps) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const hasSubItems = subItems && subItems.length > 0;

    return (
        <div className="flex flex-col gap-4">
            <div
                onClick={() => hasSubItems && setIsExpanded(!isExpanded)}
                className={`w-full p-3 px-5 bg-[rgba(217,217,217,0.15)] rounded-2xl outline outline-1 outline-[rgba(217,217,217,0.30)] flex items-center justify-between group transition-all duration-300 ${hasSubItems ? 'cursor-pointer hover:bg-[rgba(217,217,217,0.20)]' : ''}`}
            >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-[rgba(230,230,230,0.05)] to-[rgba(229,229,229,0.80)] flex items-center justify-center flex-shrink-0">
                        {type === 'Study' ? (
                            <StudyFolderIcon className="w-6 h-6 text-[#B9B9B9]" />
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="#B9B9B9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M14 2V8H20" stroke="#B9B9B9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        )}
                    </div>
                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                        <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="text-[#364153] text-[16px] font-bold leading-[22px] truncate max-w-full">{title}</span>
                            <span className="text-[#747474] text-[14px] font-normal leading-[20px]">({type})</span>
                        </div>
                        <span className="text-[#747474] text-[14px] font-normal leading-[20px] truncate max-w-full">Deleted Items: {detail}</span>
                    </div>

                    {daysRemaining && !isExpanded && (
                        <div className="flex items-center gap-1.5 ml-auto sm:mr-10 h-[26px] max-lg:hidden flex-shrink-0">
                            <div className="w-[18px] h-[18px] flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="9" cy="9" r="7.2" fill="#E65D53" />
                                    <path d="M9 5V9L11.5 11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="text-[#E65D53] text-[14px] font-medium">{daysRemaining} days</span>
                            <span className="text-[#747474] text-[14px] font-medium">remaining</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-5 flex-shrink-0">
                    {daysRemaining && !isExpanded && (
                        <div className="lg:hidden flex items-center gap-1.5 flex-shrink-0 h-[26px]">
                            <div className="w-[18px] h-[18px] flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="9" cy="9" r="7.2" fill="#E65D53" />
                                    <path d="M9 5V9L11.5 11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <span className="text-[#E65D53] text-[14px] font-medium max-sm:hidden">{daysRemaining} days remaining</span>
                            <span className="text-[#E65D53] text-[14px] font-medium sm:hidden">{daysRemaining}d</span>
                        </div>
                    )}
                    <button
                        onClick={(e) => { e.stopPropagation(); onRestore(title); }}
                        className="h-12 px-5 max-sm:px-3 bg-[#F0F0F0] rounded-[16px] outline outline-1 outline-[#DEDEDE] text-[#364153] text-[14px] font-bold hover:bg-[#E5E5E5] transition-colors whitespace-nowrap"
                    >
                        <span className="max-sm:hidden">{type === 'Study' && detail === 'Root Study' ? 'Restore Root Study' : 'Restore All Items'}</span>
                        <span className="sm:hidden">Restore</span>
                    </button>
                    {hasSubItems && (
                        <div className="w-[18px] h-[18px] flex items-center justify-center transition-transform duration-300" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    )}
                </div>
            </div>

            {isExpanded && hasSubItems && (
                <div className="pl-14 max-md:pl-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-[1px] bg-[#B9B9B9]" />
                        <span className="text-[#747474] text-[14px] font-bold tracking-wider">DELETED ITEMS</span>
                    </div>

                    <div className="flex flex-col gap-3">
                        {subItems.map((sub, idx) => (
                            <div key={idx} className="w-full p-4 px-6 max-sm:px-4 bg-white rounded-2xl outline outline-1 outline-[#DEDEDE]/50 shadow-sm flex items-center justify-between gap-4">
                                <div className="flex flex-col min-w-0">
                                    <span className="text-[#364153] text-[16px] font-bold leading-none truncate">{sub.title}</span>
                                    <span className="text-[#747474] text-[14px] mt-1.5">Form</span>
                                </div>
                                <div className="flex items-center gap-10 max-lg:gap-5 max-sm:gap-3 flex-shrink-0">
                                    <div className="flex items-center gap-1.5 h-[26px] flex-shrink-0">
                                        <div className="w-[18px] h-[18px] flex items-center justify-center">
                                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <circle cx="9" cy="9" r="7.2" fill="#E65D53" />
                                                <path d="M9 5V9L11.5 11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <span className="text-[#E65D53] text-[14px] font-medium max-sm:hidden">{sub.daysRemaining} days remaining</span>
                                        <span className="text-[#E65D53] text-[14px] font-medium sm:hidden">{sub.daysRemaining}d</span>
                                    </div>
                                    <button
                                        onClick={() => onRestore(sub.title)}
                                        className="text-[#143656] text-[14px] font-bold hover:underline flex-shrink-0"
                                    >
                                        Restore
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default function RecycleBinPage() {
    const router = useRouter();
    const [restoreModal, setRestoreModal] = useState<{ show: boolean, name: string }>({ show: false, name: '' });
    const [toast, setToast] = useState<{ show: boolean, message: string }>({ show: false, message: '' });

    const handleRestoreClick = (name: string) => {
        setRestoreModal({ show: true, name });
    };

    const handleConfirmRestore = () => {
        setRestoreModal({ show: false, name: '' });
        setToast({ show: true, message: 'Study Restored successfully' });
    };

    const binItems: RecycleItemProps[] = [
        {
            title: 'Pediatric Asthma',
            type: 'Study',
            detail: '3 Forms',
            subItems: [
                { title: 'Adverse Event Form V1', daysRemaining: 28 },
                { title: 'Adverse Event Form V2', daysRemaining: 28 },
                { title: 'Adverse Event Form V3', daysRemaining: 28 },
            ],
            onRestore: handleRestoreClick
        },
        { title: 'Diabetic Retinopathy', type: 'Study', detail: 'Root Study', daysRemaining: 28, onRestore: handleRestoreClick },
        {
            title: 'Pediatric Asthma',
            type: 'Study',
            detail: '3 Forms',
            subItems: [
                { title: 'Patient History V1', daysRemaining: 15 },
                { title: 'Lab Results V4', daysRemaining: 15 },
            ],
            onRestore: handleRestoreClick
        },
        { title: 'Diabetic Retinopathy', type: 'Study', detail: 'Root Study', daysRemaining: 28, onRestore: handleRestoreClick },
    ];

    return (
        <div className="min-h-screen bg-white font-inter">
            {toast.show && (
                <SuccessToast
                    message={toast.message}
                    onClose={() => setToast({ show: false, message: '' })}
                />
            )}

            {restoreModal.show && (
                <ConfirmRestoreModal
                    itemName={restoreModal.name}
                    onConfirm={handleConfirmRestore}
                    onCancel={() => setRestoreModal({ show: false, name: '' })}
                />
            )}
            <header className="h-[70px] w-full bg-white/95 shadow-[0px_8px_20px_rgba(153,161,174,0.10)] outline outline-1.5 outline-white backdrop-blur-[10px] fixed top-0 left-0 z-50 flex items-center px-10 max-md:px-6">
                <button
                    onClick={() => router.push('/dashboard')}
                    className="flex items-center gap-2 p-3 max-sm:p-2 rounded-xl border border-[#DEDEDE] bg-white transition-all hover:bg-[#DEDEDE]/10"
                >
                    <ChevronLeftIcon className="w-6 h-6 text-[#B9B9B9]" />
                    <span className="text-[#364153] text-[16px] font-medium leading-6 max-sm:hidden">Back to Dashboard</span>
                    <span className="sm:hidden text-[#364153] text-[14px] font-medium">Back</span>
                </button>
            </header>

            <main className="max-w-[1366px] mx-auto px-10 max-md:px-6 pt-[110px] pb-[40px] flex flex-col gap-6">
                <ComplianceAlert />

                <div className="w-full p-7 max-sm:p-5 rounded-[24px] bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#F9FAFB] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] outline outline-4 outline-white flex flex-col gap-7 overflow-hidden">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-[#364153] text-[24px] font-bold leading-[34px]">Items in the Recycle Bin</h1>
                        <p className="text-[#747474] text-[16px] font-normal leading-[26px]">Total 4 Studies & 6 Forms</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        {binItems.map((item, idx) => (
                            <RecycleBinItem key={idx} {...item} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}
