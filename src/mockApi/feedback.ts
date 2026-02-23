import type { Feedback, ReviewerRequest } from '@/types';

export const mockFeedbackList: Feedback[] = [
  {
    id: 'fb1',
    cycleId: 'c-q1-2025',
    revieweeId: 'ajay.malisetti',
    revieweeName: 'Ajay Malisetti',
    reviewerId: 'sowjanya.allu',
    reviewerName: 'Allu Bhanu Ganga Sowjanya',
    ratings: [
      { dimension: 'Code quality', score: 5 },
      { dimension: 'Communication skills', score: 4 },
      { dimension: 'Team collaboration', score: 4 },
    ],
    textFeedback: 'Great collaboration on the last project. Clear communication.',
    anonymity: 'FULLY_ANONYMOUS',
    hasRiskKeywords: false,
    submittedAt: '2025-02-10T14:00:00Z',
    released: true,
  },
  {
    id: 'fb2',
    cycleId: 'c-q1-2025',
    revieweeId: 'ajay.malisetti',
    revieweeName: 'Ajay Malisetti',
    reviewerName: 'Chandrakala Tirumalla',
    ratings: [
      { dimension: 'Code quality', score: 4 },
      { dimension: 'Communication skills', score: 5 },
      { dimension: 'Team collaboration', score: 4 },
    ],
    textFeedback: 'Strong delivery. Good team collaboration.',
    anonymity: 'FULLY_ANONYMOUS',
    hasRiskKeywords: false,
    submittedAt: '2025-03-15T10:00:00Z',
    released: true,
  },
  {
    id: 'fb3',
    cycleId: 'c-q1-2025',
    revieweeId: 'deepika.patlolla',
    revieweeName: 'Deepika Patlolla',
    reviewerId: 'sujith.polamuri',
    reviewerName: 'Sujith Polamuri',
    ratings: [
      { dimension: 'Code quality', score: 2 },
      { dimension: 'Communication skills', score: 3 },
      { dimension: 'Team collaboration', score: 2 },
    ],
    textFeedback: 'There has been consistent harassment and toxic behavior in the team. Unsafe environment.',
    anonymity: 'FULLY_ANONYMOUS',
    hasRiskKeywords: true,
    riskKeywords: ['harassment', 'toxic', 'unsafe'],
    submittedAt: '2025-02-12T09:30:00Z',
    released: false,
  },
  {
    id: 'fb4',
    cycleId: 'c-q1-2025',
    revieweeId: 'chandrakala.tirumalla',
    revieweeName: 'Chandrakala Tirumalla',
    reviewerId: 'ajay.malisetti',
    reviewerName: 'Ajay Malisetti',
    ratings: [
      { dimension: 'Code quality', score: 5 },
      { dimension: 'Communication skills', score: 5 },
      { dimension: 'Team collaboration', score: 5 },
    ],
    textFeedback: 'Clear direction and supportive.',
    anonymity: 'TRANSPARENT',
    hasRiskKeywords: false,
    submittedAt: '2025-02-13T10:00:00Z',
    released: true,
  },
];

export function hasReleasedFeedbackForUser(userId: string): boolean {
  return mockFeedbackList.some((f) => f.revieweeId === userId && f.released);
}

export const mockReviewerRequests: ReviewerRequest[] = [
  {
    id: 'rr1',
    employeeId: 'ajay.malisetti',
    employeeName: 'Ajay Malisetti',
    reviewerIds: ['sowjanya.allu', 'gowtham.gavara', 'kameswari.vepada'],
    reviewerNames: ['Allu Bhanu Ganga Sowjanya', 'Gowtham Kumar Gavara', 'Kameswari Vepada'],
    anonymity: 'FULLY_ANONYMOUS',
    status: 'pending',
    requestedAt: '2025-02-01T10:00:00Z',
  },
  {
    id: 'rr2',
    employeeId: 'praveen.znanam',
    employeeName: 'Sai Praveen Znanam',
    reviewerIds: ['pavani.kadali', 'prasheeth.kakileti'],
    reviewerNames: ['Pavani Kadali', 'Prasheeth Kakileti'],
    anonymity: 'SEMI_ANONYMOUS',
    status: 'approved',
    requestedAt: '2025-02-05T14:00:00Z',
  },
];
