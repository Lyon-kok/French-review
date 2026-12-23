import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MOCK_EXAMS } from '../../data';
import { evaluateFrenchAnswer } from '../../utils/answerCheck';
import { resolveGrammarAnchor } from '../../utils/grammarAnchor';
import { useStudy } from '../../context/StudyContext';
import { AccentKeyboard } from '../common/AccentKeyboard';
import { AudioButton } from '../common/AudioButton';
import { RichText } from '../common/RichText';
import { ParisBanner } from '../layout/ParisBanner';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const MockExamPage: React.FC = () => {
  const { activeTab, addExamSubmission, navigateToGrammar, state } = useStudy();

  const [examId, setExamId] = useState<'examA' | 'examB'>('examA');
  const paper = MOCK_EXAMS[examId];

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showWrongOnly, setShowWrongOnly] = useState(false);
  const [showArticleHints, setShowArticleHints] = useState(false);
  const [rewriteOverrides, setRewriteOverrides] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(paper.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Track last focused input for AccentKeyboard
  const activeInputRef = useRef<{
    id: string;
    el: HTMLInputElement;
  } | null>(null);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setShowWrongOnly(false);
    setShowArticleHints(false);
    setRewriteOverrides({});
    setSecondsLeft(MOCK_EXAMS[examId].durationMinutes * 60);
    setTimerRunning(false);
  }, [examId]);

  useEffect(() => {
    if (!timerRunning || submitted || activeTab !== 'exam') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted, activeTab]);

  const setAnswer = (id: string, value: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleInsertAccent = (char: string) => {
    if (submitted) return;
    const active = activeInputRef.current;
    if (!active) return;
    const { id, el } = active;
    const cur = answers[id] ?? '';
    const start = el.selectionStart ?? cur.length;
    const end = el.selectionEnd ?? cur.length;
    const next = cur.slice(0, start) + char + cur.slice(end);
    setAnswer(id, next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + char.length, start + char.length);
    });
  };

  // Compute detailed scoring
  const scoreReport = useMemo(() => {
    const sections: Record<number, { title: string; earned: number; max: number }> = {
      1: { title: '一、单项选择', earned: 0, max: paper.part1Mcq.length * 1 },
      2: { title: '二、选词填空', earned: 0, max: 0 },
      3: { title: '三、不同类的词', earned: 0, max: paper.part3Intruder.length * 1 },
      4: { title: '四、冠词填空 (13课)', earned: 0, max: 0 },
      5: { title: '五、代词填空', earned: 0, max: paper.part5Pronouns.length * 1 },
      6: { title: '六、介词填空', earned: 0, max: 0 },
      7: { title: '七、阅读理解', earned: 0, max: 0 },
      8: { title: '八、句型改写', earned: 0, max: paper.part8Rewrites.length * 2 },
    };

    paper.part1Mcq.forEach((item) => {
      if (answers[item.id] === item.answer) sections[1].earned += 1;
    });

    paper.part2Cloze.segments.forEach((seg) => {
      if (seg.blankId && seg.answer) {
        sections[2].max += 1;
        if (
          evaluateFrenchAnswer(
            answers[seg.blankId] ?? '',
            seg.answer,
            seg.acceptedAnswers
          ).isCorrect
        ) {
          sections[2].earned += 1;
        }
      }
    });

    paper.part3Intruder.forEach((item) => {
      if (answers[item.id] === item.answer) sections[3].earned += 1;
    });

    paper.part4ArticleCloze.segments.forEach((seg) => {
      if (seg.blankId && seg.answer) {
        sections[4].max += 1;
        if (
          evaluateFrenchAnswer(
            answers[seg.blankId] ?? '',
            seg.answer,
            seg.acceptedAnswers
          ).isCorrect
        ) {
          sections[4].earned += 1;
        }
      }
    });

    paper.part5Pronouns.forEach((item) => {
      if (
        evaluateFrenchAnswer(
          answers[item.id] ?? '',
          item.answer,
          item.acceptedAnswers
        ).isCorrect
      ) {
        sections[5].earned += 1;
      }
    });

    paper.part6PrepositionCloze.segments.forEach((seg) => {
      if (seg.blankId && seg.answer) {
        sections[6].max += 1;
        if (
          evaluateFrenchAnswer(
            answers[seg.blankId] ?? '',
            seg.answer,
            seg.acceptedAnswers
          ).isCorrect
        ) {
          sections[6].earned += 1;
        }
      }
    });

    paper.part7Reading.forEach((passage) => {
      passage.questions.forEach((q) => {
        sections[7].max += 2;
        if (answers[q.id] === q.answer) sections[7].earned += 2;
      });
    });

    paper.part8Rewrites.forEach((item) => {
      if (rewriteOverrides[item.id] !== undefined) {
        sections[8].earned += rewriteOverrides[item.id];
      } else if (
        evaluateFrenchAnswer(
          answers[item.id] ?? '',
          item.answer,
          item.acceptedAnswers
        ).isCorrect
      ) {
        sections[8].earned += 2;
      }
    });

    const totalEarned = Object.values(sections).reduce((acc, s) => acc + s.earned, 0);
    const totalMax = Object.values(sections).reduce((acc, s) => acc + s.max, 0);
    return { sections, totalEarned, totalMax };
  }, [answers, paper, rewriteOverrides]);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerRunning(false);
    const sectionScores: Record<number, { earned: number; max: number }> = {};
    Object.entries(scoreReport.sections).forEach(([k, v]) => {
      sectionScores[Number(k)] = { earned: v.earned, max: v.max };
    });
    addExamSubmission({
      examId,
      submittedAt: Date.now(),
      totalScore: scoreReport.totalEarned,
      sectionScores,
      durationUsedSeconds: paper.durationMinutes * 60 - secondsLeft,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setShowWrongOnly(false);
    setShowArticleHints(false);
    setRewriteOverrides({});
    setSecondsLeft(paper.durationMinutes * 60);
    setTimerRunning(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const usedPart2Words = new Set(
    paper.part2Cloze.segments
      .map((s) => (s.blankId ? answers[s.blankId] : ''))
      .filter(Boolean)
  );

  return (
    <div className="space-y-6">
      <ParisBanner
        badge="100分全真考场 · 严格对齐 12 月 28 日期末 8 大题型分值"
        title={paper.title}
        subtitle={paper.subtitle}
        action={
          <>
            <div className="inline-flex rounded-xl bg-white border border-[#DCE5F7] p-0.5 shadow-2xs">
              {(['examA', 'examB'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setExamId(id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    examId === id
                      ? 'bg-[#1E40AF] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {id === 'examA' ? '模拟卷 A（教材同步）' : '模拟卷 B（综合拔高）'}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#DCE5F7] text-xs font-semibold text-slate-800">
              <Clock className="w-4 h-4 text-[#1E40AF]" />
              <span className="font-mono text-sm">{formatTimer(secondsLeft)}</span>
              {!submitted && (
                <button
                  type="button"
                  onClick={() => setTimerRunning((v) => !v)}
                  className="ml-1 px-2 py-0.5 rounded-md bg-blue-50 text-[#1E40AF] hover:bg-blue-100 inline-flex items-center gap-1 cursor-pointer"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-3 h-3" />
                      <span>暂停</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      <span>计时</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </>
        }
      />

      {/* Sticky Accent Keyboard helper for filling sections */}
      {!submitted && (
        <div className="sticky top-16 z-20 bg-white/95 backdrop-blur rounded-xl border border-[#E6EAF2] px-4 py-2 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              先点击任意填空或改写输入框，再点击字母按钮即可插入法语重音符号：
            </span>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>立即交卷评分</span>
            </button>
          </div>
          <AccentKeyboard onInsert={handleInsertAccent} compact />
        </div>
      )}

      {/* Score Diagnostic Report after submission */}
      {submitted && (
        <div className="bg-white rounded-2xl border border-blue-200 p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E6EAF2]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1E40AF] flex items-center justify-center">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs text-slate-500">模考诊断报告 · {paper.title}</div>
                <div className="text-3xl font-bold text-slate-900">
                  {scoreReport.totalEarned}{' '}
                  <span className="text-base font-normal text-slate-500">
                    / {scoreReport.totalMax} 分
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-500">
                折合期末 50% 贡献：
                <strong className="text-[#1E40AF]">
                  {(scoreReport.totalEarned * 0.5).toFixed(1)}
                </strong>{' '}
                / 50 分
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重新作答本卷</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(scoreReport.sections).map(([num, sec]) => {
              const ratio = sec.max > 0 ? sec.earned / sec.max : 0;
              return (
                <div
                  key={num}
                  className={`p-3 rounded-xl border ${
                    ratio >= 0.8
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : ratio >= 0.6
                      ? 'bg-amber-50/50 border-amber-200'
                      : 'bg-rose-50/50 border-rose-200'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-700">{sec.title}</div>
                  <div className="mt-1 text-lg font-bold text-slate-900">
                    {sec.earned} <span className="text-xs font-normal text-slate-500">/ {sec.max}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-xs text-slate-500">
              {state.examHistory.length > 0 &&
                `历史模考成绩记录：${state.examHistory
                  .slice(0, 5)
                  .map((r) => `${r.examId === 'examA' ? '卷A' : '卷B'} ${r.totalScore}分`)
                  .join(' ｜ ')}`}
            </div>
            <div className="inline-flex rounded-xl bg-slate-100 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setShowWrongOnly(false)}
                className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                  !showWrongOnly ? 'bg-white text-[#1E40AF] shadow-2xs' : 'text-slate-600'
                }`}
              >
                显示全部解析
              </button>
              <button
                type="button"
                onClick={() => setShowWrongOnly(true)}
                className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                  showWrongOnly ? 'bg-white text-rose-700 shadow-2xs' : 'text-slate-600'
                }`}
              >
                仅看错题/未答题
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PART 1: 单项选择 15*1 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E6EAF2] pb-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            一、单项选择（15 × 1 = 15 分）
          </h2>
          <span className="text-xs text-slate-500">选出最恰当的一项</span>
        </div>

        <div className="space-y-4">
          {paper.part1Mcq.map((item, idx) => {
            const userVal = answers[item.id] ?? '';
            const ok = userVal === item.answer;
            if (submitted && showWrongOnly && ok) return null;
            return (
              <div key={item.id} className="p-4 rounded-xl bg-slate-50/70 border border-[#E6EAF2] space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-french text-base text-slate-900">
                    <span className="font-sans text-xs font-bold text-[#1E40AF] mr-2">
                      {idx + 1}.
                    </span>
                    {item.prompt}
                  </div>
                  <AudioButton text={item.prompt.replace('____', item.answer)} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {item.options.map((opt) => {
                    const chosen = userVal === opt;
                    const isAns = opt === item.answer;
                    let cls = 'bg-white border-[#E6EAF2] text-slate-700 hover:border-blue-300';
                    if (submitted) {
                      if (isAns) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                      else if (chosen) cls = 'bg-rose-50 border-rose-300 text-rose-800';
                    } else if (chosen) {
                      cls = 'bg-blue-50 border-blue-500 text-[#1E40AF] font-semibold';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswer(item.id, opt)}
                        className={`px-3 py-2 rounded-lg border text-left font-french text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="text-xs pt-1 space-y-1">
                    <div className={ok ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                      {ok ? '✓ 正确' : `✗ 正确答案：${item.answer}`}
                    </div>
                    <div className="text-slate-600">
                      中译：{item.translation} ｜ 解析：<RichText text={item.explanation} />{' '}
                      <button
                        type="button"
                        onClick={() =>
                          navigateToGrammar(
                            item.grammarChapterId,
                            {
                              tab: 'exam',
                              label: examId === 'examA' ? '模拟卷 A' : '模拟卷 B',
                              scrollY: window.scrollY,
                              restoreScroll: true,
                            },
                            resolveGrammarAnchor(
                              item.grammarChapterId,
                              `${item.explanation} ${item.answer}`
                            )
                          )
                        }
                        className="text-[#1E40AF] hover:underline ml-1 cursor-pointer"
                      >
                        [看语法]
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART 2: 选词填空 10*1 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
        <div className="border-b border-[#E6EAF2] pb-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            二、选词填空（文章内选择合适的词，10 × 1 = 10 分）
          </h2>
          <p className="text-xs text-slate-500 mt-1">{paper.part2Cloze.instruction}</p>
        </div>

        {/* Word bank */}
        <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 flex flex-wrap gap-2">
          {paper.part2Cloze.wordBank.map((w) => {
            const used = usedPart2Words.has(w);
            return (
              <span
                key={w}
                className={`px-2.5 py-1 rounded-lg font-french text-sm border ${
                  used
                    ? 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                    : 'bg-white text-slate-800 border-blue-200 font-medium'
                }`}
              >
                {w}
              </span>
            );
          })}
        </div>

        <div className="p-5 rounded-xl bg-slate-50/70 border border-[#E6EAF2] font-french text-base sm:text-lg text-slate-900 leading-[2.2]">
          {paper.part2Cloze.segments.map((seg, i) => {
            const val = seg.blankId ? answers[seg.blankId] ?? '' : '';
            const ok =
              seg.blankId && seg.answer
                ? evaluateFrenchAnswer(val, seg.answer, seg.acceptedAnswers).isCorrect
                : false;
            return (
              <React.Fragment key={i}>
                <span>{seg.textBefore}</span>
                {seg.blankId && (
                  <select
                    value={val}
                    disabled={submitted}
                    onChange={(e) => setAnswer(seg.blankId!, e.target.value)}
                    className={`mx-1 px-2 py-0.5 rounded-lg border text-sm font-french font-semibold focus:outline-none ${
                      submitted
                        ? ok
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : 'bg-rose-50 border-rose-400 text-rose-800'
                        : 'bg-white border-blue-300 text-[#1E40AF]'
                    }`}
                  >
                    <option value="">(选词)</option>
                    {paper.part2Cloze.wordBank.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {submitted && (
          <div className="p-4 rounded-xl bg-slate-50 border border-[#E6EAF2] text-xs space-y-2">
            <div className="font-semibold text-slate-800">短文参考译文：</div>
            <p className="text-slate-600 leading-relaxed">{paper.part2Cloze.translation}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {paper.part2Cloze.segments
                .filter((s) => s.blankId)
                .map((s, idx) => (
                  <div key={s.blankId} className="text-slate-700">
                    <strong className="text-[#1E40AF]">空{idx + 1}：{s.answer}</strong> — {s.explanation}
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* PART 3: 选择不同类的词 5*1 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
        <div className="border-b border-[#E6EAF2] pb-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            三、选择不同类的词（5 × 1 = 5 分）
          </h2>
        </div>

        <div className="space-y-3">
          {paper.part3Intruder.map((item, idx) => {
            const val = answers[item.id] ?? '';
            const ok = val === item.answer;
            if (submitted && showWrongOnly && ok) return null;
            return (
              <div key={item.id} className="p-3.5 rounded-xl bg-slate-50/70 border border-[#E6EAF2] space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold text-[#1E40AF] w-6">{idx + 1}.</span>
                  {item.options.map((opt) => {
                    const chosen = val === opt;
                    const isAns = opt === item.answer;
                    let cls = 'bg-white border-[#E6EAF2] text-slate-800 hover:border-blue-300';
                    if (submitted) {
                      if (isAns) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                      else if (chosen) cls = 'bg-rose-50 border-rose-300 text-rose-800';
                    } else if (chosen) {
                      cls = 'bg-blue-50 border-blue-500 text-[#1E40AF] font-semibold';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswer(item.id, opt)}
                        className={`px-3.5 py-1.5 rounded-lg border font-french text-sm cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="text-xs pl-8">
                    <span className={ok ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                      {ok ? '✓ 正确' : `✗ 正确答案：${item.answer}`}
                    </span>
                    <span className="text-slate-600 ml-2">{item.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART 4: 合适的冠词填空（13课核心）10*1 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
        <div className="border-b border-[#E6EAF2] pb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              四、合适的冠词填空（第13课核心，10 × 1 = 10 分）
            </h2>
            <p className="text-xs text-slate-500 mt-1">{paper.part4ArticleCloze.instruction}</p>
          </div>
          {paper.part4ArticleCloze.hintBank && (
            <button
              type="button"
              onClick={() => setShowArticleHints((v) => !v)}
              className="px-3 py-1.5 rounded-lg border border-[#DCE5F7] bg-blue-50/60 text-[#1E40AF] text-xs font-semibold hover:bg-blue-100/60 cursor-pointer"
            >
              {showArticleHints ? '收起冠词形式参考' : '冠词形式参考提示（仅练习辅助）'}
            </button>
          )}
        </div>

        {showArticleHints && paper.part4ArticleCloze.hintBank && (
          <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500 mr-1">常见可用形式：</span>
            {paper.part4ArticleCloze.hintBank.map((h) => (
              <span
                key={h}
                className="px-2 py-0.5 rounded bg-white border border-blue-200 font-french text-slate-800"
              >
                {h}
              </span>
            ))}
          </div>
        )}

        <div className="p-5 rounded-xl bg-slate-50/70 border border-[#E6EAF2] font-french text-base sm:text-lg text-slate-900 leading-[2.3]">
          {paper.part4ArticleCloze.segments.map((seg, i) => {
            const val = seg.blankId ? answers[seg.blankId] ?? '' : '';
            const ok =
              seg.blankId && seg.answer
                ? evaluateFrenchAnswer(val, seg.answer, seg.acceptedAnswers).isCorrect
                : false;
            return (
              <React.Fragment key={i}>
                <span>{seg.textBefore}</span>
                {seg.blankId && (
                  <input
                    type="text"
                    value={val}
                    disabled={submitted}
                    onFocus={(e) => {
                      activeInputRef.current = { id: seg.blankId!, el: e.currentTarget };
                    }}
                    onChange={(e) => setAnswer(seg.blankId!, e.target.value)}
                    placeholder="冠词"
                    className={`mx-1 w-20 px-2 py-0.5 text-center rounded-lg border text-sm font-french font-semibold focus:outline-none ${
                      submitted
                        ? ok
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : 'bg-rose-50 border-rose-400 text-rose-800'
                        : 'bg-white border-blue-300 text-[#1E40AF] focus:border-blue-600'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {submitted && (
          <div className="p-4 rounded-xl bg-slate-50 border border-[#E6EAF2] text-xs space-y-2">
            <div className="font-semibold text-slate-800">短文参考译文：</div>
            <p className="text-slate-600 leading-relaxed">{paper.part4ArticleCloze.translation}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {paper.part4ArticleCloze.segments
                .filter((s) => s.blankId)
                .map((s, idx) => (
                  <div key={s.blankId} className="text-slate-700">
                    <strong className="text-[#1E40AF]">空{idx + 1}：{s.answer}</strong> — {s.explanation}
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* PART 5: 合适的代词填空 10*1 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
        <div className="border-b border-[#E6EAF2] pb-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            五、合适的代词填空（10 × 1 = 10 分）
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            根据语义与指人/指物规则填入恰当的代词（如 en, y, le, la, les, lui, leur, me, à eux, de lui 等）
          </p>
        </div>

        <div className="space-y-3">
          {paper.part5Pronouns.map((item, idx) => {
            const val = answers[item.id] ?? '';
            const ok = evaluateFrenchAnswer(val, item.answer, item.acceptedAnswers).isCorrect;
            if (submitted && showWrongOnly && ok) return null;
            return (
              <div key={item.id} className="p-4 rounded-xl bg-slate-50/70 border border-[#E6EAF2] space-y-2">
                <div className="font-french text-base text-slate-900 leading-relaxed">
                  <span className="font-sans text-xs font-bold text-[#1E40AF] mr-2">
                    {idx + 1}.
                  </span>
                  <span>{item.sentenceBefore} </span>
                  <input
                    type="text"
                    value={val}
                    disabled={submitted}
                    onFocus={(e) => {
                      activeInputRef.current = { id: item.id, el: e.currentTarget };
                    }}
                    onChange={(e) => setAnswer(item.id, e.target.value)}
                    placeholder="代词"
                    className={`mx-1 w-24 px-2 py-0.5 text-center rounded-lg border text-sm font-french font-semibold focus:outline-none ${
                      submitted
                        ? ok
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : 'bg-rose-50 border-rose-400 text-rose-800'
                        : 'bg-white border-blue-300 text-[#1E40AF] focus:border-blue-600'
                    }`}
                  />
                  <span> {item.sentenceAfter}</span>
                </div>
                {submitted && (
                  <div className="text-xs space-y-0.5 pl-5">
                    <div className={ok ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                      {ok ? '✓ 正确' : `✗ 参考答案：${item.answer}`}
                    </div>
                    <div className="text-slate-600">
                      中译：{item.translation} ｜ 解析：<RichText text={item.explanation} />{' '}
                      <button
                        type="button"
                        onClick={() =>
                          navigateToGrammar(
                            item.grammarChapterId,
                            {
                              tab: 'exam',
                              label: examId === 'examA' ? '模拟卷 A' : '模拟卷 B',
                              scrollY: window.scrollY,
                              restoreScroll: true,
                            },
                            resolveGrammarAnchor(
                              item.grammarChapterId,
                              `${item.explanation} ${item.answer}`
                            )
                          )
                        }
                        className="text-[#1E40AF] hover:underline ml-1 cursor-pointer"
                      >
                        [看语法]
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART 6: 合适的介词填空 10*1 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
        <div className="border-b border-[#E6EAF2] pb-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            六、合适的介词填空（候选介词已列出，10 × 1 = 10 分）
          </h2>
          <p className="text-xs text-slate-500 mt-1">{paper.part6PrepositionCloze.instruction}</p>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-amber-800 mr-1">候选介词：</span>
          {paper.part6PrepositionCloze.wordBank.map((p) => (
            <span
              key={p}
              className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 font-french text-sm font-semibold text-slate-800"
            >
              {p}
            </span>
          ))}
        </div>

        <div className="p-5 rounded-xl bg-slate-50/70 border border-[#E6EAF2] font-french text-base sm:text-lg text-slate-900 leading-[2.2]">
          {paper.part6PrepositionCloze.segments.map((seg, i) => {
            const val = seg.blankId ? answers[seg.blankId] ?? '' : '';
            const ok =
              seg.blankId && seg.answer
                ? evaluateFrenchAnswer(val, seg.answer, seg.acceptedAnswers).isCorrect
                : false;
            return (
              <React.Fragment key={i}>
                <span>{seg.textBefore}</span>
                {seg.blankId && (
                  <select
                    value={val}
                    disabled={submitted}
                    onChange={(e) => setAnswer(seg.blankId!, e.target.value)}
                    className={`mx-1 px-2 py-0.5 rounded-lg border text-sm font-french font-semibold focus:outline-none ${
                      submitted
                        ? ok
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : 'bg-rose-50 border-rose-400 text-rose-800'
                        : 'bg-white border-blue-300 text-[#1E40AF]'
                    }`}
                  >
                    <option value="">(选介词)</option>
                    {paper.part6PrepositionCloze.wordBank.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {submitted && (
          <div className="p-4 rounded-xl bg-slate-50 border border-[#E6EAF2] text-xs space-y-2">
            <div className="font-semibold text-slate-800">短文参考译文：</div>
            <p className="text-slate-600 leading-relaxed">{paper.part6PrepositionCloze.translation}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {paper.part6PrepositionCloze.segments
                .filter((s) => s.blankId)
                .map((s, idx) => (
                  <div key={s.blankId} className="text-slate-700">
                    <strong className="text-[#1E40AF]">空{idx + 1}：{s.answer}</strong> — {s.explanation}
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* PART 7: 阅读理解 14*2=28 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-6">
        <div className="border-b border-[#E6EAF2] pb-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            七、阅读理解（共 3 篇 14 小题 × 2 = 28 分）
          </h2>
        </div>

        <div className="space-y-8">
          {paper.part7Reading.map((passage) => (
            <div key={passage.id} className="space-y-4">
              <div className="p-5 rounded-xl bg-slate-50 border border-[#E6EAF2] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm sm:text-base text-[#1E40AF]">
                    {passage.title}
                  </h3>
                  <AudioButton text={passage.text} label="朗读短文" />
                </div>
                <p className="font-french text-base text-slate-800 leading-relaxed">
                  {passage.text}
                </p>
                {submitted && (
                  <p className="text-xs text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
                    <strong>参考译文：</strong>
                    {passage.translation}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {passage.questions.map((q, qIdx) => {
                  const val = answers[q.id] ?? '';
                  const ok = val === q.answer;
                  if (submitted && showWrongOnly && ok) return null;
                  return (
                    <div key={q.id} className="p-4 rounded-xl border border-[#E6EAF2] space-y-2">
                      <div className="font-french text-sm sm:text-base font-semibold text-slate-900">
                        {qIdx + 1}. {q.prompt}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const chosen = val === opt;
                          const isAns = opt === q.answer;
                          let cls = 'bg-white border-[#E6EAF2] text-slate-700 hover:border-blue-300';
                          if (submitted) {
                            if (isAns) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                            else if (chosen) cls = 'bg-rose-50 border-rose-300 text-rose-800';
                          } else if (chosen) {
                            cls = 'bg-blue-50 border-blue-500 text-[#1E40AF] font-semibold';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={submitted}
                              onClick={() => setAnswer(q.id, opt)}
                              className={`px-3.5 py-2 rounded-lg border text-left font-french text-sm cursor-pointer disabled:cursor-default ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {submitted && (
                        <div className="text-xs pt-1">
                          <span className={ok ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                            {ok ? '✓ 正确 (+2分)' : `✗ 正确答案：${q.answer}`}
                          </span>
                          <span className="text-slate-600 ml-2">{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PART 8: 按要求改写句子 6*2=12 */}
      <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
        <div className="border-b border-[#E6EAF2] pb-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            八、按要求改写句子（否定句、命令句、疑问句，6 × 2 = 12 分）
          </h2>
        </div>

        <div className="space-y-4">
          {paper.part8Rewrites.map((item, idx) => {
            const val = answers[item.id] ?? '';
            const autoOk = evaluateFrenchAnswer(val, item.answer, item.acceptedAnswers).isCorrect;
            const effectiveScore =
              rewriteOverrides[item.id] !== undefined
                ? rewriteOverrides[item.id]
                : autoOk
                ? 2
                : 0;
            if (submitted && showWrongOnly && effectiveScore === 2) return null;

            return (
              <div key={item.id} className="p-4 rounded-xl bg-slate-50/70 border border-[#E6EAF2] space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#1E40AF]">
                    {idx + 1}.
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 text-[11px] font-semibold">
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-600 font-medium">
                    {item.requirement}
                  </span>
                </div>

                <div className="font-french text-base text-slate-900">
                  {item.sourceSentence}
                </div>

                <input
                  type="text"
                  value={val}
                  disabled={submitted}
                  onFocus={(e) => {
                    activeInputRef.current = { id: item.id, el: e.currentTarget };
                  }}
                  onChange={(e) => setAnswer(item.id, e.target.value)}
                  placeholder="请输入完整改写后的法语句子（可用上方重音快捷栏）…"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE5F7] bg-white font-french text-base text-slate-900 focus:outline-none focus:border-blue-500 disabled:bg-slate-100"
                />

                {submitted && (
                  <div className="p-3.5 rounded-xl bg-white border border-[#E6EAF2] text-xs space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {effectiveScore === 2 ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-500" />
                        )}
                        <span className="font-semibold text-slate-800">
                          参考答案：
                          <span className="font-french text-sm text-[#1E40AF] ml-1">
                            {item.answer}
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-500">自评给分：</span>
                        {[0, 1, 2].map((pt) => (
                          <button
                            key={pt}
                            type="button"
                            onClick={() =>
                              setRewriteOverrides((prev) => ({
                                ...prev,
                                [item.id]: pt,
                              }))
                            }
                            className={`px-2 py-0.5 rounded border text-xs font-semibold cursor-pointer ${
                              effectiveScore === pt
                                ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {pt}分
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="text-slate-600">
                      中译：{item.translation} ｜ 采分点解析：{item.explanation}{' '}
                      <button
                        type="button"
                        onClick={() =>
                          navigateToGrammar(
                            item.grammarChapterId,
                            {
                              tab: 'exam',
                              label: examId === 'examA' ? '模拟卷 A' : '模拟卷 B',
                              scrollY: window.scrollY,
                              restoreScroll: true,
                            },
                            resolveGrammarAnchor(
                              item.grammarChapterId,
                              `${item.explanation} ${item.answer}`
                            )
                          )
                        }
                        className="text-[#1E40AF] hover:underline ml-1 cursor-pointer"
                      >
                        [看语法]
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {!submitted && (
        <div className="flex justify-center pt-2 pb-6">
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-[#1E40AF] text-white text-base font-bold hover:bg-[#1E3A8A] shadow-sm transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-5 h-5" />
            <span>提交模拟试卷并生成 100 分诊断报告</span>
          </button>
        </div>
      )}
    </div>
  );
};
