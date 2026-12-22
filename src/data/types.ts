export type NavTab =
  | 'dashboard'
  | 'grammar'
  | 'practice'
  | 'exam'
  | 'texts'
  | 'vocabulary'
  | 'wrongbook';

export type LessonNum = 13 | 14 | 15 | 16 | 0; // 0 = 基础必备/拓展

export type ErrorTag =
  | '规则没记住'
  | '概念混淆'
  | '词序或变位'
  | '漏看条件'
  | '拼写失误';

export const ERROR_TAGS: ErrorTag[] = [
  '规则没记住',
  '概念混淆',
  '词序或变位',
  '漏看条件',
  '拼写失误',
];

export type GrammarHighlightCategory =
  | 'article'
  | 'pronoun'
  | 'preposition'
  | 'negation'
  | 'inversion';

export interface ExamSectionBlueprint {
  sectionNumber: number;
  title: string;
  questionCount: number;
  pointsPerQuestion: number;
  totalPoints: number;
  focusLessons: string;
  description: string;
  recommendedTopicIds: string[];
  linkedGrammarIds: string[];
}

export interface GrammarExample {
  fr: string;
  zh: string;
  note?: string;
}

export interface GrammarTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export type GrammarRuleTone = 'core' | 'rule' | 'warning' | 'exception';

export interface GrammarRuleItem {
  id: string;
  tag: string;
  tone?: GrammarRuleTone;
  summary: string;
  formula?: string;
  detail: string;
  quickExample?: string;
}

export interface GrammarQuickTakeaway {
  id: string;
  tag: string;
  memoryLine: string;
  formula?: string;
  targetId: string;
}

export interface GrammarSection {
  id: string;
  title: string;
  badge?: string;
  ruleItems: GrammarRuleItem[];
  tables?: GrammarTable[];
  examples: GrammarExample[];
}

export interface GrammarExtendedFoundation {
  id: string;
  title: string;
  ruleItems: GrammarRuleItem[];
  examples: GrammarExample[];
}

export interface GrammarPitfall {
  wrong: string;
  right: string;
  reason: string;
}

export interface GrammarChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  lessons: string;
  examTypes: string[];
  overview: string;
  quickTakeaways: GrammarQuickTakeaway[];
  sections: GrammarSection[];
  extendedFoundations: GrammarExtendedFoundation;
  pitfalls: GrammarPitfall[];
  linkedTopicIds: string[];
}

export type QuestionKind = 'choice' | 'fill' | 'intruder' | 'rewrite';

export interface PracticeTopic {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  lessonLabel: string;
  examSectionLabel: string;
  linkedLessonNum: LessonNum;
  linkedGrammarId: string;
}

export interface Question {
  id: string;
  topicId: string;
  lesson: LessonNum;
  examSection: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  kind: QuestionKind;
  prompt: string;
  passageTitle?: string;
  passageText?: string;
  sentenceBefore?: string;
  sentenceAfter?: string;
  instruction?: string;
  options: string[];
  answer: string;
  acceptedAnswers?: string[];
  translation: string;
  explanation: string;
  grammarChapterId: string;
  knowledgeTitle: string;
  knowledgeSummary: string;
  source: string;
}

export interface SentenceHighlight {
  phrase: string;
  category: GrammarHighlightCategory;
  note: string;
  grammarChapterId: string;
}

export interface DialogueLine {
  id: string;
  speaker?: string;
  stageDirection?: string;
  fr: string;
  zh: string;
  highlights?: SentenceHighlight[];
}

export interface DialogueScene {
  sceneTitle: string;
  lines: DialogueLine[];
}

export interface LessonNote {
  num: number;
  title: string;
  content: string;
}

export interface ReadingArticle {
  id: string;
  title: string;
  subtitle: string;
  pageRef: string;
  paragraphs: {
    id: string;
    fr: string;
    zh: string;
    highlights?: SentenceHighlight[];
  }[];
}

export interface LessonUnit {
  lessonNum: 13 | 14 | 15 | 16;
  dossier: string;
  titleFr: string;
  titleZh: string;
  pageRef: string;
  summary: string;
  grammarFocus: string[];
  scenes: DialogueScene[];
  notes: LessonNote[];
  readingArticle: ReadingArticle;
}

export interface VocabItem {
  id: string;
  word: string;
  article?: string; // e.g. 'le', 'la', "l'", 'les' for nouns
  gender?: 'm' | 'f' | 'm/f';
  pos: string;
  zh: string;
  lesson: 13 | 14 | 15 | 16;
  category:
    | '餐饮与食材'
    | '餐具与厨房'
    | '市场与计量'
    | '办公与职场'
    | '方位与动作'
    | '常用虚词与表达';
  exampleFr: string;
  exampleZh: string;
  examTip?: string;
}

// Mock Exam Structures (strictly 100 points across 8 sections)
export interface ExamMcqItem {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  translation: string;
  explanation: string;
  grammarChapterId: string;
}

export interface ExamBlankSegment {
  textBefore: string;
  blankId?: string;
  answer?: string;
  acceptedAnswers?: string[];
  explanation?: string;
}

export interface ExamClozeSection {
  title: string;
  instruction: string;
  wordBank: string[];
  segments: ExamBlankSegment[];
  translation: string;
}

export interface ExamIntruderItem {
  id: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface ExamPronounItem {
  id: string;
  context?: string;
  sentenceBefore: string;
  sentenceAfter: string;
  answer: string;
  acceptedAnswers?: string[];
  translation: string;
  explanation: string;
  grammarChapterId: string;
}

export interface ExamReadingPassage {
  id: string;
  title: string;
  text: string;
  translation: string;
  questions: {
    id: string;
    prompt: string;
    options: string[];
    answer: string;
    explanation: string;
  }[];
}

export interface ExamRewriteItem {
  id: string;
  category: '否定句' | '命令句' | '疑问句';
  sourceSentence: string;
  requirement: string;
  hint?: string;
  answer: string;
  acceptedAnswers: string[];
  translation: string;
  explanation: string;
  grammarChapterId: string;
}

export interface MockExamPaper {
  id: 'examA' | 'examB';
  title: string;
  subtitle: string;
  durationMinutes: number;
  part1Mcq: ExamMcqItem[]; // 15 * 1 = 15
  part2Cloze: ExamClozeSection; // 10 * 1 = 10
  part3Intruder: ExamIntruderItem[]; // 5 * 1 = 5
  part4ArticleCloze: Omit<ExamClozeSection, 'wordBank'> & { hintBank?: string[] }; // 10 * 1 = 10
  part5Pronouns: ExamPronounItem[]; // 10 * 1 = 10
  part6PrepositionCloze: ExamClozeSection; // 10 * 1 = 10
  part7Reading: ExamReadingPassage[]; // total 14 * 2 = 28
  part8Rewrites: ExamRewriteItem[]; // 6 * 2 = 12
}

export interface QuestionAttempt {
  questionId: string;
  userAnswer: string;
  isCorrect: boolean;
  errorTag?: ErrorTag;
  updatedAt: number;
}

export interface ExamSubmissionRecord {
  examId: 'examA' | 'examB';
  submittedAt: number;
  totalScore: number;
  sectionScores: Record<number, { earned: number; max: number }>;
  durationUsedSeconds: number;
}

export interface VocabProgress {
  masteredIds: string[];
  genderBestStreak: number;
  genderWrongIds: string[];
}

export interface StudyState {
  attempts: Record<string, QuestionAttempt>;
  starredIds: string[];
  completedGrammarIds: string[];
  examHistory: ExamSubmissionRecord[];
  vocab: VocabProgress;
  updatedAt?: number;
}
