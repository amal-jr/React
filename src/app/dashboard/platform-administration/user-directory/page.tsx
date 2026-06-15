'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/core/utils';
import {
    ProfileIcon,
    PlusIcon,
    SearchIcon,
    ChevronDownIcon,
    ChevronRightIcon,
    SendIcon,
    TrashIcon,
    BackIcon,
    StudyFolderIcon
} from '@/features/dashboard/ui/icons/Icons';
import { fetchPlatformUsers, provisionPlatformUser, updateUserStatus, fetchUserStudyDetails, PlatformUser, disableLockout, grantRevokeStudyAccess } from '@/features/dashboard/api';
import DeactivateUserModal from '../DeactivateUserModal';
import ActivateUserModal from '../ActivateUserModal';
import InvitationSuccessModal from '../InvitationSuccessModal';
import RevokeStudyAccessModal from '../RevokeStudyAccessModal';
import RemoveRoleModal from '../RemoveRoleModal';
import UnassignSiteModal from '../UnassignSiteModal';

const getUserStatus = (user: any): 'Active' | 'Disabled' | 'Locked' => {
    if (user.lockoutEnd && new Date(user.lockoutEnd) > new Date()) return 'Locked';
    if (user.entityState === 2 || user.entityState === 3) return 'Disabled';
    return 'Active';
};

const StatusBadge = ({ status }: { status: 'Active' | 'Disabled' | 'Locked' }) => {
    if (status === 'Active') return (
        <div className="px-3 py-1.5 bg-[#13B268]/[0.08] rounded-[12px] inline-flex items-center">
            <span className="text-[#13B268] text-[13px] font-medium leading-[14px]">Active</span>
        </div>
    );
    if (status === 'Locked') return (
        <div className="px-3 py-1.5 bg-[#F87026]/[0.08] rounded-[12px] inline-flex items-center">
            <span className="text-[#F87026] text-[13px] font-medium leading-[14px]">Locked</span>
        </div>
    );
    return (
        <div className="px-3 py-1.5 bg-[#B9B9B9]/10 rounded-[12px] inline-flex items-center">
            <span className="text-[#909090] text-[13px] font-medium leading-[14px]">Disabled</span>
        </div>
    );
};

const FilterDropdown = ({ value, label, width = 'flex-1', dark = false }: { value: string, label: string, width?: string, dark?: boolean }) => (
    <div
        className={cn(
            width,
            "h-12 px-5 rounded-[16px] flex items-center justify-between cursor-pointer transition-colors relative border",
            "bg-white dark:bg-[#1A1F2B] hover:bg-gray-2/5 dark:hover:bg-[#242A35]",
            "border-gray-2/10 dark:border-white/5"
        )}
    >
        <span className="text-sm font-medium text-gray-1 dark:text-[#DEDEDE]">{value}</span>
        <ChevronDownIcon className="w-4 h-4 text-gray-2 dark:text-[#747474]" />
    </div>
);

const UserRow = ({ user, onSelect, onInvite, dark = false }: { user: any; onSelect: (u: any) => void; onInvite: (email: string) => void; dark?: boolean }) => {
    const displayName = user.firstName ? `${user.firstName} ${user.lastName}` : user.name;
    const status = getUserStatus(user);

    return (
        <div
            onClick={() => onSelect(user)}
            className={cn(
                "w-full py-4 flex items-center px-5 cursor-pointer transition-colors border-b border-gray-2/5 dark:border-white/5 last:border-0",
                dark ? "bg-white/30 dark:bg-white/[0.02]" : "bg-white/10 dark:bg-white/[0.05]"
            )}
        >
            <div className="flex-1 flex items-center">
                <div className="w-[258px] flex items-center gap-3 py-0.5">
                    <div className="w-8 h-8 rounded-full bg-gray-2/10 dark:bg-white/5 flex items-center justify-center shrink-0">
                        <ProfileIcon className="w-4 h-4 text-gray-2 dark:text-[#747474]" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-text-header dark:text-white text-[14px] font-bold leading-[16px] truncate max-w-[160px]">{displayName}</span>
                        <span className="text-gray-2 dark:text-[#909090] text-[13px] font-normal leading-[16px] truncate max-w-[160px]">{user.email}</span>
                    </div>
                </div>
                <div className="w-[250px]">
                    <span className="text-gray-1 dark:text-[#DEDEDE] text-[14px] font-medium leading-5">{user.studyCount ?? 0}</span>
                </div>
                <div className="flex-1">
                    <StatusBadge status={status} />
                </div>
                <div className="w-[190px] h-[38px] shrink-0" />
            </div>
            <ChevronRightIcon className="w-5 h-5 text-[#747474] shrink-0" />
        </div>
    );
};

const UserDetailsHeader = ({ user, onBack, onInvite, onToggleStatus, onLockoutAction }: { user: any; onBack: () => void; onInvite: (email: string) => void; onToggleStatus?: () => void; onLockoutAction?: () => void }) => {
    const status = getUserStatus(user);
    const displayName = user.firstName ? `${user.firstName} ${user.lastName}` : user.name;
    const initials = user.firstName ? `${user.firstName.charAt(0)}${user.lastName?.charAt(0) || ''}` : user.name?.charAt(0);

    return (
        <div className="p-7 rounded-[20px] relative overflow-hidden"
            style={{ background: 'linear-gradient(180deg, rgba(52, 141, 225, 0.30) 0%, rgba(52, 141, 225, 0) 100%)' }}>
            <div className="flex max-md:flex-col items-center max-md:items-start justify-between gap-5">
                <div className="flex items-center gap-5">
                    <button onClick={onBack} className="w-[38px] h-[38px] rounded-full flex items-center justify-center hover:bg-white/10 transition-colors">
                        <BackIcon className="w-5 h-5 text-[#B9B9B9]" />
                    </button>
                    <div className="flex items-center gap-4">
                        <div className="w-[59px] h-[59px] rounded-[24px] flex items-center justify-center shrink-0 relative overflow-hidden"
                            style={{ background: 'rgba(52, 141, 225, 0.08)', outline: '1px rgba(52,141,225,0.25) solid', outlineOffset: '-1px' }}>
                            <div className="absolute inset-0 blur-[20px]" style={{ background: 'rgba(52,141,225,0.25)' }} />
                            <span className="relative z-10 text-[#348DE1] text-[18px] font-semibold leading-5">{initials}</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <h2 className="text-text-header dark:text-[#E3E9F4] text-[24px] font-bold leading-[28px]">{displayName}</h2>
                                <StatusBadge status={status} />
                            </div>
                            <p className="text-gray-2 dark:text-[#B9B9B9] text-[16px] font-medium leading-[18px]">{user.email}</p>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => onInvite(user.email)}
                        className="h-[40px] px-5 rounded-[16px] flex items-center justify-center gap-[10px] transition-colors hover:bg-[#348DE1]/10"
                        style={{ outline: '1px rgba(52, 141, 225, 0.25) solid', outlineOffset: '-1px' }}
                    >
                        <div className="flex items-center gap-1">
                            <SendIcon className="w-[18px] h-[18px] text-[#348DE1]" />
                            <span className="text-[#348DE1] text-[14px] font-semibold leading-4">Resend Invite</span>
                        </div>
                    </button>
                    <button
                        onClick={onToggleStatus}
                        className="h-[38px] px-5 rounded-[16px] text-[#E65D53] text-[14px] font-semibold transition-colors hover:bg-[#E65D53]/10"
                        style={{ outline: '1px rgba(116, 116, 116, 0.15) solid', outlineOffset: '-1px' }}
                    >
                        {status === 'Active' ? 'Deactivate User' : 'Activate User'}
                    </button>
                    {status === 'Locked' && (
                        <button
                            onClick={onLockoutAction}
                            className="h-[38px] px-5 rounded-[16px] text-[#747474] text-[14px] font-semibold transition-colors hover:bg-white/5"
                            style={{ outline: '1px rgba(116, 116, 116, 0.15) solid', outlineOffset: '-1px' }}
                        >
                            Unlock User
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const ProtocolAccessCard = ({ studyId, studyName, sites, isRevoked, onAction, onUnassignSite }: any) => (
    <div className="w-full p-7 rounded-[24px] flex flex-col gap-6 relative overflow-hidden bg-white/40 dark:bg-[#1C2130] border border-white dark:border-[#364153] shadow-2xl backdrop-blur-[10px]">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="relative w-[34px] h-[32px]">
                    <div className="w-7 h-6 relative left-0 top-1">
                        <StudyFolderIcon className="w-full h-full text-[#364153]" />
                    </div>
                    <div className={cn(
                        "absolute right-0 top-0 w-3 h-3 rounded-full flex items-center justify-center",
                        isRevoked ? "bg-[#909090]/15" : "bg-[#13B268]/15"
                    )}>
                        <div className={cn("w-1.5 h-1.5 rounded-full", isRevoked ? "bg-[#909090]" : "bg-[#13B268]")} />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-text-header dark:text-[#DEDEDE] text-[16px] font-bold leading-[18px]">{studyName}</span>
                    <span className="text-gray-2 dark:text-[#B9B9B9] text-[13px] font-medium leading-[16px]">Study ID: {studyId}</span>
                </div>
            </div>
            <button
                onClick={onAction}
                className={cn(
                    "h-[38px] px-5 rounded-[16px] text-[14px] font-bold transition-colors border",
                    isRevoked
                        ? "text-[#13B268] hover:bg-[#13B268]/10 border-[#13B268]/20"
                        : "text-[#E65D53] hover:bg-[#E65D53]/10 border-gray-2/10 dark:border-white/5"
                )}
            >
                {isRevoked ? 'Grant Study Access' : 'Revoke Study Access'}
            </button>
        </div>

        <div className="pl-[46px] flex flex-col gap-4">
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gray-2 dark:bg-[#909090]" />
                <span className="text-gray-2 dark:text-[#909090] text-[12px] font-bold leading-[16px] uppercase tracking-widest">Assigned Roles</span>
            </div>
            <div className="flex flex-wrap gap-2">
                {[' Manager', ' Coordinator'].map((role) => (
                    <div key={role} className="h-[42px] pl-4 pr-3 rounded-[16px] flex items-center gap-3 bg-white/50 dark:bg-[#1C2130] border border-gray-2/10 dark:border-[#364153]">
                        <span className="text-[#348DE1] text-[14px] font-bold leading-[16px]">{role}</span>
                        <div className="w-8 h-8 flex items-center justify-center cursor-pointer">
                            <TrashIcon className="w-4 h-4 text-gray-2 dark:text-[#364153] hover:text-[#E65D53] transition-colors" />
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="pl-[46px] flex flex-col gap-4">
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gray-2 dark:bg-[#909090]" />
                <span className="text-gray-2 dark:text-[#909090] text-[12px] font-bold leading-[16px] uppercase tracking-widest">Assigned Sites</span>
            </div>
            <div className="flex flex-wrap gap-2">
                {sites.map((site: string) => (
                    <div key={site} className="h-[42px] pl-4 pr-3 rounded-[16px] flex items-center gap-3 bg-white/50 dark:bg-[#1C2130] border border-gray-2/10 dark:border-[#364153]">
                        <span className="text-text-header dark:text-[#DEDEDE] text-[14px] font-bold leading-[16px]">{site}</span>
                        <button onClick={() => onUnassignSite(site)} className="w-8 h-8 flex items-center justify-center">
                            <TrashIcon className="w-4 h-4 text-[#364153] hover:text-[#E65D53] transition-colors cursor-pointer" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const RecentActivityAudit = () => {
    const activities = [
        { title: 'Credential Verification', sub: 'System Login', time: '12m ago' },
        { title: 'Protocol Access Granted', sub: 'CRX-902 Cardiovascular', time: '24h ago' },
        { title: 'Protocol Access Granted', sub: 'CRX-902 Cardiovascular', time: '10h ago' },
        { title: 'Protocol Access Granted', sub: 'CRX-902 Cardiovascular', time: '12/05/2026 04:38PM' },
        { title: 'Protocol Access Granted', sub: 'CRX-902 Cardiovascular', time: '12/05/2026 05:20PM' },
    ];

    return (
        <div className="w-full relative py-2">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-[6px] h-[6px] bg-text-header dark:bg-[#DEDEDE] rounded-full" />
                <h3 className="text-text-header dark:text-[#DEDEDE] text-[14px] font-bold leading-[16px] uppercase tracking-widest">Recent Activity</h3>
            </div>

            <div className="relative pl-[46px]">
                <div className="flex flex-col gap-3">
                    {activities.map((activity, idx) => {
                        const isFirst = idx === 0;
                        const isLast = idx === activities.length - 1;

                        return (
                            <div key={idx} className="relative">
                                {!isFirst && (
                                    <div className="absolute left-[-40px] top-[-12px] h-[calc(50%+12px)] w-[1px] border-l border-dotted border-[#364153]" />
                                )}
                                {!isLast && (
                                    <div className="absolute left-[-40px] top-9 h-[calc(50%+12px)] w-[1px] border-l border-dotted border-[#364153]" />
                                )}

                                {isFirst ? (
                                    <div className="absolute -left-[40px] top-1/2 w-[40px] h-[20px] border-l border-t border-dotted border-[#364153] rounded-tl-[20px]" />
                                ) : isLast ? (
                                    <div className="absolute -left-[40px] bottom-1/2 w-[40px] h-[20px] border-l border-b border-dotted border-[#364153] rounded-bl-[20px]" />
                                ) : (
                                    <div className="absolute -left-[40px] top-1/2 w-[40px] border-t border-dotted border-[#364153]" />
                                )}

                                <div className="px-6 py-5 bg-white/40 dark:bg-[#1C2130] rounded-[24px] shadow-2xl border border-white dark:border-[#364153] flex items-center gap-5 hover:bg-white/60 dark:hover:bg-[#1C2130]/80 transition-all backdrop-blur-[8px]">
                                    <div className="w-2.5 h-2.5 relative shrink-0">
                                        <div className="absolute inset-0 bg-[#348DE1] rounded-full opacity-[0.63] shadow-lg shadow-[#348DE1]/40" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-center">
                                        <span className="text-text-header dark:text-[#DEDEDE] text-[16px] font-bold leading-[18px] mb-1">{activity.title}</span>
                                        <span className="text-gray-2 dark:text-[#B9B9B9] text-[13px] font-medium leading-[16px]">{activity.sub}</span>
                                    </div>
                                    <span className="text-gray-2 dark:text-[#747474] text-[13px] font-bold leading-5 shrink-0 uppercase tracking-wider">{activity.time}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const ProvisionUserModal = ({ isOpen, onClose, onSuccess }: { isOpen: boolean; onClose: () => void; onSuccess?: () => void }) => {
    const formatPhone = (numericValue: string) => {
        if (!numericValue) return '';
        const digits = numericValue.replace(/\D/g, '').slice(0, 10);
        if (digits.length <= 3) return `(${digits}`;
        if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
        return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    };

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        userName: '',
        email: '',
        phoneNumber: '',
        TwoFAWithAuthenticatorApp: true
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isOpen) {
            setFormData({
                firstName: '',
                lastName: '',
                userName: '',
                email: '',
                phoneNumber: '',
                TwoFAWithAuthenticatorApp: true
            });
            setError(null);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleInputChange = (field: string, value: string) => {
        let finalValue = value;
        if (field === 'phoneNumber') {
            finalValue = formatPhone(value);
        }
        setFormData(prev => ({ ...prev, [field]: finalValue }));
        setError(null);
    };

    const handleSubmit = async () => {
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.userName) {
            setError('Please fill in all required fields.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address.');
            return;
        }

        const phoneDigits = formData.phoneNumber.replace(/\D/g, '');
        if (phoneDigits.length > 0 && phoneDigits.length !== 10) {
            setError('Phone number must be exactly 10 digits.');
            return;
        }

        setIsSubmitting(true);
        setError(null);
        try {
            await provisionPlatformUser(formData);
            onSuccess?.();
        } catch (err: any) {
            setError(err.message || 'Failed to provision user. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#364153]/40 backdrop-blur-[4px] animate-in fade-in duration-300">
            <div
                className="w-full max-w-[500px] max-sm:max-w-full bg-white rounded-[24px] shadow-[0px_25px_50px_rgba(54,65,83,0.60)] border border-[#E3F0EA] overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="h-[82px] max-sm:h-auto max-sm:py-6 bg-gradient-to-br from-[#D4E1ED1A] via-[#D4E1ED33] to-[#D4E1ED] flex items-center px-5 border-b border-[#E3F0EA]">
                    <div className="w-[410px] max-sm:w-full h-[42px] max-sm:h-auto relative">
                        <h2 className="absolute max-sm:static left-0 top-[10px] text-[#364153] text-[20px] font-bold leading-[26px]">Provision User</h2>
                    </div>
                </div>

                <div className="p-8 px-5 flex flex-col gap-[32px] max-sm:gap-6 pb-[30px] max-h-[80vh] overflow-y-auto scrollbar-hide">
                    <div className="flex justify-center">
                        <div className="relative w-[88px] h-[88px]">
                            <div className="w-full h-full bg-gradient-to-br from-[#DDBA4E0D] to-[#DDBA4E33] rounded-[16px] flex items-center justify-center overflow-hidden">
                                <span className="text-[#DDBA4E] text-[32px] font-bold">{formData.firstName?.charAt(0) || 'U'}</span>
                            </div>
                            <button className="absolute left-[50px] top-[50px] w-10 h-10 bg-[#747474] rounded-full border-2 border-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                                <svg className="w-[17.14px] h-[17.14px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="17 8 12 3 7 8" />
                                    <line x1="12" y1="3" x2="12" y2="15" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-[34px] max-sm:gap-[32px] mt-6 max-sm:mt-2">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative group">
                                <label className="absolute -top-[25px] left-0 text-[#747474] text-[14px] font-semibold leading-[19px]">First Name<span className="text-red-500">*</span></label>
                                <div className="h-[55px] bg-white rounded-[12px] outline outline-[0.5px] outline-[#DEDEDE] outline-offset-[-0.5px] px-5 flex items-center group-focus-within:outline-[#B1BFE8] transition-all">
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        value={formData.firstName}
                                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                                        className="w-full bg-transparent border-none outline-none text-[#242A35] text-[16px] font-medium leading-[24px]"
                                    />
                                </div>
                            </div>
                            <div className="relative group">
                                <label className="absolute -top-[25px] left-0 text-[#747474] text-[14px] font-semibold leading-[19px]">Last Name<span className="text-red-500">*</span></label>
                                <div className="h-[55px] bg-white rounded-[12px] outline outline-[0.5px] outline-[#DEDEDE] outline-offset-[-0.5px] px-5 flex items-center group-focus-within:outline-[#B1BFE8] transition-all">
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        value={formData.lastName}
                                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                                        className="w-full bg-transparent border-none outline-none text-[#242A35] text-[16px] font-medium leading-[24px]"
                                    />
                                </div>
                            </div>
                        </div>

                        {[
                            { label: 'User Name', field: 'userName', placeholder: 'Username', required: true },
                            { label: 'Email Address', field: 'email', placeholder: 'email@example.com', required: true },
                            { label: 'Phone Number', field: 'phoneNumber', placeholder: '(248) 852-369', required: false }
                        ].map((item, idx) => (
                            <div key={idx} className="relative group">
                                <label className="absolute -top-[25px] left-0 text-[#747474] text-[14px] font-semibold leading-[19px]">{item.label}{item.required && <span className="text-red-500">*</span>}</label>
                                <div className="h-[55px] bg-white rounded-[12px] outline outline-[0.5px] outline-[#DEDEDE] outline-offset-[-0.5px] px-5 flex items-center group-focus-within:outline-[#B1BFE8] transition-all">
                                    <input
                                        type="text"
                                        placeholder={item.placeholder}
                                        value={(formData as any)[item.field]}
                                        onChange={(e) => handleInputChange(item.field, e.target.value)}
                                        className="w-full bg-transparent border-none outline-none text-[#242A35] text-[16px] font-medium leading-[24px]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {error && <p className="text-error text-sm font-medium">{error}</p>}

                    <div className="flex max-sm:flex-col items-center justify-between gap-4">
                        <button
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="w-[127px] max-sm:w-full min-h-[48px] px-5 py-3 bg-white rounded-[16px] outline outline-1 outline-[#B1BFE8] outline-offset-[-1px] text-[#364153] font-bold text-[14px] leading-[19px] hover:bg-bg-muted transition-all disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="w-[271px] max-sm:w-full h-[48px] min-h-[48px] px-[19px] py-3 bg-gradient-to-br from-[#79BCFB] to-[#348DE1] hover:opacity-90 rounded-[16px] text-white font-bold text-[14px] leading-[19px] shadow-lg shadow-[#348DE1]/20 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center"
                        >
                            {isSubmitting ? (
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : 'Add This User'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function UserDirectoryPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [filters] = useState({
        site: 'All Sites',
        role: 'All Roles',
        status: 'All Status'
    });

    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [isProvisionModalOpen, setIsProvisionModalOpen] = useState(false);
    const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
    const [isActivateModalOpen, setIsActivateModalOpen] = useState(false);
    const [isRevokeModalOpen, setIsRevokeModalOpen] = useState(false);
    const [selectedStudyToRevoke, setSelectedStudyToRevoke] = useState<any>(null);
    const [isRemoveRoleModalOpen, setIsRemoveRoleModalOpen] = useState(false);
    const [selectedRoleName, setSelectedRoleName] = useState('');
    const [isUnassignSiteModalOpen, setIsUnassignSiteModalOpen] = useState(false);
    const [selectedSiteName, setSelectedSiteName] = useState('');
    const [isInvitationSuccessModalOpen, setIsInvitationSuccessModalOpen] = useState(false);
    const [selectedEmail, setSelectedEmail] = useState('');
    const [platformUsers, setPlatformUsers] = useState<PlatformUser[]>([]);
    const [isLoadingUsers, setIsLoadingUsers] = useState(false);
    const [userStudyDetails, setUserStudyDetails] = useState<any>(null);
    const [isLoadingStudyDetails, setIsLoadingStudyDetails] = useState(false);

    const loadUserStudyDetails = async (userId: string) => {
        setIsLoadingStudyDetails(true);
        try {
            const data = await fetchUserStudyDetails(userId);
            setUserStudyDetails(data);
        } catch (error) {
            console.error('[UserDirectory] Failed to load study details:', error);
            setUserStudyDetails({ studies: [] });
        } finally {
            setIsLoadingStudyDetails(false);
        }
    };

    const loadUsers = async () => {
        setIsLoadingUsers(true);
        try {
            const users = await fetchPlatformUsers();
            setPlatformUsers(users);
        } catch (error) {
            console.error('[UserDirectory] Failed to load users:', error);
        } finally {
            setIsLoadingUsers(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    useEffect(() => {
        if (selectedUser) {
            loadUserStudyDetails(selectedUser.id);
        } else {
            setUserStudyDetails(null);
        }
    }, [selectedUser?.id]);

    const handleToggleUserStatus = async (user: PlatformUser) => {
        const newStatus = user.entityState === 1 ? 2 : 1;
        try {
            await updateUserStatus(user.id, newStatus);
            await loadUsers();
            if (selectedUser && selectedUser.id === user.id) {
                setSelectedUser({ ...user, entityState: newStatus });
            }
        } catch (error) {
            console.error('[UserDirectory] Failed to update user status:', error);
        }
    };

    const handleDisableLockout = async (user: PlatformUser) => {
        try {
            await disableLockout(user.id);
            await loadUsers();
            if (selectedUser && selectedUser.id === user.id) {
                setSelectedUser({ ...user, lockoutEnd: null });
            }
        } catch (error) {
            console.error('[UserDirectory] Failed to disable lockout:', error);
        }
    };

    const handleGrantRevokeAccess = async (study: any, newState: number) => {
        if (!selectedUser) return;
        try {
            await grantRevokeStudyAccess({
                StudyId: study.id,
                UserId: selectedUser.id,
                EntityState: newState
            });
            await loadUserStudyDetails(selectedUser.id);
        } catch (error) {
            console.error(`[UserDirectory] Failed to ${newState === 1 ? 'grant' : 'revoke'} study access:`, error);
        }
    };

    return (
        <>
            {selectedUser ? (
                <div className="flex flex-col gap-5 w-full animate-in fade-in slide-in-from-bottom-4 duration-500 px-3 py-4">
                    <UserDetailsHeader
                        user={selectedUser}
                        onBack={() => setSelectedUser(null)}
                        onInvite={(email) => {
                            setSelectedEmail(email);
                            setIsInvitationSuccessModalOpen(true);
                        }}
                        onToggleStatus={() => {
                            const st = getUserStatus(selectedUser);
                            if (st === 'Active') {
                                setIsDeactivateModalOpen(true);
                            } else {
                                setIsActivateModalOpen(true);
                            }
                        }}
                        onLockoutAction={() => handleDisableLockout(selectedUser)}
                    />

                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#B9B9B9]" />
                        <span className="text-[#B9B9B9] text-[14px] font-bold leading-[16px]">Protocol Access Governance</span>
                        <div className="h-[26px] px-2 bg-[#242A35] rounded-[8px] flex items-center"
                            style={{ outline: '1px #364153 solid', outlineOffset: '-1px' }}>
                            <span className="text-[#348DE1] text-[14px] font-semibold leading-[16px]">
                                {userStudyDetails?.studies?.length || 0}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        {isLoadingStudyDetails ? (
                            <div className="w-full flex items-center justify-center p-10">
                                <div className="w-8 h-8 rounded-full border-2 border-[#348DE1] border-b-transparent animate-spin" />
                            </div>
                        ) : userStudyDetails?.studies?.length > 0 ? (
                            userStudyDetails.studies.map((study: any) => (
                                <ProtocolAccessCard
                                    key={study.id}
                                    studyId={study.studyId || study.id}
                                    studyName={study.name}
                                    sites={study.sites ? study.sites.map((s: any) => s.siteName) : []}
                                    isRevoked={study.status === 'Inactive'}
                                    onAction={() => {
                                        setSelectedStudyToRevoke(study);
                                        if (study.status === 'Inactive') {
                                            handleGrantRevokeAccess(study, 1);
                                        } else {
                                            setIsRevokeModalOpen(true);
                                        }
                                    }}
                                    onUnassignSite={(siteName: string) => { setSelectedSiteName(siteName); setIsUnassignSiteModalOpen(true); }}
                                />
                            ))
                        ) : (
                            <div className="w-full p-7 rounded-[20px] flex items-center justify-center bg-[#1C2130] outline outline-1 outline-[#364153] outline-offset-[-1px]">
                                <span className="text-[#B9B9B9] text-sm">No protocols assigned</span>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-center">
                        <button className="h-[38px] px-5 rounded-[16px] text-white text-[14px] font-semibold hover:bg-white/5 transition-colors"
                            style={{ background: '#364153' }}>
                            Show More Studies
                        </button>
                    </div>

                    <RecentActivityAudit />
                </div>
            ) : (
                <div className="flex flex-col w-full animate-in fade-in duration-500 px-3 pt-4 pb-5">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 pt-2">
                            <div className="w-[6px] h-[6px] bg-text-header dark:bg-white rounded-full" />
                            <span className="text-text-header dark:text-white text-[16px] font-bold leading-5">User Directory</span>
                        </div>
                        <button
                            onClick={() => setIsProvisionModalOpen(true)}
                            className="h-12 px-[19px] rounded-[16px] flex items-center gap-2 text-white font-bold text-sm bg-gradient-to-br from-[#79BCFB] to-[#348DE1] hover:opacity-90 shadow-lg shadow-[#348DE1]/20 transition-all active:scale-[0.98]"
                        >
                            <PlusIcon className="w-5 h-5" />
                            <span>Provision User</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3 mb-8 flex-wrap">
                        <FilterDropdown value={filters.site} label="Site" width="w-[208px]" />
                        <FilterDropdown value={filters.role} label="Role" width="w-[208px]" />
                        <FilterDropdown value={filters.status} label="Status" width="w-[208px]" />
                        <div className="flex-1 h-12 px-4 rounded-[16px] flex items-center gap-3 min-w-[180px] bg-white dark:bg-[#1A1F2B] border border-gray-2/10 dark:border-white/5 transition-all focus-within:border-[#348DE1]/50">
                            <SearchIcon className="w-5 h-5 text-gray-2" />
                            <input
                                type="text"
                                placeholder="Search users..."
                                className="bg-transparent border-none outline-none text-[14px] font-medium text-text-header dark:text-white/90 w-full placeholder:text-gray-2 dark:placeholder:text-[#DEDEDE]/40"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="rounded-[24px] overflow-hidden bg-white/40 dark:bg-[#242A35] border border-white dark:border-[#364153] shadow-2xl backdrop-blur-[12px]">
                        <div className="flex items-center px-5 pt-[22px] pb-4 border-b border-gray-2/10 dark:border-[#364153]/30">
                            <div className="flex-1 flex items-center">
                                <span className="w-[258px] text-gray-2 dark:text-[#909090] text-[12px] font-bold leading-[14px] uppercase tracking-widest">User</span>
                                <span className="w-[250px] text-gray-2 dark:text-[#909090] text-[12px] font-bold leading-[14px] uppercase tracking-widest">No. of Studies</span>
                                <span className="flex-1 text-gray-2 dark:text-[#909090] text-[12px] font-bold leading-[14px] uppercase tracking-widest">Status</span>
                            </div>
                            <div className="w-[210px]" />
                        </div>
                        <div className="flex flex-col pb-5">
                            {isLoadingUsers ? (
                                <div className="h-40 flex items-center justify-center text-[#747474]">Loading users...</div>
                            ) : platformUsers.length === 0 ? (
                                <div className="h-40 flex items-center justify-center text-[#747474]">No users found.</div>
                            ) : (
                                platformUsers
                                    .filter(u => {
                                        const s = searchQuery.toLowerCase();
                                        return (
                                            (u.firstName?.toLowerCase() || '').includes(s) ||
                                            (u.lastName?.toLowerCase() || '').includes(s) ||
                                            (u.email?.toLowerCase() || '').includes(s) ||
                                            (u.userName?.toLowerCase() || '').includes(s)
                                        );
                                    })
                                    .map((user, idx) => (
                                        <UserRow
                                            key={user.id || idx}
                                            user={user}
                                            dark={idx % 2 === 0}
                                            onSelect={setSelectedUser}
                                            onInvite={(email) => {
                                                setSelectedEmail(email);
                                                setIsInvitationSuccessModalOpen(true);
                                            }}
                                        />
                                    ))
                            )}
                        </div>
                    </div>
                    <div className="flex justify-center mt-4">
                        <button
                            className="h-[38px] px-5 rounded-[16px] text-white text-[14px] font-semibold hover:opacity-80 transition-opacity"
                            style={{ background: '#364153' }}
                        >
                            Show More Users
                        </button>
                    </div>
                </div>
            )}

            <ProvisionUserModal
                isOpen={isProvisionModalOpen}
                onClose={() => setIsProvisionModalOpen(false)}
                onSuccess={() => {
                    setIsProvisionModalOpen(false);
                    loadUsers();
                }}
            />

            <DeactivateUserModal
                isOpen={isDeactivateModalOpen}
                onClose={() => setIsDeactivateModalOpen(false)}
                onConfirm={() => {
                    if (selectedUser) {
                        handleToggleUserStatus(selectedUser);
                    }
                    setIsDeactivateModalOpen(false);
                }}
            />

            <ActivateUserModal
                isOpen={isActivateModalOpen}
                onClose={() => setIsActivateModalOpen(false)}
                onConfirm={() => {
                    if (selectedUser) {
                        handleToggleUserStatus(selectedUser);
                    }
                    setIsActivateModalOpen(false);
                }}
            />

            <InvitationSuccessModal
                isOpen={isInvitationSuccessModalOpen}
                onClose={() => setIsInvitationSuccessModalOpen(false)}
                email={selectedEmail}
            />

            <RevokeStudyAccessModal
                isOpen={isRevokeModalOpen}
                onClose={() => setIsRevokeModalOpen(false)}
                onConfirm={async () => {
                    if (selectedStudyToRevoke) {
                        await handleGrantRevokeAccess(selectedStudyToRevoke, 2);
                    }
                    setIsRevokeModalOpen(false);
                    setSelectedStudyToRevoke(null);
                }}
            />

            <RemoveRoleModal
                isOpen={isRemoveRoleModalOpen}
                onClose={() => setIsRemoveRoleModalOpen(false)}
                onConfirm={() => {
                    console.log('Remove role confirmed:', selectedRoleName);
                    setIsRemoveRoleModalOpen(false);
                }}
                roleName={selectedRoleName}
            />

            <UnassignSiteModal
                isOpen={isUnassignSiteModalOpen}
                onClose={() => setIsUnassignSiteModalOpen(false)}
                onConfirm={() => {
                    console.log('Unassign site confirmed:', selectedSiteName);
                    setIsUnassignSiteModalOpen(false);
                }}
                siteName={selectedSiteName}
            />
        </>
    );
}
