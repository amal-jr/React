'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/core/utils';
import {
    SiteDetail,
    fetchCountries,
    fetchStatesByCountryId,
    Country,
    State,
} from '@/features/dashboard';

interface AddSiteFormProps {
    onBack: () => void;
    onSubmit: (data: Partial<SiteDetail>) => void;
    initialData?: SiteDetail | null;
    isSubmitting?: boolean;
}

// Mock Data Fallbacks
const MOCK_COUNTRIES: Country[] = [
    { id: '1', countryName: 'United States' },
    { id: '2', countryName: 'United Kingdom' },
    { id: '3', countryName: 'Canada' },
    { id: '4', countryName: 'India' }
];

const MOCK_STATES: Record<string, State[]> = {
    '1': [{ id: '101', stateName: 'California' }, { id: '102', stateName: 'New York' }, { id: '103', stateName: 'Texas' }, { id: '104', stateName: 'Florida' }],
    '2': [{ id: '201', stateName: 'Greater London' }, { id: '202', stateName: 'Manchester' }, { id: '203', stateName: 'Birmingham' }],
    '3': [{ id: '301', stateName: 'Ontario' }, { id: '302', stateName: 'Quebec' }, { id: '303', stateName: 'British Columbia' }],
    '4': [{ id: '401', stateName: 'Maharashtra' }, { id: '402', stateName: 'Karnataka' }, { id: '403', stateName: 'Tamil Nadu' }, { id: '404', stateName: 'Delhi' }]
};

export default function AddSiteForm({ onBack, onSubmit, initialData, isSubmitting }: AddSiteFormProps) {
    const formatPhone = (numericValue: string) => {
        if (!numericValue) return '';
        const digits = numericValue.replace(/\D/g, '').slice(0, 10);
        if (digits.length <= 3) return `(${digits}`;
        if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
        return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    };

    const [formData, setFormData] = useState<Partial<SiteDetail>>(() => {
        if (initialData) {
            // Support both new number-based IDs and legacy string-based fields
            const countryId = initialData.countryId || (MOCK_COUNTRIES.find(c => c.countryName === initialData.country || c.id === initialData.country)?.id);
            const stateId = initialData.stateId || (initialData.countryId ? initialData.stateId : initialData.state);

            return {
                ...initialData,
                countryId: typeof countryId === 'string' ? parseInt(countryId) : countryId,
                stateId: typeof stateId === 'string' ? parseInt(stateId) : stateId,
                phoneNumber: formatPhone(initialData.phoneNumber || ''),
                PrincipalInvestigator: initialData.PrincipalInvestigator || (initialData as any).principalInvestigator || (initialData as any).sourceName || ''
            };
        }
        return {
            siteName: '',
            siteNo: 0,
            PrincipalInvestigator: '',
            externalId: 0,
            enrolledGoal: 0,
            enrolledLimit: 0,
            siteAddress: '',
            address2: '',
            city: '',
            state: '',
            stateId: 0,
            zipCode: '',
            country: 'United States',
            countryId: 1,
            phoneNumber: '',
        };
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const [countries, setCountries] = useState<Country[]>(MOCK_COUNTRIES);
    const [states, setStates] = useState<State[]>([]);
    const [isLoadingCountries, setIsLoadingCountries] = useState(false);
    const [isLoadingStates, setIsLoadingStates] = useState(false);

    useEffect(() => {
        const loadCountries = async () => {
            setIsLoadingCountries(true);
            try {
                const data = await fetchCountries();
                if (data && data.length > 0) {
                    setCountries(data);
                } else {
                    setCountries(MOCK_COUNTRIES);
                }
            } catch (err) {
                console.error('[AddSiteForm] Failed to load countries, using mock data:', err);
                setCountries(MOCK_COUNTRIES);
            } finally {
                setIsLoadingCountries(false);
            }
        };
        loadCountries();
    }, []);

    useEffect(() => {
        const selectedCountry = countries.find(c => c.id === formData.countryId?.toString());
        if (selectedCountry) {
            const loadStates = async () => {
                setIsLoadingStates(true);
                try {
                    const data = await fetchStatesByCountryId(selectedCountry.id);
                    if (data && data.length > 0) {
                        setStates(data);
                    } else {
                        setStates(MOCK_STATES[selectedCountry.id] || []);
                    }
                } catch (err) {
                    console.error('[AddSiteForm] Failed to load states, using mock data:', err);
                    setStates(MOCK_STATES[selectedCountry.id] || []);
                } finally {
                    setIsLoadingStates(false);
                }
            };
            loadStates();
        } else {
            setStates([]);
        }
    }, [formData.countryId, countries]);

    const validateSite = (): boolean => {
        const e: Record<string, string> = {};
        if (!formData.siteName?.trim()) e.siteName = 'Site Name is required';
        if (formData.siteNo === undefined || formData.siteNo <= 0) e.siteNo = 'Site Number is required';
        if (formData.enrolledGoal === undefined || formData.enrolledGoal <= 0) e.enrolledGoal = 'Enrolled Goal must be greater than 0';
        if (formData.enrolledLimit === undefined || formData.enrolledLimit <= 0) e.enrolledLimit = 'Enrolled Limit must be greater than 0';
        if (!formData.siteAddress?.trim()) e.siteAddress = 'Site Address is required';
        if (!formData.countryId) e.countryId = 'Country is required';
        if (!formData.stateId) e.stateId = 'State is required';
        if (!formData.PrincipalInvestigator?.trim()) e.PrincipalInvestigator = 'Principal Investigator is required';
        if (!formData.zipCode?.trim()) e.zipCode = 'Zipcode is required';
        else if (!/^\d{5,10}$/.test(formData.zipCode.trim())) e.zipCode = 'Enter a valid zipcode';
        if (!formData.city?.trim()) e.city = 'City is required';
        if (!formData.phoneNumber?.trim()) e.phoneNumber = 'Phone Number is required';
        else {
            const raw = formData.phoneNumber.replace(/\D/g, '');
            if (raw.length !== 10) e.phoneNumber = 'Phone Number must be exactly 10 digits';
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (['enrolledSubjects', 'enrolledGoal', 'enrolledLimit', 'siteNo', 'externalId', 'stateId', 'countryId'].includes(name)) {
            const num = parseInt(value) || 0;
            setFormData(prev => ({ ...prev, [name]: num }));
        } else if (name === 'zipCode') {
            const numericValue = value.replace(/\D/g, '');
            setFormData(prev => ({ ...prev, [name]: numericValue }));
        } else if (name === 'phoneNumber') {
            const numericValue = value.replace(/\D/g, '');
            if (numericValue.length > 10) return;

            // US Formatting: (XXX) XXX-XXXX
            let formattedValue = '';
            if (numericValue.length > 0) {
                if (numericValue.length <= 3) {
                    formattedValue = `(${numericValue}`;
                } else if (numericValue.length <= 6) {
                    formattedValue = `(${numericValue.slice(0, 3)}) ${numericValue.slice(3)}`;
                } else {
                    formattedValue = `(${numericValue.slice(0, 3)}) ${numericValue.slice(3, 6)}-${numericValue.slice(6, 10)}`;
                }
            }
            setFormData(prev => ({ ...prev, [name]: formattedValue }));
        } else if (name === 'countryId') {
            setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0, stateId: 0 }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }

        if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
    };

    return (
        <div className="flex flex-col flex-1 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C2130] border border-gray-200 dark:border-[#364153] flex items-center justify-center hover:scale-110 transition-all shadow-sm"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-white" />
                </button>
                <div className="flex flex-col">
                    <h1 className="text-[28px] font-bold text-[#242A35] dark:text-white leading-tight">
                        {initialData ? 'Edit Site' : 'Add New Site'}
                    </h1>
                    <p className="text-[14px] font-medium text-gray-2 dark:text-[#B9B9B9]">
                        {initialData ? 'Update the site details below' : 'Enter the new site details below'}
                    </p>
                </div>
            </div>

            <div className="bg-white/40 dark:bg-[#1C2130] rounded-[32px] p-10 border border-white dark:border-[#364153] shadow-2xl flex flex-col gap-10">
                <div className="grid grid-cols-1 gap-8">
                    {/* Site Name */}
                    <div className="flex flex-col gap-3">
                        <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                            Site Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            name="siteName"
                            value={formData.siteName || ''}
                            onChange={handleChange}
                            type="text"
                            placeholder="Site 001 - North General"
                            className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.siteName ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                        />
                        {errors.siteName && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.siteName}</p>}
                    </div>

                    {/* Site Number & Source Name */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Site Number<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="siteNo"
                                value={formData.siteNo || ''}
                                onChange={handleChange}
                                type="number"
                                placeholder="204"
                                className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.siteNo ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.siteNo && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.siteNo}</p>}
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Principal Investigator<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="PrincipalInvestigator"
                                value={formData.PrincipalInvestigator || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="Enter here"
                                className={cn(
                                    "w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner",
                                    errors.PrincipalInvestigator ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50"
                                )}
                            />
                            {errors.PrincipalInvestigator && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.PrincipalInvestigator}</p>}
                        </div>
                    </div>

                    {/* External ID & Enrollment Stats */}
                    <div className="grid grid-cols-3 gap-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                External ID<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="externalId"
                                value={formData.externalId || ''}
                                onChange={handleChange}
                                type="number"
                                placeholder="999"
                                className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.externalId ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.externalId && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.externalId}</p>}
                        </div>
<div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Enrolled Goal<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="enrolledGoal"
                                value={formData.enrolledGoal ?? 0}
                                onChange={handleChange}
                                type="number"
                                className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.enrolledGoal ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.enrolledGoal && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.enrolledGoal}</p>}
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Enrolled Limit<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="enrolledLimit"
                                value={formData.enrolledLimit ?? 0}
                                onChange={handleChange}
                                type="number"
                                className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.enrolledLimit ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.enrolledLimit && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.enrolledLimit}</p>}
                        </div>
                    </div>

                    {/* Address Row */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Site Address<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="siteAddress"
                                value={formData.siteAddress || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="950 Stephenson Hwy, Suite #205"
                                className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.siteAddress ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.siteAddress && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.siteAddress}</p>}
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Address 2nd Line
                            </label>
                            <input
                                name="address2"
                                value={formData.address2 || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="Enter here"
                                className="w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border border-gray-200 dark:border-white/5 rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 focus:ring-[#348DE1]/50 transition-all shadow-inner"
                            />
                        </div>
                    </div>

                    {/* City & State Row */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                City<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="city"
                                value={formData.city || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="Troy"
                                className={cn(
                                    "w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner",
                                    errors.city ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50"
                                )}
                            />
                            {errors.city && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.city}</p>}
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                State<span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    name="stateId"
                                    value={formData.stateId || ''}
                                    onChange={handleChange}
                                    className={cn(
                                        "w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none appearance-none cursor-pointer focus:ring-2 transition-all shadow-inner disabled:opacity-50",
                                        errors.stateId ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50"
                                    )}
                                    disabled={isLoadingStates || !formData.countryId}
                                >
                                    <option value="" disabled>Select State</option>
                                    {states.map(s => (
                                        <option key={s.id} value={s.id}>{s.stateName}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                            </div>
                            {errors.stateId && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.stateId}</p>}
                        </div>
                    </div>

                    {/* Zipcode & Country Row */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Zipcode<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="zipCode"
                                value={formData.zipCode || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="803080"
                                className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.zipCode ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.zipCode && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.zipCode}</p>}
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Country<span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    name="countryId"
                                    value={formData.countryId || ''}
                                    onChange={handleChange}
                                    className={cn(
                                        "w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none appearance-none cursor-pointer focus:ring-2 transition-all shadow-inner disabled:opacity-50",
                                        errors.countryId ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50"
                                    )}
                                    disabled={isLoadingCountries}
                                >
                                    <option value="" disabled>Select Country</option>
                                    {countries.map(c => (
                                        <option key={c.id} value={c.id}>{c.countryName}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                            </div>
                            {errors.countryId && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.countryId}</p>}
                        </div>
                    </div>

                    {/* Phone Number Row */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-3">
                            <label className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] ml-1">
                                Phone Number<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="phoneNumber"
                                value={formData.phoneNumber || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="(248) 250-3599"
                                className={cn("w-full h-[56px] px-6 bg-white dark:bg-[#2A3142] border rounded-[18px] text-[16px] text-[#242A35] dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all shadow-inner", errors.phoneNumber ? "border-red-400 focus:ring-red-400/30" : "border-gray-200 dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.phoneNumber && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.phoneNumber}</p>}
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        disabled={isSubmitting}
                        onClick={() => {
                            if (validateSite()) {
                                const countryObj = countries.find(c => c.id === formData.countryId?.toString());
                                const stateObj = states.find(s => s.id === formData.stateId?.toString());
                                onSubmit({
                                    ...formData,
                                    country: countryObj?.countryName || '',
                                    state: stateObj?.stateName || '',
                                    countryId: countryObj ? parseInt(countryObj.id) : formData.countryId,
                                    stateId: stateObj ? parseInt(stateObj.id) : formData.stateId
                                });
                            }
                        }}
                        className="h-[56px] px-12 bg-[#348DE1] hover:bg-[#2563EB] text-white rounded-[16px] font-bold text-[16px] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
                    >
                        {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                        {initialData ? 'Update' : 'Add This Site'}
                    </button>
                </div>
            </div>
        </div>
    );
}
