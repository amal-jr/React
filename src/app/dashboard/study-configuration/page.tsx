'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import {
    ConfigMenuIcon,
    EditIcon,
    SaveIcon,
    MapPinIcon,
    MenuDotsIcon,
    SearchIcon,
    LogoutIcon
} from '@/features/dashboard/ui/icons/Icons';
import { useExitStudy } from '@/features/dashboard';

// --- Sidebar Icons (Figma-spec) ---

const GeneralSettingsIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 1-1.82-.33 1.65 1.65 0 0 1-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 1 9 19.4a1.65 1.65 0 0 1-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 1 .33-1.82 1.65 1.65 0 0 1-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 1 4.6 9a1.65 1.65 0 0 1-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 1 1.82.33H9a1.65 1.65 0 0 1 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 1 1 1.51 1.65 1.65 0 0 1 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 1-.33 1.82V9a1.65 1.65 0 0 1 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 1-1.51 1Z" />
        </svg>
    </div>
);

const SitesIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* The pin */}
            <path d="M12 11.5c1.657 0 3-1.343 3-3S13.657 5.5 12 5.5 9 6.843 9 8.5s1.343 3 3 3z" />
            <path d="M12 2.5C8.686 2.5 6 5.186 6 8.5c0 4.5 6 10 6 10s6-5.5 6-10C18 5.186 15.314 2.5 12 2.5z" />
            {/* The rings */}
            <ellipse cx="12" cy="18.5" rx="7" ry="3" />
            <ellipse cx="12" cy="18.5" rx="3.5" ry="1.5" />
        </svg>
    </div>
);

const VisitsIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    </div>
);

const FormsIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
    </div>
);

const RolesIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" stroke={isActive ? 'white' : '#B9B9B9'} />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
    </div>
);

const UsersIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    </div>
);

const MonitoringIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
    </div>
);

const SkipLogicIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6h20" />
            <path d="M2 10h20" />
            <path d="M2 14h20" />
            <path d="M2 18h20" />
        </svg>
    </div>
);

const EditChecksIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 11 12 14 22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
    </div>
);

const FormRulesIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
        </svg>
    </div>
);

const SubjectStatusRulesIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        </svg>
    </div>
);

const DeploymentIcon = ({ isActive }: { isActive?: boolean }) => (
    <div className="w-[34px] h-[34px] relative flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isActive ? 'white' : '#B9B9B9'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
    </div>
);

interface SiteData {
    id: string;
    name: string;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
}

interface UserData {
    name: string;
    email: string;
    role: string;
    sites: string[];
    subjectsAdded: number;
    createdDate: string;
    status: 'Active' | 'Inactive';
}

const mockUsers: UserData[] = [
    { name: 'Micheal John', email: 'micheal@john@gmail.com', role: 'Admin', sites: ['Site 001 - North General', 'Site 002 - South Medical'], subjectsAdded: 26, createdDate: '06/23/2024', status: 'Active' },
    { name: 'Brave Owen', email: 'micheal@john@gmail.com', role: 'Operator', sites: ['Site 001 - North General'], subjectsAdded: 5, createdDate: '02/06/2024', status: 'Active' },
    { name: 'Micheal John', email: 'micheal@john@gmail.com', role: 'Monitor', sites: ['Site 003 - West Clinic'], subjectsAdded: 26, createdDate: '03/20/2024', status: 'Active' },
    { name: 'Brave Owen', email: 'micheal@john@gmail.com', role: 'Coordinator', sites: ['Site 001 - North General', 'Site 002 - South Medical'], subjectsAdded: 5, createdDate: '10/12/2024', status: 'Active' },
    { name: 'Brave Owen', email: 'micheal@john@gmail.com', role: 'Admin', sites: ['Site 002 - South Medical'], subjectsAdded: 5, createdDate: '08/10/2024', status: 'Inactive' },
];

const UserTableRow = ({ user, onEdit, onDelete }: { user: UserData; onEdit: (user: UserData) => void; onDelete: (user: UserData) => void }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isSitesOpen, setIsSitesOpen] = React.useState(false);
    const [isRoleOpen, setIsRoleOpen] = React.useState(false);
    const menuRef = React.useRef<HTMLDivElement>(null);
    const sitesRef = React.useRef<HTMLDivElement>(null);
    const roleRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsMenuOpen(false);
            if (sitesRef.current && !sitesRef.current.contains(event.target as Node)) setIsSitesOpen(false);
            if (roleRef.current && !roleRef.current.contains(event.target as Node)) setIsRoleOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="w-full h-[72px] flex items-center px-[20px] relative group hover:bg-[#F8FAFC]/50 transition-all border-b border-[#DEDEDE]/10 last:border-none cursor-pointer">
            {/* User Name & Email */}
            <div className="flex-[1.2] min-w-[220px] flex flex-col justify-center">
                <span className="text-[#364153] text-[15px] font-bold leading-tight">{user.name}</span>
                <span className="text-[#99A1AF] text-[12px] font-medium leading-tight mt-1">{user.email}</span>
            </div>

            {/* Status */}
            <div className="w-[100px] flex items-center">
                <div className={`h-[24px] px-3 rounded-full flex items-center justify-center border ${user.status === 'Active' ? 'bg-[#13B268]/[0.05] text-[#13B268] border-[#13B268]/20' : 'bg-[#909090]/[0.1] text-[#909090] border-[#909090]/20'}`}>
                    <span className="text-[10px] font-bold uppercase tracking-wider">{user.status}</span>
                </div>
            </div>

            {/* Sites Selected Dropdown */}
            <div className="flex-1 px-4 relative" ref={sitesRef}>
                <div
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsSitesOpen(!isSitesOpen);
                        setIsRoleOpen(false);
                        setIsMenuOpen(false);
                    }}
                    className="w-full h-[40px] px-4 bg-[#F8F9FB] rounded-[10px] border border-[#DEDEDE]/40 flex items-center justify-between cursor-pointer hover:border-[#DEDEDE]/60 transition-all group/select"
                >
                    <span className="text-[#747474] text-[13px] font-medium truncate">
                        {user.sites.length > 1 ? `${user.sites.length} Sites Selected` : user.sites[0]}
                    </span>
                    <div className="w-[14px] h-[14px] flex items-center justify-center">
                        <svg className={`text-[#B9B9B9] transition-transform ${isSitesOpen ? 'rotate-180' : ''}`} width="8" height="5" viewBox="0 0 10 6" fill="none">
                            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
                {isSitesOpen && (
                    <div className="absolute top-full mt-1 left-4 right-4 bg-white rounded-xl shadow-[0px_10px_30px_-5px_rgba(0,0,0,0.1)] border border-[#DEDEDE]/20 z-50 p-1.5 animate-in fade-in zoom-in-95 origin-top">
                        {user.sites.map(site => (
                            <div key={site} className="px-3 py-2 text-[13px] text-[#364153] hover:bg-[#F8F9FA] rounded-lg transition-colors">{site}</div>
                        ))}
                    </div>
                )}
            </div>

            {/* Role Dropdown */}
            <div className="flex-1 px-4 relative" ref={roleRef}>
                <div
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsRoleOpen(!isRoleOpen);
                        setIsSitesOpen(false);
                        setIsMenuOpen(false);
                    }}
                    className="w-full h-[40px] px-4 bg-[#F8F9FB] rounded-[10px] border border-[#DEDEDE]/40 flex items-center justify-between cursor-pointer hover:border-[#DEDEDE]/60 transition-all group/select"
                >
                    <span className="text-[#364153] text-[13px] font-medium">{user.role}</span>
                    <div className="w-[14px] h-[14px] flex items-center justify-center">
                        <svg className={`text-[#B9B9B9] transition-transform ${isRoleOpen ? 'rotate-180' : ''}`} width="8" height="5" viewBox="0 0 10 6" fill="none">
                            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
                {isRoleOpen && (
                    <div className="absolute top-full mt-1 left-4 right-4 bg-white rounded-xl shadow-[0px_10px_30px_-5px_rgba(0,0,0,0.1)] border border-[#DEDEDE]/20 z-50 p-1.5 animate-in fade-in zoom-in-95 origin-top">
                        {['Admin', 'Coordinator', 'Monitor', 'Operator'].map(role => (
                            <div key={role} className="px-3 py-2 text-[13px] text-[#364153] hover:bg-[#F8F9FA] rounded-lg transition-colors">{role}</div>
                        ))}
                    </div>
                )}
            </div>

            {/* Created Date */}
            <div className="w-[100px] text-[#364153] text-[13px] font-medium">
                {user.createdDate}
            </div>

            {/* Action Menu */}
            <div className="w-[60px] flex items-center justify-end gap-2 pr-1 relative" ref={menuRef}>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsMenuOpen(!isMenuOpen);
                        setIsSitesOpen(false);
                        setIsRoleOpen(false);
                    }}
                    className="w-8 h-8 rounded-full hover:bg-[#F1F3F5] flex items-center justify-center transition-colors"
                >
                    <MenuDotsIcon className="w-4 h-4 text-[#99A1AF]" />
                </button>

                {isMenuOpen && (
                    <div className="absolute top-full right-6 mt-1 w-[140px] bg-white rounded-2xl shadow-[0px_10px_40px_-10px_rgba(0,0,0,0.2)] border border-[#DEDEDE]/20 z-[110] p-1.5 animate-in fade-in zoom-in-95 origin-top-right">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsMenuOpen(false);
                                onEdit(user);
                            }}
                            className="w-full h-10 px-4 flex items-center text-[14px] font-bold text-[#364153] hover:bg-[#F8F9FA] rounded-xl transition-colors"
                        >
                            Edit
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsMenuOpen(false);
                                onDelete(user);
                            }}
                            className="w-full h-10 px-4 flex items-center text-[14px] font-bold text-[#FF5252] hover:bg-[#FF5252]/5 rounded-xl transition-colors"
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const AddUserForm = ({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) => (
    <div className="w-full p-8 bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#F9FAFB] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] rounded-[24px] border-[4px] border-white flex flex-col gap-5 animate-in fade-in slide-in-from-top-4 duration-300">
        <div className="flex items-center justify-between">
            <h2 className="text-[#364153] text-[20px] font-bold">Add New User</h2>
        </div>

        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                {/* First Name */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[#99A1AF] text-[14px] font-medium">First Name</label>
                    <input
                        type="text"
                        placeholder="Brave"
                        className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                    />
                </div>
                {/* Last Name */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[#99A1AF] text-[14px] font-medium">Last Name</label>
                    <input
                        type="text"
                        placeholder="Owen"
                        className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                    />
                </div>
                {/* Phone Number */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[#99A1AF] text-[14px] font-medium">Phone Number</label>
                    <input
                        type="text"
                        placeholder="(248) 250-9951"
                        className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                    />
                </div>
                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[#99A1AF] text-[14px] font-medium">Email Address</label>
                    <input
                        type="email"
                        placeholder="brave.owen@gmail.com"
                        className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                    />
                </div>
            </div>

            {/* Select Role */}
            <div className="w-1/2 flex flex-col gap-1.5">
                <label className="text-[#99A1AF] text-[14px] font-medium">Select Role</label>
                <div className="relative group">
                    <select
                        className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all appearance-none cursor-pointer"
                    >
                        <option>Coordinator</option>
                        <option>Administrator</option>
                        <option>CRA / Monitor</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#B9B9B9] group-hover:translate-y-[calc(-50%+1px)] transition-transform">
                        <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Form Buttons */}
            <div className="flex items-center justify-end gap-3 mt-2">
                <button
                    onClick={onCancel}
                    className="h-[44px] px-10 rounded-[14px] border border-[#DEDEDE]/60 bg-white text-[#364153] text-[14px] font-bold hover:bg-[#F8F9FA] transition-all"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="h-[44px] px-8 rounded-[14px] bg-gradient-to-br from-[#597A99] to-[#8FA9C6] text-white text-[14px] font-bold shadow-[0px_8px_20px_-5px_rgba(89,122,153,0.3)] hover:translate-y-[-1px] active:translate-y-[0px] transition-all"
                >
                    Add This User
                </button>
            </div>
        </div>
    </div>
);

const EditUserForm = ({ user, onCancel, onConfirm }: { user: UserData; onCancel: () => void; onConfirm: () => void }) => {
    // Split name into first and last for the form
    const [firstName, lastName] = user.name.split(' ');

    return (
        <div className="w-full p-8 bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#F9FAFB] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] rounded-[24px] border-[4px] border-white flex flex-col gap-5 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between">
                <h2 className="text-[#364153] text-[20px] font-bold">Edit User</h2>
            </div>

            <div className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                    {/* First Name */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[#99A1AF] text-[14px] font-medium">First Name</label>
                        <input
                            type="text"
                            defaultValue={firstName}
                            placeholder="First Name"
                            className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                        />
                    </div>
                    {/* Last Name */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[#99A1AF] text-[14px] font-medium">Last Name</label>
                        <input
                            type="text"
                            defaultValue={lastName}
                            placeholder="Last Name"
                            className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                        />
                    </div>
                    {/* Phone Number */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[#99A1AF] text-[14px] font-medium">Phone Number</label>
                        <input
                            type="text"
                            defaultValue="(248) 250-9951"
                            placeholder="Phone Number"
                            className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                        />
                    </div>
                    {/* Email Address */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[#99A1AF] text-[14px] font-medium">Email Address</label>
                        <input
                            type="email"
                            defaultValue={user.email}
                            placeholder="Email Address"
                            className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all placeholder:text-[#B9B9B9]"
                        />
                    </div>
                </div>

                {/* Select Role */}
                <div className="w-1/2 flex flex-col gap-1.5">
                    <label className="text-[#99A1AF] text-[14px] font-medium">Select Role</label>
                    <div className="relative group">
                        <select
                            defaultValue={user.role}
                            className="w-full h-[48px] px-6 bg-white border border-[#DEDEDE]/60 rounded-xl text-[#364153] text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-[#50A2FF]/10 focus:border-[#50A2FF]/40 transition-all appearance-none cursor-pointer"
                        >
                            <option>Coordinator</option>
                            <option>Administrator</option>
                            <option>CRA / Monitor</option>
                            <option>Operator</option>
                            <option>Admin</option>
                            <option>Monitor</option>
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#B9B9B9] group-hover:translate-y-[calc(-50%+1px)] transition-transform">
                            <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Form Buttons */}
                <div className="flex items-center justify-end gap-3 mt-2">
                    <button
                        onClick={onCancel}
                        className="h-[44px] px-10 rounded-[14px] border border-[#DEDEDE]/60 bg-white text-[#364153] text-[14px] font-bold hover:bg-[#F8F9FA] transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="h-[44px] px-8 rounded-[14px] bg-gradient-to-br from-[#597A99] to-[#8FA9C6] text-white text-[14px] font-bold shadow-[0px_8px_20px_-5px_rgba(89,122,153,0.3)] hover:translate-y-[-1px] active:translate-y-[0px] transition-all"
                    >
                        Update User
                    </button>
                </div>
            </div>
        </div>
    );
};
const ExitWorkspaceModal = ({ onCancel, onConfirm, isExiting }: { onCancel: () => void; onConfirm: () => void; isExiting?: boolean }) => (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#271010]/10 backdrop-blur-[12.5px] animate-in fade-in duration-300">
        <div className="w-[450px] bg-white/95 shadow-[0px_25px_50px_rgba(136.75,51.15,51.15,0.20)] rounded-[24px] border border-[#E3F0EA] backdrop-blur-[10px] flex flex-col gap-8 pb-[30px] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
            <div className="w-full p-7 bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#FFEFE7] border-b border-[#E3F0EA] flex flex-col gap-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-[#E65D53] text-[20px] font-bold leading-[26px]">Exit Workspace?</h2>
                </div>
                <p className="text-[#242A35] text-[16px] font-normal leading-[26px]">
                    Terminating clinical node session. All unsaved changes will be purged.
                </p>
            </div>

            <div className="flex items-center gap-3 px-5">
                <button
                    onClick={onCancel}
                    className="flex-1 h-12 px-5 rounded-[16px] border border-[#B1BFE8] bg-white text-[#364153] text-[14px] font-bold hover:bg-[#B1BFE8]/5 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    disabled={isExiting}
                    className="w-[271px] h-12 px-[19px] rounded-[16px] bg-[#E65D53] text-white text-[14px] font-bold hover:opacity-90 transition-opacity flex items-center justify-center disabled:opacity-70"
                >
                    {isExiting ? 'Exiting...' : 'Confirm Exit'}
                </button>
            </div>
        </div>
    </div>
);

const DeleteUserModal = ({ user, onCancel, onConfirm }: { user: UserData; onCancel: () => void; onConfirm: () => void }) => (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#271010]/10 backdrop-blur-[12.5px] animate-in fade-in duration-300">
        <div className="w-[450px] bg-white/95 shadow-[0px_25px_50px_rgba(136.75,51.15,51.15,0.20)] rounded-[24px] border border-[#E3F0EA] backdrop-blur-[10px] flex flex-col gap-8 pb-[30px] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
            <div className="w-full p-7 bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#FFEFE7] border-b border-[#E3F0EA] flex flex-col gap-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-[#E65D53] text-[20px] font-bold leading-[26px]">Delete User</h2>
                </div>
                <p className="text-[#242A35] text-[16px] font-normal leading-[26px]">
                    Are you sure you want to delete this user?<br />
                    By deleting user, the whole user data will be moved to bin and you can restore it within 30 days.
                </p>
            </div>

            <div className="flex items-center gap-3 px-5">
                <button
                    onClick={onCancel}
                    className="flex-1 h-12 px-5 rounded-[16px] border border-[#B1BFE8] bg-white text-[#364153] text-[14px] font-bold hover:bg-[#B1BFE8]/5 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="w-[271px] h-12 px-[19px] rounded-[16px] bg-[#E65D53] text-white text-[14px] font-bold hover:opacity-90 transition-opacity flex items-center justify-center"
                >
                    Move to Bin
                </button>
            </div>
        </div>
    </div>
);

const DeleteSiteModal = ({ site, onCancel, onConfirm }: { site: SiteData; onCancel: () => void; onConfirm: () => void }) => (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#271010]/10 backdrop-blur-[12.5px] animate-in fade-in duration-300">
        <div className="w-[450px] bg-white/95 shadow-[0px_25px_50px_rgba(137,51,51,0.20)] rounded-[24px] border border-[#E3F0EA] backdrop-blur-[10px] flex flex-col gap-8 pb-[30px] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
            <div className="p-7 flex flex-col gap-5 bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#FFEFE7] border-b border-[#E3F0EA]">
                <div className="flex items-center justify-between">
                    <h2 className="text-[#E65D53] text-[20px] font-bold leading-[26px]">Delete Site</h2>
                </div>
                <p className="text-[#242A35] text-[16px] font-normal leading-[26px]">
                    Are you sure you want to delete this site?<br />
                    By deleting, the whole site data will be moved to bin and you can restore it within 30 days.
                </p>
            </div>
            <div className="px-5 flex items-center gap-3">
                <button
                    onClick={onCancel}
                    className="flex-1 h-[48px] rounded-[16px] border border-[#B1BFE8] bg-white flex items-center justify-center hover:bg-bg-muted transition-colors"
                >
                    <span className="text-[#364153] text-[14px] font-bold">Cancel</span>
                </button>
                <button
                    onClick={onConfirm}
                    className="w-[271px] h-[48px] rounded-[16px] bg-[#E65D53] flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                    <span className="text-white text-[14px] font-bold">Move to Bin</span>
                </button>
            </div>
        </div>
    </div>
);

// Site Card Component
const SiteCard = ({ site, onEdit, onDelete }: { site: SiteData; onEdit: (site: SiteData) => void; onDelete: (site: SiteData) => void }) => {
    const [showMenu, setShowMenu] = React.useState(false);
    const menuRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowMenu(false);
            }
        };
        if (showMenu) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showMenu]);

    return (
        <div
            className="flex-1 min-h-[148px] rounded-[24px] p-6 flex flex-col justify-between group hover:shadow-[0px_15px_35px_-12px_rgba(0,0,0,0.1)] transition-all bg-gradient-to-br from-[#ECF3F9] via-[#FAFAF9] to-[#F9FAFB] border-[3px] border-white relative"
        >
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                    <div
                        className="w-[44px] h-[44px] rounded-[12px] flex items-center justify-center bg-[#E8F0F7] shadow-sm border border-white/50"
                    >
                        <div className="text-[#597A99]">
                            <MapPinIcon className="w-[18px] h-[22px]" />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[#364153] text-[16px] font-bold leading-tight">
                            Site {site.id} - {site.name}
                        </span>
                    </div>
                </div>

                <div className="relative" ref={menuRef}>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowMenu(!showMenu);
                        }}
                        className="w-[38px] h-[38px] rounded-[12px] bg-white/60 shadow-sm border border-white flex items-center justify-center hover:bg-white transition-colors"
                    >
                        <MenuDotsIcon className="w-5 h-5 text-[#909090]" />
                    </button>

                    {showMenu && (
                        <div className="absolute right-0 top-full mt-2 w-[140px] bg-white rounded-[16px] shadow-card border border-border-primary overflow-hidden z-[100] animate-in fade-in zoom-in-95 duration-200">
                            <div className="py-2 flex flex-col">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowMenu(false);
                                        onEdit(site);
                                    }}
                                    className="w-full h-[40px] px-5 flex items-center hover:bg-bg-muted transition-colors text-left"
                                >
                                    <span className="text-text-primary text-[14px] font-semibold">Edit</span>
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowMenu(false);
                                        onDelete(site);
                                    }}
                                    className="w-full h-[40px] px-5 flex items-center hover:bg-bg-muted transition-colors text-left"
                                >
                                    <span className="text-[#FF6B6B] text-[14px] font-semibold">Delete</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-col gap-1 pl-[60px]">
                <span className="text-[#747474] text-[14px] font-medium leading-none">
                    {site.address}
                </span>
                <span className="text-[#747474] text-[14px] font-medium leading-none">
                    Suite #205
                </span>
            </div>
        </div>
    );
};

// Visit Item Component
const VisitItem = ({ number, title }: { number: number; title: string }) => (
    <div className="w-full h-[72px] px-6 py-3 bg-bg-muted rounded-2xl border border-border-primary flex items-center justify-between group hover:bg-bg-muted/80 transition-all cursor-pointer">
        <div className="flex items-center gap-4">
            <div
                className="w-8 h-8 rounded-full flex items-center justify-center border border-brand-primary/30 bg-gradient-to-br from-brand-light/20 to-brand-primary/20"
            >
                <span className="text-brand-primary text-[18px] font-medium leading-none">{number}</span>
            </div>
            <span className="text-text-primary text-[16px] font-medium leading-none">{title}</span>
        </div>
        <button className="w-9.5 h-9.5 rounded-[12px] bg-white/50 shadow-sm border border-white flex items-center justify-center hover:bg-white transition-colors">
            <MenuDotsIcon className="w-5 h-5 text-[#909090]" />
        </button>
    </div>
);

// eCRF Designer Icon Stack
const DesignerIcon = () => (
    <div className="w-[76px] h-[79px] relative bg-gradient-to-br from-brand-light/5 to-brand-light/30 rounded-xl overflow-visible">
        <div style={{ width: '34.40px', height: '34px', left: '14.41px', top: '30.43px', position: 'absolute', background: '#364153', borderRadius: '4px' }}></div>
        <div style={{ width: '34.40px', height: '34px', left: '14.41px', top: '27.20px', position: 'absolute', background: '#242A35', borderRadius: '4px' }}></div>
        <div style={{ width: '34.40px', height: '34px', left: '20.97px', top: '23.96px', position: 'absolute', background: '#FBBA97', borderRadius: '4px' }}></div>
        <div style={{ width: '34.40px', height: '34px', left: '20.97px', top: '20.72px', position: 'absolute', background: '#EC8953', borderRadius: '4px' }}></div>
        <div style={{ width: '34.40px', height: '34px', left: '27.52px', top: '17.48px', position: 'absolute', background: '#B9B9B9', borderRadius: '4px' }}></div>
        <div style={{ width: '34.40px', height: '34px', left: '27.52px', top: '14.25px', position: 'absolute', background: '#F0F0F0', borderRadius: '4px' }}></div>
    </div>
);

// Role Item Component
const RoleItem = ({ name, description }: { name: string; description: string }) => (
    <div
        className="w-full px-6 py-3 rounded-[16px] border border-brand-primary/20 flex items-center justify-between group hover:shadow-sm transition-all bg-gradient-to-r from-bg-muted to-bg-card"
    >
        <div className="flex flex-col justify-center gap-0.5">
            <span className="text-text-primary text-[16px] font-semibold leading-[22px]">{name}</span>
            <span className="text-text-secondary text-[14px] font-normal leading-[20px]">{description}</span>
        </div>
        <button className="text-brand-primary text-[14px] font-bold hover:underline">
            Edit Policy
        </button>
    </div>
);

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ArrowRightSubIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const FilterDropdown = ({
    label,
    options,
    selectedItems,
    onToggle,
    isOpen,
    onOpen,
    onClose,
    onSearch,
    searchQuery
}: {
    label: string;
    options: string[];
    selectedItems: string[];
    onToggle: (item: string) => void;
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
    onSearch: (query: string) => void;
    searchQuery: string;
}) => {
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    const filteredOptions = options.filter(opt =>
        opt.toLowerCase().includes(searchQuery.toLowerCase())
    );

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    return (
        <div className="relative flex-1 h-[48px]" ref={dropdownRef}>
            <div
                onClick={(e) => {
                    e.stopPropagation();
                    if (isOpen) onClose();
                    else onOpen();
                }}
                className={`w-full h-full px-5 bg-white border ${isOpen ? 'border-[#50A2FF]/40 ring-2 ring-[#50A2FF]/10' : 'border-[#DEDEDE]/30'} rounded-2xl flex items-center justify-between cursor-pointer hover:border-[#DEDEDE]/60 hover:bg-white/50 transition-all shadow-sm group select-none`}
            >
                <span className={`text-[14px] font-medium truncate ${selectedItems.length === 0 ? 'text-[#747474]' : 'text-[#364153]'}`}>
                    {selectedItems.length === 0 ? label : `${selectedItems.length} Selected`}
                </span>
                <svg className={`text-[#B9B9B9] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            {isOpen && (
                <div className="absolute top-[calc(100%+8px)] left-0 w-full min-w-[240px] bg-white rounded-[20px] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] border border-[#E2E8F0]/50 z-[100] p-2 animate-in fade-in zoom-in-95 duration-200 origin-top">
                    {/* Search Bar */}
                    <div className="px-3 py-2 max-lg:p-[10px]">
                        <div className="h-[40px] px-3 bg-[#F1F5F9]/50 border border-[#E2E8F0] rounded-xl flex items-center gap-2 group focus-within:border-[#50A2FF]/30 transition-all">
                            <SearchIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => onSearch(e.target.value)}
                                className="bg-transparent border-none outline-none text-[13px] font-medium text-[#364153] w-full placeholder:text-[#94A3B8]"
                            />
                        </div>
                    </div>

                    {/* Options List */}
                    <div className="max-h-[220px] overflow-y-auto px-1 flex flex-col gap-0.5 custom-scrollbar">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => {
                                const isSelected = selectedItems.includes(option);
                                return (
                                    <div
                                        key={option}
                                        onClick={() => onToggle(option)}
                                        className={`h-[44px] px-3 rounded-xl flex items-center justify-between cursor-pointer transition-all ${isSelected ? 'bg-[#50A2FF]/5' : 'hover:bg-[#F8F9FA]'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-[18px] h-[18px] rounded-[5px] border-[2px] flex items-center justify-center transition-all ${isSelected ? 'bg-[#597A99] border-[#597A99]' : 'bg-white border-[#DEDEDE]'}`}>
                                                {isSelected && (
                                                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                                        <path d="M1 4L4 7L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                )}
                                            </div>
                                            <span className={`text-[13.5px] font-medium transition-colors ${isSelected ? 'text-[#364153]' : 'text-[#64748B]'}`}>{option}</span>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="h-[44px] px-3 flex items-center justify-center text-[13px] text-[#94A3B8] italic">
                                No results found
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// Constants
const DEMO_STUDY_ID = 'E8DD1D8F-F330-422A-A8A2-E0B713774800';

export default function StudyConfigurationPage() {
    const router = useRouter();
    const { mutate: handleExitStudy, isPending: isExitingStudy } = useExitStudy();
    const [editingSite, setEditingSite] = React.useState<null | SiteData>(null);
    const [editingUser, setEditingUser] = React.useState<null | UserData>(null);
    const [deletingUser, setDeletingUser] = React.useState<null | UserData>(null);
    const [showExitModal, setShowExitModal] = React.useState(false);
    const [deletingSite, setDeletingSite] = React.useState<null | SiteData>(null);
    const [isEditingSettings, setIsEditingSettings] = React.useState(false);
    const [activeTab, setActiveTab] = React.useState('General Settings');
    const [showAddSiteForm, setShowAddSiteForm] = React.useState(false);
    const [showAddVisitForm, setShowAddVisitForm] = React.useState(false);
    const [showAddUserForm, setShowAddUserForm] = React.useState(false);
    const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
    const [selectedSites, setSelectedSites] = React.useState<string[]>([]);
    const [selectedRoles, setSelectedRoles] = React.useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = React.useState<string[]>([]);
    const [filterSearch, setFilterSearch] = React.useState('');
    const [mainSearch, setMainSearch] = React.useState('');
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);

    const menuItems = [
        { label: 'General Settings' },
        { label: 'Sites' },
        { label: 'Visits' },
        { label: 'Forms' },
        { label: 'Roles & Permissions' },
        { label: 'Users' },
        { label: 'Monitoring' },
        { label: 'Skip Logic' },
        { label: 'Edit Checks' },
        { label: 'Form Rules' },
        { label: 'Subject Status Rules' },
        { label: 'Deployment' },
    ];

    const sites: SiteData[] = [
        { id: '001', name: 'North General', address: '950 Stephenson Hwy, Suite #205', city: 'Troy', state: 'MI', zip: '803080', country: 'Oakland' },
        { id: '001', name: 'North General', address: '950 Stephenson Hwy, Suite #205', city: 'Troy', state: 'MI', zip: '803080', country: 'Oakland' },
        { id: '001', name: 'North General', address: '950 Stephenson Hwy, Suite #205', city: 'Troy', state: 'MI', zip: '803080', country: 'Oakland' },
    ];

    const visits = [
        { number: 1, title: 'Screening' },
        { number: 2, title: 'Baseline (Day 1)' },
        { number: 3, title: 'Follow-up 1 (Month 1)' },
    ];

    const roles = [
        { name: 'PI / Site Admin', description: 'Full access to site data and electronic signature.' },
        { name: 'CRC / Coordinator', description: 'Data entry and subject enrollment privileges.' },
        { name: 'CRA / Monitor', description: 'Read-only access with query and SDV capabilities.' },
    ];


    const handleTabChange = (label: string) => {
        setActiveTab(label);
        setEditingSite(null); // Reset editing state when switching tabs
        setDeletingSite(null); // Reset deleting state
        setIsEditingSettings(false); // Reset settings editing state
        setShowAddSiteForm(false); // Reset form state when switching tabs
        setShowAddVisitForm(false); // Reset form state when switching tabs
        setShowAddUserForm(false); // Reset form state when switching tabs
        setEditingUser(null);
        setDeletingUser(null);
        setIsMobileSidebarOpen(false); // Close mobile sidebar after selecting tab
    };

    const handleOpenAddSite = () => {
        setEditingSite(null);
        setShowAddSiteForm(true);
    };

    const handleOpenEditSite = (site: SiteData) => {
        setShowAddSiteForm(false);
        setEditingSite(site);
    };

    return (
        <div className="h-screen bg-bg-muted font-inter flex flex-col overflow-hidden">
            <DashboardHeader variant="back" backUrl="/dashboard/study-details" showProfile={false} />

            <div className="w-full mx-0 px-10 max-md:px-4 py-8 flex flex-col md:flex-row gap-[20px] flex-1 min-h-0 overflow-hidden">
                {/* Mobile Hamburger & Title */}
                <div className="md:hidden flex items-center justify-between mb-2">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-text-primary text-xl font-bold">Study Configuration</h1>
                        <p className="text-text-muted text-xs font-normal">Management</p>
                    </div>
                    <button
                        onClick={() => setIsMobileSidebarOpen(true)}
                        className="p-2 -mr-2 text-text-muted hover:text-text-primary transition-colors"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M4 6H20M4 12H20M4 18H20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                {/* Mobile Sidebar Overlay */}
                {isMobileSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[70] md:hidden cursor-pointer"
                        onClick={() => setIsMobileSidebarOpen(false)}
                    />
                )}

                {/* Sidebar */}
                <aside className={`
                    w-[284px] flex flex-col gap-5 flex-shrink-0 transition-all duration-300
                    max-md:fixed max-md:left-0 max-md:top-0 max-md:h-screen max-md:z-[80] max-md:bg-white max-md:p-8 max-md:shadow-2xl max-md:w-[300px]
                    ${isMobileSidebarOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'}
                    md:translate-x-0 h-full overflow-y-auto custom-scrollbar
                `}>
                    <div className="md:flex hidden flex-col gap-1">
                        <h1 className="text-text-primary text-2xl font-bold leading-[34px]">Study Configuration</h1>
                        <p className="text-text-muted text-sm font-normal">Study Configuration Management</p>
                    </div>

                    <nav className="flex flex-col gap-2 pr-2">
                        {menuItems.map((item, idx) => {
                            const isActive = activeTab === item.label;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleTabChange(item.label)}
                                    className={`w-full p-2 h-[52px] rounded-xl flex items-center gap-1 transition-all text-left border ${isActive
                                        ? 'text-white border-transparent bg-gradient-to-br from-[#597A99] to-[#143656]'
                                        : 'bg-[rgba(217,217,217,0.15)] text-[#747474] border-[rgba(217,217,217,0.30)]'
                                        }`}
                                >
                                    {(() => {
                                        const Icon = {
                                            'General Settings': GeneralSettingsIcon,
                                            'Sites': SitesIcon,
                                            'Visits': VisitsIcon,
                                            'Forms': FormsIcon,
                                            'Roles & Permissions': RolesIcon,
                                            'Users': UsersIcon,
                                            'Monitoring': MonitoringIcon,
                                            'Skip Logic': SkipLogicIcon,
                                            'Edit Checks': EditChecksIcon,
                                            'Form Rules': FormRulesIcon,
                                            'Subject Status Rules': SubjectStatusRulesIcon,
                                            'Deployment': DeploymentIcon,
                                        }[item.label] || GeneralSettingsIcon;
                                        return <Icon isActive={isActive} />;
                                    })()}
                                    <span className="text-[14px] font-medium leading-none">
                                        {item.label}
                                    </span>
                                </button>
                            );
                        })}
                    </nav>

                    {/* <button
                        onClick={() => setShowExitModal(true)}
                        className="mt-auto flex items-center gap-2.5 px-4 h-[52px] w-full rounded-xl border border-[#FFEFE7] bg-white transition-all hover:bg-red-50 group hover:border-red-200"
                    >
                        <LogoutIcon className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
                        <span className="text-red-600 text-[14px] font-bold">Exit Workspace</span>
                    </button> */}
                </aside>

                {/* Main Content Area */}
                <main className={`flex-1 ${activeTab === 'Sites' ? 'mt-0' : 'mt-[78px]'} h-full overflow-y-auto custom-scrollbar pr-2`}>
                    <div className="flex flex-col gap-[32px]">
                        {/* Tab Content */}
                        {activeTab === 'Sites' ? (
                            <>
                                <div className="flex items-center justify-between min-h-[48px]">
                                    <h1 className="text-text-primary text-[20px] font-bold leading-none">Site Management</h1>
                                    {!showAddSiteForm && !editingSite && (
                                        <button
                                            onClick={handleOpenAddSite}
                                            className="h-[48px] px-6 rounded-[16px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity flex-shrink-0 bg-gradient-to-br from-brand-primary to-brand-light shadow-pill"
                                        >
                                            <div className="flex items-center gap-1.5 text-white">
                                                <div className="w-5 h-5 flex items-center justify-center relative">
                                                    <div className="w-[10px] h-[2px] bg-white rounded-full"></div>
                                                    <div className="w-[2px] h-[10px] bg-white rounded-full absolute"></div>
                                                </div>
                                                <span className="text-[14px] font-bold leading-none">Add Site</span>
                                            </div>
                                        </button>
                                    )}
                                </div>

                                {showAddSiteForm && (
                                    <div
                                        className="w-full p-7 rounded-[24px] flex flex-col gap-[32px] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 bg-bg-card shadow-card border border-border-primary"
                                    >
                                        <h2 className="text-text-primary text-[20px] font-bold leading-none">Add new Site</h2>

                                        <div className="flex flex-col gap-8 font-public-sans">
                                            {/* Site Name Full Width */}
                                            <div className="relative">
                                                <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Site Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="Site 001 - North General"
                                                    className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                />
                                            </div>

                                            {/* Address and 2nd Line */}
                                            <div className="flex gap-[20px]">
                                                <div className="flex-[2] relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Site Address</label>
                                                    <input
                                                        type="text"
                                                        placeholder="950 Stephenson Hwy, Suite #205"
                                                        className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                    />
                                                </div>
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Address 2nd Line (optional)</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter here"
                                                        className="w-full h-[55px] px-5 bg-bg-muted border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                    />
                                                </div>
                                            </div>

                                            {/* City and State */}
                                            <div className="flex gap-[20px]">
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">City</label>
                                                    <div className="relative">
                                                        <select className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-primary">
                                                            <option>Troy</option>
                                                        </select>
                                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">State</label>
                                                    <div className="relative">
                                                        <select className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-primary">
                                                            <option>MI</option>
                                                        </select>
                                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* ZIP Code and Country */}
                                            <div className="flex gap-[20px]">
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">ZIP Code</label>
                                                    <input
                                                        type="text"
                                                        placeholder="803080"
                                                        className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                    />
                                                </div>
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Country</label>
                                                    <div className="relative">
                                                        <select className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-primary">
                                                            <option>Oakland</option>
                                                        </select>
                                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Form Buttons */}
                                            <div className="flex justify-end items-center gap-3 pt-4">
                                                <button
                                                    onClick={() => setShowAddSiteForm(false)}
                                                    className="h-[48px] px-10 rounded-[16px] border border-brand-primary/30 bg-bg-card flex items-center justify-center hover:bg-bg-muted transition-colors"
                                                >
                                                    <span className="text-text-primary text-[14px] font-bold">Cancel</span>
                                                </button>
                                                <button
                                                    onClick={() => setShowAddSiteForm(false)}
                                                    className="h-[48px] px-10 rounded-[16px] flex items-center justify-center text-white hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-primary to-brand-light shadow-pill"
                                                >
                                                    <span className="text-[14px] font-bold">Add This Site</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {editingSite && (
                                    <div
                                        className="w-full p-7 rounded-[24px] flex flex-col gap-[52px] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#F9FAFB] shadow-card border-2 border-[#B1BFE8]"
                                    >
                                        <div className="flex items-center justify-between min-h-[20px]">
                                            <h1 className="text-text-primary text-[20px] font-bold leading-[26px]">Edit Site</h1>
                                        </div>

                                        <div className="flex flex-col gap-8 font-public-sans">
                                            {/* Site Name Full Width */}
                                            <div className="relative">
                                                <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Site Name</label>
                                                <input
                                                    type="text"
                                                    defaultValue={editingSite.name}
                                                    className="w-full h-[55px] px-5 bg-white border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                />
                                            </div>

                                            {/* Address and 2nd Line */}
                                            <div className="flex gap-[20px]">
                                                <div className="flex-[2] relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Site Address</label>
                                                    <input
                                                        type="text"
                                                        defaultValue={editingSite.address}
                                                        className="w-full h-[55px] px-5 bg-white border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                    />
                                                </div>
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Address 2nd Line (optional)</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter here"
                                                        className="w-full h-[55px] px-5 bg-[#F0F2F7] border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                    />
                                                </div>
                                            </div>

                                            {/* City and State */}
                                            <div className="flex gap-[20px]">
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">City</label>
                                                    <div className="relative">
                                                        <select
                                                            defaultValue={editingSite.city}
                                                            className="w-full h-[55px] px-5 bg-white border border-border-primary rounded-xl text-text-primary text-base font-normal appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                        >
                                                            <option>Troy</option>
                                                        </select>
                                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">State</label>
                                                    <div className="relative">
                                                        <select
                                                            defaultValue={editingSite.state}
                                                            className="w-full h-[55px] px-5 bg-white border border-border-primary rounded-xl text-text-primary text-base font-normal appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                        >
                                                            <option>MI</option>
                                                        </select>
                                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* ZIP Code and Country */}
                                            <div className="flex gap-[20px]">
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">ZIP Code</label>
                                                    <input
                                                        type="text"
                                                        defaultValue={editingSite.zip}
                                                        className="w-full h-[55px] px-5 bg-white border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                    />
                                                </div>
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Country</label>
                                                    <div className="relative">
                                                        <select
                                                            defaultValue={editingSite.country}
                                                            className="w-full h-[55px] px-5 bg-white border border-border-primary rounded-xl text-text-primary text-base font-normal appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                        >
                                                            <option>Oakland</option>
                                                        </select>
                                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                                            <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Form Buttons */}
                                            <div className="flex justify-end items-center gap-3 pt-4">
                                                <button
                                                    onClick={() => setEditingSite(null)}
                                                    className="h-[48px] px-10 rounded-[16px] border border-[#B1BFE8] bg-white flex items-center justify-center hover:bg-bg-muted transition-colors"
                                                >
                                                    <span className="text-text-primary text-[14px] font-bold">Cancel</span>
                                                </button>
                                                <button
                                                    onClick={() => setEditingSite(null)}
                                                    className="h-[48px] px-10 rounded-[16px] flex items-center justify-center text-white hover:opacity-90 transition-opacity bg-gradient-to-br from-[#B1BFE8] to-[#597A99] shadow-cardScale"
                                                >
                                                    <span className="text-[14px] font-bold">Update Site</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-3 gap-[13px] animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    {sites.map((site, index) => (
                                        <SiteCard key={index} site={site} onEdit={handleOpenEditSite} onDelete={setDeletingSite} />
                                    ))}
                                </div>
                            </>
                        ) : activeTab === 'Users' ? (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 flex flex-col gap-6">
                                {showAddUserForm && (
                                    <AddUserForm onCancel={() => setShowAddUserForm(false)} onConfirm={() => setShowAddUserForm(false)} />
                                )}

                                {editingUser && (
                                    <EditUserForm
                                        user={editingUser}
                                        onCancel={() => setEditingUser(null)}
                                        onConfirm={() => setEditingUser(null)}
                                    />
                                )}

                                <div className="flex flex-col gap-0 border-[4px] border-white rounded-[24px] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden">
                                    {/* Header & Filters Section */}
                                    <div className="bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#F9FAFB] p-8 flex flex-col gap-8">
                                        <div className="flex items-center justify-between">
                                            <div className="flex flex-col gap-1">
                                                <h1 className="text-[#364153] text-[20px] font-bold leading-none">User Management</h1>
                                                <p className="text-[#99A1AF] text-[14px] font-medium">Context: All Sites</p>
                                            </div>
                                            {!showAddUserForm && !editingUser && (
                                                <button
                                                    onClick={() => {
                                                        setShowAddUserForm(true);
                                                        setEditingUser(null);
                                                    }}
                                                    className="h-12 px-6 rounded-2xl bg-gradient-to-br from-[#597A99] to-[#8FA9C6] shadow-[0px_10px_25px_-5px_rgba(89,122,153,0.3)] flex items-center gap-2 hover:translate-y-[-1px] active:translate-y-[0px] transition-all duration-200 group"
                                                >
                                                    <PlusIcon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                                                    <span className="text-white text-sm font-bold">Add User</span>
                                                </button>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-3 w-full max-lg:flex-col max-lg:items-stretch">
                                            {/* Search Input */}
                                            <div className="flex-[1.8] h-[48px] px-5 max-lg:p-[10px] bg-[#F1F3F5]/80 border border-[#DEDEDE]/20 rounded-2xl flex items-center gap-3 transition-all focus-within:border-[#50A2FF]/30 focus-within:ring-2 focus-within:ring-[#50A2FF]/5 focus-within:bg-white">
                                                <SearchIcon className="w-4 h-4 text-[#99A1AF]" />
                                                <input
                                                    type="text"
                                                    value={mainSearch}
                                                    onChange={(e) => setMainSearch(e.target.value)}
                                                    placeholder="Search by user name/email..."
                                                    className="bg-transparent border-none outline-none text-[14px] font-medium text-[#364153] w-full placeholder:text-[#B9B9B9]"
                                                />
                                            </div>

                                            <FilterDropdown
                                                label="All Sites"
                                                options={['Site 001 - North General', 'Site 002 - South Medical', 'Site 003 - West Clinic']}
                                                selectedItems={selectedSites}
                                                isOpen={activeDropdown === 'Sites'}
                                                onOpen={() => {
                                                    setActiveDropdown('Sites');
                                                    setFilterSearch('');
                                                }}
                                                onClose={() => setActiveDropdown(null)}
                                                onToggle={(item) => {
                                                    const newSites = selectedSites.includes(item)
                                                        ? selectedSites.filter(s => s !== item)
                                                        : [...selectedSites, item];
                                                    setSelectedSites(newSites);
                                                }}
                                                onSearch={setFilterSearch}
                                                searchQuery={filterSearch}
                                            />

                                            <FilterDropdown
                                                label="All Roles"
                                                options={['Administrator', 'Coordinator', 'Monitor', 'Operator']}
                                                selectedItems={selectedRoles}
                                                isOpen={activeDropdown === 'Roles'}
                                                onOpen={() => {
                                                    setActiveDropdown('Roles');
                                                    setFilterSearch('');
                                                }}
                                                onClose={() => setActiveDropdown(null)}
                                                onToggle={(item) => {
                                                    const newRoles = selectedRoles.includes(item)
                                                        ? selectedRoles.filter(r => r !== item)
                                                        : [...selectedRoles, item];
                                                    setSelectedRoles(newRoles);
                                                }}
                                                onSearch={setFilterSearch}
                                                searchQuery={filterSearch}
                                            />

                                            <FilterDropdown
                                                label="All Status"
                                                options={['Active', 'Disabled', 'Pending']}
                                                selectedItems={selectedStatus}
                                                isOpen={activeDropdown === 'Status'}
                                                onOpen={() => {
                                                    setActiveDropdown('Status');
                                                    setFilterSearch('');
                                                }}
                                                onClose={() => setActiveDropdown(null)}
                                                onToggle={(item) => {
                                                    const newStatus = selectedStatus.includes(item)
                                                        ? selectedStatus.filter(s => s !== item)
                                                        : [...selectedStatus, item];
                                                    setSelectedStatus(newStatus);
                                                }}
                                                onSearch={setFilterSearch}
                                                searchQuery={filterSearch}
                                            />
                                        </div>
                                    </div>

                                    <div className="w-full flex flex-col py-2 bg-gradient-to-br from-[#ECF3F9] via-[#FAFAF9] to-[#F9FAFB] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)]  border-t border-white/50">
                                        {/* Table Header */}
                                        <div className="w-full h-12 px-[20px] flex items-center border-b border-[#DEDEDE]/15">
                                            <div className="flex-[1.2] min-w-[220px] text-[#99A1AF] text-[11px] font-bold uppercase tracking-wider">User Name</div>
                                            <div className="w-[130px] text-[#99A1AF] text-[11px] font-bold uppercase tracking-wider">Roles Assigned</div>
                                            <div className="flex-1 text-[#99A1AF] text-[11px] font-bold uppercase tracking-wider px-4">Added Subject</div>
                                            <div className="w-[100px] text-[#99A1AF] text-[11px] font-bold uppercase tracking-wider">Created Date</div>
                                            <div className="w-[160px] text-[#99A1AF] text-[11px] font-bold uppercase tracking-wider px-4">Status</div>
                                            <div className="w-[60px]"></div>
                                        </div>

                                        {/* Table Rows */}
                                        <div className="flex flex-col">
                                            {(() => {
                                                const filteredUsers = mockUsers.filter(user => {
                                                    const matchesSearch = user.name.toLowerCase().includes(mainSearch.toLowerCase()) ||
                                                        user.email.toLowerCase().includes(mainSearch.toLowerCase());
                                                    const matchesSites = selectedSites.length === 0 || user.sites.some(s => selectedSites.includes(s));
                                                    const matchesRoles = selectedRoles.length === 0 || selectedRoles.includes(user.role);
                                                    const matchesStatus = selectedStatus.length === 0 || selectedStatus.includes(user.status);

                                                    return matchesSearch && matchesSites && matchesRoles && matchesStatus;
                                                });

                                                return filteredUsers.length > 0 ? (
                                                    filteredUsers.map((user, idx) => (
                                                        <UserTableRow key={idx} user={user} onEdit={(u) => {
                                                            setEditingUser(u);
                                                            setShowAddUserForm(false);
                                                        }} onDelete={(u) => setDeletingUser(u)} />
                                                    ))
                                                ) : (
                                                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                                                        <div className="w-16 h-16 bg-[#F1F3F5] rounded-full flex items-center justify-center">
                                                            <SearchIcon className="w-8 h-8 text-[#99A1AF]" />
                                                        </div>
                                                        <div className="text-center">
                                                            <p className="text-[#364153] text-[16px] font-bold">No users found</p>
                                                            <p className="text-[#99A1AF] text-[14px]">Try adjusting your search or filters</p>
                                                        </div>
                                                    </div>
                                                );
                                            })()}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : activeTab === 'Visits' ? (
                            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                {/* Add new Visit Form */}
                                {showAddVisitForm && (
                                    <div
                                        className="w-full p-8 bg-gradient-to-br from-[#F8FAFC] via-[#FAFAF9] to-[#F9FAFB] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] rounded-[24px] border-[4px] border-white flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-300"
                                    >
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-[#364153] text-[20px] font-bold leading-[26px]">Add new Visit</h2>
                                        </div>

                                        <div className="flex flex-col gap-[40px] font-public-sans">
                                            <div className="relative">
                                                <label className="absolute -top-[25px] left-0 text-[#747474] text-[14px] font-semibold">Site name</label>
                                                <input
                                                    type="text"
                                                    placeholder="Follow-up 4 (6 Month)"
                                                    className="w-full h-[55px] px-5 bg-white border border-[#DEDEDE] rounded-xl text-[#242A35] text-base font-normal focus:outline-none focus:ring-1 focus:ring-[#B1BFE8]"
                                                />
                                            </div>

                                            <div className="flex justify-end items-center gap-3">
                                                <button
                                                    onClick={() => setShowAddVisitForm(false)}
                                                    className="h-12 px-10 rounded-[16px] border border-[#B1BFE8] bg-white flex items-center justify-center hover:bg-[#B1BFE8]/5 transition-colors"
                                                >
                                                    <span className="text-[#364153] text-[14px] font-bold">Cancel</span>
                                                </button>
                                                <button
                                                    onClick={() => setShowAddVisitForm(false)}
                                                    className="h-12 px-8 rounded-[16px] flex items-center justify-center text-white hover:opacity-90 transition-opacity bg-gradient-to-br from-[#597A99] to-[#8FA9C1] shadow-cardScale"
                                                    style={{
                                                        minWidth: '164px'
                                                    }}
                                                >
                                                    <span className="text-[14px] font-bold">Add This Visit</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Visit Schedule List Card */}
                                <div
                                    className="w-full p-7 rounded-[24px] flex flex-col gap-[28px] overflow-hidden bg-bg-card shadow-card border border-border-primary"
                                >
                                    <div className="flex items-center justify-between min-h-[48px]">
                                        <h1 className="text-text-primary text-[20px] font-bold leading-none">Visit Schedule</h1>
                                        {!showAddVisitForm && (
                                            <button
                                                onClick={() => setShowAddVisitForm(true)}
                                                className="h-[48px] px-6 rounded-[16px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity flex-shrink-0 bg-gradient-to-br from-brand-primary to-brand-light"
                                            >
                                                <div className="flex items-center gap-1.5 text-white">
                                                    <div className="w-5 h-5 flex items-center justify-center relative">
                                                        <div className="w-[10px] h-[2px] bg-white rounded-full"></div>
                                                        <div className="w-[2px] h-[10px] bg-white rounded-full absolute"></div>
                                                    </div>
                                                    <span className="text-[14px] font-bold leading-none">Add Visit</span>
                                                </div>
                                            </button>
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        {visits.map((visit, index) => (
                                            <VisitItem key={index} number={visit.number} title={visit.title} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : activeTab === 'Forms' ? (
                            /* Forms Designer View - Premium Banner */
                            <div
                                className="w-full h-[561px] rounded-[24px] flex flex-col items-center justify-center gap-[20px] overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 bg-gradient-to-br from-brand-light/10 via-brand-light/20 to-bg-card shadow-card border border-border-primary"
                            >
                                <DesignerIcon />
                                <div className="flex flex-col gap-4 text-center max-w-[420px]">
                                    <div className="flex flex-col gap-1">
                                        <h2 className="text-brand-primary text-[18px] font-bold leading-[25px]">eCRF Canvas Designer</h2>
                                        <p className="text-text-secondary text-[16px] font-normal leading-[26px]">
                                            Design protocol-specific Case Report Forms using freeform canvas positioning.
                                        </p>
                                    </div>
                                    <div className="flex justify-center pt-2">
                                        <button
                                            onClick={() => window.open('/dashboard/designer-canvas', '_blank')}
                                            className="h-12 px-[19px] py-3 rounded-[16px] flex items-center justify-center gap-2.5 hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-primary to-brand-light shadow-pill"
                                        >
                                            <span className="text-white text-sm font-bold">Open Designer Canvas</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : activeTab === 'Roles & Permissions' ? (
                            /* Roles & Permissions View - Card Container with Header Inside */
                            <div
                                className="w-full p-7 rounded-[24px] flex flex-col gap-[28px] overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 bg-bg-card shadow-card border border-border-primary"
                            >
                                <div className="flex items-center justify-between min-h-[48px]">
                                    <h1 className="text-text-primary text-[20px] font-bold leading-none">Roles & Permissions</h1>
                                    <button
                                        className="h-[48px] px-6 rounded-[16px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity flex-shrink-0 bg-gradient-to-br from-brand-primary to-brand-light shadow-pill"
                                    >
                                        <div className="flex items-center gap-1.5 text-white">
                                            <div className="w-5 h-5 flex items-center justify-center relative">
                                                <div className="w-[10px] h-[2px] bg-white rounded-full"></div>
                                                <div className="w-[2px] h-[10px] bg-white rounded-full absolute"></div>
                                            </div>
                                            <span className="text-[14px] font-bold leading-none">Create Role</span>
                                        </div>
                                    </button>
                                </div>
                                <div className="flex flex-col gap-2">
                                    {roles.map((role, index) => (
                                        <RoleItem key={index} name={role.name} description={role.description} />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            /* Card Container for Other Tabs (General Settings) */
                            <div
                                className="w-full p-7 rounded-[24px] flex flex-col gap-[46px] overflow-hidden bg-bg-card shadow-card border border-border-primary"
                            >
                                <div className="flex items-center justify-between min-h-[48px]">
                                    <div className="flex flex-col gap-1">
                                        <h1 className="text-text-primary text-[20px] font-bold leading-none">{activeTab}</h1>
                                        <p className="text-text-muted text-sm font-normal">
                                            {activeTab === 'General Settings'
                                                ? 'Manage your business profile and organizational identification.'
                                                : `Management for ${activeTab}.`
                                            }
                                        </p>
                                    </div>
                                    {!isEditingSettings && (
                                        <button
                                            onClick={() => setIsEditingSettings(true)}
                                            className="h-12 px-5 py-3 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-center gap-2 hover:bg-bg-muted transition-colors flex-shrink-0"
                                        >
                                            <EditIcon className="w-[18px] h-[18px] text-text-muted" />
                                            <span className="text-text-primary text-[14px] font-bold leading-[19px]">
                                                Edit
                                            </span>
                                        </button>
                                    )}
                                </div>
                                {/* Form Fields - Public Sans */}
                                <div className="flex flex-col gap-[46px] font-public-sans pb-10">
                                    {activeTab === 'General Settings' && (
                                        <>
                                            <div className="flex gap-[21px]">
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Protocol Title</label>
                                                    {isEditingSettings ? (
                                                        <input
                                                            type="text"
                                                            defaultValue="CRX-902 Cardiovascular Protocol"
                                                            className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                        />
                                                    ) : (
                                                        <div className="h-[55px] px-5 bg-bg-muted rounded-xl flex items-center text-text-primary text-base font-normal">
                                                            CRX-902 Cardiovascular Protocol
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-1 relative">
                                                    <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Study Identifier</label>
                                                    {isEditingSettings ? (
                                                        <input
                                                            type="text"
                                                            defaultValue="CRX-902-PH2"
                                                            className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                        />
                                                    ) : (
                                                        <div className="h-[55px] px-5 bg-bg-muted rounded-xl flex items-center text-text-primary text-base font-normal">
                                                            CRX-902-PH2
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="relative">
                                                <label className="absolute -top-[25px] left-0 text-text-secondary text-[14px] font-semibold leading-5">Brief Summary</label>
                                                {isEditingSettings ? (
                                                    <input
                                                        type="text"
                                                        defaultValue="A Phase II multicenter trial investigating efficacy and safety in patients with cardiovascular stress."
                                                        className="w-full h-[55px] px-5 bg-bg-card border border-border-primary rounded-xl text-text-primary text-base font-normal focus:outline-none focus:ring-1 focus:ring-brand-primary"
                                                    />
                                                ) : (
                                                    <div className="h-[55px] px-5 bg-bg-muted rounded-xl flex items-center text-text-primary text-base font-normal">
                                                        A Phase II multicenter trial investigating efficacy and safety in patients with cardiovascular stress.
                                                    </div>
                                                )}
                                            </div>

                                            {/* Save Button Container */}
                                            {isEditingSettings && (
                                                <div className="flex justify-end gap-3 pt-4">
                                                    <button
                                                        onClick={() => setIsEditingSettings(false)}
                                                        className="h-12 px-10 rounded-[16px] border border-[#B1BFE8] bg-white flex items-center justify-center hover:bg-[#B1BFE8]/5 transition-colors"
                                                    >
                                                        <span className="text-[#364153] text-[14px] font-bold">Cancel</span>
                                                    </button>
                                                    <button
                                                        onClick={() => setIsEditingSettings(false)}
                                                        className="h-12 px-10 rounded-[16px] flex items-center justify-center gap-2.5 hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-primary to-brand-light shadow-pill"
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <SaveIcon className="w-[18px] h-[18px] text-white" />
                                                            <span className="text-white text-sm font-bold leading-[19px]">Save Changes</span>
                                                        </div>
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
            {/* App Overlay / Global Modals */}
            {deletingSite && (
                <DeleteSiteModal
                    site={deletingSite}
                    onCancel={() => setDeletingSite(null)}
                    onConfirm={() => {
                        // In a real app, this would delete the site
                        setDeletingSite(null);
                    }}
                />
            )}
            {deletingUser && (
                <DeleteUserModal
                    user={deletingUser}
                    onCancel={() => setDeletingUser(null)}
                    onConfirm={() => {
                        // In a real app, this would delete the user
                        setDeletingUser(null);
                    }}
                />
            )}
            {showExitModal && (
                <ExitWorkspaceModal
                    onCancel={() => setShowExitModal(false)}
                    isExiting={isExitingStudy}
                    onConfirm={() => {
                        console.log('[UI-Config] Confirm Exit clicked. ID:', DEMO_STUDY_ID);
                        handleExitStudy(DEMO_STUDY_ID, {
                            onSuccess: () => {
                                console.log('[UI-Config] Exit successful, navigating to dashboard');
                                setShowExitModal(false);
                                router.push('/dashboard');
                            },
                            onError: (error) => {
                                console.error('[UI-Config] Exit study mutation failed:', error);
                            }
                        });
                    }}
                />
            )}
        </div>
    );
}
