import { EXAM_BLUEPRINT, PRACTICE_TOPICS } from '../src/data/examBlueprint.ts';
import { GRAMMAR_CHAPTERS } from '../src/data/grammar.ts';
import { LESSONS } from '../src/data/lessons.ts';
import { VOCABULARY } from '../src/data/vocabulary.ts';
import { QUESTIONS_PART_1 } from '../src/data/questionsPart1.ts';
import { QUESTIONS_PART_2 } from '../src/data/questionsPart2.ts';
import { MOCK_EXAM_A } from '../src/data/mockExamA.ts';
import { MOCK_EXAM_B } from '../src/data/mockExamB.ts';

const errors: string[] = [];
const assert = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

// 1. Exam Blueprint = 100 pts
const bpSum = EXAM_BLUEPRINT.reduce((s, b) => s + b.totalPoints, 0);
assert(bpSum === 100, `EXAM_BLUEPRINT total must be 100, got ${bpSum}`);

// 2. Grammar & Topics & Lessons lookup sets
const grammarIds = new Set(GRAMMAR_CHAPTERS.map((g) => g.id));
const topicIds = new Set(PRACTICE_TOPICS.map((t) => t.id));
const lessonNums = new Set(LESSONS.map((l) => l.lessonNum));

for (const t of PRACTICE_TOPICS) {
  assert(grammarIds.has(t.linkedGrammarId), `Topic ${t.id} linkedGrammarId missing: ${t.linkedGrammarId}`);
  assert(lessonNums.has(t.linkedLessonNum as 13 | 14 | 15 | 16), `Topic ${t.id} linkedLessonNum invalid: ${t.linkedLessonNum}`);
}

// 3. Questions integrity
const allQuestions = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];
const qIds = new Set<string>();
for (const q of allQuestions) {
  assert(!qIds.has(q.id), `Duplicate question id: ${q.id}`);
  qIds.add(q.id);
  assert(topicIds.has(q.topicId), `Question ${q.id} unknown topicId: ${q.topicId}`);
  assert(grammarIds.has(q.grammarChapterId), `Question ${q.id} unknown grammarChapterId: ${q.grammarChapterId}`);
  assert(q.options.includes(q.answer), `Question ${q.id} options do not include answer "${q.answer}"`);
  assert(Boolean(q.translation.trim()) && Boolean(q.explanation.trim()), `Question ${q.id} missing translation/explanation`);
}

// Verify every topic has questions
for (const t of PRACTICE_TOPICS) {
  const count = allQuestions.filter((q) => q.topicId === t.id).length;
  assert(count >= 10, `Topic ${t.id} has too few questions: ${count}`);
}

// 4. Mock Exam A & B strict 100-point and section checks
function checkExam(paper: typeof MOCK_EXAM_A) {
  const id = paper.id;
  assert(paper.part1Mcq.length === 15, `${id} part1Mcq must be 15, got ${paper.part1Mcq.length}`);
  for (const q of paper.part1Mcq) {
    assert(q.options.includes(q.answer), `${id} ${q.id} answer not in options`);
  }

  const p2Blanks = paper.part2Cloze.segments.filter((s) => s.blankId);
  assert(p2Blanks.length === 10, `${id} part2Cloze blanks must be 10, got ${p2Blanks.length}`);
  for (const b of p2Blanks) {
    assert(paper.part2Cloze.wordBank.includes(b.answer!), `${id} ${b.blankId} answer "${b.answer}" not in wordBank`);
  }

  assert(paper.part3Intruder.length === 5, `${id} part3Intruder must be 5, got ${paper.part3Intruder.length}`);
  for (const q of paper.part3Intruder) {
    assert(q.options.includes(q.answer), `${id} ${q.id} answer not in options`);
  }

  const p4Blanks = paper.part4ArticleCloze.segments.filter((s) => s.blankId);
  assert(p4Blanks.length === 10, `${id} part4ArticleCloze blanks must be 10, got ${p4Blanks.length}`);

  assert(paper.part5Pronouns.length === 10, `${id} part5Pronouns must be 10, got ${paper.part5Pronouns.length}`);

  const p6Blanks = paper.part6PrepositionCloze.segments.filter((s) => s.blankId);
  assert(p6Blanks.length === 10, `${id} part6PrepositionCloze blanks must be 10, got ${p6Blanks.length}`);
  for (const b of p6Blanks) {
    assert(
      paper.part6PrepositionCloze.wordBank.includes(b.answer!),
      `${id} ${b.blankId} answer "${b.answer}" not in preposition wordBank`
    );
  }

  const p7Count = paper.part7Reading.reduce((s, p) => s + p.questions.length, 0);
  assert(p7Count === 14, `${id} part7Reading total questions must be 14, got ${p7Count}`);
  for (const p of paper.part7Reading) {
    for (const q of p.questions) {
      assert(q.options.includes(q.answer), `${id} ${q.id} answer not in options`);
    }
  }

  assert(paper.part8Rewrites.length === 6, `${id} part8Rewrites must be 6, got ${paper.part8Rewrites.length}`);
  const totalPts =
    paper.part1Mcq.length * 1 +
    p2Blanks.length * 1 +
    paper.part3Intruder.length * 1 +
    p4Blanks.length * 1 +
    paper.part5Pronouns.length * 1 +
    p6Blanks.length * 1 +
    p7Count * 2 +
    paper.part8Rewrites.length * 2;
  assert(totalPts === 100, `${id} total points must be 100, got ${totalPts}`);
}

checkExam(MOCK_EXAM_A);
checkExam(MOCK_EXAM_B);

// 5. Vocabulary & Lesson highlight checks
assert(VOCABULARY.length >= 90, `Vocabulary count too low: ${VOCABULARY.length}`);
for (const l of LESSONS) {
  for (const sc of l.scenes) {
    for (const line of sc.lines) {
      for (const hl of line.highlights ?? []) {
        assert(line.fr.includes(hl.phrase), `Lesson ${l.lessonNum} line ${line.id} missing highlight phrase "${hl.phrase}"`);
        assert(grammarIds.has(hl.grammarChapterId), `Lesson ${l.lessonNum} highlight invalid grammarId ${hl.grammarChapterId}`);
      }
    }
  }
  for (const para of l.readingArticle.paragraphs) {
    for (const hl of para.highlights ?? []) {
      assert(para.fr.includes(hl.phrase), `Lesson ${l.lessonNum} reading ${para.id} missing highlight phrase "${hl.phrase}"`);
      assert(grammarIds.has(hl.grammarChapterId), `Lesson ${l.lessonNum} reading highlight invalid grammarId ${hl.grammarChapterId}`);
    }
  }
}

if (errors.length > 0) {
  console.error('DATA VERIFICATION FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'));
  process.exit(1);
} else {
  console.log(
    `DATA VERIFICATION PASSED! Topics=${PRACTICE_TOPICS.length}, Questions=${allQuestions.length}, Grammar=${GRAMMAR_CHAPTERS.length}, Vocab=${VOCABULARY.length}, MockExamA=100pts, MockExamB=100pts`
  );
}
