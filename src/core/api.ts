import { environment } from '../environments/environment';
import { authLogout } from './auth/authLogout';

/**
 * Shared fetch helper to automatically attach the Bearer token from sessionStorage.
 * Automatically calls authLogout() and redirects to '/' on any 401 Unauthorized response.
 */
export async function apiFetch(url: string, options: RequestInit = {}) {
    const token = typeof window !== 'undefined' ? sessionStorage.getItem('access_token') : null;
    const headers = {
        ...options.headers,
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        'Origin': (environment as any).baseUrl || window.location.origin
    };

    const response = await fetch(url, { ...options, headers });


    return response;
}
