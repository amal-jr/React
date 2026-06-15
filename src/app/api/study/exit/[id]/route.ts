import { NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function PUT(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    console.log('[API Proxy] EXIT STUDY triggered for id:', id);

    try {
        const url = BACKEND_ENDPOINTS.study.exit(id);
        console.log('[API Proxy] Forwarding to backend:', url);

        const response = await fetch(url, {
            method: 'PUT',
        });

        console.log('[API Proxy] Backend response status:', response.status);

        if (response.ok) {
            return new NextResponse(null, { status: 200 });
        }

        if (response.status === 400) {
            const errorText = await response.text();
            console.warn('[API Proxy] Backend 400 error:', errorText);
            return new NextResponse(errorText, { status: 400 });
        }

        return new NextResponse(null, { status: response.status });
    } catch (error) {
        console.error('[API Proxy] Fetch error:', error);
        // Mock successful exit if backend is unreachable
        console.log('[API Proxy] Falling back to mock success');
    }

    return new NextResponse(null, { status: 200 });
}
