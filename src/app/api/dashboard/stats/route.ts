import { NextResponse } from 'next/server';

export async function GET() {
    const stats = {
        userName: 'Dr. Emily Rodriguez',
        role: 'Principal Investigator',
        totalStudies: 8,
        invitedStudiesCount: 8,
        invitationCount: 2,
        isPremium: true
    };

    return NextResponse.json(stats);
}
