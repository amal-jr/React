'use client';

import React from 'react';
import InvitationCard from './InvitationCard';
import { useInvitations } from '@/features/dashboard';

// TODO: Replace with user ID from auth session
const CURRENT_USER_ID = 'user-uuid';

export default function InvitationsSection() {
    const { data: invitations, isLoading } = useInvitations();
    const scrollRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const onWheel = (e: WheelEvent) => {
            if (e.deltaY === 0) return;
            e.preventDefault();
            el.scrollTo({
                left: el.scrollLeft + e.deltaY,
                behavior: 'smooth'
            });
        };

        el.addEventListener('wheel', onWheel);
        return () => el.removeEventListener('wheel', onWheel);
    }, []);
    console.log('invitations', invitations);

    return (
        <div className="mb-10 mr-[0px] max-md:mr-0">
            {/* Content Container */}
            <div className="w-full flex flex-col gap-4">
                {/* Section Header */}
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 bg-[#909090] rounded-sm"></div>
                    <div className="text-[#909090] text-[14px] font-bold uppercase tracking-wider">
                        Pending Invitations
                    </div>
                    <div className="h-[26px] px-2 rounded-lg border border-[#B1BFE8] flex items-center justify-center">
                        <span className="text-[#597A99] text-[14px] font-medium">
                            {isLoading ? '...' : invitations?.length || 0}
                        </span>
                    </div>
                </div>

                {/* Vertical Stack of Cards */}
                <div className="flex flex-col gap-4">
                    {isLoading ? (
                        <>
                            <div className="w-full h-[84px] bg-gray-100 animate-pulse rounded-[24px]" />
                            <div className="w-full h-[84px] bg-gray-100 animate-pulse rounded-[24px]" />
                        </>
                    ) : (
                        invitations?.map((invitation) => (
                            <InvitationCard
                                key={invitation.id}
                                invitationId={invitation.id}
                                requesterName={invitation.invitedBy}
                                studyName={invitation.studyName}
                                requestedOn={invitation.invitedDate}
                                requestedRole={invitation.role}
                                studyId={invitation.studyId}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
