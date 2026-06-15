'use client';

import React from 'react';

interface ActivateUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function ActivateUserModal({ isOpen, onClose, onConfirm }: ActivateUserModalProps) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#102028]/10 backdrop-blur-[12.5px] animate-in fade-in duration-300"
            onClick={onClose}
        >
            <div
                className="w-full max-w-[450px] bg-white/95 rounded-[24px] shadow-[0px_25px_50px_rgba(52,141,225,0.20)] border border-[#E3F0EA] outline outline-1 outline-[#E3F0EA] -outline-offset-1 backdrop-blur-[10px] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header section with gradient */}
                <div className="w-full p-[28px] bg-gradient-to-br from-[#F8FAFC] via-[#F3F8FF] to-[#EBF4FF] flex flex-col gap-5 border-b border-[#E3F0EA]">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[#348DE1] text-[20px] font-bold leading-[26px]">Activate User</h2>
                    </div>
                    <p className="text-[#242A35] text-[16px] font-normal leading-[26px]">
                        Are you sure you want to activate this user? Activating will allow the user to log in and perform all activities.
                    </p>
                </div>

                {/* Footer section with buttons */}
                <div className="p-[20px] pb-[30px] flex items-center gap-[12px]">
                    <button
                        onClick={onClose}
                        className="flex-1 h-12 px-5 py-3 bg-white rounded-[16px] outline outline-1 outline-[#B1BFE8] -outline-offset-1 flex items-center justify-center transition-all hover:bg-[#F8FAFC]"
                    >
                        <span className="text-[#364153] text-[14px] font-bold leading-[19px]">Cancel</span>
                    </button>
                    <button
                        onClick={onConfirm}
                        className="w-[271px] h-12 px-[19px] py-3 bg-gradient-to-br from-[#79BCFB] to-[#348DE1] rounded-[16px] flex items-center justify-center transition-opacity hover:opacity-90 shadow-lg shadow-[#348DE1]/20"
                    >
                        <span className="text-white text-[14px] font-bold leading-[19px]">Activate Now</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
