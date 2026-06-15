'use client';

import React from 'react';
import Link from 'next/link';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import { KeyIcon, ShieldIcon, ClockIcon, CheckIcon } from '@/features/dashboard/ui/icons/Icons';
import ProfileSidebar from '@/features/dashboard/ui/ProfileSidebar';
import { useUserById } from '@/features/dashboard';
import { useAuth } from "react-oidc-context";

const MenuIcon = ({ className }: { className?: string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor">
        <path d="M4 6H20M4 12H20M4 18H20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function SecurityPage() {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';
    const { data: user } = useUserById(userId);
    const is2FAEnabled = user?.twoFactorEnabled ?? false;
    const isEmailEnabled = user?.twoFAWithEmail ?? true; 
    const isSMSEnabled = user?.twoFAWithSMS ?? true;
    const isAuthenticatorEnabled = user?.twoFAWithAuthenticatorApp ?? false;

    return (
        <div className="min-h-screen bg-bg-page font-public-sans transition-colors duration-300">
            <div className="relative z-[500]">
                <DashboardHeader variant="back" backUrl="/dashboard" backText="Back to Dashboard" />
            </div>

            <main className="mx-auto px-[40px] max-md:px-6 py-10 pt-[20px]">
                <div className="flex gap-5 items-start">
                    {/* Reusable Sidebar */}
                    <ProfileSidebar
                        activeItem="security"
                        isOpen={isSidebarOpen}
                        onClose={() => setIsSidebarOpen(false)}
                    />

                    {/* Main Content Area */}
                    <div
                        className="flex-1 rounded-[24px] p-[28px] max-md:p-5 flex flex-col gap-[28px] overflow-hidden bg-bg-muted dark:bg-bg-card shadow-card outline outline-4 outline-bg-card dark:outline-bg-muted -outline-offset-4"
                    >
                        {/* Header Section */}
                        <div className="flex flex-col gap-1 w-full relative">
                            <div className="flex items-center justify-between w-full">
                                <h1 className="text-text-primary text-[24px] font-bold leading-[34px] font-[family-name:var(--font-inter)]">Security & MFA</h1>
                                <button
                                    className="md:hidden p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors"
                                    onClick={() => setIsSidebarOpen(true)}
                                >
                                    <MenuIcon className="w-6 h-6" />
                                </button>
                            </div>
                            <p className="text-text-secondary text-[16px] font-normal leading-[26px] font-[family-name:var(--font-inter)]">Configure multi-factor authentication and security settings.</p>
                        </div>

                        {/* Security Options Grid */}
                        <div className="flex flex-col gap-2 w-full">

                            {/* Password Management */}
                            <div className="self-stretch p-6 bg-bg-card/50 dark:bg-bg-muted rounded-[16px] border border-border-primary dark:border-white/5 flex flex-col gap-[10px] overflow-hidden">
                                <div className="self-stretch flex justify-between items-center max-md:flex-col max-md:items-start max-md:gap-4">
                                    <div className="flex items-center gap-[16px]">
                                        <div
                                            className="w-[46px] h-[46px] rounded-[16px] flex items-center justify-center outline outline-1 outline-offset-[-1px]"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(54, 151, 106, 0.00) 0%, rgba(54, 151, 106, 0.20) 100%)',
                                                outlineColor: 'rgba(127, 182, 157, 0.30)'
                                            }}
                                        >
                                            <div className="w-6 h-6 flex items-center justify-center text-[#70AE92]">
                                                {/* Replicating the Key/Password icon from Figma */}
                                                <KeyIcon className="w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-0.5">
                                            <h3 className="text-text-primary text-[16px] font-bold leading-[22px] font-[family-name:var(--font-inter)]">Password Management</h3>
                                            <p className="text-text-secondary text-[14px] font-normal leading-[20px] font-[family-name:var(--font-inter)]">Change your password and manage password policies</p>
                                        </div>
                                    </div>
                                    <Link
                                        href="/dashboard/profile-settings/security/change-password"
                                        className="h-[48px] px-[19px] py-[12px] bg-bg-card dark:bg-bg-card/40 border border-border-primary dark:border-white/10 rounded-[16px] flex items-center justify-center gap-[10px] hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                                    >
                                        <span className="text-text-primary text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">Change Password</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Two-Factor Authentication */}
                            <div className="self-stretch p-6 bg-bg-card/50 dark:bg-[#242A35]/50 rounded-[16px] border border-border-primary dark:border-white/5 flex flex-col gap-[10px] overflow-hidden">
                                <div className="self-stretch flex justify-between items-start max-md:flex-col max-md:gap-4">
                                    <div className="flex gap-[16px] items-start grow">
                                        <div
                                            className="w-[46px] h-[46px] rounded-[16px] flex items-center justify-center outline outline-1 outline-offset-[-1px] flex-shrink-0"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(236, 137, 83, 0.00) 0%, rgba(236, 137, 83, 0.20) 100%)',
                                                outlineColor: 'rgba(236, 137, 83, 0.30)'
                                            }}
                                        >
                                            <div className="w-6 h-6 flex items-center justify-center text-[#E29165]">
                                                <ShieldIcon className="w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-0.5 grow">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h3 className="text-text-primary text-[16px] font-bold leading-[22px] font-[family-name:var(--font-inter)]">Two-Factor Authentication</h3>
                                                <div className={`h-[26px] px-2 ${is2FAEnabled ? 'bg-success/10' : 'bg-gray-100 dark:bg-white/5'} rounded-[8px] flex items-center justify-center`}>
                                                    <span className={`${is2FAEnabled ? 'text-success' : 'text-text-muted'} text-[14px] font-medium leading-[20px] font-[family-name:var(--font-inter)]`}>
                                                        {is2FAEnabled ? 'Enabled' : 'Disabled'}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-text-secondary text-[14px] font-normal leading-[20px] font-[family-name:var(--font-inter)]">Add an extra layer of security to your account</p>

                                            {/* 2FA Sub-methods */}
                                            <div className="mt-2 flex items-center gap-4 flex-wrap">
                                                <div className={`flex items-center gap-1 py-1 ${isEmailEnabled ? 'text-text-muted' : 'text-text-muted/50'}`}>
                                                    {isEmailEnabled ? (
                                                        <CheckIcon className="w-3.5 h-3.5" />
                                                    ) : (
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
                                                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                    <span className="text-[14px] font-medium leading-[20px] font-[family-name:var(--font-inter)]">Email OTP</span>
                                                </div>
                                                <div className={`flex items-center gap-1 py-1 ${isSMSEnabled ? 'text-text-muted' : 'text-text-muted/50'}`}>
                                                    {isSMSEnabled ? (
                                                        <CheckIcon className="w-3.5 h-3.5" />
                                                    ) : (
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
                                                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                    <span className="text-[14px] font-medium leading-[20px] font-[family-name:var(--font-inter)]">SMS OTP</span>
                                                </div>
                                                <div className={`flex items-center gap-1 py-1 ${isAuthenticatorEnabled ? 'text-text-muted' : 'text-text-muted/50'}`}>
                                                    {isAuthenticatorEnabled ? (
                                                        <CheckIcon className="w-3.5 h-3.5" />
                                                    ) : (
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
                                                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                    <span className="text-[14px] font-medium leading-[20px] font-[family-name:var(--font-inter)]">Authenticator</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <Link
                                        href="/dashboard/profile-settings/security/two-factor"
                                        className="h-[48px] px-[19px] py-[12px] bg-bg-card dark:bg-bg-card/40 border border-border-primary dark:border-white/10 rounded-[16px] flex items-center justify-center gap-[10px] hover:bg-gray-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
                                    >
                                        <span className="text-text-primary text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">Manage</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Active Sessions */}
                            <div className="self-stretch p-6 bg-bg-card/50 dark:bg-[#242A35]/50 rounded-[16px] border border-border-primary dark:border-white/5 flex flex-col gap-[10px] overflow-hidden">
                                <div className="self-stretch flex justify-between items-center max-md:flex-col max-md:items-start max-md:gap-4">
                                    <div className="flex items-center gap-[16px]">
                                        <div
                                            className="w-[46px] h-[46px] rounded-[16px] flex items-center justify-center outline outline-1 outline-offset-[-1px]"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(144, 144, 144, 0.00) 0%, rgba(144, 144, 144, 0.20) 100%)',
                                                outlineColor: 'rgba(144, 144, 144, 0.30)'
                                            }}
                                        >
                                            <div className="w-6 h-6 flex items-center justify-center text-[#909090]">
                                                <ClockIcon className="w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-0.5">
                                            <h3 className="text-text-primary text-[16px] font-bold leading-[22px] font-[family-name:var(--font-inter)]">Active Sessions</h3>
                                            <p className="text-text-secondary text-[14px] font-normal leading-[20px] font-[family-name:var(--font-inter)]">Manage your active login sessions</p>
                                        </div>
                                    </div>
                                    <Link
                                        href="/dashboard/profile-settings/logs"
                                        className="h-[48px] px-[19px] py-[12px] bg-bg-card dark:bg-bg-card/40 border border-border-primary dark:border-white/10 rounded-[16px] flex items-center justify-center gap-[10px] hover:bg-gray-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap"
                                    >
                                        <span className="text-text-primary text-[14px] font-bold leading-[19px] font-[family-name:var(--font-inter)]">View Sessions</span>
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
