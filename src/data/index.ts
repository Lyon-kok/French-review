import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { MOCK_EXAM_A } from './mockExamA';
import { MOCK_EXAM_B } from './mockExamB';
import type { MockExamPaper, Question } from './types';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
];

export const MOCK_EXAMS: Record<'examA' | 'examB', MockExamPaper> = {
  examA: MOCK_EXAM_A,
  examB: MOCK_EXAM_B,
};

export function getQuestionsByTopic(topicId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}
