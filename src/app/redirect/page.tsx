'use client';

import { useAuth } from "react-oidc-context";
import { useEffect } from "react";

export default function RedirectPage() {
    const auth = useAuth();

    useEffect(() => {
        // Trigger the OIDC sign-in redirect immediately on mount
        if (!auth.isLoading && !auth.isAuthenticated && !auth.activeNavigator) {
            console.log('[Redirect] Auto-triggering sign-in...');
            auth.signinRedirect();
        }
    }, [auth]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center font-public-sans text-[#597A99] bg-[#F8F9FA]">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-[#597A99]/20 border-t-[#597A99] rounded-full animate-spin" />
                <p className="text-lg font-medium">Redirecting to login...</p>
                <p className="text-sm text-[#909090]">Please wait while we establish a secure session.</p>
            </div>
        </div>
    );
}
