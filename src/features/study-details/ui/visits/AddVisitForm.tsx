'use client';

import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, Check, Loader2 } from 'lucide-react';
import { cn } from '@/core/utils';
import { VisitDetail } from '@/features/dashboard';

interface AddVisitFormProps {
    onBack: () => void;
    onSubmit: (data: Partial<VisitDetail>) => void;
    initialData?: VisitDetail | null;
    isSubmitting?: boolean;
}

export default function AddVisitForm({ onBack, onSubmit, initialData, isSubmitting }: AddVisitFormProps) {
    const [formData, setFormData] = useState<Partial<VisitDetail>>(initialData || {
        visitName: '',
        visitCode: '',
        externalId: '',
        isBaseline: false,
        allowRepeat: false,
        minVisits: 1,
        maxVisits: 1,
        labelFormat: 0,
        allowLabelChange: false,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateVisit = (): boolean => {
        const e: Record<string, string> = {};
        if (!formData.visitName?.trim()) e.visitName = 'Visit Name is required';
        if (!formData.visitCode?.trim()) e.visitCode = 'Visit Code is required';
        if (!formData.externalId?.trim()) e.externalId = 'External ID is required';
        const min = Number(formData.minVisits);
        const max = Number(formData.maxVisits);
        if (!min || min < 1) e.minVisits = 'Min must be at least 1';
        if (!max || max < 1) e.maxVisits = 'Max must be at least 1';
        else if (max < min) e.maxVisits = 'Max must be ≥ Min';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: val }));
        if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
    };

    return (
        <div className="flex flex-col flex-1 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={onBack}
                    className="w-10 h-10 rounded-full bg-white dark:bg-[#1C2130] border border-gray-200 dark:border-[#364153] flex items-center justify-center hover:scale-110 transition-all shadow-sm"
                >
                    <ArrowLeft className="w-5 h-5 text-text-primary dark:text-white" />
                </button>
                <div className="flex flex-col">
                    <h1 className="text-[28px] font-bold text-text-header dark:text-white leading-tight">
                        {initialData ? 'Edit Visit' : 'Add New Visit'}
                    </h1>
                    <p className="text-[14px] font-medium text-text-muted dark:text-[#B9B9B9]">
                        {initialData ? 'Update the visit details below' : 'Enter the new visit details below'}
                    </p>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1C2130] rounded-[32px] p-8 border border-gray-100 dark:border-[#364153] shadow-2xl flex flex-col gap-8">
                <div className="grid grid-cols-1 gap-6">
                    {/* Visit Name */}
                    <div className="flex flex-col gap-2">
                        <label className="text-[14px] font-bold text-text-primary dark:text-[#DEDEDE] ml-1">
                            Visit Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            name="visitName"
                            value={formData.visitName || ''}
                            onChange={handleChange}
                            type="text"
                            placeholder="Follow-up 4 (6 Month)"
                            className={cn("w-full h-[56px] px-6 bg-bg-muted dark:bg-[#2A3142] rounded-[18px] text-[16px] text-text-header dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all border", errors.visitName ? "border-red-400 focus:ring-red-400/30" : "border-transparent dark:border-white/5 focus:ring-[#348DE1]/50")}
                        />
                        {errors.visitName && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.visitName}</p>}
                    </div>

                    {/* Code and External ID */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-[14px] font-bold text-text-primary dark:text-[#DEDEDE] ml-1">
                                Visit Code<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="visitCode"
                                value={formData.visitCode || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="356487897"
                                className={cn("w-full h-[56px] px-6 bg-bg-muted dark:bg-[#2A3142] rounded-[18px] text-[16px] text-text-header dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all border", errors.visitCode ? "border-red-400 focus:ring-red-400/30" : "border-transparent dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.visitCode && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.visitCode}</p>}
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-[14px] font-bold text-text-primary dark:text-[#DEDEDE] ml-1">
                                External ID<span className="text-red-500">*</span>
                            </label>
                            <input
                                name="externalId"
                                value={formData.externalId || ''}
                                onChange={handleChange}
                                type="text"
                                placeholder="Preoperative_Unscheduled_Visit"
                                className={cn("w-full h-[56px] px-6 bg-bg-muted dark:bg-[#2A3142] rounded-[18px] text-[16px] text-text-header dark:text-[#DEDEDE] outline-none focus:ring-2 transition-all border", errors.externalId ? "border-red-400 focus:ring-red-400/30" : "border-transparent dark:border-white/5 focus:ring-[#348DE1]/50")}
                            />
                            {errors.externalId && <p className="text-[12px] text-red-500 font-medium mt-1 ml-1">{errors.externalId}</p>}
                        </div>
                    </div>

                    {/* Checkboxes and No. of Visits */}
                    <div className="flex items-end justify-between gap-6">
                        <div className="flex items-center gap-8 h-[56px]">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        name="isBaseline"
                                        checked={formData.isBaseline || false}
                                        onChange={handleChange}
                                        className="sr-only"
                                    />
                                    <div className={cn(
                                        "w-[24px] h-[24px] rounded-[6px] border-2 transition-all flex items-center justify-center",
                                        formData.isBaseline ? "bg-[#348DE1] border-[#348DE1]" : "border-gray-300 dark:border-white/20 bg-transparent group-hover:border-gray-400 dark:group-hover:border-white/40"
                                    )}>
                                        {formData.isBaseline && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                                    </div>
                                </div>
                                <span className="text-[14px] font-medium text-text-primary dark:text-[#DEDEDE]">Baseline</span>
                            </label>

                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        name="allowRepeat"
                                        checked={formData.allowRepeat || false}
                                        onChange={handleChange}
                                        className="sr-only"
                                    />
                                    <div className={cn(
                                        "w-[24px] h-[24px] rounded-[6px] border-2 transition-all flex items-center justify-center",
                                        formData.allowRepeat ? "bg-[#348DE1] border-[#348DE1]" : "border-gray-300 dark:border-white/20 bg-transparent group-hover:border-gray-400 dark:group-hover:border-white/40"
                                    )}>
                                        {formData.allowRepeat && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                                    </div>
                                </div>
                                <span className="text-[14px] font-medium text-text-primary dark:text-[#DEDEDE]">Allow repeat</span>
                            </label>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-[14px] font-bold text-text-muted dark:text-[#DEDEDE] mb-1">No. of Visits:</span>
                            <div className="flex flex-col gap-1">
                                <span className="text-[12px] font-bold text-text-muted dark:text-[#DEDEDE] ml-1">Min<span className="text-red-500">*</span></span>
                                <input
                                    name="minVisits"
                                    value={formData.minVisits || 1}
                                    onChange={handleChange}
                                    type="number"
                                    min={1}
                                    className={cn("w-[120px] h-[48px] px-4 bg-bg-muted dark:bg-[#2A3142] rounded-[12px] text-[16px] text-text-header dark:text-[#DEDEDE] outline-none border", errors.minVisits ? "border-red-400" : "border-transparent dark:border-white/5")}
                                />
                                {errors.minVisits && <p className="text-[11px] text-red-500 font-medium">{errors.minVisits}</p>}
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[12px] font-bold text-text-muted dark:text-[#DEDEDE] ml-1">Max<span className="text-red-500">*</span></span>
                                <input
                                    name="maxVisits"
                                    value={formData.maxVisits || 1}
                                    onChange={handleChange}
                                    type="number"
                                    min={1}
                                    className={cn("w-[120px] h-[48px] px-4 bg-bg-muted dark:bg-[#2A3142] rounded-[12px] text-[16px] text-text-header dark:text-[#DEDEDE] outline-none border", errors.maxVisits ? "border-red-400" : "border-transparent dark:border-white/5")}
                                />
                                {errors.maxVisits && <p className="text-[11px] text-red-500 font-medium">{errors.maxVisits}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Label Format and Label Change Checkbox */}
                    <div className="flex items-end justify-between gap-6">
                        <div className="flex-1 flex flex-col gap-2">
                            <label className="text-[14px] font-bold text-text-primary dark:text-[#DEDEDE] ml-1">
                                Label Format<span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    name="labelFormat"
                                    value={formData.labelFormat || 'Auto-Sequence'}
                                    onChange={handleChange}
                                    className="w-full h-[56px] px-6 bg-bg-muted dark:bg-[#2A3142] rounded-[18px] text-[16px] text-text-header dark:text-[#DEDEDE] outline-none appearance-none cursor-pointer"
                                >
                                    <option value="Auto-Sequence">Auto-Sequence</option>
                                    <option value="Manual">Manual</option>
                                </select>
                                <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted dark:text-gray-500 pointer-events-none" />
                            </div>
                        </div>

                        <label className="flex items-center gap-3 cursor-pointer group h-[56px] flex-1">
                            <div className="relative">
                                <input
                                    type="checkbox"
                                    name="allowLabelChange"
                                    checked={formData.allowLabelChange || false}
                                    onChange={handleChange}
                                    className="sr-only"
                                />
                                <div className={cn(
                                    "w-[24px] h-[24px] rounded-[6px] border-2 transition-all flex items-center justify-center",
                                    formData.allowLabelChange ? "bg-[#348DE1] border-[#348DE1]" : "border-gray-300 dark:border-white/20 bg-transparent group-hover:border-gray-400 dark:group-hover:border-white/40"
                                )}>
                                    {formData.allowLabelChange && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                                </div>
                            </div>
                            <span className="text-[14px] font-medium text-text-primary dark:text-[#DEDEDE]">Allow data entry user to change label</span>
                        </label>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        disabled={isSubmitting}
                        onClick={() => { if (validateVisit()) onSubmit(formData); }}
                        className="h-[52px] px-10 bg-[#348DE1] hover:bg-[#2563EB] text-white rounded-[16px] font-bold text-[15px] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
                    >
                        {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                        {initialData ? 'Update Visit' : 'Add This Visit'}
                    </button>
                </div>
            </div>
        </div>
    );
}
