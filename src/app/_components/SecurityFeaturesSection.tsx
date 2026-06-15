'use client';

import React from 'react';
import Image from 'next/image';
import { securityBanner } from '@/ui/images/landing-images';

export default function SecurityFeaturesSection() {
    return (
        <section
            className="py-20 px-10 max-md:px-6 relative z-20"
            style={{
                background: 'linear-gradient(180deg, white 0%, #D6DDDB 50%, #D6DDDB 100%)',
            }}
        >
            <div className="max-w-[1366px] mx-auto">
                <div
                    className="rounded-[40px] max-md:rounded-[24px] p-12 max-md:p-6 overflow-hidden relative bg-bg-muted shadow-card outline outline-4 outline-bg-card -outline-offset-4"
                >
                    {/* Top Content */}
                    <div className="flex max-lg:flex-col justify-between items-start mb-24 max-md:mb-12 gap-10">

                        {/* Left Side: Text and Badge */}
                        <div className="w-[485px] max-lg:w-full relative z-10">
                            {/* Security Badge */}
                            <div className="flex items-center gap-5 mb-8 max-md:mb-6">
                                <div className="relative w-[80px] h-[80px] flex-shrink-0">
                                    <div
                                        className="w-full h-full rounded-[24px] flex items-center justify-center shadow-pill bg-gradient-to-br from-brand-light to-brand-primary"
                                    >
                                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        </svg>
                                    </div>
                                    {/* Indicator Dot */}
                                    <div
                                        className="absolute -top-1 -right-1 w-[26px] h-[26px] rounded-full shadow-sm"
                                        style={{
                                            background: '#94A3B8',
                                            border: '4px solid white',
                                            opacity: 0.9
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col gap-0.5">
                                    <p className="text-brand-primary text-base font-semibold leading-[22px] tracking-wide">SECURITY</p>
                                    <p className="text-text-secondary text-sm font-normal leading-5">Security Architecture</p>
                                </div>
                            </div>

                            {/* Heading */}
                            <div className="flex flex-col gap-2 mb-6">
                                <h2 className="text-text-primary text-[48px] max-lg:text-4xl max-md:text-3xl font-bold leading-[52px] max-lg:leading-[44px] max-md:leading-[38px]">
                                    Multi-Layer Security
                                </h2>
                                <h2 className="text-brand-primary text-[48px] max-lg:text-4xl max-md:text-3xl font-bold leading-[52px] max-lg:leading-[44px] max-md:leading-[38px]">
                                    That Never Sleeps
                                </h2>
                            </div>

                            {/* Description */}
                            <p className="text-text-primary text-base font-medium leading-6 max-w-[486px]">
                                Sleep peacefully knowing your clinical trial data is protected by military-grade security with continuous monitoring.
                            </p>
                        </div>

                        {/* Right Side: Image/Banner */}
                        <div className="w-[645px] max-lg:w-full relative bg-bg-card rounded-[24px] shadow-card p-2 h-auto">
                            <div className="relative w-full aspect-[645/234] rounded-[16px] overflow-hidden">
                                <Image
                                    src={securityBanner}
                                    alt="Security Banner"
                                    fill
                                    className="object-cover"
                                />
                                <div
                                    className="absolute top-[29px] right-[-15px] w-10 h-10 rounded-full opacity-50 bg-brand-primary border-[5px] border-bg-card"
                                />
                            </div>
                            <div className="absolute bottom-5 w-full text-center text-text-secondary text-base font-semibold leading-[22px]">
                                🔒 All Systems Protected
                            </div>
                        </div>
                    </div>

                    {/* Bottom Cards */}
                    <div className="grid grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-1 gap-[21px] max-w-[1181px]">
                        {/* Card 1: Active Studies - Fingerprint */}
                        <div className="bg-bg-card rounded-[24px] p-5 h-[126px] relative shadow-pill outline outline-2 outline-border-primary -outline-offset-2">
                            <div className="w-12 h-12 rounded-[16px] flex items-center justify-center shadow-sm mb-4 bg-gradient-to-br from-brand-light to-brand-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 10a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2c.55 0 1.05-.22 1.41-.59" />
                                    <path d="M9 13v1a5 5 0 0 0 2 4.09" />
                                    <path d="M18.9 7a8 8 0 0 1 1.1 5v1a6 6 0 0 0 .8 3" />
                                    <path d="M8 11a4 4 0 0 1 8 0v1a10 10 0 0 0 2 6" />
                                    <path d="M12 11v2a14 14 0 0 0 2.5 8" />
                                    <path d="M8 15a18 18 0 0 0 1.8 6" />
                                    <path d="M4.9 19a22 22 0 0 1-.9-7v-1a8 8 0 0 1 12-6.95" />
                                </svg>
                            </div>
                            <p className="text-[#242A35] text-base font-semibold leading-[22px] mt-auto">Active Studies</p>
                        </div>

                        {/* Card 2: reCAPTCHA Pro - Lock */}
                        <div className="bg-bg-card rounded-[24px] p-5 h-[126px] relative shadow-pill outline outline-2 outline-border-primary -outline-offset-2">
                            <div className="w-12 h-12 rounded-[16px] flex items-center justify-center shadow-sm mb-4 bg-gradient-to-br from-brand-light to-brand-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <rect x="5" y="11" width="14" height="10" rx="2" stroke="white" strokeWidth="2" />
                                    <path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" stroke="white" strokeWidth="2" />
                                </svg>
                            </div>
                            <p className="text-[#242A35] text-base font-semibold leading-[22px] mt-auto">reCAPTCHA Pro</p>
                        </div>

                        {/* Card 3: Two-Factor Auth - Mobile */}
                        <div className="bg-bg-card rounded-[24px] p-5 h-[126px] relative shadow-pill outline outline-2 outline-border-primary -outline-offset-2">
                            <div className="w-12 h-12 rounded-[16px] flex items-center justify-center shadow-sm mb-4 bg-gradient-to-br from-brand-light to-brand-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <rect x="7" y="4" width="10" height="16" rx="2" stroke="white" strokeWidth="2" />
                                    <path d="M11 17H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </div>
                            <p className="text-[#242A35] text-base font-semibold leading-[22px] mt-auto">Two-Factor Auth</p>
                        </div>

                        {/* Card 4: Password Login - Clock */}
                        <div className="bg-bg-card rounded-[24px] p-5 h-[126px] relative shadow-pill outline outline-2 outline-border-primary -outline-offset-2">
                            <div className="w-12 h-12 rounded-[16px] flex items-center justify-center shadow-sm mb-4 bg-gradient-to-br from-brand-light to-brand-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2" />
                                    <path d="M12 7V12L15 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <p className="text-[#242A35] text-base font-semibold leading-[22px] mt-auto">Password Login</p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
