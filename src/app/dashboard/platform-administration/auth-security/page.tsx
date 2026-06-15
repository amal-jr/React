'use client';

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { updateSettings, UpdateSettingsPayload, fetchSettings } from '@/features/dashboard/api';

const Toggle = ({ active, onToggle }: { active: boolean; onToggle: () => void }) => (
    <div
        onClick={onToggle}
        className="w-[42px] h-[26px] relative cursor-pointer flex items-center"
    >
        <div className="w-[42px] h-5 bg-border-primary rounded-[24px]" />
        <div
            className={`w-[26px] h-[26px] absolute rounded-full transition-all duration-200 border-none ${active ? 'translate-x-[16px] bg-success' : 'translate-x-0 bg-text-muted'}`}
        />
    </div>
);

const NumericInput = ({ value, onIncrement, onDecrement, onChange, disabled }: { value: number; onIncrement: () => void; onDecrement: () => void; onChange: (v: string) => void; disabled?: boolean }) => (
    <div className={`flex items-center gap-2 ${disabled ? 'opacity-50' : ''}`}>
        <button
            type="button"
            onClick={onDecrement}
            disabled={disabled}
            className="w-10 h-10 rounded-full bg-bg-muted border border-border-primary flex items-center justify-center text-text-secondary font-bold hover:bg-bg-card transition-colors"
            style={{ fontSize: '20px', lineHeight: '1' }}
        >
            -
        </button>
        <div className="w-12 h-12 bg-bg-card rounded-xl border-[0.5px] border-border-primary flex items-center justify-center shadow-sm">
            <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                className={`w-full h-full bg-transparent text-center text-base font-medium outline-none border-none focus:ring-0 ${disabled ? 'text-text-muted' : 'text-text-primary'}`}
            />
        </div>
        <button
            type="button"
            onClick={onIncrement}
            disabled={disabled}
            className="w-10 h-10 rounded-full bg-bg-muted border border-border-primary flex items-center justify-center text-text-secondary font-bold hover:bg-bg-card transition-colors"
            style={{ fontSize: '20px', lineHeight: '1' }}
        >
            +
        </button>
    </div>
);

const SaveButton = ({ onClick, isSaving }: { onClick: () => void; isSaving: boolean }) => (
    <div className="flex justify-end pt-2">
        <button
            onClick={onClick}
            disabled={isSaving}
            className="h-[42px] px-6 bg-[#348DE1] hover:bg-[#2563EB] disabled:opacity-60 text-white rounded-[14px] font-bold text-[14px] transition-all flex items-center gap-2 shadow-lg shadow-[#348DE1]/20 active:scale-[0.98]"
        >
            {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
            Save Changes
        </button>
    </div>
);

const PolicyCard = ({ title, subtitle, onSave, isSaving, children }: { title: string; subtitle?: string; onSave: () => void; isSaving: boolean; children: React.ReactNode }) => (
    <div className="w-full p-7 rounded-[24px] flex flex-col gap-7 overflow-hidden bg-white/40 dark:bg-bg-card border border-white dark:border-border-primary shadow-2xl backdrop-blur-[8px]">
        <div className="flex flex-col gap-1">
            <h2 className="text-text-header dark:text-text-primary text-xl font-bold leading-[26px]">{title}</h2>
            {subtitle && <p className="text-gray-2 dark:text-text-muted text-[11px] font-bold tracking-widest uppercase">{subtitle}</p>}
        </div>
        <div className="flex flex-col gap-5">
            {children}
        </div>
        <SaveButton onClick={onSave} isSaving={isSaving} />
    </div>
);

export default function AuthSecurityPage() {
    const [toggles, setToggles] = useState({
        twoFactor: true,
        uppercase: true,
        lowercase: true,
        specialChars: false,
        numbers: false,
        tempLockout: true,
        permLockout: false,
        lockoutTime: true,
        PasswordReuse: true,
        PasswordExpiry: true
    });

    const [values, setValues] = useState({
        tempLockout: 8,
        permLockout: 0,
        lockoutTime: 15,
        passwordReuseDays: 90,
        passwordExpiryDays: 0,
        requiredLength: 8,
        requiredUniqueChars: 3
    });

    const [originalSettings, setOriginalSettings] = useState<UpdateSettingsPayload | null>(null);
    const [savingSection, setSavingSection] = useState<string | null>(null);

    const loadSettings = async () => {
        try {
            const data = await fetchSettings();
            if (data) {
                setOriginalSettings(data);
                setToggles({
                    twoFactor: data.twoFAEnabledForAllUsers,
                    uppercase: data.requireUppercase,
                    lowercase: data.requireLowercase,
                    specialChars: data.requireNonAlphanumeric,
                    numbers: data.requireDigit,
                    tempLockout: data.temporaryLockout,
                    permLockout: data.permanentLockout,
                    lockoutTime: data.lockoutEnabled,
                    PasswordReuse: data.passwordReuse ?? false,
                    PasswordExpiry: data.passwordExpiry ?? false
                });
                setValues({
                    tempLockout: data.maxFailedAccessAttempts ?? 8,
                    permLockout: data.maxFailedAccessAttemptsForPermanentLockout ?? 0,
                    lockoutTime: data.defaultLockoutTimeSpanInMinutes ?? 15,
                    passwordReuseDays: data.passwordReuseDays ?? 90,
                    passwordExpiryDays: data.passwordExpiryDays ?? 0,
                    requiredLength: data.requiredLength ?? 8,
                    requiredUniqueChars: data.requiredUniqueChars ?? 3
                });
            }
        } catch (error) {
            console.error('[AuthSecurity] Failed to load settings:', error);
        }
    };

    useEffect(() => {
        loadSettings();
    }, []);

    const handleToggle = (key: keyof typeof toggles) => {
        setToggles(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleIncrement = (key: keyof typeof values) => {
        setValues(prev => ({ ...prev, [key]: prev[key] + 1 }));
    };

    const handleDecrement = (key: keyof typeof values) => {
        setValues(prev => ({ ...prev, [key]: Math.max(0, prev[key] - 1) }));
    };

    const handleInputChange = (key: keyof typeof values, value: string) => {
        const sanitized = value.replace(/[^0-9]/g, '');
        const numValue = sanitized === '' ? 0 : parseInt(sanitized, 10);
        setValues(prev => ({ ...prev, [key]: numValue }));
    };

    const handleSave = async (section: string) => {
        setSavingSection(section);
        try {
            const base: UpdateSettingsPayload = originalSettings || {
                id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                twoFAEnabledForAllUsers: toggles.twoFactor,
                lockoutEnabled: toggles.tempLockout || toggles.permLockout,
                slidingExpiration: true,
                defaultLockoutTimeSpanInMinutes: values.lockoutTime,
                maxFailedAccessAttempts: values.tempLockout,
                requireDigit: toggles.numbers,
                requireLowercase: toggles.lowercase,
                requireUppercase: toggles.uppercase,
                requireNonAlphanumeric: toggles.specialChars,
                requiredLength: values.requiredLength,
                requiredUniqueChars: values.requiredUniqueChars,
                temporaryLockout: toggles.tempLockout,
                permanentLockout: toggles.permLockout,
                maxFailedAccessAttemptsForPermanentLockout: values.permLockout,
                passwordExpiryDays: values.passwordExpiryDays,
                passwordReuseDays: values.passwordReuseDays,
                passwordExpiry: toggles.PasswordExpiry,
                passwordReuse: toggles.PasswordReuse
            };

            const payload: UpdateSettingsPayload = {
                ...base,
                twoFAEnabledForAllUsers: toggles.twoFactor,
                lockoutEnabled: toggles.tempLockout || toggles.permLockout,
                maxFailedAccessAttempts: values.tempLockout,
                requireDigit: toggles.numbers,
                requireLowercase: toggles.lowercase,
                requireUppercase: toggles.uppercase,
                requireNonAlphanumeric: toggles.specialChars,
                maxFailedAccessAttemptsForPermanentLockout: values.permLockout,
                defaultLockoutTimeSpanInMinutes: values.lockoutTime,
                passwordExpiryDays: values.passwordExpiryDays,
                passwordReuseDays: values.passwordReuseDays,
                passwordExpiry: toggles.PasswordExpiry,
                passwordReuse: toggles.PasswordReuse,
                temporaryLockout: toggles.tempLockout,
                permanentLockout: toggles.permLockout,
                requiredLength: values.requiredLength,
                requiredUniqueChars: values.requiredUniqueChars
            };

            await updateSettings(payload);
            await loadSettings();
        } catch (error) {
            console.error(`[AuthSecurity] Failed to save ${section}:`, error);
        } finally {
            setSavingSection(null);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <PolicyCard
                title="Two-Factor Authentication"
                onSave={() => handleSave('twoFactor')}
                isSaving={savingSection === 'twoFactor'}
            >
                <div className="flex max-md:flex-col gap-5">
                    <div className="flex-1 p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                        <span className="text-text-primary text-base font-bold">Two-Factor Authentication</span>
                        <div className="flex items-center gap-3">
                            <Toggle active={toggles.twoFactor} onToggle={() => handleToggle('twoFactor')} />
                        </div>
                    </div>
                    <div className="flex-1 max-md:hidden" />
                </div>
            </PolicyCard>

            <PolicyCard
                title="Auth Security"
                subtitle="GLOBAL CREDENTIAL & MFA POLICY"
                onSave={() => handleSave('authSecurity')}
                isSaving={savingSection === 'authSecurity'}
            >
                <div className="grid grid-cols-2 max-md:grid-cols-1 gap-5">
                    <div className="p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                        <span className="text-text-primary text-base font-bold">Uppercase</span>
                        <Toggle active={toggles.uppercase} onToggle={() => handleToggle('uppercase')} />
                    </div>
                    <div className="p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                        <span className="text-text-primary text-base font-bold">Lowercase</span>
                        <Toggle active={toggles.lowercase} onToggle={() => handleToggle('lowercase')} />
                    </div>
                    <div className="p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                        <span className={`text-base font-bold ${toggles.specialChars ? 'text-text-primary' : 'text-text-muted'}`}>Special Characters</span>
                        <Toggle active={toggles.specialChars} onToggle={() => handleToggle('specialChars')} />
                    </div>
                    <div className="p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                        <span className={`text-base font-bold ${toggles.numbers ? 'text-text-primary' : 'text-text-muted'}`}>Numbers</span>
                        <Toggle active={toggles.numbers} onToggle={() => handleToggle('numbers')} />
                    </div>
                </div>
            </PolicyCard>

            <PolicyCard
                title="Brute-Force Protection"
                onSave={() => handleSave('bruteForce')}
                isSaving={savingSection === 'bruteForce'}
            >
                <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-x-5 gap-y-5">
                    <div className="flex sm:items-center max-sm:flex-col gap-4">
                        <div className="flex-1 p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                            <span className="text-text-primary text-base font-bold">Login Temp Lockout</span>
                            <Toggle active={toggles.tempLockout} onToggle={() => handleToggle('tempLockout')} />
                        </div>
                        <NumericInput
                            value={values.tempLockout}
                            onIncrement={() => handleIncrement('tempLockout')}
                            onDecrement={() => handleDecrement('tempLockout')}
                            onChange={(v) => handleInputChange('tempLockout', v)}
                            disabled={!toggles.tempLockout}
                        />
                    </div>
                    <div className="flex sm:items-center max-sm:flex-col gap-4">
                        <div className="flex-1 p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                            <span className="text-text-primary text-base font-bold">Lockout Duration (Mins)</span>
                        </div>
                        <NumericInput
                            value={values.lockoutTime}
                            onIncrement={() => handleIncrement('lockoutTime')}
                            onDecrement={() => handleDecrement('lockoutTime')}
                            onChange={(v) => handleInputChange('lockoutTime', v)}
                            disabled={false}
                        />
                    </div>
                    <div className="flex sm:items-center max-sm:flex-col gap-4">
                        <div className="flex-1 p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                            <span className={`text-base font-bold ${toggles.permLockout ? 'text-text-primary' : 'text-text-muted'}`}>Login Permanent Lockout</span>
                            <Toggle active={toggles.permLockout} onToggle={() => handleToggle('permLockout')} />
                        </div>
                        <NumericInput
                            value={values.permLockout}
                            onIncrement={() => handleIncrement('permLockout')}
                            onDecrement={() => handleDecrement('permLockout')}
                            onChange={(v) => handleInputChange('permLockout', v)}
                            disabled={!toggles.permLockout}
                        />
                    </div>
                    <div className="flex sm:items-center max-sm:flex-col gap-4">
                        <div className="flex-1 p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                            <span className="text-text-primary text-base font-bold">Password Length</span>
                        </div>
                        <NumericInput
                            value={values.requiredLength}
                            onIncrement={() => handleIncrement('requiredLength')}
                            onDecrement={() => handleDecrement('requiredLength')}
                            onChange={(v) => handleInputChange('requiredLength', v)}
                            disabled={false}
                        />
                    </div>
                </div>
            </PolicyCard>

            <PolicyCard
                title="Identity Governance"
                onSave={() => handleSave('identityGovernance')}
                isSaving={savingSection === 'identityGovernance'}
            >
                <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-x-5 gap-y-5">
                    <div className="flex sm:items-center max-sm:flex-col gap-4">
                        <div className="flex-1 p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                            <span className="text-text-primary text-base font-bold">Password Expiry (Days)</span>
                            <Toggle active={toggles.PasswordExpiry} onToggle={() => handleToggle('PasswordExpiry')} />
                        </div>
                        <NumericInput
                            value={values.passwordExpiryDays}
                            onIncrement={() => handleIncrement('passwordExpiryDays')}
                            onDecrement={() => handleDecrement('passwordExpiryDays')}
                            onChange={(v) => handleInputChange('passwordExpiryDays', v)}
                            disabled={!toggles.PasswordExpiry}
                        />
                    </div>
                    <div className="flex sm:items-center max-sm:flex-col gap-4">
                        <div className="flex-1 p-4 bg-bg-card rounded-2xl border border-border-primary flex items-center justify-between">
                            <span className="text-text-primary text-base font-bold">Password Reuse Days</span>
                            <Toggle active={toggles.PasswordReuse} onToggle={() => handleToggle('PasswordReuse')} />
                        </div>
                        <NumericInput
                            value={values.passwordReuseDays}
                            onIncrement={() => handleIncrement('passwordReuseDays')}
                            onDecrement={() => handleDecrement('passwordReuseDays')}
                            onChange={(v) => handleInputChange('passwordReuseDays', v)}
                            disabled={!toggles.PasswordReuse}
                        />
                    </div>
                </div>
            </PolicyCard>
        </div>
    );
}
