'use client';

import React, { useState } from 'react';
import { StudyFolderIcon, CalendarIcon, CheckIcon, CrossIcon, CircleDownIcon } from './icons/Icons';
import AcceptDelegationModal from './AcceptDelegationModal';
import DeclineInvitationModal from './DeclineInvitationModal';
import ToastNotification from './ToastNotification';
import { useAcceptInvitation, useRejectInvitation } from '@/features/dashboard';

interface InvitationCardProps {
    invitationId: string;
    requesterName: string;
    studyName: string;
    requestedOn: string;
    requestedRole: string;
    studyId?: string;
}

export default function InvitationCard({ invitationId, requesterName, studyName, requestedOn, requestedRole, studyId }: InvitationCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [isDismissed, setIsDismissed] = useState(false);

    const { mutate: accept, isPending: isAccepting } = useAcceptInvitation();
    const { mutate: reject, isPending: isRejecting } = useRejectInvitation();

    const isPending = isAccepting || isRejecting;

    const handleAccept = () => {
        accept(invitationId, {
            onSuccess: () => {
                setToastMessage('Study invitation accepted successfully');
                setShowToast(true);
                setTimeout(() => {
                    setShowToast(false);
                    setIsDismissed(true);
                }, 3000);
            },
        });
    };

    const handleDecline = () => {
        reject(invitationId, {
            onSuccess: () => {
                setToastMessage('Study invitation rejected successfully');
                setShowToast(true);
                setTimeout(() => {
                    setShowToast(false);
                    setIsDismissed(true);
                }, 3000);
            },
        });
    };

    // Remove card from view after toast fades
    if (isDismissed) return null;

    return (
        <>
            <ToastNotification
                show={showToast}
                onClose={() => setShowToast(false)}
                message={toastMessage}
            />
            <div
                className="w-full h-auto p-4 md:p-5 rounded-[24px] flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-4 transition-all duration-300 bg-[#EEF2F9] border border-white shadow-sm hover:shadow-md"
            >
                <div className="flex items-center gap-4 flex-1 min-w-0 w-full">
                    {/* Invitation Icon Container */}
                    <div className="relative w-[54px] h-[54px] rounded-[14px] bg-[#E3EAF2] flex items-center justify-center flex-shrink-0">
                        <StudyFolderIcon className="w-6 h-6 text-[#597A99]" />
                        <div className="absolute -top-1.5 -right-1.5 w-6 h-6">
                            <CircleDownIcon className="text-[#597A99]" />
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-col gap-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[16px] leading-[24px]">
                            <span className="font-bold text-[#364153]">{requesterName}</span>
                            <span className="text-[#6A7282] lowercase">has requested to join</span>
                            <span className="font-bold text-[#597A99] hover:underline cursor-pointer break-words">
                                &quot;{studyName}&quot; {studyId && <span className="text-[13px] font-medium opacity-70">({studyId})</span>}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[14px] text-[#909090]">
                            <CalendarIcon className="w-4 h-4" />
                            <span>Requested on: {requestedOn}</span>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 w-full md:w-auto">
                    {/* Accept Button */}
                    <button
                        onClick={!isPending ? () => setIsModalOpen(true) : undefined}
                        disabled={isPending}
                        className={`h-[48px] flex-1 md:flex-none px-6 rounded-[16px] flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#597A99] to-[#8AA4C8] text-white font-bold text-[14px] transition-all hover:opacity-90 active:scale-95 ${isPending ? 'opacity-60 cursor-not-allowed' : ''}`}
                    >
                        <CheckIcon className="w-3.5 h-3.5" />
                        <span className="whitespace-nowrap">Accept Invitation</span>
                    </button>

                    {/* Reject Button */}
                    <button
                        onClick={!isPending ? () => setIsDeclineModalOpen(true) : undefined}
                        disabled={isPending}
                        className={`h-[48px] flex-1 md:flex-none px-6 rounded-[16px] flex items-center justify-center gap-2.5 bg-white border border-[#DEDEDE] text-[#364153] font-bold text-[14px] transition-all hover:bg-gray-50 active:scale-95 ${isPending ? 'opacity-60 cursor-not-allowed' : ''}`}
                    >
                        <CrossIcon className="w-3.5 h-3.5 text-[#364153]" />
                        <span className="whitespace-nowrap">Reject</span>
                    </button>
                </div>
            </div>

            <AcceptDelegationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                studyName={studyName}
                requestedRole={requestedRole}
                onAccept={handleAccept}
            />

            <DeclineInvitationModal
                isOpen={isDeclineModalOpen}
                onClose={() => setIsDeclineModalOpen(false)}
                requesterName={requesterName}
                onDecline={handleDecline}
            />
        </>
    );
}
