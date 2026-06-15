'use client';

import React, { useState, useEffect } from 'react';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import VerifyPhoneModal from './VerifyPhoneModal';
import ChangeEmailModal from './ChangeEmailModal';
import ChangePhoneModal from './ChangePhoneModal';
import { CheckIcon } from '@/features/dashboard/ui/icons/Icons';
import ProfileSidebar from '@/features/dashboard/ui/ProfileSidebar';
import { useUserById, useUpdateUser } from '@/features/dashboard';
import { useAuth } from "react-oidc-context";
import ToastNotification from '@/features/dashboard/ui/ToastNotification';

const MenuIcon = ({ className }: { className?: string }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor">
        <path d="M4 6H20M4 12H20M4 18H20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Replaced hardcoded ID with auth context in component body
const CURRENT_USER_ID_FALLBACK = '2a1fcbd9-600f-4c39-8467-b87c95880169';

export default function ProfileSettingsPage() {
    const [isVerifyPhoneModalOpen, setIsVerifyPhoneModalOpen] = useState(false);
    const [isChangeEmailModalOpen, setIsChangeEmailModalOpen] = useState(false);
    const [isChangePhoneModalOpen, setIsChangePhoneModalOpen] = useState(false);
    const [isPhoneVerified, setIsPhoneVerified] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Controlled form state
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');
    const [userName, setUserName] = useState('');

    const auth = useAuth();
    const userId = auth.user?.profile?.sub || CURRENT_USER_ID_FALLBACK;

    const { data: user, isLoading: isUserLoading } = useUserById(userId);
    const { mutate: updateUser, isPending: isSaving, error: saveError, reset: resetSave } = useUpdateUser();

    const isLoading = isUserLoading || !auth.isAuthenticated;

    // Seed form fields when user data loads
    useEffect(() => {
        if (user) {
            setFirstName(user.firstName ?? '');
            setLastName(user.lastName ?? '');
            setPhoneNumber(user.phoneNumber ?? '');
            setEmail(user.email ?? '');
            setUserName(user.userName ?? '');
        }
    }, [user]);

    const showSuccessToast = (message: string) => {
        setToastMessage(message);
        setTimeout(() => setToastMessage(null), 3000);
    };

    const handleSave = () => {
        if (!user) return;
        resetSave();
        updateUser(
            {
                id: userId,
                firstName,
                lastName,
                phoneNumber,
                // twoFactorEnabled: user.twoFactorEnabled,
                // twoFAWithAuthenticatorApp: user.twoFAWithAuthenticatorApp,
                // applicationList: user.applicationList || [],
            },
            {
                onSuccess: () => {
                    setIsEditing(false);
                    showSuccessToast('Profile updated successfully');
                },
            }
        );
    };

    const handleCancelEdit = () => {
        // Reset fields back to last saved values
        if (user) {
            setFirstName(user.firstName ?? '');
            setLastName(user.lastName ?? '');
            setPhoneNumber(user.phoneNumber ?? '');
            setEmail(user.email ?? '');
            setUserName(user.userName ?? '');
        }
        resetSave();
        setIsEditing(false);
    };

    const saveErrors = saveError instanceof Error ? saveError.message.split('\n') : [];

    const SkeletonField = () => (
        <div className="w-full h-[56px] rounded-[12px] bg-[rgba(240,240,240,0.80)] dark:bg-bg-muted animate-pulse" />
    );

    const initials = user
        ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`
        : '?';

    const fieldClass = (editing: boolean) =>
        `w-full h-[56px] relative rounded-[12px] transition-all duration-200 ${editing
            ? 'bg-white outline outline-[0.5px] outline-[#DEDEDE] -outline-offset-[0.5px] dark:bg-bg-card dark:outline-border-primary'
            : 'bg-[rgba(240,240,240,0.80)] dark:bg-bg-muted'
        }`;

    return (
        <div className="min-h-screen bg-bg-page dark:bg-[#1C2130] font-public-sans transition-colors duration-300">
            <div className="relative z-[500]">
                <DashboardHeader variant="back" backUrl="/dashboard" backText="Back to Dashboard" />
            </div>

            <main className="mx-auto px-[40px] max-md:px-6 py-10 pt-[20px]">
                <div className="flex gap-5 items-start">
                    <ProfileSidebar
                        activeItem="identity"
                        isOpen={isSidebarOpen}
                        onClose={() => setIsSidebarOpen(false)}
                    />

                    <div
                        className="flex-1 rounded-[24px] p-[32px] max-md:p-5 flex flex-col gap-[52px] relative overflow-hidden bg-bg-muted dark:bg-[#242A35] shadow-card outline outline-4 outline-bg-card dark:outline-[#1C2130] -outline-offset-4"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between gap-5 max-md:flex-col-reverse max-md:items-start">
                            <div className="flex flex-col gap-1.5 w-full">
                                <div className="flex items-center justify-between w-full">
                                    <h1 className="text-text-primary text-[28px] max-md:text-[24px] font-bold leading-[34px] tracking-tight">Identity & Profile</h1>
                                    <button
                                        className="md:hidden p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors"
                                        onClick={() => setIsSidebarOpen(true)}
                                    >
                                        <MenuIcon className="w-6 h-6" />
                                    </button>
                                </div>
                                <p className="text-text-secondary text-[15px] font-normal leading-[24px]">Manage your business profile and organizational identification.</p>
                            </div>

                            <div className="flex items-center gap-4 max-md:w-full max-md:justify-between">
                                {!isEditing && (
                                    <div
                                        className="h-[48px] px-6 max-md:px-4 bg-bg-card rounded-[12px] flex items-center gap-2.5 cursor-pointer hover:bg-bg-muted transition-colors border border-border-primary shadow-sm shrink-0"
                                        onClick={() => setIsEditing(true)}
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                            <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" className="text-text-muted" />
                                        </svg>
                                        <span className="text-text-primary text-[15px] max-md:text-[14px] font-bold leading-[20px] whitespace-nowrap">Edit Profile</span>
                                    </div>
                                )}
                                <div className="relative w-[88px] h-[88px] max-md:w-[72px] max-md:h-[72px] shrink-0">
                                    <div className="absolute w-full h-full left-0 top-0 overflow-hidden rounded-[18px] flex items-center justify-center bg-brand-light/10">
                                        {isLoading ? (
                                            <div className="w-full h-full animate-pulse bg-brand-light/20 rounded-[18px]" />
                                        ) : (
                                            <span className="text-brand-light text-[40px] max-md:text-[32px] font-medium">{initials}</span>
                                        )}
                                    </div>
                                    <div className="absolute w-[36px] h-[36px] max-md:w-[28px] max-md:h-[28px] -right-[6px] -bottom-[6px] max-md:-right-[2px] max-md:-bottom-[2px] bg-text-secondary overflow-hidden rounded-full flex items-center justify-center cursor-pointer hover:bg-text-primary transition-colors border-[3px] border-bg-card">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="max-md:w-3.5 max-md:h-3.5">
                                            <path d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19ZM8.5 13.5L11 16.51L14.5 12L19 18H5L8.5 13.5Z" fill="white" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="relative w-full flex flex-col gap-[40px]">

                            {/* Row 1: First & Last Name */}
                            <div className="flex gap-[24px] max-md:flex-col max-md:gap-10">
                                {isLoading ? (
                                    <><SkeletonField /><SkeletonField /></>
                                ) : (
                                    <>
                                        <div className={fieldClass(isEditing)}>
                                            <input
                                                type="text"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                readOnly={!isEditing}
                                                disabled={isSaving}
                                                className="w-full h-full bg-transparent px-[20px] text-text-primary text-[15px] font-semibold leading-[20px] outline-none disabled:opacity-60"
                                            />
                                            <div className="absolute left-[20px] -top-[26px] text-text-secondary text-[14px] font-semibold leading-[20px]">First Name</div>
                                        </div>
                                        <div className={fieldClass(isEditing)}>
                                            <input
                                                type="text"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                readOnly={!isEditing}
                                                disabled={isSaving}
                                                className="w-full h-full bg-transparent px-[20px] text-text-primary text-[15px] font-semibold leading-[20px] outline-none disabled:opacity-60"
                                            />
                                            <div className="absolute left-[20px] -top-[26px] text-text-secondary text-[14px] font-semibold leading-[20px]">Last Name</div>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Row 2: Email & Username (read-only — changed via modals) */}
                            <div className="flex gap-[24px] max-md:flex-col max-md:gap-10">
                                {isLoading ? (
                                    <><SkeletonField /><SkeletonField /></>
                                ) : (
                                    <>
                                        <div className="w-full h-[56px] relative">
                                            <div className={`w-full h-[56px] absolute left-0 top-0 rounded-[12px] transition-all duration-200 ${isEditing ? 'bg-white outline outline-[0.5px] outline-[#DEDEDE] -outline-offset-[0.5px] dark:bg-bg-card dark:outline-border-primary' : 'bg-[rgba(240,240,240,0.80)] dark:bg-bg-muted'}`}>
                                                <input
                                                    type="text"
                                                    value={email}
                                                    readOnly
                                                    className="w-full h-full bg-transparent px-[20px] pr-[100px] text-text-primary text-[15px] font-semibold leading-[20px] outline-none"
                                                />
                                                <div className="absolute left-[20px] -top-[26px] text-text-secondary text-[14px] font-semibold leading-[20px]">Email Address</div>
                                            </div>
                                            <div className="absolute right-[14px] top-[14px] flex items-center gap-2">
                                                <div className="px-2.5 py-1 bg-success/10 rounded-full flex items-center gap-1.5">
                                                    <CheckIcon className="w-3 h-3 text-success" />
                                                    <span className="text-success text-[13px] font-semibold leading-[19px]">Verified</span>
                                                </div>
                                                {isEditing && (
                                                    <div className="w-[18px] h-[18px] cursor-pointer text-text-muted hover:text-brand-primary transition-colors" onClick={() => setIsChangeEmailModalOpen(true)}>
                                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" /></svg>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className={fieldClass(isEditing)}>
                                            <input
                                                type="text"
                                                value={userName}
                                                readOnly
                                                className="w-full h-full bg-transparent px-[20px] text-text-primary text-[15px] font-semibold leading-[20px] outline-none"
                                            />
                                            <div className="absolute left-[20px] -top-[26px] text-text-secondary text-[14px] font-semibold leading-[20px]">Username</div>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Row 3: Phone */}
                            <div className="flex gap-[24px] items-center">
                                {isLoading ? (
                                    <div className="w-[calc(50%-12px)] max-md:w-full"><SkeletonField /></div>
                                ) : (
                                    <div className="w-[calc(50%-12px)] max-md:w-full h-[56px] relative">
                                        <input
                                            type="text"
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            readOnly={!isEditing}
                                            disabled={isSaving}
                                            className={`w-full h-[56px] rounded-[12px] px-[20px] pr-[100px] text-text-primary text-[15px] font-semibold leading-[20px] outline-none placeholder:text-text-muted transition-all duration-200 disabled:opacity-60 ${isEditing
                                                ? 'bg-white outline outline-[0.5px] outline-[#DEDEDE] -outline-offset-[0.5px] dark:bg-bg-card dark:outline-border-primary'
                                                : 'bg-[rgba(240,240,240,0.80)] dark:bg-bg-muted'
                                                }`}
                                        />
                                        <div className="absolute left-[20px] -top-[26px] text-text-secondary text-[14px] font-semibold leading-[20px] pointer-events-none">Phone Number</div>
                                        <div className="absolute right-[14px] top-0 h-full flex items-center gap-3">
                                            {isPhoneVerified ? (
                                                <div className="px-2.5 py-1 bg-success/10 rounded-full flex items-center gap-1.5">
                                                    <CheckIcon className="w-3 h-3 text-success" />
                                                    <span className="text-success text-[13px] font-semibold leading-[19px] whitespace-nowrap">Verified</span>
                                                </div>
                                            ) : (
                                                <div className="cursor-pointer" onClick={() => setIsVerifyPhoneModalOpen(true)}>
                                                    <span className="text-brand-primary text-[14px] font-bold leading-[19px] hover:underline whitespace-nowrap">Verify</span>
                                                </div>
                                            )}
                                            {isEditing && (
                                                <div className="w-[18px] h-[18px] cursor-pointer text-text-muted hover:text-brand-primary transition-colors flex-shrink-0" onClick={() => setIsChangePhoneModalOpen(true)}>
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" /></svg>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* API save errors */}
                            {saveErrors.length > 0 && (
                                <div className="flex flex-col gap-1 animate-in fade-in duration-200">
                                    {saveErrors.map((msg, i) => (
                                        <p key={i} className="text-[#E65D53] text-[13px] font-medium">{msg}</p>
                                    ))}
                                </div>
                            )}

                            {/* Save Changes — bottom right */}
                            {isEditing && !isLoading && (
                                <div className="flex justify-end gap-3">
                                    <button
                                        onClick={handleCancelEdit}
                                        disabled={isSaving}
                                        className="h-[48px] px-6 bg-bg-card rounded-[12px] flex items-center gap-2 border border-border-primary hover:bg-bg-muted transition-colors disabled:opacity-50 text-text-primary text-[15px] font-bold whitespace-nowrap shrink-0"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        disabled={isSaving}
                                        className="h-[48px] px-6 bg-gradient-to-br from-brand-primary to-brand-dark rounded-[12px] flex items-center gap-2.5 hover:opacity-90 transition-opacity shadow-sm disabled:opacity-70 whitespace-nowrap shrink-0"
                                    >
                                        {isSaving ? (
                                            <>
                                                <svg className="animate-spin w-4 h-4 text-white" viewBox="0 0 24 24" fill="none">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                                </svg>
                                                <span className="text-white text-[15px] font-bold leading-[20px]">Saving...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                                    <path d="M19 21H5C4.44772 21 4 20.5523 4 20V4C4 3.44772 4.44772 3 5 3H16L20 7V20C20 20.5523 19.5523 21 19 21Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M17 21V13H7V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M7 3V8H15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <span className="text-white text-[15px] font-bold leading-[20px]">Save Changes</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <VerifyPhoneModal
                isOpen={isVerifyPhoneModalOpen}
                onClose={() => setIsVerifyPhoneModalOpen(false)}
                phoneNumber={user?.phoneNumber ?? ''}
                onVerified={() => {
                    setIsPhoneVerified(true);
                    showSuccessToast('Phone number verified successfully');
                }}
            />
            <ChangeEmailModal
                isOpen={isChangeEmailModalOpen}
                onClose={() => setIsChangeEmailModalOpen(false)}
                currentEmail={user?.email ?? ''}
                onVerified={() => showSuccessToast('Email address updated successfully')}
            />
            <ChangePhoneModal
                isOpen={isChangePhoneModalOpen}
                onClose={() => setIsChangePhoneModalOpen(false)}
                currentPhone={user?.phoneNumber ?? ''}
                onVerified={() => showSuccessToast('Phone number updated successfully')}
            />

            {/* Success Toast */}
            <ToastNotification
                show={!!toastMessage}
                onClose={() => setToastMessage(null)}
                message={toastMessage || ''}
                variant="success"
            />
        </div>
    );
}
