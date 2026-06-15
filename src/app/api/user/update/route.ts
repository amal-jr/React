import { NextRequest, NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function PUT(request: NextRequest) {
    const body = await request.json();

    try {
        const response = await fetch(BACKEND_ENDPOINTS.user.update, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        if (response.ok) {
            return new NextResponse(null, { status: 200 });
        }

        if (response.status === 400) {
            const errors: string[] = await response.json();
            return NextResponse.json(errors, { status: 400 });
        }

        return new NextResponse(null, { status: response.status });
    } catch {
        // Backend offline — mock success
    }

    return new NextResponse(null, { status: 200 });
}
