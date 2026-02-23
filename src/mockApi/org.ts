import type { OrgOverview, ReviewCycle, DepartmentStats, EmployeeCycleProgress } from '@/types';

import { mockUsers } from '@/mockApi/users';

export const mockOrgOverview: OrgOverview = {
  activeCycles: 2,
  totalEmployees: mockUsers.length,
  completionPercent: 67,
  avgRating: 4.2,
  riskAlertCount: 0,
};

/** Quarterly cycles: Q1 Jan–Mar, Q2 Apr–Jun, Q3 Jul–Sep, Q4 Oct–Dec */
export const mockCycles: ReviewCycle[] = [
  {
    id: 'c-q1-2025',
    name: 'Q1 2025 (Jan – Mar)',
    status: 'closed',
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    lockDate: '2025-02-28',
    anonymity: 'FULLY_ANONYMOUS',
    whoGivesFeedback: { self: true, manager: true, directReports: false, peers: true },
    reviewerWorkflowStatus: 'review_closed',
    completionPercent: 100,
    participantCount: 120,
  },
  {
    id: 'c-q2-2025',
    name: 'Q2 2025 (Apr – Jun)',
    status: 'closed',
    startDate: '2025-04-01',
    endDate: '2025-06-30',
    lockDate: '2025-05-31',
    anonymity: 'FULLY_ANONYMOUS',
    whoGivesFeedback: { self: true, manager: true, directReports: false, peers: true },
    reviewerWorkflowStatus: 'review_closed',
    completionPercent: 95,
    participantCount: 118,
  },
  {
    id: 'c-q3-2025',
    name: 'Q3 2025 (Jul – Sep)',
    status: 'active',
    startDate: '2025-07-01',
    endDate: '2025-09-30',
    lockDate: '2025-08-31',
    anonymity: 'FULLY_ANONYMOUS',
    whoGivesFeedback: { self: true, manager: true, directReports: false, peers: true },
    reviewerWorkflowStatus: 'review_open',
    completionPercent: 60,
    participantCount: 120,
  },
  {
    id: 'c-q4-2025',
    name: 'Q4 2025 (Oct – Dec)',
    status: 'draft',
    startDate: '2025-10-01',
    endDate: '2025-12-31',
    lockDate: '2025-11-30',
    anonymity: 'FULLY_ANONYMOUS',
    whoGivesFeedback: { self: true, manager: true, directReports: false, peers: true },
    reviewerWorkflowStatus: 'nomination',
    completionPercent: 0,
    participantCount: 0,
  },
];

export const mockDepartments: DepartmentStats[] = [
  { id: 'd1', name: 'Engineering', completionPercent: 82, avgRating: 4.4, feedbackCount: 120 },
  { id: 'd2', name: 'Product', completionPercent: 75, avgRating: 4.1, feedbackCount: 45 },
  { id: 'd3', name: 'Sales', completionPercent: 58, avgRating: 3.9, feedbackCount: 80 },
  { id: 'd4', name: 'HR', completionPercent: 90, avgRating: 4.5, feedbackCount: 25 },
];

/** Per-employee progress per cycle (self-review, feedback given, surveys). */
export const mockEmployeeCycleProgress: EmployeeCycleProgress[] = [
  // Q1 2025
  { employeeId: 'ajay.malisetti', employeeName: 'Ajay Malisetti', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q1-2025', selfReviewDone: true, feedbackGiven: 2, feedbackExpected: 2, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  { employeeId: 'sowjanya.allu', employeeName: 'Allu Bhanu Ganga Sowjanya', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q1-2025', selfReviewDone: true, feedbackGiven: 1, feedbackExpected: 2, surveysCompleted: 1, surveysTotal: 1, progressPercent: 75 },
  { employeeId: 'deepika.patlolla', employeeName: 'Deepika Patlolla', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q1-2025', selfReviewDone: true, feedbackGiven: 1, feedbackExpected: 1, surveysCompleted: 0, surveysTotal: 1, progressPercent: 67 },
  { employeeId: 'sujith.polamuri', employeeName: 'Sujith Polamuri', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q1-2025', selfReviewDone: false, feedbackGiven: 1, feedbackExpected: 2, surveysCompleted: 0, surveysTotal: 1, progressPercent: 33 },
  { employeeId: 'gowtham.gavara', employeeName: 'Gowtham Kumar Gavara', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q1-2025', selfReviewDone: true, feedbackGiven: 0, feedbackExpected: 1, surveysCompleted: 1, surveysTotal: 1, progressPercent: 67 },
  { employeeId: 'kameswari.vepada', employeeName: 'Kameswari Vepada', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q1-2025', selfReviewDone: false, feedbackGiven: 0, feedbackExpected: 1, surveysCompleted: 0, surveysTotal: 1, progressPercent: 0 },
  { employeeId: 'praveen.znanam', employeeName: 'Sai Praveen Znanam', departmentId: 'd2', departmentName: 'Product', cycleId: 'c-q1-2025', selfReviewDone: true, feedbackGiven: 2, feedbackExpected: 2, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  { employeeId: 'chandrakala.tirumalla', employeeName: 'Chandrakala Tirumalla', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q1-2025', selfReviewDone: true, feedbackGiven: 1, feedbackExpected: 1, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  // Q2 2025
  { employeeId: 'ajay.malisetti', employeeName: 'Ajay Malisetti', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q2-2025', selfReviewDone: true, feedbackGiven: 2, feedbackExpected: 2, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  { employeeId: 'sowjanya.allu', employeeName: 'Allu Bhanu Ganga Sowjanya', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q2-2025', selfReviewDone: true, feedbackGiven: 2, feedbackExpected: 2, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  { employeeId: 'praveen.znanam', employeeName: 'Sai Praveen Znanam', departmentId: 'd2', departmentName: 'Product', cycleId: 'c-q2-2025', selfReviewDone: false, feedbackGiven: 1, feedbackExpected: 2, surveysCompleted: 0, surveysTotal: 1, progressPercent: 33 },
  { employeeId: 'chandrakala.tirumalla', employeeName: 'Chandrakala Tirumalla', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q2-2025', selfReviewDone: true, feedbackGiven: 1, feedbackExpected: 1, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  // Q3 2025 (active)
  { employeeId: 'ajay.malisetti', employeeName: 'Ajay Malisetti', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q3-2025', selfReviewDone: true, feedbackGiven: 2, feedbackExpected: 3, surveysCompleted: 0, surveysTotal: 1, progressPercent: 60 },
  { employeeId: 'sowjanya.allu', employeeName: 'Allu Bhanu Ganga Sowjanya', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q3-2025', selfReviewDone: false, feedbackGiven: 1, feedbackExpected: 2, surveysCompleted: 0, surveysTotal: 1, progressPercent: 25 },
  { employeeId: 'deepika.patlolla', employeeName: 'Deepika Patlolla', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q3-2025', selfReviewDone: true, feedbackGiven: 1, feedbackExpected: 1, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  { employeeId: 'sujith.polamuri', employeeName: 'Sujith Polamuri', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q3-2025', selfReviewDone: false, feedbackGiven: 0, feedbackExpected: 2, surveysCompleted: 0, surveysTotal: 1, progressPercent: 0 },
  { employeeId: 'gowtham.gavara', employeeName: 'Gowtham Kumar Gavara', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q3-2025', selfReviewDone: true, feedbackGiven: 1, feedbackExpected: 2, surveysCompleted: 0, surveysTotal: 1, progressPercent: 50 },
  { employeeId: 'kameswari.vepada', employeeName: 'Kameswari Vepada', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q3-2025', selfReviewDone: false, feedbackGiven: 0, feedbackExpected: 1, surveysCompleted: 0, surveysTotal: 1, progressPercent: 0 },
  { employeeId: 'praveen.znanam', employeeName: 'Sai Praveen Znanam', departmentId: 'd2', departmentName: 'Product', cycleId: 'c-q3-2025', selfReviewDone: true, feedbackGiven: 2, feedbackExpected: 2, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
  { employeeId: 'pavani.kadali', employeeName: 'Pavani Kadali', departmentId: 'd2', departmentName: 'Product', cycleId: 'c-q3-2025', selfReviewDone: false, feedbackGiven: 0, feedbackExpected: 1, surveysCompleted: 0, surveysTotal: 1, progressPercent: 0 },
  { employeeId: 'chandrakala.tirumalla', employeeName: 'Chandrakala Tirumalla', departmentId: 'd1', departmentName: 'Engineering', cycleId: 'c-q3-2025', selfReviewDone: true, feedbackGiven: 1, feedbackExpected: 1, surveysCompleted: 1, surveysTotal: 1, progressPercent: 100 },
];

export function getEmployeeProgressByCycle(cycleId: string): EmployeeCycleProgress[] {
  return mockEmployeeCycleProgress.filter((p) => p.cycleId === cycleId);
}
