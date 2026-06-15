'use client';

import { useState, useEffect } from 'react';
import { X, Check, Trash2, Plus, Loader2 } from 'lucide-react';
import { cn } from '@/core/utils';
import { useAuth } from 'react-oidc-context';
import { ENDPOINTS } from '@/core/endpoints';

interface ReasonQuery {
    id?: string;
    name: string;
    comments: boolean;
}

interface ReasonForChangeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
    studyId?: string;
}

const QUERY_TYPE = 0;

export default function ReasonForChangeModal({ isOpen, onClose, onSave, studyId }: ReasonForChangeModalProps) {
    const auth = useAuth();
    const [queries, setQueries] = useState<ReasonQuery[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [includeOther, setIncludeOther] = useState(false);
    const [allowMultiple, setAllowMultiple] = useState(false);
    const [makeCommentsRequired, setMakeCommentsRequired] = useState(false);

    const token = auth.user?.access_token;
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    useEffect(() => {
        if (!isOpen) return;
        const fetchAll = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const fetches: Promise<Response>[] = [
                    fetch(ENDPOINTS.studySettings.getAllReasonQuery(QUERY_TYPE), { headers }),
                ];
                if (studyId) {
                    fetches.push(fetch(ENDPOINTS.studySettings.getByStudyId(studyId), { headers }));
                }
                const [queriesRes, settingsRes] = await Promise.all(fetches);

                if (!queriesRes.ok) throw new Error(`HTTP ${queriesRes.status}`);
                const json = await queriesRes.json();
                const data: any[] = json.data ?? json;
                setQueries(
                    Array.isArray(data)
                        ? data.map(q => ({ id: q.id, name: q.name ?? '', comments: q.comments ?? false }))
                        : []
                );

                if (settingsRes?.ok) {
                    const settingsJson = await settingsRes.json();
                    const d = settingsJson.data ?? settingsJson;
                    setIncludeOther(d.queryIncludeOther ?? false);
                    setAllowMultiple(d.queryAllowMultipleReasonForChange ?? false);
                    setMakeCommentsRequired(d.makeCommentsRequired ?? false);
                }
            } catch (err) {
                setError('Failed to load reason queries');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAll();
    }, [isOpen]);

    if (!isOpen) return null;

    const handleAdd = () => {
        setQueries(prev => [...prev, { name: '', comments: false }]);
    };

    const handleDelete = async (index: number) => {
        const query = queries[index];
        if (query.id) {
            try {
                const res = await fetch(ENDPOINTS.studySettings.deleteReasonQuery(query.id), {
                    method: 'DELETE',
                    headers,
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
            } catch (err) {
                setError('Failed to delete reason query');
                console.error(err);
                return;
            }
        }
        setQueries(prev => prev.filter((_, i) => i !== index));
    };

    const handleChange = (index: number, field: keyof ReasonQuery, value: any) => {
        setQueries(prev => prev.map((q, i) => i === index ? { ...q, [field]: value } : q));
    };

    const handleSave = async () => {
        setIsSaving(true);
        setError(null);
        try {
            const payload = {
                queryType: QUERY_TYPE,
                queries: queries.map(q => ({
                    ...(q.id ? { id: q.id } : {}),
                    name: q.name,
                    comments: q.comments,
                })),
            };
            const saveRes = await fetch(ENDPOINTS.studySettings.batchUpdateReasonQuery, {
                method: 'POST',
                headers,
                body: JSON.stringify(payload),
            });
            if (!saveRes.ok) throw new Error(`HTTP ${saveRes.status}`);

            if (studyId) {
                // Fetch current study settings to build a full payload
                const currentRes = await fetch(ENDPOINTS.studySettings.getByStudyId(studyId), { headers });
                if (!currentRes.ok) throw new Error(`HTTP ${currentRes.status}`);
                const currentJson = await currentRes.json();
                const d = currentJson.data ?? currentJson;

                const extractIds = (arr: any[]) =>
                    arr.map((s: any) => (typeof s === 'string' ? s : (s.id ?? ''))).filter(Boolean);

                const cmq = d.closingManualQueries ?? d.closingManualQueryIds ?? [];

                const fullPayload = {
                    studyId,
                    anticipatedEnrollment: d.anticipatedEnrollment ?? 0,
                    ageCalculationDate: d.ageCalculationDate ?? new Date().toISOString(),
                    timeZone: d.timeZone ?? '',
                    studyType: d.studyType ?? 1,
                    fieldStatusIds: Array.isArray(d.fieldStatuses) ? extractIds(d.fieldStatuses) : [],
                    exportDataFormat: d.exportDataFormat ?? 1,
                    dataEntryDataFormat: d.dataEntryDataFormat ?? 1,
                    reasonQueryIds: Array.isArray(d.reasonQueryIds)
                        ? d.reasonQueryIds
                        : Array.isArray(d.reasonForChange)
                            ? extractIds(d.reasonForChange)
                            : [],
                    subjectIdType: d.subjectIdType ?? 0,
                    subjectIdFormat: d.subjectIdFormat ?? '',
                    subjectIdentifier: d.subjectIdentifier ?? '',
                    subjectStatuses: Array.isArray(d.subjectStatuses) ? extractIds(d.subjectStatuses) : [],
                    subjectEnrolled: d.subjectEnrolled ?? 0,
                    idCreationMethod: d.idCreationMethod === 'Manual' || d.idCreationMethod === 2 ? 2 : 1,
                    closingManualQueryIds: Array.isArray(cmq) ? extractIds(cmq) : [],
                    queryDesignation: d.queryDesignation ?? 0,
                    manualQueryAssignmentResponseWorkflow: d.manualQueryAssignmentResponseWorkflow ?? 0,
                    manualQueryAssignmentValueChangeWorkflow: d.manualQueryAssignmentValueChangeWorkflow ?? 0,
                    missingDataQueryBehavior: d.missingDataQueryBehavior ?? 0,
                    displayQueryCreator: d.displayQueryCreator ?? 0,
                    replaceNameForCustomQuery: d.replaceNameForCustomQuery ?? '',
                    replaceNameForManualQuery: d.replaceNameForManualQuery ?? '',
                    supportMissingDataQuery: d.supportMissingDataQuery ?? 1,
                    queryIncludeOther: includeOther,
                    queryAllowMultipleReasonForChange: allowMultiple,
                    makeCommentsRequired,
                };

                const settingsRes = await fetch(ENDPOINTS.studySettings.saveAllStudySettings, {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(fullPayload),
                });
                if (!settingsRes.ok) throw new Error(`HTTP ${settingsRes.status}`);
            }

            // Re-fetch updated list
            const getRes = await fetch(ENDPOINTS.studySettings.getAllReasonQuery(QUERY_TYPE), { headers });
            if (getRes.ok) {
                const json = await getRes.json();
                const data: any[] = json.data ?? json;
                const refreshed = Array.isArray(data)
                    ? data.map(q => ({ id: q.id, name: q.name ?? '', comments: q.comments ?? false }))
                    : [];
                setQueries(refreshed);
                onSave(refreshed);
            } else {
                onSave(queries);
            }
            onClose();
        } catch (err) {
            setError('Failed to save reason queries');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-[600px] bg-[#242A35] border border-[#364153] rounded-[24px] shadow-[0px_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden">
                <div className="flex items-center justify-between p-6 pb-2">
                    <h2 className="text-[20px] font-bold text-[#DEDEDE]">Reason for Data Change</h2>
                    <button onClick={onClose} className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center transition-all">
                        <X className="w-5 h-5 text-[#F0F0F0]" />
                    </button>
                </div>

                <div className="p-6 flex flex-col gap-6">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-14 gap-3">
                            <Loader2 className="w-5 h-5 text-[#348DE1] animate-spin" />
                            <span className="text-[13px] text-[#909090]">Loading…</span>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            <div className="grid grid-cols-[1fr_80px_60px] gap-4 px-2">
                                <span className="text-[13px] font-semibold text-[#909090]">Name</span>
                                <span className="text-[13px] font-semibold text-[#909090] text-center">Comments</span>
                                <span className="text-[13px] font-semibold text-[#909090] text-right pr-2">Action</span>
                            </div>

                            <div className="max-h-[250px] overflow-y-auto custom-scrollbar flex flex-col gap-2 pr-1">
                                {queries.length === 0 && (
                                    <p className="text-center text-[13px] text-[#909090] py-10">No reason queries yet.</p>
                                )}
                                {queries.map((query, index) => (
                                    <div key={index} className="grid grid-cols-[1fr_80px_60px] gap-4 items-center">
                                        <div className="bg-[#364153] rounded-[16px] px-5 py-3 border border-transparent focus-within:border-[#348DE1]/50">
                                            <input
                                                value={query.name}
                                                onChange={e => handleChange(index, 'name', e.target.value)}
                                                className="w-full bg-transparent border-none outline-none text-[14px] font-medium text-white placeholder:text-gray-500"
                                                placeholder="Reason name"
                                            />
                                        </div>
                                        <div className="flex justify-center">
                                            <div
                                                onClick={() => handleChange(index, 'comments', !query.comments)}
                                                className={cn(
                                                    'w-[18px] h-[18px] rounded-[4px] border cursor-pointer flex items-center justify-center transition-all',
                                                    query.comments ? 'bg-[#348DE1] border-[#348DE1]' : 'bg-[#364153] border-[#747474]'
                                                )}
                                            >
                                                {query.comments && <Check className="w-3 h-3 text-white" />}
                                            </div>
                                        </div>
                                        <div className="flex justify-end pr-2">
                                            <button
                                                onClick={() => handleDelete(index)}
                                                className="w-8 h-8 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#747474] hover:text-red-500 transition-all"
                                            >
                                                <Trash2 className="w-[18px] h-[18px]" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {error && <p className="text-[12px] text-red-400 text-center">{error}</p>}

                    <div className="flex items-end justify-between border-t border-[#364153] pt-4">
                        <div className="flex flex-col gap-3">
                            {[
                                { label: 'Include Other', value: includeOther, set: setIncludeOther },
                                { label: 'Allow multiple reasons for change', value: allowMultiple, set: setAllowMultiple },
                                { label: 'Make comments required', value: makeCommentsRequired, set: setMakeCommentsRequired },
                            ].map(({ label, value, set }) => (
                                <label key={label} className="flex items-center gap-2.5 cursor-pointer select-none">
                                    <div
                                        onClick={() => set(v => !v)}
                                        className={cn(
                                            'w-[18px] h-[18px] rounded-[4px] border cursor-pointer flex items-center justify-center transition-all shrink-0',
                                            value ? 'bg-[#348DE1] border-[#348DE1]' : 'bg-[#364153] border-[#747474]'
                                        )}
                                    >
                                        {value && <Check className="w-3 h-3 text-white" />}
                                    </div>
                                    <span className="text-[13px] text-[#DEDEDE]">{label}</span>
                                </label>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={handleAdd}
                                className="h-10 px-6 rounded-[16px] border border-[#348DE1]/30 flex items-center gap-2 text-[#348DE1] font-semibold text-sm hover:bg-[#348DE1]/5 transition-all"
                            >
                                <Plus className="w-4 h-4" /> Add
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isSaving || isLoading}
                                className="h-10 px-8 bg-[#348DE1] hover:bg-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-[16px] font-bold text-sm transition-all flex items-center gap-2"
                            >
                                {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
