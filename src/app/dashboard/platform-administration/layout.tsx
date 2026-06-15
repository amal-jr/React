'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import {
    PlatformAdminIcon,
    StorageIcon,
    SecurityIcon,
    ConfigMenuIcon,
    ProfileIcon,
    LogsIcon,
    HomeIcon
} from '@/features/dashboard/ui/icons/Icons';

const menuItems = [
    { label: 'Portfolio Analysis', icon: PlatformAdminIcon, path: 'portfolio-analysis' },
    { label: 'Storage Governance', icon: StorageIcon, path: 'storage-governance' },
    { label: 'Auth Security', icon: SecurityIcon, path: 'auth-security' },
    { label: 'System Banding', icon: ConfigMenuIcon, path: 'system-banding' },
    { label: 'User Directory', icon: ProfileIcon, path: 'user-directory' },
    { label: 'System Audit Trial', icon: LogsIcon, path: 'system-audit-trial' }
];

const SidebarItem = ({ label, icon: Icon, active = false, onClick, collapsed = false }: { label: string; icon: any; active?: boolean; onClick: () => void; collapsed?: boolean }) => (
    <div
        onClick={onClick}
        className={`w-full h-[46px] rounded-[13px] flex items-center transition-all select-none cursor-pointer ${active ? 'shadow-lg' : 'hover:bg-black/5 dark:hover:bg-white/5'
            } ${collapsed ? 'justify-center' : 'pl-4 gap-4'}`}
        style={active ? { background: 'linear-gradient(223deg, #79BCFB 0%, #348DE1 100%)' } : {}}
    >
        <div className="w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0">
            <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-gray-2'}`} />
        </div>
        {!collapsed && (
            <span className={`text-[14px] font-bold leading-5 ${active ? 'text-white' : 'text-gray-2 dark:text-white'}`}>{label}</span>
        )}
    </div>
);

export default function PlatformAdministrationLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    return (
        <div className="h-screen font-inter flex flex-col bg-bg-page dark:bg-[#121A3B] overflow-hidden transition-colors duration-300">
            <DashboardHeader />

            {/* Mobile Sidebar Overlay */}
            {isMobileSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-[70] md:hidden cursor-pointer"
                    onClick={() => setIsMobileSidebarOpen(false)}
                />
            )}

            {/* Main layout: sidebar + content */}
            <div className="flex flex-1 min-h-0 overflow-hidden relative">

                <aside className={`
                    ${isSidebarCollapsed ? 'w-[80px]' : 'w-[280px]'} shrink-0 flex flex-col pt-2 pb-10 px-5 relative transition-all duration-300 z-20
                    max-md:fixed max-md:left-0 max-md:top-0 max-md:h-screen max-md:z-[80] max-md:shadow-2xl
                    ${isMobileSidebarOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'}
                    md:translate-x-0 bg-white/60 dark:bg-[#005A9C] backdrop-blur-[6px] h-full
                `}>
                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                        className="p-2 rounded-lg md:hidden mb-2 self-start"
                        style={{ color: '#909090' }}
                    >
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>

                    {/* Sidebar Menu Items */}
                    <div className="flex flex-col gap-1">
                        {/* Sidebar Header: Back to Home + Collapse Toggle */}
                        {!isSidebarCollapsed && (
                            <div className="flex items-center justify-between mb-4">
                                <div
                                    onClick={() => router.push('/dashboard')}
                                    className="flex-1 h-[46px] rounded-[13px] flex items-center pl-4 gap-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                                >
                                    <div className="w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0">
                                        <HomeIcon className="w-4 h-4 text-gray-2 dark:text-white group-hover:scale-110 transition-transform" />
                                    </div>
                                    <span className="text-[14px] font-bold text-gray-2 dark:text-white leading-5">Back to Home</span>
                                </div>
                                <div
                                    onClick={(e) => { e.stopPropagation(); setIsSidebarCollapsed(true); }}
                                    className="w-[44px] h-[44px] rounded-full flex items-center justify-center shrink-0 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                    <Image
                                        src="/images/dashboard/ShrinkArrow.svg"
                                        alt="Collapse"
                                        width={34}
                                        height={34}
                                        className="dark:brightness-0 dark:invert"
                                    />
                                </div>
                            </div>
                        )}

                        {menuItems.map((item) => (
                            <div key={item.label} className="relative group">
                                <SidebarItem
                                    label={item.label}
                                    icon={item.icon}
                                    active={pathname === `/dashboard/platform-administration/${item.path}`}
                                    onClick={() => {
                                        router.push(`/dashboard/platform-administration/${item.path}`);
                                        setIsMobileSidebarOpen(false);
                                    }}
                                    collapsed={isSidebarCollapsed}
                                />
                            </div>
                        ))}
                        {isSidebarCollapsed && (
                            <button
                                onClick={() => setIsSidebarCollapsed(false)}
                                className="w-full h-[46px] rounded-[13px] flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors mb-4"
                            >
                                <Image
                                    src="/images/dashboard/ShrinkArrow.svg"
                                    alt="Expand"
                                    width={34}
                                    height={34}
                                    className="rotate-180 dark:brightness-0 dark:invert"
                                />
                            </button>
                        )}
                    </div>
                </aside>

                {/* Content Section */}
                <section className="flex-1 flex flex-col min-w-0 px-8 py-5 overflow-y-auto bg-transparent dark:bg-[#0B0F19]">
                    {children}
                </section>
            </div>
        </div>
    );
}
