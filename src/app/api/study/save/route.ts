import { NextRequest, NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function POST(request: NextRequest) {
    const body = await request.json();

    // --- Try the real backend first ---
    try {
        const response = await fetch(BACKEND_ENDPOINTS.study.save, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        if (response.ok) {
            const data = await response.json();
            return NextResponse.json(data);
        }

        // Real backend replied with an error status — bubble it up
        const errorData = await response.json().catch(() => ({}));
        return NextResponse.json(errorData, { status: response.status });

    } catch {
        // Backend is unreachable (not running). Fall through to mock.
    }

    // --- Mock fallback (backend offline / dev) ---
    const mockId = `mock-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    return NextResponse.json({
        isSucceeded: true,
        statusCode: 200,
        message: 'Record Created Successfully (mock)',
        messagesDetails: null,
        data: { id: mockId },
    });
}
