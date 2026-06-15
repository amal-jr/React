import { NextRequest, NextResponse } from 'next/server';

/**
 * Proxy Route for SignalR Hubs
 * This route "drills" the Origin header to bypass CORS restrictions on the backend SignalR hub.
 */

export async function GET(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
    return handleProxy(request, params);
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
    return handleProxy(request, params);
}

async function handleProxy(request: NextRequest, paramsPromise: Promise<{ path?: string[] }>) {
    const params = await paramsPromise;
    const path = params.path?.join('/') || '';
    const searchParams = request.nextUrl.searchParams.toString();
    
    // The actual Azure Hub endpoint
    const targetBaseUrl = 'https://edc-devapi-ebdcd5ahc3g7h5bz.northcentralus-01.azurewebsites.net/hubs/v1/notifications';
    
    const targetUrl = `${targetBaseUrl}${path ? '/' + path : ''}${searchParams ? '?' + searchParams : ''}`;
    
    // Clone headers and inject the production Origin
    const requestHeaders = new Headers(request.headers);
    
    // We "drill" the origin to match what the backend expects (production site)
    requestHeaders.set('Origin', 'https://edc-dev-web.azurewebsites.net');
    
    // Remove the 'host' header so the destination server sees its own host
    requestHeaders.delete('host');

    try {
        const fetchOptions: RequestInit = {
            method: request.method,
            headers: requestHeaders,
            redirect: 'follow',
        };

        if (request.method === 'POST') {
            fetchOptions.body = await request.arrayBuffer();
            // @ts-ignore - 'duplex' is required for streaming bodies in newer Node.js versions
            fetchOptions.duplex = 'half';
        }

        const response = await fetch(targetUrl, fetchOptions);

        // Copy response headers and clean up potential issues
        const responseHeaders = new Headers(response.headers);
        responseHeaders.delete('content-encoding'); // Let Next.js handle compression

        return new NextResponse(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers: responseHeaders,
        });
    } catch (error) {
        console.error('[SignalR Proxy Error]:', error);
        return new NextResponse('SignalR Proxy failed', { status: 502 });
    }
}
