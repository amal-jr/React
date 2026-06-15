'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from "react-oidc-context";
import { SESSION_CONFIG, SessionData } from '@/core/sessionConfig';
import { usePathname } from 'next/navigation';
import { authLogout } from '@/core/auth/authLogout';

export default function SessionTimeout() {
    const auth = useAuth();
    const pathname = usePathname();
    const [isTimedOut, setIsTimedOut] = useState(false);
    const [timeLeft, setTimeLeft] = useState<number | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [lastUserInfo, setLastUserInfo] = useState<{ name: string; email: string } | null>(null);

    // Using ref for current timestamp to avoid closure stale state
    const lastActivityRef = useRef<number>(Date.now());
    const checkIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const getSessionData = (): SessionData | null => {
        try {
            const data = localStorage.getItem(SESSION_CONFIG.STORAGE_KEY);
            return data ? JSON.parse(data) : null;
        } catch {
            return null;
        }
    };

    const handleTimeout = useCallback(() => {
        console.log('[Auth] Inactivity timeout reached. Displaying logout prompt.');

        let info = { name: 'User', email: '' };

        // Capture user info to display in the modal
        if (auth.user?.profile) {
            info = {
                name: auth.user.profile.name || auth.user.profile.preferred_username || 'User',
                email: auth.user.profile.email || ''
            };
        } else {
            const saved = localStorage.getItem('edc_last_logged_in_user');
            if (saved) info = JSON.parse(saved);
        }

        // Persist for display in the modal — do NOT clear storage here.
        // Clearing tokens here causes the OIDC library to attempt a silent renew
        // which fails with "refresh token no longer valid" and surfaces auth.error
        // in the dashboard layout, replacing the timeout modal with an error screen.
        // Actual cleanup happens inside authLogout() when the user clicks a button.
        localStorage.setItem('edc_last_logged_in_user', JSON.stringify(info));

        setLastUserInfo(info);

        // Reset the in-memory activity ref so the interval doesn't re-fire immediately
        lastActivityRef.current = Date.now();

        setIsTimedOut(true);
        setShowModal(true);
        setTimeLeft(0);

        // Prevent back navigation by pushing a new state
        window.history.pushState(null, '', window.location.href);
    }, [auth.user?.profile]);

    const logout = useCallback(() => {
        authLogout();
    }, []);

    const loginAgain = useCallback(() => {
        authLogout();
    }, []);

    const resetInactivityTimer = useCallback((isManualReset = false) => {
        if (isTimedOut) return;

        // If the modal is already showing, we only reset via the explicit button click (isManualReset)
        // This prevents the popup from disappearing just by moving the mouse.
        if (showModal && !isManualReset) return;

        const now = Date.now();
        lastActivityRef.current = now;

        // Sync with SessionEnforcement's storage object
        const active = getSessionData();
        if (active && auth.user?.profile?.sub === active.userId) {
            active.lastActivity = now;
            localStorage.setItem(SESSION_CONFIG.STORAGE_KEY, JSON.stringify(active));
        }

        if (showModal && isManualReset) {
            setShowModal(false);
            setTimeLeft(null);
        }
    }, [showModal, auth.user?.profile?.sub, isTimedOut]);

    // Handle User Activity
    useEffect(() => {
        if (isTimedOut) return;

        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
        const resetTimer = () => resetInactivityTimer(false); // pass false for background activity

        events.forEach(event => window.addEventListener(event, resetTimer));

        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === SESSION_CONFIG.STORAGE_KEY && e.newValue) {
                try {
                    const data: SessionData = JSON.parse(e.newValue);
                    lastActivityRef.current = data.lastActivity;
                } catch (err) {}
            }
        };
        window.addEventListener('storage', handleStorageChange);

        // Intercept back button when timed out
        const handlePopState = () => {
            if (isTimedOut) {
                window.history.pushState(null, '', window.location.href);
            }
        };
        window.addEventListener('popstate', handlePopState);

        return () => {
            events.forEach(event => window.removeEventListener(event, resetTimer));
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('popstate', handlePopState);
        };
    }, [resetInactivityTimer, isTimedOut]);

    // Background check interval
    useEffect(() => {
        if (!auth.isAuthenticated || pathname === '/' || pathname === '/redirect' || isTimedOut) {
            if (checkIntervalRef.current) clearInterval(checkIntervalRef.current);
            return;
        }

        const active = getSessionData();
        const now = Date.now();
        
        if (active && active.userId === auth.user?.profile?.sub) {
            const inactiveTime = now - active.lastActivity;
            
            // If the activity in storage is already beyond the timeout, it's stale (e.g. from a previous day).
            // In this case, we treat this as a fresh login and reset the activity timer to 'now'.
            if (inactiveTime >= SESSION_CONFIG.TIMEOUT_DURATION) {
                console.log('[SessionTimeout] Stale session activity detected on mount. Resetting timer.');
                lastActivityRef.current = now;
                
                // Update storage so other components (like Enrollment) also know we are active
                active.lastActivity = now;
                localStorage.setItem(SESSION_CONFIG.STORAGE_KEY, JSON.stringify(active));
            } else {
                lastActivityRef.current = active.lastActivity;
            }
        } else {
            // No valid session data (first login or after a clear) — treat NOW as last activity
            lastActivityRef.current = now;
        }

        checkIntervalRef.current = setInterval(() => {
            const now = Date.now();
            const inactiveTime = now - lastActivityRef.current;
            const timeRemaining = SESSION_CONFIG.TIMEOUT_DURATION - inactiveTime;

            if (timeRemaining <= 0) {
                handleTimeout();
            } else if (timeRemaining <= SESSION_CONFIG.COUNTDOWN_START) {
                setShowModal(true);
                setTimeLeft(Math.ceil(timeRemaining / 1000));
            } else {
                if (showModal) setShowModal(false);
            }
        }, 1000);

        return () => {
            if (checkIntervalRef.current) clearInterval(checkIntervalRef.current);
        };
    }, [auth.isAuthenticated, auth.user?.profile?.sub, pathname, handleTimeout, showModal, isTimedOut]);

    if (!showModal) return null;

    return (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#0F172A]/85 backdrop-blur-xl animate-in fade-in duration-500">
            <div className="w-[480px] bg-bg-card rounded-[40px] p-10 shadow-2xl border border-border-primary flex flex-col items-center text-center gap-8 animate-in zoom-in-95 duration-500">
                {isTimedOut ? (
                    <div className="w-20 h-20 bg-red-50 dark:bg-red-500/10 rounded-[24px] flex items-center justify-center relative shadow-sm border border-red-100 dark:border-red-500/20">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                    </div>
                ) : (
                    <div className="w-20 h-20 bg-[#FBEEC5] dark:bg-warning/10 rounded-[24px] flex items-center justify-center relative rotate-3 shadow-md border border-transparent dark:border-warning/20">
                        <div className="absolute inset-0 border-2 border-[#EFE9D7] dark:border-warning/20 rounded-[24px] animate-ping opacity-30"></div>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-[#8A8168] dark:text-warning" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                    </div>
                )}

                <div className="flex flex-col gap-3">
                    <h3 className="text-text-primary text-[28px] font-extrabold tracking-tight">
                        {isTimedOut ? 'Session Expired' : 'Security Timeout Warning'}
                    </h3>
                    <p className="text-text-secondary text-[17px] leading-relaxed">
                        {isTimedOut 
                          ? "For your protection, you've been logged out due to inactivity." 
                          : "You've been inactive for quite a while. For your security, we'll log you out in:"}
                    </p>
                </div>

                <div className="w-full flex flex-col gap-8">
                    {!isTimedOut && (
                        <div className="text-[56px] font-black text-brand-primary tabular-nums tracking-tighter">
                            {timeLeft}s
                        </div>
                    )}

                    {isTimedOut && lastUserInfo && (
                        <div className="bg-bg-muted rounded-3xl p-6 border border-border-primary flex items-center gap-4 text-left">
                            <div className="w-12 h-12 bg-bg-card rounded-xl border border-border-primary flex items-center justify-center font-bold text-brand-primary text-xl shadow-sm">
                                {lastUserInfo.name.charAt(0)}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-text-primary font-bold">{lastUserInfo.name}</span>
                                {lastUserInfo.email && lastUserInfo.email !== lastUserInfo.name && (
                                    <span className="text-text-secondary text-sm">{lastUserInfo.email}</span>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col gap-3">
                        {isTimedOut ? (
                            <button
                                onClick={loginAgain}
                                className="w-full h-15 bg-brand-primary text-white rounded-[20px] font-bold text-lg shadow-xl shadow-brand-primary/20 hover:bg-brand-dark hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.8 12H3"/>
                                </svg>
                                Log in again
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => resetInactivityTimer(true)}
                                    className="w-full h-15 bg-brand-primary text-white rounded-[20px] font-bold text-lg shadow-xl shadow-brand-primary/20 hover:bg-brand-dark hover:scale-[1.02] active:scale-[0.98] transition-all"
                                >
                                    I'm still here
                                </button>
                                <button
                                    onClick={logout}
                                    className="w-full h-15 bg-bg-muted text-text-secondary rounded-[20px] font-bold hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                                >
                                    Log me out now
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
