export interface Invitation {
    id: string;
    studyId?: string;
    invitedBy: string;
    studyName: string;
    invitedDate: string;
    role: string;
}

export interface MyStudy {
    id: string;
    studyId?: string;
    title: string;
    createDate: string;
    role: string;
    lastAccessed: string;
    subjects: number;
    queries: number;
    status: string;
    showRecent?: boolean;
}

export interface InvitedStudy {
    id: string;
    studyId?: string;
    title: string;
    createDate: string;
    role: string;
    lastAccessed: string;
    subjects: number;
    showRecent?: boolean;
}

export interface Transaction {
    id: string;
    date: string;
    description: string;
    amount: string;
    status: string;
}

export interface Subscription {
    plan: string;
    pricing: string;
    nextInvoice: string;
    transactions: Transaction[];
}

export interface DashboardStats {
    userName: string;
    role: string;
    totalStudies: number;
    invitedStudiesCount: number;
    invitationCount: number;
    isPremium: boolean;
}

export type JobStatus = 'In Status' | 'Scheduled' | 'Failed' | 'Completed';

export interface Job {
    id: string;
    type: string;
    fileName: string;
    studyName: string;
    studyId: string;
    date: string;
    time: string;
    status: JobStatus | string;
    hasDownload?: boolean;
}

export interface Site {
    id: string;
    siteName: any;
    siteNo?: number;
    PrincipalInvestigator?: any;
    externalId?: number;
    enrolledSubjects?: number;
    enrolledGoal?: number;
    enrolledLimit?: number;
    siteAddress: string;
    address2: string | null;
    city: string;
    state: any;
    stateId?: number;
    zipCode: string;
    country: any;
    countryId?: number;
    phoneNumber: string;
    studyId: string;
    actorId?: string;
}
