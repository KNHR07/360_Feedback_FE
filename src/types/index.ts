// Role-based access
export type Role = 'SUPER_ADMIN' | 'HR_ADMIN' | 'MANAGER' | 'EMPLOYEE';

/** Org user: name, email, job title, app role, department for surveys */
export interface User {
  id: string;
  name: string;
  email: string;
  jobTitle: string;
  role: Role;
  departmentId: string;
}

// Anonymity
export type AnonymityType = 'FULLY_ANONYMOUS' | 'SEMI_ANONYMOUS' | 'TRANSPARENT';

export interface SemiAnonymousConfig {
  anonymousToEmployee: boolean;
  anonymousToManager: boolean;
  anonymousToHR: boolean;
}

// Who gives feedback in a cycle
export interface WhoGivesFeedback {
  self: boolean;
  manager: boolean;
  directReports: boolean;
  peers: boolean; // nominated → approved by manager → locked
}

// Reviewer workflow: once locked, no add/remove reviewers
export type ReviewerWorkflowStatus = 'nomination' | 'approval' | 'locked' | 'review_open' | 'review_closed';

// Review cycles
export interface ReviewCycle {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'closed';
  startDate: string;
  endDate: string;
  lockDate?: string; // after this, no add/remove reviewers
  anonymity: AnonymityType;
  semiAnonymousConfig?: SemiAnonymousConfig;
  whoGivesFeedback?: WhoGivesFeedback;
  reviewerWorkflowStatus?: ReviewerWorkflowStatus;
  completionPercent: number;
  participantCount: number;
}

// Survey question answer types
export type SurveyQuestionType = 'rating' | 'text' | 'single_choice' | 'multiple_choice' | 'scale';

export interface SurveyQuestion {
  id: string;
  type: SurveyQuestionType;
  label: string;
  options?: string[]; // for single_choice, multiple_choice
  scaleMin?: number;
  scaleMax?: number; // for scale (e.g. 1-5)
  /** Per-question anonymity: who can see respondent identity for this question. */
  anonymity?: AnonymityType;
}

// Survey (conducted by Super Admin / HR Admin)
export interface Survey {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'closed';
  startDate: string;
  endDate: string;
  anonymity: AnonymityType;
  semiAnonymousConfig?: SemiAnonymousConfig;
  questions: SurveyQuestion[];
  createdBy: Role;
  /** Selected department and members: only these can participate. */
  departmentId?: string;
  selectedParticipantIds?: string[];
}

// Survey allocated to participants (who can participate)
export interface SurveyAllocation {
  id: string;
  surveyId: string;
  surveyName: string;
  participantId: string;
  participantName: string;
  status: 'pending' | 'in_progress' | 'completed';
  allocatedAt: string;
}

// Feedback
export interface Feedback {
  id: string;
  cycleId: string;
  revieweeId: string;
  revieweeName: string;
  reviewerId?: string;
  reviewerName?: string;
  ratings: { dimension: string; score: number }[];
  textFeedback: string;
  anonymity: AnonymityType;
  hasRiskKeywords: boolean;
  riskKeywords?: string[];
  submittedAt: string;
  released: boolean;
}

// Reviewer request
export interface ReviewerRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  reviewerIds: string[];
  reviewerNames: string[];
  anonymity: AnonymityType;
  status: 'pending' | 'approved' | 'modified';
  requestedAt: string;
}

// Email notification (simulated)
export interface EmailNotification {
  id: string;
  to: string[];
  subject: string;
  triggerEvent: string;
  timestamp: string;
  status: 'sent' | 'failed' | 'pending';
}

// Audit log
export interface AuditLogEntry {
  id: string;
  action: string;
  actor: string;
  actorRole: Role;
  targetType: string;
  targetId?: string;
  timestamp: string;
  details?: string;
}

// Org / analytics
export interface OrgOverview {
  activeCycles: number;
  totalEmployees: number;
  completionPercent: number;
  avgRating: number;
  riskAlertCount: number;
}

export interface DepartmentStats {
  id: string;
  name: string;
  completionPercent: number;
  avgRating: number;
  feedbackCount: number;
}

export interface DepartmentMember {
  id: string;
  name: string;
  departmentId: string;
}

/** Per-employee progress within a cycle (self-review, feedback given, surveys). */
export interface EmployeeCycleProgress {
  employeeId: string;
  employeeName: string;
  departmentId: string;
  departmentName: string;
  cycleId: string;
  selfReviewDone: boolean;
  feedbackGiven: number;
  feedbackExpected: number;
  surveysCompleted: number;
  surveysTotal: number;
  progressPercent: number;
}

// Risk keywords for detection
export const RISK_KEYWORDS = [
  'harassment', 'ragging', 'abuse', 'discrimination',
  'toxic', 'unsafe', 'threat', 'bullying'
];
