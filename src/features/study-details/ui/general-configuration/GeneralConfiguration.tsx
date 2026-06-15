'use client';

import React, { useState, useRef, useEffect, useContext, createContext } from 'react';
import {
    Settings,
    ChevronDown,
    Image,
    FileText,
    Database,
    Users,
    MessageSquare,
    HelpCircle,
    Pencil,
    Check,
    Loader2,
} from 'lucide-react';
import { cn } from '@/core/utils';
import { ENDPOINTS } from '@/core/endpoints';
import { useAuth } from 'react-oidc-context';
import FieldStatusesModal from '../modals/FieldStatusesModal';
import ReasonForChangeModal from '../modals/ReasonForChangeModal';
import SubjectStatusesModal from '../modals/SubjectStatusesModal';
import ClosingManualQueryModal from '../modals/ClosingManualQueryModal';

interface GeneralConfigurationProps {
    isEditing: boolean;
    onEditToggle: () => void;
    onSave: (data: any) => void;
    studyId?: string;
}

const TABS = [
    { id: 'basic', label: 'Basic Details', icon: FileText },
    { id: 'general', label: 'General Settings', icon: Settings },
    { id: 'data', label: 'Data Settings', icon: Database },
    { id: 'subject', label: 'Subject Settings', icon: Users },
    { id: 'queries', label: 'Queries Settings', icon: MessageSquare },
    { id: 'support', label: 'Support', icon: HelpCircle },
];

const INITIAL_DATA = {
    studyName: '',
    studyIdentifier: '',
    briefSummary: '',
    anticipatedEnrollment: '',
    ageCalculationDate: '',
    timeZone: '',
    studyType: '',
    fieldStatus: '',
    exportDateFormat: '',
    dataEntryDateFormat: '',
    reasonForChange: '',
    idCreationMethod: 'Auto' as 'Auto' | 'Manual',
    subjectIdType: '',
    subjectIdFormat: '',
    subjectIdentifier: '',
    subjectStatuses: '',
    subjectEnrolled: '',
    closingManualQuery: '',
    queryDesignation: '',
    manualQueryAssignmentResponse: '',
    manualQueryAssignmentValueChange: '',
    configureMissingDataQueryBehavior: '',
    displayNameOfQueryCreator: '',
    replaceNameForCustomQuery: '',
    replaceNameForManualQuery: '',
    supportMissingDataQueryBehavior: '',
    queryIncludeOther: false as boolean,
    queryAllowMultipleReasonForChange: false as boolean,
    makeCommentsRequired: false as boolean,
};

/* ─── Enum option maps ───────────────────────────────────────── */
const STUDY_TYPE_OPTIONS = ['EDC', 'IWRS', 'EPRO', 'Hybrid']; // 1–4

const DATE_FORMAT_OPTIONS = ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY/MM/DD', 'DD/MMM/YYYY']; // 1–4

const SUBJECT_ID_TYPE_OPTIONS = ['Subject IDs Only', 'Subject & Site IDs', 'Global Subject ID']; // 0–2

const SUBJECT_ENROLLMENT_OPTIONS = ['Allow Subject Enrollment', 'Wait For Screen Approval', 'Randomization Required']; // 0–2

const QUERY_DESIGNATION_OPTIONS = ['Protocol Deviation', 'Data Clarification', 'System Flag', 'Medical Inquiry']; // 0–3

const QUERY_RESPONSE_WORKFLOW_OPTIONS = ['Assigned To Previous Responder', 'Assigned To Site Coordinator', 'Assigned To Principal Investigator']; // 0–2

const QUERY_VALUE_CHANGE_WORKFLOW_OPTIONS = ['Assigned To Query Creator', 'Assigned To Data Manager', 'Remain With Current Owner']; // 0–2

const MISSING_DATA_QUERY_OPTIONS = ['Fire Once', 'Fire On Every Save', 'Never Fire Automatically']; // 0–2

const QUERY_CREATOR_DISPLAY_OPTIONS = ['Only Display Manual Query Creator', 'Display All Query Creators', 'Mark All Query As System']; // 0–2

const SUPPORT_MISSING_DATA_OPTIONS = ['Fire Missing Data Query', 'Fire One Every Save', 'Never Fire Automatically']; // 1–3

/* ─── CustomSelect (outside component to prevent remount on parent re-render) ── */
function CustomSelect({
    name, value, options, onSelect, multiSelect = false, onDone,
}: {
    name: string; value: string; options: string[];
    onSelect: (name: string, val: string) => void;
    multiSelect?: boolean;
    onDone?: (currentValue: string) => void;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const safeValue = Array.isArray(value) ? value.join(', ') : String(value ?? '');
    const selected = multiSelect
        ? safeValue.split(',').map(s => s.trim()).filter(Boolean)
        : [safeValue];

    const toggleMulti = (o: string) => {
        const current = safeValue.split(',').map(s => s.trim()).filter(Boolean);
        const next = current.includes(o)
            ? current.filter(s => s !== o)
            : [...current, o];
        onSelect(name, next.join(', '));
    };

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const displayValue = multiSelect
        ? selected.length === 0
            ? <span className="text-gray-400 italic text-[13px]">Select options…</span>
            : (
                <div className="flex flex-wrap gap-1 py-0.5">
                    {selected.map(s => (
                        <span key={s} className="inline-flex items-center gap-1 h-[22px] px-2.5 rounded-full bg-[#348DE1]/10 border border-[#348DE1]/20 text-[12px] font-semibold text-[#348DE1]">
                            {s}
                        </span>
                    ))}
                </div>
            )
        : <span className="truncate">{safeValue}</span>;

    return (
        <div ref={ref} className="relative w-full">
            <button
                type="button"
                onClick={() => setOpen(p => !p)}
                className="w-full flex items-center justify-between text-left text-[14px] font-medium text-[#242A35] dark:text-white outline-none pr-1"
            >
                <div className="flex-1 min-w-0">{displayValue}</div>
                <ChevronDown className={cn('w-4 h-4 shrink-0 text-[#637381] dark:text-[#909090] transition-transform ml-2', open && 'rotate-180')} />
            </button>

            {open && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[200] bg-white dark:bg-[#1C2130] border border-[#DDE3EE] dark:border-[#364153] rounded-[14px] shadow-xl dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
                    {multiSelect && (
                        <div className="px-4 py-2.5 border-b border-[#EDF2F7] dark:border-[#2A3443] flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#637381] dark:text-[#909090]">
                                {selected.length} selected
                            </span>
                            {selected.length > 0 && (
                                <button type="button" onClick={() => onSelect(name, '')}
                                    className="text-[11px] font-semibold text-[#E65D53] hover:text-[#E65D53]/70 transition-colors">
                                    Clear all
                                </button>
                            )}
                        </div>
                    )}
                    <div className="max-h-[220px] overflow-y-auto py-1.5 flex flex-col">
                        {options.map((o: string) => {
                            const isActive = multiSelect ? selected.includes(o) : o === value;
                            return (
                                <button key={o} type="button"
                                    onClick={() => { if (multiSelect) { toggleMulti(o); } else { onSelect(name, o); setOpen(false); } }}
                                    className={cn('w-full flex items-center gap-3 px-4 py-2.5 text-left text-[13px] font-medium transition-colors',
                                        isActive ? 'bg-[#348DE1]/10 text-[#348DE1]' : 'text-[#242A35] dark:text-[#DEDEDE] hover:bg-[#F8FAFC] dark:hover:bg-[#242A35]')}
                                >
                                    {multiSelect ? (
                                        <div className={cn('w-4 h-4 rounded-[5px] border-2 flex items-center justify-center shrink-0 transition-all',
                                            isActive ? 'bg-[#348DE1] border-[#348DE1]' : 'border-[#C4CDD5] dark:border-[#4A5568]')}>
                                            {isActive && <Check className="w-2.5 h-2.5 text-white" />}
                                        </div>
                                    ) : (
                                        <div className={cn('w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all',
                                            isActive ? 'border-[#348DE1]' : 'border-[#C4CDD5] dark:border-[#4A5568]')}>
                                            {isActive && <div className="w-2 h-2 rounded-full bg-[#348DE1]" />}
                                        </div>
                                    )}
                                    <span className="flex-1">{o}</span>
                                </button>
                            );
                        })}
                    </div>
                    {multiSelect && (
                        <div className="px-4 py-2.5 border-t border-[#EDF2F7] dark:border-[#2A3443]">
                            <button type="button"
                                onClick={() => { onDone?.(safeValue); setOpen(false); }}
                                className="w-full h-[32px] rounded-[10px] bg-[#348DE1] text-white text-[12px] font-semibold hover:bg-[#2563EB] transition-colors">
                                Done
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

/* ─── Field context (shared state passed without prop-drilling) ── */
type FieldCtxType = {
    errors: Record<string, string>;
    editing: boolean;
    startEditing: () => void;
    setFormData: React.Dispatch<React.SetStateAction<any>>;
    setErrors: React.Dispatch<React.SetStateAction<Record<string, string>>>;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
};
const FieldCtx = createContext<FieldCtxType>({} as FieldCtxType);

/* ─── Field (outside component to stay stable across re-renders) ── */
function Field({
    label, name, value, placeholder, type = 'text',
    isSelect = false, multiSelect = false, options = [], required = false,
    readOnly = false, colSpan = 'col-span-1', hasSettings = false,
    onSettingsClick, icon: Icon, onDone,
}: any) {
    const { errors, editing, startEditing, setFormData, setErrors, handleChange } = useContext(FieldCtx);
    const err = errors[name];
    const strValue = Array.isArray(value) ? value.join(', ') : String(value ?? '');
    const selectedChips = multiSelect
        ? strValue.split(',').map((s: string) => s.trim()).filter(Boolean)
        : [];

    const baseBorder = readOnly
        ? 'bg-[#F1F5F9] dark:bg-[#1C2130]/30 border border-[#E2E8F0] dark:border-[#2A3443] cursor-not-allowed opacity-70'
        : editing
            ? cn('bg-white dark:bg-[#1C2130] border shadow-sm focus-within:ring-2 focus-within:ring-[#348DE1]/30', err ? 'border-[#E65D53]/60' : 'border-[#DDE3EE] dark:border-[#364153]')
            : 'bg-[#F8FAFC] dark:bg-[#1C2130]/50 border border-[#F1F5F9] dark:border-[#2A3443] hover:border-[#348DE1]/40 hover:bg-white dark:hover:bg-[#1C2130]';

    return (
        <div className={cn('flex flex-col gap-2', colSpan)}>
            <div className="flex items-center justify-between px-1">
                <label className={cn('text-[12px] font-semibold uppercase tracking-wider leading-none', err ? 'text-[#E65D53]' : 'text-[#637381] dark:text-[#909090]')}>
                    {label}{editing && required && <span className="text-[#E65D53] ml-0.5">*</span>}
                </label>
                {err && editing && <span className="text-[11px] font-bold text-[#E65D53] animate-in fade-in">{err}</span>}
            </div>

            <div className="flex gap-2 items-start">
                <div
                    className={cn('group flex-1 flex items-center px-5 rounded-[14px] min-h-[52px] py-3 transition-all relative', readOnly ? 'cursor-not-allowed' : 'cursor-pointer', baseBorder)}
                    onClick={!readOnly && !editing ? startEditing : undefined}
                >
                    {editing && !readOnly ? (
                        isSelect ? (
                            <CustomSelect
                                name={name}
                                value={value}
                                options={options}
                                multiSelect={multiSelect}
                                onSelect={(n: string, v: string) => { setFormData((p: any) => ({ ...p, [n]: v })); if (errors[n]) setErrors((p: any) => { const x = { ...p }; delete x[n]; return x; }); }}
                                onDone={onDone}
                            />
                        ) : (
                            <div className="flex-1 flex items-center">
                                <input
                                    name={name} value={value} onChange={handleChange} type={type}
                                    placeholder={placeholder}
                                    className="w-full bg-transparent border-none outline-none text-[14px] font-medium text-[#242A35] dark:text-white placeholder:text-gray-400"
                                />
                                {Icon && <Icon className="w-4 h-4 text-[#637381] dark:text-[#909090] shrink-0 ml-2" />}
                            </div>
                        )
                    ) : (
                        <div className="flex-1 flex items-start justify-between gap-2">
                            {multiSelect && selectedChips.length > 0 ? (
                                <div className="flex flex-wrap gap-1">
                                    {selectedChips.map((chip: string) => (
                                        <span key={chip} className="inline-flex items-center h-[22px] px-2.5 rounded-full bg-[#348DE1]/10 border border-[#348DE1]/20 text-[12px] font-semibold text-[#348DE1]">
                                            {chip}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-[14px] font-medium text-[#242A35] dark:text-white truncate pr-6">
                                    {strValue || <span className="text-gray-400 italic text-[13px]">Not set</span>}
                                </p>
                            )}
                            <div className="flex items-center gap-2 shrink-0 mt-0.5">
                                {isSelect && <ChevronDown className="w-4 h-4 text-gray-300 dark:text-[#555]" />}
                                {Icon && <Icon className="w-4 h-4 text-gray-300 dark:text-[#555]" />}
                                {!readOnly && <Pencil className="w-3 h-3 text-[#348DE1] opacity-0 group-hover:opacity-100 transition-opacity" />}
                            </div>
                        </div>
                    )}
                </div>

                {hasSettings && (
                    <button
                        onClick={onSettingsClick}
                        className="w-[44px] h-[44px] rounded-[12px] border border-[#DDE3EE] dark:border-[#364153] bg-white dark:bg-[#1C2130] flex items-center justify-center text-[#637381] dark:text-[#909090] hover:border-[#348DE1] hover:text-[#348DE1] transition-all shrink-0"
                    >
                        <Settings className="w-[15px] h-[15px]" />
                    </button>
                )}
            </div>
        </div>
    );
}

export default function GeneralConfiguration({ onSave, studyId }: GeneralConfigurationProps) {
    const auth = useAuth();
    const [activeTab, setActiveTab] = useState('basic');
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState(INITIAL_DATA);
    const [savedData, setSavedData] = useState(INITIAL_DATA);
    const [activeModal, setActiveModal] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    // API-fetched dropdown options
    const [timeZoneOptions, setTimeZoneOptions] = useState<string[]>([]);
    const [fieldStatusOptions, setFieldStatusOptions] = useState<string[]>([]);
    const [fieldStatusItems, setFieldStatusItems] = useState<{ id: string; name: string }[]>([]);
    const [subjectStatusOptions, setSubjectStatusOptions] = useState<string[]>([]);
    const [subjectStatusItems, setSubjectStatusItems] = useState<{ id: string; name: string }[]>([]);
    const [reasonForChangeOptions, setReasonForChangeOptions] = useState<string[]>([]);
    const [reasonForChangeItems, setReasonForChangeItems] = useState<{ id: string; name: string }[]>([]);
    const [closingQueryOptions, setClosingQueryOptions] = useState<string[]>([]);
    const [closingQueryItems, setClosingQueryItems] = useState<{ id: string; name: string }[]>([]);
    // Raw IDs from study settings API — resolved to names once items load
    const [rawFieldStatusIds, setRawFieldStatusIds] = useState<string[]>([]);
    const [rawSubjectStatusIds, setRawSubjectStatusIds] = useState<string[]>([]);
    const [rawClosingQueryIds, setRawClosingQueryIds] = useState<string[]>([]);

    useEffect(() => {
        const token = auth.user?.access_token;
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};

        const fetchDropdowns = async () => {
            try {
                const [tzRes, fsRes, ssRes, cmqRes] = await Promise.all([
                    fetch(ENDPOINTS.studySettings.getAllTimeZones, { headers }),
                    fetch(ENDPOINTS.studySettings.getStatusByType(1), { headers }),
                    fetch(ENDPOINTS.studySettings.getStatusByType(2), { headers }),
                    fetch(ENDPOINTS.studySettings.getAllReasonQuery(1), { headers }),
                ]);

                if (tzRes.ok) {
                    const tzJson = await tzRes.json();
                    const tzData = tzJson.data ?? tzJson;
                    console.log('[TimeZone API]', tzData?.[0]); // inspect shape
                    const pickStr = (o: any) =>
                        typeof o === 'string' ? o :
                            o.timeZoneName ?? o.displayName ?? o.standardName ?? o.zoneName ??
                            o.name ?? o.label ?? o.value ?? o.id ?? o.text ??
                            Object.values(o).find((v: any) => typeof v === 'string') ?? '';
                    setTimeZoneOptions(Array.isArray(tzData) ? tzData.map(pickStr) : []);
                }
                if (fsRes.ok) {
                    const fsJson = await fsRes.json();
                    const fsData = fsJson.data ?? fsJson;
                    const pickStr = (o: any) =>
                        typeof o === 'string' ? o :
                            o.statusName ?? o.name ?? o.label ?? o.value ?? o.text ??
                            Object.values(o).find((v: any) => typeof v === 'string') ?? '';
                    if (Array.isArray(fsData)) {
                        const enabledFs = fsData.filter((s: any) => s.enable === true);
                        setFieldStatusOptions(enabledFs.map(pickStr));
                        setFieldStatusItems(enabledFs.map((s: any) => ({ id: s.id ?? '', name: pickStr(s) })));
                    }
                }
                if (ssRes.ok) {
                    const ssJson = await ssRes.json();
                    const ssData = ssJson.data ?? ssJson;
                    const pickStr = (o: any) =>
                        typeof o === 'string' ? o :
                            o.statusName ?? o.name ?? o.label ?? o.value ?? o.text ??
                            Object.values(o).find((v: any) => typeof v === 'string') ?? '';
                    if (Array.isArray(ssData)) {
                        const listable = ssData.filter((s: any) => s.enrolled === true && s.excluded !== true);
                        setSubjectStatusOptions(listable.map(pickStr));
                        setSubjectStatusItems(listable.map((s: any) => ({ id: s.id ?? '', name: pickStr(s) })));
                    }
                }
                if (cmqRes.ok) {
                    const cmqJson = await cmqRes.json();
                    const cmqData = cmqJson.data ?? cmqJson;
                    if (Array.isArray(cmqData)) {
                        setClosingQueryOptions(cmqData.map((q: any) => q.name ?? '').filter(Boolean));
                        setClosingQueryItems(cmqData.map((q: any) => ({ id: q.id ?? '', name: q.name ?? '' })));
                    }
                }
            } catch (err) {
                console.error('Failed to load dropdown options:', err);
            }
        };

        fetchDropdowns();
    }, [auth.user?.access_token]);

    // Fetch closing queries when queries tab is active
    useEffect(() => {
        if (activeTab !== 'queries') return;
        const token = auth.user?.access_token;
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const fetchClosingQueries = async () => {
            try {
                const res = await fetch(ENDPOINTS.studySettings.getAllReasonQuery(1), { headers });
                if (!res.ok) return;
                const json = await res.json();
                const data = json.data ?? json;
                if (Array.isArray(data)) {
                    setClosingQueryOptions(data.map((q: any) => q.name ?? '').filter(Boolean));
                    setClosingQueryItems(data.map((q: any) => ({ id: q.id ?? '', name: q.name ?? '' })));
                }
            } catch (err) {
                console.error('Failed to load closing queries:', err);
            }
        };
        fetchClosingQueries();
    }, [activeTab, auth.user?.access_token]);

    // Fetch reason queries when data tab is active
    useEffect(() => {
        if (activeTab !== 'data') return;
        const token = auth.user?.access_token;
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const fetchReasonQueries = async () => {
            try {
                const res = await fetch(ENDPOINTS.studySettings.getAllReasonQuery(0), { headers });
                if (!res.ok) return;
                const json = await res.json();
                const data = json.data ?? json;
                if (Array.isArray(data)) {
                    const withComments = data.filter((q: any) => q.comments === true);
                    setReasonForChangeOptions(withComments.map((q: any) => q.name ?? '').filter(Boolean));
                    setReasonForChangeItems(withComments.map((q: any) => ({ id: q.id ?? '', name: q.name ?? '' })));
                }
            } catch (err) {
                console.error('Failed to load reason queries:', err);
            }
        };
        fetchReasonQueries();
    }, [activeTab, auth.user?.access_token]);

    // Resolve stored IDs → names once fieldStatusItems is loaded
    useEffect(() => {
        if (rawFieldStatusIds.length === 0 || fieldStatusItems.length === 0) return;
        const names = fieldStatusItems
            .filter(item => rawFieldStatusIds.includes(item.id))
            .map(item => item.name);
        if (names.length > 0) {
            setFormData(prev => ({ ...prev, fieldStatus: names.join(', ') }));
        }
    }, [rawFieldStatusIds, fieldStatusItems]);

    // Resolve subject status IDs → names once subjectStatusItems is loaded
    useEffect(() => {
        if (rawSubjectStatusIds.length === 0 || subjectStatusItems.length === 0) return;
        const names = subjectStatusItems
            .filter(item => rawSubjectStatusIds.includes(item.id))
            .map(item => item.name);
        if (names.length > 0) {
            setFormData(prev => ({ ...prev, subjectStatuses: names.join(', ') }));
        }
    }, [rawSubjectStatusIds, subjectStatusItems]);

    // Resolve closing query IDs → names once closingQueryItems is loaded
    useEffect(() => {
        if (rawClosingQueryIds.length === 0 || closingQueryItems.length === 0) return;
        const names = closingQueryItems
            .filter(item => rawClosingQueryIds.includes(item.id))
            .map(item => item.name);
        if (names.length > 0) {
            setFormData(prev => ({ ...prev, closingManualQuery: names.join(', ') }));
        }
    }, [rawClosingQueryIds, closingQueryItems]);

    useEffect(() => {
        if (!studyId) return;
        const fetchSettings = async () => {
            setIsLoading(true);
            try {
                const token = auth.user?.access_token;
                const res = await fetch(ENDPOINTS.studySettings.getByStudyId(studyId), {
                    headers: token ? { Authorization: `Bearer ${token}` } : {},
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();
                const d = json.data ?? json;

                // Helper: enum int → label string
                const fromEnum = (arr: string[], val: any) =>
                    typeof val === 'number' ? (arr[val] ?? '') : (val ?? '');
                const fromEnum1 = (arr: string[], val: any) =>
                    typeof val === 'number' ? (arr[val - 1] ?? '') : (val ?? '');

                const mapped = {
                    ...INITIAL_DATA,
                    studyName: d.studyName ?? INITIAL_DATA.studyName,
                    studyIdentifier: d.studyIdentifier ?? INITIAL_DATA.studyIdentifier,
                    briefSummary: d.studyDescription ?? d.briefSummary ?? INITIAL_DATA.briefSummary,
                    anticipatedEnrollment: String(d.anticipatedEnrollment ?? INITIAL_DATA.anticipatedEnrollment),
                    ageCalculationDate: d.ageCalculationDate ? d.ageCalculationDate.split('T')[0] : INITIAL_DATA.ageCalculationDate,
                    timeZone: d.timeZone ?? INITIAL_DATA.timeZone,
                    studyType: fromEnum1(STUDY_TYPE_OPTIONS, d.studyType),
                    fieldStatus: '',
                    exportDateFormat: (() => { const v = d.exportDataFormat ?? d.exportDateFormat; return typeof v === 'number' ? (DATE_FORMAT_OPTIONS[v - 1] ?? '') : (DATE_FORMAT_OPTIONS.find(o => o.toLowerCase() === String(v ?? '').toLowerCase()) ?? ''); })(),
                    dataEntryDateFormat: (() => { const v = d.dataEntryDataFormat ?? d.dataEntryDateFormat; return typeof v === 'number' ? (DATE_FORMAT_OPTIONS[v - 1] ?? '') : (DATE_FORMAT_OPTIONS.find(o => o.toLowerCase() === String(v ?? '').toLowerCase()) ?? ''); })(),
                    reasonForChange: Array.isArray(d.reasonForChange) ? d.reasonForChange.map((r: any) => (typeof r === 'string' ? r : r.name ?? '')).filter(Boolean).join(', ') : (d.reasonForChange ?? INITIAL_DATA.reasonForChange),
                    idCreationMethod: (d.idCreationMethod === 'Auto Generated' || d.idCreationMethod === 1 ? 'Auto' : d.idCreationMethod === 'Manual' || d.idCreationMethod === 2 ? 'Manual' : INITIAL_DATA.idCreationMethod) as 'Auto' | 'Manual',
                    subjectIdType: fromEnum(SUBJECT_ID_TYPE_OPTIONS, d.subjectIdType),
                    subjectIdFormat: d.subjectIdFormat ?? INITIAL_DATA.subjectIdFormat,
                    subjectIdentifier: d.subjectIdentifier ?? INITIAL_DATA.subjectIdentifier,
                    subjectStatuses: '',
                    subjectEnrolled: fromEnum(SUBJECT_ENROLLMENT_OPTIONS, d.subjectEnrolled),
                    closingManualQuery: '',
                    queryDesignation: fromEnum(QUERY_DESIGNATION_OPTIONS, d.queryDesignation),
                    manualQueryAssignmentResponse: fromEnum(QUERY_RESPONSE_WORKFLOW_OPTIONS, d.manualQueryAssignmentResponseWorkflow ?? d.manualQueryAssignmentResponse),
                    manualQueryAssignmentValueChange: fromEnum(QUERY_VALUE_CHANGE_WORKFLOW_OPTIONS, d.manualQueryAssignmentValueChangeWorkflow ?? d.manualQueryAssignmentValueChange),
                    configureMissingDataQueryBehavior: fromEnum(MISSING_DATA_QUERY_OPTIONS, d.missingDataQueryBehavior ?? d.configureMissingDataQueryBehavior),
                    displayNameOfQueryCreator: fromEnum(QUERY_CREATOR_DISPLAY_OPTIONS, d.displayQueryCreator ?? d.displayNameOfQueryCreator),
                    replaceNameForCustomQuery: d.replaceNameForCustomQuery ?? INITIAL_DATA.replaceNameForCustomQuery,
                    replaceNameForManualQuery: d.replaceNameForManualQuery ?? INITIAL_DATA.replaceNameForManualQuery,
                    supportMissingDataQueryBehavior: fromEnum1(SUPPORT_MISSING_DATA_OPTIONS, d.supportMissingDataQuery ?? d.supportMissingDataQueryBehavior),
                    queryIncludeOther: d.queryIncludeOther ?? false,
                    queryAllowMultipleReasonForChange: d.queryAllowMultipleReasonForChange ?? false,
                    makeCommentsRequired: d.makeCommentsRequired ?? false,
                };
                setFormData(mapped);
                setSavedData(mapped);
                if (Array.isArray(d.fieldStatuses)) {
                    setRawFieldStatusIds(d.fieldStatuses.map((s: any) => (typeof s === 'string' ? s : s.id ?? '')).filter(Boolean));
                }
                if (Array.isArray(d.subjectStatuses)) {
                    setRawSubjectStatusIds(d.subjectStatuses.map((s: any) => (typeof s === 'string' ? s : s.id ?? '')).filter(Boolean));
                }
                const cmq = d.closingManualQueries ?? d.closingManualQueryIds;
                if (Array.isArray(cmq)) {
                    setRawClosingQueryIds(cmq.map((s: any) => (typeof s === 'string' ? s : s.id ?? '')).filter(Boolean));
                }
            } catch (err) {
                console.error('Failed to load study settings:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSettings();
    }, [studyId]);

    const startEditing = () => {
        setSavedData(formData); // snapshot current values
        setEditing(true);
    };

    const handleCancel = () => {
        setFormData(savedData); // revert
        setErrors({});
        setEditing(false);
    };

    const TAB_VALIDATORS: Record<string, () => Record<string, string>> = {
        basic: () => {
            const e: Record<string, string> = {};
            if (!formData.studyName.trim()) e.studyName = 'Required';

            if (!formData.briefSummary.trim()) e.briefSummary = 'Required';
            return e;
        },
        general: () => {
            const e: Record<string, string> = {};
            if (!formData.ageCalculationDate.trim()) e.ageCalculationDate = 'Required';
            return e;
        },
        subject: () => {
            const e: Record<string, string> = {};
            if (!formData.subjectIdFormat.trim()) e.subjectIdFormat = 'Required';
            if (!formData.subjectIdentifier.trim()) e.subjectIdentifier = 'Required';
            return e;
        },
        queries: () => {
            const e: Record<string, string> = {};
            if (!formData.replaceNameForCustomQuery.trim()) e.replaceNameForCustomQuery = 'Required';
            if (!formData.replaceNameForManualQuery.trim()) e.replaceNameForManualQuery = 'Required';
            return e;
        },
    };

    const validate = () => {
        const validator = TAB_VALIDATORS[activeTab];
        const e = validator ? validator() : {};
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [pendingTab, setPendingTab] = useState<string | null>(null);

    const requestTabChange = (tabId: string) => {
        if (tabId === activeTab) return;
        if (editing) {
            setPendingTab(tabId);
        } else {
            setActiveTab(tabId);
        }
    };

    const confirmTabChange = () => {
        if (pendingTab) {
            setFormData(savedData);
            setErrors({});
            setEditing(false);
            setActiveTab(pendingTab);
            setPendingTab(null);
        }
    };

    const cancelTabChange = () => setPendingTab(null);
    const [logoUrl, setLogoUrl] = useState<string | null>(null);
    const logoInputRef = useRef<HTMLInputElement>(null);
    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setLogoUrl(URL.createObjectURL(file));
    };

    const buildAllSettingsPayload = () => {
        const fieldStatusIds = fieldStatusItems
            .filter(item => formData.fieldStatus.split(',').map(s => s.trim()).includes(item.name))
            .map(item => item.id);
        const reasonQueryIds = reasonForChangeItems
            .filter(item => formData.reasonForChange.split(',').map(s => s.trim()).includes(item.name))
            .map(item => item.id);
        const subjectStatuses = subjectStatusItems
            .filter(item => formData.subjectStatuses.split(',').map(s => s.trim()).includes(item.name))
            .map(item => item.id);
        const closingManualQueryIds = closingQueryItems
            .filter(item => formData.closingManualQuery.split(',').map(s => s.trim()).includes(item.name))
            .map(item => item.id);
        return {
            studyId,
            anticipatedEnrollment: Number(formData.anticipatedEnrollment) || 0,
            ageCalculationDate: formData.ageCalculationDate
                ? new Date(formData.ageCalculationDate).toISOString()
                : new Date().toISOString(),
            timeZone: formData.timeZone,
            studyType: STUDY_TYPE_OPTIONS.indexOf(formData.studyType) + 1 || 1,
            fieldStatusIds,
            exportDataFormat: DATE_FORMAT_OPTIONS.indexOf(formData.exportDateFormat) + 1 || 1,
            dataEntryDataFormat: DATE_FORMAT_OPTIONS.indexOf(formData.dataEntryDateFormat) + 1 || 1,
            reasonQueryIds,
            subjectIdType: SUBJECT_ID_TYPE_OPTIONS.indexOf(formData.subjectIdType) >= 0 ? SUBJECT_ID_TYPE_OPTIONS.indexOf(formData.subjectIdType) : 0,
            subjectIdFormat: formData.subjectIdFormat,
            subjectIdentifier: formData.subjectIdentifier,
            subjectStatuses,
            subjectEnrolled: SUBJECT_ENROLLMENT_OPTIONS.indexOf(formData.subjectEnrolled) >= 0 ? SUBJECT_ENROLLMENT_OPTIONS.indexOf(formData.subjectEnrolled) : 0,
            idCreationMethod: formData.idCreationMethod === 'Manual' ? 2 : 1,
            closingManualQueryIds,
            queryDesignation: QUERY_DESIGNATION_OPTIONS.indexOf(formData.queryDesignation) >= 0 ? QUERY_DESIGNATION_OPTIONS.indexOf(formData.queryDesignation) : 0,
            manualQueryAssignmentResponseWorkflow: QUERY_RESPONSE_WORKFLOW_OPTIONS.indexOf(formData.manualQueryAssignmentResponse) >= 0 ? QUERY_RESPONSE_WORKFLOW_OPTIONS.indexOf(formData.manualQueryAssignmentResponse) : 0,
            manualQueryAssignmentValueChangeWorkflow: QUERY_VALUE_CHANGE_WORKFLOW_OPTIONS.indexOf(formData.manualQueryAssignmentValueChange) >= 0 ? QUERY_VALUE_CHANGE_WORKFLOW_OPTIONS.indexOf(formData.manualQueryAssignmentValueChange) : 0,
            missingDataQueryBehavior: MISSING_DATA_QUERY_OPTIONS.indexOf(formData.configureMissingDataQueryBehavior) >= 0 ? MISSING_DATA_QUERY_OPTIONS.indexOf(formData.configureMissingDataQueryBehavior) : 0,
            displayQueryCreator: QUERY_CREATOR_DISPLAY_OPTIONS.indexOf(formData.displayNameOfQueryCreator) >= 0 ? QUERY_CREATOR_DISPLAY_OPTIONS.indexOf(formData.displayNameOfQueryCreator) : 0,
            replaceNameForCustomQuery: formData.replaceNameForCustomQuery,
            replaceNameForManualQuery: formData.replaceNameForManualQuery,
            supportMissingDataQuery: SUPPORT_MISSING_DATA_OPTIONS.indexOf(formData.supportMissingDataQueryBehavior) + 1 || 1,
            queryIncludeOther: formData.queryIncludeOther,
            queryAllowMultipleReasonForChange: formData.queryAllowMultipleReasonForChange,
            makeCommentsRequired: formData.makeCommentsRequired,
        };
    };

    const refetchSettings = async () => {
        if (!studyId) return;
        const token = auth.user?.access_token;
        try {
            const res = await fetch(ENDPOINTS.studySettings.getByStudyId(studyId), {
                headers: token ? { Authorization: `Bearer ${token}` } : {},
            });
            if (!res.ok) return;
            const json = await res.json();
            const d = json.data ?? json;
            const fromEnum = (arr: string[], val: any) =>
                typeof val === 'number' ? (arr[val] ?? '') : (val ?? '');
            const fromEnum1 = (arr: string[], val: any) =>
                typeof val === 'number' ? (arr[val - 1] ?? '') : (val ?? '');
            setFormData(prev => ({
                ...prev,
                anticipatedEnrollment: String(d.anticipatedEnrollment ?? prev.anticipatedEnrollment),
                ageCalculationDate: d.ageCalculationDate ? d.ageCalculationDate.split('T')[0] : prev.ageCalculationDate,
                timeZone: d.timeZone ?? prev.timeZone,
                studyType: fromEnum1(STUDY_TYPE_OPTIONS, d.studyType) || prev.studyType,
                exportDateFormat: (() => { const v = d.exportDataFormat; return typeof v === 'number' ? (DATE_FORMAT_OPTIONS[v - 1] ?? prev.exportDateFormat) : prev.exportDateFormat; })(),
                dataEntryDateFormat: (() => { const v = d.dataEntryDataFormat; return typeof v === 'number' ? (DATE_FORMAT_OPTIONS[v - 1] ?? prev.dataEntryDateFormat) : prev.dataEntryDateFormat; })(),
                subjectIdType: fromEnum(SUBJECT_ID_TYPE_OPTIONS, d.subjectIdType) || prev.subjectIdType,
                subjectIdFormat: d.subjectIdFormat ?? prev.subjectIdFormat,
                subjectIdentifier: d.subjectIdentifier ?? prev.subjectIdentifier,
                subjectEnrolled: fromEnum(SUBJECT_ENROLLMENT_OPTIONS, d.subjectEnrolled) || prev.subjectEnrolled,
                idCreationMethod: (d.idCreationMethod === 'Auto Generated' || d.idCreationMethod === 1 ? 'Auto' : d.idCreationMethod === 'Manual' || d.idCreationMethod === 2 ? 'Manual' : prev.idCreationMethod) as 'Auto' | 'Manual',
                queryDesignation: fromEnum(QUERY_DESIGNATION_OPTIONS, d.queryDesignation) || prev.queryDesignation,
                manualQueryAssignmentResponse: fromEnum(QUERY_RESPONSE_WORKFLOW_OPTIONS, d.manualQueryAssignmentResponseWorkflow ?? d.manualQueryAssignmentResponse) || prev.manualQueryAssignmentResponse,
                manualQueryAssignmentValueChange: fromEnum(QUERY_VALUE_CHANGE_WORKFLOW_OPTIONS, d.manualQueryAssignmentValueChangeWorkflow ?? d.manualQueryAssignmentValueChange) || prev.manualQueryAssignmentValueChange,
                configureMissingDataQueryBehavior: fromEnum(MISSING_DATA_QUERY_OPTIONS, d.missingDataQueryBehavior ?? d.configureMissingDataQueryBehavior) || prev.configureMissingDataQueryBehavior,
                displayNameOfQueryCreator: fromEnum(QUERY_CREATOR_DISPLAY_OPTIONS, d.displayQueryCreator ?? d.displayNameOfQueryCreator) || prev.displayNameOfQueryCreator,
                replaceNameForCustomQuery: d.replaceNameForCustomQuery ?? prev.replaceNameForCustomQuery,
                replaceNameForManualQuery: d.replaceNameForManualQuery ?? prev.replaceNameForManualQuery,
                supportMissingDataQueryBehavior: fromEnum1(SUPPORT_MISSING_DATA_OPTIONS, d.supportMissingDataQuery ?? d.supportMissingDataQueryBehavior) || prev.supportMissingDataQueryBehavior,
                queryIncludeOther: d.queryIncludeOther ?? prev.queryIncludeOther,
                queryAllowMultipleReasonForChange: d.queryAllowMultipleReasonForChange ?? prev.queryAllowMultipleReasonForChange,
                makeCommentsRequired: d.makeCommentsRequired ?? prev.makeCommentsRequired,
            }));
            // Re-resolve IDs → names
            const cmq = d.closingManualQueries ?? d.closingManualQueryIds;
            if (Array.isArray(cmq)) setRawClosingQueryIds(cmq.map((s: any) => (typeof s === 'string' ? s : s.id ?? '')).filter(Boolean));
            if (Array.isArray(d.fieldStatuses)) setRawFieldStatusIds(d.fieldStatuses.map((s: any) => (typeof s === 'string' ? s : s.id ?? '')).filter(Boolean));
            if (Array.isArray(d.subjectStatuses)) setRawSubjectStatusIds(d.subjectStatuses.map((s: any) => (typeof s === 'string' ? s : s.id ?? '')).filter(Boolean));
        } catch (err) {
            console.error('Failed to refetch settings:', err);
        }
    };

    const handleSave = async () => {
        if (!validate()) return;
        setIsSaving(true);
        setSaveError(null);
        try {
            const token = auth.user?.access_token;
            const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };

            if (activeTab === 'basic') {
                const res = await fetch(ENDPOINTS.study.update, {
                    method: 'PUT',
                    headers,
                    body: JSON.stringify({ id: studyId, name: formData.studyName, description: formData.briefSummary }),
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
            } else {
                const res = await fetch(ENDPOINTS.studySettings.saveAllStudySettings, {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(buildAllSettingsPayload()),
                });
                if (!res.ok) {
                    const errBody = await res.text().catch(() => '');
                    console.error('[SaveAllStudySettings] error body:', errBody);
                    throw new Error(`HTTP ${res.status}`);
                }
                await refetchSettings();
            }

            onSave(formData);
            setEditing(false);
            setErrors({});
        } catch (err) {
            console.error('Save failed:', err);
            setSaveError('Failed to save. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
    };

    const handleModalSave = (field: string, data: any[]) => {
        const enabled = data.filter((s: any) => s.enable === true);
        const names = enabled.map((s: any) => s.name).filter(Boolean);
        if (field === 'fieldStatus') {
            setFieldStatusOptions(names);
            setFieldStatusItems(enabled.map((s: any) => ({ id: s.id ?? '', name: s.name ?? '' })));
        } else if (field === 'subjectStatuses') {
            const listable = data.filter((s: any) => s.enrolled === true && s.excluded !== true);
            setSubjectStatusOptions(listable.map((s: any) => s.name).filter(Boolean));
            setSubjectStatusItems(listable.map((s: any) => ({ id: s.id ?? '', name: s.name ?? '' })));
        } else if (field === 'reasonForChange') {
            const withComments = data.filter((q: any) => q.comments === true);
            setReasonForChangeOptions(withComments.map((q: any) => q.name ?? '').filter(Boolean));
            setReasonForChangeItems(withComments.map((q: any) => ({ id: q.id ?? '', name: q.name ?? '' })));
        } else if (field === 'closingManualQuery') {
            setClosingQueryOptions(data.map((q: any) => q.name ?? '').filter(Boolean));
            setClosingQueryItems(data.map((q: any) => ({ id: q.id ?? '', name: q.name ?? '' })));
        }
        setActiveModal(null);
    };

    /* ─── Tab content ────────────────────────────────────────── */
    const tabContent: Record<string, React.ReactNode> = {

        basic: (
            <div className="flex flex-col gap-8">
                <div className="flex justify-center">
                    <div className="relative w-[100px] h-[100px]">
                        <div className="w-full h-full rounded-[28px] border border-[#DDE3EE] dark:border-[#364153] bg-[#F8FAFC] dark:bg-[#1C2130] shadow-sm overflow-hidden flex items-center justify-center">
                            {logoUrl
                                ? <img src={logoUrl} alt="Study Logo" className="w-full h-full object-cover" />
                                : <Image className="w-[32px] h-[32px] text-[#637381] dark:text-[#4A5568]" />
                            }
                        </div>
                        <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
                        <div
                            onClick={() => logoInputRef.current?.click()}
                            className="absolute -bottom-1.5 -right-1.5 w-[34px] h-[34px] bg-[#348DE1] rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform"
                        >
                            <Image className="w-[15px] h-[15px] text-white" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                    <Field label="Study Name" name="studyName" value={formData.studyName} required placeholder="Enter study name" />
                    <Field label="Study Identifier" name="studyIdentifier" value={formData.studyIdentifier} required placeholder="e.g. CRX-902-PH2" readOnly />
                    <div className="col-span-2 flex flex-col gap-2">
                        <label className="text-[12px] font-semibold uppercase tracking-wider text-[#637381] dark:text-[#909090]">
                            Brief Summary{editing && <span className="text-[#E65D53] ml-0.5">*</span>}
                        </label>
                        {editing ? (
                            <textarea
                                name="briefSummary" value={formData.briefSummary} onChange={handleChange} rows={3}
                                placeholder="Enter a brief summary..."
                                className="w-full px-5 py-4 rounded-[14px] border border-[#DDE3EE] dark:border-[#364153] bg-white dark:bg-[#1C2130] text-[14px] font-medium text-[#242A35] dark:text-white placeholder:text-gray-400 outline-none resize-none focus:ring-2 focus:ring-[#348DE1]/30 transition-all"
                            />
                        ) : (
                            <div
                                onClick={startEditing}
                                className="group px-5 py-4 rounded-[14px] bg-[#F8FAFC] dark:bg-[#1C2130]/50 border border-[#F1F5F9] dark:border-[#2A3443] cursor-text hover:border-[#348DE1]/40 hover:bg-white dark:hover:bg-[#1C2130] transition-all relative min-h-[88px]"
                            >
                                <p className="text-[14px] font-medium text-[#242A35] dark:text-white leading-relaxed pr-6">{formData.briefSummary}</p>
                                <Pencil className="absolute top-4 right-4 w-3 h-3 text-[#348DE1] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        ),

        general: (
            <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                <Field label="Anticipated Enrollment" name="anticipatedEnrollment" value={formData.anticipatedEnrollment} />
                <Field label="Age Calculation Date" name="ageCalculationDate" value={formData.ageCalculationDate} required type="date" />
                <Field label="Time Zone" name="timeZone" value={formData.timeZone} isSelect required
                    options={timeZoneOptions}
                />
                <Field label="Study Type" name="studyType" value={formData.studyType} isSelect required options={STUDY_TYPE_OPTIONS} />
                <div className="col-span-2">
                    <Field label="Field Status" name="fieldStatus" value={formData.fieldStatus} isSelect multiSelect required
                        hasSettings onSettingsClick={() => setActiveModal('fieldStatus')}
                        options={fieldStatusOptions}
                        onDone={() => { }}
                    />
                </div>
            </div>
        ),

        data: (
            <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                <Field label="Export Date Format" name="exportDateFormat" value={formData.exportDateFormat} isSelect required options={DATE_FORMAT_OPTIONS} />
                <Field label="Data Entry Date Format" name="dataEntryDateFormat" value={formData.dataEntryDateFormat} isSelect required options={DATE_FORMAT_OPTIONS} />
                <div className="col-span-2">
                    <Field label="Reason for Change to Data" name="reasonForChange" value={formData.reasonForChange} isSelect multiSelect required
                        hasSettings onSettingsClick={() => setActiveModal('reasonForChange')}
                        options={reasonForChangeOptions}
                        onDone={() => { }}
                    />
                </div>
            </div>
        ),

        subject: (
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[#637381] dark:text-[#909090]">ID Creation Method</span>
                    <div className="flex items-center gap-4">
                        {[{ id: 'Auto', label: 'Auto Generated ID' }, { id: 'Manual', label: 'Manually Created ID' }].map(m => (
                            <button
                                key={m.id}
                                onClick={() => { startEditing(); setFormData(p => ({ ...p, idCreationMethod: m.id as 'Auto' | 'Manual' })); }}
                                className={cn(
                                    'h-[44px] px-6 rounded-[12px] flex items-center gap-2.5 border text-[14px] font-medium transition-all',
                                    formData.idCreationMethod === m.id
                                        ? 'bg-[#348DE1]/10 border-[#348DE1]/40 text-[#348DE1]'
                                        : 'bg-[#F8FAFC] dark:bg-[#1C2130]/50 border-[#DDE3EE] dark:border-[#2A3443] text-[#637381] dark:text-[#909090] hover:border-[#348DE1]/40'
                                )}
                            >
                                <div className={cn('w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all', formData.idCreationMethod === m.id ? 'border-[#348DE1] bg-[#348DE1]' : 'border-[#909090]')}>
                                    {formData.idCreationMethod === m.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </div>
                                {m.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-[#F8FAFC] dark:bg-[#1C2130] rounded-[16px] p-5 border border-[#EDF2F7] dark:border-[#2A3443]">
                    <p className="text-[13px] font-semibold text-[#637381] dark:text-[#B9B9B9] mb-3">Use these symbols to build your Subject ID:</p>
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-[#637381] dark:text-[#909090]">
                        {[['{#}', 'Number'], ['(-)', 'Dash'], ['(A)', 'Alphabet'], ['(?)', 'Random'], ['(")', 'Hard Coded']].map(([sym, desc]) => (
                            <span key={sym} className="flex items-center gap-1.5">
                                <span className="font-mono font-bold text-[#348DE1]">{sym}</span>
                                <span>{desc}</span>
                            </span>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                    <Field label="Subject ID Type" name="subjectIdType" value={formData.subjectIdType} isSelect required options={SUBJECT_ID_TYPE_OPTIONS} />
                    <Field label="Subject ID Format" name="subjectIdFormat" value={formData.subjectIdFormat} required />
                    <Field label="Subject Identifier" name="subjectIdentifier" value={formData.subjectIdentifier} required />
                    <Field label="Subject Statuses" name="subjectStatuses" value={formData.subjectStatuses} isSelect multiSelect required
                        hasSettings onSettingsClick={() => setActiveModal('subjectStatuses')}
                        options={subjectStatusOptions}
                        onDone={() => { }}
                    />
                    <div className="col-span-2">
                        <Field label="Subject Enrolled" name="subjectEnrolled" value={formData.subjectEnrolled} isSelect required options={SUBJECT_ENROLLMENT_OPTIONS} />
                    </div>
                </div>
            </div>
        ),

        queries: (
            <div className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                    <Field label="Closing Manual Query" name="closingManualQuery" value={formData.closingManualQuery} isSelect multiSelect required
                        hasSettings onSettingsClick={() => setActiveModal('closingManualQuery')}
                        options={closingQueryOptions}
                        onDone={() => { }}
                    />
                    <Field label="Query Designation" name="queryDesignation" value={formData.queryDesignation} isSelect required options={QUERY_DESIGNATION_OPTIONS} />
                    <Field label="Manual Query Assignment — Response Workflow" name="manualQueryAssignmentResponse" value={formData.manualQueryAssignmentResponse} isSelect required
                        options={QUERY_RESPONSE_WORKFLOW_OPTIONS}
                    />
                    <Field label="Manual Query Assignment — Value Change Workflow" name="manualQueryAssignmentValueChange" value={formData.manualQueryAssignmentValueChange} isSelect required
                        options={QUERY_VALUE_CHANGE_WORKFLOW_OPTIONS}
                    />
                    <Field label="Configure Missing Data Query Behavior" name="configureMissingDataQueryBehavior" value={formData.configureMissingDataQueryBehavior} isSelect required options={MISSING_DATA_QUERY_OPTIONS} />
                    <Field label="Display the Name of the Query Creator" name="displayNameOfQueryCreator" value={formData.displayNameOfQueryCreator} isSelect required
                        options={QUERY_CREATOR_DISPLAY_OPTIONS}
                    />
                    <Field label="Replace Name for Custom Query" name="replaceNameForCustomQuery" value={formData.replaceNameForCustomQuery} required />
                    <Field label="Replace Name for Manual Query" name="replaceNameForManualQuery" value={formData.replaceNameForManualQuery} required />
                </div>
                <p className="text-[12px] text-[#909090] px-1">Provide a replacement name for the creator of a range check or custom query and manual query.</p>
            </div>
        ),

        support: (
            <div className="grid grid-cols-1 gap-5">
                <Field label="Configure Missing Data Query Behavior" name="supportMissingDataQueryBehavior" value={formData.supportMissingDataQueryBehavior} isSelect required
                    options={SUPPORT_MISSING_DATA_OPTIONS}
                    colSpan="col-span-1"
                />
            </div>
        ),
    };

    const currentTabIdx = TABS.findIndex(t => t.id === activeTab);
    const isFirst = currentTabIdx === 0;
    const isLast = currentTabIdx === TABS.length - 1;

    if (isLoading) {
        return (
            <div className="flex flex-col flex-1 items-center justify-center gap-3 py-20">
                <Loader2 className="w-7 h-7 text-[#348DE1] animate-spin" />
                <p className="text-[13px] text-[#637381] dark:text-[#909090]">Loading study settings…</p>
            </div>
        );
    }

    return (
        <FieldCtx.Provider value={{ errors, editing, startEditing, setFormData, setErrors, handleChange }}>
            <div className="flex flex-col flex-1 animate-in fade-in duration-300 relative">


                {/* ── Page Header ── */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[22px] font-bold text-[#242A35] dark:text-white leading-tight">General Configuration</h1>
                        <p className="text-[13px] text-[#637381] dark:text-[#909090] mt-0.5">
                            {editing ? 'Click any field to edit · changes are not saved until you click Save' : 'Click any field to start editing'}
                        </p>
                    </div>
                </div>

                {/* ── Tab Bar ── */}
                <div className="flex items-end border-b border-[#1E2A3B] mb-6">
                    {TABS.map(tab => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => requestTabChange(tab.id)}
                                className={cn(
                                    'flex flex-col items-center justify-center gap-4 whitespace-nowrap transition-colors',
                                    isActive ? 'rounded-tl-[12px] rounded-tr-[12px]' : ''
                                )}
                                style={{
                                    paddingTop: '14px',
                                    background: isActive
                                        ? 'linear-gradient(360deg, rgba(104, 76, 247, 0.20) 0%, rgba(52, 141, 225, 0.20) 35%, rgba(52, 141, 225, 0.05) 100%)'
                                        : 'transparent',
                                }}
                            >
                                <div className="flex items-center justify-center px-5">
                                    <span className={cn(
                                        'text-[14px] leading-[16px] text-center',
                                        isActive ? 'font-semibold text-white' : 'font-medium text-[#637381] dark:text-[#909090] hover:text-white'
                                    )}>
                                        {tab.label}
                                    </span>
                                </div>
                                <div
                                    className="self-stretch h-[2px]"
                                    style={isActive
                                        ? { background: '#684CF7', boxShadow: '0px 2px 6px #684CF7' }
                                        : { background: 'transparent' }
                                    }
                                />
                            </button>
                        );
                    })}
                </div>

                {/* ── Tab Content Card ── */}
                <div className={cn(
                    'flex-1 rounded-[20px] p-7 border transition-all duration-300',
                    editing
                        ? 'bg-white dark:bg-[#161D2A] border-[#348DE1]/20 shadow-[0_0_0_4px_rgba(52,141,225,0.04)]'
                        : 'bg-white dark:bg-[#161D2A] border-[#EDF2F7] dark:border-[#242A35] shadow-sm'
                )}>
                    {/* Tab label row */}
                    <div className="flex items-center gap-2 mb-6 pb-5 border-b border-[#EDF2F7] dark:border-[#242A35]">
                        {(() => {
                            const t = TABS.find(t => t.id === activeTab)!;
                            const Icon = t.icon;
                            return (
                                <>
                                    <div className="w-8 h-8 rounded-[10px] bg-[#348DE1]/10 flex items-center justify-center">
                                        <Icon className="w-4 h-4 text-[#348DE1]" />
                                    </div>
                                    <div>
                                        <h2 className="text-[16px] font-bold text-[#242A35] dark:text-white leading-none">{t.label}</h2>
                                        {/* <p className="text-[12px] text-[#637381] dark:text-[#909090] mt-0.5">{currentTabIdx + 1} of {TABS.length} sections</p> */}
                                    </div>
                                </>
                            );
                        })()}
                        <div className="ml-auto flex items-center gap-1.5">
                            {TABS.map((t, i) => (
                                <button key={t.id} onClick={() => requestTabChange(t.id)} className={cn(
                                    'rounded-full transition-all',
                                    t.id === activeTab ? 'w-5 h-2 bg-[#348DE1]' : i < currentTabIdx ? 'w-2 h-2 bg-[#13B268]' : 'w-2 h-2 bg-[#DDE3EE] dark:bg-[#364153]'
                                )} />
                            ))}
                        </div>
                    </div>

                    <div className="animate-in fade-in slide-in-from-right-2 duration-200">
                        {tabContent[activeTab]}
                    </div>

                    {/* ── Footer nav ── */}
                    {saveError && (
                        <p className="mt-4 text-[12px] text-[#E65D53] text-right px-1">{saveError}</p>
                    )}
                    <div className="flex items-center justify-between mt-4 pt-5 border-t border-[#EDF2F7] dark:border-[#242A35]">
                        <button
                            onClick={() => !isFirst && requestTabChange(TABS[currentTabIdx - 1].id)}
                            disabled={isFirst}
                            className={cn(
                                'h-[38px] px-5 rounded-[12px] border text-[13px] font-semibold flex items-center gap-2 transition-all',
                                isFirst
                                    ? 'border-[#EDF2F7] dark:border-[#2A3443] text-gray-300 dark:text-[#555] cursor-default'
                                    : 'border-[#DDE3EE] dark:border-[#364153] text-[#637381] dark:text-[#909090] hover:border-[#348DE1] hover:text-[#348DE1] bg-white dark:bg-[#1C2130]'
                            )}
                        >
                            ← Previous
                        </button>
                        <div className="flex items-center gap-2">
                            {editing && (
                                <>
                                    <button
                                        onClick={handleCancel}
                                        className="h-[38px] px-5 rounded-[12px] border border-[#DDE3EE] dark:border-[#364153] bg-white dark:bg-[#1C2130] text-[13px] font-semibold text-[#637381] dark:text-[#909090] hover:text-[#E65D53] hover:border-[#E65D53]/40 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        disabled={isSaving}
                                        className="h-[38px] px-5 rounded-[12px] bg-[#348DE1] hover:bg-[#2563EB] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[13px] font-semibold transition-all shadow-sm shadow-[#348DE1]/25 flex items-center gap-2"
                                    >
                                        {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                                        Save Changes
                                    </button>
                                </>
                            )}
                            <button
                                onClick={() => !isLast && requestTabChange(TABS[currentTabIdx + 1].id)}
                                disabled={isLast}
                                className={cn(
                                    'h-[38px] px-5 rounded-[12px] text-[13px] font-semibold flex items-center gap-2 transition-all',
                                    isLast
                                        ? 'bg-[#F8FAFC] dark:bg-[#1C2130] text-gray-300 dark:text-[#555] cursor-default border border-[#EDF2F7] dark:border-[#2A3443]'
                                        : 'bg-[#348DE1]/10 text-[#348DE1] hover:bg-[#348DE1] hover:text-white border border-[#348DE1]/30'
                                )}
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                </div>

                {/* ── Modals ── */}
                <FieldStatusesModal isOpen={activeModal === 'fieldStatus'} onClose={() => setActiveModal(null)} onSave={(d: any) => handleModalSave('fieldStatus', d)} />
                <ReasonForChangeModal isOpen={activeModal === 'reasonForChange'} onClose={() => setActiveModal(null)} onSave={(d: any) => handleModalSave('reasonForChange', d)} studyId={studyId} />
                <SubjectStatusesModal isOpen={activeModal === 'subjectStatuses'} onClose={() => setActiveModal(null)} onSave={(d: any) => handleModalSave('subjectStatuses', d)} />
                <ClosingManualQueryModal isOpen={activeModal === 'closingManualQuery'} onClose={() => setActiveModal(null)} onSave={(d: any) => handleModalSave('closingManualQuery', d)} />

                {/* ── Unsaved changes confirmation ── */}
                {pendingTab && (
                    <div className="fixed inset-0 z-[300] flex items-center justify-center">
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={cancelTabChange} />
                        <div className="relative z-10 w-[400px] rounded-[20px] bg-white dark:bg-[#161D2A] border border-[#EDF2F7] dark:border-[#242A35] shadow-2xl p-7 flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-200">
                            <div className="flex flex-col gap-1.5">
                                <h3 className="text-[17px] font-bold text-[#242A35] dark:text-white">Unsaved Changes</h3>
                                <p className="text-[13px] text-[#637381] dark:text-[#909090] leading-relaxed">
                                    You have unsaved changes on this tab. If you switch now, your changes will be lost.
                                </p>
                            </div>
                            <div className="flex items-center justify-end gap-2">
                                <button
                                    onClick={cancelTabChange}
                                    className="h-[38px] px-5 rounded-[12px] border border-[#DDE3EE] dark:border-[#364153] bg-white dark:bg-[#1C2130] text-[13px] font-semibold text-[#637381] dark:text-[#909090] hover:border-[#348DE1] hover:text-[#348DE1] transition-all"
                                >
                                    Stay & Keep Editing
                                </button>
                                <button
                                    onClick={confirmTabChange}
                                    className="h-[38px] px-5 rounded-[12px] bg-[#E65D53] hover:bg-[#d44f46] text-white text-[13px] font-semibold transition-all shadow-sm"
                                >
                                    Discard & Switch
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </FieldCtx.Provider>
    );
}
