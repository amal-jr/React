import { NextRequest, NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';



export async function POST(request: NextRequest) {
    const body = await request.json();

    // --- Try the real backend first ---
    try {
        const response = await fetch(BACKEND_ENDPOINTS.user.changePassword, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        if (response.ok) {
            // 200 response has an empty body
            return new NextResponse(null, { status: 200 });
        }

        if (response.status === 400) {
            // 400 returns a string[] of validation / business errors
            const errors: string[] = await response.json();
            return NextResponse.json(errors, { status: 400 });
        }

        return new NextResponse(null, { status: response.status });

    } catch {
        // Backend is unreachable — return mock success so dev flow is unblocked
    }

    // --- Mock fallback ---
    return new NextResponse(null, { status: 200 });
}
