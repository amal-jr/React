import { NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    const { userId } = await params;

    try {
        const response = await fetch(BACKEND_ENDPOINTS.invitation.accepted(userId));

        if (response.ok) {
            const data = await response.json();
            return NextResponse.json(data);
        }
    } catch (error) {
        console.error('[API Proxy] Error fetching invited studies:', error);
    }

    // Mock fallback with the REAL API structure
    return NextResponse.json({
        isSucceeded: true,
        statusCode: 200,
        message: "API call successful (Mock Fallback)",
        data: [
            {
                id: 'inv-acc-001',
                studyId: 'study-inv-1',
                study: {
                    name: 'Rheumatoid Arthritis Phase 1',
                    description: 'Phase 1 clinical trial',
                    id: 'study-inv-1',
                    createdAt: '2026-01-12T00:00:00Z',
                    lastaccesseddate: '2026-01-04T00:00:00Z',
                    entityState: 1
                },
                invitedAt: '2026-01-10T00:00:00Z',
                status: 2
            },
            {
                id: 'inv-acc-002',
                studyId: 'study-inv-2',
                study: {
                    name: 'Global Respiratory Phase 3',
                    description: 'Global phase 3 study',
                    id: 'study-inv-2',
                    createdAt: '2026-01-08T00:00:00Z',
                    lastaccesseddate: '2026-01-03T00:00:00Z',
                    entityState: 1
                },
                invitedAt: '2026-01-08T00:00:00Z',
                status: 2
            },
            {
                id: 'inv-acc-003',
                studyId: 'study-inv-3',
                study: {
                    name: 'Diabetic Retinopathy Screen',
                    description: 'Screening for diabetic retinopathy',
                    id: 'study-inv-3',
                    createdAt: '2026-01-05T00:00:00Z',
                    lastaccesseddate: '2026-01-02T00:00:00Z',
                    entityState: 1
                },
                invitedAt: '2026-01-05T00:00:00Z',
                status: 2
            }
        ]
    });
}
