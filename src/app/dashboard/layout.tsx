'use client';

import { useAuth } from "react-oidc-context";
import { useEffect, useState } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const auth = useAuth();
    const [hasAttemptedSignin, setHasAttemptedSignin] = useState(false);

    // Permanently block ALL browser back-navigation out of the dashboard.
    // Strategy: flood the history stack with /dashboard sentinels so no
    // number of rapid back-clicks can exhaust them. On every popstate
    // (back press), refill the stack immediately. pushState never fires
    // popstate itself so there is no infinite-loop risk.
    // Mount re-runs on every page refresh, so the stack is always replenished.
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const fillStack = () => {
            for (let i = 0; i < 50; i++) {
                window.history.pushState(null, '', '/dashboard');
            }
        };

        fillStack();

        const handlePopState = () => {
            fillStack();
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    useEffect(() => {
        // If a logout is currently in progress, do not trigger a re-authentication redirect.
        // This prevents race conditions where storage is cleared but the browser hasn't navigated yet.
        const isLoggingOut = typeof window !== 'undefined' && localStorage.getItem('edc_logging_out') === 'true';
        if (isLoggingOut) return;

        // If not authenticated, not loading, and no code is in the URL, trigger sign-in.
        // We only trigger it once to avoid redirect loops if there's an ongoing operation.
        if (!auth.isLoading && !auth.isAuthenticated && !auth.activeNavigator && !hasAttemptedSignin && !auth.error) {
            
            // Check if there bears a code in the URL (which means it's processing)
            const hasCode = window.location.search.includes('code=');
            
            if (!hasCode) {
                auth.signinRedirect();
                setHasAttemptedSignin(true);
            }
        }
    }, [auth, hasAttemptedSignin]);

    if (auth.isLoading || auth.activeNavigator) {
        return (
            <div className="min-h-screen flex items-center justify-center font-public-sans text-[#597A99]">
                Authenticating...
            </div>
        );
    }

    if (auth.error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center font-public-sans text-[#E65D53]">
                <p>Authentication error:</p>
                <p className="text-sm font-bold">{auth.error.message}</p>
            </div>
        );
    }

    if (!auth.isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center font-public-sans text-[#597A99]">
                Redirecting to login...
            </div>
        );
    }

    // Authenticated successfully!
    return <>{children}</>;
}
