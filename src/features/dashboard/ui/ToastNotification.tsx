'use client';

import React from 'react';

interface ToastNotificationProps {
    show: boolean;
    onClose: () => void;
    message: string;
    variant?: 'success' | 'error';
}

export default function ToastNotification({ show, onClose, message, variant = 'success' }: ToastNotificationProps) {
    if (!show) return null;

    const isError = variant === 'error';

    return (
        <div className="fixed top-[88px] right-8 flex items-center gap-3 px-6 py-4 bg-white dark:bg-[#1C2130] border border-gray-200 dark:border-[#364153] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] z-[9999] transition-all duration-300 transform translate-x-0 opacity-100">
            {/* Icon Container */}
            <div className={`w-[34px] h-[34px] rounded-full flex items-center justify-center flex-shrink-0 border ${isError ? 'bg-[#E65D53]/15 border-[#E65D53]/20' : 'bg-brand-light/15 border-brand-primary/20'}`}>
                {isError ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E65D53" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                ) : (
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                        <path
                            d="M1 5L5 9L13 1"
                            className="stroke-brand-primary"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                )}
            </div>

            {/* Message */}
            <span className={`text-[15px] font-semibold font-inter ${isError ? 'text-[#E65D53]' : 'text-text-primary'}`}>
                {message}
            </span>

            {/* Close Button */}
            <button
                onClick={onClose}
                className={`ml-4 p-1 rounded-full transition-colors ${isError ? 'text-[#E65D53] hover:bg-[#E65D53]/15' : 'text-brand-primary hover:bg-brand-light/15'}`}
                aria-label="Close notification"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
}
