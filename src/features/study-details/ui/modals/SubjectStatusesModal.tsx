'use client';

import { useState, useEffect } from 'react';
import { X, Check, Trash2, Plus, Loader2 } from 'lucide-react';
import { cn } from '@/core/utils';
import { useAuth } from 'react-oidc-context';
import { ENDPOINTS } from '@/core/endpoints';

interface Status {
    id?: string;
    name: string;
    enrolled: boolean;
    excluded: boolean;
    priority: number;
}

interface SubjectStatusesModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
}

const STATUS_TYPE = 2;

export default function SubjectStatusesModal({ isOpen, onClose, onSave }: SubjectStatusesModalProps) {
    const auth = useAuth();
    const [statuses, setStatuses] = useState<Status[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const token = auth.user?.access_token;
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    useEffect(() => {
        if (!isOpen) return;
        const fetchStatuses = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const res = await fetch(ENDPOINTS.studySettings.getStatusByType(STATUS_TYPE), { headers });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();
                const data: any[] = json.data ?? json;
                setStatuses(
                    Array.isArray(data)
                        ? data.map(s => ({
                            id: s.id,
                            name: s.name ?? '',
                            enrolled: s.enrolled ?? false,
                            excluded: s.excluded ?? false,
                            priority: s.priority ?? 1,
                        }))
                        : []
                );
            } catch (err) {
                setError('Failed to load statuses');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchStatuses();
    }, [isOpen]);

    if (!isOpen) return null;

    const handleAdd = () => {
        setStatuses(prev => [...prev, { name: '', enrolled: false, excluded: false, priority: 1 }]);
    };

    const handleDelete = async (index: number) => {
        const status = statuses[index];
        if (status.id) {
            try {
                const res = await fetch(ENDPOINTS.studySettings.deleteStatus(status.id), {
                    method: 'DELETE',
                    headers,
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
            } catch (err) {
                setError('Failed to delete status');
                console.error(err);
                return;
            }
        }
        setStatuses(prev => prev.filter((_, i) => i !== index));
    };

    const handleChange = (index: number, field: keyof Status, value: any) => {
        setStatuses(prev => prev.map((s, i) => i === index ? { ...s, [field]: value } : s));
    };

    const handleSave = async () => {
        setIsSaving(true);
        setError(null);
        try {
            const payload = {
                statusType: STATUS_TYPE,
                statuses: statuses.map(s => ({
                    ...(s.id ? { id: s.id } : {}),
                    name: s.name,
                    enrolled: s.enrolled,
                    excluded: s.excluded,
                    priority: s.priority,
                })),
            };
            const saveRes = await fetch(ENDPOINTS.studySettings.batchUpdateStatus, {
                method: 'POST',
                headers,
                body: JSON.stringify(payload),
            });
            if (!saveRes.ok) throw new Error(`HTTP ${saveRes.status}`);

            const getRes = await fetch(ENDPOINTS.studySettings.getStatusByType(STATUS_TYPE), { headers });
            if (getRes.ok) {
                const json = await getRes.json();
                const data: any[] = json.data ?? json;
                const refreshed = Array.isArray(data)
                    ? data.map(s => ({
                        id: s.id,
                        name: s.name ?? '',
                        enrolled: s.enrolled ?? false,
                        excluded: s.excluded ?? false,
                        priority: s.priority ?? 1,
                    }))
                    : [];
                setStatuses(refreshed);
                onSave(refreshed);
            } else {
                onSave(statuses);
            }
            onClose();
        } catch (err) {
            setError('Failed to save statuses');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    };

    const Checkbox = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
        <div
            onClick={onChange}
            className={cn(
                'w-[20px] h-[20px] rounded-[5px] border-2 cursor-pointer flex items-center justify-center transition-all',
                checked ? 'bg-[#348DE1] border-[#348DE1]' : 'bg-transparent border-[#3D4A5C]'
            )}
        >
            {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-[680px] bg-[#1E2536] rounded-[20px] shadow-[0px_24px_60px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden">

                {/* Header */}
                <div className="flex items-center justify-between px-7 pt-7 pb-5">
                    <h2 className="text-[20px] font-bold text-white">Subject Statuses</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
                        <X className="w-4 h-4 text-[#909090]" />
                    </button>
                </div>

                {/* Content */}
                <div className="px-7 pb-7 flex flex-col gap-4">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-14 gap-3">
                            <Loader2 className="w-5 h-5 text-[#348DE1] animate-spin" />
                            <span className="text-[13px] text-[#909090]">Loading…</span>
                        </div>
                    ) : (
                        <>
                            {/* Column headers */}
                            <div className="grid grid-cols-[1fr_80px_80px_80px_60px] px-1 gap-2">
                                <span className="text-[13px] font-semibold text-[#909090]">Name</span>
                                <span className="text-[13px] font-semibold text-[#909090] text-center">Enrolled</span>
                                <span className="text-[13px] font-semibold text-[#909090] text-center">Excluded</span>
                                <span className="text-[13px] font-semibold text-[#909090] text-center">Priority</span>
                                <span className="text-[13px] font-semibold text-[#909090] text-center">Action</span>
                            </div>

                            {/* Rows */}
                            <div className="max-h-[320px] overflow-y-auto custom-scrollbar flex flex-col gap-2">
                                {statuses.length === 0 && (
                                    <p className="text-center text-[13px] text-[#909090] py-10">No statuses yet.</p>
                                )}
                                {statuses.map((status, index) => (
                                    <div key={index} className="grid grid-cols-[1fr_80px_80px_80px_60px] items-center gap-2">
                                        <div className="bg-[#151C2C] rounded-[12px] px-4 h-[44px] flex items-center border border-transparent focus-within:border-[#348DE1]/40 transition-colors">
                                            <input
                                                value={status.name}
                                                onChange={e => handleChange(index, 'name', e.target.value)}
                                                className="w-full bg-transparent border-none outline-none text-[14px] text-white placeholder:text-[#4A5568]"
                                                placeholder="Status name"
                                            />
                                        </div>

                                        <div className="flex justify-center">
                                            <Checkbox
                                                checked={status.enrolled}
                                                onChange={() => setStatuses(prev => prev.map((s, i) =>
                                                    i === index ? { ...s, enrolled: !s.enrolled, excluded: !s.enrolled ? false : s.excluded } : s
                                                ))}
                                            />
                                        </div>

                                        <div className="flex justify-center">
                                            <Checkbox
                                                checked={status.excluded}
                                                onChange={() => setStatuses(prev => prev.map((s, i) =>
                                                    i === index ? { ...s, excluded: !s.excluded, enrolled: !s.excluded ? false : s.enrolled } : s
                                                ))}
                                            />
                                        </div>

                                        <div className="flex justify-center">
                                            <div className="bg-[#151C2C] rounded-[10px] w-[52px] h-[36px] flex items-center justify-center border border-transparent focus-within:border-[#348DE1]/40 transition-colors">
                                                <input
                                                    type="number"
                                                    min={1}
                                                    value={status.priority}
                                                    onChange={e => handleChange(index, 'priority', Number(e.target.value))}
                                                    className="w-full bg-transparent border-none outline-none text-[14px] text-white text-center"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex justify-center">
                                            <button
                                                onClick={() => handleDelete(index)}
                                                className="w-8 h-8 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#3D4A5C] hover:text-red-400 transition-all"
                                            >
                                                <Trash2 className="w-[16px] h-[16px]" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {error && <p className="text-[12px] text-red-400 text-center">{error}</p>}

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            onClick={handleAdd}
                            className="h-[42px] px-5 rounded-[12px] border border-[#348DE1]/40 flex items-center gap-2 text-[#348DE1] text-[14px] font-semibold hover:bg-[#348DE1]/10 transition-all"
                        >
                            <Plus className="w-4 h-4" />
                            Add
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isSaving || isLoading}
                            className="h-[42px] px-8 rounded-[12px] bg-[#348DE1] hover:bg-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[14px] font-bold transition-all flex items-center gap-2"
                        >
                            {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
