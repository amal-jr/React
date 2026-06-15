import { NextResponse } from 'next/server';
import { BACKEND_ENDPOINTS } from '@/core/endpoints';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ userId: string }> }
) {
    const { userId } = await params;

    try {
        const response = await fetch(BACKEND_ENDPOINTS.invitation.pending(userId));

        if (response.ok) {
            const data = await response.json();
            return NextResponse.json(data);
        }
    } catch {
        // Backend offline — fall through to mock
    }

    // Mock fallback with the New Structured Data
    return NextResponse.json({
        isSucceeded: true,
        statusCode: 200,
        message: "API call successful (Mock Fallback)",
        data: [
            {
                id: 'inv-001',
                invitedAt: '2026-01-10T00:00:00Z',
                study: {
                    name: 'Cardiovascular Health Monitoring Study',
                    id: 'study-1'
                },
                inviter: {
                    fullName: 'Dr. Sarah Mitchell',
                    userRoles: [{ role: { name: 'Lead Coordinator' } }]
                }
            },
            {
                id: 'inv-002',
                invitedAt: '2026-01-08T00:00:00Z',
                study: {
                    name: 'Diabetes Prevention Program Phase 3',
                    id: 'study-2'
                },
                inviter: {
                    fullName: 'Dr. James Chen',
                    userRoles: [{ role: { name: 'Data Manager' } }]
                }
            },
            {
                id: 'inv-003',
                invitedAt: '2026-01-12T00:00:00Z',
                study: {
                    name: 'Bio-Neural Signal Mapping',
                    id: 'study-3'
                },
                inviter: {
                    fullName: 'Dr. Aris Thorne',
                    userRoles: [{ role: { name: 'Lead Coordinator' } }]
                }
            },
            {
                id: 'inv-004',
                invitedAt: '2026-01-11T00:00:00Z',
                study: {
                    name: 'Chronic Pain Management Protocol',
                    id: 'study-4'
                },
                inviter: {
                    fullName: 'Dr. Emily Rodriguez',
                    userRoles: [{ role: { name: 'Site Coordinator' } }]
                }
            }
        ]
    });
}
