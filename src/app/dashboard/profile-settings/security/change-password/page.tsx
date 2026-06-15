'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import ProfileSidebar from '@/features/dashboard/ui/ProfileSidebar';

const MenuIcon = ({ className }: { className?: string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor">
        <path d="M4 6H20M4 12H20M4 18H20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
import { SaveIcon } from '@/features/dashboard/ui/icons/Icons';
import { useChangePassword } from '@/features/dashboard';

// Eye Icon Component
const EyeIcon = ({ visible, onClick }: { visible: boolean; onClick: () => void }) => (
    <button onClick={onClick} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#909090] hover:text-[#747474] transition-colors focus:outline-none">
        {visible ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
        )}
    </button>
);

// Success checkmark icon
const CheckCircleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);

export default function ChangePasswordPage() {
    const router = useRouter();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Visibility toggles
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    // Controlled form state
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Local validation error (confirm mismatch)
    const [validationError, setValidationError] = useState<string | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);

    const { mutate, isPending, error, reset } = useChangePassword();

    // Derive error message — server errors come back as newline-joined strings
    const apiErrors = error instanceof Error ? error.message.split('\n') : [];

    const handleSubmit = () => {
        setValidationError(null);
        reset();

        if (!currentPassword) {
            setValidationError('Current password is required.');
            return;
        }
        if (!newPassword) {
            setValidationError('New password is required.');
            return;
        }
        if (newPassword !== confirmPassword) {
            setValidationError('New passwords do not match.');
            return;
        }

        // TODO: replace with the actual user ID from auth session
        const CURRENT_USER_ID = '2a1fcbd9-600f-4c39-8467-b87c95880169';
        mutate(
            { currentPassword, newPassword },
            {
                onSuccess: () => {
                    setShowSuccess(true);
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                    setTimeout(() => {
                        setShowSuccess(false);
                        router.push('/dashboard/profile-settings/security');
                    }, 2000);
                },
            }
        );
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA]">
            <DashboardHeader variant="back" backUrl="/dashboard" backText="Back to Dashboard" />

            <main className="mx-auto px-[40px] max-md:px-6 py-10 pt-[20px]">
                <div className="flex gap-5 items-start">
                    {/* Reusable Sidebar */}
                    <ProfileSidebar
                        activeItem="security"
                        isOpen={isSidebarOpen}
                        onClose={() => setIsSidebarOpen(false)}
                    />

                    {/* Main Content Area */}
                    <div
                        className="flex-1 rounded-[24px] p-7 max-md:p-5 flex flex-col gap-[28px] bg-[#FAFAF9]"
                        style={{
                            background: 'linear-gradient(151deg, #F8FAFC 0%, #FAFAF9 50%, #F9FAFB 100%)',
                            boxShadow: '0px 15px 50px -12px rgba(0, 0, 0, 0.15)',
                            border: '4px solid white',
                        }}
                    >
                        {/* Header Section */}
                        <div className="flex items-center gap-3 w-full relative">
                            <button
                                onClick={() => router.push('/dashboard/profile-settings/security')}
                                className="bg-white border border-[#F0F0F0] p-3 rounded-[12px] flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 18L9 12L15 6" stroke="#364153" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <div className="flex flex-col gap-1 grow">
                                <div className="flex items-center justify-between w-full">
                                    <h1 className="text-[#364153] text-[24px] font-bold leading-[34px] font-[family-name:var(--font-inter)]">Change Password</h1>
                                    <button
                                        className="md:hidden p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors"
                                        onClick={() => setIsSidebarOpen(true)}
                                    >
                                        <MenuIcon className="w-6 h-6" />
                                    </button>
                                </div>
                                <p className="text-[#747474] text-[16px] leading-[26px] font-[family-name:var(--font-inter)]">Ensure your account is secure by updating your password.</p>
                            </div>
                        </div>

                        {/* Form Section */}
                        <div className="relative w-full flex flex-col gap-6 pt-5">

                            {/* Current Password */}
                            <div className={`min-h-[55px] w-full bg-white rounded-xl border-[0.5px] relative px-5 flex items-center mt-4 transition-all ${validationError && !currentPassword ? 'border-[#E65D53]' : 'border-[#DEDEDE]'}`}>
                                <label className="absolute -top-[25px] left-[-1px] text-[#747474] text-[14px] font-semibold bg-transparent">Current Password</label>
                                <input
                                    type={showCurrent ? 'text' : 'password'}
                                    value={currentPassword}
                                    onChange={(e) => {
                                        setCurrentPassword(e.target.value);
                                        setValidationError(null);
                                        reset();
                                    }}
                                    placeholder="Enter current password"
                                    disabled={isPending}
                                    className="w-full h-full bg-transparent outline-none text-[#242A35] text-base font-normal pr-10 py-4 disabled:opacity-60"
                                />
                                <EyeIcon visible={showCurrent} onClick={() => setShowCurrent(!showCurrent)} />
                            </div>

                            {/* Hints Box */}
                            <div className="bg-[rgba(217,217,217,0.15)] border border-[rgba(217,217,217,0.3)] rounded-2xl p-6 flex flex-col gap-2.5 w-full">
                                <h4 className="text-[#909090] text-[14px] font-semibold leading-[19px]">Hints:</h4>
                                <div className="text-[#747474] text-[14px] font-normal leading-5 flex flex-col">
                                    <p>At least 8 characters long.</p>
                                    <p>Use at least one uppercase letter.</p>
                                    <p>Include at least one special character (e.g., !, @, #).</p>
                                </div>
                            </div>

                            <div className="flex gap-4 max-md:flex-col mt-4 max-md:gap-8 max-md:mt-8">
                                {/* New Password */}
                                <div className={`min-h-[55px] flex-1 bg-white rounded-xl border-[0.5px] relative px-5 flex items-center transition-all ${validationError && !newPassword ? 'border-[#E65D53]' : 'border-[#DEDEDE]'}`}>
                                    <label className="absolute -top-[25px] left-[-1px] text-[#747474] text-[14px] font-semibold bg-transparent">New Password</label>
                                    <input
                                        type={showNew ? 'text' : 'password'}
                                        value={newPassword}
                                        onChange={(e) => {
                                            setNewPassword(e.target.value);
                                            setValidationError(null);
                                        }}
                                        placeholder="************"
                                        disabled={isPending}
                                        className="w-full h-full bg-transparent outline-none text-[#242A35] text-base font-normal pr-10 py-4 disabled:opacity-60"
                                    />
                                    <EyeIcon visible={showNew} onClick={() => setShowNew(!showNew)} />
                                </div>

                                {/* Confirm New Password */}
                                <div className={`min-h-[55px] flex-1 bg-white rounded-xl border-[0.5px] relative px-5 flex items-center transition-all ${validationError && newPassword !== confirmPassword ? 'border-[#E65D53]' : 'border-[#DEDEDE]'}`}>
                                    <label className="absolute -top-[25px] left-[-1px] text-[#747474] text-[14px] font-semibold bg-transparent">Confirm New Password</label>
                                    <input
                                        type={showConfirm ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={(e) => {
                                            setConfirmPassword(e.target.value);
                                            setValidationError(null);
                                        }}
                                        placeholder="************"
                                        disabled={isPending}
                                        className="w-full h-full bg-transparent outline-none text-[#242A35] text-base font-normal pr-10 py-4 disabled:opacity-60"
                                    />
                                    <EyeIcon visible={showConfirm} onClick={() => setShowConfirm(!showConfirm)} />
                                </div>
                            </div>

                            {/* Validation / Server Errors */}
                            {(validationError || apiErrors.length > 0) && (
                                <div className="flex flex-col gap-1 animate-in fade-in duration-200">
                                    {validationError && (
                                        <p className="text-[#E65D53] text-[13px] font-medium">{validationError}</p>
                                    )}
                                    {apiErrors.map((msg, i) => (
                                        <p key={i} className="text-[#E65D53] text-[13px] font-medium">{msg}</p>
                                    ))}
                                </div>
                            )}

                            {/* Success Message */}
                            {showSuccess && (
                                <div className="flex items-center gap-2 text-[#13B268] text-[14px] font-semibold animate-in fade-in duration-200">
                                    <CheckCircleIcon />
                                    <span>Password updated successfully! Redirecting...</span>
                                </div>
                            )}

                            {/* Save Button */}
                            <div className="flex justify-end mt-4">
                                <button
                                    onClick={handleSubmit}
                                    disabled={isPending}
                                    className="cursor-pointer h-[48px] px-5 rounded-[16px] flex items-center justify-center gap-1 hover:opacity-90 transition-opacity w-[220px] max-md:w-full disabled:opacity-70"
                                    style={{
                                        background: 'linear-gradient(235deg, #B1BFE8 0%, #597A99 52.155%)',
                                    }}
                                >
                                    {isPending ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin w-4 h-4 text-white" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                            </svg>
                                            <span className="text-white text-[14px] font-bold font-[family-name:var(--font-inter)]">Updating...</span>
                                        </span>
                                    ) : (
                                        <>
                                            <div className="w-6 h-6 flex items-center justify-center">
                                                <SaveIcon className="w-5 h-5 text-white" />
                                            </div>
                                            <span className="text-white text-[14px] font-bold font-[family-name:var(--font-inter)]">Update Password</span>
                                        </>
                                    )}
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
