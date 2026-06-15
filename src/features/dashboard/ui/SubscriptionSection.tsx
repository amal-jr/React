'use client';

import Image from 'next/image';
import React from 'react';
import { CheckIcon, DownloadIcon, ArrowRightIcon, CalendarIcon } from './icons/Icons';
import { useSubscription } from '@/features/dashboard';

export default function SubscriptionSection() {
    const { data: subscription, isLoading } = useSubscription();

    return (
        <div className="ml-[20px] mr-[20px] max-md:mx-0 relative rounded-[24px] overflow-hidden mb-10 p-5 max-md:p-4 flex flex-col gap-[20px] bg-gradient-to-br from-gray-800 to-gray-950 shadow-card border border-white/5"
        >
            {/* Section Header */}
            <div className="flex items-center gap-2 py-3 px-5 max-md:px-2">
                <div className="w-1.5 h-1.5 bg-text-muted"></div>
                <p className="text-text-muted text-[14px] font-semibold leading-[25px] uppercase">
                    Subscription & Billing
                </p>
            </div>

            {/* Main Content */}
            <div className="w-full flex flex-col lg:flex-row gap-5 px-5 pb-5 max-md:px-0 max-md:pb-0">
                {/* Premium Card */}
                <div className="w-full lg:w-[407px] h-[234px] max-md:h-auto relative rounded-[24px] overflow-hidden flex-shrink-0 bg-white/5 border border-white/10"
                >
                    {/* Glow Effect */}
                    <div
                        className="w-32 h-32 absolute left-[279px] top-0 opacity-20 rounded-[24px] bg-warning blur-[64px] shadow-[128px_128px_128px_rgba(255,255,255,0)]"
                    ></div>

                    {/* Card Content */}
                    <div className="absolute inset-0 max-md:static p-5 flex flex-col justify-between">
                        {/* Header Row */}
                        <div className="w-full flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                {/* Icon */}
                                <div className="relative w-[44px] h-[44px] bg-[#D08700] rounded-[12px] flex items-center justify-center">
                                    <div className="relative w-[28px] h-[28px]">
                                        <Image
                                            src="/images/dashboard/icon-subscription.svg"
                                            alt="Premium"
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                </div>
                                <p className="text-white text-2xl font-bold leading-[34px]">
                                    {isLoading ? '...' : subscription?.plan || 'Premium'}
                                </p>
                            </div>
                            {/* Active Plan Badge */}
                            <div className="h-[26px] px-2 bg-[rgba(19,178,104,0.15)] rounded-lg flex items-center">
                                <p className="text-[#13B268] text-[14px] font-medium leading-5">
                                    Active Plan
                                </p>
                            </div>
                        </div>

                        {/* Pricing Row */}
                        <div className="w-full h-[50px] max-md:h-auto relative flex items-center max-md:items-start justify-between max-md:flex-col max-md:gap-4 max-md:mb-4">
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-300 text-[14px] font-medium leading-5">
                                    Pricing
                                </p>
                                <div className="flex items-center gap-1">
                                    <p className="text-gray-500 text-base font-normal leading-[26px]">$</p>
                                    <p className="text-warning text-xl font-bold leading-[22px]">
                                        {isLoading ? '...' : subscription?.pricing || '1,249.00'}
                                    </p>
                                    <p className="text-gray-500 text-base font-normal leading-[26px]">/mo</p>
                                </div>
                            </div>
                            {/* Upgrade Button */}
                            <button
                                className="h-12 px-[19px] py-3 rounded-2xl flex items-center justify-center gap-2.5 max-md:w-full bg-white/10 border border-white/20 hover:bg-white/20 transition-colors"
                            >
                                <p className="text-white text-[14px] font-bold leading-[19px] text-center">
                                    Upgrade Storage
                                </p>
                                <ArrowRightIcon className="w-[18px] h-[18px] text-white" />
                            </button>
                        </div>

                        {/* Next Invoice */}
                        <div className="flex items-center gap-1">
                            <CalendarIcon className="w-4 h-4 text-gray-400" />
                            <p className="text-gray-300 text-[14px] font-normal leading-5">
                                Next Invoice:
                            </p>
                            <p className="text-gray-300 text-[14px] font-normal leading-5">
                                {isLoading ? '...' : subscription?.nextInvoice || 'Jan 12 2026'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Transaction History */}
                <div className="flex-1 h-[234px] relative rounded-[24px] overflow-hidden flex flex-col bg-white/5 border border-white/10"
                >
                    {/* Title */}
                    <div className="px-5 pt-5 pb-4">
                        <p className="text-[#747474] text-[14px] font-semibold leading-[25px] uppercase">
                            Transaction History
                        </p>
                    </div>

                    {/* Table Container - Scrollable */}
                    <div className="flex-1 overflow-x-auto overflow-y-auto px-5 scrollbar-hide">
                        <div className="min-w-[700px] grid grid-cols-[130px_1fr_120px_100px_80px] gap-4">
                            {/* Headers */}
                            <div className="contents text-gray-500 text-[13px] font-semibold leading-[19px]">
                                <div className="pb-2">DATE</div>
                                <div className="pb-2">DESCRIPTION</div>
                                <div className="pb-2">AMOUNT</div>
                                <div className="pb-2">STATUS</div>
                                <div className="pb-2">INVOICE</div>
                            </div>

                            {/* Rows */}
                            {isLoading ? (
                                <>
                                    <div className="contents">
                                        <div className="py-3 h-[40px] bg-gray-700/20 animate-pulse rounded"></div>
                                        <div className="py-3 h-[40px] bg-gray-700/20 animate-pulse rounded"></div>
                                        <div className="py-3 h-[40px] bg-gray-700/20 animate-pulse rounded"></div>
                                        <div className="py-3 h-[40px] bg-gray-700/20 animate-pulse rounded"></div>
                                        <div className="py-3 h-[40px] bg-gray-700/20 animate-pulse rounded"></div>
                                    </div>
                                </>
                            ) : (
                                subscription?.transactions.map((transaction) => (
                                    <div key={transaction.id} className="contents group">
                                        <div className="py-3 text-gray-200 text-[13px] font-semibold leading-[19px]">
                                            {transaction.date}
                                        </div>
                                        <div className="py-3 text-gray-200 text-[13px] font-semibold leading-[19px]">
                                            {transaction.description}
                                        </div>
                                        <div className="py-3 text-gray-200 text-[13px] font-semibold leading-[19px]">
                                            {transaction.amount}
                                        </div>
                                        <div className="py-2">
                                            <div
                                                className="px-2 py-1 rounded-full inline-flex items-center gap-2 w-fit bg-success/10 border border-success/20"
                                            >
                                                <CheckIcon className="w-[14px] h-[14px] text-success" />
                                                <span className="text-success text-[14px] font-semibold leading-[19px]">
                                                    {transaction.status}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="py-2">
                                            <button
                                                className="w-[29px] h-[29px] rounded-[14px] flex items-center justify-center hover:bg-[#36976A]/20 transition-colors"
                                                style={{
                                                    background: 'rgba(54, 151, 106, 0.06)'
                                                }}
                                            >
                                                <DownloadIcon className="w-[11px] h-[11px] text-[#13B268]" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                    {/* Visual Scrollbar Indicator (Fixed position for aesthetics) */}
                    <div className="w-1 h-[107px] absolute right-2 top-[101px] bg-gray-500 rounded-[20px] opacity-20 hidden md:block"></div>
                </div>
            </div>
        </div>
    );
}
