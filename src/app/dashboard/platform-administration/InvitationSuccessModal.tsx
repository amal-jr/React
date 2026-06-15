'use client';

import React from 'react';

interface InvitationSuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    email: string;
}

export default function InvitationSuccessModal({ isOpen, onClose, email }: InvitationSuccessModalProps) {
    if (!isOpen) return null;

    // Mask initial part of email for privacy as seen in Figma design
    const maskEmail = (email: string) => {
        const parts = email.split('@');
        if (parts.length !== 2) return email;
        const [username, domain] = parts;
        return `***${username.slice(-5)}@${domain}`;
    };

    return (
        <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#101727]/10 backdrop-blur-[12.5px] animate-in fade-in duration-300"
            onClick={onClose}
        >
            <div 
                className="w-full max-w-[450px] bg-white/95 rounded-[24px] shadow-[0px_25px_50px_rgba(54,65,83,0.35)] border border-[#E3F0EA] outline outline-1 outline-[#E3F0EA] -outline-offset-1 backdrop-blur-[10px] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header section with green gradient */}
                <div className="w-full p-[28px] bg-gradient-to-br from-[rgba(19,178,104,0.05)] via-[rgba(19,178,104,0.10)] to-[rgba(19,178,104,0.20)] flex flex-col gap-5 border-b border-[#E3F0EA]">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[#13B268] text-[20px] font-bold leading-[26px]">Invitation Sent Successfully</h2>
                    </div>
                    <div className="text-[#242A35] text-[16px] font-normal leading-[26px]">
                        <span>We’ve sent the invitation to the email address: </span>
                        <span className="font-semibold">{maskEmail(email)}</span>
                        <span>.</span>
                    </div>
                </div>

                {/* Footer section with button */}
                <div className="p-[20px] pb-[30px] flex items-center">
                    <button
                        onClick={onClose}
                        className="flex-1 h-12 px-[19px] py-3 bg-gradient-to-br from-[#B1BFE8] to-[#597A99] rounded-[16px] flex items-center justify-center transition-opacity hover:opacity-95 shadow-sm"
                        style={{ background: 'linear-gradient(204deg, #B1BFE8 0%, #597A99 100%)' }}
                    >
                        <span className="text-white text-[14px] font-bold leading-[19px]">Thank You</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
