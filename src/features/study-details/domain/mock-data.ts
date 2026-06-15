import type { SiteDetail } from '@/features/dashboard';

export const SUBJECTS_DATA = [
    // Site 001 Subjects
    { id: 'SUB1', siteId: 'S001', name: 'SBS23698', status: 'Completed', completion: 100 },
    { id: 'SUB2', siteId: 'S001', name: 'SBS23699', status: 'Completed', completion: 100 },
    { id: 'SUB9', siteId: 'S001', name: 'SBS23706', status: 'Enrolled', completion: 45 },
    { id: 'SUB10', siteId: 'S001', name: 'SBS23707', status: 'Completed', completion: 100 },
    { id: 'SUB11', siteId: 'S001', name: 'SBS23708', status: 'Enrolled', completion: 12 },
    // Site 002 Subjects
    { id: 'SUB3', siteId: 'S002', name: 'SBS23700', status: 'Enrolled', completion: 65 },
    { id: 'SUB4', siteId: 'S002', name: 'SBS23701', status: 'Completed', completion: 100 },
    { id: 'SUB12', siteId: 'S002', name: 'SBS23709', status: 'Enrolled', completion: 34 },
    { id: 'SUB13', siteId: 'S002', name: 'SBS23710', status: 'Completed', completion: 100 },
    { id: 'SUB14', siteId: 'S002', name: 'SBS23711', status: 'Enrolled', completion: 88 },
    // Site 003 Subjects
    { id: 'SUB5', siteId: 'S003', name: 'SBS23702', status: 'Completed', completion: 100 },
    { id: 'SUB6', siteId: 'S003', name: 'SBS23703', status: 'Completed', completion: 92 },
    { id: 'SUB15', siteId: 'S003', name: 'SBS23712', status: 'Enrolled', completion: 0 },
    { id: 'SUB16', siteId: 'S003', name: 'SBS23713', status: 'Completed', completion: 100 },
    // Site 004 Subjects
    { id: 'SUB7', siteId: 'S004', name: 'SBS23704', status: 'Enrolled', completion: 24 },
    { id: 'SUB8', siteId: 'S004', name: 'SBS23705', status: 'Completed', completion: 100 },
    { id: 'SUB17', siteId: 'S004', name: 'SBS23714', status: 'Enrolled', completion: 56 },
    { id: 'SUB18', siteId: 'S004', name: 'SBS23715', status: 'Completed', completion: 100 },
];

export const MOCK_SITES_DATA: SiteDetail[] = [
    {
        id: 'S001',
        siteName: 'Site 001 - North General',
        siteNo: 204,
        PrincipalInvestigator: 'Dr. John Smith',
        siteAddress: '950 Stephenson Hwy',
        address2: 'Suite #205',
        city: 'Troy',
        state: 'MI',
        stateId: 1,
        zipCode: '803080',
        country: 'Oakland',
        countryId: 1,
        phoneNumber: '(248) 250-3599',
        studyId: '81bb145d-1779-487b-8c6a-6bb156697fc2'
    },
    {
        id: 'S002',
        siteName: 'Site 002 - South General',
        siteNo: 205,
        PrincipalInvestigator: 'Dr. Sarah Wilson',
        siteAddress: '123 Medical Plaza',
        address2: 'Building B',
        city: 'Detroit',
        state: 'MI',
        stateId: 2,
        zipCode: '48201',
        country: 'USA',
        countryId: 2,
        phoneNumber: '(248) 250-3600',
        studyId: '81bb145d-1779-487b-8c6a-6bb156697fc2'
    },
];

export const VISITS_DATA = [
    { id: 'V1', name: 'Screening', status: 'Completed', completedForms: 4, totalForms: 8 },
    { id: 'V2', name: 'Baseline (Day 1)', status: 'Pending', completedForms: 2, totalForms: 8, isActive: true },
    { id: 'V3', name: 'Follow-up 1 (Month 1)', status: 'In-Progress', completedForms: 6, totalForms: 12 },
    { id: 'V4', name: 'Follow-up 1 (Month 2)', status: 'Completed', completedForms: 2, totalForms: 4 },
];

export const FORMS_DATA = [
    { id: 'F1', name: 'Basic Checkup' },
    { id: 'F2', name: 'Blood Test Details', isActive: true },
    { id: 'F3', name: 'Scanning Report (Month 1)' },
    { id: 'F4', name: 'Scanning Report (Month 2)' },
    { id: 'F5', name: 'Scanning Report (Month 3)' },
];
