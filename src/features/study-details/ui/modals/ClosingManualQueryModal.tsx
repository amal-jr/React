'use client';

import { useState, useEffect } from 'react';
import { X, Trash2, Plus, Loader2 } from 'lucide-react';
import { useAuth } from 'react-oidc-context';
import { ENDPOINTS } from '@/core/endpoints';

interface Query {
    id?: string;
    name: string;
    comments: boolean;
}

interface ClosingManualQueryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
}

const QUERY_TYPE = 1;

export default function ClosingManualQueryModal({ isOpen, onClose, onSave }: ClosingManualQueryModalProps) {
    const auth = useAuth();
    const [queries, setQueries] = useState<Query[]>([]);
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
        const fetchQueries = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const res = await fetch(ENDPOINTS.studySettings.getAllReasonQuery(QUERY_TYPE), { headers });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();
                const data: any[] = json.data ?? json;
                setQueries(
                    Array.isArray(data)
                        ? data.map(q => ({ id: q.id, name: q.name ?? '', comments: q.comments ?? false }))
                        : []
                );
            } catch (err) {
                setError('Failed to load queries');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchQueries();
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
                setError('Failed to delete query');
                console.error(err);
                return;
            }
        }
        setQueries(prev => prev.filter((_, i) => i !== index));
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
            setError('Failed to save queries');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-[550px] bg-[#242A35] border border-[#364153] rounded-[24px] shadow-[0px_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden">
                <div className="flex items-center justify-between p-6 pb-2">
                    <h2 className="text-[20px] font-bold text-[#DEDEDE]">Reason for Closing Queries</h2>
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
                            <div className="grid grid-cols-[1fr_60px] gap-4 px-2">
                                <span className="text-[13px] font-semibold text-[#909090]">Name</span>
                                <span className="text-[13px] font-semibold text-[#909090] text-right pr-2">Action</span>
                            </div>

                            <div className="max-h-[300px] overflow-y-auto custom-scrollbar flex flex-col gap-2 pr-1">
                                {queries.length === 0 && (
                                    <p className="text-center text-[13px] text-[#909090] py-10">No queries yet.</p>
                                )}
                                {queries.map((query, index) => (
                                    <div key={index} className="grid grid-cols-[1fr_60px] gap-4 items-center">
                                        <div className="bg-[#364153] rounded-[16px] px-5 py-3 border border-transparent focus-within:border-[#348DE1]/50">
                                            <input
                                                value={query.name}
                                                onChange={e => setQueries(prev => prev.map((q, i) => i === index ? { ...q, name: e.target.value } : q))}
                                                className="w-full bg-transparent border-none outline-none text-[14px] font-medium text-white placeholder:text-gray-500"
                                                placeholder="Query name"
                                            />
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

                    <div className="flex justify-end gap-3 pt-2">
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
    );
}
