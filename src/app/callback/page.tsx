'use client';

import { useAuth } from "react-oidc-context";

export default function CallbackPage() {
    const auth = useAuth();

    if (auth.error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center font-public-sans text-[#E65D53]">
                <p>Authentication error:</p>
                <p className="text-sm font-bold">{auth.error.message}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center font-public-sans text-[#597A99]">
            <p className="text-lg font-semibold">Processing Authentication...</p>
            <p className="text-sm opacity-70 mt-2">Please wait while we securely log you in.</p>
        </div>
    );
}
