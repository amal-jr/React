'use client';

import React from 'react';
import { VisaIcon, LockIcon } from '@/features/dashboard/ui/icons/Icons';

interface ChangePaymentMethodModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
}

export default function ChangePaymentMethodModal({ isOpen, onClose, onSave }: ChangePaymentMethodModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(16,24,40,0.1)] backdrop-blur-[12.5px] p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div
                className="relative w-full max-w-[450px] max-h-[90vh] overflow-y-auto bg-bg-card/95 rounded-[24px] shadow-card flex flex-col gap-[32px] pb-[30px] border border-border-primary backdrop-blur-md animate-in zoom-in-95 duration-200"
            >
                {/* Header Section */}
                <div
                    className="h-[182px] relative flex flex-col justify-start border-b border-border-primary"
                    style={{ background: 'linear-gradient(132deg, var(--color-brand-light, #B1BFE8) 0.05, var(--color-brand-light, #B1BFE8) 0.1, var(--color-brand-light, #B1BFE8) 0.2)' }}
                >
                    <div className="px-[20px] pt-[30px] pb-[32px] flex flex-col gap-8">
                        <h2 className="text-text-primary text-[20px] font-bold leading-[26px] font-[family-name:var(--font-inter)]">
                            Change Payment Method
                        </h2>

                        {/* Current Card Card */}
                        <div
                            className="h-[70px] p-3 rounded-[16px] border border-brand-light/40 flex items-center gap-[10px] bg-gradient-to-r from-brand-light/5 to-brand-light/15"
                        >
                            <div className="w-[66px] h-[46px] bg-bg-card rounded-[12px] border border-border-primary flex items-center justify-center flex-shrink-0">
                                <VisaIcon className="w-12 h-auto" />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-text-primary text-[16px] font-bold leading-[22px] font-[family-name:var(--font-inter)]">
                                    **** **** **** 4242
                                </p>
                                <p className="text-text-muted text-[14px] font-normal leading-[20px] font-[family-name:var(--font-inter)]">Already using Card</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-[20px] flex flex-col gap-[16px]">
                    {/* Form Fields */}
                    <div className="flex flex-col gap-[40px]">
                        {/* Card Number Input */}
                        <div className="relative w-full h-[55px]">
                            <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-[20px] font-[family-name:var(--font-inter)]">
                                Card Number
                            </label>
                            <div className="flex gap-[13px] items-center h-full">
                                <input
                                    type="text"
                                    defaultValue="**** **** **** 9562"
                                    className="flex-1 h-full px-5 bg-bg-card rounded-[12px] border border-border-primary text-text-primary text-[16px] font-normal font-[family-name:var(--font-inter)] outline-none focus:border-brand-primary transition-colors"
                                />
                                <div className="w-[66px] h-[46px] bg-bg-card rounded-[12px] border border-border-primary flex items-center justify-center flex-shrink-0">
                                    <VisaIcon className="w-12 h-auto" />
                                </div>
                            </div>
                        </div>

                        {/* Expiry Date Input */}
                        <div className="relative w-full h-[55px]">
                            <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-[20px] font-[family-name:var(--font-inter)]">
                                Expiry Date
                            </label>
                            <input
                                type="text"
                                defaultValue="05/27"
                                className="w-full h-full px-5 bg-bg-card rounded-[12px] border border-border-primary text-text-primary text-[16px] font-normal font-[family-name:var(--font-inter)] outline-none focus:border-brand-primary transition-colors"
                            />
                        </div>
                    </div>

                    {/* Security Info Box */}
                    <div className="p-5 bg-bg-muted rounded-[16px] flex items-start gap-[20px]">
                        <div className="w-[34px] h-[34px] rounded-[8px] border border-border-primary bg-bg-card flex items-center justify-center flex-shrink-0">
                            <LockIcon className="w-5 h-5 text-sidebar-muted" />
                        </div>
                        <p className="text-text-secondary text-[14px] font-normal leading-[20px] font-[family-name:var(--font-inter)]">
                            Financial metadata is secured using AES-256 field-level encryption. Invoices are dispatched automatically on the 12th of each fiscal period to the primary node administrator.
                        </p>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between gap-3 mt-4">
                        <button
                            onClick={onClose}
                            className="w-[127px] h-[48px] rounded-[16px] border border-brand-light bg-bg-card text-text-primary text-[14px] font-bold flex items-center justify-center hover:bg-bg-muted transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onSave}
                            className="flex-1 h-[48px] rounded-[16px] text-white text-[14px] font-bold flex items-center justify-center shadow-pill hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-light to-brand-primary"
                        >
                            Save Payment Method
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
