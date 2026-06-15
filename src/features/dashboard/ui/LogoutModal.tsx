'use client';

import React from 'react';

interface LogoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function LogoutModal({
    isOpen,
    onClose,
    onConfirm
}: LogoutModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] overflow-y-auto scrollbar-hide font-inter">
            <div className="flex min-h-screen items-center justify-center p-4">
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300"
                    onClick={onClose}
                ></div>

                {/* Modal Container */}
                <div
                    className="relative w-full max-w-[450px] bg-[#1C2130] shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-[24px] border border-white/10 flex flex-col gap-8 pb-[30px] animate-in fade-in zoom-in-95 duration-200 overflow-hidden"
                >
                {/* Header Section */}
                <div
                    className="self-stretch p-7 flex flex-col gap-5 bg-gradient-to-br from-[#E65D53]/10 via-[#E65D53]/5 to-transparent border-b border-white/5"
                >
                    <div className="flex justify-between items-start">
                        <div className="text-[#E65D53] text-[20px] font-bold leading-[26px]">
                            Logout
                        </div>
                    </div>
                    <div className="text-white/90 text-[16px] font-normal leading-[26px]">
                        Are you sure you want to logout from this device?
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="self-stretch px-5 flex items-center gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 min-h-[48px] px-5 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                    >
                        <span className="text-center text-white text-sm font-bold leading-[19px]">
                            Cancel
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                        className="flex-1 min-h-[48px] px-5 py-3 bg-[#E65D53] rounded-2xl flex items-center justify-center hover:bg-[#D54C42] transition-colors shadow-lg shadow-[#E65D53]/20"
                    >
                        <span className="text-center text-white text-sm font-bold leading-[19px]">
                            Logout
                        </span>
                    </button>
                </div>
            </div>
        </div>
    </div>
);
}
