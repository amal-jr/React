
import React from 'react';

// Reusing Check icon from Hero/Support sections or creating a local one
const IconCheckCircle = ({ className }: { className?: string }) => (
    <svg className={className} width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.75 12L10.58 14.83L16.25 9.17004" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const IconUser = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.16 10.87C12.06 10.86 11.94 10.86 11.83 10.87C9.45 10.79 7.56 8.84 7.56 6.44C7.56 3.99 9.54 2 12 2C14.45 2 16.44 3.99 16.44 6.44C16.43 8.84 14.54 10.79 12.16 10.87Z" stroke="#A6A6A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.16 14.56C4.74 16.18 4.74 18.82 7.16 20.43C9.91 22.27 14.42 22.27 17.17 20.43C19.59 18.81 19.59 16.17 17.17 14.56C14.43 12.73 9.92 12.73 7.16 14.56Z" stroke="#A6A6A6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const IconMail = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z" stroke="#A6A6A6" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 9L13.87 11.5C12.84 12.32 11.15 12.32 10.12 11.5L7 9" stroke="#A6A6A6" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function CTASection() {
    return (
        <section id="contact" className="relative w-full py-24 max-md:py-16 overflow-hidden scroll-mt-28 bg-brand-primary">
            {/* Background Particles (Responsive) */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
                <div className="absolute top-[10%] left-[5%] w-2 h-2 bg-white rounded-full animate-pulse" />
                <div className="absolute top-[20%] right-[10%] w-2 h-2 bg-white rounded-full" />
                <div className="absolute top-[40%] left-[15%] w-2 h-2 bg-white rounded-full opacity-50" />
                <div className="absolute bottom-[20%] right-[30%] w-2 h-2 bg-white rounded-full animate-bounce" />
                <div className="absolute bottom-[10%] left-[25%] w-2 h-2 bg-white rounded-full" />
                <div className="absolute top-[60%] right-[5%] w-2 h-2 bg-white rounded-full opacity-40" />
                <div className="absolute top-[80%] left-[40%] w-2 h-2 bg-white rounded-full" />
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 max-w-[1366px] mx-auto px-10 max-md:px-6 flex flex-col items-center">
                <div className="flex flex-col items-center gap-12 w-full max-w-[840px]">

                    {/* Heading Group */}
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="flex flex-col items-center gap-4">
                            <h2 className="text-white text-5xl max-md:text-3xl font-extrabold leading-tight">
                                Ready to Start Your Journey?
                            </h2>
                            <p className="text-white/80 text-lg font-medium leading-relaxed max-w-lg">
                                Transform your clinical trials today. Experience the most advanced EDC platform with a 14-day free trial.
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="w-full flex flex-col gap-8 bg-white/5 backdrop-blur-md p-10 max-md:p-6 rounded-[32px] border border-white/10 shadow-2xl">
                        {/* Name and Email Row */}
                        <div className="flex flex-col md:flex-row gap-6 w-full">
                            <div className="flex-1 flex flex-col gap-2">
                                <label className="text-white text-sm font-semibold ml-1">Full Name</label>
                                <div className="relative group">
                                    <div className="absolute left-[16px] top-1/2 -translate-y-1/2 pointer-events-none opacity-60 group-focus-within:opacity-100 transition-opacity">
                                        <IconUser />
                                    </div>
                                    <input
                                        type="text"
                                        className="w-full h-12 pl-12 pr-4 bg-white rounded-xl border-2 border-transparent focus:border-white/20 text-text-primary text-base font-medium outline-none transition-all placeholder:text-text-muted"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>
                            <div className="flex-1 flex flex-col gap-2">
                                <label className="text-white text-sm font-semibold ml-1">Email Address</label>
                                <div className="relative group">
                                    <div className="absolute left-[16px] top-1/2 -translate-y-1/2 pointer-events-none opacity-60 group-focus-within:opacity-100 transition-opacity">
                                        <IconMail />
                                    </div>
                                    <input
                                        type="email"
                                        className="w-full h-12 pl-12 pr-4 bg-white rounded-xl border-2 border-transparent focus:border-white/20 text-text-primary text-base font-medium outline-none transition-all placeholder:text-text-muted"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Comments Row */}
                        <div className="w-full flex flex-col gap-2">
                            <label className="text-white text-sm font-semibold ml-1">Your Comments</label>
                            <textarea
                                className="w-full min-h-[120px] px-4 py-3 bg-white rounded-xl border-2 border-transparent focus:border-white/20 text-text-primary text-base font-medium outline-none transition-all placeholder:text-text-muted resize-none"
                                placeholder="Tell us about your research needs..."
                            />
                        </div>

                        {/* Submit Button */}
                        <button className="w-full h-14 bg-white text-brand-primary rounded-xl font-bold text-lg shadow-xl shadow-black/10 hover:bg-gray-50 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                            Start Free Trial
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap justify-center items-center gap-8 max-md:gap-x-6 max-md:gap-y-4">
                        {['No credit card', '14-day free trial', 'Cancel anytime', 'Full features'].map((badge, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                                    <svg width="12" height="10" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span className="text-white/90 text-sm font-bold tracking-wide">{badge}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section >
    );
}
