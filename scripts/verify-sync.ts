import {
  decodePairingCode,
  encodePairingCode,
  mergeStudyStates,
} from '../src/utils/gistSync.ts';
import type { StudyState } from '../src/data/types.ts';

const errors: string[] = [];
const assert = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

// 1. Pairing code roundtrip & invalid input handling
const sampleToken = 'ghp_TestToken1234567890_FrenchSync';
const sampleGist = 'a1b2c3d4e5f6g7h8i9j0';
const code = encodePairingCode(sampleToken, sampleGist);
assert(code.startsWith('AFSYNC1:'), 'Pairing code must start with AFSYNC1:');
const decoded = decodePairingCode(code);
assert(decoded !== null, 'Decoded pairing code should not be null');
assert(decoded?.token === sampleToken, 'Decoded token mismatch');
assert(decoded?.gistId === sampleGist, 'Decoded gistId mismatch');
assert(decodePairingCode('INVALID:xyz') === null, 'Invalid prefix must return null');
assert(decodePairingCode('AFSYNC1:not_valid_base64!') === null, 'Corrupt payload must return null');

// 2. Fresh Mac pulling Windows progress
const winState: StudyState = {
  attempts: {
    'q-t01-01': {
      questionId: 'q-t01-01',
      userAnswer: 'du',
      isCorrect: true,
      updatedAt: 2000,
    },
  },
  starredIds: ['q-t01-01'],
  completedGrammarIds: ['grammar-01'],
  examHistory: [
    {
      examId: 'examA',
      submittedAt: 1500,
      totalScore: 86,
      sectionScores: { 1: { earned: 13, max: 15 } },
      durationUsedSeconds: 1800,
    },
  ],
  vocab: {
    masteredIds: ['v-13-01'],
    genderBestStreak: 7,
    genderWrongIds: ['v-13-06'],
  },
  updatedAt: 2000,
};

const emptyMac: StudyState = {
  attempts: {},
  starredIds: [],
  completedGrammarIds: [],
  examHistory: [],
  vocab: { masteredIds: [], genderBestStreak: 0, genderWrongIds: [] },
  updatedAt: 0,
};

const macPulled = mergeStudyStates(emptyMac, winState, { localDirty: false });
assert(macPulled.attempts['q-t01-01']?.isCorrect === true, 'Mac should receive Windows attempt');
assert(macPulled.starredIds.includes('q-t01-01'), 'Mac should receive starred item');
assert(macPulled.vocab.genderBestStreak === 7, 'Mac should receive best streak');
assert(macPulled.examHistory.length === 1 && macPulled.examHistory[0].totalScore === 86, 'Mac should receive examHistory');

// 3. Concurrent offline edits on both devices (different questions + same question newer timestamp)
const winOffline: StudyState = {
  ...winState,
  attempts: {
    'q-t01-01': { questionId: 'q-t01-01', userAnswer: 'du', isCorrect: true, updatedAt: 2000 },
    'q-t01-02': { questionId: 'q-t01-02', userAnswer: 'du', isCorrect: false, errorTag: '规则没记住', updatedAt: 3000 },
  },
  starredIds: ['q-t01-01', 'q-t01-02'],
  updatedAt: 3000,
};

const macOffline: StudyState = {
  attempts: {
    'q-t01-02': { questionId: 'q-t01-02', userAnswer: 'le', isCorrect: true, updatedAt: 4000 },
    'q-t03-01': { questionId: 'q-t03-01', userAnswer: 'y', isCorrect: true, updatedAt: 3500 },
  },
  starredIds: ['q-t03-01'],
  completedGrammarIds: ['grammar-03'],
  examHistory: [
    {
      examId: 'examB',
      submittedAt: 3800,
      totalScore: 91,
      sectionScores: { 1: { earned: 14, max: 15 } },
      durationUsedSeconds: 1500,
    },
  ],
  vocab: { masteredIds: ['v-15-01'], genderBestStreak: 12, genderWrongIds: [] },
  updatedAt: 4000,
};

const mergedConcurrent = mergeStudyStates(macOffline, winOffline, { localDirty: true });
assert(mergedConcurrent.attempts['q-t01-01']?.userAnswer === 'du', 'Keep Windows-only attempt');
assert(mergedConcurrent.attempts['q-t03-01']?.userAnswer === 'y', 'Keep Mac-only attempt');
assert(mergedConcurrent.attempts['q-t01-02']?.isCorrect === true, 'Newer timestamp (4000 > 3000) wins for same question');
assert(mergedConcurrent.starredIds.length === 3, 'Union starredIds during concurrent dirty edits');
assert(mergedConcurrent.completedGrammarIds.length === 2, 'Union completedGrammarIds');
assert(mergedConcurrent.vocab.genderBestStreak === 12, 'Max streak wins');
assert(mergedConcurrent.examHistory.length === 2 && mergedConcurrent.examHistory[0].examId === 'examB', 'Exam history merged & sorted descending');

// 4. Clean pull when remote un-starred an item
const remoteUnstarred: StudyState = {
  ...winState,
  starredIds: [],
  updatedAt: 5000,
};
const cleanPullAfterUnstar = mergeStudyStates(winState, remoteUnstarred, { localDirty: false });
assert(cleanPullAfterUnstar.starredIds.length === 0, 'Clean pull should adopt remote un-star');

if (errors.length > 0) {
  console.error('SYNC VERIFICATION FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'));
  process.exit(1);
} else {
  console.log('SYNC VERIFICATION PASSED! All pairing code & bidirectional merge cases succeeded.');
}
