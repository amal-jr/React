'use client';

import React from 'react';

interface DeclineInvitationModalProps {
    isOpen: boolean;
    onClose: () => void;
    requesterName: string;
    onDecline: () => void;
}

export default function DeclineInvitationModal({
    isOpen,
    onClose,
    requesterName,
    onDecline
}: DeclineInvitationModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center font-inter">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div
                className="relative w-[450px] bg-bg-card shadow-card rounded-[24px] border border-border-primary flex flex-col gap-8 pb-[30px] animate-in fade-in zoom-in-95 duration-200 overflow-hidden"
            >
                {/* Header Section */}
                <div
                    className="self-stretch p-7 flex flex-col gap-5 bg-gradient-to-br from-error/5 via-error/10 to-transparent border-b border-border-primary"
                >
                    <div className="flex justify-between items-start">
                        <div className="text-error text-xl font-bold leading-[26px]">
                            Decline Request?
                        </div>
                    </div>
                    <div className="text-text-primary text-base font-normal leading-[26px]">
                        Are you sure you want to decline this invitation?<br />
                        {requesterName} will be notified of your decision.
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="self-stretch px-5 flex items-center gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 min-h-[48px] px-5 py-3 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-center hover:bg-bg-muted transition-colors shadow-pill"
                    >
                        <span className="text-center text-text-primary text-sm font-bold leading-[19px]">
                            Cancel
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            onDecline();
                            onClose();
                        }}
                        className="w-[271px] h-[48px] px-5 py-3 bg-error rounded-2xl flex items-center justify-center hover:opacity-90 transition-opacity shadow-card"
                    >
                        <span className="text-center text-white text-sm font-bold leading-[19px]">
                            Confirm Decline
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
