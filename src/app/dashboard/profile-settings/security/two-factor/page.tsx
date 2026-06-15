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
import ToastNotification from '@/features/dashboard/ui/ToastNotification';
import { useUserById, useEnableTwoFactor, useDisableTwoFactor, useVerifyTwoFactor } from '@/features/dashboard';
import { useAuth } from "react-oidc-context";

const CURRENT_USER_ID_FALLBACK = '2a1fcbd9-600f-4c39-8467-b87c95880169';

const GoogleIcon = ({ className }: { className?: string }) => (
    <div className={`relative ${className} flex items-center justify-center p-2 rounded-2xl bg-bg-card dark:bg-bg-muted border border-border-primary dark:border-white/10 shadow-sm`}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 20L10 10H20V20Z" fill="#4285F4" />
            <path d="M20 20L30 10V20H20Z" fill="#EA4335" />
            <path d="M20 20L30 30H20V20Z" fill="#FBBC04" />
            <path d="M20 20L10 30V20H20Z" fill="#34A853" />
            <path d="M20 5V20H5" stroke="#4285F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
            <path d="M35 20H20V5" stroke="#EA4335" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
            <path d="M20 35V20H35" stroke="#FBBC04" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
            <path d="M5 20H20V35" stroke="#34A853" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
        </svg>
    </div>
);


// Modal Component
const SetupAuthenticatorModal = ({ isOpen, onClose, onComplete, qrCodeUri, isVerifying }: { isOpen: boolean; onClose: () => void; onComplete: (code: string) => void; qrCodeUri?: string; isVerifying?: boolean }) => {
    const [step, setStep] = useState(1);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);

    if (!isOpen) return null;

    const handleOtpChange = (index: number, value: string) => {
        if (!/^[0-9]?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            nextInput?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            prevInput?.focus();
        }
    };

    const resetAndClose = () => {
        setStep(1);
        setOtp(['', '', '', '', '', '']);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(39,16,16,0.1)] backdrop-blur-[12.5px] p-4 sm:p-6">
            <div
                className="bg-white/95 dark:bg-[#1C2130]/95 rounded-[24px] w-full max-w-[924px] max-h-[90vh] overflow-y-auto shadow-[0px_25px_50px_rgba(54,65,83,0.6)] relative flex flex-col gap-[32px] pb-[30px] border border-border-primary dark:border-white/5 backdrop-blur-[10px] animate-in zoom-in-95 duration-200"
            >
                {/* Modal Header */}
                <div
                    className="h-[97px] px-[28px] py-[19px] border-b border-border-primary dark:border-white/5 flex items-center justify-between"
                    style={{ background: 'linear-gradient(132deg, var(--bg-muted) 0%, var(--bg-card) 50%, var(--bg-muted) 100%)' }}
                >
                    <div className="flex flex-col gap-1">
                        <h3 className="text-text-primary text-[20px] font-bold leading-[26px] font-inter">
                            {step === 1 ? 'Add Two-Factor Authentication' : 'Approve the access request in your Google Authenticator.'}
                        </h3>
                        <p className="text-text-secondary text-[14px] font-normal leading-[20px] font-inter">Authenticator</p>
                    </div>
                    {step === 2 && (
                        <div className="w-8 h-8 animate-spin">
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                                <path d="M16 4V8M16 24V28M24.4853 7.51472L21.6569 10.3431M10.3431 21.6569L7.51472 24.4853M28 16H24M8 16H4M24.4853 24.4853L21.6569 21.6569M10.3431 10.3431L7.51472 7.51472" stroke="#B9B9B9" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                        </div>
                    )}
                </div>

                {step === 1 ? (
                    /* Step 1: QR Code View */
                    <div className="px-[28px] flex flex-col gap-8 animate-in fade-in duration-300">
                        <div className="flex items-center gap-[52px]">
                            {/* QR Code Placeholder */}
                            <div
                                className="w-[213px] h-[213px] bg-bg-card/50 dark:bg-bg-muted rounded-[24px] border border-border-primary dark:border-white/5 flex items-center justify-center p-[10px] shadow-sm"
                            >
                                <div className="w-full h-full bg-white rounded-[20px] border border-[rgba(217,217,217,0.3)] flex items-center justify-center overflow-hidden relative">
                                    <img
                                        src={qrCodeUri ? `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrCodeUri)}` : "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Brooks2FA"}
                                        alt="QR Code"
                                        className="w-[150px] h-[150px]"
                                    />
                                </div>
                            </div>

                            {/* Step Instructions */}
                            <div className="flex flex-col gap-[16px] flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-[#909090] text-[16px] font-bold leading-[22px]">1</span>
                                    <span className="text-[#364153] text-[16px] font-bold leading-[22px]">Download App</span>
                                </div>
                                <p className="text-[#212B36] text-[14px] font-normal leading-[20px]">
                                    Download a two-factor authenticator app like Microsoft Authenticator or Google Authenticator.
                                </p>

                                <div className="flex items-center gap-2">
                                    <span className="text-[#909090] text-[16px] font-bold leading-[22px]">2</span>
                                    <span className="text-[#364153] text-[16px] font-bold leading-[22px]">Scan</span>
                                </div>
                                <p className="text-[#212B36] text-[14px] font-normal leading-[20px]">
                                    Scan the QR Code or enter the below key into your two factor authenticator app.
                                </p>

                                <div
                                    className="inline-flex h-[48px] px-3 items-center justify-center rounded-[12px] border border-[#DEDEDE] self-start"
                                    style={{ background: 'linear-gradient(135deg, rgba(226, 235, 231, 0.20) 0%, rgba(225.65, 235.38, 230.96, 0.50) 100%)' }}
                                >
                                    <span className="text-[#364153] text-[20px] font-medium leading-[32px]">ZW23T</span>
                                </div>
                            </div>
                        </div>

                        {/* Integrated OTP Input */}
                        <div className="flex flex-col gap-4 border-t border-border-primary dark:border-white/5 pt-8">
                            <div className="flex flex-col gap-1">
                                <span className="text-text-secondary text-[14px] font-semibold leading-[20px] font-public-sans ml-1">Enter Authenticator Code</span>
                                <div className="flex items-center justify-between h-[55px] px-8 rounded-[12px] border border-border-primary dark:border-white/10 bg-bg-card dark:bg-bg-muted/50 focus-within:bg-bg-card transition-colors max-w-[412px]">
                                    {otp.map((digit, i) => (
                                        <input
                                            key={i}
                                            id={`otp-${i}`}
                                            type="text"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(i, e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(i, e)}
                                            placeholder="_"
                                            className="w-10 h-10 text-center text-text-primary text-[16px] font-bold font-public-sans bg-transparent border-none outline-none focus:ring-0 placeholder:text-text-muted"
                                        />
                                    ))}
                                </div>
                                <p className="text-[#637381] text-[13px] font-normal mt-1 ml-1">Enter the 6-digit code from your authenticator app.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Step 2: Waiting for Approval / OTP View */
                    <div className="px-[28px] flex flex-col items-center gap-[40px] animate-in fade-in slide-in-from-right-4 duration-300">
                        {/* Google Logo */}
                        <div className="w-[95px] h-[95px] bg-[rgba(89,122,153,0.20)] rounded-[28px] border border-[rgba(217,217,217,0.5)] flex items-center justify-center p-[4px] relative">
                            <div className="w-full h-full bg-white rounded-[24px] border border-[rgba(217,217,217,0.3)] flex items-center justify-center overflow-hidden">
                                <GoogleIcon className="w-[62px] h-[62px]" />
                            </div>
                        </div>

                        {/* Approval Labels */}
                        <div className="flex flex-col items-center gap-1">
                            <h4 className="text-[#242A35] text-[20px] font-bold leading-[26px]">Waiting for approval</h4>
                            <p className="text-[#212B36] text-[14px] font-normal leading-[20px]">Or enter the Google Authenticator code below</p>
                        </div>

                        {/* OTP Input Fields */}
                        <div className="flex flex-col gap-6 w-[412px]">
                            <div className="flex flex-col gap-1">
                                <span className="text-[#909090] text-[14px] font-semibold leading-[20px] font-public-sans ml-1">Enter OTP</span>
                                <div className="flex items-center justify-between h-[55px] px-8 rounded-[12px] border border-[#597A99]">
                                    {otp.map((digit, i) => (
                                        <input
                                            key={i}
                                            id={`otp-${i}`}
                                            type="text"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(i, e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(i, e)}
                                            placeholder="_"
                                            className="w-10 h-10 text-center text-[#364153] text-[16px] font-normal font-public-sans bg-transparent border-none outline-none focus:ring-0 placeholder:text-[#364153]"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Modal Footer */}
                <div className="px-[20px] flex justify-end gap-3 mt-auto">
                    {step === 1 ? (
                        <>
                            <button
                                onClick={resetAndClose}
                                className="h-[48px] px-5 rounded-[16px] border border-[#B1BFE8] bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-[#364153] text-[14px] font-bold">Skip For Now</span>
                            </button>
                            {otp.join('').length === 6 && (
                                <button
                                    disabled={isVerifying}
                                    onClick={() => {
                                        onComplete(otp.join(''));
                                    }}
                                    className="h-[48px] px-8 rounded-[16px] bg-[#597A99] text-white flex items-center justify-center hover:opacity-90 transition-opacity animate-in slide-in-from-right-2 duration-300 disabled:opacity-50"
                                    style={{ background: 'linear-gradient(224deg, #597A99 0%, #143656 100%)' }}
                                >
                                    <span className="text-[14px] font-bold font-inter leading-[19px]">
                                        {isVerifying ? 'Verifying...' : 'Verify & Enable'}
                                    </span>
                                </button>
                            )}
                        </>
                    ) : (
                        <>
                            <button
                                onClick={resetAndClose}
                                className="h-[48px] px-5 rounded-[16px] border border-[#B1BFE8] bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-[#364153] text-[14px] font-bold">Cancel</span>
                            </button>
                            <button
                                onClick={() => {
                                    onComplete(otp.join(''));
                                    resetAndClose();
                                }}
                                className="h-[48px] px-[60px] rounded-[16px] bg-[#597A99] text-white text-[16px] font-semibold leading-[22px] hover:opacity-90 transition-opacity"
                                style={{ background: 'linear-gradient(224deg, #597A99 0%, #143656 100%)' }}
                            >
                                Submit
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

// Modal Component
const ConfirmationModal = ({ isOpen, onClose, onConfirm }: { isOpen: boolean; onClose: () => void; onConfirm: () => void }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[210] flex items-center justify-center bg-[rgba(39.98,16.45,16.45,0.10)] backdrop-blur-[12.5px] p-4 sm:p-6">
            <div
                className="bg-white/95 dark:bg-[#1C2130]/95 rounded-[24px] w-full max-w-[450px] max-h-[90vh] overflow-y-auto shadow-[0px_25px_50px_rgba(54,65,83,0.20)] relative flex flex-col gap-8 pb-[30px] border border-border-primary dark:border-white/5 backdrop-blur-[10px] animate-in zoom-in-95 duration-200"
            >
                {/* Modal Header/Body Section with Gradient */}
                <div
                    className="self-stretch p-7 flex flex-col gap-5"
                    style={{ background: 'linear-gradient(132deg, var(--bg-muted) 0%, var(--bg-card) 50%, rgba(230, 93, 83, 0.1) 100%)' }}
                >
                    <div className="flex justify-between items-start">
                        <h3 className="text-[#E65D53] text-[20px] font-bold leading-[26px] font-inter">Disable Authenticator</h3>
                    </div>
                    <p className="text-text-primary text-[16px] leading-[26px] font-normal font-inter">
                        Are you sure you sure you want to disable authenticator?
                    </p>
                </div>

                {/* Modal Footer Actions */}
                <div className="px-5 flex items-center gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 h-[48px] px-5 rounded-[16px] border border-border-primary dark:border-white/10 bg-bg-card dark:bg-bg-muted flex items-center justify-center hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                    >
                        <span className="text-text-primary text-[14px] font-bold font-inter">Cancel</span>
                    </button>
                    <button
                        onClick={onConfirm}
                        className="w-[271px] h-[48px] px-[19px] rounded-[16px] bg-[#E65D53] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                        <span className="text-[14px] font-bold font-inter leading-[19px]">Disable For Now</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function TwoFactorPage() {
    const router = useRouter();
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || CURRENT_USER_ID_FALLBACK;
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [isSetupModalOpen, setIsSetupModalOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState('2FA disabled successfully');
    const [toastVariant, setToastVariant] = useState<'success' | 'error'>('success');
    const [qrCodeUri, setQrCodeUri] = useState<string | undefined>();

    const { data: user, isLoading } = useUserById(userId);
    const { mutate: enable2FA, isPending: isEnabling } = useEnableTwoFactor();
    const { mutate: disable2FA, isPending: isDisabling } = useDisableTwoFactor();
    const { mutate: verify2FA, isPending: isVerifying } = useVerifyTwoFactor();

    const isUpdating = isEnabling || isDisabling || isVerifying;

    const isEnabled = (user as any)?.twoFactorEnabled ?? false;
    const isSetupComplete = (user as any)?.twoFAWithAuthenticatorApp ?? false;

    const handleToggle = () => {
        if (!user || isUpdating) return;

        if (isEnabled) {
            setIsConfirmModalOpen(true);
        } else {
            enable2FA('Authenticator', {
                onSuccess: () => {
                    setToastMsg('2FA enabled successfully');
                    setToastVariant('success');
                    setShowToast(true);
                    setTimeout(() => setShowToast(false), 3000);
                },
                onError: (error: any) => {
                    setToastMsg(error.message || 'Failed to enable 2FA');
                    setToastVariant('error');
                    setShowToast(true);
                    setTimeout(() => setShowToast(false), 3000);
                }
            });
        }
    };

    const handleConfirmDisable = () => {
        if (!user || isUpdating) return;
        setIsConfirmModalOpen(false);

        disable2FA(undefined, {
            onSuccess: () => {
                setToastMsg('2FA disabled successfully');
                setToastVariant('success');
                setShowToast(true);
                setTimeout(() => setShowToast(false), 3000);
            },
            onError: (error: any) => {
                setToastMsg(error.message || 'Failed to disable 2FA');
                setToastVariant('error');
                setShowToast(true);
                setTimeout(() => setShowToast(false), 3000);
            }
        });
    };

    const handleSetupComplete = (code: string) => {
        if (!user || isUpdating) return;
        verify2FA(code, {
            onSuccess: () => {
                setToastMsg('Authenticator setup successful');
                setToastVariant('success');
                setShowToast(true);
                setIsSetupModalOpen(false);
                setTimeout(() => setShowToast(false), 3000);
            },
            onError: (error: any) => {
                setToastMsg(error.message || 'Failed to verify authenticator code');
                setToastVariant('error');
                setShowToast(true);
                setTimeout(() => setShowToast(false), 3000);
            }
        });
    };

    return (
        <div className="min-h-screen bg-bg-page font-inter transition-colors duration-300">
            {/* Modal Overlays */}
            <ConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleConfirmDisable}
            />
            <SetupAuthenticatorModal
                isOpen={isSetupModalOpen}
                onClose={() => setIsSetupModalOpen(false)}
                onComplete={handleSetupComplete}
                qrCodeUri={qrCodeUri}
                isVerifying={isVerifying}
            />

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
                        className="flex-1 rounded-[24px] p-7 max-md:p-5 flex flex-col gap-[40px] overflow-hidden bg-bg-muted dark:bg-bg-card shadow-card outline outline-4 outline-bg-card dark:outline-bg-muted -outline-offset-4"
                    >
                        {/* Toast Notification */}
                        <ToastNotification
                            show={showToast}
                            onClose={() => setShowToast(false)}
                            message={toastMsg}
                            variant={toastVariant}
                        />

                        {/* Header Section */}
                        <div className="flex items-center justify-between gap-5 w-full max-sm:flex-col max-sm:items-start">
                            <div className="flex gap-3 items-center grow">
                                <button
                                    onClick={() => router.push('/dashboard/profile-settings/security')}
                                    className="w-10 h-10 bg-bg-card dark:bg-bg-muted border border-border-primary dark:border-white/10 rounded-full flex items-center justify-center hover:bg-gray-50 dark:hover:bg-white/5 transition-colors shadow-sm"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-secondary">
                                        <path d="M15 18L9 12L15 6" />
                                    </svg>
                                </button>
                                <div className="flex flex-col grow">
                                    <div className="flex items-center justify-between w-full">
                                        <h1 className="text-text-primary text-[24px] max-md:text-[20px] font-bold leading-[34px] font-inter">Two-Factor Authentication (2FA)</h1>
                                        <button
                                            className="md:hidden p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors"
                                            onClick={() => setIsSidebarOpen(true)}
                                        >
                                            <MenuIcon className="w-6 h-6" />
                                        </button>
                                    </div>
                                    <p className="text-text-secondary text-[16px] max-md:text-[14px] font-normal leading-[26px] font-inter">Protect your account with an additional verification step.</p>
                                </div>
                            </div>

                            {/* High-Fidelity Enabled Toggle Pill */}
                            <div
                                className={`h-[48px] px-4 rounded-2xl flex items-center gap-3 border transition-all select-none max-sm:w-full max-sm:justify-between ${isUpdating ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}`}
                                onClick={handleToggle}
                                style={{
                                    backgroundColor: isEnabled ? (document.documentElement.classList.contains('dark') ? 'rgba(19, 178, 104, 0.1)' : '#EFFFF4') : 'transparent',
                                    borderColor: isEnabled ? 'rgba(19, 178, 104, 0.3)' : (document.documentElement.classList.contains('dark') ? 'rgba(255, 255, 255, 0.1)' : '#DEDEDE')
                                }}
                            >
                                <div className="flex items-center gap-1.5">
                                    <span className={`text-[14px] font-bold leading-[19px] ${isEnabled ? 'text-success' : 'text-text-secondary'}`}>
                                        {isEnabled ? 'Enabled' : 'Disabled'}
                                    </span>
                                    {isEnabled && (
                                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                            <path d="M1 4L3.5 6.5L9 1" stroke="#13B268" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    )}
                                </div>
                                {/* Toggle Knob */}
                                <div className={`relative w-[42px] h-[26px] bg-[#DEDEDE] rounded-full transition-all`}>
                                    <div
                                        className={`absolute top-0 w-[26px] h-[26px] bg-[#13B268] rounded-full shadow-sm transition-all ${isEnabled ? 'right-0' : 'left-0 bg-[#94A3B8]'}`}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Recommendation UI vs Setup UI */}
                        {!isSetupComplete ? (
                            /* Setup Authenticator Recommendation Card */
                            <div className="self-stretch p-3 bg-bg-card/50 dark:bg-bg-muted rounded-[16px] border border-border-primary dark:border-white/5 flex items-center justify-between max-md:flex-col max-md:items-start max-md:gap-4 overflow-hidden">
                                <div className="flex items-center gap-[12px]">
                                    <div className="relative w-[62px] h-[62px]">
                                        <div
                                            className="w-[58px] h-[58px] rounded-[16px] flex items-center justify-center border border-[rgba(236,137,83,0.3)]"
                                            style={{ background: 'linear-gradient(135deg, rgba(236, 137, 83, 0) 0%, rgba(236, 137, 83, 0.20) 100%)' }}
                                        >
                                            <div className="text-[#EC8953]">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M12 2L4 5V11C4 16.5 8 20.5 12 21.5C16 20.5 20 16.5 20 11V5L12 2Z" stroke="currentColor" strokeWidth="2.33" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="absolute bottom-0 right-0 w-[26px] h-[26px] bg-[#13B268] rounded-full border-[2.5px] border-white flex items-center justify-center">
                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                                                <path d="M5 12L10 17L19 8" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="text-[#747474] text-[14px] leading-[20px] font-normal font-inter max-w-[443px]">
                                        For added security, we recommend enabling any authenticator app to helping to protect your account from unauthorized access.
                                    </div>
                                </div>
                                <button
                                    disabled={isUpdating}
                                    onClick={() => {
                                        enable2FA('Authenticator', {
                                            onSuccess: (data: any) => {
                                                setQrCodeUri(data?.authenticatorUri);
                                                setIsSetupModalOpen(true);
                                                setToastMsg('Authenticator setup initiated');
                                                setToastVariant('success');
                                                setShowToast(true);
                                                setTimeout(() => setShowToast(false), 3000);
                                            },
                                            onError: (error: any) => {
                                                setToastMsg(error.message || 'Failed to start setup');
                                                setToastVariant('error');
                                                setShowToast(true);
                                                setTimeout(() => setShowToast(false), 3000);
                                            }
                                        });
                                    }}
                                    className="h-[48px] px-6 py-[13px] bg-[#597A99] rounded-[16px] flex items-center justify-center hover:opacity-90 transition-opacity max-md:w-full disabled:opacity-50"
                                >
                                    <span className="text-white text-[16px] font-semibold leading-[22px] font-inter whitespace-nowrap">
                                        {isEnabling ? 'Starting...' : 'Setup Authenticator'}
                                    </span>
                                </button>
                            </div>
                        ) : (
                            /* Google Authenticator Highlight Card */
                            <div className="p-3 bg-bg-card/50 dark:bg-bg-muted rounded-[24px] border border-border-primary dark:border-white/5 flex items-center justify-between animate-in fade-in slide-in-from-bottom-2 duration-500 overflow-hidden">
                                <div className="flex items-center gap-4">
                                    <GoogleIcon className="w-[62px] h-[62px]" />
                                    <div className="flex items-center gap-3">
                                        <span className="text-[#364153] text-[18px] font-bold font-inter">Google Authenticator</span>
                                        {isEnabled && (
                                            <div className="h-[26px] px-2 bg-[rgba(19,178,104,0.15)] rounded-[8px] flex items-center justify-center">
                                                <span className="text-[#13B268] text-[14px] font-medium leading-[20px] font-inter">Enabled</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <button
                                    disabled={isUpdating}
                                    onClick={handleToggle}
                                    className="h-[48px] px-6 bg-bg-card dark:bg-bg-card/40 border border-border-primary dark:border-white/10 rounded-[16px] text-text-primary text-[14px] font-bold shadow-sm hover:bg-gray-100 dark:hover:bg-white/5 transition-colors disabled:opacity-50 font-inter"
                                >
                                    {isEnabled ? 'Disable Now' : 'Enable Now'}
                                </button>
                            </div>
                        )}

                        {/* Default Enabled Authenticator Section */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-[6px] h-[6px] rounded-full bg-[#B9B9B9]"></div>
                                <span className="text-[#909090] text-[12px] font-bold uppercase tracking-wider">Default Enabled Authenticator</span>
                            </div>
                            <div className="flex items-center gap-5 px-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-[#364153] text-[14px]">Phone Number OTP</span>
                                    <div className="px-2 py-0.5 bg-[rgba(19,178,104,0.15)] rounded-md">
                                        <span className="text-[#13B268] text-[13px] font-semibold">Enabled</span>
                                    </div>
                                </div>
                                <div className="w-px h-4 bg-[#DEDEDE]"></div>
                                <div className="flex items-center gap-2">
                                    <span className="text-text-primary text-[14px]">Email OTP</span>
                                    <div className="px-2 py-0.5 bg-success/10 rounded-md">
                                        <span className="text-success text-[13px] font-semibold">Enabled</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
