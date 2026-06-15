import { NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;

    try {
        const response = await fetch(BACKEND_ENDPOINTS.user.getById(id));

        if (response.ok) {
            const data = await response.json();
            return NextResponse.json(data);
        }

        return new NextResponse(null, { status: response.status });
    } catch {
        // Backend offline — return mock data so the UI renders
    }

    // Mock fallback
    return NextResponse.json({
        id,
        userName: 'ryan.brooks',
        email: 'ryan.brooks@company.com',
        firstName: 'Ryan',
        lastName: 'Brooks',
        phoneNumber: '(248) 250-9951',
        twoFactorEnabled: false,
    });
}
