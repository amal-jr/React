import { NextResponse } from 'next/server';

export async function GET() {
    const subscription = {
        plan: 'Premium',
        pricing: '1,249.00',
        nextInvoice: 'Jan 12 2026',
        transactions: [
            {
                id: 'txn-001',
                date: 'Dec 12, 2025',
                description: 'Premium Subscription',
                amount: '$1,249.00',
                status: 'Paid'
            },
            {
                id: 'txn-002',
                date: 'Nov 12, 2025',
                description: 'Premium Subscription',
                amount: '$1,249.00',
                status: 'Paid'
            },
            {
                id: 'txn-003',
                date: 'Oct 12, 2025',
                description: 'Premium Subscription',
                amount: '$1,249.00',
                status: 'Paid'
            },
            {
                id: 'txn-004',
                date: 'Sep 12, 2025',
                description: 'Premium Subscription',
                amount: '$1,249.00',
                status: 'Paid'
            },
            {
                id: 'txn-005',
                date: 'Aug 12, 2025',
                description: 'Premium Subscription',
                amount: '$1,249.00',
                status: 'Paid'
            }
        ]
    };

    return NextResponse.json(subscription);
}
