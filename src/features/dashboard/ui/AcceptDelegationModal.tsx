'use client';

import React from 'react';

interface AcceptDelegationModalProps {
    isOpen: boolean;
    onClose: () => void;
    studyName: string;
    requestedRole: string;
    onAccept: () => void;
}

export default function AcceptDelegationModal({
    isOpen,
    onClose,
    studyName,
    requestedRole,
    onAccept
}: AcceptDelegationModalProps) {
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
                    className="self-stretch p-7 flex flex-col gap-5 bg-gradient-to-br from-brand-light/5 via-brand-light/10 to-transparent border-b border-border-primary"
                >
                    <div className="flex justify-between items-center">
                        <div className="text-text-primary text-xl font-bold leading-[26px]">
                            Accept Delegation?
                        </div>
                    </div>
                    <div className="text-text-primary text-base font-normal leading-[26px]">
                        By accepting, your professional identity will be bound to the "{studyName}" audit trail as a {requestedRole}.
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
                            onAccept();
                            onClose();
                        }}
                        className="w-[271px] h-[48px] px-5 py-3 rounded-2xl flex items-center justify-center hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-light to-brand-primary shadow-card"
                    >
                        <span className="text-center text-white text-sm font-bold leading-[19px]">
                            Accept Invitation
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}
