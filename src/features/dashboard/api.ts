import { ENDPOINTS } from '@/core/endpoints';
import { apiFetch } from '@/core/api';
import type { Invitation, MyStudy, InvitedStudy, Subscription, DashboardStats, Site, Job } from './domain/types';

export interface InvitationApiResponse {
    isSucceeded: boolean;
    statusCode: number;
    message: string;
    data: Array<{
        id: string;
        invitedAt: string;
        study: {
            name: string;
            id: string;
            studyId?: string;
        } | null;
        inviter: {
            fullName: string;
            userRoles?: Array<{
                role: { name: string };
            }>;
        } | null;
    }>;
}

export async function fetchInvitations(userId: string): Promise<Invitation[]> {
    const response = await apiFetch(ENDPOINTS.dashboard.invitations(userId));
    if (!response.ok) throw new Error('Failed to fetch invitations');

    const result: InvitationApiResponse = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch invitations');

    return result.data.map(item => ({
        id: item.id,
        studyId: item.study?.studyId,
        invitedBy: item.inviter?.fullName ?? 'Unknown',
        studyName: item.study?.name ?? 'Unknown Study',
        invitedDate: new Date(item.invitedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }),
        role: item.inviter?.userRoles?.[0]?.role?.name ?? 'Member',
    }));
}

export interface StudyApiResponse {
    isSucceeded: boolean;
    statusCode: number;
    message: string;
    data: Array<{
        id: string;
        studyId?: string;
        name: string;
        description: string;
        createdAt: string;
        lastaccesseddate: string;
        entityState: number;
        subjectsCount?: number;
        queriesCount?: number;
        roleName?: string;
    }>;
}

export async function fetchMyStudies(userId: string): Promise<MyStudy[]> {
    const response = await apiFetch(ENDPOINTS.study.listByUser(userId));
    if (!response.ok) throw new Error('Failed to fetch my studies');

    const result: StudyApiResponse = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch studies');
    return result.data.map((item, index) => ({
        id: item.id,
        studyId: item.studyId,
        title: item.name,
        createDate: new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        role: item.roleName || 'Admin',
        lastAccessed: item.lastaccesseddate ? new Date(item.lastaccesseddate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never',
        subjects: item.subjectsCount ?? 0,
        queries: item.queriesCount ?? 0,
        status: item.entityState === 1 ? 'Active' : 'Inactive',
        showRecent: index === 0,
    }));
}

export interface InvitedStudyApiResponse {
    isSucceeded: boolean;
    statusCode: number;
    message: string;
    data: Array<{
        id: string;
        studyId: string;
        study: {
            name: string;
            description: string;
            id: string;
            createdAt: string;
            lastaccesseddate: string;
            entityState: number;
        } | null;
        invitedAt: string;
        status: number;
        roleName?: string;
        subjectsCount?: number;
    }>;
}

export async function fetchInvitedStudies(userId: string): Promise<InvitedStudy[]> {
    const response = await apiFetch(ENDPOINTS.dashboard.invitedStudies(userId));
    if (!response.ok) throw new Error('Failed to fetch invited studies');

    const result: InvitedStudyApiResponse = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch invited studies');

    return result.data.map((item, index) => ({
        id: item.study?.id || item.id,
        studyId: item.studyId,
        title: item.study?.name || 'Unknown Study',
        createDate: item.study?.createdAt ? new Date(item.study.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Unknown',
        role: item.roleName || 'Member',
        lastAccessed: item.study?.lastaccesseddate ? new Date(item.study.lastaccesseddate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never',
        subjects: item.subjectsCount ?? 0,
        showRecent: index === 0,
    }));
}

export async function fetchSubscription(): Promise<Subscription> {
    // Return mock data directly
    return {
        plan: "Premium Professional",
        pricing: "$99 / Month",
        nextInvoice: "April 24, 2026",
        transactions: [
            {
                id: "TRX-45920",
                date: "Mar 24, 2026",
                description: "Premium Professional - Monthly",
                amount: "$99.00",
                status: "Paid"
            },
            {
                id: "TRX-45811",
                date: "Feb 24, 2026",
                description: "Premium Professional - Monthly",
                amount: "$99.00",
                status: "Paid"
            }
        ]
    };
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
    const response = await apiFetch(ENDPOINTS.dashboard.stats);
    if (!response.ok) throw new Error('Failed to fetch dashboard stats');
    return response.json();
}

// --- Study Mutations ---

export interface SaveStudyPayload {
    id: string;
    name: string;
    description: string;
    anticipatedEnrollmentCount: number;
    actorId: string;
}

export interface SaveStudyResponse {
    isSucceeded: boolean;
    statusCode: number;
    message: string;
    messagesDetails: null | string;
    data: { id: string } | null;
}

export async function saveStudy(payload: SaveStudyPayload): Promise<SaveStudyResponse> {
    const response = await apiFetch(ENDPOINTS.study.save, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Failed to save study');
    const result: SaveStudyResponse = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to create study');
    return result;
}

export async function exitStudy(studyId: string): Promise<void> {
    const url = ENDPOINTS.study.exit(studyId);
    console.log('[API] Exit Study calling:', url);
    const response = await apiFetch(url, {
        method: 'PUT',
    });
    console.log('[API] Exit Study response status:', response.status);
    if (!response.ok) {
        const errorText = await response.text();
        console.error('[API] Exit Study failed:', errorText);
        throw new Error(errorText || 'Failed to exit study');
    }
}


// --- Study Queries ---

export async function fetchStudyById(studyId: string): Promise<MyStudy> {
    const response = await apiFetch(ENDPOINTS.study.getById(studyId));
    if (!response.ok) throw new Error('Failed to fetch study details');

    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch study details');

    const item = result.data;
    return {
        id: item.id,
        title: item.name,
        createDate: new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        role: item.roleName || 'Admin',
        lastAccessed: item.lastaccesseddate ? new Date(item.lastaccesseddate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never',
        subjects: item.subjectsCount ?? 0,
        queries: item.queriesCount ?? 0,
        status: item.entityState === 1 ? 'Active' : 'Inactive',
    };
}

export interface UserStudyDetailsApiResponse {
    isSucceeded: boolean;
    statusCode: number;
    message: string;
    data: {
        studies: Array<{
            id: string;
            studyId: string;
            name: string;
            description: string;
            entityState: number;
            status: string;
            sites: Array<{
                id: string;
                siteName: string;
                siteAddress: string;
                city: string;
                state: string;
                country: string;
            }>;
        }>;
        pendingInvitations: Array<any>;
        acceptedInvitations: Array<{
            invitationId: string;
            studyId: string;
            studyName: string;
            status: string;
            invitedAt: string;
            sites: Array<{
                id: string;
                siteName: string;
                siteAddress: string;
                city: string;
                state: string;
                country: string;
            }>;
        }>;
    };
}

export async function fetchUserStudyDetails(userId: string) {
    const response = await apiFetch(ENDPOINTS.study.detailsByUser(userId));
    if (!response.ok) throw new Error('Failed to fetch user study details');

    const result: UserStudyDetailsApiResponse = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch user study details');

    return result.data;
}


// --- User Mutations ---

export interface UserProfile {
    id: string;
    userName: string;
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    twoFactorEnabled: boolean;
    twoFAWithAuthenticatorApp?: boolean;
    twoFAWithEmail?: boolean;
    twoFAWithSMS?: boolean;
    emailConfirmed?: boolean;
    phoneNumberConfirmed?: boolean;
    role?: string;
}

export async function fetchUserById(id: string): Promise<UserProfile> {
    const response = await apiFetch(ENDPOINTS.user.getById(id));
    if (!response.ok) throw new Error('Failed to fetch user profile');

    const result = await response.json();
    
    // Handle both wrapped { isSucceeded: true, data: { ... } } and raw { ... } responses
    if (result && typeof result === 'object' && 'isSucceeded' in result) {
        if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch user profile');
        return result.data;
    }

    return result;
}

export interface UpdateUserPayload {
    id: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
}

export async function updateUser(payload: UpdateUserPayload): Promise<void> {
    const response = await apiFetch(ENDPOINTS.user.update, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (response.ok) return;

    if (response.status === 400) {
        const errors: string[] = await response.json();
        throw new Error(errors.join('\n'));
    }

    throw new Error('Failed to update profile. Please try again.');
}

export interface EnableTwoFactorResponse {
    authenticatorUri: string;
    sharedKey: string;
}

export async function enableTwoFactor(method: 'Authenticator' | 'SMS' | 'EMAIL'): Promise<EnableTwoFactorResponse> {
    const response = await apiFetch(ENDPOINTS.user.enableTwoFactor, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ TwoFactorMethod: method }),
    });

    if (response.ok) {
        return response.json();
    }

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to enable Two-Factor Authentication');
}

export async function disableTwoFactor(): Promise<void> {
    const response = await apiFetch(ENDPOINTS.user.disableTwoFactor, {
        method: 'POST',
    });

    if (response.ok) return;

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to disable Two-Factor Authentication');
}

export async function verifyTwoFactor(code: string): Promise<void> {
    const response = await apiFetch(ENDPOINTS.user.verifyTwoFactor, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
    });

    if (response.ok) return;

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to verify Two-Factor Authentication');
}

export interface ChangePasswordPayload {
    currentPassword: string;
    newPassword: string;
}

export async function changePassword(payload: ChangePasswordPayload): Promise<void> {
    const response = await apiFetch(ENDPOINTS.user.changePassword, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (response.ok) return; // 200 has empty body

    if (response.status === 400) {
        // 400 returns string[] of error messages
        const errors: string[] = await response.json();
        throw new Error(errors.join('\n'));
    }

    throw new Error('Failed to change password. Please try again.');
}

// --- Invitation Mutations ---

export interface InvitationActionResponse {
    isSucceeded: boolean;
    statusCode: number;
    message: string;
    messagesDetails: null | string;
    data: string;
}

export async function acceptInvitation(invitationId: string): Promise<InvitationActionResponse> {
    const response = await apiFetch(ENDPOINTS.studyInvitation.accept(invitationId), {
        method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to accept invitation');
    const result: InvitationActionResponse = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to accept invitation');
    return result;
}

export async function rejectInvitation(invitationId: string): Promise<InvitationActionResponse> {
    const response = await apiFetch(ENDPOINTS.studyInvitation.reject(invitationId), {
        method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to reject invitation');
    const result: InvitationActionResponse = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to reject invitation');
    return result;
}


export type SiteDetail = Site;

export interface SiteListingApiResponse {
    isSucceeded: boolean;
    data: SiteDetail[];
}

export async function fetchSitesByStudyId(studyId: string): Promise<SiteDetail[]> {
    const response = await apiFetch(ENDPOINTS.sites.listByStudy(studyId));
    if (!response.ok) throw new Error('Failed to fetch sites');
    const result: SiteListingApiResponse = await response.json();
    if (!result.isSucceeded) throw new Error('Failed to fetch sites from API');
    return result.data || [];
}

export async function fetchSiteById(siteId: string): Promise<SiteDetail> {
    const response = await apiFetch(ENDPOINTS.sites.getById(siteId));
    if (!response.ok) throw new Error('Failed to fetch site details');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch site details');
    return result.data;
}

export async function saveSite(payload: SiteDetail): Promise<void> {
    const response = await apiFetch(ENDPOINTS.sites.save, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Failed to save site');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to save site');
}

export async function updateSite(payload: SiteDetail): Promise<void> {
    const response = await apiFetch(ENDPOINTS.sites.update, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Failed to update site');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to update site');
}

export async function deleteSite(siteId: string): Promise<void> {
    const response = await apiFetch(ENDPOINTS.sites.delete(siteId), {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete site');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to delete site');
}

export interface MyJobApiResponse {
    isSucceeded: boolean;
    data: Array<{
        id: string;
        userName: string;
        userEmail: string;
        jobType: string;
        studyId: string;
        studyName: string;
        fileName: string;
        filePath: string;
        lastModifiedDate: string;
        lastModifiedTime: string;
        entityState: number;
    }>;
}

export async function fetchJobsByStudyId(studyId: string): Promise<Job[]> {
    const response = await apiFetch(ENDPOINTS.jobs.listByStudy(studyId));
    if (!response.ok) throw new Error('Failed to fetch jobs');
    const result: MyJobApiResponse = await response.json();
    return result.data.map(item => ({
        id: item.id,
        type: item.jobType || 'Subject Data Export',
        fileName: item.fileName || 'export.xlsx',
        studyName: item.studyName || 'Unnamed Study',
        studyId: item.studyId,
        date: item.lastModifiedDate ? new Date(item.lastModifiedDate).toLocaleDateString('en-GB') : 'N/A',
        time: item.lastModifiedTime || '00:00',
        status: item.entityState === 1 ? 'Completed' : item.entityState === 2 ? 'In-Progress' : 'Failed',
        hasDownload: item.entityState === 1
    }));
}

export async function fetchAllJobs(): Promise<Job[]> {
    const response = await apiFetch(ENDPOINTS.jobs.listAll);
    if (!response.ok) throw new Error('Failed to fetch all jobs');
    const result: MyJobApiResponse = await response.json();
    return result.data.map(item => ({
        id: item.id,
        type: item.jobType || 'Data Export',
        fileName: item.fileName || 'export.xlsx',
        studyName: item.studyName || 'N/A',
        studyId: item.studyId,
        date: item.lastModifiedDate ? new Date(item.lastModifiedDate).toLocaleDateString('en-GB') : 'N/A',
        time: item.lastModifiedTime || '00:00',
        status: item.entityState === 1 ? 'Completed' : item.entityState === 2 ? 'In-Progress' : 'Failed',
        hasDownload: item.entityState === 1
    }));
}

export interface UpdateSettingsPayload {
    id: string;
    twoFAEnabledForAllUsers: boolean;
    lockoutEnabled: boolean;
    slidingExpiration: boolean;
    defaultLockoutTimeSpanInMinutes: number;
    maxFailedAccessAttempts: number;
    requireDigit: boolean;
    requireLowercase: boolean;
    requireUppercase: boolean;
    requireNonAlphanumeric: boolean;
    requiredLength: number;
    requiredUniqueChars: number;
    temporaryLockout: boolean;
    permanentLockout: boolean;
    maxFailedAccessAttemptsForPermanentLockout: number;
    passwordExpiryDays: number;
    passwordReuseDays: number;
    passwordExpiry: boolean;
    passwordReuse: boolean;
}

export interface VisitDetail {
    id: string;
    visitName: string;
    visitCode: string;
    externalId: string;
    isBaseline: boolean;
    allowRepeat: boolean;
    minVisits: number;
    maxVisits: number;
    labelFormat: number; // 1: Auto-Sequence, 2: Manual
    allowLabelChange: boolean;
    completionLevel?: number;
    totalCompletion?: number;
    studyId: string;
    actorId?: string;
}

export async function updateSettings(payload: UpdateSettingsPayload): Promise<void> {
    const response = await apiFetch(ENDPOINTS.settings.update, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (response.ok) return;

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to update security settings');
}

export async function fetchSettings(): Promise<UpdateSettingsPayload | null> {
    try {
        const response = await apiFetch(ENDPOINTS.settings.get);
        if (!response.ok) return null;

        const result = await response.json();
        
        // Handle raw response (direct object) vs wrapped response
        if (result && typeof result === 'object') {
            if ('isSucceeded' in result) {
                if (!result.isSucceeded) {
                    console.warn('[API] fetchSettings returned success: false -', result.message);
                    return null;
                }
                return result.data;
            }
            // If it has 'id', it's likely the raw settings object
            if ('id' in result) {
                return result as UpdateSettingsPayload;
            }
        }

        return null;
    } catch (error) {
        console.error('[API] Error in fetchSettings:', error);
        return null;
    }
}

export async function approveLoginRequest(connectionId: string): Promise<void> {
    const response = await apiFetch(ENDPOINTS.notification.approveLogin, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ connectionId }),
    });
    if (!response.ok) throw new Error('Failed to approve login request');
}

export async function rejectLoginRequest(connectionId: string): Promise<void> {
    const response = await apiFetch(ENDPOINTS.notification.rejectLogin, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ connectionId }),
    });
    if (!response.ok) throw new Error('Failed to reject login request');
}
// --- Platform User Management ---

export interface PlatformUser {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    userName: string;
    entityState: number; // 1: Active, 2: Inactive, 3: Deleted, 4: Archived
    studyCount?: number;
}

export interface PlatformUserApiResponse {
    isSucceeded: boolean;
    data: PlatformUser[];
    message?: string;
}

export async function fetchPlatformUsers(): Promise<PlatformUser[]> {
    const response = await apiFetch(ENDPOINTS.userAdmin.getAllUsers);
    if (!response.ok) throw new Error('Failed to fetch platform users');

    const result = await response.json();

    // Handle both wrapped { isSucceeded: true, data: [...] } and raw [...] responses
    if (Array.isArray(result)) {
        return result;
    }

    if (result && typeof result === 'object' && result.isSucceeded) {
        return result.data || [];
    }

    throw new Error(result?.message || 'Failed to fetch platform users');
}

export interface CreatePlatformUserPayload {
    firstName: string;
    lastName: string;
    email: string;
    userName: string;
    phoneNumber: string;
    TwoFAWithAuthenticatorApp: boolean;
}

export async function provisionPlatformUser(payload: CreatePlatformUserPayload): Promise<void> {
    const response = await apiFetch(ENDPOINTS.userAdmin.createUser, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (response.ok) return;

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to provision new platform user');
}

export interface UpdateUserStatusPayload {
    UserId: string;
    EntityState: number;
}

export async function updateUserStatus(userId: string, entityState: number): Promise<void> {
    const payload: UpdateUserStatusPayload = { UserId: userId, EntityState: entityState };
    const response = await apiFetch(ENDPOINTS.userAdmin.updateStatus, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (response.ok) return;

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to update user status');
}

export async function disableLockout(userId: string): Promise<void> {
    const response = await apiFetch(ENDPOINTS.userAdmin.disableLockout, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ UserId: userId }),
    });

    if (response.ok) return;

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to disable user lockout');
}

export interface GrantRevokeStudyAccessPayload {
    StudyId: string;
    UserId: string;
    EntityState: number; // 1 for grant, 2 for revoke
}

export async function grantRevokeStudyAccess(payload: GrantRevokeStudyAccessPayload): Promise<void> {
    const response = await apiFetch(ENDPOINTS.study.grantRevokeAccess, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (response.ok) return;

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to update study access');
}

export async function fetchVisitsByStudyId(studyId: string): Promise<VisitDetail[]> {
    const response = await apiFetch(ENDPOINTS.visit.listByStudy(studyId));
    if (!response.ok) throw new Error('Failed to fetch visits');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch visits');
    return result.data || [];
}

export async function saveVisit(payload: VisitDetail): Promise<void> {
    const response = await apiFetch(ENDPOINTS.visit.save, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Failed to save visit');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to save visit');
}

export async function updateVisit(payload: VisitDetail): Promise<void> {
    const response = await apiFetch(ENDPOINTS.visit.update, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Failed to update visit');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to update visit');
}

export async function deleteVisit(id: string): Promise<void> {
    const response = await apiFetch(ENDPOINTS.visit.delete(id), {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete visit');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to delete visit');
}

export async function updateVisitOrder(payload: { studyId: string; visitIds: string[] }): Promise<void> {
    const response = await apiFetch(ENDPOINTS.visit.updateOrder, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Failed to update visit order');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to update visit order');
}

export interface Country {
    id: string;
    countryName: string;
}

export interface State {
    id: string;
    stateName: string;
}

export async function fetchCountries(): Promise<Country[]> {
    const response = await apiFetch(ENDPOINTS.countries.getAll);
    if (!response.ok) throw new Error('Failed to fetch countries');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch countries');
    
    // Map API 'name' to 'countryName' for UI compatibility
    return (result.data || []).map((c: any) => ({
        id: c.id.toString(),
        countryName: c.name || c.countryName || 'Unknown'
    }));
}

export async function fetchStatesByCountryId(countryId: string): Promise<State[]> {
    const response = await apiFetch(ENDPOINTS.countries.getStatesByCountry(countryId));
    if (!response.ok) throw new Error('Failed to fetch states');
    const result = await response.json();
    if (!result.isSucceeded) throw new Error(result.message || 'Failed to fetch states');
    
    // Map API 'name' to 'stateName' for UI compatibility
    return (result.data || []).map((s: any) => ({
        id: s.id.toString(),
        stateName: s.name || s.stateName || 'Unknown'
    }));
}
