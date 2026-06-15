'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { ChevronDown, Square } from 'lucide-react';
import { cn } from '@/core/utils';
import { SiteDetail } from '@/features/dashboard';
import { SUBJECTS_DATA } from '../../domain/mock-data';

interface FormWorkspaceProps {
    onExit: () => void;
    subjectName: string;
    siteName: string;
    sitesData: SiteDetail[];
}

export default function FormWorkspace({ onExit, subjectName: initialSubject, siteName: initialSite, sitesData }: FormWorkspaceProps) {
    const { resolvedTheme } = useTheme();
    const [formData, setFormData] = useState<Record<string, string>>({});
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentSite, setCurrentSite] = useState(initialSite);
    const [currentSubject, setCurrentSubject] = useState(initialSubject);
    const [headerSearchQuery, setHeaderSearchQuery] = useState('');
    const [activeHeaderMenu, setActiveHeaderMenu] = useState<'site' | 'subject' | null>(null);

    const fields = [
        { id: 'systolic', label: 'Systolic BP', placeholder: 'Enter systolic BP', required: true, half: true },
        { id: 'diastolic', label: 'Diastolic BP', placeholder: 'Select or enter', required: true, half: true, hasDropdown: true, options: ['70', '80', '90', '100', '110'] },
        { id: 'observations', label: 'Observations', placeholder: 'Enter observations', required: true },
        { id: 'weight', label: 'Current Weight', placeholder: 'Enter weight', required: true, half: true },
        { id: 'symptoms', label: 'Unusual Symptoms (pain, fatigue, dizziness)', placeholder: 'Select symptoms', required: true, half: true, hasDropdown: true, options: ['None', 'Pain', 'Fatigue', 'Dizziness', 'Nausea', 'Headache'] },
        { id: 'sleep', label: 'About Sleep Quality', placeholder: 'Enter sleep quality', required: true, half: true },
        { id: 'stress', label: 'Any Stress or Mental Health Concerns Recently', placeholder: 'Select status', required: true, half: true, hasDropdown: true, options: ['No', 'Yes, Mild', 'Yes, Moderate', 'Yes, Severe'] },
    ];

    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    const handleInputChange = (id: string, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value }));
        if (errors[id]) {
            setErrors(prev => {
                const next = { ...prev };
                delete next[id];
                return next;
            });
        }
    };

    const handleOptionSelect = (id: string, option: string) => {
        handleInputChange(id, option);
        setActiveDropdown(null);
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        fields.forEach(field => {
            if (field.required && !formData[field.id]?.trim()) {
                newErrors[field.id] = `${field.label} is required`;
            }
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleFinalize = () => {
        setIsSubmitting(true);
        if (validateForm()) {
            // Success - you could show a toast or call an API here
            alert('Form finalized successfully!');
            onExit();
        }
        setIsSubmitting(false);
    };

    return (
        <div className="flex flex-col h-full animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex items-center justify-between px-[12px] py-[12px] border-b border-gray-200 dark:border-[#14233D] backdrop-blur-md relative z-20">
                <div className="flex items-center gap-[10px]">
                    {/* Site Selector */}
                    <div className="relative">
                        <div
                            onClick={() => {
                                if (activeHeaderMenu !== 'site') {
                                    setActiveHeaderMenu('site');
                                    setHeaderSearchQuery('');
                                }
                            }}
                            className={cn(
                                "flex items-center gap-2 bg-gray-100 dark:bg-[#14233D]/50 border border-gray-200 dark:border-[#14233D] px-[11px] py-[6px] rounded-[12px] cursor-pointer transition-all hover:bg-gray-200 dark:hover:bg-[#14233D] relative",
                                activeHeaderMenu === 'site' && "ring-1 ring-[#348DE1]/50 border-[#348DE1]/50 bg-white dark:bg-[#14233D]"
                            )}
                        >
                            <span className="text-[14px] font-medium text-[#348DE1] shrink-0">Site:</span>
                            {activeHeaderMenu === 'site' ? (
                                <input
                                    autoFocus
                                    type="text"
                                    value={headerSearchQuery}
                                    onChange={(e) => setHeaderSearchQuery(e.target.value)}
                                    onBlur={() => setTimeout(() => setActiveHeaderMenu(null), 200)}
                                    placeholder="Search..."
                                    className="bg-transparent border-none outline-none text-[14px] font-medium text-gray-900 dark:text-white w-[100px] p-0"
                                />
                            ) : (
                                <span className="text-[14px] font-medium text-gray-900 dark:text-white truncate max-w-[120px]">{currentSite}</span>
                            )}
                            <ChevronDown className={cn("w-4 h-4 text-[#348DE1] transition-transform", activeHeaderMenu === 'site' && "rotate-180")} />

                            {/* Searchable Site Dropdown */}
                            {activeHeaderMenu === 'site' && (
                                <div className="absolute top-[42px] left-0 w-[320px] backdrop-blur-[10px] bg-[rgba(23,27,40,0.95)] border border-[#192a46] rounded-[20px] shadow-[0px_14px_25px_0px_rgba(0,0,0,0.5)] p-2 z-[70] animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="max-h-[240px] overflow-y-auto custom-scrollbar flex flex-col gap-1">
                                        {sitesData.filter(s => s.siteName.toLowerCase().includes(headerSearchQuery.toLowerCase())).map(site => (
                                            <div
                                                key={site.id}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setCurrentSite(site.siteName);
                                                    setActiveHeaderMenu(null);
                                                }}
                                                className={cn(
                                                    "px-4 py-2.5 rounded-[12px] cursor-pointer transition-all text-[14px] font-medium",
                                                    currentSite === site.siteName
                                                        ? "bg-[#348DE1]/20 text-[#348DE1]"
                                                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                                                )}
                                            >
                                                {site.siteName}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Subject Selector */}
                    <div className="relative">
                        <div
                            onClick={() => {
                                if (activeHeaderMenu !== 'subject') {
                                    setActiveHeaderMenu('subject');
                                    setHeaderSearchQuery('');
                                }
                            }}
                            className={cn(
                                "flex items-center gap-2 bg-gray-100 dark:bg-[#14233D]/50 border border-gray-200 dark:border-[#14233D] px-[11px] py-[6px] rounded-[12px] cursor-pointer transition-all hover:bg-gray-200 dark:hover:bg-[#14233D] relative",
                                activeHeaderMenu === 'subject' && "ring-1 ring-[#348DE1]/50 border-[#348DE1]/50 bg-white dark:bg-[#14233D]"
                            )}
                        >
                            <span className="text-[14px] font-medium text-[#348DE1] shrink-0">Subject:</span>
                            {activeHeaderMenu === 'subject' ? (
                                <input
                                    autoFocus
                                    type="text"
                                    value={headerSearchQuery}
                                    onChange={(e) => setHeaderSearchQuery(e.target.value)}
                                    onBlur={() => setTimeout(() => setActiveHeaderMenu(null), 200)}
                                    placeholder="Search..."
                                    className="bg-transparent border-none outline-none text-[14px] font-medium text-gray-900 dark:text-white w-[100px] p-0"
                                />
                            ) : (
                                <span className="text-[14px] font-medium text-gray-900 dark:text-white truncate max-w-[120px]">{currentSubject}</span>
                            )}
                            <ChevronDown className={cn("w-4 h-4 text-[#348DE1] transition-transform", activeHeaderMenu === 'subject' && "rotate-180")} />

                            {/* Searchable Subject Dropdown */}
                            {activeHeaderMenu === 'subject' && (
                                <div className="absolute top-[42px] left-0 w-[280px] backdrop-blur-[10px] bg-[rgba(23,27,40,0.95)] border border-[#192a46] rounded-[20px] shadow-[0px_14px_25px_0px_rgba(0,0,0,0.5)] p-2 z-[70] animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="max-h-[240px] overflow-y-auto custom-scrollbar flex flex-col gap-1">
                                        {SUBJECTS_DATA.filter(s => s.name.toLowerCase().includes(headerSearchQuery.toLowerCase())).map(subject => (
                                            <div
                                                key={subject.id}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setCurrentSubject(subject.name);
                                                    setActiveHeaderMenu(null);
                                                }}
                                                className={cn(
                                                    "px-4 py-2.5 rounded-[12px] cursor-pointer transition-all text-[14px] font-medium",
                                                    currentSubject === subject.name
                                                        ? "bg-[#348DE1]/20 text-[#348DE1]"
                                                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                                                )}
                                            >
                                                {subject.name}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Title Section from Figma */}
                    <div className="flex items-center gap-[6px] ml-4 opacity-100">
                        <div className="w-[6px] h-[6px] bg-gray-400 dark:bg-[#DEDEDE]" />
                        <span className="text-[14px] font-bold text-gray-900 dark:text-[#DEDEDE] font-inter">Form Workspace</span>
                    </div>
                </div>
                <div className="flex items-center gap-[8px]">
                    <button className="flex items-center gap-[10px] h-[38px] px-[20px] rounded-[12px] border border-gray-200 dark:border-[#747474]/15 bg-transparent hover:bg-gray-100 dark:hover:bg-white/5 transition-all group">
                        <Square className="w-[18px] h-[18px] text-gray-500 dark:text-[#B9B9B9] group-hover:text-gray-900 dark:group-hover:text-white" />
                        <span className="text-[14px] font-semibold text-gray-500 dark:text-[#B9B9B9] group-hover:text-gray-900 dark:group-hover:text-white font-inter">View Preview</span>
                    </button>
                    <button
                        onClick={onExit}
                        className="h-[38px] px-[20px] rounded-[12px] border border-gray-200 dark:border-[#747474]/15 bg-transparent hover:bg-gray-100 dark:hover:bg-white/5 transition-all text-[14px] font-semibold text-[#E65D53] font-inter"
                    >
                        Exit
                    </button>
                    <button
                        onClick={handleFinalize}
                        disabled={isSubmitting}
                        className="h-[38px] px-[19px] rounded-[12px] text-[14px] font-semibold text-white shadow-lg shadow-blue-500/20 transition-all font-inter disabled:opacity-50"
                        style={{ backgroundImage: "linear-gradient(262.469deg, rgb(104, 76, 247) 13.736%, rgb(52, 141, 225) 41.983%, rgb(52, 141, 225) 94.443%)" }}
                    >
                        {isSubmitting ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-8 relative bg-white dark:bg-[#0A0E1B] backdrop-blur-[6px] flex flex-col items-center border border-gray-200 dark:border-[#14233D]">
                {/* Background Pattern */}
                <div className="absolute inset-0 z-0 opacity-[0.08]"
                    style={{
                        backgroundImage: `radial-gradient(circle, ${resolvedTheme === 'dark' ? '#ffffff' : '#000000'} 1px, transparent 1px)`,
                        backgroundSize: '18px 18px'
                    }}
                />
                <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#348DE1]/5 via-transparent to-[#684CF7]/5 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#348DE1]/5 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-[1000px] w-full my-auto flex flex-col items-center gap-[40px] py-16 relative z-10">
                    {/* Title Card */}
                    <div className="w-full max-w-[850px] bg-gray-50 dark:bg-[#171B28]/80 border border-gray-200 dark:border-[#14233D] rounded-[16px] px-[24px] py-[20px] backdrop-blur-[6px]">
                        <span className="text-[22px] font-bold text-gray-900 dark:text-[#DEDEDE] tracking-tight font-inter">Cardiovascular Disease Study</span>
                    </div>

                    {/* Fields Grid */}
                    <div className="w-full max-w-[850px] flex flex-wrap gap-x-[50px] gap-y-[32px]">
                        {fields.map((field) => (
                            <div
                                key={field.id}
                                className={cn(
                                    "flex flex-col gap-3",
                                    field.half ? "w-[400px]" : "w-full"
                                )}
                            >
                                <div className="flex items-center justify-between px-2 h-[18px]">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[15px] font-bold text-gray-500 dark:text-[#909090] font-inter">{field.label}</span>
                                        {field.required && <span className="text-[#E65D53] text-[16px]">*</span>}
                                    </div>
                                </div>
                                <div className={cn(
                                    "h-[56px] bg-gray-50 dark:bg-[#192A46] border rounded-[14px] flex items-center justify-between pl-6 pr-5 transition-all shadow-inner group relative",
                                    errors[field.id] ? "border-red-500/50" : "border-gray-200 dark:border-[#14233D] focus-within:border-[#348DE1]/50"
                                )}>
                                    <input
                                        type="text"
                                        value={formData[field.id] || ''}
                                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                                        onFocus={() => field.hasDropdown && setActiveDropdown(field.id)}
                                        placeholder={field.placeholder}
                                        className="w-full h-full bg-transparent outline-none text-[16px] font-medium text-gray-900 dark:text-[#DEDEDE] placeholder:text-gray-400 dark:placeholder:text-[#DEDEDE]/40 font-inter"
                                    />
                                    {field.hasDropdown && (
                                        <button
                                            onClick={() => setActiveDropdown(activeDropdown === field.id ? null : field.id)}
                                            className="focus:outline-none"
                                        >
                                            <ChevronDown className={cn("w-6 h-6 text-gray-400 dark:text-[#747474] transition-transform duration-300", activeDropdown === field.id && "rotate-180")} />
                                        </button>
                                    )}

                                    {/* Dropdown Menu */}
                                    {field.hasDropdown && activeDropdown === field.id && (
                                        <>
                                            <div className="fixed inset-0 z-[60]" onClick={() => setActiveDropdown(null)} />
                                            <div className="absolute top-[62px] left-0 right-0 bg-white dark:bg-[#192A46] border border-gray-200 dark:border-[#14233D] rounded-[14px] shadow-2xl py-2 z-[70] animate-in fade-in slide-in-from-top-2 duration-200">
                                                {field.options?.map((option) => (
                                                    <div
                                                        key={option}
                                                        onClick={() => handleOptionSelect(field.id, option)}
                                                        className="px-6 py-3 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer text-[15px] font-medium text-gray-700 dark:text-[#DEDEDE] transition-colors"
                                                    >
                                                        {option}
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                                {errors[field.id] && (
                                    <span className="text-red-500 text-[12px] font-medium px-2">{errors[field.id]}</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
