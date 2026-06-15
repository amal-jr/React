import { environment } from "../../environments/environment";

/**
 * Manually refreshes the access token using the refresh_token grant type.
 * This implementation follows the specific payload requirements provided.
 */
export async function manualRefreshToken(): Promise<string | null> {
    const refreshToken = sessionStorage.getItem('refresh_token'); // Or wherever it's stored
    
    if (!refreshToken) {
        console.error("[Auth] No refresh token found in storage.");
        return null;
    }

    try {
        const payload = new URLSearchParams({
            grant_type: 'refresh_token',
            scope: 'openid profile email offline_access',
            refresh_token: refreshToken,
            client_id: environment.clientId,
            client_secret: (environment as any).clientSecret || 'solve-web-secret'
        });

        console.log("[Auth] Sending manual refresh request with payload:", Object.fromEntries(payload));

        const response = await fetch(`${environment.idpIssuer}/connect/token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: payload
        });

        if (!response.ok) {
            throw new Error(`Refresh token call failed: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.access_token) {
            sessionStorage.setItem('access_token', data.access_token);
            if (data.refresh_token) {
                sessionStorage.setItem('refresh_token', data.refresh_token);
            }
            console.log("[Auth] Token refreshed successfully via manual call.");
            return data.access_token;
        }

        return null;
    } catch (err) {
        console.error("[Auth] Error during manual token refresh:", err);
        return null;
    }
}
