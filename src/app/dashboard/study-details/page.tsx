'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useSearchParams } from 'next/navigation';
import { useAuth } from 'react-oidc-context';
import {
    Home,
    Users,
    Layers,
    Plus,
    ChevronRight,
    ChevronDown,
    Search,
    X,
    Loader2,
    MapPin,
    Calendar,
} from 'lucide-react';
import { cn } from '@/core/utils';
import DashboardHeader from '@/features/dashboard/ui/DashboardHeader';
import { useQueryClient } from '@tanstack/react-query';
import {
    useSitesByStudyId,
    useSaveSite,
    useUpdateSite,
    useDeleteSite,
    useVisitsByStudyId,
    useSaveVisit,
    useUpdateVisit,
    useDeleteVisit,
    useUpdateVisitOrder,
    SiteDetail,
    VisitDetail,
    dashboardKeys,
} from '@/features/dashboard';

import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';

// ─── Study Details UI Components ─────────────────────────────────────────────
import StatusPill from '@/features/study-details/ui/shared/StatusPill';
import KPICard from '@/features/study-details/ui/shared/KPICard';
import SiteConfigCard from '@/features/study-details/ui/sites/SiteConfigCard';
import AddSiteForm from '@/features/study-details/ui/sites/AddSiteForm';
import VisitRow from '@/features/study-details/ui/visits/VisitRow';
import AddVisitForm from '@/features/study-details/ui/visits/AddVisitForm';
import VisitScheduleRow from '@/features/study-details/ui/visits/VisitScheduleRow';
import GeneralConfiguration from '@/features/study-details/ui/general-configuration/GeneralConfiguration';
import FormWorkspace from '@/features/study-details/ui/form-workspace/FormWorkspace';

// ─── Study Details Domain ─────────────────────────────────────────────────────
import { DESIGN_SUB_ITEMS } from '@/features/study-details/domain/constants';
import { SUBJECTS_DATA, MOCK_SITES_DATA, VISITS_DATA, FORMS_DATA } from '@/features/study-details/domain/mock-data';

// ─── Component ───────────────────────────────────────────────────────────────

function StudyDetailsInnerPage() {
    // API Hooks
    const queryClient = useQueryClient();
    const searchParams = useSearchParams();
    const studyId = searchParams.get('id') || searchParams.get('studyId') || '';
    const auth = useAuth();
    const actorId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = visitsData.findIndex((item) => item.id === active.id);
            const newIndex = visitsData.findIndex((item) => item.id === over.id);

            const newOrder = arrayMove(visitsData, oldIndex, newIndex);
            
            // Optimistic update
            queryClient.setQueryData(dashboardKeys.visits(studyId), newOrder);
            
            // API update
            updateVisitOrderMutation.mutate(newOrder.map(v => v.id));
        }
    };

    const { data: sitesData = [], isLoading: sitesLoading } = useSitesByStudyId(studyId);

    const saveSiteMutation = useSaveSite(studyId);
    const updateSiteMutation = useUpdateSite(studyId);
    const deleteSiteMutation = useDeleteSite(studyId);

    const { data: visitsData = [], isLoading: visitsLoading } = useVisitsByStudyId(studyId);
    const saveVisitMutation = useSaveVisit(studyId);
    const updateVisitMutation = useUpdateVisit(studyId);
    const deleteVisitMutation = useDeleteVisit(studyId);
    const updateVisitOrderMutation = useUpdateVisitOrder(studyId);

    const router = useRouter();
    const pathname = usePathname();
    const { resolvedTheme } = useTheme();

    // Always reads live params from the browser, never from a stale React snapshot
    const liveParams = () => new URLSearchParams(
        typeof window !== 'undefined' ? window.location.search : searchParams.toString()
    );
    const pushParams = (params: URLSearchParams) => router.replace(`${pathname}?${params.toString()}`);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const initialTab = searchParams.get('tab') || 'subjects';
    const [activeSidebarTab, setActiveSidebarTab] = useState(initialTab);
    const [designMenuOpen, setDesignMenuOpen] = useState(false);
    const [isExitModalOpen, setIsExitModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [siteToDelete, setSiteToDelete] = useState<string | null>(null);
    const [sidebarExpanded, setSidebarExpanded] = useState(true);
    const [isLeftSubSidebarOpen, setIsLeftSubSidebarOpen] = useState(true);
    const [isRightSubSidebarOpen, setIsRightSubSidebarOpen] = useState(true);

    // Drill-down State
    const [tableLevel, setTableLevel] = useState<'sites' | 'subjects' | 'visits' | 'forms'>('subjects');

    // Initial state based on current sitesData (might be empty on first render)
    const [activeMiniTab, setActiveMiniTab] = useState('sites');
    const [selectedSites, setSelectedSites] = useState<any[]>([]);
    const [selectedSubject, setSelectedSubject] = useState<any | null>(null);
    const [selectedVisit, setSelectedVisit] = useState<any | null>(null);
    const [selectedForm, setSelectedForm] = useState<any | null>(null);
    const [expandedVisitId, setExpandedVisitId] = useState<string | null>(null);
    const [isAddingSite, setIsAddingSite] = useState(false);
    const [editingSite, setEditingSite] = useState<SiteDetail | null>(null);
    const [isAddingVisit, setIsAddingVisit] = useState(false);
    const [editingVisit, setEditingVisit] = useState<VisitDetail | null>(null);
    const [isEditingGeneral, setIsEditingGeneral] = useState(false);
    const [siteSearchQuery, setSiteSearchQuery] = useState('');
    const [expandedSidebarVisits, setExpandedSidebarVisits] = useState<string[]>(['Screening']);
    const [expandedOpenFormGroups, setExpandedOpenFormGroups] = useState<string[]>(['102-001']);
    const [activeSidebarDropdown, setActiveSidebarDropdown] = useState<'site' | 'subject' | null>(null);
    const [sidebarSearchQuery, setSidebarSearchQuery] = useState('');
    const [sidebarSelectedSite, setSidebarSelectedSite] = useState('All Sites');
    const [openFormsList, setOpenFormsList] = useState(['Screening', 'Baseline (Day 1)', 'Follow-up 1 (Mon...', 'Follow-up 1 (Mon...)']);

    // Restore drill-down state from URL on mount
    useEffect(() => {
        const subjectId = searchParams.get('subject');
        const visitId = searchParams.get('visit');
        const formId = searchParams.get('form');
        if (subjectId) {
            const subject = SUBJECTS_DATA.find(s => s.id === subjectId);
            if (subject) { setSelectedSubject(subject); setTableLevel('visits'); setActiveMiniTab('subjects'); }
        }
        if (visitId) {
            const visit = VISITS_DATA.find(v => v.id === visitId);
            if (visit) { setSelectedVisit(visit); setTableLevel('forms'); }
        }
        if (formId) {
            const form = FORMS_DATA.find(f => f.id === formId) || formId;
            if (form) setSelectedForm(form);
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // Sync table level when sites load
    useEffect(() => {
        if (!sitesLoading && sitesData.length > 0) {
            if (activeSidebarTab === 'subjects') {
                // Always show flat subjects table — no site drill-down required
                setTableLevel('subjects');
                setActiveMiniTab('subjects');
                setSelectedSites([]);
            }
        }
    }, [sitesData, sitesLoading, activeSidebarTab]);

    const handleSaveSite = async (data: Partial<SiteDetail>) => {
        try {
            const sanitizedData = {
                ...data,
                phoneNumber: data.phoneNumber?.replace(/\D/g, '')
            };

            if (editingSite) {
                await updateSiteMutation.mutateAsync({
                    ...editingSite,
                    ...sanitizedData,
                    studyId,
                    actorId
                } as SiteDetail);
            } else {
                await saveSiteMutation.mutateAsync({
                    id: '00000000-0000-0000-0000-000000000000', // Backend generates ID
                    ...sanitizedData,
                    studyId,
                    actorId
                } as SiteDetail);
            }
            setIsAddingSite(false);
            setEditingSite(null);
        } catch (error) {
            console.error('Failed to save site:', error);
        }
    };

    const handleDeleteSite = (id: string) => {
        setSiteToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDeleteSite = async () => {
        if (siteToDelete) {
            try {
                await deleteSiteMutation.mutateAsync(siteToDelete);
            } catch (error) {
                console.error('Failed to delete site:', error);
            } finally {
                setIsDeleteModalOpen(false);
                setSiteToDelete(null);
            }
        }
    };

    const handleEditSite = (site: SiteDetail) => {
        setEditingSite(site);
        setIsAddingSite(true);
    };

    const handleSaveVisit = async (data: Partial<VisitDetail>) => {
        try {
            if (editingVisit) {
                await updateVisitMutation.mutateAsync({
                    ...editingVisit,
                    ...data,
                    studyId,
                    actorId
                } as VisitDetail);
            } else {
                await saveVisitMutation.mutateAsync({
                    id: '00000000-0000-0000-0000-000000000000',
                    ...data,
                    studyId,
                    actorId
                } as VisitDetail);
            }
            setIsAddingVisit(false);
            setEditingVisit(null);
        } catch (error) {
            console.error('Failed to save visit:', error);
        }
    };

    const handleDeleteVisit = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this visit?')) {
            try {
                await deleteVisitMutation.mutateAsync(id);
            } catch (error) {
                console.error('Failed to delete visit:', error);
            }
        }
    };

    const handleEditVisit = (visit: VisitDetail) => {
        setEditingVisit(visit);
        setIsAddingVisit(true);
    };

    const toggleSite = (site: any) => {
        if (site.id === 'all-sites') {
            setSelectedSites([]);
            setTableLevel('sites');
            return;
        }

        setSelectedSites(prev => {
            const exists = prev.find(s => s.id === site.id);
            const newList = exists ? prev.filter(s => s.id !== site.id) : [...prev, site];

            // If we have at least one site selected, we show subjects
            if (newList.length > 0) {
                setTableLevel('subjects');
            } else {
                setTableLevel('sites');
            }

            return newList;
        });
        setSelectedSubject(null);
        setSelectedVisit(null);
    };

    // Effect to collapse sidebar when subject is selected (matching Figma's focused view)
    useEffect(() => {
        if (selectedSubject) {
            setSidebarExpanded(false);
        } else {
            setSidebarExpanded(true);
        }
    }, [selectedSubject]);

    const handleSidebarClick = (id: string, path?: string) => {
        if (path) { router.push(path); return; }
        if (id === 'design') {
            setDesignMenuOpen(prev => !prev);
        } else {
            setActiveSidebarTab(id);
            setIsAddingSite(false);
            setIsEditingGeneral(false);
            if (id !== 'design') setDesignMenuOpen(false);
            // Reset drill-down state whenever navigating away from subjects
            setSelectedSubject(null);
            setSelectedForm(null);
            setSelectedVisit(null);
            if (id === 'subjects') {
                setTableLevel('subjects');
                setActiveMiniTab('subjects');
                setSelectedSites([]);
            }
            // Reflect active tab in URL; always clear drill-down params on any tab change
            const params = liveParams();
            params.set('tab', id);
            params.delete('subject');
            params.delete('visit');
            params.delete('form');
            pushParams(params);
        }
    };



    // URL-synced form selector used by all form entry points
    const handleSelectForm = (formNameOrObj: any) => {
        setSelectedForm(formNameOrObj);
        const formId = typeof formNameOrObj === 'object' ? (formNameOrObj.id || formNameOrObj.name) : formNameOrObj;
        const params = liveParams();
        params.set('form', formId);
        pushParams(params);
    };

    // Calculate dynamic positions/margins
    const sidebarWidth = sidebarExpanded ? 280 : 80;
    const subSidebarWidth = 260;

    const showSubSidebars = activeSidebarTab === 'subjects' && selectedSubject;
    const leftSubSidebarWidth = showSubSidebars && isLeftSubSidebarOpen ? subSidebarWidth : 0;
    const rightSubSidebarWidth = showSubSidebars && isRightSubSidebarOpen ? subSidebarWidth : 0;

    const mainContentLeft = sidebarWidth + leftSubSidebarWidth;
    const mainContentRight = rightSubSidebarWidth;

    const getTableGridClass = () => {
        if (tableLevel === 'subjects') return "grid grid-cols-[150px_1fr_1fr_1fr_30px]";
        if (tableLevel === 'sites') return "grid grid-cols-[1fr_1fr_160px_30px]";
        if (tableLevel === 'forms') return "grid grid-cols-[1fr_200px_100px_30px]";
        return "grid grid-cols-[1fr_1fr_160px_30px]";
    };


    return (
        <div
            className="min-h-screen bg-white dark:bg-[#050713] font-inter flex flex-col transition-colors duration-300 overflow-x-hidden relative"
            style={{
                backgroundImage: mounted && resolvedTheme === 'dark' ? 'url(/images/dashboard/container/image-background.svg)' : 'none',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover'
            }}
        >
            {/* ── Global Top Header ──────────────────────────────── */}
            <div className="fixed top-0 left-0 right-0 z-[110] border-b border-white/20 dark:border-b-0 bg-white/70 dark:bg-bg-muted/80 backdrop-blur-[20px]">
                <DashboardHeader variant="default" showProfile={true} showExtendedIcons={true} />
            </div>

            <div className="flex flex-1 pt-[70px]">

                {/* ════════════════════════════════════════════════════
                    LEFT SIDEBAR (Main)
                ════════════════════════════════════════════════════ */}
                <div
                    className={cn(
                        "fixed left-0 top-[70px] bottom-0 z-[100] overflow-y-auto scrollbar-hide flex flex-col border-r border-[#DDE3EE] dark:border-r-0 transition-all duration-300",
                        sidebarExpanded ? "w-[280px]" : "w-[80px]"
                    )}
                    style={{
                        backgroundImage: mounted
                            ? (sidebarExpanded
                                ? `url(${resolvedTheme === 'dark' ? '/images/dashboard/container/background-menu=dark-mode.svg' : '/images/dashboard/container/background-menu=light-mode.svg'})`
                                : `url(${resolvedTheme === 'dark' ? '/images/dashboard/container/sidebarcollapsedark.svg' : '/images/dashboard/container/sidebarcollapselight.svg'})`
                            )
                            : 'none',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backdropFilter: 'blur(6px)'
                    }}
                >
                    <div className={cn("flex flex-col gap-[6px] pt-5 pb-5 transition-all text-gray-2", sidebarExpanded ? "px-5" : "px-3")}>
                        {/* ── Back Navigation / Toggle Row ── */}
                        <div className={cn("flex items-center justify-between h-[46px] mb-2 px-3", !sidebarExpanded && "flex-col-reverse gap-4 h-auto")}>
                            {sidebarExpanded ? (
                                <button
                                    onClick={() => setIsExitModalOpen(true)}
                                    className="flex items-center gap-[4px] group transition-colors overflow-hidden"
                                >
                                    <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0">
                                        <Home className="w-[18px] h-[18px] text-[#E65D53]" />
                                    </div>
                                    <span className="text-[14px] font-bold text-[#E65D53] truncate font-inter">Back to Home</span>
                                </button>
                            ) : (
                                <button
                                    onClick={() => setIsExitModalOpen(true)}
                                    className="w-full flex flex-col items-center justify-center py-2 gap-1 text-[#E65D53] hover:bg-black/5 dark:hover:bg-white/5 transition-all rounded-[12px]"
                                >
                                    <Home className="w-[20px] h-[20px]" />
                                    <span className="text-[10px] font-bold font-inter text-center leading-tight">HOME</span>
                                </button>
                            )}

                            <button
                                onClick={() => setSidebarExpanded(!sidebarExpanded)}
                                className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-[#909090] dark:text-[#B9B9B9] hover:bg-black/5 dark:hover:bg-white/5 transition-all shrink-0 group relative"
                            >
                                <img
                                    src="/images/dashboard/container/container.svg"
                                    alt="Toggle Sidebar"
                                    className={cn(
                                        "w-14 h-14 transition-all duration-500 dark:invert-0 invert",
                                        !sidebarExpanded ? "rotate-0" : "rotate-180"
                                    )}
                                />
                            </button>
                        </div>

                        {/* Sidebar Buttons */}
                        <div className="flex flex-col gap-[4px] w-full">
                            {[
                                { id: 'dashboard', label: 'Study Dashboard', shortLabel: 'Dashboard', iconPath: '/images/dashboard/container/container/group/icon/Dashboard.svg', iconSize: 'w-[30px] h-[30px]' },
                                { id: 'subjects', label: 'Subject Listing', shortLabel: 'Subjects', iconPath: '/images/dashboard/container/container/group/icon/Dashboard.svg', iconSize: 'w-[30px] h-[30px]' },
                            ].map((item: any) => {
                                const isActive = activeSidebarTab === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => handleSidebarClick(item.id)}
                                        className={cn(
                                            'w-full rounded-[12px] flex items-center transition-all group relative overflow-hidden outline-none focus:outline-none',
                                            sidebarExpanded ? "h-[46px] px-3 gap-[8px]" : "h-auto flex-col justify-center py-2 gap-1",
                                            isActive
                                                ? 'text-white shadow-lg'
                                                : 'text-[#DEDEDE] hover:bg-white/5'
                                        )}
                                    >
                                        {isActive && (
                                            <div className={cn("absolute inset-0 z-0", !sidebarExpanded && "rounded-[12px]")} style={{ background: 'linear-gradient(223deg, #684CF7 0%, #348DE1 35%, #348DE1 100%)', boxShadow: '0px 12px 30px rgba(52,141,225,0.40)' }} />
                                        )}
                                        <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0 z-10">
                                            {item.iconPath ? (
                                                <img src={item.iconPath} alt={item.shortLabel} className={cn(item.iconSize || "w-[20px] h-[20px]", isActive ? "" : "brightness-0 invert opacity-70")} />
                                            ) : (
                                                <span className={cn(item.iconSize || "w-[20px] h-[20px]", isActive ? "text-white" : "text-[#DEDEDE] group-hover:text-white")} />
                                            )}
                                        </div>
                                        {sidebarExpanded
                                            ? <span className="text-[15px] font-semibold z-10 font-inter">{item.label}</span>
                                            : <span className="text-[10px] font-medium z-10 font-inter text-center leading-tight">{item.shortLabel}</span>
                                        }
                                    </button>
                                );
                            })}
                        </div>

                        {/* Accordion */}
                        {sidebarExpanded ? (
                            <div className={cn(
                                'mt-2 transition-all flex flex-col gap-1',
                                designMenuOpen ? 'rounded-[20px] px-[16px] py-[8px] -mx-5 shadow-[0px_12px_16px_0px_rgba(54,65,83,0.1)]' : ''
                            )}
                                style={designMenuOpen ? { backgroundColor: resolvedTheme === 'dark' ? '#192A46' : 'rgba(23,27,40,0.2)' } : {}}
                            >
                                {(() => {
                                    const isChildActive = !designMenuOpen && DESIGN_SUB_ITEMS.some(sub => sub.id === activeSidebarTab);
                                    return (
                                        <button
                                            onClick={() => handleSidebarClick('design')}
                                            className={cn(
                                                'w-full h-[46px] px-[12px] rounded-[12px] flex items-center gap-[4px] transition-all outline-none focus:outline-none',
                                                (designMenuOpen || isChildActive) ? 'text-white' : 'text-[#DEDEDE] hover:bg-white/5'
                                            )}
                                            style={
                                                isChildActive
                                                    ? { background: 'linear-gradient(223deg, #684CF7 0%, #348DE1 35%, #348DE1 100%)', boxShadow: '0px 12px 30px rgba(52,141,225,0.40)' }
                                                    : designMenuOpen
                                                        ? { backgroundColor: 'rgba(255,255,255,0.08)' }
                                                        : {}
                                            }
                                        >
                                            <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0">
                                                <Layers className={cn("w-[20px] h-[20px]", (designMenuOpen || isChildActive) ? "text-white" : "text-[#DEDEDE]")} />
                                            </div>
                                            <span className="flex-1 text-left text-[14px] font-medium truncate whitespace-nowrap font-inter">Study Design Management</span>
                                            <ChevronDown className={cn('w-[18px] h-[18px] transition-transform', designMenuOpen ? "rotate-180 text-white" : (isChildActive ? "text-white" : "text-[#DEDEDE]"))} />
                                        </button>
                                    );
                                })()}
                                {designMenuOpen && (
                                    <div className="flex flex-col gap-[4px] mt-1">
                                        {DESIGN_SUB_ITEMS.map(sub => {
                                            const isSubActive = activeSidebarTab === sub.id;
                                            return (
                                                <button
                                                    key={sub.id}
                                                    onClick={() => {
                                                        setActiveSidebarTab(sub.id);
                                                        setIsAddingSite(false);
                                                        setSelectedForm(null);
                                                        setSelectedSubject(null);
                                                        setSelectedVisit(null);
                                                        const params = liveParams();
                                                        params.set('tab', sub.id);
                                                        params.delete('subject');
                                                        params.delete('visit');
                                                        params.delete('form');
                                                        pushParams(params);
                                                    }}
                                                    className={cn(
                                                        'w-full h-[46px] px-[12px] rounded-[12px] flex items-center gap-[8px] transition-all group outline-none focus:outline-none relative overflow-hidden',
                                                        isSubActive ? 'text-white' : 'text-[#DEDEDE] hover:bg-white/5'
                                                    )}
                                                    style={isSubActive ? { background: 'linear-gradient(223deg, #684CF7 0%, #348DE1 35%, #348DE1 100%)', boxShadow: '0px 12px 30px rgba(52,141,225,0.40)' } : {}}
                                                >
                                                    <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0">
                                                        <sub.icon className={cn("w-[16px] h-[16px]", isSubActive ? "text-white" : "text-[#DEDEDE] group-hover:text-white")} />
                                                    </div>
                                                    <span className={cn(
                                                        "text-[14px] font-medium font-inter",
                                                        isSubActive ? "text-white" : "text-[#DEDEDE]"
                                                    )}>{sub.label}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={() => { setSidebarExpanded(true); setDesignMenuOpen(true); }}
                                className={cn(
                                    "w-full flex flex-col items-center justify-center py-2 gap-1 transition-all rounded-[12px] relative overflow-hidden",
                                    DESIGN_SUB_ITEMS.some(sub => sub.id === activeSidebarTab) ? "text-white" : "text-[#DEDEDE] hover:bg-white/5"
                                )}
                                style={DESIGN_SUB_ITEMS.some(sub => sub.id === activeSidebarTab) ? { background: 'linear-gradient(223deg, #684CF7 0%, #348DE1 35%, #348DE1 100%)', boxShadow: '0px 12px 30px rgba(52,141,225,0.40)' } : {}}
                            >
                                <Layers className="w-[20px] h-[20px]" />
                                <span className="text-[10px] font-medium font-inter text-center leading-tight">Design</span>
                            </button>
                        )}

                        <div className="flex flex-col gap-[2px] mt-2">
                            {[
                                { id: 'management', label: 'Study Management', shortLabel: 'Manage', iconPath: '/images/dashboard/container/container/group/icon/image-studies.svg', iconSize: 'w-[20px] h-[20px]' },
                                { id: 'reports', label: 'Reports', shortLabel: 'Reports', iconPath: '/images/dashboard/container/container/group/icon/Reports.svg', iconSize: 'w-[30px] h-[30px]' },
                                { id: 'export', label: 'Data Export', shortLabel: 'Export', iconPath: '/images/dashboard/container/container/group/icon/Export.svg', iconSize: 'w-[30px] h-[30px]' },
                                { id: 'queries', label: 'Query Management', shortLabel: 'Queries', iconPath: '/images/dashboard/container/container/group/icon/queries.svg', iconSize: 'w-[30px] h-[30px]' },
                                { id: 'dictionaries', label: 'Coding Dictionaries', shortLabel: 'Coding', iconPath: '/images/dashboard/container/container/group/icon/coding.svg', iconSize: 'w-[30px] h-[30px]' },
                            ].map((item: any) => {
                                const isActive = activeSidebarTab === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => handleSidebarClick(item.id)}
                                        className={cn(
                                            'w-full rounded-[12px] flex items-center transition-all group outline-none focus:outline-none',
                                            sidebarExpanded ? "h-[46px] px-3 gap-[8px]" : "h-auto flex-col justify-center py-2 gap-1",
                                            isActive
                                                ? 'text-white'
                                                : 'text-[#DEDEDE] hover:bg-white/5'
                                        )}
                                        style={isActive ? { background: 'linear-gradient(223deg, #684CF7 0%, #348DE1 35%, #348DE1 100%)', boxShadow: '0px 12px 30px rgba(52,141,225,0.40)' } : {}}
                                    >
                                        <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0">
                                            {item.iconPath ? (
                                                <img src={item.iconPath} alt={item.shortLabel} className={cn(item.iconSize || "w-[20px] h-[20px]", isActive ? "" : "brightness-0 invert opacity-70")} />
                                            ) : (
                                                <span className={cn(item.iconSize || "w-[20px] h-[20px]", isActive ? "text-white" : "text-[#DEDEDE] group-hover:text-white")} />
                                            )}
                                        </div>
                                        {sidebarExpanded
                                            ? <span className="text-[15px] font-semibold font-inter">{item.label}</span>
                                            : <span className="text-[10px] font-medium font-inter text-center leading-tight">{item.shortLabel}</span>
                                        }
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ════════════════════════════════════════════════════
                    LEFT SECONDARY SIDEBAR (Subject Drill-down)
                ════════════════════════════════════════════════════ */}
                {showSubSidebars && (
                    <div
                        className={cn(
                            "fixed top-[70px] bottom-0 z-[90] flex flex-col bg-white dark:bg-[#101624] border-r border-gray-200 dark:border-[#14233D] transition-all duration-300 overflow-hidden",
                            isLeftSubSidebarOpen ? "w-[260px]" : "w-0"
                        )}
                        style={{ left: `${sidebarWidth}px` }}
                    >
                        {/* Header */}
                        <div className="h-[54px] flex items-center justify-between px-4 shrink-0 border-b border-gray-200 dark:border-[#14233D]">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-[#DEDEDE]" />
                                <span className="text-[14px] font-bold text-gray-900 dark:text-[#DEDEDE] font-inter">Site & Subject</span>
                            </div>
                            <button
                                onClick={() => setIsLeftSubSidebarOpen(false)}
                                className="w-[44px] h-[44px] flex items-center justify-center text-gray-900 dark:text-[#DEDEDE] hover:opacity-80 transition-all"
                            >
                                <img src="/images/dashboard/container/container.svg" alt="toggle" className="w-[40px] h-[36px] rotate-180 dark:invert-0 invert" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4 py-4 px-4">
                            {/* Site Selection */}
                            <div className="flex flex-col gap-2">
                                <span className="text-[13px] font-bold text-gray-500 dark:text-[#909090] px-2 font-inter">Site</span>
                                <div
                                    onClick={() => {
                                        if (activeSidebarDropdown !== 'site') {
                                            setActiveSidebarDropdown('site');
                                            setSidebarSearchQuery('');
                                        }
                                    }}
                                    className={cn(
                                        "h-[46px] bg-gray-50 dark:bg-white/5 border border-gray-300 dark:border-transparent rounded-[12px] flex items-center justify-between px-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-white/10 transition-all group relative",
                                        activeSidebarDropdown === 'site' && "ring-2 ring-[#348DE1]/50 border-[#348DE1]/50 bg-white dark:bg-[#14233D]"
                                    )}
                                >
                                    {activeSidebarDropdown === 'site' ? (
                                        <input
                                            autoFocus
                                            type="text"
                                            value={sidebarSearchQuery}
                                            onChange={(e) => setSidebarSearchQuery(e.target.value)}
                                            onBlur={() => setTimeout(() => setActiveSidebarDropdown(null), 200)}
                                            placeholder="Type to search..."
                                            className="bg-transparent border-none outline-none text-[14px] font-medium text-gray-900 dark:text-white w-full p-0"
                                        />
                                    ) : (
                                        <span className="text-[14px] font-medium text-gray-900 dark:text-white font-inter">{sidebarSelectedSite}</span>
                                    )}
                                    <ChevronDown className={cn("w-4 h-4 text-gray-600 dark:text-[#DEDEDE] transition-transform", activeSidebarDropdown === 'site' && "rotate-180")} />

                                    {/* Sidebar Site Dropdown */}
                                    {activeSidebarDropdown === 'site' && (
                                        <div className="absolute top-[50px] left-0 right-0 backdrop-blur-[10px] bg-white dark:bg-[rgba(23,27,40,0.95)] border border-gray-200 dark:border-[#192a46] rounded-[16px] shadow-2xl p-2 z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
                                            <div 
                                                className="max-h-[200px] overflow-y-auto scrollbar-hide flex flex-col gap-0.5"
                                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                                            >
                                                {['All Sites', ...sitesData.map(s => s.siteName)].filter(s => s.toLowerCase().includes(sidebarSearchQuery.toLowerCase())).map(name => (
                                                    <div
                                                        key={name}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSidebarSelectedSite(name);
                                                            setActiveSidebarDropdown(null);
                                                        }}
                                                        className={cn(
                                                            "px-3 py-2 rounded-[8px] cursor-pointer transition-all text-[13px] font-medium",
                                                            sidebarSelectedSite === name 
                                                                ? "bg-[#348DE1]/20 text-[#348DE1]" 
                                                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
                                                        )}
                                                    >
                                                        {name}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Subject Selection */}
                            <div className="flex flex-col gap-2">
                                <span className="text-[13px] font-bold text-[#909090] px-2 font-inter">Subject</span>
                                <div
                                    onClick={() => {
                                        if (activeSidebarDropdown !== 'subject') {
                                            setActiveSidebarDropdown('subject');
                                            setSidebarSearchQuery('');
                                        }
                                    }}
                                    className={cn(
                                        "h-[46px] bg-[#348DE1]/5 border border-[#348DE1]/30 rounded-[12px] flex items-center justify-between px-4 cursor-pointer hover:bg-[#348DE1]/10 transition-all group relative",
                                        activeSidebarDropdown === 'subject' && "ring-2 ring-[#348DE1]/50 border-[#348DE1]/50 bg-white dark:bg-[#14233D]"
                                    )}
                                >
                                    {activeSidebarDropdown === 'subject' ? (
                                        <input
                                            autoFocus
                                            type="text"
                                            value={sidebarSearchQuery}
                                            onChange={(e) => setSidebarSearchQuery(e.target.value)}
                                            onBlur={() => setTimeout(() => setActiveSidebarDropdown(null), 200)}
                                            placeholder="Type to search..."
                                            className="bg-transparent border-none outline-none text-[14px] font-medium text-[#348DE1] w-full p-0"
                                        />
                                    ) : (
                                        <span className="text-[14px] font-medium text-[#348DE1] font-inter">{selectedSubject.name}</span>
                                    )}
                                    <ChevronDown className={cn("w-4 h-4 text-[#348DE1] transition-transform", activeSidebarDropdown === 'subject' && "rotate-180")} />

                                    {/* Sidebar Subject Dropdown */}
                                    {activeSidebarDropdown === 'subject' && (
                                        <div className="absolute top-[50px] left-0 right-0 backdrop-blur-[10px] bg-white dark:bg-[rgba(23,27,40,0.95)] border border-gray-200 dark:border-[#192a46] rounded-[16px] shadow-2xl p-2 z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
                                            <div 
                                                className="max-h-[200px] overflow-y-auto scrollbar-hide flex flex-col gap-0.5"
                                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                                            >
                                                {SUBJECTS_DATA.filter(s => s.name.toLowerCase().includes(sidebarSearchQuery.toLowerCase())).map(subject => (
                                                    <div
                                                        key={subject.id}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedSubject(subject);
                                                            setActiveSidebarDropdown(null);
                                                        }}
                                                        className={cn(
                                                            "px-3 py-2 rounded-[8px] cursor-pointer transition-all text-[13px] font-medium",
                                                            selectedSubject.name === subject.name 
                                                                ? "bg-[#348DE1]/20 text-[#348DE1]" 
                                                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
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

                                {/* Subject Card */}
                                <div className="bg-gray-50 dark:bg-[#14233D] border border-gray-200 dark:border-[#192A46] rounded-[12px] p-4 flex flex-col gap-3 mt-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-4.5 h-4.5 rounded-full bg-[#348DE1] flex items-center justify-center">
                                                <Users className="w-2.5 h-2.5 text-white" />
                                            </div>
                                            <span className="text-[14px] font-bold text-gray-900 dark:text-[#F0F0F0] font-inter">{selectedSubject.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#F87026]" />
                                            <ChevronRight className="w-4 h-4 text-[#B9B9B9]" />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <div className="w-full h-1 bg-[#348DE1]/25 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#F87026] rounded-full"
                                                style={{ width: `${(5 / 8) * 100}%` }}
                                            />
                                        </div>
                                        <div className="flex items-center justify-end gap-1 text-[14px] font-inter">
                                            <span className="font-semibold text-[#13B268]">5</span>
                                            <span className="text-[#747474]">/</span>
                                            <span className="text-[#F87026]">8</span>
                                        </div>
                                    </div>
                                </div>

                            {/* Visits Section */}
                            <div className="flex flex-col gap-2 mt-2">
                                <div className="flex items-center gap-2 px-2">
                                    <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-[#DEDEDE]" />
                                    <span className="text-[14px] font-bold text-gray-900 dark:text-[#DEDEDE] font-inter">Visits</span>
                                    <div className="bg-gray-200 dark:bg-[#747474]/15 px-2 py-0.5 rounded-[8px] border border-gray-200 dark:border-[#747474]/15">
                                        <span className="text-[14px] font-semibold text-gray-600 dark:text-[#B9B9B9]">3</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1 mt-2">
                                    {['Screening', 'Baseline (Day 1)', 'Follow-up 1 (Month 1)'].map((visit, idx) => {
                                        const isExpanded = expandedSidebarVisits.includes(visit);
                                        return (
                                            <div key={visit} className="flex flex-col">
                                                <div
                                                    onClick={() => {
                                                        setExpandedSidebarVisits(prev =>
                                                            isExpanded ? prev.filter(v => v !== visit) : [...prev, visit]
                                                        );
                                                    }}
                                                    className="h-[46px] bg-transparent flex items-center justify-between px-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 transition-all group"
                                                >
                                                    <span className="text-[14px] font-medium text-gray-900 dark:text-[#F0F0F0] font-inter transition-colors">{visit}</span>
                                                    <ChevronDown className="w-4 h-4 text-gray-600 dark:text-[#747474]" />
                                                </div>
                                                {isExpanded && (
                                                    <div className="flex flex-col gap-2 px-3 pb-3">
                                                        {['Screening', 'Baseline (Day 1)', 'Follow-up 1 (Mo...', 'Follow-up 1 (Mo...'].map((sub, sIdx) => (
                                                            <div
                                                                key={sIdx}
                                                                onClick={() => handleSelectForm(sub)}
                                                                className="h-[54px] bg-transparent border border-gray-200 dark:border-white/5 rounded-[12px] flex items-center justify-between px-1 pr-5 py-3 cursor-pointer hover:bg-[#348DE1]/5 transition-all"
                                                            >
                                                                <div className="flex items-center">
                                                                    <div className="w-[44px] h-[44px] flex items-center justify-center">
                                                                        <img src="/images/dashboard/container/container/side-menu/subject=dark-mode/icon-forms.svg" alt="form" className="w-[38px] h-[38px]" />
                                                                    </div>
                                                                    <span className="text-[14px] font-semibold text-[#348DE1] font-inter">{sub}</span>
                                                                </div>
                                                                <div className={cn("w-1.5 h-1.5 rounded-full", sIdx < 2 ? "bg-[#13B268]" : "bg-[#F87026]")} />
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ════════════════════════════════════════════════════
                    RIGHT SECONDARY SIDEBAR (Open Forms)
                ════════════════════════════════════════════════════ */}
                {showSubSidebars && (
                    <div
                        className={cn(
                            "fixed top-[70px] right-0 bottom-0 z-[90] flex flex-col bg-white dark:bg-[#101624] border-l border-gray-200 dark:border-[#14233D] transition-all duration-300 overflow-hidden",
                            isRightSubSidebarOpen ? "w-[260px]" : "w-0"
                        )}
                    >
                        {/* Header */}
                        <div className="h-[54px] flex items-center justify-between px-5 shrink-0 border-b border-gray-200 dark:border-[#14233D]">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-[#DEDEDE]" />
                                <span className="text-[14px] font-bold text-gray-900 dark:text-[#DEDEDE] font-inter">Open Forms</span>
                                <div className="bg-gray-200 dark:bg-[#747474]/15 px-2 py-0.5 rounded-[8px] border border-gray-200 dark:border-[#747474]/15">
                                    <span className="text-[14px] font-semibold text-gray-600 dark:text-[#B9B9B9]">4</span>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsRightSubSidebarOpen(false)}
                                className="w-[44px] h-[44px] flex items-center justify-center text-gray-900 dark:text-[#DEDEDE] hover:opacity-80 transition-all"
                            >
                                <img src="/images/dashboard/container/container.svg" alt="toggle" className="w-[40px] h-[36px] dark:invert-0 invert" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
                            {['102-001', '102-952', '102-369'].map((visit, idx) => {
                                const isExpanded = expandedOpenFormGroups.includes(visit);
                                return (
                                    <div key={visit} className="flex flex-col">
                                        <div
                                            onClick={() => {
                                                setExpandedOpenFormGroups(prev =>
                                                    isExpanded ? prev.filter(v => v !== visit) : [...prev, visit]
                                                );
                                            }}
                                            className="h-[46px] bg-transparent flex items-center justify-between px-5 cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 transition-all group sticky top-0 z-10"
                                        >
                                            <span className="text-[14px] font-medium text-gray-900 dark:text-[#F0F0F0] font-inter transition-colors">{visit}</span>
                                            <ChevronDown className="w-4 h-4 text-gray-600 dark:text-[#747474]" />
                                        </div>
                                        {isExpanded && (
                                            <div className="flex flex-col gap-2 px-5 pb-5">
                                                {openFormsList.map((form, fIdx) => (
                                                    <div
                                                        key={fIdx}
                                                        className="h-[54px] bg-transparent border border-gray-200 dark:border-white/5 rounded-[12px] flex items-center justify-between px-1 pr-5 py-3 cursor-pointer hover:bg-[#348DE1]/5 transition-all"
                                                    >
                                                        <div className="flex items-center">
                                                            <div className="w-[44px] h-[44px] flex items-center justify-center">
                                                                <img src="/images/dashboard/container/container/side-menu/subject=dark-mode/icon-forms.svg" alt="form" className="w-[38px] h-[38px]" />
                                                            </div>
                                                            <span className="text-[14px] font-semibold text-[#348DE1] font-inter">{form}</span>
                                                        </div>
                                                        <button 
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setOpenFormsList(prev => prev.filter((_, i) => i !== fIdx));
                                                            }}
                                                            className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors group"
                                                        >
                                                            <X className="w-4 h-4 text-[#348DE1] group-hover:text-red-500 transition-colors" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Left Toggle Button (When closed) */}
                {showSubSidebars && !isLeftSubSidebarOpen && (
                    <button
                        onClick={() => setIsLeftSubSidebarOpen(true)}
                        className="fixed left-[80px] top-[70px] z-[100] w-[44px] h-[44px] bg-[#348DE1] rounded-r-[8px] flex items-center justify-center text-white shadow-lg transition-all hover:bg-[#2563EB]"
                        style={{ left: `${sidebarWidth}px` }}
                    >
                        <img src="/images/dashboard/container/container.svg" alt="open" className="w-[40px] h-[36px]" />
                    </button>
                )}

                {/* Right Toggle Button (When closed) */}
                {showSubSidebars && !isRightSubSidebarOpen && (
                    <button
                        onClick={() => setIsRightSubSidebarOpen(true)}
                        className="fixed right-0 top-[70px] z-[100] w-[44px] h-[44px] bg-[#348DE1] rounded-l-[8px] flex items-center justify-center text-white shadow-lg transition-all hover:bg-[#2563EB]"
                    >
                        <img src="/images/dashboard/container/container.svg" alt="open" className="w-[40px] h-[36px] rotate-180" />
                    </button>
                )}

                {/* ════════════════════════════════════════════════════
                    MAIN CONTENT
                ════════════════════════════════════════════════════ */}
                <div
                    className="flex-1 flex flex-col overflow-hidden pl-[32px] pr-[32px] pb-[20px] transition-all duration-300"
                    style={{
                        marginLeft: `${mainContentLeft}px`,
                        marginRight: `${mainContentRight}px`
                    }}
                >
                    {selectedForm ? (
                        <FormWorkspace
                            onExit={() => {
                                setSelectedForm(null);
                                const params = liveParams();
                                params.delete('form');
                                pushParams(params);
                            }}
                            subjectName={selectedSubject?.name || 'Unknown Subject'}
                            siteName={selectedSubject ? (sitesData.find(s => s.id === selectedSubject.siteId)?.siteName || 'Site 001') : 'Site 001'}
                            sitesData={sitesData}
                        />
                    ) : activeSidebarTab === 'general' ? (
                        <div className="flex flex-col flex-1 overflow-y-auto custom-scrollbar pt-6 pb-20 px-1">
                            <GeneralConfiguration
                                isEditing={isEditingGeneral}
                                onEditToggle={() => setIsEditingGeneral(prev => !prev)}
                                studyId={studyId}
                                onSave={(data) => {
                                    console.log('Saving general config:', data);
                                    setIsEditingGeneral(false);
                                }}
                            />
                        </div>
                    ) : activeSidebarTab === 'sites' ? (
                        <div className="flex flex-col flex-1 overflow-y-auto custom-scrollbar pt-6 pb-20 px-1 gap-12">
                            {isAddingSite && (
                                <AddSiteForm
                                    onBack={() => { setIsAddingSite(false); setEditingSite(null); }}
                                    onSubmit={handleSaveSite}
                                    initialData={editingSite}
                                    isSubmitting={saveSiteMutation.isPending || updateSiteMutation.isPending}
                                />
                            )}

                            <div className="flex flex-col gap-8">
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col gap-0.5">
                                        <div className="flex items-center gap-1.5 h-4">
                                            <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-[#DEDEDE]" />
                                            <span className="text-[14px] font-bold text-[#242A35] dark:text-[#DEDEDE] leading-[16px]">Sites</span>
                                        </div>
                                        <div className="px-3 py-1">
                                            <p className="text-[13px] font-normal text-[#909090] leading-[16px]">Configure and manage your study protocol parameters.</p>
                                        </div>
                                    </div>
                                    {!isAddingSite && (
                                        <div className="flex items-center gap-3">
                                            {/* Search Bar */}
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                                    <Search className="w-4 h-4 text-gray-600 group-focus-within:text-[#348DE1] transition-colors" />
                                                </div>
                                                <input
                                                    type="text"
                                                    placeholder="Search sites..."
                                                    value={siteSearchQuery}
                                                    onChange={(e) => setSiteSearchQuery(e.target.value)}
                                                    className="w-[240px] h-[38px] pl-10 pr-4 bg-gray-50 dark:bg-white/5 border border-gray-300 dark:border-white/5 rounded-[16px] text-[14px] text-gray-900 dark:text-[#DEDEDE] placeholder:text-gray-500 dark:placeholder:text-[#747474] outline-none focus:ring-2 focus:ring-[#348DE1]/30 focus:border-[#348DE1]/50 transition-all shadow-inner"
                                                />
                                            </div>

                                            <button
                                                onClick={() => setIsAddingSite(true)}
                                                className="h-[38px] px-5 border border-[#348DE1]/25 dark:border-[#348DE1]/25 hover:bg-[#348DE1]/10 rounded-[16px] flex items-center gap-1 transition-all shrink-0"
                                            >
                                                <Plus className="w-[18px] h-[18px] text-[#348DE1] stroke-[2.5]" />
                                                <span className="text-[14px] font-semibold text-[#348DE1]">Add Site</span>
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {sitesData.length === 0 && !sitesLoading ? (
                                    <div className="flex flex-col items-center justify-center py-20 bg-gray-50 dark:bg-white/5 rounded-[32px] border border-dashed border-gray-200 dark:border-white/10">
                                        <div className="w-16 h-16 bg-bg-muted dark:bg-white/10 rounded-full flex items-center justify-center mb-4">
                                            <MapPin className="w-8 h-8 text-gray-500 dark:text-[#747474]" />
                                        </div>
                                        <h3 className="text-lg font-bold text-text-header dark:text-white mb-1">No sites found</h3>
                                        <p className="text-[14px] text-text-muted dark:text-[#909090] mb-6">Start by adding your first study site.</p>
                                        <button
                                            onClick={() => setIsAddingSite(true)}
                                            className="h-[46px] px-8 bg-[#348DE1] hover:bg-[#2563EB] text-white rounded-[16px] font-bold transition-all shadow-lg shadow-[#348DE1]/20 flex items-center gap-2"
                                        >
                                            <Plus className="w-5 h-5" />
                                            Add New Site
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[8px]">
                                        {sitesData.filter(site => 
                                            site.siteName?.toLowerCase().includes(siteSearchQuery.toLowerCase()) || 
                                            site.siteNo?.toString().includes(siteSearchQuery) ||
                                            (site.PrincipalInvestigator as string)?.toLowerCase().includes(siteSearchQuery.toLowerCase())
                                        ).map(site => (
                                            <SiteConfigCard
                                                key={site.id}
                                                site={site}
                                                onEdit={handleEditSite}
                                                onDelete={handleDeleteSite}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : activeSidebarTab === 'visits' ? (
                        <div className="flex flex-col flex-1 overflow-y-auto custom-scrollbar pt-6 pb-20 px-1 gap-12">
                            {isAddingVisit && (
                                <AddVisitForm
                                    onBack={() => { setIsAddingVisit(false); setEditingVisit(null); }}
                                    onSubmit={handleSaveVisit}
                                    initialData={editingVisit}
                                    isSubmitting={saveVisitMutation.isPending || updateVisitMutation.isPending}
                                />
                            )}

                            <div className="flex flex-col gap-5">
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col gap-0.5">
                                        <div className="flex items-center gap-2 h-4">
                                            <div className="w-[6px] h-[6px] bg-[#348DE1] rounded-none" />
                                            <span className="text-[14px] font-bold text-text-header dark:text-white leading-[16px]">Visits</span>
                                        </div>
                                        <div className="px-[14px] py-1">
                                            <p className="text-[13px] font-normal text-text-muted dark:text-[#909090] leading-[16px]">Configure and manage your study protocol parameters.</p>
                                        </div>
                                    </div>
                                    {!isAddingVisit && (
                                        <button
                                            onClick={() => setIsAddingVisit(true)}
                                            className="h-[34px] px-4 border border-dashed border-[#348DE1]/40 bg-transparent hover:bg-[#348DE1]/5 rounded-[10px] flex items-center gap-1.5 transition-all"
                                        >
                                            <span className="text-[13px] font-semibold text-[#348DE1]">+ Add Visit</span>
                                        </button>
                                    )}
                                </div>

                                {visitsData.length === 0 && !visitsLoading ? (
                                    <div className="flex flex-col items-center justify-center py-20 bg-[#0E1626] rounded-[20px] border border-dashed border-[#1E2A3B]">
                                        <div className="w-16 h-16 bg-[#1A2438] rounded-full flex items-center justify-center mb-4">
                                            <Calendar className="w-8 h-8 text-[#4A5568]" />
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-1">No visits found</h3>
                                        <p className="text-[14px] text-[#4A5568] mb-6">Start by adding your first study visit.</p>
                                        <button
                                            onClick={() => setIsAddingVisit(true)}
                                            className="h-[46px] px-8 bg-[#348DE1] hover:bg-[#2563EB] text-white rounded-[16px] font-bold transition-all shadow-lg shadow-[#348DE1]/20 flex items-center gap-2"
                                        >
                                            <Plus className="w-5 h-5" />
                                            Add New Visit
                                        </button>
                                    </div>
                                ) : (
                                    <DndContext
                                        sensors={sensors}
                                        collisionDetection={closestCenter}
                                        onDragEnd={handleDragEnd}
                                    >
                                        <SortableContext
                                            items={visitsData.map(v => v.id)}
                                            strategy={verticalListSortingStrategy}
                                        >
                                            <div className="flex flex-col gap-2">
                                                {visitsData.map((visit, idx) => (
                                                    <VisitRow
                                                        key={visit.id}
                                                        visit={visit}
                                                        index={idx}
                                                        onEdit={handleEditVisit}
                                                        onDelete={handleDeleteVisit}
                                                    />
                                                ))}
                                            </div>
                                        </SortableContext>
                                    </DndContext>
                                )}
                            </div>
                        </div>
                    ) : !selectedSubject ? (
                        <>
                            <div className="flex items-center justify-between py-[24px] shrink-0">
                                <div className="flex items-center gap-3 shrink-0">
                                    <div className="w-[10px] h-[10px] bg-gray-400 dark:bg-[#DEDEDE]" />
                                    <span className="text-[18px] font-bold text-gray-500 dark:text-white font-inter">Subjects</span>
                                </div>
                                <div className="flex items-center gap-4 flex-1 justify-end">
                                    <div className="bg-gray-100 dark:bg-[#1C2130] h-[48px] cursor-pointer flex items-center justify-between px-[20px] rounded-[12px] w-[202px] border border-gray-200 dark:border-white/5 shadow-sm group hover:bg-gray-200 dark:hover:bg-[#1C2130] transition-all">
                                        <span className="text-[14px] font-medium text-gray-900 dark:text-[#DEDEDE] font-inter">All Sites</span>
                                        <ChevronDown className="w-5 h-5 text-gray-500 dark:text-[#DEDEDE] group-hover:translate-y-0.5 transition-transform" />
                                    </div>
                                    <div className="flex-1 max-w-[500px] h-[48px] bg-gray-100 dark:bg-black/20 rounded-[12px] border border-gray-200 dark:border-white/5 px-4 flex items-center gap-3 shadow-inner focus-within:border-[#348DE1]/50 transition-all">
                                        <Search className="w-5 h-5 text-[#9CA3AF]" />
                                        <input type="text" placeholder="Search" className="w-full bg-transparent outline-none text-[14px] font-medium text-gray-900 dark:text-white placeholder:text-[#9CA3AF] font-inter" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 overflow-hidden mt-2 pb-10 scroll-smooth custom-scrollbar">
                                <div className="w-full flex flex-col rounded-[24px] overflow-hidden bg-white dark:bg-[#141B2C] border border-gray-200 dark:border-white/5 shadow-2dl pb-5 min-w-[800px]">
                                    {/* Table Header */}
                                    <div className={cn(getTableGridClass(), "items-center px-5 py-[12px] bg-[#F8FAFC] dark:bg-[#141B2C] border-b border-gray-200 dark:border-white/5 rounded-t-[24px]")}>
                                        {(tableLevel === 'sites' ? ['Site Name', 'Location', 'Total Enrolled'] : tableLevel === 'subjects' ? ['Subject ID', 'Site', 'Status', 'Completion'] : tableLevel === 'visits' ? ['Visit Name'] : ['Form Name']).map(h => (
                                            <span key={h} className="text-[12px] font-bold text-gray-500 dark:text-[#9CA3AF] uppercase tracking-[0.1em] font-inter">{h}</span>
                                        ))}
                                        <div />
                                    </div>
                                    {/* Rows */}
                                    <div className="flex flex-col">
                                        {tableLevel === 'sites' && sitesData.map((site, idx) => (
                                            <div
                                                key={site.id}
                                                onClick={() => {
                                                    setSelectedSites([site]);
                                                    setTableLevel('subjects');
                                                    setActiveMiniTab('subjects');
                                                }}
                                                className={cn(
                                                    "grid grid-cols-[1fr_1fr_160px_30px] items-center px-6 py-6 group transition-colors hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer border-b border-gray-100 dark:border-white/5",
                                                    idx % 2 === 0
                                                        ? "bg-white dark:bg-white/[0.02]"
                                                        : "bg-[#F8FAFC] dark:bg-white/[0.04]"
                                                )}
                                            >
                                                <div className="flex flex-col grow">
                                                    <span className="text-[15px] font-bold text-text-header dark:text-white tracking-wide">
                                                        {typeof site.siteName === 'object' ? (site.siteName.name || 'N/A') : (site.siteName || 'N/A')}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col grow pr-4">
                                                    <span className="text-[14px] font-medium text-[#9CA3AF] whitespace-pre-line leading-[22px]">{site.siteAddress}</span>
                                                </div>
                                                <div className="flex grow">
                                                    <span className="text-[15px] font-bold text-gray-900 dark:text-white">0</span>
                                                </div>
                                                <div className="flex justify-end pr-2 overflow-hidden">
                                                    <ChevronRight className="w-5 h-5 text-[#9CA3AF] group-hover:text-gray-900 dark:group-hover:text-white transition-all group-hover:translate-x-1" />
                                                </div>
                                            </div>
                                        ))}

                                        {tableLevel === 'subjects' && (() => {
                                            let filtered = selectedSites.length > 0 ? SUBJECTS_DATA.filter(s => selectedSites.some(site => site.id === s.siteId)) : SUBJECTS_DATA;
                                            // Fallback to mock subjects if the selected site has no subjects
                                            if (filtered.length === 0 && selectedSites.length > 0) {
                                                filtered = SUBJECTS_DATA.slice(0, 5).map((s, i) => ({
                                                    ...s,
                                                    id: `mock-${s.id}-${i}`,
                                                    siteId: selectedSites[0].id
                                                }));
                                            }
                                            return filtered;
                                        })().map((subject, idx) => {
                                            const siteName = sitesData.find(s => s.id === subject.siteId)?.siteName || 'Unknown Site';
                                            return (
                                                <div
                                                    key={subject.id}
                                                    onClick={() => {
                                                        setSelectedSubject(subject);
                                                        setTableLevel('visits');
                                                        setActiveMiniTab('subjects');
                                                        const params = liveParams();
                                                        params.set('subject', subject.id);
                                                        params.delete('visit');
                                                        params.delete('form');
                                                        pushParams(params);
                                                    }}
                                                    className={cn(
                                                        getTableGridClass(),
                                                        "items-center px-5 py-3 group transition-colors hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer border-b border-gray-100 dark:border-white/5",
                                                        idx % 2 === 0
                                                            ? "bg-white dark:bg-[#141B2C]"
                                                            : "bg-[#F8FAFC] dark:bg-[#101624]"
                                                    )}
                                                >
                                                    <div className="flex flex-col grow">
                                                        <span className="text-[14px] font-bold text-gray-900 dark:text-[#DEDEDE] tracking-wide font-inter">{subject.name}</span>
                                                    </div>
                                                    <div className="flex grow">
                                                        <span className="text-[14px] font-medium text-[#9CA3AF] tracking-wide font-inter">
                                                            {typeof siteName === 'object' ? (siteName.name || 'N/A') : (siteName || 'N/A')}
                                                        </span>
                                                    </div>
                                                    <div className="flex grow">
                                                        <StatusPill status={subject.status} />
                                                    </div>
                                                    <div className="flex grow items-center gap-3">
                                                        <span className="text-[14px] font-medium text-[#141B2C] dark:text-[#9CA3AF] font-inter">{subject.completion}</span>
                                                    </div>
                                                    <div className="flex justify-end pr-2 overflow-hidden">
                                                        <ChevronRight className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#141B2C] dark:group-hover:text-white transition-all group-hover:translate-x-1" />
                                                    </div>
                                                </div>
                                            );
                                        })}

                                        {tableLevel === 'visits' && VISITS_DATA.map((visit, idx) => (
                                            <div
                                                key={idx}
                                                onClick={() => {
                                                    setSelectedVisit(visit);
                                                    setTableLevel('forms');
                                                    const params = liveParams();
                                                    params.set('visit', visit.id);
                                                    params.delete('form');
                                                    pushParams(params);
                                                }}
                                                className={cn(
                                                    "grid grid-cols-[1fr_1fr_160px_30px] items-center px-5 py-6 group transition-colors hover:bg-brand-primary/5 cursor-pointer border-b border-border-primary dark:border-white/5",
                                                    idx % 2 === 0
                                                        ? "bg-bg-muted dark:bg-white/[0.02]"
                                                        : "bg-bg-card dark:bg-white/[0.04]"
                                                )}
                                            >
                                                <div className="flex flex-col grow">
                                                    <span className="text-[14px] font-bold text-text-primary dark:text-text-secondary">{visit.name}</span>
                                                </div>
                                                <div className="flex justify-end pr-2 overflow-hidden">
                                                    <ChevronRight className="w-5 h-5 text-[#9CA3AF] group-hover:text-white transition-all group-hover:translate-x-1" />
                                                </div>
                                            </div>
                                        ))}

                                        {tableLevel === 'forms' && FORMS_DATA.map((form, idx) => (
                                            <div
                                                key={idx}
                                                className={cn(
                                                    "grid grid-cols-[1fr_200px_120px] items-center px-8 py-6 group transition-colors hover:bg-[#348DE1]/5 cursor-pointer border-b border-border-primary dark:border-white/5",
                                                    idx % 2 === 0
                                                        ? "bg-bg-card dark:bg-[#121620]"
                                                        : "bg-bg-muted dark:bg-[#1A1F2B]/30"
                                                )}
                                            >
                                                <div className="flex flex-col grow">
                                                    <span className="text-[15px] font-bold text-[#348DE1] hover:underline tracking-wide">{form.name}</span>
                                                </div>
                                                <div className="flex">
                                                    <div className="h-[28px] px-5 rounded-full bg-[#13B268]/15 text-[#13B268] flex items-center justify-center font-bold text-[11px] uppercase tracking-widest">
                                                        Completed
                                                    </div>
                                                </div>
                                                <div className="flex justify-end">
                                                    <button
                                                        className="h-[36px] px-6 rounded-full border border-[#348DE1] text-[#348DE1] text-[13px] font-bold hover:bg-[#348DE1] hover:text-white transition-all"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleSelectForm(form);
                                                        }}
                                                    >
                                                        View
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col flex-1 overflow-y-auto custom-scrollbar pt-6 pb-20 px-1 animate-in fade-in slide-in-from-top-4 duration-500">

                            {/* Layout A: SUBJECTS TAB (Profile View) */}
                            {activeMiniTab === 'subjects' && (
                                <>


                                    {/* Subject Profile Card & KPIs Row */}
                                    <div className="bg-transparent rounded-[20px] py-4 flex flex-col gap-[28px] mb-8">
                                        {/* Subject Info Header */}
                                        <div className="flex justify-between items-start w-full">
                                            <div className="flex items-center gap-5">
                                                <div className="w-[72px] h-[72px] rounded-full bg-gray-50 dark:bg-[#1C2130] border border-gray-200 dark:border-[#364153] flex items-center justify-center overflow-hidden">
                                                    <Users className="w-[28px] h-[28px] text-gray-500 dark:text-[#747474]" />
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <h1 className="text-[32px] font-bold text-gray-900 dark:text-[#E3E9F4] leading-tight">{selectedSubject.name}</h1>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[16px] font-bold text-gray-700 dark:text-white leading-none">Site:</span>
                                                        <span className="text-[16px] font-medium text-gray-500 dark:text-[#B9B9B9] leading-none"> {sitesData.find(s => s.id === selectedSubject.siteId)?.siteName || 'Unknown Site'}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end gap-3 pt-2">
                                                <div className="px-4 py-1.5 bg-[#F87026]/10 text-[#F87026] border border-[#F87026]/20 rounded-full text-[13px] font-bold">
                                                    {selectedSubject.status}
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-500 dark:text-[#B9B9B9]">
                                                    <span className="text-[14px] font-medium">Enrolment Date:</span>
                                                    <div className="flex items-center text-[14px] font-bold text-gray-900 dark:text-white">
                                                        <span>10</span>
                                                        <sup className="text-[10px] ml-[1px]">th</sup>
                                                        <span className="ml-[3px]">Jan 26</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* KPIs Grid */}
                                        <div className="flex items-center gap-[16px] w-full">
                                            <KPICard title="Total Forms" value="8" type="total" />
                                            <KPICard title="Completed" value="6" type="completed" />
                                            <KPICard title="In-Progress" value="1" type="in-progress" />
                                            <KPICard title="Days Enrolled" value="42" type="days" />
                                        </div>

                                        {/* Visit Schedule Section */}
                                        <div className="flex flex-col gap-5 mt-4">
                                            <div className="flex items-center gap-[10px] h-6">
                                                <div className="w-1.5 h-1.5 bg-[#348DE1] rounded-full" />
                                                <span className="text-gray-900 dark:text-[#E3E9F4] text-[18px] font-bold tracking-tight">Visit Schedule</span>
                                            </div>

                                            <div className="bg-white dark:bg-[#1C2130] rounded-[24px] shadow-2xl border border-gray-200 dark:border-[#364153] overflow-hidden flex flex-col">
                                                <div className="grid grid-cols-[1fr_1fr_100px_100px_30px] px-8 h-[54px] border-b border-gray-200 dark:border-[#364153]/50 items-center">
                                                    <span className="text-[13px] font-bold text-gray-500 dark:text-[#909090] uppercase tracking-wider">Visit Name</span>
                                                    <span className="text-[13px] font-bold text-gray-500 dark:text-[#909090] uppercase tracking-wider">Form Progress</span>
                                                    <span className="text-[13px] font-bold text-gray-500 dark:text-[#909090] uppercase tracking-wider text-center">SDV Status</span>
                                                    <span className="text-[13px] font-bold text-gray-500 dark:text-[#909090] uppercase tracking-wider text-center">Queries</span>
                                                    <div />
                                                </div>

                                                <div className="flex flex-col">
                                                    {VISITS_DATA.map((visit, idx) => (
                                                        <VisitScheduleRow
                                                            key={visit.id}
                                                            index={idx}
                                                            visit={visit}
                                                            expandedVisitId={expandedVisitId}
                                                            onToggleExpand={setExpandedVisitId}
                                                            onSelectForm={handleSelectForm}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Layout B: VISITS TAB (Integrated Table View) */}
                            {activeMiniTab === 'visits' && (
                                <>
                                    <div className="flex items-center justify-between py-4 mb-4 gap-4 shrink-0">
                                        <div className="flex items-center gap-5">
                                            <div className="flex items-center gap-5">
                                                <div className="w-[6px] h-[6px] bg-[#DEDEDE]" />
                                                <span className="text-[14px] font-bold text-[#DEDEDE] font-inter uppercase tracking-wide">Visit Schedule</span>
                                            </div>
                                        </div>

                                        <div className="flex-1 max-w-[520px] h-[48px] bg-white dark:bg-[#1A1F2B] rounded-[16px] px-4 flex items-center gap-4 border border-[#DEDEDE] dark:border-white/5 shadow-inner focus-within:border-[#348DE1]/50 transition-all">
                                            <Search className="w-5 h-5 text-[#9CA3AF]" />
                                            <input
                                                type="text"
                                                placeholder="Search visits..."
                                                className="bg-transparent border-none outline-none text-[15px] text-[#242A35] dark:text-white w-full placeholder:text-[#9CA3AF]"
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-[#050713] border border-gray-200 dark:border-[#14233D] rounded-[20px] shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.15)] dark:shadow-[0px_15px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col mb-10">
                                        <div className="grid grid-cols-[1fr_1fr_100px_100px_30px] px-5 pt-2 pb-1 items-center">
                                            <span className="text-[13px] font-semibold text-[#909090] font-inter">Visit Name</span>
                                            <span className="text-[13px] font-semibold text-[#909090] font-inter">Form Progress</span>
                                            <span className="text-[13px] font-semibold text-[#909090] font-inter text-center">SDV Status</span>
                                            <span className="text-[13px] font-semibold text-[#909090] font-inter text-center">Queries</span>
                                            <div />
                                        </div>

                                        <div className="flex flex-col">
                                            {VISITS_DATA.map((visit, idx) => (
                                                <VisitScheduleRow
                                                    key={visit.id}
                                                    index={idx}
                                                    visit={visit}
                                                    expandedVisitId={expandedVisitId}
                                                    onToggleExpand={setExpandedVisitId}
                                                    onSelectForm={setSelectedForm}
                                                    onNavigate={() => {
                                                        setSelectedVisit(visit);
                                                        setTableLevel('forms');
                                                        setActiveMiniTab('forms');
                                                        const params = liveParams();
                                                        params.set('visit', visit.id);
                                                        pushParams(params);
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Layout C: FORMS TAB (Integrated Table View) */}
                            {activeMiniTab === 'forms' && (
                                <>
                                    <div className="flex items-center justify-between py-4 mb-4 gap-4 shrink-0">
                                        <div className="flex items-center gap-5">
                                            <div className="flex items-center gap-5">
                                                <div className="w-1.5 h-1.5 bg-[#DEDEDE]" />
                                                <span className="text-[20px] font-bold text-white font-inter">Forms</span>
                                            </div>
                                        </div>

                                        <div className="flex-1 max-w-[520px] h-[48px] bg-white dark:bg-[#1A1F2B] rounded-[16px] px-4 flex items-center gap-4 border border-[#DEDEDE] dark:border-white/5 shadow-inner focus-within:border-[#348DE1]/50 transition-all">
                                            <Search className="w-5 h-5 text-[#9CA3AF]" />
                                            <input
                                                type="text"
                                                placeholder="Search forms..."
                                                className="bg-transparent border-none outline-none text-[15px] text-[#242A35] dark:text-white w-full placeholder:text-[#9CA3AF]"
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-white/85 dark:bg-[#242A35] rounded-[24px] shadow-2xl border border-white dark:border-[#364153] overflow-hidden flex flex-col mb-10">
                                        <div className="grid grid-cols-[1fr_200px_120px] px-8 py-5 border-b border-[#364153]/50 items-center">
                                            <span className="text-[13px] font-bold text-[#909090] uppercase tracking-wide">Form Name</span>
                                            <span className="text-[13px] font-bold text-[#909090] uppercase tracking-wide">Status</span>
                                            <div />
                                        </div>

                                        <div className="flex flex-col">
                                            {FORMS_DATA.map((form, idx) => (
                                                <div
                                                    key={idx}
                                                    className={cn(
                                                        "grid grid-cols-[1fr_200px_120px] items-center px-8 py-6 group transition-colors hover:bg-[#348DE1]/5 cursor-pointer border-b border-border-primary dark:border-white/5 last:border-none",
                                                        idx % 2 === 0
                                                            ? "bg-bg-card dark:bg-[#121620]"
                                                            : "bg-bg-muted dark:bg-[#1A1F2B]/30"
                                                    )}
                                                >
                                                    <div className="flex flex-col grow">
                                                        <span className="text-[15px] font-bold text-[#348DE1] hover:underline tracking-wide">{form.name}</span>
                                                    </div>
                                                    <div className="flex">
                                                        <div className="h-[28px] px-5 rounded-full bg-[#13B268]/15 text-[#13B268] flex items-center justify-center font-bold text-[11px] uppercase tracking-widest">
                                                            Completed
                                                        </div>
                                                    </div>
                                                    <div className="flex justify-end">
                                                        <button
                                                            className="h-[36px] px-6 rounded-full border border-[#348DE1] text-[#348DE1] text-[13px] font-bold hover:bg-[#348DE1] hover:text-white transition-all shadow-sm"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setSelectedForm(form);
                                                            }}
                                                        >
                                                            View
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* ════════════════════════════════════════════════════
                EXIT CONFIRMATION MODAL
            ════════════════════════════════════════════════════ */}
            {isExitModalOpen && (
                <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-[12px] animate-in fade-in duration-300"
                        onClick={() => setIsExitModalOpen(false)}
                    />

                    {/* Modal Content */}
                    <div className="relative w-full max-w-[440px] bg-white/90 dark:bg-[#1C2533]/90 backdrop-blur-[20px] rounded-[32px] overflow-hidden shadow-[0px_32px_64px_-12px_rgba(0,0,0,0.14)] border border-white/50 dark:border-white/10 animate-in zoom-in-95 duration-300">
                        {/* Status Brand Header */}
                        <div
                            className="h-[120px] w-full flex items-center justify-center relative overflow-hidden"
                            style={{
                                background: 'linear-gradient(224deg, rgba(230, 93, 83, 0.1) 0%, rgba(230, 93, 83, 0.25) 100%)'
                            }}
                        >
                            {/* Decorative Blobs */}
                            <div className="absolute top-[-20%] left-[-10%] w-[120px] h-[120px] bg-[#E65D53]/20 rounded-full blur-[30px]" />
                            <div className="absolute bottom-[-20%] right-[-10%] w-[100px] h-[100px] bg-[#E65D53]/10 rounded-full blur-[25px]" />

                            <div className="w-[64px] h-[64px] bg-white dark:bg-bg-card rounded-[22px] flex items-center justify-center shadow-lg transform rotate-3">
                                <Home className="w-[30px] h-[30px] text-[#E65D53]" />
                            </div>
                        </div>

                        <div className="p-8 pt-6 flex flex-col items-center text-center">
                            <h3 className="text-[#364153] dark:text-white text-[24px] font-bold leading-tight mb-2">Back to Dashboard?</h3>
                            <p className="text-[#637381] dark:text-[#B9B9B9] text-[16px] font-medium max-w-[280px]">
                                Are you sure you want to exit the current study session?
                            </p>

                            <div className="w-full flex flex-col gap-3 mt-8">
                                <button
                                    onClick={() => router.push('/dashboard')}
                                    className="w-full h-[52px] bg-[#E65D53] hover:bg-[#D54D43] text-white rounded-[16px] font-bold text-[16px] shadow-lg shadow-[#E65D53]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    Yes, Back to Home
                                </button>
                                <button
                                    onClick={() => setIsExitModalOpen(false)}
                                    className="w-full h-[52px] bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#637381] dark:text-[#B9B9B9] rounded-[16px] font-bold text-[16px] transition-all"
                                >
                                    Stay on this Page
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ════════════════════════════════════════════════════
                DELETE CONFIRMATION MODAL
            ════════════════════════════════════════════════════ */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-[3000] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-[8px] animate-in fade-in duration-300"
                        onClick={() => setIsDeleteModalOpen(false)}
                    />

                    {/* Modal Content */}
                    <div className="relative w-full max-w-[440px] bg-[#141925] rounded-[32px] overflow-hidden shadow-[0px_32px_64px_-12px_rgba(0,0,0,0.5)] border border-white/10 animate-in zoom-in-95 duration-300 p-8">
                        <h3 className="text-white text-[24px] font-bold leading-tight mb-4">Delete Site</h3>
                        <p className="text-[#B9B9B9] text-[16px] font-medium mb-10">
                            Are you sure you want to delete this site?
                        </p>

                        <div className="flex items-center justify-end gap-3">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="px-8 h-[48px] bg-white/5 hover:bg-white/10 text-white rounded-[16px] font-bold text-[15px] transition-all border border-white/10"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDeleteSite}
                                className="px-8 h-[48px] bg-[#E65D53] hover:bg-[#D54D43] text-white rounded-[16px] font-bold text-[15px] transition-all shadow-lg shadow-[#E65D53]/20"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx global>{`
                .subsidebar-scroll::-webkit-scrollbar {
                    display: none;
                }
                .subsidebar-scroll {
                    -ms-overflow-style: none;  /* IE and Edge */
                    scrollbar-width: none;  /* Firefox */
                }
            `}</style>
        </div>
    );
}

export default function StudyDetailsPage() {
    return (
        <React.Suspense fallback={<div className="flex items-center justify-center h-screen"><Loader2 className="w-8 h-8 animate-spin text-[#348DE1]" /></div>}>
            <StudyDetailsInnerPage />
        </React.Suspense>
    );
}
