import { Navigate, useRoutes } from 'react-router-dom';
import type { Role } from '@/types';
import { useAuth } from '@/app/providers/AuthProvider';

// Layouts
import { SuperAdminLayout } from '@/app/layouts/SuperAdminLayout';
import { HRAdminLayout } from '@/app/layouts/HRAdminLayout';
import { ManagerLayout } from '@/app/layouts/ManagerLayout';
import { EmployeeLayout } from '@/app/layouts/EmployeeLayout';

// Super Admin
import { OrgOverviewPage } from '@/modules/superAdmin/pages/OrgOverviewPage';
import { ReviewCycleManagementPage } from '@/modules/superAdmin/pages/ReviewCycleManagementPage';
import { ConductSurveyPage } from '@/modules/superAdmin/pages/ConductSurveyPage';
import { SurveyResultsPage } from '@/modules/superAdmin/pages/SurveyResultsPage';
import { ReviewerApprovalPage } from '@/modules/superAdmin/pages/ReviewerApprovalPage';
import { FullFeedbackViewerPage } from '@/modules/superAdmin/pages/FullFeedbackViewerPage';
import { EmailActivityPage } from '@/modules/superAdmin/pages/EmailActivityPage';
import { SystemRulesPage } from '@/modules/superAdmin/pages/SystemRulesPage';
import { AuditLogsPage } from '@/modules/superAdmin/pages/AuditLogsPage';
import { UsersPage } from '@/modules/superAdmin/pages/UsersPage';
import { CycleMonitoringPage } from '@/modules/hrAdmin/pages/CycleMonitoringPage';

// HR Admin
import { CreateReviewCyclesPage } from '@/modules/hrAdmin/pages/CreateReviewCyclesPage';
import { HRConductSurveyPage } from '@/modules/hrAdmin/pages/HRConductSurveyPage';
import { HRSurveyResultsPage } from '@/modules/hrAdmin/pages/HRSurveyResultsPage';
import { HRFeedbackViewerPage } from '@/modules/hrAdmin/pages/HRFeedbackViewerPage';
import { OrgAnalyticsPage } from '@/modules/hrAdmin/pages/OrgAnalyticsPage';

// Manager
import { ManagerDashboardPage } from '@/modules/manager/pages/ManagerDashboardPage';
import { TeamOverviewPage } from '@/modules/manager/pages/TeamOverviewPage';
import { ManagerFeedbackViewerPage } from '@/modules/manager/pages/ManagerFeedbackViewerPage';
import { ReviewDiscussionsPage } from '@/modules/manager/pages/ReviewDiscussionsPage';
import { ManagerMyFeedbackPage } from '@/modules/manager/pages/ManagerMyFeedbackPage';
import { ManagerAllocatedSurveysPage } from '@/modules/manager/pages/ManagerAllocatedSurveysPage';

// Employee
import { EmployeeDashboardPage } from '@/modules/employee/pages/EmployeeDashboardPage';
import { RequestFeedbackPage } from '@/modules/employee/pages/RequestFeedbackPage';
import { GiveFeedbackPage } from '@/modules/employee/pages/GiveFeedbackPage';
import { MyFeedbackReportPage } from '@/modules/employee/pages/MyFeedbackReportPage';
import { SelfReviewPage } from '@/modules/employee/pages/SelfReviewPage';
import { MyAllocatedSurveysPage } from '@/modules/employee/pages/MyAllocatedSurveysPage';
import { SurveyParticipatePage } from '@/modules/employee/pages/SurveyParticipatePage';

// Shared
import { RoleSwitcherPage } from '@/app/layouts/RoleSwitcherPage';
import { AccessLogsPage } from '@/modules/notifications/pages/AccessLogsPage';
import { ExportLogsPage } from '@/modules/notifications/pages/ExportLogsPage';
import { SettingsChangesPage } from '@/modules/notifications/pages/SettingsChangesPage';

function RoleGuard({ children, allowed }: { children: React.ReactNode; allowed: Role[] }) {
  const { role } = useAuth();
  if (!allowed.includes(role)) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

function SuperAdminRoutes() {
  return (
    <SuperAdminLayout>
      <RoleGuard allowed={['SUPER_ADMIN']}>
        {useRoutes([
          { index: true, element: <OrgOverviewPage /> },
          { path: 'cycles', element: <ReviewCycleManagementPage /> },
          { path: 'cycle-monitoring', element: <CycleMonitoringPage /> },
          { path: 'surveys', element: <ConductSurveyPage /> },
          { path: 'survey-results', element: <SurveyResultsPage /> },
          { path: 'reviewer-approval', element: <ReviewerApprovalPage /> },
          { path: 'feedback-viewer', element: <FullFeedbackViewerPage /> },
          { path: 'email-activity', element: <EmailActivityPage /> },
          { path: 'system-rules', element: <SystemRulesPage /> },
          { path: 'audit-logs', element: <AuditLogsPage /> },
          { path: 'access-logs', element: <AccessLogsPage /> },
          { path: 'export-logs', element: <ExportLogsPage /> },
          { path: 'settings-changes', element: <SettingsChangesPage /> },
          { path: 'users', element: <UsersPage /> },
        ])}
      </RoleGuard>
    </SuperAdminLayout>
  );
}

function HRAdminRoutes() {
  return (
    <HRAdminLayout>
      <RoleGuard allowed={['HR_ADMIN']}>
        {useRoutes([
          { index: true, element: <CycleMonitoringPage /> },
          { path: 'cycles', element: <CreateReviewCyclesPage /> },
          { path: 'surveys', element: <HRConductSurveyPage /> },
          { path: 'survey-results', element: <HRSurveyResultsPage /> },
          { path: 'feedback-viewer', element: <HRFeedbackViewerPage /> },
          { path: 'analytics', element: <OrgAnalyticsPage /> },
          { path: 'access-logs', element: <AccessLogsPage /> },
          { path: 'export-logs', element: <ExportLogsPage /> },
          { path: 'settings-changes', element: <SettingsChangesPage /> },
        ])}
      </RoleGuard>
    </HRAdminLayout>
  );
}

function ManagerRoutes() {
  return (
    <ManagerLayout>
      <RoleGuard allowed={['MANAGER']}>
        {useRoutes([
          { index: true, element: <ManagerDashboardPage /> },
          { path: 'team', element: <TeamOverviewPage /> },
          { path: 'feedback-viewer', element: <ManagerFeedbackViewerPage /> },
          { path: 'review-discussions', element: <ReviewDiscussionsPage /> },
          { path: 'my-feedback', element: <ManagerMyFeedbackPage /> },
          { path: 'surveys', element: <ManagerAllocatedSurveysPage /> },
          { path: 'surveys/:surveyId', element: <SurveyParticipatePage /> },
        ])}
      </RoleGuard>
    </ManagerLayout>
  );
}

function EmployeeRoutes() {
  return (
    <EmployeeLayout>
      <RoleGuard allowed={['EMPLOYEE']}>
        {useRoutes([
          { index: true, element: <EmployeeDashboardPage /> },
          { path: 'request-feedback', element: <RequestFeedbackPage /> },
          { path: 'give-feedback', element: <GiveFeedbackPage /> },
          { path: 'my-report', element: <MyFeedbackReportPage /> },
          { path: 'self-review', element: <SelfReviewPage /> },
          { path: 'surveys', element: <MyAllocatedSurveysPage /> },
          { path: 'surveys/:surveyId', element: <SurveyParticipatePage /> },
        ])}
      </RoleGuard>
    </EmployeeLayout>
  );
}

export function AppRoutes() {
  return useRoutes([
    { path: '/', element: <RoleSwitcherPage /> },
    { path: 'super-admin/*', element: <SuperAdminRoutes /> },
    { path: 'hr-admin/*', element: <HRAdminRoutes /> },
    { path: 'manager/*', element: <ManagerRoutes /> },
    { path: 'employee/*', element: <EmployeeRoutes /> },
    { path: '*', element: <Navigate to="/" replace /> },
  ]);
}
