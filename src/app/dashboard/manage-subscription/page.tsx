'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import { VisaIcon, DownloadIcon, WarningTriangleIcon, PremiumIcon, CheckIcon, CloseIcon, SecurityIcon, CalendarIcon } from '@/features/dashboard/ui/icons/Icons';
import ChangePaymentMethodModal from './ChangePaymentMethodModal';
import TerminateSubscriptionModal from './TerminateSubscriptionModal';

// Toast Component
const ToastNotification = ({ show, onClose, message }: { show: boolean; onClose: () => void; message: string }) => {
    if (!show) return null;
    return (
        <div className="fixed top-6 right-6 flex items-center gap-3 px-5 py-3 bg-brand-light/10 border border-brand-light rounded-[20px] shadow-card z-[110] animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="w-[34px] h-[34px] rounded-full bg-brand-light/20 flex items-center justify-center flex-shrink-0">
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                    <path d="M1 5L5 9L13 1" stroke="currentColor" className="text-brand-primary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <span className="text-text-primary text-[15px] font-semibold font-[family-name:var(--font-inter)]">{message}</span>
            <button
                onClick={onClose}
                className="ml-4 p-1 text-text-secondary hover:bg-bg-muted rounded-full transition-colors"
                aria-label="Close notification"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
};

function SubscriptionPageContent() {
    const searchParams = useSearchParams();
    const source = searchParams.get('source');
    const isFromProfile = source === 'sidebar';
    const backUrl = '/dashboard/profile-settings';
    const backText = 'Back to profile settings';

    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isTerminateModalOpen, setIsTerminateModalOpen] = useState(false);

    const [showToast, setShowToast] = useState(false);

    const handleSavePaymentMethod = () => {
        setIsPaymentModalOpen(false);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const handleConfirmTermination = () => {
        setIsTerminateModalOpen(false);
    };

    return (
        <div className="min-h-screen bg-bg-page dark:bg-[#0B0E14] font-public-sans transition-colors duration-300">
            <ToastNotification
                show={showToast}
                onClose={() => setShowToast(false)}
                message="Payment method updated successfully"
            />
            <div className="relative z-[110] border-b border-white/20 dark:border-b-0 bg-white/70 dark:bg-[#1C2130]/80 backdrop-blur-[20px]">
                <DashboardHeader variant={isFromProfile ? 'back' : 'default'} backUrl={backUrl} backText={backText} />
            </div>

            <main className="mx-auto px-[40px] max-md:px-6 py-10 pt-[20px]">
                <div className="flex flex-col gap-6 w-full">

                        {/* Header */}
                        <div>
                            <div className="flex items-center justify-between w-full">
                                <h1 className="text-text-primary dark:text-white text-2xl font-bold mb-1">Manage Subscription</h1>

                            </div>
                            <p className="text-text-secondary dark:text-gray-400 text-sm">Review your recent account activity and access history.</p>
                        </div>

                        {/* Top Cards Grid */}
                        <div className="grid grid-cols-2 gap-5 max-lg:grid-cols-1">

                            {/* Premium Card — intentionally dark with gold accents, kept as-is */}
                            <div className="rounded-[24px] p-6 relative overflow-hidden flex flex-col justify-between min-h-[220px] bg-[#151719] border border-[#364153]">
                                <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none"
                                    style={{ background: 'radial-gradient(circle at top right, #DDBA4E, transparent 70%)' }}></div>

                                <div className="relative z-10 flex justify-between items-start">
                                    <div className="flex gap-4 items-center w-full flex-wrap">
                                        <div className="w-12 h-12 rounded-xl bg-[#DDBA4E] flex items-center justify-center flex-shrink-0">
                                            <div className="relative w-6 h-6">
                                                <Image
                                                    src="/images/dashboard/icon-subscription.svg"
                                                    alt="Premium Subscription"
                                                    fill
                                                    className="object-contain brightness-0 invert"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col">
                                            <h3 className="text-white text-lg font-bold leading-tight">Premium Subscription</h3>
                                            <p className="text-[#909090] text-xs font-medium tracking-wider uppercase mt-1">SUBSCRIPTION PROTOCOL</p>
                                        </div>
                                        <div className="bg-[#13B268]/10 px-3 py-1 rounded-lg ml-auto border border-[#13B268]/20">
                                            <span className="text-[#13B268] text-xs font-bold">Active Plan</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="relative z-10 mt-8">
                                    <p className="text-[#909090] text-xs font-medium mb-1">Pricing</p>
                                    <div className="flex items-baseline gap-2 mb-8">
                                        <span className="text-[#DDBA4E] text-3xl font-bold">$1,249.00</span>
                                        <span className="text-[#909090] text-sm">/mo</span>
                                    </div>
                                    <div className="flex justify-between items-end max-md:flex-col max-md:items-start max-md:gap-4 w-full">
                                        <span className="text-[#13B268] text-xs font-medium">Automatic Renewal is Active</span>
                                        <div className="flex items-center gap-1.5 opacity-80">
                                            <CalendarIcon className="w-3.5 h-3.5 text-[#909090]" />
                                            <span className="text-[#909090] text-xs">Next Invoice: Jan 12 2026</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method Card */}
                            <div className="rounded-[24px] p-6 bg-bg-card dark:bg-[#1C2130] border border-border-primary dark:border-white/5 flex flex-col justify-between min-h-[220px] shadow-sm">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-text-primary dark:text-white text-base font-bold">Payment Method</h3>
                                        <p className="text-text-secondary dark:text-gray-400 text-xs mt-1">Active fiscal funding source</p>
                                    </div>
                                    <button
                                        onClick={() => setIsPaymentModalOpen(true)}
                                        className="px-4 py-2 border border-border-primary dark:border-white/10 bg-bg-card dark:bg-[#242A35] hover:bg-bg-muted dark:hover:bg-white/5 rounded-lg text-text-primary dark:text-white text-xs font-bold transition-colors shadow-sm"
                                    >
                                        Edit Method
                                    </button>
                                </div>

                                <div className="bg-bg-muted dark:bg-[#242A35]/50 border border-border-primary dark:border-white/5 rounded-xl p-4 flex items-center justify-between mb-3 text-text-primary dark:text-white">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-6 bg-white dark:bg-[#151719] border border-border-primary dark:border-white/10 rounded flex items-center justify-center">
                                            <VisaIcon className="w-8 h-auto text-[#172B85] dark:text-[#348DE1]" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold tracking-widest">**** **** **** 4242</p>
                                            <p className="text-text-muted text-xs">Expires 08/27</p>
                                        </div>
                                    </div>
                                    <div className="bg-success/10 text-success text-[10px] font-bold px-2 py-0.5 rounded border border-success/20">
                                        Validated
                                    </div>
                                </div>

                                <div className="bg-bg-muted dark:bg-[#242A35]/50 border border-border-primary dark:border-white/5 rounded-xl p-4 flex gap-3 items-start">
                                    <div className="w-4 h-4 mt-0.5 flex-shrink-0">
                                        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-text-muted">
                                            <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <circle cx="12" cy="16" r="1" fill="currentColor" />
                                        </svg>
                                    </div>
                                    <p className="text-text-muted text-[11px] leading-4">
                                        Financial metadata is secured using AES-256 field-level encryption. Invoices are dispatched automatically on the 12th of each fiscal period to the primary node administrator.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Transaction History Section */}
                        <div>
                            <div className="flex justify-between items-center mb-6 max-md:flex-col max-md:items-start max-md:gap-4">
                                <h3 className="text-text-muted text-xs font-bold tracking-wider uppercase flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-[1px] bg-text-muted"></span>
                                    TRANSACTION HISTORY
                                </h3>
                                <div className="flex gap-4 items-center max-md:w-full max-md:justify-between">
                                    <button className="flex items-center gap-2 px-3 py-1.5 bg-bg-card dark:bg-[#242A35] border border-border-primary dark:border-white/10 rounded-lg text-text-primary dark:text-white text-xs font-semibold hover:bg-bg-muted transition-colors shadow-sm">
                                        Fiscal Year 2024
                                        <CalendarIcon className="w-3.5 h-3.5 text-text-muted" />
                                    </button>
                                    <button className="text-brand-light text-xs font-bold hover:opacity-80 transition-opacity">
                                        Request Full Historical Archive
                                    </button>
                                </div>
                            </div>

                            {/* Table */}
                            <div className="bg-bg-card dark:bg-[#1C2130] rounded-[24px] border border-border-primary dark:border-white/5 p-6 max-md:p-0 shadow-card overflow-hidden">
                                <div className="w-full">
                                    {/* Desktop Header */}
                                    <div className="hidden md:grid grid-cols-[1.5fr_2fr_1fr_1fr_0.5fr] px-4 py-4 border-b border-border-primary dark:border-white/5 box-content">
                                        <span className="text-text-muted text-[10px] font-bold tracking-wider uppercase">Date</span>
                                        <span className="text-text-muted text-[10px] font-bold tracking-wider uppercase">Description</span>
                                        <span className="text-text-muted text-[10px] font-bold tracking-wider uppercase text-right">Amount</span>
                                        <span className="text-text-muted text-[10px] font-bold tracking-wider uppercase text-center">Status</span>
                                        <span className="text-text-muted text-[10px] font-bold tracking-wider uppercase text-center">Invoice</span>
                                    </div>

                                    <div className="flex flex-col">
                                        {[1, 2, 3, 4, 5].map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col md:grid md:grid-cols-[1.5fr_2fr_1fr_1fr_0.5fr] px-4 py-5 items-start md:items-center border-b border-border-primary dark:border-white/5 last:border-0 hover:bg-bg-muted dark:hover:bg-white/[0.02] transition-colors relative"
                                            >
                                                <div className="flex flex-col gap-1 mb-3 md:mb-0">
                                                    <span className="text-text-primary dark:text-white text-xs font-bold">Mar 12, 2024</span>
                                                    <span className="text-text-primary dark:text-white text-xs font-bold md:hidden">Premium</span>
                                                </div>
                                                <span className="hidden md:block text-text-primary dark:text-white text-xs font-bold">Premium</span>

                                                <div className="flex justify-between items-center w-full md:w-auto md:justify-end gap-2 mb-3 md:mb-0">
                                                    <span className="md:hidden text-text-muted text-[10px] font-bold uppercase">Amount</span>
                                                    <span className="text-text-primary dark:text-white text-xs font-bold">$1,249.00</span>
                                                </div>

                                                <div className="flex justify-between items-center w-full md:w-auto md:justify-center mb-4 md:mb-0 text-text-primary dark:text-white">
                                                    <span className="md:hidden text-text-muted text-[10px] font-bold uppercase">Status</span>
                                                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-success/10 border border-success/20 text-success text-[10px] font-bold shadow-sm">
                                                        <CheckIcon className="w-3 h-3" />
                                                        Paid
                                                    </div>
                                                </div>

                                                <div className="flex justify-end w-full md:w-auto">
                                                    <button className="w-8 h-8 rounded-full bg-success/10 hover:bg-success/20 flex items-center justify-center text-success transition-colors shadow-sm">
                                                        <DownloadIcon className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Danger Zone */}
                        <div className="bg-error/5 border border-error/20 rounded-[24px] p-2 pr-6 flex justify-between items-center max-md:flex-col max-md:gap-4 max-md:items-start min-h-[88px]">
                            <div className="flex gap-4 items-center">
                                <div className="w-[72px] h-[72px] rounded-[20px] bg-error/10 flex items-center justify-center flex-shrink-0 ml-2">
                                    <WarningTriangleIcon className="w-8 h-8 text-error" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-error text-sm font-bold">Terminate Subscription</h3>
                                    <p className="text-error/70 text-xs max-w-lg leading-relaxed">
                                        Terminating this Node will freeze all active data capture sessions and revoke global organizational access immediately.
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsTerminateModalOpen(true)}
                                className="text-error hover:text-error/80 px-4 py-2 rounded-lg text-xs font-bold transition-colors"
                            >
                                Terminate Subscription Now
                            </button>
                        </div>

                    </div>
            </main>
            <ChangePaymentMethodModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} onSave={handleSavePaymentMethod} />
            <TerminateSubscriptionModal isOpen={isTerminateModalOpen} onClose={() => setIsTerminateModalOpen(false)} onConfirm={handleConfirmTermination} />
        </div>
    );
}

export default function SubscriptionPage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <SubscriptionPageContent />
        </React.Suspense>
    );
}
