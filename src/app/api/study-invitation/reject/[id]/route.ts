import { NextRequest, NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function PUT(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    try {
        const response = await fetch(BACKEND_ENDPOINTS.invitation.reject(id), {
            method: 'PUT',
        });

        if (response.ok) {
            const data = await response.json();
            return NextResponse.json(data);
        }

        return new NextResponse(null, { status: response.status });
    } catch {
        // Mock fallback
    }

    return NextResponse.json({
        isSucceeded: true,
        statusCode: 200,
        message: 'Invitation Rejected Successfully (mock)',
        messagesDetails: null,
        data: '',
    });
}
