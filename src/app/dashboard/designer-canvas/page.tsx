'use client';

import React, { useState, useRef, useCallback } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────
type FieldType = 'heading' | 'paragraph' | 'textarea' | 'dropdown' | 'checkbox' | 'radio' | 'button';
type TextAlign = 'left' | 'center' | 'right';
type FontSize = 'sm' | 'base' | 'lg' | 'xl' | '2xl';

interface FieldStyle {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikethrough?: boolean;
    color?: string;
    opacity?: number;
    align?: TextAlign;
    fontSize?: FontSize;
    link?: string;
}

interface FormField {
    id: string;
    type: FieldType;
    label: string;
    x: number;
    y: number;
    width: number;
    height: number;
    required?: boolean;
    options?: string[];
    placeholder?: string;
    style?: FieldStyle;
}

// ─── Field Palette Config ─────────────────────────────────────────────────────
const FIELD_TYPES: { type: FieldType; label: string }[] = [
    { type: 'heading', label: 'Heading' },
    { type: 'paragraph', label: 'Paragraph' },
    { type: 'textarea', label: 'Text area' },
    { type: 'dropdown', label: 'Dropdown' },
    { type: 'checkbox', label: 'Checkbox' },
    { type: 'radio', label: 'Radio button' },
    { type: 'button', label: 'Button' },
];

// ─── Palette Item Hover Preview ───────────────────────────────────────────────
const FieldPreview = ({ type }: { type: FieldType }) => {
    switch (type) {
        case 'heading':
            return (
                <div className="flex flex-col gap-1">
                    <div className="h-2 w-24 bg-slate-700 rounded" />
                    <div className="h-1.5 w-16 bg-slate-300 rounded" />
                </div>
            );
        case 'paragraph':
            return (
                <div className="flex flex-col gap-1">
                    <div className="h-1.5 w-28 bg-slate-300 rounded" />
                    <div className="h-1.5 w-24 bg-slate-200 rounded" />
                    <div className="h-1.5 w-20 bg-slate-200 rounded" />
                </div>
            );
        case 'textarea':
            return (
                <div className="flex flex-col gap-1 w-full">
                    <div className="h-1.5 w-12 bg-slate-400 rounded" />
                    <div className="w-full h-12 rounded border border-slate-200 bg-white p-1.5 flex flex-col gap-1">
                        <div className="h-1 w-16 bg-slate-200 rounded" />
                        <div className="h-1 w-12 bg-slate-100 rounded" />
                    </div>
                </div>
            );
        case 'dropdown':
            return (
                <div className="flex flex-col gap-1 w-full">
                    <div className="h-1.5 w-12 bg-slate-400 rounded" />
                    <div className="w-full h-7 rounded border border-slate-200 bg-white px-2 flex items-center justify-between">
                        <div className="h-1.5 w-10 bg-slate-200 rounded" />
                        <svg width="8" height="5" viewBox="0 0 8 5" fill="none"><path d="M1 1l3 3 3-3" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" /></svg>
                    </div>
                </div>
            );
        case 'checkbox':
            return (
                <div className="flex flex-col gap-1.5">
                    {['Option A', 'Option B'].map((o, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                            <div className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center flex-shrink-0 ${i === 0 ? 'border-slate-600 bg-slate-600' : 'border-slate-300 bg-white'}`}>
                                {i === 0 && <svg width="7" height="5" viewBox="0 0 7 5" fill="none"><path d="M1 2.5l1.5 1.5L6 1" stroke="white" strokeWidth="1.2" strokeLinecap="round" /></svg>}
                            </div>
                            <div className="h-1.5 w-10 bg-slate-300 rounded" />
                        </div>
                    ))}
                </div>
            );
        case 'radio':
            return (
                <div className="flex flex-col gap-1.5">
                    {[true, false, false].map((checked, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                            <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${checked ? 'border-slate-600' : 'border-slate-300'}`}>
                                {checked && <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />}
                            </div>
                            <div className="h-1.5 w-10 bg-slate-300 rounded" />
                        </div>
                    ))}
                </div>
            );
        case 'button':
            return (
                <div className="px-3 py-1.5 rounded-md bg-slate-700 inline-flex items-center justify-center">
                    <div className="h-1.5 w-10 bg-white/70 rounded" />
                </div>
            );
    }
};

const FONT_SIZES: FontSize[] = ['sm', 'base', 'lg', 'xl', '2xl'];
const FONT_SIZE_LABELS: Record<FontSize, string> = { sm: 'Small', base: 'Normal', lg: 'Large', xl: 'X-Large', '2xl': 'XX-Large' };
const FONT_SIZE_MAP: Record<FontSize, string> = { sm: '12px', base: '14px', lg: '18px', xl: '22px', '2xl': '28px' };

// ─── Drag Handle Icon ─────────────────────────────────────────────────────────
const DragHandle = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0 text-slate-400">
        <circle cx="4" cy="3" r="1.2" fill="currentColor" />
        <circle cx="10" cy="3" r="1.2" fill="currentColor" />
        <circle cx="4" cy="7" r="1.2" fill="currentColor" />
        <circle cx="10" cy="7" r="1.2" fill="currentColor" />
        <circle cx="4" cy="11" r="1.2" fill="currentColor" />
        <circle cx="10" cy="11" r="1.2" fill="currentColor" />
    </svg>
);

// ─── Canvas Field ─────────────────────────────────────────────────────────────
const CanvasField = ({
    field,
    isSelected,
    onSelect,
    onMoveMouseDown,
    onResizeMouseDown,
}: {
    field: FormField;
    isSelected: boolean;
    onSelect: () => void;
    onMoveMouseDown: (e: React.MouseEvent) => void;
    onResizeMouseDown: (e: React.MouseEvent, dir: string) => void;
}) => {
    const s = field.style ?? {};
    const textStyle: React.CSSProperties = {
        fontWeight: s.bold ? 700 : undefined,
        fontStyle: s.italic ? 'italic' : undefined,
        textDecoration: [s.underline && 'underline', s.strikethrough && 'line-through'].filter(Boolean).join(' ') || undefined,
        color: s.color ?? '#1e293b',
        fontSize: FONT_SIZE_MAP[s.fontSize ?? 'base'],
        textAlign: s.align ?? 'left',
        opacity: s.opacity !== undefined ? s.opacity / 100 : 1,
    };

    const renderContent = () => {
        switch (field.type) {
            case 'heading':
                return <p style={{ ...textStyle, fontWeight: s.bold ? 700 : 600, fontSize: FONT_SIZE_MAP[s.fontSize ?? 'xl'] }}>{field.label}</p>;
            case 'paragraph':
                return <p style={textStyle} className="leading-relaxed">{field.placeholder || 'Paragraph text…'}</p>;
            case 'textarea':
                return (
                    <div className="flex flex-col gap-1 w-full">
                        <span className="text-xs font-semibold text-slate-600">{field.label}</span>
                        <div className="w-full flex-1 min-h-[48px] rounded border border-slate-200 bg-white px-2 py-1.5">
                            <span className="text-slate-300 text-xs">{field.placeholder || 'Enter text…'}</span>
                        </div>
                    </div>
                );
            case 'dropdown':
                return (
                    <div className="flex flex-col gap-1 w-full">
                        <span className="text-xs font-semibold text-slate-600">{field.label}</span>
                        <div className="w-full h-8 rounded border border-slate-200 bg-white px-2 flex items-center justify-between">
                            <span className="text-slate-300 text-xs">Select…</span>
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" /></svg>
                        </div>
                    </div>
                );
            case 'checkbox':
                return (
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-slate-300 bg-white flex-shrink-0" />
                        <span style={textStyle}>{field.label}</span>
                    </div>
                );
            case 'radio':
                return (
                    <div className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold text-slate-600">{field.label}</span>
                        {(field.options || ['Option 1', 'Option 2']).slice(0, 3).map((opt, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-full border-2 border-slate-300 bg-white flex-shrink-0" />
                                <span className="text-slate-500 text-xs">{opt}</span>
                            </div>
                        ))}
                    </div>
                );
            case 'button':
                return (
                    <div className="px-4 py-2 rounded-md bg-slate-700 inline-flex items-center justify-center" style={{ opacity: (s.opacity ?? 100) / 100 }}>
                        <span className="text-white text-sm font-medium" style={textStyle}>{field.label}</span>
                    </div>
                );
        }
    };

    return (
        <div
            onClick={(e) => { e.stopPropagation(); onSelect(); }}
            className={`absolute flex flex-col p-3 rounded-lg cursor-move select-none transition-shadow ${isSelected
                ? 'ring-2 ring-blue-500 shadow-lg'
                : 'border border-transparent hover:border-blue-300 hover:shadow-md'
                } bg-white/90`}
            style={{ left: field.x, top: field.y, width: field.width, minHeight: field.height }}
            onMouseDown={(e) => { e.stopPropagation(); onMoveMouseDown(e); }}
        >
            {/* Top drag handle */}
            {isSelected && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white border border-slate-200 rounded px-1.5 py-0.5 shadow-sm cursor-move">
                    <DragHandle />
                </div>
            )}

            {renderContent()}

            {/* Resize handles — only when selected */}
            {isSelected && (
                <>
                    {/* Right edge */}
                    <div
                        className="absolute top-0 right-0 h-full w-2 cursor-ew-resize flex items-center justify-center"
                        onMouseDown={(e) => { e.stopPropagation(); onResizeMouseDown(e, 'e'); }}
                    >
                        <div className="w-1.5 h-8 rounded-full bg-blue-500/60" />
                    </div>
                    {/* Bottom edge */}
                    <div
                        className="absolute bottom-0 left-0 w-full h-2 cursor-ns-resize flex items-center justify-center"
                        onMouseDown={(e) => { e.stopPropagation(); onResizeMouseDown(e, 's'); }}
                    >
                        <div className="w-8 h-1.5 rounded-full bg-blue-500/60" />
                    </div>
                    {/* Bottom-right corner */}
                    <div
                        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-center justify-center"
                        onMouseDown={(e) => { e.stopPropagation(); onResizeMouseDown(e, 'se'); }}
                    >
                        <div className="w-2.5 h-2.5 rounded-sm bg-blue-500 shadow" />
                    </div>
                </>
            )}
        </div>
    );
};

// ─── Properties Panel ─────────────────────────────────────────────────────────
const PropertiesPanel = ({
    field,
    onUpdate,
    onDelete,
}: {
    field: FormField;
    onUpdate: (updates: Partial<FormField>) => void;
    onDelete: () => void;
}) => {
    const s = field.style ?? {};
    const setStyle = (updates: Partial<FieldStyle>) => onUpdate({ style: { ...s, ...updates } });

    const AlignBtn = ({ align, icon }: { align: TextAlign; icon: React.ReactNode }) => (
        <button
            onClick={() => setStyle({ align })}
            className={`w-8 h-8 flex items-center justify-center rounded border transition-colors ${s.align === align ? 'bg-blue-100 border-blue-400 text-blue-600' : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
        >
            {icon}
        </button>
    );

    const StyleBtn = ({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) => (
        <button
            onClick={onClick}
            className={`w-8 h-8 flex items-center justify-center rounded border text-sm font-semibold transition-colors ${active ? 'bg-blue-100 border-blue-400 text-blue-600' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
        >
            {children}
        </button>
    );

    const showTextProps = ['heading', 'paragraph', 'checkbox', 'button'].includes(field.type);
    const showOptions = ['dropdown', 'radio', 'checkbox'].includes(field.type);
    const showPlaceholder = ['paragraph', 'textarea'].includes(field.type);
    const showRequired = !['heading', 'paragraph', 'button'].includes(field.type);

    return (
        <div className="flex flex-col h-full">
            <div className="p-5 border-b border-slate-100">
                <p className="text-slate-800 text-sm font-bold">Text Properties</p>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-5">
                {/* Label */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">Label</label>
                    <input
                        value={field.label}
                        onChange={e => onUpdate({ label: e.target.value })}
                        className="w-full h-8 px-2.5 text-xs text-slate-700 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-400"
                    />
                </div>

                {showPlaceholder && (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500">Placeholder</label>
                        <input
                            value={field.placeholder || ''}
                            onChange={e => onUpdate({ placeholder: e.target.value })}
                            className="w-full h-8 px-2.5 text-xs text-slate-700 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-400"
                        />
                    </div>
                )}

                {/* Size */}
                {showTextProps && (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500">Size:</label>
                        <div className="relative">
                            <select
                                value={s.fontSize ?? 'base'}
                                onChange={e => setStyle({ fontSize: e.target.value as FontSize })}
                                className="w-full h-8 px-2 text-xs text-slate-700 border border-slate-200 rounded-lg appearance-none focus:outline-none focus:ring-1 focus:ring-slate-400 bg-white"
                            >
                                {FONT_SIZES.map(fs => (
                                    <option key={fs} value={fs}>{FONT_SIZE_LABELS[fs]}</option>
                                ))}
                            </select>
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">Aa ↓</span>
                        </div>
                    </div>
                )}

                {/* Alignment */}
                {showTextProps && (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500">Alignment:</label>
                        <div className="flex items-center gap-1">
                            <AlignBtn align="left" icon={
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 3h12M1 7h8M1 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                            } />
                            <AlignBtn align="center" icon={
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 3h12M3 7h8M2 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                            } />
                            <AlignBtn align="right" icon={
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 3h12M5 7h8M3 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                            } />
                        </div>
                    </div>
                )}

                {/* Style */}
                {showTextProps && (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500">Style:</label>
                        <div className="flex items-center gap-1 flex-wrap">
                            <StyleBtn active={!s.bold && !s.italic && !s.underline && !s.strikethrough} onClick={() => setStyle({ bold: false, italic: false, underline: false, strikethrough: false })}>T</StyleBtn>
                            <StyleBtn active={s.bold} onClick={() => setStyle({ bold: !s.bold })}><b>B</b></StyleBtn>
                            <StyleBtn active={s.italic} onClick={() => setStyle({ italic: !s.italic })}><i>I</i></StyleBtn>
                            <StyleBtn active={s.underline} onClick={() => setStyle({ underline: !s.underline })}><u>U</u></StyleBtn>
                            <StyleBtn active={s.strikethrough} onClick={() => setStyle({ strikethrough: !s.strikethrough })}><s>S</s></StyleBtn>
                        </div>
                    </div>
                )}

                {/* Font Colour */}
                {showTextProps && (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500">Font Colour:</label>
                        <div className="flex items-center gap-2">
                            <label className="relative cursor-pointer">
                                <div
                                    className="w-8 h-8 rounded-full border-2 border-white shadow-md ring-1 ring-slate-200"
                                    style={{ background: s.color ?? '#1e293b' }}
                                />
                                <input
                                    type="color"
                                    value={s.color ?? '#1e293b'}
                                    onChange={e => setStyle({ color: e.target.value })}
                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                />
                            </label>
                            <span className="text-xs text-slate-400 font-mono">{s.color ?? '#1e293b'}</span>
                        </div>
                    </div>
                )}

                {/* Opacity */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">Opacity:</label>
                    <div className="flex items-center gap-1.5">
                        <input
                            type="number"
                            min={0} max={100}
                            value={s.opacity ?? 100}
                            onChange={e => setStyle({ opacity: Math.min(100, Math.max(0, Number(e.target.value))) })}
                            className="flex-1 h-8 px-2.5 text-xs text-slate-700 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-400"
                        />
                        <span className="text-xs text-slate-400 font-semibold">%</span>
                    </div>
                </div>

                {/* Link */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-500">Link:</label>
                    <input
                        type="url"
                        placeholder="Paste URL here"
                        value={s.link ?? ''}
                        onChange={e => setStyle({ link: e.target.value })}
                        className="w-full h-8 px-2.5 text-xs text-slate-700 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-400"
                    />
                </div>

                {/* Required toggle */}
                {showRequired && (
                    <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-slate-500">Required</label>
                        <button
                            onClick={() => onUpdate({ required: !field.required })}
                            className={`relative w-9 h-5 rounded-full transition-colors ${field.required ? 'bg-slate-700' : 'bg-slate-200'}`}
                        >
                            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${field.required ? 'left-4' : 'left-0.5'}`} />
                        </button>
                    </div>
                )}

                {/* Options */}
                {showOptions && (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500">Options (one per line)</label>
                        <textarea
                            rows={4}
                            value={(field.options || []).join('\n')}
                            onChange={e => onUpdate({ options: e.target.value.split('\n') })}
                            className="w-full px-2.5 py-1.5 text-xs text-slate-700 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-400 resize-none"
                            placeholder={"Option 1\nOption 2\nOption 3"}
                        />
                    </div>
                )}
            </div>

            {/* Delete */}
            <div className="p-5 border-t border-slate-100">
                <button
                    onClick={onDelete}
                    className="w-full text-center text-xs text-slate-400 hover:text-red-500 transition-colors font-medium py-1"
                >
                    Delete this field
                </button>
            </div>
        </div>
    );
};

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function DesignerCanvasPage() {
    const [fields, setFields] = useState<FormField[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const canvasRef = useRef<HTMLDivElement>(null);

    const selectedField = fields.find(f => f.id === selectedId) ?? null;

    // ── Move field ───────────────────────────────────────────────────────────
    const handleMoveMouseDown = useCallback((e: React.MouseEvent, fieldId: string) => {
        e.preventDefault();
        const field = fields.find(f => f.id === fieldId);
        if (!field) return;
        const startX = e.clientX, startY = e.clientY;
        const origX = field.x, origY = field.y;

        const onMove = (ev: MouseEvent) => {
            setFields(prev => prev.map(f =>
                f.id === fieldId
                    ? { ...f, x: Math.max(0, origX + ev.clientX - startX), y: Math.max(0, origY + ev.clientY - startY) }
                    : f
            ));
        };
        const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    }, [fields]);

    // ── Resize field ─────────────────────────────────────────────────────────
    const handleResizeMouseDown = useCallback((e: React.MouseEvent, fieldId: string, dir: string) => {
        e.preventDefault();
        e.stopPropagation();
        const field = fields.find(f => f.id === fieldId);
        if (!field) return;
        const startX = e.clientX, startY = e.clientY;
        const origW = field.width, origH = field.height;

        const onMove = (ev: MouseEvent) => {
            const dx = ev.clientX - startX;
            const dy = ev.clientY - startY;
            setFields(prev => prev.map(f => {
                if (f.id !== fieldId) return f;
                const newW = dir.includes('e') ? Math.max(100, origW + dx) : f.width;
                const newH = dir.includes('s') ? Math.max(40, origH + dy) : f.height;
                return { ...f, width: newW, height: newH };
            }));
        };
        const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    }, [fields]);

    // ── Drop from palette ────────────────────────────────────────────────────
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('fieldType') as FieldType;
        if (!type) return;
        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = Math.max(0, e.clientX - rect.left - 120);
        const y = Math.max(0, e.clientY - rect.top - 30);
        const id = Date.now().toString();
        const config = FIELD_TYPES.find(f => f.type === type)!;
        const sizeDefaults: Record<FieldType, { width: number; height: number }> = {
            heading: { width: 280, height: 48 },
            paragraph: { width: 320, height: 56 },
            textarea: { width: 280, height: 96 },
            dropdown: { width: 240, height: 68 },
            checkbox: { width: 200, height: 40 },
            radio: { width: 220, height: 80 },
            button: { width: 140, height: 48 },
        };
        const { width, height } = sizeDefaults[type];
        setFields(prev => [...prev, {
            id, type, label: config.label, x, y, width, height,
            options: (type === 'dropdown' || type === 'radio') ? ['Option 1', 'Option 2'] : undefined,
            style: {},
        }]);
        setSelectedId(id);
    };

    const deleteSelected = () => {
        if (!selectedId) return;
        setFields(prev => prev.filter(f => f.id !== selectedId));
        setSelectedId(null);
    };

    const updateField = (updates: Partial<FormField>) => {
        setFields(prev => prev.map(f => f.id === selectedId ? { ...f, ...updates } : f));
    };

    return (
        <div className="h-screen flex flex-col bg-white overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>

            {/* ── Top Bar ─────────────────────────────────────────────────────── */}
            <header className="h-14 border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0 bg-white z-10">
                <h1 className="text-slate-800 text-lg font-bold">Designer Canvas</h1>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => window.close()}
                        className="h-9 px-5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button className="h-9 px-5 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-2 transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <polyline points="17 21 17 13 7 13 7 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <polyline points="7 3 7 8 15 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Save Changes
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">

                {/* ── Left Palette ─────────────────────────────────────────────── */}
                <aside className="w-[210px] border-r border-slate-200 bg-white flex flex-col flex-shrink-0 overflow-y-auto p-5 gap-4">
                    <div>
                        <p className="text-slate-800 text-sm font-bold mb-0.5">Add fields</p>
                        <p className="text-slate-400 text-xs leading-snug">Click and drag the fields to the form area</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        {FIELD_TYPES.map(ft => (
                            <div
                                key={ft.type}
                                draggable
                                onDragStart={e => e.dataTransfer.setData('fieldType', ft.type)}
                                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-slate-200 bg-white
                                    hover:border-slate-400 hover:shadow-md hover:-translate-y-1 hover:bg-slate-50
                                    cursor-grab active:cursor-grabbing transition-all duration-150 ease-out"
                            >
                                <DragHandle />
                                <span className="text-slate-700 text-sm font-medium">{ft.label}</span>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* ── Canvas ───────────────────────────────────────────────────── */}
                <main
                    className="flex-1 overflow-auto relative"
                    style={{
                        background: '#f1f5f9',
                        backgroundImage: 'radial-gradient(circle, #cbd5e1 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}
                    onClick={() => setSelectedId(null)}
                    onDragOver={e => e.preventDefault()}
                    onDrop={handleDrop}
                >
                    <div ref={canvasRef} className="relative w-full h-full min-h-[600px]">
                        {fields.length === 0 && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-slate-300">
                                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <p className="text-slate-400 text-sm font-medium">Drag fields here to build your form</p>
                            </div>
                        )}

                        {fields.map(field => (
                            <CanvasField
                                key={field.id}
                                field={field}
                                isSelected={selectedId === field.id}
                                onSelect={() => setSelectedId(field.id)}
                                onMoveMouseDown={e => handleMoveMouseDown(e, field.id)}
                                onResizeMouseDown={(e, dir) => handleResizeMouseDown(e, field.id, dir)}
                            />
                        ))}
                    </div>
                </main>

                {/* ── Right Properties Panel ───────────────────────────────────── */}
                <aside className="w-[230px] border-l border-slate-200 bg-white flex flex-col flex-shrink-0 overflow-hidden">
                    {selectedField ? (
                        <PropertiesPanel
                            field={selectedField}
                            onUpdate={updateField}
                            onDelete={deleteSelected}
                        />
                    ) : (
                        <>
                            <div className="p-5 border-b border-slate-100">
                                <p className="text-slate-800 text-sm font-bold">Field Properties</p>
                            </div>
                            <div className="flex flex-col items-center justify-center flex-1 p-6 text-center">
                                <p className="text-slate-400 text-xs leading-snug">Click on a field to change properties</p>
                            </div>
                        </>
                    )}
                </aside>
            </div>
        </div>
    );
}
