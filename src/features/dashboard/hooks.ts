import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from './query-keys';
import {
    fetchInvitations,
    fetchMyStudies,
    fetchInvitedStudies,
    fetchSubscription,
    fetchDashboardStats,
    updateUser,
    changePassword,
    enableTwoFactor,
    disableTwoFactor,
    verifyTwoFactor,
    saveStudy,
    exitStudy,
    acceptInvitation,
    rejectInvitation,
    fetchStudyById,
    fetchSitesByStudyId,
    fetchSiteById,
    saveSite,
    updateSite,
    deleteSite,
    fetchVisitsByStudyId,
    saveVisit,
    updateVisit,
    deleteVisit,
    updateVisitOrder,
    fetchJobsByStudyId,
    fetchAllJobs,
    fetchUserById,
    approveLoginRequest,
    rejectLoginRequest
} from './api';
import type { 
    SaveStudyPayload, 
    ChangePasswordPayload, 
    UpdateUserPayload, 
    SiteDetail, 
    VisitDetail, 
    UserProfile 
} from './api';
import type { MyStudy, InvitedStudy, Site, Job } from './domain/types';
import { useAuth } from "react-oidc-context";

export function useEnableTwoFactor() {
    const queryClient = useQueryClient();
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';

    return useMutation({
        mutationFn: (method: 'Authenticator' | 'SMS' | 'EMAIL') => enableTwoFactor(method),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user', userId] });
        },
    });
}

export function useDisableTwoFactor() {
    const queryClient = useQueryClient();
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';

    return useMutation({
        mutationFn: () => disableTwoFactor(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user', userId] });
        },
    });
}

export function useVerifyTwoFactor() {
    const queryClient = useQueryClient();
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';

    return useMutation({
        mutationFn: (code: string) => verifyTwoFactor(code),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user', userId] });
        },
    });
}

export function useInvitations() {
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';
    return useQuery({
        queryKey: [...dashboardKeys.invitations(), userId],
        queryFn: () => fetchInvitations(userId),
        enabled: true,
    });
}

export function useMyStudies() {
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';
    return useQuery<MyStudy[], Error>({
        queryKey: [...dashboardKeys.myStudies(), userId],
        queryFn: () => fetchMyStudies(userId),
        enabled: true,
    });
}

export function useInvitedStudies() {
    const auth = useAuth();
    const userId = auth.user?.profile?.sub || '2a1fcbd9-600f-4c39-8467-b87c95880169';
    return useQuery<InvitedStudy[], Error>({
        queryKey: [...dashboardKeys.invitedStudies(), userId],
        queryFn: () => fetchInvitedStudies(userId),
        enabled: true,
    });
}

export function useSubscription() {
    return useQuery({
        queryKey: dashboardKeys.subscription(),
        queryFn: fetchSubscription,
    });
}

export function useDashboardStats() {
    return useQuery({
        queryKey: dashboardKeys.stats(),
        queryFn: fetchDashboardStats,
    });
}

export function useSaveStudy() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: SaveStudyPayload) => saveStudy(payload),
        onSuccess: () => {
            // Invalidate the my-studies cache so the list refreshes automatically
            queryClient.invalidateQueries({ queryKey: dashboardKeys.myStudies() });
        },
    });
}

export function useExitStudy() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (studyId: string) => exitStudy(studyId),
        onSuccess: () => {
            // Invalidate studies list to refresh dashboard
            queryClient.invalidateQueries({ queryKey: dashboardKeys.myStudies() });
        },
    });
}

export function useChangePassword() {
    return useMutation({
        mutationFn: (payload: ChangePasswordPayload) => changePassword(payload),
    });
}

export function useAcceptInvitation() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (invitationId: string) => acceptInvitation(invitationId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.invitations() });
        },
    });
}

export function useRejectInvitation() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (invitationId: string) => rejectInvitation(invitationId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.invitations() });
        },
    });
}



export function useStudyById(studyId: string) {
    return useQuery({
        queryKey: ['study', studyId],
        queryFn: () => fetchStudyById(studyId),
        enabled: !!studyId,
    });
}

export function useUserById(userId: string) {
    return useQuery<UserProfile, Error>({
        queryKey: ['user', userId],
        queryFn: () => fetchUserById(userId),
        enabled: !!userId,
    });
}

export function useUpdateUser() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: UpdateUserPayload) => updateUser(payload),
        onSuccess: (_data, variables) => {
            // Refetch user profile to reflect latest saved values
            queryClient.invalidateQueries({ queryKey: ['user', variables.id] });
        },
    });
}

export function useVisitsByStudyId(studyId: string) {
    return useQuery({
        queryKey: dashboardKeys.visits(studyId),
        queryFn: () => fetchVisitsByStudyId(studyId),
        enabled: !!studyId,
    });
}

export function useSaveVisit(studyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: VisitDetail) => saveVisit(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.visits(studyId) });
        },
    });
}

export function useUpdateVisit(studyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: VisitDetail) => updateVisit(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.visits(studyId) });
        },
    });
}

export function useDeleteVisit(studyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (visitId: string) => deleteVisit(visitId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.visits(studyId) });
        },
    });
}

export function useUpdateVisitOrder(studyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (visitIds: string[]) => updateVisitOrder({ studyId, visitIds }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.visits(studyId) });
        },
    });
}
export function useSitesByStudyId(studyId: string) {
    return useQuery({
        queryKey: dashboardKeys.sites(studyId),
        queryFn: () => fetchSitesByStudyId(studyId),
        enabled: !!studyId,
    });
}

export function useSiteById(siteId: string) {
    return useQuery({
        queryKey: ['site', siteId],
        queryFn: () => fetchSiteById(siteId),
        enabled: !!siteId,
    });
}

export function useSaveSite(studyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: SiteDetail) => saveSite(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.sites(studyId) });
        },
    });
}

export function useUpdateSite(studyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: SiteDetail) => updateSite(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.sites(studyId) });
        },
    });
}

export function useDeleteSite(studyId: string) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (siteId: string) => deleteSite(siteId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: dashboardKeys.sites(studyId) });
        },
    });
}

export function useJobsByStudyId(studyId: string, options?: { enabled?: boolean }) {
    return useQuery({
        queryKey: dashboardKeys.jobs(studyId),
        queryFn: () => fetchJobsByStudyId(studyId),
        enabled: (options?.enabled ?? true) && !!studyId,
    });
}

export function useAllJobs(options?: { enabled?: boolean }) {
    return useQuery({
        queryKey: ['jobs', 'all'],
        queryFn: fetchAllJobs,
        enabled: options?.enabled ?? true,
    });
}

export function useApproveLogin() {
    return useMutation({
        mutationFn: (connectionId: string) => approveLoginRequest(connectionId),
    });
}

export function useRejectLogin() {
    return useMutation({
        mutationFn: (connectionId: string) => rejectLoginRequest(connectionId),
    });
}
