'use client';

import React, { useState, useRef, useEffect } from 'react';

interface ChangeEmailModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentEmail: string;
    onVerified?: () => void;
}

type Step = 'email' | 'otp';

export default function ChangeEmailModal({ isOpen, onClose, currentEmail, onVerified }: ChangeEmailModalProps) {
    const [step, setStep] = useState<Step>('email');
    const [newEmail, setNewEmail] = useState(currentEmail);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep('email');
            setNewEmail(currentEmail);
            setOtp(['', '', '', '', '', '']);
        }
    }, [isOpen, currentEmail]);

    if (!isOpen) return null;

    const handleSendOtp = () => {
        // Here you would typically trigger the backend to send OTP
        setStep('otp');
    };

    const handleOtpChange = (index: number, value: string) => {
        if (value.length > 1) return; // Prevent multiple chars

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleSubmit = () => {
        // Verify OTP logic here
        onVerified?.();
        onClose();
    };


    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center font-public-sans p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-[rgba(16.45,23.90,39.98,0.10)] backdrop-blur-[12.50px]"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div
                className="relative w-full max-w-[500px] max-h-[90vh] overflow-y-auto bg-bg-card rounded-[24px] shadow-card flex flex-col p-[32px] border border-border-primary animate-in zoom-in-95 duration-200"
            >
                {/* Dynamic Content based on Step */}
                {step === 'email' ? (
                    <>
                        {/* Header Section (Email Step) */}
                        <div
                            className="self-stretch p-[28px] flex flex-col justify-start items-start gap-[20px] overflow-hidden bg-gradient-to-br from-brand-light/5 via-brand-light/10 to-brand-light/20 rounded-t-[24px] outline outline-1 outline-border-primary -outline-offset-1"
                        >
                            <div className="self-stretch flex justify-between items-center">
                                <div className="text-text-primary text-[20px] font-bold leading-[26px] font-[family-name:var(--font-inter)]">
                                    Change Email Address
                                </div>
                            </div>

                            <div className="self-stretch text-text-primary text-[16px] font-normal leading-[26px] font-[family-name:var(--font-inter)]">
                                Enter your email address and we will send an OTP to this email adress.
                            </div>

                            {/* Input Field */}
                            <div className="self-stretch h-[81px] relative mt-[5px]">
                                <div
                                    className="w-full h-[55px] absolute left-0 top-[25px] bg-bg-card rounded-[12px] border border-border-primary"
                                >
                                    <input
                                        type="text"
                                        value={newEmail}
                                        onChange={(e) => setNewEmail(e.target.value)}
                                        className="w-full h-full bg-transparent px-[20px] text-text-primary text-[16px] font-normal leading-[20px] outline-none font-public-sans"
                                    />
                                    <div className="absolute left-0 -top-[25px] text-text-secondary text-[14px] font-semibold leading-[20px] font-public-sans">
                                        New Email Address
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Buttons (Email Step) */}
                        <div className="self-stretch px-[20px] flex justify-start items-center gap-[12px]">
                            <button
                                onClick={onClose}
                                className="flex-1 min-h-[48px] py-[12px] px-[20px] bg-bg-card rounded-[16px] flex flex-col justify-center items-center gap-[10px] hover:bg-bg-muted transition-colors outline outline-1 outline-brand-light -outline-offset-1"
                            >
                                <div className="flex justify-center items-center gap-[4px]">
                                    <span className="text-center text-text-primary text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">
                                        Cancel
                                    </span>
                                </div>
                            </button>

                            <button
                                className="w-[271px] h-[48px] min-h-[48px] py-[12px] px-[19px] rounded-[16px] flex justify-center items-center gap-[10px] hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-light to-brand-primary"
                                onClick={handleSendOtp}
                            >
                                <div className="flex justify-center items-center gap-[4px]">
                                    <span className="text-center text-white text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">
                                        Send OTP
                                    </span>
                                </div>
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        {/* Header Section (OTP Step) */}
                        <div
                            className="self-stretch h-[82px] relative overflow-hidden bg-gradient-to-br from-brand-light/5 via-brand-light/10 to-brand-light/20 rounded-t-[24px] outline outline-1 outline-border-primary -outline-offset-1"
                        >
                            <div className="absolute left-[20px] top-[20px] right-[20px] h-[42px]">
                                <div className="absolute left-0 top-[10px] text-text-primary text-[20px] font-bold leading-[26px] font-[family-name:var(--font-inter)]">
                                    OTP Verification
                                </div>
                                {/* Close Button Icon */}
                                <div
                                    className="absolute right-0 top-0 w-[42px] h-[42px] rounded-[12px] cursor-pointer hover:bg-white/50 transition-colors flex items-center justify-center outline outline-1 outline-border-primary -outline-offset-1"
                                >
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M11 1L1 11M1 1L11 11" stroke="stroke-icon-secondary" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Body Section (OTP Step) */}
                        <div className="self-stretch px-[20px] flex flex-col justify-start items-start gap-[26px]">
                            <div className="self-stretch">
                                <span className="text-text-primary text-[16px] font-normal leading-[26px] font-[family-name:var(--font-inter)] block">
                                    Enter the OTP we have sent to the below email address.
                                </span>
                                <span className="text-text-primary text-[16px] font-semibold leading-[22px] font-[family-name:var(--font-inter)] block mt-1">
                                    {newEmail}
                                </span>
                            </div>

                            {/* OTP Input Field */}
                            <div className="self-stretch h-[55px] relative mt-[25px]">
                                <div
                                    className="w-full h-[55px] absolute left-0 top-0 rounded-[12px] flex items-center justify-center gap-[32px] outline outline-[0.5px] outline-brand-primary -outline-offset-[0.5px] bg-transparent"
                                >
                                    {otp.map((digit, index) => (
                                        <div key={index} className="relative">
                                            <input
                                                ref={(el) => { inputRefs.current[index] = el }}
                                                type="text"
                                                maxLength={1}
                                                value={digit}
                                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                                onKeyDown={(e) => handleKeyDown(index, e)}
                                                className="w-[20px] h-[30px] bg-transparent text-center text-text-primary text-[16px] font-normal leading-[20px] font-public-sans outline-none border-b border-transparent focus:border-brand-primary"
                                                placeholder="_"
                                            />
                                            {/* Visual placeholder if empty - simplified approach, just using input placeholder for now as per minimal change strategy, but to match spacing exactly I'm standardizing width */}
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute left-0 -top-[25px] text-text-muted text-[14px] font-semibold leading-[20px] font-public-sans">
                                    Enter OTP
                                </div>
                            </div>

                            {/* Footer Buttons (OTP Step) */}
                            <div className="self-stretch flex justify-between items-center w-full mt-2">
                                <button
                                    onClick={onClose}
                                    className="w-[127px] min-h-[48px] py-[12px] px-[20px] bg-bg-card rounded-[16px] flex flex-col justify-center items-center gap-[10px] hover:bg-bg-muted transition-colors outline outline-1 outline-brand-light -outline-offset-1"
                                >
                                    <div className="flex justify-center items-center gap-[4px]">
                                        <span className="text-center text-text-primary text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">
                                            Cancel
                                        </span>
                                    </div>
                                </button>

                                <button
                                    className="w-[271px] h-[48px] min-h-[48px] py-[12px] px-[19px] rounded-[16px] flex justify-center items-center gap-[10px] hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-light to-brand-primary"
                                    onClick={handleSubmit}
                                >
                                    <div className="flex justify-center items-center gap-[4px]">
                                        <span className="text-center text-white text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">
                                            Submit
                                        </span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
