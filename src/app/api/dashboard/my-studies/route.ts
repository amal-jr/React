import { NextResponse } from 'next/server';

export async function GET() {
    const studies = [
        {
            id: 'ms-001',
            title: 'Cardiovascular Health Monitor',
            createDate: 'Jan 12 2026',
            role: 'Principal Investigator',
            lastAccessed: 'Jan 04 2026',
            subjects: 245,
            sites: 8,
            status: 'Active',
            showRecent: true
        },
        {
            id: 'ms-002',
            title: 'Diabetes Prevention Phase 3',
            createDate: 'Dec 28 2025',
            role: 'Lead Coordinator',
            lastAccessed: 'Jan 03 2026',
            subjects: 189,
            sites: 6,
            status: 'Active',
            showRecent: false
        },
        {
            id: 'ms-003',
            title: 'Alzheimer Early Detection Study',
            createDate: 'Dec 15 2025',
            role: 'Data Manager',
            lastAccessed: 'Jan 02 2026',
            subjects: 312,
            sites: 12,
            status: 'Active',
            showRecent: true
        },
        {
            id: 'ms-004',
            title: 'Cancer Immunotherapy Trial',
            createDate: 'Nov 20 2025',
            role: 'Site Coordinator',
            lastAccessed: 'Dec 30 2025',
            subjects: 156,
            sites: 5,
            status: 'Active',
            showRecent: false
        },
        {
            id: 'ms-005',
            title: 'Respiratory Disease Analysis',
            createDate: 'Nov 10 2025',
            role: 'Research Assistant',
            lastAccessed: 'Dec 28 2025',
            subjects: 203,
            sites: 7,
            status: 'Active',
            showRecent: false
        },
        {
            id: 'ms-006',
            title: 'Pediatric Vaccine Safety Study',
            createDate: 'Oct 25 2025',
            role: 'Lead Coordinator',
            lastAccessed: 'Dec 27 2025',
            subjects: 421,
            sites: 15,
            status: 'Active',
            showRecent: false
        },
        {
            id: 'ms-007',
            title: 'Mental Health Outcomes Research',
            createDate: 'Oct 12 2025',
            role: 'Principal Investigator',
            lastAccessed: 'Dec 25 2025',
            subjects: 178,
            sites: 4,
            status: 'Active',
            showRecent: false
        },
        {
            id: 'ms-008',
            title: 'Chronic Pain Management Protocol',
            createDate: 'Sep 30 2025',
            role: 'Data Manager',
            lastAccessed: 'Dec 22 2025',
            subjects: 267,
            sites: 9,
            status: 'Active',
            showRecent: false
        }
    ];

    return NextResponse.json(studies);
}
