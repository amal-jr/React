import React, { useState, useEffect } from 'react';
import { ShieldAlert, Mail, Clock, CheckCircle2, XCircle, Timer } from 'lucide-react';
import { cn } from '@/core/utils';

interface ConcurrentLoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    attemptDetails: any; // Using any to handle varying SignalR notification structures
    onAccept: () => void;
    onReject: () => void;
}

export default function ConcurrentLoginModal({
    isOpen,
    onClose,
    attemptDetails,
    onAccept,
    onReject
}: ConcurrentLoginModalProps) {
    const details = attemptDetails?.data || attemptDetails?.payload || attemptDetails;
    const initialSeconds = details?.waitingSeconds || details?.WaitingSeconds || 20;
    const [timeLeft, setTimeLeft] = useState(initialSeconds);

    useEffect(() => {
        if (!isOpen) {
            setTimeLeft(initialSeconds);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev: number) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    console.log("[ConcurrentLoginModal] Timer expired. Triggering auto-logout...");
                    onAccept(); // Automatically approve (which logs out the first user)
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isOpen, initialSeconds, onAccept]);

    if (!isOpen) return null;

    const userEmail = details?.attemptingUserEmail || details?.AttemptingUserEmail || 'Unknown User';
    const timestamp = details?.timestamp || details?.Timestamp || attemptDetails?.createdAtUtc || attemptDetails?.CreatedAtUtc;

    return (
        <div className="fixed inset-0 z-[300] overflow-y-auto scrollbar-hide font-inter">
            <div className="flex min-h-screen items-center justify-center p-4">
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-md animate-in fade-in duration-300"
                    onClick={onReject}
                />

                {/* Modal Content */}
                <div className="relative w-full max-w-[480px] bg-white dark:bg-[#1E293B] rounded-[32px] shadow-[0px_32px_64px_-12px_rgba(0,0,0,0.14)] border border-white/20 overflow-hidden animate-in zoom-in-95 duration-300">

                {/* Timer Bar */}
                <div className="absolute top-0 left-0 h-1.5 bg-brand-primary/20 w-full overflow-hidden">
                    <div 
                        className="h-full bg-brand-primary transition-all duration-1000 ease-linear"
                        style={{ width: `${(timeLeft / initialSeconds) * 100}%` }}
                    />
                </div>

                {/* Header with Icon */}
                <div className="p-8 pb-0 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-warning/10 flex items-center justify-center mb-6">
                        <ShieldAlert className="w-8 h-8 text-warning" />
                    </div>
                    <h2 className="text-2xl font-bold text-text-header font-inter mb-2">
                        Concurrent Login Detected
                    </h2>
                    <p className="text-text-secondary text-[15px] leading-relaxed max-w-[320px]">
                        Another device is attempting to sign in to your account. Would you like to allow this session?
                    </p>
                </div>

                {/* Attempt Details Card */}
                <div className="m-6 p-5 bg-bg-muted rounded-2xl border border-border-primary dark:border-white/5 space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-bg-card flex items-center justify-center shadow-sm shrink-0">
                            <Mail className="w-5 h-5 text-brand-primary" />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">User Email</span>
                            <span className="text-[14px] font-semibold text-text-header truncate">{userEmail}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-bg-card flex items-center justify-center shadow-sm shrink-0">
                            <Clock className="w-5 h-5 text-brand-primary" />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">Attempt Time</span>
                            <span className="text-[14px] font-semibold text-text-header">
                                {timestamp ? new Date(timestamp).toLocaleString() : 'Just now'}
                            </span>
                        </div>
                    </div>

                    {/* Countdown Section */}
                    <div className="flex items-center gap-4 pt-2 border-t border-border-primary dark:border-white/5">
                        <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                            <Timer className="w-5 h-5 text-brand-primary" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">Auto-Logout In</span>
                            <span className={cn(
                                "text-[14px] font-bold",
                                timeLeft <= 5 ? "text-error animate-pulse" : "text-brand-primary"
                            )}>
                                {timeLeft} seconds
                            </span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="p-6 pt-0 flex gap-4">
                    <button
                        onClick={onReject}
                        className="flex-1 h-14 bg-error/10 hover:bg-error/20 text-error rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 border border-error/10"
                    >
                        <XCircle className="w-5 h-5" />
                        Reject Access
                    </button>
                    <button
                        onClick={onAccept}
                        className="flex-1 h-14 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20 transition-all active:scale-95"
                    >
                        <CheckCircle2 className="w-5 h-5" />
                        Allow Login
                    </button>
                </div>

                {/* Security Note */}
                <div className="px-8 pb-8 text-center">
                    <p className="text-[11px] text-text-muted font-medium">
                        If this wasn't you, we recommend changing your password immediately in the Security settings.
                    </p>
                </div>
            </div>
        </div>
    </div>
);
}
