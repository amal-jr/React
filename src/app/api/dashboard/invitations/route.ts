import { NextResponse } from 'next/server';

export async function GET() {
    const invitations = [
        {
            id: 'inv-001',
            invitedBy: 'Dr. Sarah Mitchell',
            studyName: 'Cardiovascular Health Monitoring Study',
            invitedDate: 'Jan 10 2026',
            role: 'Lead Coordinator'
        },
        {
            id: 'inv-002',
            invitedBy: 'Dr. James Chen',
            studyName: 'Diabetes Prevention Program Phase 3',
            invitedDate: 'Jan 08 2026',
            role: 'Data Manager'
        },
        {
            id: 'inv-003',
            invitedBy: 'Dr. Aris Thorne',
            studyName: 'Bio-Neural Signal Mapping',
            invitedDate: 'Jan 12 2026',
            role: 'Lead Coordinator'
        },
        {
            id: 'inv-004',
            invitedBy: 'Dr. Emily Rodriguez',
            studyName: 'Chronic Pain Management Protocol',
            invitedDate: 'Jan 11 2026',
            role: 'Site Coordinator'
        }
    ];

    return NextResponse.json(invitations);
}
