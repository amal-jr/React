'use client';

import React from 'react';

interface TerminateSubscriptionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function TerminateSubscriptionModal({ isOpen, onClose, onConfirm }: TerminateSubscriptionModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-error/10 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div className="relative w-full max-w-[500px] max-h-[90vh] overflow-y-auto bg-bg-card rounded-[24px] shadow-card flex flex-col animate-in fade-in zoom-in-95 duration-200">

                {/* Header Section with Gradient */}
                <div className="pt-8 px-8 pb-4 bg-gradient-to-b from-error/5 via-error/10 to-bg-card">
                    <h2 className="text-error text-xl font-bold mb-4">
                        Cancel Subscription?
                    </h2>
                    <p className="text-text-primary text-[15px] leading-relaxed">
                        Termination will immediately revoke write-access for all clinical nodes. Historical data remains available for export under compliance retention policies.
                    </p>
                </div>

                <div className="p-8 pt-4 flex items-center gap-4">
                    <button
                        onClick={onClose}
                        className="flex-1 h-[48px] rounded-xl border border-border-primary bg-bg-card text-text-primary text-sm font-bold flex items-center justify-center hover:bg-bg-muted transition-colors shadow-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 h-[48px] rounded-xl bg-error text-white text-sm font-bold flex items-center justify-center shadow-pill hover:opacity-90 transition-opacity"
                    >
                        Confirm Termination
                    </button>
                </div>
            </div>
        </div>
    );
}
