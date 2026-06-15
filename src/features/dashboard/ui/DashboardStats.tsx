'use client';

import React from 'react';
import { cn } from '@/core/utils';
import Image from 'next/image';

// Helper for the multi-colored pie chart ring
const DonutChart = ({ 
    segments = [{ color: "#348DE1", percentage: 65 }, { color: "#DEDEDE", percentage: 20 }, { color: "#E65D53", percentage: 15 }], 
    size = 92,
    strokeWidth = 14,
    shadow = false,
    customShadow = ""
}: { 
    segments?: { color: string; percentage: number }[]; 
    size?: number;
    strokeWidth?: number;
    shadow?: boolean;
    customShadow?: string;
}) => {
    let currentOffset = 0;
    const radius = 40;
    const circumference = 2 * Math.PI * radius;

    return (
        <div 
            className={cn("relative flex items-center justify-center rounded-full", shadow && !customShadow && "shadow-blue")}
            style={{ width: size, height: size, boxShadow: customShadow }}
        >
            <svg width={size} height={size} viewBox="0 0 100 100" className="transform -rotate-90">
                {segments.map((segment, i) => {
                    const dashArray = (segment.percentage / 100) * circumference;
                    const dashOffset = (currentOffset / 100) * circumference;
                    currentOffset += segment.percentage;
                    return (
                        <circle
                            key={i}
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="transparent"
                            stroke={segment.color}
                            strokeWidth={strokeWidth}
                            strokeDasharray={`${dashArray} ${circumference}`}
                            strokeDashoffset={-dashOffset}
                            strokeLinecap="round"
                        />
                    );
                })}
            </svg>
        </div>
    );
};

const FolderIcon = () => (
    <div className="relative w-[48px] h-[42px]">
        <svg width="44" height="38" viewBox="0 0 34 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path 
                d="M6.8367 19.671L8.75191 15.9927C8.96012 15.5819 9.27683 15.2351 9.66816 14.9893C10.0595 14.7436 10.5107 14.6081 10.9735 14.5975H24.7119M24.7119 14.5975C25.1021 14.5968 25.4871 14.6849 25.8376 14.8551C26.1881 15.0252 26.4947 15.2729 26.7339 15.579C26.973 15.8852 27.1384 16.2417 27.2173 16.6212C27.2962 17.0008 27.2865 17.3932 27.1889 17.7684L25.2227 25.3786C25.0804 25.926 24.7582 26.4105 24.3071 26.7552C23.856 27.0999 23.302 27.285 22.7329 27.2812H4.2831C3.60584 27.2812 2.95632 27.0139 2.47743 26.5382C1.99853 26.0625 1.72949 25.4172 1.72949 24.7444V8.25562C1.72949 7.58283 1.99853 6.9376 2.47743 6.46187C2.95632 5.98614 3.60584 5.71887 4.2831 5.71887H9.26263C9.6897 5.71471 10.111 5.81703 10.488 6.01646C10.8649 6.21589 11.1855 6.50605 11.4204 6.86041L12.4546 8.38245C12.6872 8.7332 13.0037 9.0211 13.3759 9.22034C13.748 9.41958 14.1641 9.52392 14.5869 9.52399H22.1583C22.8356 9.52399 23.4851 9.79125 23.964 10.267C24.4429 10.7427 24.7119 11.3879 24.7119 12.0607V14.5975Z" 
                stroke="currentColor"
                className="text-[#747474] dark:text-white/60"
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
            />
            <rect x="22" width="12" height="12" rx="6" fill="#13B268" fillOpacity="0.15"/>
            <circle cx="28" cy="6" r="3" fill="#13B268"/>
        </svg>
    </div>
);

const UserIconGroup = () => (
    <div className="relative w-[48px] h-[42px]">
        <svg width="44" height="38" viewBox="0 0 29 31" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Folder Body */}
            <path 
                fillRule="evenodd" 
                clipRule="evenodd" 
                d="M7.64551 5.27832C8.14887 5.27477 8.64702 5.39189 9.09375 5.62207C9.54025 5.85225 9.92332 6.18864 10.2061 6.60156L11.1387 7.93848L11.1436 7.94531C11.2824 8.14936 11.4738 8.31976 11.7012 8.43848C11.9287 8.55713 12.1852 8.62001 12.4463 8.62012H13.6514C13.0398 9.04353 12.4776 9.53414 11.9766 10.083C11.6391 10.0318 11.3107 9.92704 11.0068 9.76855C10.566 9.53846 10.188 9.20474 9.9082 8.7959V8.79688L8.97559 7.45898L8.9707 7.45215C8.8304 7.24607 8.63667 7.07385 8.40625 6.95508C8.17577 6.83642 7.91604 6.77487 7.65234 6.77734H3.15527C2.73608 6.77745 2.33813 6.9389 2.04883 7.21875C1.76043 7.49791 1.60275 7.87197 1.60254 8.25586V22.7432C1.60258 23.1271 1.76055 23.501 2.04883 23.7803C2.33814 24.0602 2.73604 24.2216 3.15527 24.2217H12.71C13.381 24.8188 14.1322 25.3261 14.9473 25.7217H3.15527C2.35357 25.7216 1.57898 25.4131 1.00488 24.8574C0.430428 24.3009 0.102584 23.5407 0.102539 22.7432V8.25586C0.102748 7.45826 0.430257 6.69799 1.00488 6.1416C1.57898 5.58591 2.35358 5.27745 3.15527 5.27734H7.64551V5.27832ZM10.0986 13.0781C9.90515 13.5605 9.74873 14.0614 9.63184 14.5781H9.2041L8.99219 14.5967C8.7823 14.6292 8.5814 14.7029 8.40234 14.8125C8.16384 14.9585 7.9733 15.1627 7.84961 15.4004L7.8457 15.4072L6.11914 18.6387C5.92399 19.0039 5.46975 19.1422 5.10449 18.9473C4.73954 18.7519 4.60077 18.2968 4.7959 17.9316L6.52344 14.7002C6.77521 14.2197 7.15464 13.8165 7.61914 13.5322C8.0859 13.2466 8.6226 13.0905 9.1709 13.0781H10.0986Z" 
                fill="#13B268"
            />
            {/* Outer Circle */}
            <path 
                d="M19.1909 7.63892C24.1871 7.63892 28.2493 11.7298 28.2495 16.7913C28.2495 21.853 24.1873 25.9446 19.1909 25.9446C14.1947 25.9445 10.1324 21.8529 10.1324 16.7913C10.1326 11.7298 14.1949 7.63904 19.1909 7.63892Z" 
                stroke="#13B268" 
                strokeWidth="1.5"
            />
            {/* User Body/Shoulders */}
            <path 
                d="M23.6352 25.248V21.0319C23.6352 20.2865 23.3602 19.5715 22.8707 19.0444C22.3812 18.5173 21.7174 18.2212 21.0251 18.2212H17.1101C16.4178 18.2212 15.7539 18.5173 15.2645 19.0444C14.775 19.5715 14.5 20.2865 14.5 21.0319V25.248" 
                stroke="#13B268" 
                strokeWidth="1.5"
            />
            {/* User Head */}
            <path 
                d="M19.0675 11.9443C20.3998 11.9443 21.4796 13.0243 21.4796 14.3564C21.4796 15.6885 20.3997 16.7686 19.0675 16.7686C17.7353 16.7685 16.6554 15.6885 16.6554 14.3564C16.6554 13.0243 17.7353 11.9444 19.0675 11.9443Z" 
                stroke="#13B268" 
                strokeWidth="1.5"
            />
        </svg>
    </div>
);

const InvitedIcon = ({ variant = 'light' }: { variant?: 'light' | 'white' }) => {
    const iconColor = variant === 'white' ? "#FFFFFF" : "#348DE1";
    return (
        <div className="relative w-[48px] h-[42px]">
            <svg width="44" height="38" viewBox="0 0 29 31" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                {/* Folder Body */}
                <path 
                    d="M7.64551 5.27832C8.14887 5.27477 8.64702 5.39189 9.09375 5.62207C9.54025 5.85225 9.92332 6.18864 10.2061 6.60156L11.1387 7.93848L11.1436 7.94531C11.2824 8.14936 11.4738 8.31976 11.7012 8.43848C11.9287 8.55713 12.1852 8.62001 12.4463 8.62012H13.6514C13.0398 9.04353 12.4776 9.53414 11.9766 10.083C11.6391 10.0318 11.3107 9.92705 11.0068 9.76855C10.566 9.53846 10.188 9.20474 9.9082 8.7959V8.79688L8.97559 7.45898L8.9707 7.45215C8.8304 7.24607 8.63667 7.07385 8.40625 6.95508C8.17577 6.83642 7.91604 6.77487 7.65234 6.77734H3.15527C2.73609 6.77745 2.33813 6.9389 2.04883 7.21875C1.76043 7.49791 1.60275 7.87197 1.60254 8.25586V22.7432C1.60258 23.1271 1.76055 23.501 2.04883 23.7803C2.33814 24.0602 2.73604 24.2216 3.15527 24.2217H12.71C13.381 24.8188 14.1322 25.3261 14.9473 25.7217H3.15527C2.35357 25.7216 1.57898 25.4131 1.00488 24.8574C0.430428 24.3009 0.102584 23.5407 0.102539 22.7432V8.25586C0.102748 7.45826 0.430257 6.69799 1.00488 6.1416C1.57898 5.58591 2.35358 5.27745 3.15527 5.27734H7.64551V5.27832ZM10.0986 13.0781C9.90515 13.5605 9.74873 14.0614 9.63184 14.5781H9.2041L8.99219 14.5967C8.7823 14.6292 8.5814 14.7029 8.40234 14.8125C8.16384 14.9585 7.9733 15.1627 7.84961 15.4004L7.8457 15.4072L6.11914 18.6387C5.92399 19.0039 5.46975 19.1422 5.10449 18.9473C4.73954 18.7519 4.60077 18.2968 4.7959 17.9316L6.52344 14.7002C6.77521 14.2197 7.15464 13.8165 7.61914 13.5322C8.0859 13.2466 8.6226 13.0905 9.1709 13.0781H10.0986Z" 
                    fill={iconColor}
                />
                {/* Circle and Arrow */}
                <path 
                    d="M19.1909 7.63892C24.1871 7.63892 28.2493 11.7298 28.2495 16.7913C28.2495 21.853 24.1872 25.9446 19.1909 25.9446C14.1947 25.9445 10.1323 21.8529 10.1323 16.7913C10.1326 11.7298 14.1948 7.63904 19.1909 7.63892Z" 
                    stroke={iconColor} 
                    strokeWidth="1.5"
                />
                <path d="M20.6666 13L20.6666 22.3333" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M25.3334 17.6667L20.6667 22.3334L16 17.6667" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
    );
};

const GridIcon = () => (
    <div className="grid grid-cols-2 gap-[4px]">
        {[...Array(6)].map((_, i) => (
            <div key={i} className="w-[4px] h-[4px] bg-[#747474] rounded-[1px]" />
        ))}
    </div>
);

export default function DashboardStats() {
    return (
        <div className="flex gap-[16px] items-stretch px-[20px] w-full overflow-x-auto no-scrollbar py-4">
            
            {/* Card 1: Total Active Studies */}
            <div className="flex shrink-0 shadow-dashboard rounded-[20px] overflow-hidden bg-white/40 dark:bg-[#101624] border border-white dark:border-white/5 transition-colors">
                {/* Left Section */}
                <div className="flex flex-col items-start pl-[24px] pr-[16px] py-[32px] w-[320px] gap-[32px]">
                    <div className="flex items-start justify-between w-full">
                        <div className="flex flex-col gap-[32px] items-start w-[140px]">
                            <FolderIcon />
                            <div className="flex flex-col gap-[8px] items-start w-[180px]">
                                <div className="flex items-end w-full">
                                    <span className="text-[32px] font-bold leading-[34px] text-brand-primary font-inter">128</span>
                                </div>
                                <span className="text-[14px] font-normal leading-[16px] text-[#364153] dark:text-gray-3 font-inter whitespace-nowrap">Total Active Studies</span>
                            </div>
                        </div>
                        <div className="flex-shrink-0 mt-[10px] mr-[8px]">
                            <DonutChart 
                                customShadow="0px 12px 30px rgba(20.07, 26.72, 63.30, 0.80)" 
                                segments={[
                                    { color: "#E65D53", percentage: 10 },
                                    { color: "#348DE1", percentage: 75 },
                                    { color: "#DEDEDE", percentage: 15 }
                                ]} size={92} 
                            />
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="w-[1px] bg-transparent dark:bg-white/10 self-stretch my-[24px]" />

                {/* Right Section (Sub-stats) */}
                <div className="flex items-center pl-[24px] pr-[32px] py-[24px] shrink-0">
                    <div className="flex flex-col gap-[12px] items-start w-[148px]">
                        <div className="bg-[#E65D53]/12 border-[#E65D53]/30 dark:bg-[#E65D53]/15 border dark:border-[#E65D53]/30 flex flex-col gap-[4px] h-[72px] items-start justify-center px-[20px] rounded-[20px] w-full shadow-[0px_8.32px_13.31px_rgba(230,93,83,0.15)]">
                            <span className="text-[20px] font-bold leading-[24px] text-[#E65D53] font-inter">21</span>
                            <span className="text-[14px] font-normal leading-[16px] text-[#E65D53] font-inter">Deleted</span>
                        </div>
                        <div className="bg-white/40 border border-white dark:bg-[#101624] dark:border-white/5 flex flex-col gap-[4px] h-[72px] items-start justify-center px-[20px] rounded-[20px] w-full shadow-[0px_12px_16px_rgba(54,65,83,0.10)] dark:shadow-[0px_12px_30px_rgba(20.07,26.72,63.30,0.80)]">
                            <span className="text-[20px] font-bold leading-[24px] text-[#747474] dark:text-[#DEDEDE] font-inter">46</span>
                            <span className="text-[14px] font-normal leading-[16px] text-[#909090] dark:text-[#B9B9B9] font-inter">Archived</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Card 2: My Studies */}
            <div className="bg-[#13B268]/15 border border-white dark:bg-[#052C22] dark:border-white/5 flex flex-col p-[32px] rounded-[20px] shadow-dashboard min-w-[274px] flex-1 justify-between overflow-hidden">
                <div className="flex items-start justify-between w-full mb-[24px]">
                    <div className="flex gap-[16px] items-start">
                        <UserIconGroup />
                        <div className="flex flex-col gap-[4px] items-start">
                            <span className="text-[32px] font-bold leading-[34px] text-[#13B268] font-inter">58</span>
                            <span className="text-[14px] font-normal leading-[16px] text-[#364153] dark:text-white font-inter whitespace-nowrap">My Studies</span>
                        </div>
                    </div>
                    <div className="mt-[2px]">
                        <DonutChart 
                            customShadow="0px 3px 15px rgba(19, 178, 104, 0.20)"
                            segments={[
                                { color: "#13B268", percentage: 70 },
                                { color: "#DEDEDE", percentage: 20 },
                                { color: "#E65D53", percentage: 10 }
                            ]} size={58} strokeWidth={18} 
                        />
                    </div>
                </div>
                <div className="flex gap-[8px] w-full mt-auto">
                    <div className="bg-[#13B268]/8 dark:bg-[rgba(23,26,39,0.80)] border-transparent dark:border-white/5 border flex flex-1 gap-[4px] items-center justify-center py-[12px] rounded-[16px]">
                        <span className="text-[16px] font-semibold text-[#364153] dark:text-[#DEDEDE] font-inter">12</span>
                        <span className="text-[14px] font-normal text-[#364153] dark:text-[#B9B9B9] font-inter">Archived</span>
                    </div>
                    <div className="bg-[#E65D53]/12 border-transparent dark:bg-[#2D1616] border dark:border-white/5 flex flex-1 gap-[4px] items-center justify-center py-[12px] rounded-[16px]">
                        <span className="text-[16px] font-semibold text-[#E65D53] font-inter">04</span>
                        <span className="text-[14px] font-normal text-[#E65D53] font-inter">Deleted</span>
                    </div>
                </div>
            </div>

            {/* Card 3: Invited Studies */}
            <div className="bg-brand-primary border border-white dark:border-white/5 flex flex-col p-[32px] rounded-[20px] shadow-dashboard min-w-[274px] flex-1 justify-between overflow-hidden">
                <div className="flex items-start justify-between w-full mb-[24px]">
                    <div className="flex gap-[16px] items-start">
                        <InvitedIcon variant="white" />
                        <div className="flex flex-col gap-[4px] items-start">
                            <span className="text-[32px] font-bold leading-[34px] text-white font-inter">70</span>
                            <span className="text-[14px] font-normal leading-[16px] text-white font-inter whitespace-nowrap">Invited Studies</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-[8px] w-full mt-auto">
                    <div className="bg-white/8 dark:bg-white/15 border border-transparent dark:border-white/10 flex flex-1 gap-[4px] items-center justify-center py-[12px] rounded-[16px]">
                        <span className="text-[16px] font-semibold text-white font-inter">66</span>
                        <span className="text-[14px] dark:text-[12px] font-normal text-white dark:text-white/80 font-inter">Responded</span>
                    </div>
                    <div className="bg-[#242A35]/15 dark:bg-[#111827] border border-transparent dark:border-white/5 flex flex-1 gap-[4px] items-center justify-center py-[12px] rounded-[16px]">
                        <span className="text-[16px] font-semibold text-white font-inter">04</span>
                        <span className="text-[14px] font-normal text-white dark:text-gray-3 font-inter">Pending</span>
                    </div>
                </div>
            </div>

            {/* Card 4: Pending Approvals */}
            <div className="bg-white/40 dark:bg-[#14233D] border border-white dark:border-[#192A46] rounded-[20px] shadow-dashboard shrink-0 w-[184px] flex flex-col overflow-hidden">
                <div className="flex flex-col flex-1 p-[24px]">
                    <div className="flex items-start justify-between w-full">
                        <div className="flex flex-col gap-[8px] items-start">
                            <span className="text-[32px] font-bold leading-[30px] text-error font-inter mt-[4px]">20</span>
                            <div className="text-[14px] font-normal leading-[18px] text-[#364153] dark:text-gray-3 font-inter">
                                <p>Pending</p>
                                <p>Approvals</p>
                            </div>
                        </div>
                        <div className="mt-[4px]">
                            <DonutChart 
                                segments={[
                                    { color: "#13B268", percentage: 60 },
                                    { color: "#E65D53", percentage: 40 }
                                ]} size={42} strokeWidth={24} 
                            />
                        </div>
                    </div>
                </div>
                <div className="bg-[#13B268]/8 dark:bg-[#13B268]/15 flex gap-[8px] h-[64px] items-center justify-center mx-[4px] mb-[4px] rounded-b-[16px]">
                    <span className="text-[16px] font-bold text-success font-inter">46</span>
                    <span className="text-[14px] font-normal text-[#364153] dark:text-gray-5 font-inter">Approved</span>
                </div>
            </div>

            {/* Card 5: Grid Icon Box */}
            <div className="flex items-center self-center h-full">
                <div className="bg-white/8 outline outline-[1px] outline-[#747474]/15 dark:outline-transparent dark:bg-[#1E293B] border-none dark:border-white/10 h-[38px] w-[38px] rounded-[8px] flex items-center justify-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors shadow-[0px_12px_16px_rgba(54,65,83,0.10)] dark:shadow-dashboard">
                    <GridIcon />
                </div>
            </div>
        </div>
    );
}
