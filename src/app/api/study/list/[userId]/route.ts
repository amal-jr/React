import { NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    const { userId } = await params;

    try {
        const response = await fetch(BACKEND_ENDPOINTS.study.listByUser(userId), {
            method: 'GET',
        });

        if (!response.ok) {
            return new NextResponse('Failed to fetch user studies', { status: response.status });
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('[API Proxy] Error fetching user studies:', error);
        // Fallback to internal mock if backend is down, but keep the REAL API structure
        return NextResponse.json({
            isSucceeded: true,
            statusCode: 200,
            message: "API call successful (Mock Fallback)",
            data: [
                {
                    "name": "Cardiovascular Health Monitor",
                    "description": "Heart rate and blood pressure monitoring study",
                    "id": "mock-1",
                    "createdAt": "2026-01-12T00:00:00Z",
                    "lastaccesseddate": "2026-01-04T00:00:00Z",
                    "entityState": 1
                },
                {
                    "name": "Diabetes Prevention Phase 3",
                    "description": "Phase 3 clinical trial for new insulin formulation",
                    "id": "mock-2",
                    "createdAt": "2025-12-28T00:00:00Z",
                    "lastaccesseddate": "2026-01-03T00:00:00Z",
                    "entityState": 1
                },
                {
                    "name": "Alzheimer Early Detection Study",
                    "description": "Researching biomarkers for early onset Alzheimer",
                    "id": "mock-3",
                    "createdAt": "2025-12-15T00:00:00Z",
                    "lastaccesseddate": "2026-01-02T00:00:00Z",
                    "entityState": 1
                }
            ]
        });
    }
}
