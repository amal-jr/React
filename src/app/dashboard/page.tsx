'use client';

import React from 'react';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import DashboardStats from '@/features/dashboard/ui/DashboardStats';
import StudyListSection from '@/features/dashboard/ui/StudyListSection';

export default function DashboardPage() {
    React.useEffect(() => {
        // Prevent back button by pushing the current state to the history stack
        window.history.pushState(null, '', window.location.href);
        
        const handlePopState = () => {
            window.history.pushState(null, '', window.location.href);
        };

        window.addEventListener('popstate', handlePopState);

        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    return (
        <div className="min-h-screen bg-bg-page overflow-x-hidden flex flex-col">
            <DashboardHeader />

            {/* Main Content */}
            <main className="flex-1 flex flex-col gap-4 py-6">
                <DashboardStats />
                <StudyListSection />
            </main>
        </div>
    );
}
