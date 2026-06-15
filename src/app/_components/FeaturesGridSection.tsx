'use client';

import React from 'react';

// === Icon Components (Outlined) ===

const IconLightning = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const IconSync = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2C14.35 2 16.51 2.82 18.22 4.19L22 8M22 2V8H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Adjusted sync path for better outline look */}
        <path d="M22 12C22 6.48 17.52 2 12 2" stroke="transparent" /> {/* Hidden helper */}
        <path d="M2 12C2 6.48 6.48 2 12 2C14.35 2 16.51 2.82 18.22 4.19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 12C2 17.52 6.48 22 12 22C14.35 22 16.51 21.18 18.22 19.81L22 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 16V22H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
// Retrying Sync Icon for cleaner look
const IconSyncSimple = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23 4V10H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 20V14H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.51 9.00008C4.01717 7.56686 4.87913 6.28548 6.01547 5.27549C7.1518 4.26551 8.52547 3.55984 10.0083 3.22433C11.4911 2.88883 13.0348 2.93441 14.4952 3.35685C15.9556 3.77928 17.2853 4.56513 18.36 5.64008L23 10.0001" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.49 15C19.9828 16.4332 19.1209 17.7146 17.9845 18.7246C16.8482 19.7346 15.4745 20.4402 13.9917 20.7758C12.5089 21.1112 10.9652 21.0657 9.50481 20.6432C8.04437 20.2208 6.71475 19.4349 5.64001 18.36L1.00001 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const IconShield = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22S4 18 4 10V5L12 2L20 5V10C20 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const IconMobile = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 18H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const IconRandomization = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
        <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
        <path d="M6.5 10V17.5C6.5 19.433 8.067 21 10 21H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 6.5H10C8.067 6.5 6.5 8.067 6.5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);
// Flowchart style for automation as per icon
const IconFlow = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M6.5 10V17.5C6.5 19.433 8.067 21 10 21H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);


const IconAutonomy = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19.4 15A1.65 1.65 0 0 0 20.3 12a1.65 1.65 0 0 0-.9-3 2 2 0 0 1-1.6-1.1c-.6-1.2.1-2.7 1.2-3a1.65 1.65 0 0 0 .9-2.6 1.65 1.65 0 0 0-2.6-.9c-1.3.5-2.7-.4-2.8-1.8a2 2 0 0 1-1.1-1.6 1.65 1.65 0 0 0-3-.9 1.65 1.65 0 0 0-1.1 1.6c-.1 1.4-1.5 2.3-2.8 1.8a1.65 1.65 0 0 0-2.6.9 1.65 1.65 0 0 0 .9 2.6c1.1.3 1.8 1.8 1.2 3A2 2 0 0 1 4.6 9a1.65 1.65 0 0 0-.9 3 1.65 1.65 0 0 0 .9 3 2 2 0 0 1 1.6 1.1c.6 1.2-.1 2.7-1.2 3a1.65 1.65 0 0 0-.9 2.6 1.65 1.65 0 0 0 2.6.9c1.3-.5 2.7.4 2.8 1.8a2 2 0 0 1 1.1 1.6 1.65 1.65 0 0 0 3 .9 1.65 1.65 0 0 0 1.1-1.6c.1-1.4 1.5-2.3 2.8-1.8a1.65 1.65 0 0 0 2.6-.9 1.65 1.65 0 0 0-.9-2.6c-1.1-.3-1.8-1.8-1.2-3a2 2 0 0 1 1.6-1.1Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function FeaturesGridSection() {
    return (
        <section id="features" className="py-20 px-10 max-md:px-6 relative overflow-hidden bg-white scroll-mt-28">
            {/* Background Blur Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute w-[384px] h-[384px] left-[40px] top-[40px] rounded-full blur-[145px]"
                    style={{ background: 'rgba(55, 132, 106, 0.10)' }}
                />
                {/* Updated blur colors to lighter blue if needed, but keeping subtle green/blue mix for now */}
            </div>

            <div className="max-w-[1366px] mx-auto relative z-10 flex flex-col items-center">
                {/* Header - Hiding for now based on screenshot focus on cards, or keeping subtle */}

                {/* Features Grid */}
                <div className="grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-5 max-w-[1120px] w-full">

                    {/* Card 1: Lightning-Fast Implementation */}
                    <div className="w-full h-[358px] max-md:h-auto bg-bg-muted rounded-[24px] relative overflow-hidden transition-all hover:shadow-lg outline outline-2 outline-brand-light -outline-offset-2">
                        <div className="absolute max-md:static left-9 top-9 w-[288px] max-lg:w-auto p-9 max-md:p-6">
                            {/* Icon */}
                            <div className="w-[48px] h-[48px] mb-4 relative overflow-hidden flex items-center justify-center text-brand-light">
                                <IconLightning className="w-10 h-10" />
                            </div>
                            <h3 className="text-brand-light text-2xl font-bold leading-[34px] mb-4">
                                Lightning-Fast Implementation
                            </h3>
                            <p className="text-text-secondary text-base font-normal leading-[26px]">
                                Build eCRFs in minutes, not days. Get your study up and running faster with our intuitive design tools and pre-built templates.
                            </p>
                        </div>
                        {/* Decorative Corner */}
                        <div className="absolute right-0 top-0 w-[128px] h-[128px] rounded-tr-[24px] rounded-bl-[999px]"
                            style={{ background: 'linear-gradient(135deg, rgba(177, 191, 232, 0.2) 0%, rgba(0, 0, 0, 0) 100%)' }}></div>
                    </div>

                    {/* Card 2: Real-Time Data Synchronization */}
                    <div className="w-full h-[358px] max-md:h-auto bg-bg-muted rounded-[24px] relative overflow-hidden transition-all hover:shadow-lg outline outline-2 outline-brand-light -outline-offset-2">
                        <div className="absolute max-md:static left-9 top-9 w-[288px] max-lg:w-auto p-9 max-md:p-6">
                            {/* Icon */}
                            <div className="w-[48px] h-[48px] mb-4 relative overflow-hidden flex items-center justify-center text-brand-light">
                                <IconSyncSimple className="w-10 h-10" />
                            </div>
                            <h3 className="text-brand-light text-2xl font-bold leading-[34px] mb-4">
                                Real-Time Data Synchronization
                            </h3>
                            <p className="text-text-secondary text-base font-normal leading-[26px]">
                                Access live data instantly with continuous synchronization. Make informed decisions with up-to-the-minute insights and dynamic reporting.
                            </p>
                        </div>
                        {/* Decorative Corner */}
                        <div className="absolute right-0 top-0 w-[128px] h-[128px] rounded-tr-[24px] rounded-bl-[999px]"
                            style={{ background: 'linear-gradient(135deg, rgba(177, 191, 232, 0.2) 0%, rgba(0, 0, 0, 0) 100%)' }}></div>
                    </div>

                    {/* Card 3: Enterprise-Grade Security */}
                    <div className="w-full h-[358px] max-md:h-auto bg-bg-muted rounded-[24px] relative overflow-hidden transition-all hover:shadow-lg outline outline-2 outline-brand-light -outline-offset-2">
                        <div className="absolute max-md:static left-9 top-9 w-[288px] max-lg:w-auto p-9 max-md:p-6">
                            {/* Icon */}
                            <div className="w-[48px] h-[48px] mb-4 relative overflow-hidden flex items-center justify-center text-brand-light">
                                <IconShield className="w-10 h-10" />
                            </div>
                            <h3 className="text-brand-light text-2xl font-bold leading-[34px] mb-4">
                                Enterprise-Grade Security
                            </h3>
                            <p className="text-text-secondary text-base font-normal leading-[26px]">
                                Protect sensitive clinical data with advanced security protocols, audit trails, and full 21 CFR Part 11 compliance.
                            </p>
                        </div>
                        {/* Decorative Corner */}
                        <div className="absolute right-0 top-0 w-[128px] h-[128px] rounded-tr-[24px] rounded-bl-[999px]"
                            style={{ background: 'linear-gradient(135deg, rgba(177, 191, 232, 0.2) 0%, rgba(0, 0, 0, 0) 100%)' }}></div>
                    </div>

                    {/* Card 4: Mobile-First Design */}
                    <div className="w-full h-[358px] max-md:h-auto bg-bg-muted rounded-[24px] relative overflow-hidden transition-all hover:shadow-lg outline outline-2 outline-brand-light -outline-offset-2">
                        <div className="absolute max-md:static left-9 top-9 w-[288px] max-lg:w-auto p-9 max-md:p-6">
                            {/* Icon */}
                            <div className="w-[48px] h-[48px] mb-4 relative overflow-hidden flex items-center justify-center text-brand-light">
                                <IconMobile className="w-9 h-9" />
                            </div>
                            <h3 className="text-brand-light text-2xl font-bold leading-[34px] mb-4">
                                Mobile-First Design
                            </h3>
                            <p className="text-text-secondary text-base font-normal leading-[26px]">
                                Capture data anywhere, anytime. Our responsive platform works seamlessly across all devices for maximum flexibility.
                            </p>
                        </div>
                        {/* Decorative Corner */}
                        <div className="absolute right-0 top-0 w-[128px] h-[128px] rounded-tr-[24px] rounded-bl-[999px]"
                            style={{ background: 'linear-gradient(135deg, rgba(177, 191, 232, 0.2) 0%, rgba(0, 0, 0, 0) 100%)' }}></div>
                    </div>

                    {/* Card 5: Automated Randomization */}
                    <div className="w-full h-[358px] max-md:h-auto bg-bg-muted rounded-[24px] relative overflow-hidden transition-all hover:shadow-lg outline outline-2 outline-brand-light -outline-offset-2">
                        <div className="absolute max-md:static left-9 top-9 w-[288px] max-lg:w-auto p-9 max-md:p-6">
                            {/* Icon */}
                            <div className="w-[48px] h-[48px] mb-4 relative overflow-hidden flex items-center justify-center text-brand-light">
                                <IconFlow className="w-10 h-10" />
                            </div>
                            <h3 className="text-brand-light text-2xl font-bold leading-[34px] mb-4">
                                Automated Randomization
                            </h3>
                            <p className="text-text-secondary text-base font-normal leading-[26px]">
                                Implement flexible protocol designs with built-in randomization engines. Reduce errors and save time with intelligent automation.
                            </p>
                        </div>
                        {/* Decorative Corner */}
                        <div className="absolute right-0 top-0 w-[128px] h-[128px] rounded-tr-[24px] rounded-bl-[999px]"
                            style={{ background: 'linear-gradient(135deg, rgba(177, 191, 232, 0.2) 0%, rgba(0, 0, 0, 0) 100%)' }}></div>
                    </div>

                    {/* Card 6: End-to-End Autonomy */}
                    <div className="w-[360px] max-lg:w-full h-[358px] max-md:h-auto bg-bg-muted rounded-[24px] relative overflow-hidden transition-all hover:shadow-lg outline outline-2 outline-brand-light -outline-offset-2">
                        <div className="absolute max-md:static left-9 top-9 w-[288px] max-lg:w-auto p-9 max-md:p-6">
                            {/* Icon */}
                            <div className="w-[48px] h-[48px] mb-4 relative overflow-hidden flex items-center justify-center text-brand-light">
                                <IconAutonomy className="w-10 h-10" />
                            </div>
                            <h3 className="text-brand-light text-2xl font-bold leading-[34px] mb-4">
                                End-to-End Autonomy
                            </h3>
                            <p className="text-text-secondary text-base font-normal leading-[26px]">
                                Experience complete control with advanced configurations, customizable workflows, and powerful integration capabilities.
                            </p>
                        </div>
                        {/* Decorative Corner */}
                        <div className="absolute right-0 top-0 w-[128px] h-[128px] rounded-tr-[24px] rounded-bl-[999px]"
                            style={{ background: 'linear-gradient(135deg, rgba(177, 191, 232, 0.2) 0%, rgba(0, 0, 0, 0) 100%)' }}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

