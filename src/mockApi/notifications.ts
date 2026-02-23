import type { EmailNotification } from '@/types';

export const mockEmailActivity: EmailNotification[] = [
  {
    id: 'e1',
    to: ['reviewers@company.com'],
    subject: 'Survey: Q1 2025 Performance Review',
    triggerEvent: 'Super Admin sent survey to reviewers',
    timestamp: '2025-02-15T09:00:00Z',
    status: 'sent',
  },
  {
    id: 'e2',
    to: ['superadmin@company.com'],
    subject: 'New feedback submitted',
    triggerEvent: 'Employee submitted feedback',
    timestamp: '2025-02-14T11:00:00Z',
    status: 'sent',
  },
  {
    id: 'e3',
    to: ['employees@company.com'],
    subject: 'Review cycle released',
    triggerEvent: 'Review cycle released to employees',
    timestamp: '2025-02-13T16:00:00Z',
    status: 'sent',
  },
  {
    id: 'e4',
    to: ['employee@company.com', 'manager@company.com'],
    subject: 'Final feedback ready',
    triggerEvent: 'Final feedback ready for employee + manager',
    timestamp: '2025-02-12T14:30:00Z',
    status: 'sent',
  },
];
