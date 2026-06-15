'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { logoIcon, logoText } from '@/ui/images/landing-images';
import { Search, ChevronDown, Bell, X, CheckCircle2, XCircle, Mail, Eye, Globe, HelpCircle, Settings, Sun, Moon, Monitor } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useAuth } from "react-oidc-context";
import { StorageIcon, ArrowRightIcon, ShieldIcon, ProfileIcon, SparklesIcon, LogoutIcon, ChevronLeftIcon, JobsIcon, TrashIcon } from './icons/Icons';
import LogoutModal from './LogoutModal';
import ToastNotification from '@/features/dashboard/ui/ToastNotification';
import { useAllJobs, useInvitations, useAcceptInvitation, useRejectInvitation, useApproveLogin, useRejectLogin } from '@/features/dashboard';
import { useNotifications } from '@/features/notifications';
import ConcurrentLoginModal from './ConcurrentLoginModal';
import { cn } from '@/core/utils';
import { authLogout } from '@/core/auth/authLogout';

// Theme icons are now imported from lucide-react

const RecycleBinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

interface DashboardHeaderProps {
    variant?: 'default' | 'back';
    backUrl?: string;
    backText?: string;
    showProfile?: boolean;
    showExtendedIcons?: boolean;
}

export default function DashboardHeader({ variant = 'default', backUrl, backText = 'Back to Study Details', showProfile = true, showExtendedIcons = false }: DashboardHeaderProps) {
    const router = useRouter();
    const { theme, resolvedTheme, setTheme } = useTheme();
    const auth = useAuth();
    const [mounted, setMounted] = React.useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const [userProfile, setUserProfile] = useState<any>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const notifRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { unreadCount, invitationCount, notifications, markAsRead, latestNotification, clearLatestNotification, concurrentAttempt, clearConcurrentAttempt, connection } = useNotifications();
    const { data: invitations, isLoading: invitationsLoading } = useInvitations();
    const { mutate: acceptInvitation } = useAcceptInvitation();
    const { mutate: rejectInvitation } = useRejectInvitation();
    const { mutate: approveLogin } = useApproveLogin();
    const { mutate: rejectLogin } = useRejectLogin();
    const [actioned, setActioned] = useState<Record<string, 'accepted' | 'rejected'>>({});

    // Close notification panel on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            if (notifRef.current && !notifRef.current.contains(target)) {
                setIsNotifOpen(false);
            }
            if (dropdownRef.current && !dropdownRef.current.contains(target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleAccept = (id: string) => {
        acceptInvitation(id, {
            onSuccess: () => setActioned(prev => ({ ...prev, [id]: 'accepted' })),
        });
    };

    const handleReject = (id: string) => {
        rejectInvitation(id, {
            onSuccess: () => setActioned(prev => ({ ...prev, [id]: 'rejected' })),
        });
    };

    const handleConcurrentDecision = async (accepted: boolean) => {
        const details = concurrentAttempt?.data || concurrentAttempt?.payload || concurrentAttempt;

        // Broad search for connection ID in the payload to handle different SignalR structures
        const targetConnectionId = details?.connectionId || details?.ConnectionId ||
            details?.targetConnectionId || details?.TargetConnectionId ||
            concurrentAttempt?.connectionId || concurrentAttempt?.ConnectionId;

        const currentConnectionId = connection?.connectionId;

        // We use the target ID if found, otherwise fall back to our current ID (the backend may use it to identify the session cluster)
        const connectionIdToUse = targetConnectionId || currentConnectionId;

        console.log(`[DashboardHeader] handleConcurrentDecision: ${accepted ? 'APPROVE' : 'REJECT'}`);
        console.log(`[DashboardHeader] Resolved CID: ${connectionIdToUse} (Target: ${targetConnectionId}, Current: ${currentConnectionId})`);

        if (!connectionIdToUse) {
            console.error("[DashboardHeader] No connectionId available for decision. Payload:", concurrentAttempt);
            clearConcurrentAttempt();
            return;
        }

        const mutation = accepted ? approveLogin : rejectLogin;

        mutation(connectionIdToUse, {
            onSuccess: () => {
                console.log(`[API] Login request ${accepted ? 'approved' : 'rejected'} successfully`);
                
                // Clear the modal first so React can settle its state
                clearConcurrentAttempt();

                if (accepted === true) {
                    console.log("[Auth] Concurrent login approved. Scheduling logout of current session...");
                    // Use setTimeout to let the current React call stack fully unwind before
                    // navigating away. Without this, calling authLogout() inside onSuccess
                    // can trigger a call stack overflow due to cascading state updates / re-renders.
                    setTimeout(() => {
                        authLogout();
                    }, 200);
                } else {
                    console.log("[Auth] Concurrent login rejected. Staying in current session.");
                }
            },
            onError: (err) => {
                console.error(`[API] Failed to ${accepted ? 'approve' : 'reject'} login request:`, err);
                clearConcurrentAttempt();
                
                // Even if the API call fails, if user intended to approve, still log out
                // so the second user's session can proceed (fail-safe).
                if (accepted === true) {
                    console.warn("[Auth] API error but proceeding with local logout as fail-safe.");
                    setTimeout(() => {
                        authLogout();
                    }, 200);
                }
            }
        });
    };

    useEffect(() => {
        setMounted(true);
        const stored = sessionStorage.getItem('user_profile');
        if (stored) {
            try {
                setUserProfile(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse user profile from session:", e);
            }
        }
    }, []);

    const isDark = mounted && resolvedTheme === 'dark';

    const handleBack = () => {
        router.push(backUrl || '/dashboard');
    };

    return (
        <>
            <header className="h-[70px] sticky top-0 z-[100] bg-white/70 dark:bg-[#0A0E1B]/70 backdrop-blur-[20px] dark:backdrop-blur-[10px] px-[20px] flex items-center justify-between border-b border-[#DEDEDE] dark:border-white/20 transition-colors">
                {/* Logo Section */}
                <div className="flex items-center cursor-pointer h-[32px] w-auto relative" onClick={() => router.push('/dashboard')}>
                    {variant === 'back' ? (
                        <button onClick={handleBack} className="flex items-center gap-2 group">
                            <ChevronLeftIcon className="w-5 h-5 text-text-muted group-hover:text-brand-primary transition-colors" />
                            <span className="text-text-primary text-base font-semibold font-inter">{backText}</span>
                        </button>
                    ) : (
                        <div className="flex items-center h-full">
                            <div className="w-[32px] h-[32px] relative flex-shrink-0">
                                <Image
                                    src="/images/dashboard/container/icon-logo.svg"
                                    alt="EDC-SOLVE Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                            <span className="text-text-header text-[22px] font-bold leading-none font-inter tracking-tight ml-2 whitespace-nowrap">EDC-SOLVE</span>
                        </div>
                    )}
                </div>

                {/* Navigation / Actions */}
                <div className="flex items-center justify-end gap-[16px] pr-[10px]">
                    {/* Icons Row */}
                    <div className="flex items-center gap-[4px]">

                        {showExtendedIcons && (
                            <div className="flex items-center gap-[4px] ml-[8px]">
                                <button className="w-[53px] h-[53px] flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                    <Eye className="w-[21px] h-[21px] text-[#B9B9B9] dark:text-[#B9B9B9]" />
                                </button>
                                <button className="w-[53px] h-[53px] flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                    <Globe className="w-[21px] h-[21px] text-[#B9B9B9] dark:text-[#B9B9B9]" />
                                </button>
                                <button className="w-[53px] h-[53px] flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                    <HelpCircle className="w-[21px] h-[21px] text-[#B9B9B9] dark:text-[#B9B9B9]" />
                                </button>
                                <button className="w-[53px] h-[53px] flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                    <Settings className="w-[21px] h-[21px] text-[#B9B9B9] dark:text-[#B9B9B9]" />
                                </button>
                            </div>
                        )}

                        {/* Notifications Bell */}
                        <div className="relative ml-[4px]" ref={notifRef}>
                            <button
                                id="notif-bell-btn"
                                onClick={() => setIsNotifOpen(o => !o)}
                                className="relative flex items-center justify-center w-[53px] h-[53px] hover:bg-black/5 dark:bg-[#0A0E1B] dark:hover:bg-white/5 rounded-full cursor-pointer transition-colors"
                            >
                                <Bell className="w-[20px] h-[20px] text-[#B9B9B9] dark:text-[#A0AAB8]" strokeWidth={2} />
                                {unreadCount > 0 && (
                                    <span className="absolute top-[6px] right-[6px] min-w-[16px] h-[16px] px-[3px] bg-[#E65D53] rounded-full border-2 border-bg-page flex items-center justify-center">
                                        <span className="text-white text-[9px] font-bold leading-none">{unreadCount > 9 ? '9+' : unreadCount}</span>
                                    </span>
                                )}
                            </button>

                            {/* Notification Dropdown Panel */}
                            {isNotifOpen && (
                                <div className="absolute right-0 mt-3 w-[360px] z-[200] animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="bg-bg-card border border-border-primary dark:border-white/10 rounded-[20px] shadow-xl overflow-hidden">

                                        {/* Panel Header */}
                                        <div className="flex items-center justify-between px-5 py-4 border-b border-border-primary dark:border-white/5">
                                            <div className="flex items-center gap-2">
                                                <Bell className="w-4 h-4 text-brand-primary" />
                                                <span className="text-[14px] font-bold text-text-header font-inter">Notifications</span>
                                                {unreadCount > 0 && (
                                                    <span className="px-2 py-[2px] bg-brand-primary/10 text-brand-primary text-[11px] font-bold rounded-full border border-brand-primary/20">
                                                        {unreadCount} new
                                                    </span>
                                                )}
                                            </div>
                                            <button onClick={() => setIsNotifOpen(false)} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                                                <X className="w-4 h-4 text-text-muted" />
                                            </button>
                                        </div>

                                        {/* Combined Notification List */}
                                        <div className="max-h-[420px] overflow-y-auto divide-y divide-border-primary dark:divide-white/5">

                                            {/* General Notifications Section */}
                                            {notifications.length > 0 && (
                                                <>
                                                    <div className="px-5 pt-3 pb-1">
                                                        <div className="flex items-center gap-1.5">
                                                            <div className="w-[7px] h-[7px] bg-brand-primary rounded-[2px]" />
                                                            <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">Updates & Activities</span>
                                                        </div>
                                                    </div>
                                                    {notifications.map((notif) => (
                                                        <div
                                                            key={notif.id}
                                                            className={cn(
                                                                "px-5 py-3.5 flex flex-col gap-1 transition-colors hover:bg-bg-muted/60 cursor-pointer",
                                                                !notif.isRead && "bg-brand-primary/5 dark:bg-brand-primary/10"
                                                            )}
                                                            onClick={() => markAsRead(notif.id)}
                                                        >
                                                            <div className="flex items-start gap-3">
                                                                <div className={cn(
                                                                    "w-2 h-2 rounded-full mt-1.5 shrink-0",
                                                                    notif.isRead ? "bg-transparent" : "bg-brand-primary"
                                                                )} />
                                                                <div className="flex-1 min-w-0">
                                                                    <p className="text-[13px] font-semibold text-text-header leading-snug">
                                                                        {notif.title}
                                                                    </p>
                                                                    <p className="text-[12px] text-text-secondary mt-0.5 leading-relaxed">
                                                                        {notif.message}
                                                                    </p>
                                                                    <p className="text-[10px] text-text-muted mt-1.5 uppercase font-medium">
                                                                        {notif.timestamp ? new Date(notif.timestamp).toLocaleString() : 'Just now'}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </>
                                            )}

                                            {/* Invited Studies Section */}
                                            <div className="px-5 pt-4 pb-1">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-[7px] h-[7px] bg-warning rounded-[2px]" />
                                                    <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">Study Invitations</span>
                                                </div>
                                            </div>

                                            {invitationsLoading && (
                                                <div className="px-5 py-8 flex flex-col gap-3">
                                                    {[1, 2].map(i => <div key={i} className="h-[68px] bg-bg-muted animate-pulse rounded-[14px]" />)}
                                                </div>
                                            )}

                                            {!invitationsLoading && (!invitations || invitations.length === 0) && notifications.length === 0 && (
                                                <div className="px-5 py-12 flex flex-col items-center gap-2 text-center">
                                                    <div className="w-12 h-12 rounded-full bg-bg-muted flex items-center justify-center">
                                                        <Bell className="w-6 h-6 text-text-muted" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[14px] font-bold text-text-header">All caught up!</p>
                                                        <p className="text-[12px] text-text-muted mt-1">No pending notifications at this time.</p>
                                                    </div>
                                                </div>
                                            )}

                                            {!invitationsLoading && invitations?.map((inv: any) => {
                                                const status = actioned[inv.id];
                                                return (
                                                    <div
                                                        key={inv.id}
                                                        className={cn(
                                                            "px-5 py-3.5 flex flex-col gap-2.5 transition-colors",
                                                            status ? "opacity-50 pointer-events-none" : "hover:bg-bg-muted/60"
                                                        )}
                                                    >
                                                        {/* Invitation Info */}
                                                        <div className="flex items-start gap-3">
                                                            <div className="w-8 h-8 rounded-[10px] bg-warning/10 border border-warning/20 flex items-center justify-center shrink-0 mt-0.5">
                                                                <Mail className="w-4 h-4 text-warning" />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-[13px] font-semibold text-text-header leading-snug truncate">
                                                                    {inv.studyName}
                                                                </p>
                                                                <p className="text-[12px] text-text-muted mt-0.5">
                                                                    Invited by <span className="font-medium text-text-secondary">{inv.invitedBy}</span>
                                                                </p>
                                                                <p className="text-[11px] text-text-muted mt-0.5 font-medium italic">
                                                                    Role: {inv.role}
                                                                </p>
                                                            </div>
                                                            {status && (
                                                                <span className={cn(
                                                                    "text-[11px] font-bold px-2 py-[2px] rounded-full shrink-0",
                                                                    status === 'accepted' ? "bg-success/10 text-success" : "bg-error/10 text-error"
                                                                )}>
                                                                    {status === 'accepted' ? 'Accepted' : 'Rejected'}
                                                                </span>
                                                            )}
                                                        </div>

                                                        {/* Action Buttons */}
                                                        {!status && (
                                                            <div className="flex gap-2 ml-11">
                                                                <button
                                                                    onClick={() => handleAccept(inv.id)}
                                                                    className="flex-1 h-[32px] flex items-center justify-center gap-1.5 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-[10px] text-[12px] font-bold transition-all active:scale-95 shadow-sm shadow-brand-primary/20"
                                                                >
                                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                                    Accept
                                                                </button>
                                                                <button
                                                                    onClick={() => handleReject(inv.id)}
                                                                    className="flex-1 h-[32px] flex items-center justify-center gap-1.5 bg-error/10 hover:bg-error/20 text-error border border-error/20 rounded-[10px] text-[12px] font-bold transition-all active:scale-95"
                                                                >
                                                                    <XCircle className="w-3.5 h-3.5" />
                                                                    Reject
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Footer */}
                                        {invitations && invitations.length > 0 && (
                                            <div className="px-5 py-3 border-t border-border-primary dark:border-white/5">
                                                <button
                                                    onClick={() => { router.push('/dashboard'); setIsNotifOpen(false); }}
                                                    className="w-full text-[13px] font-semibold text-brand-primary hover:underline text-center transition-colors"
                                                >
                                                    View all invitations on dashboard →
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User Profile Dropdown */}
                        {
                            showProfile && (
                                <div className="relative ml-2" ref={dropdownRef}>
                                    <div
                                        className="flex items-center gap-[12px] p-[8px] bg-white dark:bg-[#101624] rounded-[16px] cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors w-auto outline outline-[1px] outline-white dark:outline-transparent"
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    >
                                        <div className="w-[36px] h-[36px] rounded-[40px] bg-[#348DE1] flex items-center justify-center text-[#F0F0F0] font-bold text-[16px] font-inter shrink-0 shadow-sm">
                                            {userProfile?.firstName?.[0] || auth.user?.profile?.name?.[0] || 'B'}
                                        </div>
                                        <div className="flex flex-col justify-center min-w-0 pr-1 gap-[4px] max-w-[150px] items-start">
                                            <span className="block w-full text-[14px] font-semibold text-[#747474] dark:text-[#F0F0F0] font-inter truncate capitalize leading-[16px]">
                                                {userProfile ? `${userProfile.firstName}` : (auth.user?.profile?.name?.split('@')[0] || auth.user?.profile?.email?.split('@')[0] || 'Brooks')}
                                            </span>
                                            <span className="block w-full text-[13px] font-normal text-[#B9B9B9] dark:text-[#9CA3AF] font-inter truncate leading-[16px]">
                                                {userProfile?.role || 'Administrator'}
                                            </span>
                                        </div>
                                    </div>

                                    {isDropdownOpen && (
                                        <div
                                            className={cn(
                                                "absolute right-0 mt-3 w-[266px] overflow-hidden rounded-[20px] z-[200] animate-in fade-in zoom-in-95 duration-200",
                                                isDark
                                                    ? "shadow-[0px_20px_50px_rgba(0,0,0,0.60)] border border-[#192A46] backdrop-blur-[10px]"
                                                    : "shadow-[0px_12px_16px_rgba(54,65,83,0.10)] border border-white backdrop-blur-[20px]"
                                            )}
                                            style={{
                                                background: isDark ? 'rgba(23, 26, 39, 0.98)' : 'rgba(255, 255, 255, 0.90)'
                                            }}
                                        >
                                            <div className="p-4 flex flex-col gap-[12px]">
                                                {/* Profile Card Section */}
                                                <div className={cn(
                                                    "rounded-[16px] py-6 px-4 relative overflow-hidden flex flex-col items-center justify-center gap-2",
                                                    isDark ? "bg-[#14233D]" : "bg-[rgba(52,141,225,0.08)] border border-[#E3E9F4]"
                                                )}>
                                                    <div className="w-[46px] h-[46px] bg-[#348DE1] rounded-full flex items-center justify-center text-[#F0F0F0] text-[20px] font-bold shadow-lg">
                                                        {userProfile?.firstName?.[0] || auth.user?.profile?.name?.[0] || 'B'}
                                                    </div>
                                                    <div className="text-center w-full overflow-hidden">
                                                        <div className={cn(
                                                            "text-[14px] font-semibold leading-[16px] truncate px-2 font-inter",
                                                            isDark ? "text-[#F0F0F0]" : "text-[#242A35]"
                                                        )}>
                                                            {userProfile ? `${userProfile.firstName} ${userProfile.lastName || ''}` : (auth.user?.profile?.name || auth.user?.profile?.email || 'Ryan Brooks')}
                                                        </div>
                                                        <div className="mt-2 flex justify-center">
                                                            <div
                                                                className="px-[8px] py-[4px] bg-[rgba(247,112,38,0.08)] rounded-[12px] border border-[rgba(247,112,38,0.08)] inline-flex items-center"
                                                            >
                                                                <span className="text-[#F87026] text-[13px] font-medium leading-[14px] font-inter">
                                                                    {userProfile?.role || 'Administrator'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Menu Items List */}
                                                <div className="flex flex-col gap-0">
                                                    {[
                                                        { label: 'Platform Administration', icon: ShieldIcon, path: '/dashboard/platform-administration' },
                                                        { label: 'Recycle Bin', icon: TrashIcon, path: '/dashboard/recycle-bin' },
                                                        { label: 'My Jobs', icon: JobsIcon, path: '/dashboard/my-jobs' },
                                                        { label: 'Profile Settings', icon: ProfileIcon, path: '/dashboard/profile-settings' },
                                                        { label: 'Manage Subscription', icon: SparklesIcon, path: '/dashboard/manage-subscription?source=header' },
                                                    ].map((item, idx) => (
                                                        <div
                                                            key={idx}
                                                            className={cn(
                                                                "group px-[20px] py-[8px] rounded-[12px] cursor-pointer flex items-center gap-[8px] transition-all",
                                                                isDark ? "hover:bg-white/[0.04]" : "hover:bg-black/[0.03]"
                                                            )}
                                                            onClick={() => { router.push(item.path); setIsDropdownOpen(false); }}
                                                        >
                                                            <item.icon className={cn(
                                                                "w-[20px] h-[20px] transition-colors",
                                                                isDark ? "text-[#597A99]" : "text-[#909090]"
                                                            )} />
                                                            <span className={cn(
                                                                "text-[14px] font-medium font-inter transition-colors",
                                                                isDark ? "text-[#909090] group-hover:text-white" : "text-[#707070] group-hover:text-[#242A35]"
                                                            )}>{item.label}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Theme Section */}
                                                <div className={cn(
                                                    "mx-[-16px] px-4 py-3 flex flex-col gap-[4px]",
                                                    isDark ? "bg-[rgba(54,65,83,0.30)]" : "bg-[rgba(222,222,222,0.40)]"
                                                )}>
                                                    <div className="px-[20px] py-[4px] flex items-center gap-[8px]">
                                                        <div className="w-[6px] h-[6px] bg-[#909090]" />
                                                        <span className="text-[#909090] text-[13px] font-semibold font-inter">Theme</span>
                                                    </div>
                                                    <div className={cn(
                                                        "w-[228px] h-[36px] mx-auto p-[4px] rounded-[12px] flex items-center gap-[4px]",
                                                        isDark ? "bg-[rgba(54,65,83,0.40)]" : "bg-[rgba(255,255,255,0.70)]"
                                                    )}>
                                                        {[
                                                            { mode: 'light', Icon: Sun },
                                                            { mode: 'dark', Icon: Moon },
                                                            { mode: 'system', Icon: Monitor },
                                                        ].map(({ mode, Icon }) => (
                                                            <button
                                                                key={mode}
                                                                onClick={() => setTheme(mode)}
                                                                className={cn(
                                                                    "flex-1 h-full rounded-[8px] flex items-center justify-center transition-all",
                                                                    theme === mode ? "bg-[#348DE1]/25 text-[#348DE1]" : "text-[#909090] hover:text-text-primary"
                                                                )}
                                                            >
                                                                <Icon className={cn(
                                                                    "w-[14px] h-[14px]",
                                                                    theme === mode ? "text-[#348DE1]" : "text-[#909090]"
                                                                )} />
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div
                                                    className={cn(
                                                        "group px-[20px] py-[8px] rounded-[12px] cursor-pointer flex items-center gap-[8px] transition-all",
                                                        isDark ? "hover:bg-red-500/10" : "hover:bg-red-500/5"
                                                    )}
                                                    onClick={() => { setIsLogoutModalOpen(true); setIsDropdownOpen(false); }}
                                                >
                                                    <div className="w-[20px] h-[20px] flex items-center justify-center">
                                                        <LogoutIcon className={cn("transition-colors", isDark ? "text-[#597A99] group-hover:text-[#E65D53]" : "text-[#909090] group-hover:text-[#E65D53]")} />
                                                    </div>
                                                    <span className={cn("text-[14px] font-medium font-inter transition-colors", isDark ? "text-[#909090] group-hover:text-[#E65D53]" : "text-[#707070] group-hover:text-[#E65D53]")}>Logout</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                </div>
                            )
                        }
                    </div >
                </div>
            </header >

            {mounted && createPortal(
                <LogoutModal
                    isOpen={isLogoutModalOpen}
                    onClose={() => setIsLogoutModalOpen(false)}
                    onConfirm={() => {
                        authLogout();
                    }}
                />,
                document.body
            )}

            {mounted && createPortal(
                <ToastNotification
                    show={!!latestNotification}
                    onClose={clearLatestNotification}
                    message={latestNotification?.message || latestNotification?.title || "New notification"}
                    variant="success"
                />,
                document.body
            )}

            {mounted && createPortal(
                <ConcurrentLoginModal
                    isOpen={!!concurrentAttempt}
                    onClose={clearConcurrentAttempt}
                    attemptDetails={concurrentAttempt}
                    onAccept={() => handleConcurrentDecision(true)}
                    onReject={() => handleConcurrentDecision(false)}
                />,
                document.body
            )}
        </>
    );
}

