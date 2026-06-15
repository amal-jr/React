'use client';

import React, { useState } from 'react';
import { CloseIcon, StudyFolderIcon } from './icons/Icons';
import { useSaveStudy } from '@/features/dashboard';
import { useAuth } from "react-oidc-context";

interface CreateStudyModalProps {
    isOpen: boolean;
    onClose: () => void;
    /** Called with the new study's ID on successful creation */
    onSuccess: (studyId: string) => void;
}

export default function CreateStudyModal({ isOpen, onClose, onSuccess }: CreateStudyModalProps) {
    const [studyName, setStudyName] = useState('');
    const [description, setDescription] = useState('');
    const [anticipatedEnrolments, setAnticipatedEnrolments] = useState('');
    const [validationError, setValidationError] = useState<string | null>(null);

    const auth = useAuth();
    const { mutate, isPending, error, reset } = useSaveStudy();

    // Reset all local state when the modal closes
    const handleClose = () => {
        setStudyName('');
        setDescription('');
        setAnticipatedEnrolments('');
        setValidationError(null);
        reset(); // clear any React Query error state
        onClose();
    };

    const handleSubmit = () => {
        if (!studyName.trim()) {
            setValidationError('Study name is required.');
            return;
        }
        setValidationError(null);

        const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';

        mutate(
            {
                id: crypto.randomUUID(),
                name: studyName.trim(),
                description: description.trim(),
                anticipatedEnrollmentCount: parseInt(anticipatedEnrolments) || 0,
                actorId: userId
            },
            {
                onSuccess: (data) => {
                    if (data.data?.id) {
                        onSuccess(data.data.id);
                    }
                    handleClose();
                },
            }
        );
    };

    if (!isOpen) return null;

    const errorMessage = validationError ?? (error instanceof Error ? error.message : null);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={!isPending ? handleClose : undefined}
            />

            {/* Modal Container */}
            <div className="relative w-[500px] bg-bg-card rounded-[24px] shadow-card p-6 flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <h2 className="text-text-primary text-xl font-bold leading-[30px]">
                        Create New Study
                    </h2>
                    <button
                        onClick={handleClose}
                        disabled={isPending}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-bg-muted transition-colors disabled:opacity-50"
                    >
                        <CloseIcon className="w-5 h-5 text-text-muted" />
                    </button>
                </div>

                {/* Provision Study Card */}
                <div className="w-full p-4 rounded-2xl flex items-center gap-4 bg-gradient-to-b from-brand-light/10 to-brand-light/5 border border-brand-primary/20">
                    <div className="w-10 h-10 rounded-[10px] bg-bg-card flex items-center justify-center border border-brand-light/30">
                        <StudyFolderIcon className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-text-primary text-[14px] font-bold leading-5">Provision Study</p>
                        <p className="text-text-muted text-[12px] font-medium leading-[18px]">Clinical Protocol Setup</p>
                    </div>
                </div>

                {/* Settings Form */}
                <div className="flex flex-col gap-5">
                    {/* Study Name */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-text-secondary text-[13px] font-medium leading-5">
                            Study Name <span className="text-[#E65D53]">*</span>
                        </label>
                        <input
                            type="text"
                            value={studyName}
                            onChange={(e) => {
                                setStudyName(e.target.value);
                                if (validationError) setValidationError(null);
                            }}
                            placeholder="e.g. Neurolink Phase 2 Safety"
                            disabled={isPending}
                            className={`h-[44px] px-3.5 rounded-xl border shadow-pill text-text-primary text-[14px] outline-none focus:ring-1 bg-bg-muted/50 transition-all disabled:opacity-60 ${validationError
                                ? 'border-[#E65D53] focus:border-[#E65D53] focus:ring-[#E65D53]'
                                : 'border-border-primary focus:border-brand-primary focus:ring-brand-primary'
                                }`}
                        />
                    </div>

                    {/* Description */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-text-secondary text-[13px] font-medium leading-5">
                            Description
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Summarize the study objectives or protocol scope..."
                            disabled={isPending}
                            className="h-[100px] px-3.5 py-3 rounded-xl border border-border-primary shadow-pill text-text-primary text-[14px] outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary resize-none bg-bg-muted/50 disabled:opacity-60 transition-all"
                        />
                    </div>

                    {/* Anticipated Enrolments */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-text-secondary text-[13px] font-medium leading-5">
                            Anticipated Enrolments
                        </label>
                        <input
                            type="number"
                            min={0}
                            value={anticipatedEnrolments}
                            onChange={(e) => setAnticipatedEnrolments(e.target.value)}
                            placeholder="Expected subject count"
                            disabled={isPending}
                            className="h-[44px] px-3.5 rounded-xl border border-border-primary shadow-pill text-text-primary text-[14px] outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary bg-bg-muted/50 disabled:opacity-60 transition-all"
                        />
                    </div>

                    {/* Error Message */}
                    {errorMessage && (
                        <p className="text-[#E65D53] text-[13px] font-medium animate-in fade-in duration-200">
                            {errorMessage}
                        </p>
                    )}
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center gap-3 pt-2">
                    <button
                        onClick={handleClose}
                        disabled={isPending}
                        className="flex-1 h-[44px] rounded-2xl border border-border-primary bg-bg-card text-text-primary text-[14px] font-semibold flex items-center justify-center shadow-pill hover:bg-bg-muted transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isPending}
                        className="flex-1 h-[44px] rounded-2xl text-white text-[14px] font-semibold flex items-center justify-center shadow-pill hover:opacity-90 transition-opacity bg-gradient-to-br from-brand-light to-brand-primary disabled:opacity-70"
                    >
                        {isPending ? (
                            <span className="flex items-center gap-2">
                                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                </svg>
                                Creating...
                            </span>
                        ) : (
                            'Create Study'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
