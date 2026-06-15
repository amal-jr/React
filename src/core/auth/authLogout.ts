import { ENDPOINTS } from '@/core/endpoints';

/**
 * Helper to clear all guest-accessible cookies for the current domain and path.
 */
export function clearAllCookies(): void {
    if (typeof document === 'undefined') return;

    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i];
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();

        // Clear for current path and root path
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=" + window.location.pathname;
    }
}

/**
 * Calls the backend logout API, clears all local session state,
 * and redirects the user to the landing page ('/').
 *
 * This is the single source of truth for logout across the app:
 * - Logout button in DashboardHeader
 * - 401 Unauthorized interceptor in apiFetch
 * - Session timeout
 */
export async function authLogout(): Promise<void> {
    if (typeof window === 'undefined') return;

    // 1. Set a flag to prevent DashboardLayout from triggering a re-login redirect
    // during the split second between clearing storage and the browser navigating away.
    // We set this in localStorage because sessionStorage.clear() is called below.
    localStorage.setItem('edc_logging_out', 'true');

    // 2. Clear all persisted session state locally
    sessionStorage.clear();
    localStorage.clear();
    
    // RE-SET the flag because localStorage.clear() just wiped it
    localStorage.setItem('edc_logging_out', 'true');
    
    clearAllCookies();

    // 3. Redirect to the Identity Provider's logout endpoint.
    // This terminates the SSO session at the IdP level so that the next 
    // "Sign In" attempt will correctly prompt for credentials.
    try {
        const logoutUrl = new URL(ENDPOINTS.user.logout);
        
        // Append post_logout_redirect_uri so the IdP redirects back to our landing page
        // We use window.location.origin to ensure it hits the root '/'
        logoutUrl.searchParams.append('post_logout_redirect_uri', window.location.origin);
        
        // Add client_id as it's required by most OIDC providers to validate the redirect
        logoutUrl.searchParams.append('client_id', 'solve-web');

        // Optional: If we had the id_token, we should append id_token_hint here.
        // Since we just cleared storage, we'd need to capture it first if needed.

        window.location.href = logoutUrl.toString();
    } catch (e) {
        console.error('[authLogout] Failed to construct IdP logout URL:', e);
        window.location.href = '/';
    }
}
