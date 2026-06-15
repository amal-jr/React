'use client';

import React, { useState, useRef, useEffect } from 'react';

interface VerifyPhoneModalProps {
    isOpen: boolean;
    onClose: () => void;
    phoneNumber: string;
    onVerified: () => void;
}

export default function VerifyPhoneModal({ isOpen, onClose, phoneNumber, onVerified }: VerifyPhoneModalProps) {
    const [step, setStep] = useState<'confirm' | 'otp'>('confirm');
    const [otp, setOtp] = useState<string[]>(new Array(6).fill(''));
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Reset state when reopening
    useEffect(() => {
        if (isOpen) {
            setStep('confirm');
            setOtp(new Array(6).fill(''));
        }
    }, [isOpen]);

    // Construct full OTP string
    // const otpValue = otp.join('');

    const handleChange = (element: HTMLInputElement, index: number) => {
        if (isNaN(Number(element.value))) return false;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        // Focus next input
        if (element.value !== '' && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace') {
            if (otp[index] === '' && index > 0) {
                inputRefs.current[index - 1]?.focus();
            } else {
                const newOtp = [...otp];
                newOtp[index] = '';
                setOtp(newOtp);
            }
        }
    };

    const handleSubmit = () => {
        onVerified();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center font-public-sans p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-[rgba(16.45,23.90,39.98,0.10)] backdrop-blur-[12.50px]"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div
                className={`relative w-full max-w-[450px] max-h-[90vh] overflow-y-auto flex flex-col justify-start items-start animate-in fade-in zoom-in-95 duration-200 bg-bg-card/95 shadow-card rounded-[24px] outline outline-1 outline-border-primary -outline-offset-1 backdrop-blur-md ${step === 'otp' ? 'gap-[26px]' : 'gap-[32px] pb-[30px]'}`}
                style={{
                    paddingBottom: step === 'otp' ? '30px' : '30px'
                }}
            >
                {step === 'confirm' ? (
                    <>
                        {/* Step 1: Confirm Phone */}
                        <div
                            className="self-stretch p-[28px] flex flex-col justify-start items-start gap-[20px] overflow-hidden bg-gradient-to-br from-brand-light/5 via-brand-light/10 to-brand-light/20 rounded-t-[24px] outline outline-1 outline-border-primary -outline-offset-1"
                        >
                            <div className="self-stretch flex justify-between items-center">
                                <div className="text-text-primary text-[20px] font-bold leading-[26px] font-[family-name:var(--font-inter)]">
                                    Verify Phone Number
                                </div>
                            </div>
                            <div className="self-stretch">
                                <span className="text-text-primary text-[16px] font-normal leading-[26px] font-[family-name:var(--font-inter)] block">
                                    We will send an OTP to the below phone number to verify.
                                </span>
                                <div className="h-[4px]"></div>
                                <span className="text-text-primary text-[16px] font-semibold leading-[22px] font-[family-name:var(--font-inter)] block pt-4">
                                    {phoneNumber}
                                </span>
                            </div>
                        </div>

                        {/* Footer Buttons */}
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
                                onClick={() => setStep('otp')}
                                className="w-[271px] h-[48px] min-h-[48px] py-[12px] px-[19px] rounded-[16px] flex justify-center items-center gap-[10px] hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-light to-brand-primary"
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
                        {/* Step 2: OTP Entry */}
                        <div
                            className="self-stretch h-[82px] relative overflow-hidden bg-gradient-to-br from-brand-light/5 via-brand-light/10 to-brand-light/20 rounded-t-[24px] outline outline-1 outline-border-primary -outline-offset-1"
                        >
                            <div className="absolute w-[410px] h-[42px] left-[20px] top-[20px]">
                                <div className="absolute left-0 top-[10px] text-[#364153] text-[20px] font-bold leading-[26px] font-[family-name:var(--font-inter)]">
                                    OTP Verification
                                </div>
                                {/* Close Button */}
                                <div
                                    className="absolute w-[42px] h-[42px] left-[368px] top-0 rounded-[12px] cursor-pointer hover:bg-[#F0F0F0] transition-colors flex items-center justify-center"
                                    style={{
                                        outline: '1px solid #F0F0F0',
                                        outlineOffset: '-1px'
                                    }}
                                    onClick={onClose}
                                >
                                    {/* X Icon recreated from the rectangles in Figma HTML */}
                                    {/* <div style="width: 10px; height: 10px; left: 16px; top: 16px; position: absolute; outline: 1.50px var(--Grey-3, #B9B9B9) solid; outline-offset: -0.75px"></div> */}
                                    {/* The HTML provided was weird for the close icon (two 10x10 squares?). I'll replace with a proper X SVG for usability while keeping container style */}
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 1L11 11M1 11L11 1" stroke="#B9B9B9" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="self-stretch px-[20px] flex flex-col justify-start items-start gap-[26px]">
                            {/* Description */}
                            <div className="self-stretch">
                                <span className="text-[#242A35] text-[16px] font-normal leading-[26px] font-[family-name:var(--font-inter)] block">
                                    Enter the OTP we have sent to the below phone number.
                                </span>
                                <div className="h-[4px]"></div>
                                <span className="text-[#242A35] text-[16px] font-semibold leading-[22px] font-[family-name:var(--font-inter)] block py-2">
                                    (248) 250-9200
                                </span>
                            </div>

                            {/* OTP Input Field */}
                            <div
                                className="w-[412px] h-[55px] relative rounded-[12px] flex items-center justify-center"
                                style={{
                                    background: 'rgba(231, 208, 255, 0)',
                                    outline: '0.50px solid #597A99',
                                    outlineOffset: '-0.50px'
                                }}
                            >
                                <div className="absolute left-0 -top-[25px] text-[#909090] text-[14px] font-semibold leading-[20px] font-public-sans">
                                    Enter OTP
                                </div>

                                <div className="flex gap-[32px] items-center justify-center w-full px-[40px]">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={el => { inputRefs.current[index] = el }}
                                            type="text"
                                            maxLength={1}
                                            value={digit}
                                            onChange={e => handleChange(e.target, index)}
                                            onKeyDown={e => handleKeyDown(e, index)}
                                            className="w-[20px] bg-transparent text-center text-text-primary text-[16px] font-normal leading-[20px] font-public-sans outline-none border-b border-transparent focus:border-brand-primary placeholder:text-text-primary"
                                            placeholder="_"
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Footer Buttons */}
                            <div className="self-stretch flex justify-between items-center">
                                {/* Cancel Button */}
                                <div
                                    className="w-[127px] min-h-[48px] py-[12px] px-[20px] bg-white rounded-[16px] flex flex-col justify-center items-center gap-[10px] cursor-pointer hover:bg-gray-50 transition-colors"
                                    style={{
                                        outline: '1px solid #B1BFE8',
                                        outlineOffset: '-1px'
                                    }}
                                    onClick={onClose}
                                >
                                    <div className="self-stretch flex justify-center items-center gap-[4px]">
                                        <div className="text-center text-[#364153] text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">
                                            Cancel
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div
                                    className="w-[271px] h-[48px] min-h-[48px] py-[12px] px-[19px] rounded-[16px] flex justify-center items-center gap-[10px] cursor-pointer hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-light to-brand-primary"
                                    onClick={handleSubmit} // Just close for now as per design-only request
                                >
                                    <div className="flex justify-center items-center gap-[4px]">
                                        <div className="text-center text-white text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">
                                            Submit
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
