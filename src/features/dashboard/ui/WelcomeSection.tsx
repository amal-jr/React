'use client';

import React from 'react';
import { SearchIcon, PremiumDiamondIcon } from './icons/Icons';

export default function WelcomeSection() {
    return (
        <div className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 max-md:mb-6 gap-6">
            {/* Left Side */}
            <div className="flex-1 flex flex-col gap-1.5">
                {/* Welcome Text Row */}
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                        <h1 className="text-text-primary text-2xl max-md:text-xl font-bold leading-tight">
                            Welcome Back,
                        </h1>
                        <span className="text-brand-dark text-2xl max-md:text-xl font-bold leading-tight">Admin</span>
                    </div>

                    {/* Premium Badge */}
                    <div
                        className="h-[34px] px-4 flex items-center gap-2 bg-brand-dark/10 rounded-full border border-brand-dark/30 shrink-0"
                    >
                        <div className="w-4 h-4 flex items-center justify-center">
                            <PremiumDiamondIcon className="w-full h-full text-brand-dark" />
                        </div>
                        <span className="text-brand-dark text-[14px] font-bold leading-none">
                            Premium
                        </span>
                    </div>
                </div>

                {/* Subtitle */}
                <p className="text-text-secondary text-base font-normal leading-normal">
                    Here's what's happening with your studies today
                </p>
            </div>

            {/* Right Side - Search Field */}
            <div className="lg:pt-1 lg:pb-1 w-full lg:w-auto">
                <SearchBox />
            </div>
        </div>
    );
}

function SearchBox() {
    const [isFocused, setIsFocused] = React.useState(false);

    return (
        <div
            className={`w-[356px] max-md:w-full relative rounded-2xl flex flex-col gap-2.5 transition-all duration-200 ${isFocused ? 'bg-bg-card shadow-cardScale' : 'bg-bg-muted/50'}`}
        >
            <div
                className={`w-full h-[54px] pt-[14px] pb-[14px] pl-14 pr-6 max-lg:p-[10px] overflow-hidden rounded-2xl flex items-center transition-all duration-200 border-2 ${isFocused ? 'border-brand-primary' : 'border-border-primary'}`}
            >
                <div className="w-[264px] max-md:w-full h-[19px] relative">
                    <input
                        type="text"
                        placeholder="Search anything..."
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        className="absolute left-0 top-[0.50px] w-full h-full bg-transparent border-none outline-none text-text-primary text-base font-normal placeholder:text-text-muted"
                        style={{ fontFamily: 'Public Sans, Inter, sans-serif' }}
                    />
                </div>
            </div>

            {/* Search Icon */}
            <div className="w-5 h-5 absolute left-5 top-[17px] flex items-center justify-center pointer-events-none">
                <SearchIcon
                    className={`w-full h-full transition-colors duration-200 ${isFocused ? 'text-text-primary' : 'text-text-muted'}`}
                />
            </div>
        </div>
    );
}
