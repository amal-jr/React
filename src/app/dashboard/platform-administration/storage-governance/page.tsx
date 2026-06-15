'use client';

import { ProfileIcon } from '@/features/dashboard/ui/icons/Icons';

export default function StorageGovernancePage() {
    return (
        <div className="w-full p-20 flex flex-col items-center justify-center bg-bg-card rounded-[24px] border border-border-primary shadow-card">
            <ProfileIcon className="w-16 h-16 text-text-muted mb-4 opacity-20" />
            <h3 className="text-text-primary text-xl font-bold">Storage Governance</h3>
            <p className="text-text-muted">Content for this section is coming soon.</p>
        </div>
    );
}
