'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from "react-oidc-context";
import { useRouter } from 'next/navigation';
import { SESSION_CONFIG, SessionData } from '@/core/sessionConfig';
import { clearAllCookies } from '@/core/auth/authLogout';
import { useSignalR } from '@/core/realtime/useSignalR';


export default function SessionEnforcement() {
    const auth = useAuth();
    const router = useRouter();
    const { connection, isConnected } = useSignalR();

    const [showConflictModal, setShowConflictModal] = useState(false);
    const [existingSession, setExistingSession] = useState<SessionData | null>(null);
    const [isYielded, setIsYielded] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return sessionStorage.getItem('edc_tab_yielded') === 'true';
    });
    
    // Persistence: using sessionStorage to keep the same sessionId across refreshes in this tab
    const [currentSessionId, setCurrentSessionId] = useState<string>('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            let saved = sessionStorage.getItem('edc_tab_session_id');
            if (!saved) {
                saved = Math.random().toString(36).substring(7);
                sessionStorage.setItem('edc_tab_session_id', saved);
            }
            setCurrentSessionId(saved);
        }
    }, []);
    const channelRef = useRef<BroadcastChannel | null>(null);

    const getActiveSession = (): SessionData | null => {
        try {
            const data = localStorage.getItem(SESSION_CONFIG.STORAGE_KEY);
            return data ? JSON.parse(data) : null;
        } catch {
            return null;
        }
    };

    const registerThisSession = useCallback((notifyOthers: boolean = true) => {
        if (!auth.user?.profile?.sub) return;

        const data: SessionData = {
            sessionId: currentSessionId,
            userId: auth.user.profile.sub,
            lastActivity: Date.now(),
            userAgent: navigator.userAgent
        };

        localStorage.setItem(SESSION_CONFIG.STORAGE_KEY, JSON.stringify(data));
        setShowConflictModal(false);

        // Notify other tabs ONLY if this is a fresh registration or a deliberate takeover
        if (notifyOthers) {
            channelRef.current?.postMessage({ type: 'NEW_SESSION_ACTIVE', sessionId: currentSessionId });
        }
    }, [auth.user?.profile?.sub, currentSessionId]);

    const logout = useCallback((isFullLogout: boolean = true) => {
        // Clear local tab state
        sessionStorage.clear();
        
        if (isFullLogout) {
            localStorage.clear();
            clearAllCookies();
            auth.signoutRedirect({ post_logout_redirect_uri: window.location.origin });
        } else {
            // "Keep existing session" - just exit this tab's state
            sessionStorage.setItem('edc_tab_yielded', 'true');
            setIsYielded(true);
            setShowConflictModal(false);
            router.push('/');
        }
    }, [auth, router]);

    useEffect(() => {
        if (isYielded || !auth.isAuthenticated || !auth.user?.profile?.sub || !currentSessionId) return;

        /**
         * NOTE: FOR FULL CROSS-BROWSER SUPPORT
         * Replace this BroadcastChannel with a real WebSocket (Socket.io/Pusher)
         * that connects to the backend and tracks session IDs per User ID.
         */
        channelRef.current = new BroadcastChannel(`user_session_${auth.user.profile.sub}`);

        const checkSession = (isInterval: boolean = false) => {
            const active = getActiveSession();

            if (!active) {
                console.log('[SessionEnforcement] No active session found, registering this tab.');
                registerThisSession(true);
                return;
            }

            // If it's a DIFFERENT session for the SAME user
            if (active.sessionId !== currentSessionId && active.userId === auth.user?.profile?.sub) {
                const now = Date.now();
                const isStale = (now - active.lastActivity) > SESSION_CONFIG.TIMEOUT_DURATION;

                if (isStale) {
                    console.log('[SessionEnforcement] Previous session is stale, taking over seamlessly.');
                    registerThisSession(true);
                } else {
                    // Active session exists elsewhere
                    console.log('[SessionEnforcement] Active session conflict detected! Showing modal.');
                    setExistingSession(active);
                    setShowConflictModal(true);
                }
            } else {
                // It's us! 
                // CRITICAL: Previously we called registerThisSession() here, which reset 'lastActivity' in localStorage.
                // This caused SessionTimeout's countdown to "wash out" every 3 seconds.
                // We no longer need to update localStorage in the heartbeat because the PING/PONG mechanism 
                // (BroadcastChannel) already proves this tab is alive to any new tabs.
                // registerThisSession(!isInterval); // REMOVED
                
                if (!isInterval) {
                   // Only register if it's the initial call (not the interval)
                   registerThisSession(false);
                }
            }
        };

        let takeoverTimeout: NodeJS.Timeout;

        channelRef.current.onmessage = (event) => {
            if (event.data.type === 'NEW_SESSION_ACTIVE' && event.data.sessionId !== currentSessionId) {
                // Another tab took control, this one must yield
                console.log('[SessionEnforcement] New session active elsewhere. Yielding.');
                logout();
            } else if (event.data.type === 'PING') {
                // Someone is asking if a session is alive
                console.log('[SessionEnforcement] Received PING. Responding with PONG.');
                channelRef.current?.postMessage({ type: 'PONG', sessionId: currentSessionId });
            } else if (event.data.type === 'PONG') {
                // Someone responded! It means there's a real tab out there.
                console.log('[SessionEnforcement] Received PONG. Real tab exists.');
                clearTimeout(takeoverTimeout);
                checkSession(false);
            }
        };

        // Initialize or verify session state
        const active = getActiveSession();
        if (active && active.sessionId !== currentSessionId && active.userId === auth.user?.profile?.sub) {
            console.log('[SessionEnforcement] Found existing session entry. Pinging to verify...');
            channelRef.current?.postMessage({ type: 'PING' });
            takeoverTimeout = setTimeout(() => {
                console.log('[SessionEnforcement] No PONG received after 500ms. Taking over orphan session.');
                registerThisSession(true);
            }, 500);
        } else {
            console.log('[SessionEnforcement] Initializing session check for tab:', currentSessionId);
            checkSession(false);
        }

        // Heartbeat interval
        const interval = setInterval(() => checkSession(true), SESSION_CONFIG.HEARTBEAT_INTERVAL);

        return () => {
            clearInterval(interval);
            channelRef.current?.close();
        };
    }, [auth.isAuthenticated, auth.user?.profile?.sub, currentSessionId, logout, registerThisSession, isYielded]);

    useEffect(() => {
        if (!connection || !isConnected) return;

        const handleRealtimeNotification = (notification: any) => {
            const typeStr = notification?.type || notification?.Type;
            if (typeStr === 'user disabled') {
                console.warn('[SessionEnforcement] Account disabled by administrator. Forced logout.');
                logout(true);
            }
        };

        connection.on('ReceiveNotification', handleRealtimeNotification);

        return () => {
            connection.off('ReceiveNotification', handleRealtimeNotification);
        };
    }, [connection, isConnected, logout]);


    if (isYielded || !showConflictModal) return null;

    return (
        <div className="fixed inset-0 z-[20000] flex items-center justify-center bg-[#0F172A]/80 backdrop-blur-xl animate-in fade-in duration-500">
            <div className="w-[520px] bg-white rounded-[40px] p-10 shadow-2xl border border-white/20 flex flex-col items-center text-center gap-8 animate-in zoom-in-95 slide-in-from-bottom-10 duration-700">
                <div className="w-20 h-20 bg-[#FEE2E2] rounded-[24px] flex items-center justify-center relative rotate-3 shadow-lg">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="text-[#1E293B] text-[28px] font-extrabold tracking-tight">Active Session Found</h3>
                    <p className="text-[#64748B] text-[17px] leading-relaxed">
                        Another session is currently active for this account.
                        Clinical trial regulations permit only one active session per user.
                    </p>
                </div>

                <div className="w-full bg-[#F8FAFC] rounded-3xl p-6 border border-[#E2E8F0] flex flex-col gap-4 text-left">
                    <div className="flex items-center justify-between">
                        <span className="text-[#94A3B8] text-sm font-semibold uppercase tracking-wider">Existing Session</span>
                        <span className="text-brand-primary text-sm font-bold bg-brand-primary/10 px-3 py-1 rounded-full">Active</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl border border-[#CBD5E1] flex items-center justify-center shadow-sm">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2">
                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
                            </svg>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[#1E293B] font-bold text-sm truncate w-[300px]">
                                {existingSession?.userAgent.includes('Chrome') ? 'Google Chrome Browser' : 'Registered Device'}
                            </span>
                            <span className="text-[#94A3B8] text-xs">Last Activity: Just now</span>
                        </div>
                    </div>
                </div>

                <div className="w-full flex flex-col gap-3">
                    <button
                        onClick={() => registerThisSession(true)}
                        className="w-full h-15 bg-brand-primary text-white rounded-[20px] font-bold text-lg shadow-xl shadow-brand-primary/20 hover:bg-brand-dark hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                        Switch to this session
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </button>
                    <button
                        onClick={() => logout(false)}
                        className="w-full h-15 bg-transparent text-[#94A3B8] rounded-[20px] font-bold hover:text-[#475569] hover:bg-[#F1F5F9] transition-all"
                    >
                        Keep existing session & Log out
                    </button>
                </div>
            </div>
        </div>
    );
}

