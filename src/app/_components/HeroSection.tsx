'use client';

import React from 'react';
import { Target, Users, Activity, Clock } from 'lucide-react';

export default function HeroSection() {
    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="pt-40 pb-20 px-10 max-md:px-6 bg-white relative overflow-hidden">
            {/* Background Blurs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[5%] left-[5%] w-[30%] aspect-square bg-[rgba(55,132,106,0.1)] rounded-full blur-[100px] max-md:blur-[60px]" />
                <div className="absolute top-[30%] right-[5%] w-[30%] aspect-square bg-[rgba(74,122,100,0.1)] rounded-full blur-[100px] max-md:blur-[60px]" />
                <div className="absolute top-[40%] left-[30%] w-[20%] aspect-square bg-[rgba(29,107,66,0.1)] rounded-full blur-[100px] max-md:blur-[60px]" />
            </div>

            <div className="max-w-[1366px] mx-auto relative z-10 flex flex-col items-center">

                {/* Hero Headings */}
                <div className="flex flex-col items-center gap-2 mb-10 text-center max-w-[862px]">
                    <h1 className="text-[56px] max-md:text-[36px] font-extrabold leading-[60px] max-md:leading-[42px] text-brand-dark">
                        Streamline Your
                    </h1>
                    <div className="relative">
                        <div className="absolute inset-0 bg-[#597A99] opacity-25 blur-[40px] rounded-full transform scale-110" />
                        <h1 className="relative text-[56px] max-md:text-[36px] font-extrabold leading-[60px] max-md:leading-[42px] text-brand-primary">
                            Clinical Trial Data Management
                        </h1>
                    </div>
                </div>

                {/* Subtext */}
                <div className="text-center mb-10 max-w-[700px]">
                    <span className="text-[20px] leading-[32px] font-medium text-[#364153]">The most </span>
                    <span className="text-[20px] leading-[24px] font-bold text-brand-primary">innovative</span>
                    <span className="text-[20px] leading-[32px] font-medium text-[#364153]"> EDC platform that makes </span>
                    <br className="max-md:hidden" />
                    <span className="text-[20px] leading-[24px] font-bold text-brand-primary">clinical research </span>
                    <span className="text-[20px] leading-[32px] font-medium text-[#364153]">feel like magic</span>
                </div>

                {/* Buttons */}
                <div className="flex max-md:flex-col gap-3 justify-center items-center mb-[156px] max-md:mb-20">
                    <button
                        onClick={scrollToContact}
                        className="px-9 py-5 rounded-[16px] font-semibold text-lg text-white flex items-center justify-center gap-2.5 transition-transform hover:scale-105"
                        style={{ background: 'linear-gradient(208deg, #597A99 0%, #143656 100%)' }}
                    >
                        Start Free Trial
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button
                        onClick={() => window.open('https://demo.edc.com', '_blank')}
                        className="px-9 py-5 rounded-[16px] font-semibold text-lg text-[#242A35] flex items-center justify-center gap-2.5 bg-white border-[1.5px] border-[#DEDEDE] hover:bg-gray-50 transition-colors"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="11" cy="11" r="7" stroke="#242A35" strokeWidth="2" />
                            <path d="M20 20L17 17" stroke="#242A35" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        Explore Features
                    </button>
                </div>

                {/* Star Overlay */}
                <div className="absolute right-[250px] top-[47px] max-lg:hidden">
                    <div className="w-[55px] h-[55px] relative">
                        <svg width="55" height="55" viewBox="0 0 55 55" fill="none">
                            <path d="M27.5 0L30 25L55 27.5L30 30L27.5 55L25 30L0 27.5L25 25L27.5 0Z" fill="#DEDEDE" opacity="0.5" />
                        </svg>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="w-full grid grid-cols-4 max-lg:grid-cols-2 max-md:grid-cols-1 gap-6">
                    {/* Active Studies */}
                    <div className="bg-white rounded-[24px] p-8 pb-10 flex flex-col items-center shadow-[0px_8px_10px_-6px_rgba(0,0,0,0.1),0px_20px_25px_-5px_rgba(0,0,0,0.1)] outline outline-2 outline-[#F0F0F0] -outline-offset-2">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-md relative overflow-hidden"
                            style={{ background: 'linear-gradient(227deg, rgb(177, 191, 232) 0%, rgb(89, 122, 153) 100%)' }}>
                            <Target className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-[40px] font-bold leading-[44px] text-[#B1BFE8] mb-2">500+</div>
                        <div className="text-[16px] font-medium text-[#242A35]">Active Studies</div>
                    </div>

                    {/* Patients Enrolled */}
                    <div className="bg-white rounded-[24px] p-8 pb-10 flex flex-col items-center shadow-[0px_8px_10px_-6px_rgba(0,0,0,0.1),0px_20px_25px_-5px_rgba(0,0,0,0.1)] outline outline-2 outline-[#F0F0F0] -outline-offset-2">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-md relative overflow-hidden"
                            style={{ background: 'linear-gradient(227deg, rgb(177, 191, 232) 0%, rgb(89, 122, 153) 100%)' }}>
                            <Users className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-[40px] font-bold leading-[44px] text-[#B1BFE8] mb-2">50K</div>
                        <div className="text-[16px] font-medium text-[#242A35]">Patient Enrolled</div>
                    </div>

                    {/* Uptime SLA */}
                    <div className="bg-white rounded-[24px] p-8 pb-10 flex flex-col items-center shadow-[0px_8px_10px_-6px_rgba(0,0,0,0.1),0px_20px_25px_-5px_rgba(0,0,0,0.1)] outline outline-2 outline-[#F0F0F0] -outline-offset-2">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                            style={{ background: 'linear-gradient(227deg, rgb(177, 191, 232) 0%, rgb(89, 122, 153) 100%)' }}>
                            <Activity className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-[40px] font-bold leading-[44px] text-[#B1BFE8] mb-2">99.9%</div>
                        <div className="text-[16px] font-medium text-[#242A35]">Uptime SLA</div>
                    </div>

                    {/* Customer Support */}
                    <div className="bg-white rounded-[24px] p-8 pb-10 flex flex-col items-center shadow-[0px_8px_10px_-6px_rgba(0,0,0,0.1),0px_20px_25px_-5px_rgba(0,0,0,0.1)] outline outline-2 outline-[#F0F0F0] -outline-offset-2">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                            style={{ background: 'linear-gradient(227deg, rgb(177, 191, 232) 0%, rgb(89, 122, 153) 100%)' }}>
                            <Clock className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-[40px] font-bold leading-[44px] text-[#B1BFE8] mb-2">24/7</div>
                        <div className="text-[16px] font-medium text-[#242A35]">Customer Support</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
