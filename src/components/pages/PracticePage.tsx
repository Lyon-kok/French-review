import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  GraduationCap,
  List,
  PenLine,
  RotateCcw,
  Star,
  Sparkles,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS, getQuestionsByTopic } from '../../data';
import { PRACTICE_TOPICS } from '../../data/examBlueprint';
import { LESSONS } from '../../data/lessons';
import { ERROR_TAGS, type ErrorTag, type Question } from '../../data/types';
import { useStudy } from '../../context/StudyContext';
import { evaluateFrenchAnswer } from '../../utils/answerCheck';
import { resolveGrammarAnchor } from '../../utils/grammarAnchor';
import { AccentKeyboard } from '../common/AccentKeyboard';
import { AudioButton } from '../common/AudioButton';
import { ProgressRing } from '../common/ProgressRing';
import { RichText } from '../common/RichText';
import { ParisBanner } from '../layout/ParisBanner';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const PracticePage: React.FC = () => {
  const {
    state,
    selectedTopicId,
    setSelectedTopicId,
    topicPositions,
    setTopicPosition,
    recordAttempt,
    setErrorTag,
    clearAttempt,
    toggleStar,
    navigateToPractice,
    navigateToLesson,
    navigateToGrammar,
  } = useStudy();

  const [inputMode, setInputMode] = useState<'assisted' | 'typing'>('assisted');
  const [topicDrawerOpen, setTopicDrawerOpen] = useState(false);
  const [typedDrafts, setTypedDrafts] = useState<Record<string, string>>({});
  const [knowledgeOpenQId, setKnowledgeOpenQId] = useState<string | null>(null);
  const [accentWarn, setAccentWarn] = useState<{ qId: string; msg: string } | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const currentTopic =
    PRACTICE_TOPICS.find((t) => t.id === selectedTopicId) ?? PRACTICE_TOPICS[0];
  const topicQuestions = getQuestionsByTopic(currentTopic.id);

  const currentIndex = Math.min(
    Math.max(0, topicPositions[currentTopic.id] ?? 0),
    Math.max(0, topicQuestions.length - 1)
  );

  const currentQ: Question | undefined =
    topicQuestions[currentIndex] ?? topicQuestions[0];

  if (!currentQ) {
    return <div className="p-8 text-center text-slate-500">暂无题目数据</div>;
  }

  const attempt = state.attempts[currentQ.id];
  const isStarred = state.starredIds.includes(currentQ.id);
  const typedValue = typedDrafts[currentQ.id] ?? attempt?.userAnswer ?? '';
  const knowledgeOpen = knowledgeOpenQId === currentQ.id;
  const accentWarnMsg = accentWarn?.qId === currentQ.id ? accentWarn.msg : null;

  const setTypedForCurrent = (next: string) => {
    setTypedDrafts((prev) => ({ ...prev, [currentQ.id]: next }));
  };

  const practiceOrigin = {
    tab: 'practice' as const,
    label: `${currentTopic.number} · 第 ${currentIndex + 1} 题`,
  };
  const questionAnchorId = resolveGrammarAnchor(
    currentQ.grammarChapterId,
    `${currentQ.knowledgeTitle} ${currentQ.explanation}`,
    currentQ.id
  );

  // Topic stats
  const answeredCount = topicQuestions.filter((q) => state.attempts[q.id]).length;
  const correctCount = topicQuestions.filter(
    (q) => state.attempts[q.id]?.isCorrect
  ).length;
  const wrongCount = answeredCount - correctCount;
  const percent =
    topicQuestions.length > 0 ? (answeredCount / topicQuestions.length) * 100 : 0;

  // Linked lesson info
  const linkedLesson =
    LESSONS.find((l) => l.lessonNum === currentTopic.linkedLessonNum) ?? LESSONS[0];

  const handleSelectOption = (opt: string) => {
    if (attempt) return; // already answered, click 重做本题 to redo
    const isCorrect = opt === currentQ.answer;
    setTypedForCurrent(opt);
    setAccentWarn(null);
    recordAttempt(currentQ.id, opt, isCorrect);
  };

  const handleSubmitTyped = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!typedValue.trim()) return;
    const evalRes = evaluateFrenchAnswer(
      typedValue,
      currentQ.answer,
      currentQ.acceptedAnswers
    );
    if (evalRes.accentWarning) {
      setAccentWarn({
        qId: currentQ.id,
        msg: '字母拼写接近，但注意法语重音符号（é / è / à / ç / ’）或连字符！',
      });
    } else {
      setAccentWarn(null);
    }
    recordAttempt(currentQ.id, typedValue.trim(), evalRes.isCorrect);
  };

  const handleInsertChar = (ch: string) => {
    const el = inputRef.current;
    if (!el) {
      setTypedDrafts((prev) => ({
        ...prev,
        [currentQ.id]: (prev[currentQ.id] ?? attempt?.userAnswer ?? '') + ch,
      }));
      return;
    }
    const start = el.selectionStart ?? typedValue.length;
    const end = el.selectionEnd ?? typedValue.length;
    const next = typedValue.slice(0, start) + ch + typedValue.slice(end);
    setTypedForCurrent(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  const handleRedo = () => {
    clearAttempt(currentQ.id);
    setTypedDrafts((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
    setAccentWarn(null);
    setKnowledgeOpenQId(null);
  };

  const handleSimilarQuestion = () => {
    const candidates = ALL_QUESTIONS.filter(
      (q) => q.grammarChapterId === currentQ.grammarChapterId && q.id !== currentQ.id
    );
    const sameTopic = candidates.filter((q) => q.topicId === currentTopic.id);
    const target =
      sameTopic.length > 0
        ? sameTopic[Math.floor(Math.random() * sameTopic.length)]
        : candidates[0];
    if (target) {
      if (target.topicId !== currentTopic.id) {
        navigateToPractice(target.topicId, target.id);
      } else {
        const idx = topicQuestions.findIndex((q) => q.id === target.id);
        if (idx >= 0) setTopicPosition(currentTopic.id, idx);
      }
    }
  };

  const fullSentenceAudio =
    currentQ.kind === 'intruder'
      ? currentQ.options.join(', ')
      : currentQ.kind === 'rewrite'
      ? `${currentQ.sentenceBefore ?? ''} ${currentQ.answer}`
      : `${currentQ.sentenceBefore ?? ''} ${attempt ? currentQ.answer : ''} ${
          currentQ.sentenceAfter ?? ''
        }`;

  const kindLabel =
    currentQ.kind === 'fill'
      ? currentQ.examSection === 4
        ? '冠词填空'
        : currentQ.examSection === 5
        ? '代词填空'
        : currentQ.examSection === 6
        ? '介词填空'
        : '专项填空'
      : currentQ.kind === 'intruder'
      ? '选不同类词'
      : currentQ.kind === 'rewrite'
      ? '句型改写'
      : '单项选择';

  return (
    <div className="space-y-6">
      <ParisBanner
        badge={`${currentTopic.number} · ${currentTopic.lessonLabel} · ${currentTopic.examSectionLabel}`}
        title={currentTopic.title}
        subtitle={currentTopic.subtitle}
        action={
          <>
            <button
              type="button"
              onClick={() => setTopicDrawerOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#DCE5F7] text-slate-800 text-xs font-semibold hover:bg-blue-50/70 transition-colors shadow-2xs cursor-pointer"
            >
              <List className="w-3.5 h-3.5 text-[#1E40AF]" />
              <span>切换专题 ({PRACTICE_TOPICS.length})</span>
            </button>

            <div className="inline-flex items-center rounded-xl bg-white border border-[#DCE5F7] p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setInputMode('assisted')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  inputMode === 'assisted'
                    ? 'bg-[#1E40AF] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                辅助选词模式
              </button>
              <button
                type="button"
                onClick={() => setInputMode('typing')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  inputMode === 'typing'
                    ? 'bg-[#1E40AF] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PenLine className="w-3 h-3" />
                <span>手写拼写自测</span>
              </button>
            </div>
          </>
        }
      />

      {/* Expandable Topic Switcher Grid */}
      {topicDrawerOpen && (
        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 shadow-sm">
          {PRACTICE_TOPICS.map((t) => {
            const qs = getQuestionsByTopic(t.id);
            const done = qs.filter((q) => state.attempts[q.id]).length;
            const active = t.id === currentTopic.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedTopicId(t.id);
                  setTopicDrawerOpen(false);
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-50 border-blue-300 text-[#1E40AF]'
                    : 'bg-slate-50/50 border-[#E6EAF2] hover:border-blue-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                  <span>{t.number}</span>
                  <span>
                    {done}/{qs.length}
                  </span>
                </div>
                <div className="text-xs font-bold line-clamp-2">{t.title}</div>
                <div className="text-[11px] text-slate-400 mt-1">{t.examSectionLabel}</div>
              </button>
            );
          })}
        </div>
      )}

      {/* Main 2-column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Question Card */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E6EAF2] p-6 sm:p-8 space-y-6">
          {/* Card top bar */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1E40AF] text-xs font-semibold">
                {kindLabel}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                第 {currentIndex + 1} / {topicQuestions.length} 题
              </span>
            </div>

            <div className="flex items-center gap-2">
              <AudioButton text={fullSentenceAudio} />
              <button
                type="button"
                onClick={() => toggleStar(currentQ.id)}
                title={isStarred ? '取消收藏' : '收藏本题'}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isStarred
                    ? 'bg-amber-50 border-amber-300 text-amber-500'
                    : 'bg-white border-[#E6EAF2] text-slate-400 hover:text-amber-500'
                }`}
              >
                <Star className={`w-4 h-4 ${isStarred ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Optional Passage Box (for cloze / reading) */}
          {currentQ.passageText && (
            <div className="p-4 rounded-xl bg-slate-50 border border-[#E6EAF2] space-y-2">
              {currentQ.passageTitle && (
                <div className="text-xs font-bold text-[#1E40AF]">
                  {currentQ.passageTitle}
                </div>
              )}
              <p className="font-french text-sm sm:text-base text-slate-800 leading-relaxed">
                {currentQ.passageText}
              </p>
            </div>
          )}

          {/* Prompt & Sentence Display */}
          <div className="space-y-2.5">
            {currentQ.instruction ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-800 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{currentQ.instruction}</span>
              </div>
            ) : currentQ.kind !== 'intruder' ? (
              <div className="text-xs text-slate-500">{currentQ.prompt}</div>
            ) : null}

            <div className="font-french text-xl sm:text-2xl text-slate-900 leading-relaxed tracking-normal">
              {currentQ.kind === 'intruder' ? (
                <span>{currentQ.prompt}</span>
              ) : currentQ.kind === 'rewrite' ? (
                <span>{currentQ.sentenceBefore}</span>
              ) : (
                <>
                  <span>{currentQ.sentenceBefore} </span>
                  <span
                    className={`inline-block min-w-[78px] px-2.5 text-center border-b-2 font-semibold transition-colors ${
                      attempt
                        ? attempt.isCorrect
                          ? 'border-emerald-500 text-emerald-700 bg-emerald-50/60 rounded-t'
                          : 'border-rose-500 text-rose-700 bg-rose-50/60 rounded-t'
                        : 'border-blue-500 text-[#1E40AF]'
                    }`}
                  >
                    {attempt ? attempt.userAnswer : typedValue || '______'}
                  </span>
                  <span> {currentQ.sentenceAfter}</span>
                </>
              )}
            </div>
          </div>

          {/* Interaction Area: Assisted Options vs Typing */}
          {inputMode === 'assisted' ? (
            <div className="space-y-2">
              <div className="text-xs text-slate-500">
                {currentQ.kind === 'rewrite' ? '选择最准确的改写句' : '辅助选词'}
              </div>
              <div
                className={`grid gap-3 ${
                  currentQ.kind === 'rewrite' ||
                  currentQ.options.some((o) => o.length > 26)
                    ? 'grid-cols-1'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {currentQ.options.map((opt, idx) => {
                  const isChosen = attempt?.userAnswer === opt;
                  const isAnswer = opt === currentQ.answer;

                  let styleClass =
                    'bg-white border-[#E6EAF2] text-slate-800 hover:border-blue-300 hover:bg-blue-50/30';
                  if (attempt) {
                    if (isAnswer) {
                      styleClass =
                        'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                    } else if (isChosen && !isAnswer) {
                      styleClass =
                        'bg-rose-50 border-rose-300 text-rose-900';
                    } else {
                      styleClass = 'bg-slate-50/50 border-[#E6EAF2] text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(attempt)}
                      onClick={() => handleSelectOption(opt)}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left transition-all ${
                        attempt ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-md text-xs font-semibold flex items-center justify-center shrink-0 ${
                            attempt && isAnswer
                              ? 'bg-emerald-600 text-white'
                              : attempt && isChosen && !isAnswer
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {OPTION_LETTERS[idx] ?? idx + 1}
                        </span>
                        <span className="font-french text-base">{opt}</span>
                      </div>
                      {attempt && isAnswer && (
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {attempt && isChosen && !isAnswer && (
                        <X className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitTyped} className="space-y-2">
              <div className="text-xs text-slate-500">
                手写拼写作答（支持法语重音快捷栏，提交后自动核对等价答案）：
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  ref={inputRef}
                  type="text"
                  value={typedValue}
                  disabled={Boolean(attempt)}
                  onChange={(e) => setTypedForCurrent(e.target.value)}
                  placeholder={
                    currentQ.kind === 'rewrite'
                      ? '输入完整改写后的法语句子…'
                      : '输入法语答案（如 de la / j’en ai / Manges-en）…'
                  }
                  className="flex-1 px-4 py-3 rounded-xl border border-[#DCE5F7] bg-white font-french text-base text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                />
                {!attempt && (
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-[#1E3A8A] transition-colors cursor-pointer shrink-0"
                  >
                    核对答案
                  </button>
                )}
              </div>
              {!attempt && <AccentKeyboard onInsert={handleInsertChar} />}
            </form>
          )}

          {/* Feedback Panel after Answering */}
          {attempt && (
            <div
              className={`rounded-2xl p-5 border space-y-3.5 ${
                attempt.isCorrect
                  ? 'bg-emerald-50/45 border-emerald-200'
                  : 'bg-[#F8FAFF] border-[#DCE5F7]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-sm font-bold ${
                    attempt.isCorrect ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {attempt.isCorrect ? '回答正确' : '再想一想'}
                </span>
                {accentWarnMsg && (
                  <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {accentWarnMsg}
                  </span>
                )}
              </div>

              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-slate-500 font-medium shrink-0 w-16">
                    参考答案
                  </span>
                  <span className="font-french font-bold text-slate-900 text-base">
                    {currentQ.answer}
                  </span>
                </div>

                {!attempt.isCorrect && (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <span className="text-slate-500 font-medium shrink-0 w-16">
                      标记错因
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ERROR_TAGS.map((tag: ErrorTag) => {
                        const selected = attempt.errorTag === tag;
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setErrorTag(currentQ.id, tag)}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                                : 'bg-white text-slate-600 border-[#E6EAF2] hover:border-blue-300'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <span className="text-slate-500 font-medium shrink-0 w-16">
                    中译
                  </span>
                  <span className="text-slate-700">{currentQ.translation}</span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-slate-500 font-medium shrink-0 w-16">
                    解析
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    <RichText text={currentQ.explanation} />
                  </p>
                </div>
              </div>

              {/* Collapsible Related Knowledge */}
              <div className="pt-1 border-t border-slate-200/70">
                <button
                  type="button"
                  onClick={() =>
                    setKnowledgeOpenQId((prev) =>
                      prev === currentQ.id ? null : currentQ.id
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:text-blue-800 cursor-pointer"
                >
                  {knowledgeOpen ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                  <span>相关知识 · {currentQ.knowledgeTitle}</span>
                </button>
                {knowledgeOpen && (
                  <div className="mt-2 p-3 rounded-xl bg-white border border-blue-100 text-xs text-slate-700 leading-relaxed flex flex-wrap items-center justify-between gap-2">
                    <span><RichText text={currentQ.knowledgeSummary} /></span>
                    <button
                      type="button"
                      onClick={() => navigateToGrammar(currentQ.grammarChapterId, practiceOrigin, questionAnchorId)}
                      className="text-[#1E40AF] font-semibold hover:underline shrink-0 cursor-pointer"
                    >
                      查看完整讲义 →
                    </button>
                  </div>
                )}
              </div>

              {/* Action links */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-[#1E40AF]">
                <button
                  type="button"
                  onClick={handleRedo}
                  className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重做本题</span>
                </button>
                <button
                  type="button"
                  onClick={handleSimilarQuestion}
                  className="hover:underline cursor-pointer"
                >
                  练一道同类题
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateToLesson(
                      currentQ.lesson === 0 ? 13 : currentQ.lesson,
                      practiceOrigin
                    )
                  }
                  className="hover:underline cursor-pointer"
                >
                  对照课文
                </button>
                <button
                  type="button"
                  onClick={() => navigateToGrammar(currentQ.grammarChapterId, practiceOrigin, questionAnchorId)}
                  className="hover:underline cursor-pointer"
                >
                  查看语法精讲
                </button>
              </div>
            </div>
          )}

          {/* Bottom Prev/Next Navigation */}
          <div className="flex items-center justify-between pt-2 border-t border-[#E6EAF2]">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                setTopicPosition(currentTopic.id, Math.max(0, currentIndex - 1));
                setKnowledgeOpenQId(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E6EAF2] text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>上一题</span>
            </button>

            <span className="text-xs text-slate-400 hidden sm:inline">
              出处：{currentQ.source}
            </span>

            <button
              type="button"
              disabled={currentIndex >= topicQuestions.length - 1}
              onClick={() => {
                setTopicPosition(
                  currentTopic.id,
                  Math.min(topicQuestions.length - 1, currentIndex + 1)
                );
                setKnowledgeOpenQId(null);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1E40AF] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <span>下一题</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="text-[11px] text-slate-400 sm:hidden text-center">
            出处：{currentQ.source}
          </div>
        </div>

        {/* Right Sidebar: Progress Ring + Answer Sheet + Linked Text + Linked Grammar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* Progress Card */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-5">
            <h2 className="text-base font-bold text-slate-900">专题进度</h2>

            <div className="flex items-center justify-around gap-4">
              <ProgressRing percent={percent} />
              <div className="space-y-2 text-sm min-w-[115px]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    已答
                  </span>
                  <span className="font-bold text-slate-900 text-xs">
                    {answeredCount} / {topicQuestions.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    答对
                  </span>
                  <span className="font-bold text-emerald-700 text-xs">
                    {correctCount}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    答错
                  </span>
                  <span className="font-bold text-rose-600 text-xs">
                    {wrongCount}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E6EAF2]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
                <span className="font-semibold text-slate-700">答题卡</span>
                <span>
                  {currentIndex + 1} / {topicQuestions.length}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {topicQuestions.map((q, idx) => {
                  const att = state.attempts[q.id];
                  const isCurrent = idx === currentIndex;
                  let cls = 'bg-white border-[#E6EAF2] text-slate-600 hover:border-blue-300';
                  if (att) {
                    cls = att.isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold'
                      : 'bg-rose-50 border-rose-200 text-rose-700 font-semibold';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setTopicPosition(currentTopic.id, idx);
                        setKnowledgeOpenQId(null);
                      }}
                      className={`h-8 rounded-lg border text-xs transition-all cursor-pointer ${cls} ${
                        isCurrent ? 'ring-2 ring-blue-600 border-blue-600' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Linked Lesson Card */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <BookOpen className="w-4 h-4 text-[#1E40AF]" />
                <span>配套课文</span>
              </div>
              <button
                type="button"
                onClick={() => navigateToLesson(linkedLesson.lessonNum, practiceOrigin)}
                className="text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
              >
                去精读
              </button>
            </div>
            <div className="text-xs text-slate-500">
              第 {linkedLesson.lessonNum} 课 · {linkedLesson.titleFr}
            </div>
          </div>

          {/* Linked Grammar Card */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1E40AF] flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900">配套系统语法</div>
                <div className="text-[11px] text-slate-500 truncate">
                  查看详细规则表与避坑指南
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                navigateToGrammar(
                  currentTopic.linkedGrammarId,
                  practiceOrigin,
                  currentQ.grammarChapterId === currentTopic.linkedGrammarId
                    ? questionAnchorId
                    : undefined
                )
              }
              className="text-xs font-semibold text-[#1E40AF] hover:underline shrink-0 cursor-pointer"
            >
              看讲义
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
