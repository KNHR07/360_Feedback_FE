import type { Survey, SurveyAllocation, AnonymityType } from '@/types';

const _allocations: SurveyAllocation[] = [
  { id: 'sa1', surveyId: 'sv1', surveyName: 'Q1 2025 Engagement Survey', participantId: 'ajay.malisetti', participantName: 'Ajay Malisetti', status: 'in_progress', allocatedAt: '2025-02-01T09:00:00Z' },
  { id: 'sa2', surveyId: 'sv2', surveyName: 'Leadership 360 Survey', participantId: 'chandrakala.tirumalla', participantName: 'Chandrakala Tirumalla', status: 'pending', allocatedAt: '2025-02-10T09:00:00Z' },
  { id: 'sa3', surveyId: 'sv1', surveyName: 'Q1 2025 Engagement Survey', participantId: 'chandrakala.tirumalla', participantName: 'Chandrakala Tirumalla', status: 'completed', allocatedAt: '2025-02-01T09:00:00Z' },
];

export const mockSurveyAllocations: SurveyAllocation[] = _allocations;

/** Add allocations for selected members so only they can participate. */
export function addSurveyAllocations(surveyId: string, surveyName: string, members: { id: string; name: string }[]): void {
  const at = new Date().toISOString();
  members.forEach((m, i) => {
    _allocations.push({
      id: `sa-${surveyId}-${m.id}-${i}`,
      surveyId,
      surveyName,
      participantId: m.id,
      participantName: m.name,
      status: 'pending',
      allocatedAt: at,
    });
  });
}

export const mockSurveys: Survey[] = [
  {
    id: 'sv1',
    name: 'Q1 2025 Engagement Survey',
    status: 'active',
    startDate: '2025-02-01',
    endDate: '2025-02-28',
    anonymity: 'FULLY_ANONYMOUS',
    questions: [
      { id: 'q1', type: 'rating', label: 'How satisfied are you with your role?', anonymity: 'FULLY_ANONYMOUS' },
      { id: 'q2', type: 'rating', label: 'Rate team collaboration.', anonymity: 'TRANSPARENT' },
      { id: 'q3', type: 'text', label: 'Any additional comments?', anonymity: 'FULLY_ANONYMOUS' },
    ],
    createdBy: 'SUPER_ADMIN',
  },
  {
    id: 'sv2',
    name: 'Leadership 360 Survey',
    status: 'active',
    startDate: '2025-02-10',
    endDate: '2025-03-10',
    anonymity: 'SEMI_ANONYMOUS',
    semiAnonymousConfig: { anonymousToEmployee: true, anonymousToManager: false, anonymousToHR: true },
    questions: [
      { id: 'q1', type: 'rating', label: 'Leadership effectiveness', anonymity: 'SEMI_ANONYMOUS' },
      { id: 'q2', type: 'text', label: 'Feedback for leader', anonymity: 'TRANSPARENT' },
    ],
    createdBy: 'HR_ADMIN',
  },
];

export function getAllocatedSurveysForUser(userId: string): SurveyAllocation[] {
  return mockSurveyAllocations.filter((a) => a.participantId === userId && a.status !== 'completed');
}

export function getSurveyById(surveyId: string): Survey | undefined {
  return mockSurveys.find((s) => s.id === surveyId);
}

/** Get allocation for a user and survey (any status). */
export function getSurveyAllocation(surveyId: string, userId: string): SurveyAllocation | undefined {
  return _allocations.find((a) => a.surveyId === surveyId && a.participantId === userId);
}

/** Single response: who answered which question with what answer. */
export interface SurveyResponseRow {
  id: string;
  surveyId: string;
  respondentId: string;
  respondentName: string;
  questionId: string;
  questionLabel: string;
  questionType: string;
  /** Per-question anonymity for masking in HR view. */
  questionAnonymity?: AnonymityType;
  answer: string;
  respondedAt: string;
}

export interface SurveyAnswerInput {
  questionId: string;
  answer: string;
}

/** Submit survey responses for an allocated participant; marks allocation completed. */
export function submitSurveyResponses(
  surveyId: string,
  participantId: string,
  participantName: string,
  answers: SurveyAnswerInput[]
): { ok: boolean; error?: string } {
  const allocation = getSurveyAllocation(surveyId, participantId);
  if (!allocation) return { ok: false, error: 'You are not allocated to this survey.' };
  if (allocation.status === 'completed') return { ok: false, error: 'Survey already submitted.' };
  const survey = getSurveyById(surveyId);
  if (!survey) return { ok: false, error: 'Survey not found.' };
  const qMap = new Map(survey.questions.map((q) => [q.id, q]));
  const respondedAt = new Date().toISOString();
  answers.forEach((a) => {
    const q = qMap.get(a.questionId);
    if (!q) return;
    _mockSurveyResponses.push({
      id: `sr-${surveyId}-${participantId}-${a.questionId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      surveyId,
      respondentId: participantId,
      respondentName: participantName,
      questionId: q.id,
      questionLabel: q.label,
      questionType: q.type,
      questionAnonymity: q.anonymity,
      answer: a.answer,
      respondedAt,
    });
  });
  allocation.status = 'completed';
  return { ok: true };
}

const _mockSurveyResponses: SurveyResponseRow[] = [
  { id: 'sr1', surveyId: 'sv1', respondentId: 'ajay.malisetti', respondentName: 'Ajay Malisetti', questionId: 'q1', questionLabel: 'How satisfied are you with your role?', questionType: 'rating', questionAnonymity: 'FULLY_ANONYMOUS', answer: '5', respondedAt: '2025-02-05T10:00:00Z' },
  { id: 'sr2', surveyId: 'sv1', respondentId: 'ajay.malisetti', respondentName: 'Ajay Malisetti', questionId: 'q2', questionLabel: 'Rate team collaboration.', questionType: 'rating', questionAnonymity: 'TRANSPARENT', answer: '4', respondedAt: '2025-02-05T10:00:00Z' },
  { id: 'sr3', surveyId: 'sv1', respondentId: 'ajay.malisetti', respondentName: 'Ajay Malisetti', questionId: 'q3', questionLabel: 'Any additional comments?', questionType: 'text', questionAnonymity: 'FULLY_ANONYMOUS', answer: 'Good team support.', respondedAt: '2025-02-05T10:00:00Z' },
  { id: 'sr4', surveyId: 'sv1', respondentId: 'chandrakala.tirumalla', respondentName: 'Chandrakala Tirumalla', questionId: 'q1', questionLabel: 'How satisfied are you with your role?', questionType: 'rating', questionAnonymity: 'FULLY_ANONYMOUS', answer: '4', respondedAt: '2025-02-06T11:00:00Z' },
  { id: 'sr5', surveyId: 'sv1', respondentId: 'chandrakala.tirumalla', respondentName: 'Chandrakala Tirumalla', questionId: 'q2', questionLabel: 'Rate team collaboration.', questionType: 'rating', questionAnonymity: 'TRANSPARENT', answer: '5', respondedAt: '2025-02-06T11:00:00Z' },
  { id: 'sr6', surveyId: 'sv1', respondentId: 'chandrakala.tirumalla', respondentName: 'Chandrakala Tirumalla', questionId: 'q3', questionLabel: 'Any additional comments?', questionType: 'text', questionAnonymity: 'FULLY_ANONYMOUS', answer: 'Would like more cross-team sync.', respondedAt: '2025-02-06T11:00:00Z' },
  { id: 'sr7', surveyId: 'sv2', respondentId: 'chandrakala.tirumalla', respondentName: 'Chandrakala Tirumalla', questionId: 'q1', questionLabel: 'Leadership effectiveness', questionType: 'rating', questionAnonymity: 'SEMI_ANONYMOUS', answer: '4', respondedAt: '2025-02-12T09:00:00Z' },
  { id: 'sr8', surveyId: 'sv2', respondentId: 'chandrakala.tirumalla', respondentName: 'Chandrakala Tirumalla', questionId: 'q2', questionLabel: 'Feedback for leader', questionType: 'text', questionAnonymity: 'TRANSPARENT', answer: 'Clear direction and support.', respondedAt: '2025-02-12T09:00:00Z' },
];

export function getSurveyResponseRows(surveyId: string): SurveyResponseRow[] {
  return _mockSurveyResponses.filter((r) => r.surveyId === surveyId);
}

/** Response rows for display: Super Admin sees full; HR Admin sees respondent masked by per-question anonymity. */
export function getSurveyResponseRowsForViewer(surveyId: string, viewerRole: 'SUPER_ADMIN' | 'HR_ADMIN'): SurveyResponseRow[] {
  const survey = getSurveyById(surveyId);
  const rows = getSurveyResponseRows(surveyId);
  if (viewerRole === 'SUPER_ADMIN') return rows;
  return rows.map((r) => {
    const anon = r.questionAnonymity;
    const mask =
      anon === 'FULLY_ANONYMOUS' ||
      (anon === 'SEMI_ANONYMOUS' && survey?.semiAnonymousConfig?.anonymousToHR);
    return mask ? { ...r, respondentId: '—', respondentName: 'Anonymous' } : r;
  });
}

/** Mock survey results (responses per question) for Super Admin. */
export interface SurveyResultAnswer {
  questionId: string;
  questionLabel: string;
  questionType: string;
  summary: string;
  responseCount: number;
}

export interface SurveyResults {
  surveyId: string;
  surveyName: string;
  totalParticipants: number;
  respondedCount: number;
  questionResults: SurveyResultAnswer[];
  responseRows: SurveyResponseRow[];
}

export function getSurveyResults(surveyId: string, viewerRole?: 'SUPER_ADMIN' | 'HR_ADMIN'): SurveyResults | undefined {
  const survey = getSurveyById(surveyId);
  if (!survey) return undefined;
  const allocations = mockSurveyAllocations.filter((a) => a.surveyId === surveyId);
  const responseRows = viewerRole
    ? getSurveyResponseRowsForViewer(surveyId, viewerRole)
    : getSurveyResponseRows(surveyId);
  const respondedCount = new Set(responseRows.map((r) => r.respondentId)).size;
  const byQuestion = new Map<string, { sum: number; count: number; texts: string[] }>();
  survey.questions.forEach((q) => byQuestion.set(q.id, { sum: 0, count: 0, texts: [] }));
  responseRows.forEach((r) => {
    const rec = byQuestion.get(r.questionId);
    if (!rec) return;
    rec.count += 1;
    if (r.questionType === 'rating' || r.questionType === 'scale') rec.sum += Number(r.answer) || 0;
    else rec.texts.push(r.answer);
  });
  const questionResults: SurveyResultAnswer[] = survey.questions.map((q) => {
    const rec = byQuestion.get(q.id)!;
    const summary = q.type === 'rating' || q.type === 'scale'
      ? (rec.count ? `Avg: ${(rec.sum / rec.count).toFixed(1)}` : '—')
      : q.type === 'text'
        ? `${rec.count} response(s)`
        : '—';
    return {
      questionId: q.id,
      questionLabel: q.label,
      questionType: q.type,
      summary,
      responseCount: rec.count,
    };
  });
  return {
    surveyId,
    surveyName: survey.name,
    totalParticipants: allocations.length,
    respondedCount,
    questionResults,
    responseRows,
  };
}
