'use client';

import { useState } from 'react';
import { Edit2, Trash2, MoreVertical } from 'lucide-react';
import { VisitDetail } from '@/features/dashboard';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';

interface FormEntry {
    id: string;
    name: string;
    type: 'form' | 'log';
    allowMultipleSubjectDataEntry: boolean;
    allowRepeat: boolean;
    noOfFormsMin: boolean;
    noOfFormsMax: boolean;
    labelFormat: boolean;
    allowDataEntryUserToChangeLabel: boolean;
}

/* ─── Tick ─────────────────────────────────────────────────────── */
function TickIcon() {
    return (
        <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0"
            style={{ background: 'rgba(19,178,104,0.15)', outline: '1px rgba(19,178,104,0.15) solid' }}>
            <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                <path d="M1 4L4 7L10 1" stroke="#13B268" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
}

/* ─── Dots ─────────────────────────────────────────────────────── */
function DotsIcon() {
    return (
        <div className="flex items-center gap-[3px] shrink-0">
            <div className="w-[3px] h-[3px] rounded-full bg-[#597A99]" />
            <div className="w-[3px] h-[3px] rounded-full bg-[#597A99]" />
            <div className="w-[3px] h-[3px] rounded-full bg-[#597A99]" />
        </div>
    );
}

/* ─── Form type icon ───────────────────────────────────────────── */
function FormIcon({ type }: { type: 'form' | 'log' }) {
    if (type === 'log') {
        return (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
                <rect x="1" y="1" width="7" height="7" rx="1.5" fill="#348DE1" opacity="0.8" />
                <rect x="10" y="1" width="7" height="7" rx="1.5" fill="#348DE1" opacity="0.8" />
                <rect x="1" y="10" width="7" height="7" rx="1.5" fill="#348DE1" opacity="0.8" />
                <rect x="10" y="10" width="7" height="7" rx="1.5" fill="#348DE1" opacity="0.8" />
            </svg>
        );
    }
    return (
        <svg width="16" height="18" viewBox="0 0 16 18" fill="none" className="shrink-0">
            <path d="M2 1h9l4 4v12a1 1 0 01-1 1H2a1 1 0 01-1-1V2a1 1 0 011-1z" fill="#348DE1" opacity="0.9" />
            <path d="M11 1v4h4" stroke="#0A0E1B" strokeWidth="1.2" fill="none" />
        </svg>
    );
}

/* ─── Cell ─────────────────────────────────────────────────────── */
function Cell({ value }: { value: boolean }) {
    return (
        <div className="flex-1 flex items-center py-1">
            {value ? <TickIcon /> : <DotsIcon />}
        </div>
    );
}

/* ─── Sortable Form Row ────────────────────────────────────────── */
function SortableFormRow({ form, onDelete }: { form: FormEntry; onDelete: (id: string) => void }) {
    const { setNodeRef, transform, transition, isDragging } = useSortable({ id: form.id });
    const [showMenu, setShowMenu] = useState(false);

    return (
        <div
            ref={setNodeRef}
            style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }}
            className="flex items-center px-5 py-3 border-b border-[#EDF2F7] dark:border-[#14233D] last:border-b-0"
        >
            {/* Form name – 220px */}
            <div className="flex items-center gap-2 shrink-0" style={{ width: 220 }}>
                <FormIcon type={form.type} />
                <span className="text-[14px] font-bold text-[#348DE1] leading-[16px] truncate">{form.name}</span>
            </div>

            <Cell value={form.allowMultipleSubjectDataEntry} />
            <Cell value={form.allowRepeat} />
            <Cell value={form.noOfFormsMin} />
            <Cell value={form.noOfFormsMax} />
            <Cell value={form.labelFormat} />
            <Cell value={form.allowDataEntryUserToChangeLabel} />

            {/* 3-dot */}
            <div className="w-[50px] flex justify-end relative shrink-0" onPointerDown={e => e.stopPropagation()}>
                <button
                    onClick={e => { e.stopPropagation(); setShowMenu(p => !p); }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#637381] dark:text-[#909090] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                    <MoreVertical className="w-4 h-4" />
                </button>
                {showMenu && (
                    <>
                        <div className="fixed inset-0 z-[10]" onClick={e => { e.stopPropagation(); setShowMenu(false); }} />
                        <div className="absolute right-0 top-9 w-32 bg-white dark:bg-[#1C2130] rounded-xl shadow-xl border border-[#DDE3EE] dark:border-white/5 z-[20] overflow-hidden">
                            <button
                                onClick={e => { e.stopPropagation(); setShowMenu(false); }}
                                className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-[#242A35] dark:text-[#DEDEDE] hover:bg-black/5 dark:hover:bg-white/5"
                            >
                                <Edit2 className="w-3.5 h-3.5 text-[#348DE1]" /> Edit
                            </button>
                            <button
                                onClick={e => { e.stopPropagation(); onDelete(form.id); setShowMenu(false); }}
                                className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-red-500 dark:text-red-400 hover:bg-red-500/5"
                            >
                                <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

/* ─── VisitRow ─────────────────────────────────────────────────── */
interface VisitRowProps {
    visit: VisitDetail;
    index: number;
    onEdit: (visit: VisitDetail) => void;
    onDelete: (id: string) => void;
}

const COLUMN_HEADERS = [
    'Allow Multiple\nSubject\nData Entry',
    'Allow\nRepeat',
    'No. of Forms\nMin.',
    'No. of Forms\nMax.',
    'Label\nFormat',
    'Allow Data\nEntryUser to\nChange Label',
];

export default function VisitRow({ visit, index, onEdit, onDelete }: VisitRowProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showVisitMenu, setShowVisitMenu] = useState(false);
    const [forms, setForms] = useState<FormEntry[]>([
        { id: `${visit.id}-f1`, name: 'Basic Checkup',            type: 'form', allowMultipleSubjectDataEntry: true,  allowRepeat: false, noOfFormsMin: false, noOfFormsMax: false, labelFormat: false, allowDataEntryUserToChangeLabel: false },
        { id: `${visit.id}-f2`, name: 'Baseline Day 1',            type: 'form', allowMultipleSubjectDataEntry: false, allowRepeat: false, noOfFormsMin: false, noOfFormsMax: true,  labelFormat: false, allowDataEntryUserToChangeLabel: false },
        { id: `${visit.id}-f3`, name: 'Scanning Report (Month 1)', type: 'log',  allowMultipleSubjectDataEntry: false, allowRepeat: false, noOfFormsMin: false, noOfFormsMax: false, labelFormat: true,  allowDataEntryUserToChangeLabel: false },
        { id: `${visit.id}-f4`, name: 'Scanning Report (Month 2)', type: 'log',  allowMultipleSubjectDataEntry: true,  allowRepeat: false, noOfFormsMin: false, noOfFormsMax: false, labelFormat: false, allowDataEntryUserToChangeLabel: false },
    ]);

    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: visit.id });
    const formSensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

    const handleFormDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            setForms(prev => arrayMove(prev,
                prev.findIndex(f => f.id === active.id),
                prev.findIndex(f => f.id === over.id)
            ));
        }
    };

    return (
        <div
            ref={setNodeRef}
            style={{
                transform: CSS.Transform.toString(transform),
                transition,
                opacity: isDragging ? 0.5 : 1,
            }}
            className="rounded-[20px] bg-[#F8FAFC] dark:bg-[#14233D] border border-[#DDE3EE] dark:border-[#192A46]"
        >
            {/* ── Visit header row ── */}
            <div className="flex items-center gap-3 px-5 py-3 select-none">
                {/* Drag handle */}
                <button
                    {...attributes}
                    {...listeners}
                    className="text-[#637381] dark:text-[#B9B9B9] hover:text-[#242A35] dark:hover:text-white transition-colors cursor-grab active:cursor-grabbing shrink-0"
                >
                    <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                        <rect y="0"  width="14" height="2" rx="1" fill="currentColor" />
                        <rect y="5"  width="14" height="2" rx="1" fill="currentColor" />
                        <rect y="10" width="14" height="2" rx="1" fill="currentColor" />
                    </svg>
                </button>

                {/* Number badge */}
                <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(52,141,225,0.15)', outline: '1px rgba(52,141,225,0.2) solid' }}
                >
                    <span className="text-[13px] font-semibold text-[#348DE1] leading-none">{index + 1}</span>
                </div>

                {/* Visit name */}
                <span className="flex-1 text-[16px] font-medium text-[#242A35] dark:text-[#DEDEDE] leading-[18px] truncate">
                    {visit.visitName}
                </span>

                {/* Total Forms pill */}
                <div
                    className="h-[30px] px-2.5 rounded-[12px] flex items-center gap-1.5 shrink-0"
                    style={{ background: 'rgba(52,141,225,0.08)' }}
                >
                    <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
                        <path d="M1 2h14M1 7h10M1 12h7" stroke="#597A99" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span className="text-[13px] font-semibold text-[#637381] dark:text-[#909090]">
                        {isExpanded ? 'Total ' : ''}Forms: {forms.length}
                    </span>
                </div>

                {/* View/Hide Forms button */}
                <button
                    onClick={() => setIsExpanded(p => !p)}
                    className="h-[30px] px-3 rounded-[10px] border border-[#348DE1]/30 flex items-center text-[13px] font-semibold text-[#348DE1] hover:bg-[#348DE1]/5 transition-colors shrink-0"
                >
                    {isExpanded ? 'Hide Forms' : 'View Forms'}
                </button>

                {/* 3-dot menu */}
                <div className="relative shrink-0" onPointerDown={e => e.stopPropagation()}>
                    <button
                        onClick={e => { e.stopPropagation(); setShowVisitMenu(p => !p); }}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#637381] dark:text-[#747474] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                        <MoreVertical className="w-4 h-4" />
                    </button>
                    {showVisitMenu && (
                        <>
                            <div className="fixed inset-0 z-[10]" onClick={e => { e.stopPropagation(); setShowVisitMenu(false); }} />
                            <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-[#1C2130] rounded-xl shadow-xl border border-[#DDE3EE] dark:border-white/5 z-[20] overflow-hidden">
                                <button
                                    onClick={e => { e.stopPropagation(); onEdit(visit); setShowVisitMenu(false); }}
                                    className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-[#242A35] dark:text-[#DEDEDE] hover:bg-black/5 dark:hover:bg-white/5"
                                >
                                    <Edit2 className="w-3.5 h-3.5 text-[#348DE1]" /> Edit
                                </button>
                                <button
                                    onClick={e => { e.stopPropagation(); onDelete(visit.id); setShowVisitMenu(false); }}
                                    className="w-full h-10 px-4 flex items-center gap-3 text-[13px] font-medium text-red-500 dark:text-red-400 hover:bg-red-500/5"
                                >
                                    <Trash2 className="w-3.5 h-3.5" /> Delete
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* ── Expanded table ── */}
            {isExpanded && (
                <>
                    {/* Column headers */}
                    <div className="flex items-center px-5 py-3 bg-[#EDF2F7] dark:bg-[#101624]">
                        <div className="shrink-0" style={{ width: 220 }}>
                            <span className="text-[13px] font-medium text-[#637381] dark:text-[#909090]">Forms</span>
                        </div>
                        {COLUMN_HEADERS.map(h => (
                            <div key={h} className="flex-1 flex items-start">
                                <span className="text-[13px] font-medium text-[#637381] dark:text-[#909090] leading-[15px] whitespace-pre-line">{h}</span>
                            </div>
                        ))}
                        <div className="shrink-0" style={{ width: 50 }} />
                    </div>

                    {/* Form rows */}
                    <DndContext sensors={formSensors} collisionDetection={closestCenter} onDragEnd={handleFormDragEnd}>
                        <SortableContext items={forms.map(f => f.id)} strategy={verticalListSortingStrategy}>
                            {forms.map(form => (
                                <SortableFormRow
                                    key={form.id}
                                    form={form}
                                    onDelete={id => setForms(prev => prev.filter(f => f.id !== id))}
                                />
                            ))}
                        </SortableContext>
                    </DndContext>

                    {/* Bottom bar */}
                    <div className="h-4 rounded-b-[20px] bg-[#EDF2F7] dark:bg-[#101624]" />
                </>
            )}
        </div>
    );
}
