export const USER_SERVICE_URL = process.env.NEXT_PUBLIC_USER_SERVICE_URL ?? 'https://edc-backend-api-b9hnhbeyfkdqgyhu.northcentralus-01.azurewebsites.net';
export const STUDY_SERVICE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://edc-devapi-ebdcd5ahc3g7h5bz.northcentralus-01.azurewebsites.net';

export const ENDPOINTS = {
    dashboard: {
        invitations: (userId: string) => `${STUDY_SERVICE_URL}/api/StudyInvitation/GetAllPendingInvitationsByUserId`,
        myStudies: `${STUDY_SERVICE_URL}/api/Study/GetAllMyStudyByUserId`,
        invitedStudies: (userId: string) => `${STUDY_SERVICE_URL}/api/Study/GetAllInvitedStudyByUserID`,
        subscription: `${STUDY_SERVICE_URL}/api/Subscription`,
        stats: `${STUDY_SERVICE_URL}/api/Dashboard/Stats`
    },
    study: {
        save: `${STUDY_SERVICE_URL}/api/Study/SaveStudy`,
        update: `${STUDY_SERVICE_URL}/api/Study/UpdateMyStudy`,
        exit: (id: string) => `${STUDY_SERVICE_URL}/api/study/ExitStudy/${id}`,
        listByUser: (userId: string) => `${STUDY_SERVICE_URL}/api/Study/GetAllMyStudyByUserId`,
        getById: (id: string) => `${STUDY_SERVICE_URL}/api/Study/GetStudyByStudyId/${id}`,
        detailsByUser: (userId: string) => `${STUDY_SERVICE_URL}/api/Study/GetStudyDetailsByUser/${userId}`,
        grantRevokeAccess: `${STUDY_SERVICE_URL}/api/Study/GrantRevokeStudyAccess`,
    },
    user: {
        changePassword: `${USER_SERVICE_URL}/api/User/ChangePassword`,
        update: `${USER_SERVICE_URL}/api/User/UpdateUser`,
        enableTwoFactor: `${USER_SERVICE_URL}/api/User/EnableTwoFactor`,
        disableTwoFactor: `${USER_SERVICE_URL}/api/User/DisableTwoFactor`,
        verifyTwoFactor: `${USER_SERVICE_URL}/api/User/VerifyTwoFactor`,
        logout: `${USER_SERVICE_URL}/connect/logout`,
        getById: (id: string) => `${USER_SERVICE_URL}/api/User/GetUserById`,
    },
    settings: {
        get: `${USER_SERVICE_URL}/api/Settings/GetSettings`,
        update: `${USER_SERVICE_URL}/api/Settings/UpdateSettings`,
    },
    userAdmin: {
        createUser: `${USER_SERVICE_URL}/api/User/CreateUserWithPasswordLink`,
        getAllUsers: `${USER_SERVICE_URL}/api/User/GetAllUser`,
        getUserById: (id: string) => `${USER_SERVICE_URL}/api/User/GetUserByParamId/${id}`,
        disableLockout: `${USER_SERVICE_URL}/api/User/DisableLockout`,
        updateStatus: `${USER_SERVICE_URL}/api/User/UpdateUserStatus`,
    },
    studyInvitation: {
        accept: (id: string) => `${STUDY_SERVICE_URL}/api/StudyInvitation/AcceptInvitation/${id}`,
        reject: (id: string) => `${STUDY_SERVICE_URL}/api/StudyInvitation/RejectInvitation/${id}`,
    },
    sites: {
        listByStudy: (studyId: string) => `${STUDY_SERVICE_URL}/api/Sites/GetSitesByStudyId/${studyId}`,
        save: `${STUDY_SERVICE_URL}/api/Sites/SaveSite`,
        update: `${STUDY_SERVICE_URL}/api/Sites/UpdateSite`,
        delete: (id: string) => `${STUDY_SERVICE_URL}/api/Sites/DeleteSite/${id}`,
        getById: (id: string) => `${STUDY_SERVICE_URL}/api/Sites/GetSiteBySiteId/${id}`,
    },
    jobs: {
        listByStudy: (studyId: string) => `${STUDY_SERVICE_URL}/api/MyJobs/GetAllMyJobsByStudyId/${studyId}`,
        listAll: `${STUDY_SERVICE_URL}/api/MyJobs/GetAllMyJob`,
    },
    notification: {
        approveLogin: `${STUDY_SERVICE_URL}/api/Notification/ApproveLoginRequest`,
        rejectLogin: `${STUDY_SERVICE_URL}/api/Notification/RejectLoginRequest`,
    },
    countries: {
        getAll: `${STUDY_SERVICE_URL}/api/Countries/GetAllCountry`,
        getStatesByCountry: (countryId: string) => `${STUDY_SERVICE_URL}/api/Countries/GetAllStateByCountryId/${countryId}`,
    },
    visit: {
        save: `${STUDY_SERVICE_URL}/api/Visit/SaveVisit`,
        update: `${STUDY_SERVICE_URL}/api/Visit/UpdateVisit`,
        listByStudy: (studyId: string) => `${STUDY_SERVICE_URL}/api/Visit/GetVisitsByStudyId/${studyId}`,
        updateOrder: `${STUDY_SERVICE_URL}/api/Visit/UpdateVisitOrder`,
        delete: (id: string) => `${STUDY_SERVICE_URL}/api/Visit/DeleteVisit/${id}`,
    },
    studySettings: {
        saveAllStudySettings: `${STUDY_SERVICE_URL}/api/StudySettings/SaveAllStudySettings`,
        getByStudyId: (studyId: string) => `${STUDY_SERVICE_URL}/api/StudySettings/GetStudySettingByStudyId/${studyId}`,
        getAllTimeZones: `${STUDY_SERVICE_URL}/api/StudySettings/GetAllTimeZone`,
        getStatusByType: (statusType: number) => `${STUDY_SERVICE_URL}/api/StudySettings/GetAllStudySettingStatus?statusType=${statusType}`,
        batchUpdateStatus: `${STUDY_SERVICE_URL}/api/StudySettings/BatchUpdateStudySettingStatus`,
        saveStudySetting: `${STUDY_SERVICE_URL}/api/StudySettings/SaveStudySetting`,
        saveDateSetting: `${STUDY_SERVICE_URL}/api/StudySettings/SaveDateSetting`,
        deleteStatus: (id: string) => `${STUDY_SERVICE_URL}/api/StudySettings/DeleteStudySettingStatus/${id}`,
        getAllReasonQuery: (queryType: number) => `${STUDY_SERVICE_URL}/api/StudySettings/GetAllReasonQuery?QueryType=${queryType}`,
        batchUpdateReasonQuery: `${STUDY_SERVICE_URL}/api/StudySettings/BatchUpdateReasonQuery`,
        deleteReasonQuery: (id: string) => `${STUDY_SERVICE_URL}/api/StudySettings/DeleteStudySettingStatus/${id}`,
        saveSubjectSetting: `${STUDY_SERVICE_URL}/api/StudySettings/SaveSubjectSetting`,
        updateReasonForDataChangeSetting: `${STUDY_SERVICE_URL}/api/StudySettings/UpdateStudyReasonForDataChangeSetting`,
        getReasonForDataChangeSettingByStudyId: (studyId: string) => `${STUDY_SERVICE_URL}/api/StudySettings/GetStudyReasonForDataChangeSettingByStudyId/${studyId}`,
        saveQuerySetting: `${STUDY_SERVICE_URL}/api/StudySettings/SaveQuerySetting`,
        saveSupportMissingDataQuery: `${STUDY_SERVICE_URL}/api/StudySettings/SaveSupportMissingDataQuery`,
    }
} as const;

export const BACKEND_ENDPOINTS = {
    user: {
        update: `${USER_SERVICE_URL}/api/User/UpdateUser`,
        changePassword: `${USER_SERVICE_URL}/api/User/ChangePassword`,
        getById: (id: string) => `${USER_SERVICE_URL}/api/User/GetUserById`,
    },
    study: {
        listByUser: (userId: string) => `${STUDY_SERVICE_URL}/api/Study/GetAllMyStudyByUserId`,
        exit: (id: string) => `${STUDY_SERVICE_URL}/api/study/ExitStudy/${id}`,
        save: `${STUDY_SERVICE_URL}/api/Study/SaveStudy`,
    },
    invitation: {
        pending: (userId: string) => `${STUDY_SERVICE_URL}/api/StudyInvitation/PendingInvitations`,
        accepted: (userId: string) => `${STUDY_SERVICE_URL}/api/StudyInvitation/AcceptedInvitations`,
        accept: (id: string) => `${STUDY_SERVICE_URL}/api/StudyInvitation/AcceptInvitation/${id}`,
        reject: (id: string) => `${STUDY_SERVICE_URL}/api/StudyInvitation/RejectInvitation/${id}`,
    }
} as const;

