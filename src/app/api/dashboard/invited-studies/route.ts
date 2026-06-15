import { NextResponse } from 'next/server';

export async function GET() {
    const studies = [
        {
            id: 'is-001',
            title: 'Rheumatoid Arthritis Phase 1',
            createDate: 'Jan 12 2026',
            role: 'Lead Coordinator',
            lastAccessed: 'Jan 04 2026',
            subjects: 120,
            showRecent: true
        },
        {
            id: 'is-002',
            title: 'Global Respiratory Phase 3',
            createDate: 'Jan 08 2026',
            role: 'Lead Coordinator',
            lastAccessed: 'Jan 03 2026',
            subjects: 156,
            showRecent: false
        },
        {
            id: 'is-003',
            title: 'Diabetic Retinopathy Screen',
            createDate: 'Jan 05 2026',
            role: 'Data Manager',
            lastAccessed: 'Jan 02 2026',
            subjects: 98,
            showRecent: false
        },
        {
            id: 'is-004',
            title: 'Cardiovascular Health Study',
            createDate: 'Dec 28 2025',
            role: 'Data Manager',
            lastAccessed: 'Dec 30 2025',
            subjects: 203,
            showRecent: false
        },
        {
            id: 'is-005',
            title: 'Alzheimer Prevention Trial',
            createDate: 'Dec 20 2025',
            role: 'Site Coordinator',
            lastAccessed: 'Dec 29 2025',
            subjects: 145,
            showRecent: true
        },
        {
            id: 'is-006',
            title: 'Cancer Immunotherapy Phase 2',
            createDate: 'Dec 15 2025',
            role: 'Lead Coordinator',
            lastAccessed: 'Dec 27 2025',
            subjects: 178,
            showRecent: false
        },
        {
            id: 'is-007',
            title: 'Diabetes Management Protocol',
            createDate: 'Dec 10 2025',
            role: 'Research Assistant',
            lastAccessed: 'Dec 26 2025',
            subjects: 134,
            showRecent: false
        },
        {
            id: 'is-008',
            title: 'Pediatric Vaccine Study',
            createDate: 'Dec 05 2025',
            role: 'Lead Coordinator',
            lastAccessed: 'Dec 25 2025',
            subjects: 221,
            showRecent: false
        }
    ];

    return NextResponse.json(studies);
}
