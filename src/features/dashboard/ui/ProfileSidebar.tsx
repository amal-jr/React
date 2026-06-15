'use client';

import React from 'react';
import Link from 'next/link';
import { IdentityIcon, SecurityIcon, LogsIcon, PremiumIcon } from './icons/Icons';
import { useAuth } from "react-oidc-context";
import { useMyStudies } from "@/features/dashboard";
import { useEffect, useState } from 'react';

interface ProfileSidebarProps {
    activeItem: 'identity' | 'security' | 'logs' | 'subscription' | undefined;
    isOpen?: boolean;
    onClose?: () => void;
}

export default function ProfileSidebar({ activeItem, isOpen, onClose }: ProfileSidebarProps) {
    const auth = useAuth();
    const { data: myStudies } = useMyStudies();
    const [userProfile, setUserProfile] = useState<any>(null);

    useEffect(() => {
        const stored = sessionStorage.getItem('user_profile');
        if (stored) {
            try {
                setUserProfile(JSON.parse(stored));
            } catch (e) { }
        }
    }, [auth.isAuthenticated]);

    const studyCount = myStudies?.length || 0;
    const userName = userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : (auth.user?.profile?.name || 'User');
    const userInitial = userProfile?.firstName?.[0] || auth.user?.profile?.name?.[0] || 'U';

    const navItems = [
        {
            id: 'identity' as const,
            label: 'Identity & Profile',
            icon: IdentityIcon,
            href: '/dashboard/profile-settings'
        },
        {
            id: 'security' as const,
            label: 'Security & MFA',
            icon: SecurityIcon,
            href: '/dashboard/profile-settings/security'
        },
        {
            id: 'logs' as const,
            label: 'Access Logs',
            icon: LogsIcon,
            href: '/dashboard/profile-settings/logs'
        }
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[140] md:hidden animate-in fade-in duration-300"
                    onClick={onClose}
                />
            )}

            <div
                className={`w-[300px] flex-shrink-0 flex flex-col justify-between p-[2px] rounded-[24px] bg-gradient-to-b from-sidebar-start to-sidebar-end transition-all duration-300 z-[150]
                    ${isOpen ? 'fixed left-6 top-24 bottom-6 max-h-[85vh] w-[280px] translate-x-0 shadow-2xl' : 'max-md:-translate-x-[120%] max-md:fixed'}
                    md:relative md:min-h-[calc(100vh-130px)] md:translate-x-0
                `}
            >
                <div className="flex flex-col gap-px w-full">
                    {/* Top Profile Section */}
                    <div
                        className="w-full p-4 rounded-t-[22px] flex flex-col gap-[10px] bg-gradient-to-br from-transparent via-sidebar-border/10 to-sidebar-border/20 border-b border-sidebar-border"
                    >
                        <div className="flex items-center gap-[10px]">
                            {/* Profile Icon */}
                            <div
                                className="w-[46px] h-[46px] rounded-[16px] flex items-center justify-center border border-brand-light/30 bg-gradient-to-br from-brand-light/5 to-brand-light/20"
                            >
                                <span className="text-brand-light text-[16px] font-bold leading-[22px]">
                                    {userInitial}
                                </span>
                            </div>
                            <div className="flex flex-col gap-px">
                                <h2 className="text-sidebar-text text-[16px] font-bold leading-[22px] truncate max-w-[180px]">
                                    {userName}
                                </h2>
                                <p className="text-sidebar-muted text-[14px] font-normal leading-[20px]">
                                    {studyCount} own studies
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Menu */}
                    <div className="p-[10px] flex flex-col gap-1 w-full relative">
                        {navItems.map((item) => {
                            const isActive = activeItem === item.id;
                            const Icon = item.icon;

                            return (
                                <Link key={item.id} href={item.href} className="block w-full group">
                                    <div
                                        className={`relative w-full h-12 rounded-[12px] overflow-hidden flex items-center justify-between pl-4 pr-0 transition-all cursor-pointer ${isActive ? 'bg-gradient-to-l from-brand-light/20 via-brand-light/5 to-brand-light/10 border border-brand-light/20' : 'hover:bg-sidebar-border/20'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-5 h-5 flex items-center justify-center transition-colors ${isActive ? 'text-brand-light' : 'text-sidebar-muted group-hover:text-brand-light/70'}`}>
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className={`text-[14px] font-medium leading-[20px] transition-colors ${isActive ? 'text-brand-light' : 'text-sidebar-text group-hover:text-brand-light/70'}`}>
                                                {item.label}
                                            </span>
                                        </div>
                                        {isActive && (
                                            <div
                                                className="w-[2px] h-7 bg-brand-light blur-[2px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)]"
                                            ></div>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Subscription Details */}
                <div
                    className="mx-4 mb-4 p-4 rounded-[22px] flex flex-col gap-4 overflow-hidden bg-sidebar-border/10 border border-sidebar-border/20"
                >
                    <div className="flex items-center">
                        <span className="text-sidebar-muted text-[14px] font-normal leading-[20px]">Subscription Details:</span>
                    </div>

                    <div className="flex flex-col gap-[11px] relative">
                        <div className="flex items-center gap-2">
                            <div className="w-[22px] h-[22px] bg-brand-light rounded-[8px] flex items-center justify-center relative">
                                <PremiumIcon className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="text-sidebar-text text-[16px] font-semibold leading-[22px]">Premium</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="h-[24px] px-1.5 bg-sidebar-border/20 rounded-[8px] flex items-center gap-2">
                                <span className="text-sidebar-muted text-[13px] font-semibold leading-[20px]">Active Plan</span>
                            </div>
                            <Link href="/dashboard/manage-subscription?source=sidebar">
                                <span className="text-brand-light text-[14px] font-bold leading-[19px] cursor-pointer hover:underline">Manage</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
