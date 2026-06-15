export const dashboardKeys = {
    all: ['dashboard'] as const,
    invitations: () => [...dashboardKeys.all, 'invitations'] as const,
    myStudies: () => [...dashboardKeys.all, 'myStudies'] as const,
    invitedStudies: () => [...dashboardKeys.all, 'invitedStudies'] as const,
    subscription: () => [...dashboardKeys.all, 'subscription'] as const,
    stats: () => [...dashboardKeys.all, 'stats'] as const,
    sites: (studyId: string) => [...dashboardKeys.all, 'sites', studyId] as const,
    visits: (studyId: string) => [...dashboardKeys.all, 'visits', studyId] as const,
    jobs: (studyId: string) => [...dashboardKeys.all, 'jobs', studyId] as const,
};
