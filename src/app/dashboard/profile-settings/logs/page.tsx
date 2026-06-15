'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import ProfileSidebar from '@/features/dashboard/ui/ProfileSidebar';

const MenuIcon = ({ className }: { className?: string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor">
        <path d="M4 6H20M4 12H20M4 18H20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Mock Data for Logs
const accessLogs = [
    {
        id: 1,
        action: 'Successful login',
        device: 'Chrome | macOS • 192.168.1.45',
        date: '2 hours ago',
        status: 'success'
    },
    {
        id: 2,
        action: 'Password changed',
        device: 'Chrome | macOS • 192.168.1.45',
        date: '3 days ago',
        status: 'success'
    },
    {
        id: 3,
        action: 'Failed login attempt',
        device: 'Chrome | macOS • 192.168.1.45',
        date: '1 week ago',
        status: 'failed'
    },
    {
        id: 4,
        action: 'Profile updated',
        device: 'Chrome | macOS • 192.168.1.45',
        date: 'May 20, 2024',
        status: 'success'
    },
    {
        id: 5,
        action: 'Two-factor enabled',
        device: 'Chrome | macOS • 192.168.1.45',
        date: 'May 16, 2024',
        status: 'success'
    }
];

export default function AccessLogsPage() {
    const router = useRouter();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    // Stats calculation
    const totalLogs = accessLogs.length;
    const successCount = accessLogs.filter(log => log.status === 'success').length;
    const failedCount = accessLogs.filter(log => log.status === 'failed').length;

    return (
        <div className="min-h-screen bg-bg-page font-inter relative overflow-x-hidden transition-colors duration-300">
            {/* Background Glows */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[69px] left-[338px] w-[288px] h-[288px] bg-brand-primary/[0.06] rounded-full blur-[64px]"></div>
                <div className="absolute top-[262px] left-[26px] w-[384px] h-[384px] bg-brand-primary/[0.08] rounded-full blur-[64px]"></div>
                <div className="absolute top-[100px] right-[25px] w-[600px] h-[600px] bg-gradient-to-r from-brand-light/[0.08] to-brand-primary/[0.05] rounded-full blur-[64px]"></div>
            </div>

            <div className="relative z-[110] border-b border-white/20 dark:border-b-0 bg-white/70 dark:bg-bg-muted/80 backdrop-blur-[20px]">
                <DashboardHeader variant="back" backUrl="/dashboard" backText="Back to Dashboard" />
            </div>

            <main className="relative z-10 mx-auto px-10 max-md:px-6 py-10 pt-[20px]">
                <div className="flex gap-10 items-start">
                    {/* Reusable Sidebar */}
                    <div className="shrink-0">
                        <ProfileSidebar
                            activeItem="logs"
                            isOpen={isSidebarOpen}
                            onClose={() => setIsSidebarOpen(false)}
                        />
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 flex flex-col gap-10">

                        {/* Header Stats area */}
                        <div className="flex flex-col gap-8">
                            <div className="flex items-center justify-between w-full max-sm:flex-col max-sm:items-start max-sm:gap-6">
                                <div className="flex gap-4 items-center">
                                    <button
                                        onClick={() => router.push('/dashboard/profile-settings/security')}
                                        className="bg-bg-card dark:bg-bg-muted border border-border-primary dark:border-white/10 w-12 h-12 rounded-xl flex items-center justify-center hover:bg-gray-50 dark:hover:bg-white/5 transition-colors shadow-sm"
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted" />
                                        </svg>
                                    </button>
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center justify-between w-full">
                                            <h1 className="text-text-primary text-[24px] font-bold leading-[34px]">Access Logs</h1>
                                            <button
                                                className="md:hidden p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors"
                                                onClick={() => setIsSidebarOpen(true)}
                                            >
                                                <MenuIcon className="w-6 h-6" />
                                            </button>
                                        </div>
                                        <p className="text-text-secondary text-sm">Review your recent account activity and access history.</p>
                                    </div>
                                </div>
                                <button className="h-11 px-5 max-sm:w-full rounded-2xl bg-bg-card dark:bg-bg-muted border border-border-primary dark:border-white/10 text-text-primary text-[14px] font-bold shadow-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                    Export HIPAA Audit
                                </button>
                            </div>

                            {/* Stats Grid */}
                            <div className="p-2 bg-bg-muted dark:bg-bg-card shadow-card rounded-[24px] border-2 border-white dark:border-white/5 flex max-md:flex-col items-stretch gap-3">
                                <div className="flex-1 min-h-[104px] bg-bg-card dark:bg-bg-muted rounded-2xl border border-border-primary dark:border-white/5 p-5 flex flex-col justify-center">
                                    <span className="text-text-primary text-[32px] font-semibold leading-none">{totalLogs}</span>
                                    <span className="text-text-secondary text-sm mt-2">Total Activity</span>
                                </div>
                                <div className="flex-1 min-h-[104px] bg-success/5 dark:bg-success/10 rounded-2xl border border-success/20 p-5 flex flex-col justify-center">
                                    <span className="text-success text-[32px] font-semibold leading-none">{successCount}</span>
                                    <span className="text-success/80 text-sm mt-2">Successful Actions</span>
                                </div>
                                <div className="flex-1 min-h-[104px] bg-error/5 dark:bg-error/10 rounded-2xl border border-error/20 p-5 flex flex-col justify-center">
                                    <span className="text-error text-[32px] font-semibold leading-none">{failedCount}</span>
                                    <span className="text-error/80 text-sm mt-2">Failed Attempts</span>
                                </div>
                            </div>
                        </div>

                        {/* Logs Table Area */}
                        <div className="w-full bg-bg-card dark:bg-bg-card/40 shadow-card rounded-[24px] border-[4px] border-white dark:border-white/5 flex flex-col overflow-hidden">
                            <div className="w-full flex flex-col">
                                {/* Table Header */}
                                <div className="hidden md:grid grid-cols-[1.5fr_1.5fr_1fr_1fr] px-8 py-5 border-b border-border-primary dark:border-white/5">
                                    <span className="text-text-muted text-[13px] font-semibold uppercase tracking-wider">Action</span>
                                    <span className="text-text-muted text-[13px] font-semibold uppercase tracking-wider">Device & IP</span>
                                    <span className="text-text-muted text-[13px] font-semibold uppercase tracking-wider">Status</span>
                                    <span className="text-text-muted text-[13px] font-semibold uppercase tracking-wider text-right">Date</span>
                                </div>
                                {/* Tables Rows */}
                                <div className="flex flex-col">
                                    {accessLogs.map((log, i) => (
                                        <div
                                            key={log.id}
                                            className="flex flex-col md:grid md:grid-cols-[1.5fr_1.5fr_1fr_1fr] px-6 md:px-8 py-5 items-start md:items-center border-b border-border-primary dark:border-white/5 last:border-0 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors group cursor-pointer relative"
                                        >
                                            <div className="flex flex-col gap-1 mb-3 md:mb-0">
                                                <span className="text-text-primary text-[15px] font-bold group-hover:text-brand-primary transition-colors">{log.action}</span>
                                                <span className="text-text-secondary text-[13px] font-medium md:hidden">{log.date}</span>
                                            </div>
                                            <span className="text-text-secondary text-sm font-medium mb-3 md:mb-0">{log.device}</span>
                                            <div className="flex mb-2 md:mb-0">
                                                <div
                                                    className={`h-7 px-3 rounded-lg flex items-center justify-center border transition-colors ${log.status === 'success'
                                                        ? 'bg-success/10 border-success/20 text-success'
                                                        : 'bg-error/10 border-error/20 text-error'
                                                        }`}
                                                >
                                                    <span className="text-[13px] font-bold uppercase tracking-tight">{log.status}</span>
                                                </div>
                                            </div>
                                            <span className="hidden md:block text-text-muted text-[14px] font-medium text-right">{log.date}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
