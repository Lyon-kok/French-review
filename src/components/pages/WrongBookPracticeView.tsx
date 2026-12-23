import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  PenLine,
  RotateCcw,
  Shuffle,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../../data';
import { ERROR_TAGS, type ErrorTag, type Question } from '../../data/types';
import { useStudy } from '../../context/StudyContext';
import { evaluateFrenchAnswer } from '../../utils/answerCheck';
import { resolveGrammarAnchor } from '../../utils/grammarAnchor';
import { AccentKeyboard } from '../common/AccentKeyboard';
import { AudioButton } from '../common/AudioButton';
import { ProgressRing } from '../common/ProgressRing';
import { RichText } from '../common/RichText';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

interface SessionResult {
  userAnswer: string;
  isCorrect: boolean;
  removedFromWrongBook: boolean;
}

interface WrongBookPracticeViewProps {
  questions: Question[];
  sourceMode: 'wrong' | 'starred';
  initialFocusId?: string | null;
}

function shuffleIds(ids: string[]): string[] {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getKindLabel(q: Question): string {
  if (q.kind === 'fill') {
    if (q.examSection === 4) return '冠词填空';
    if (q.examSection === 5) return '代词填空';
    if (q.examSection === 6) return '介词填空';
    return '专项填空';
  }
  if (q.kind === 'intruder') return '选不同类词';
  if (q.kind === 'rewrite') return '句型改写';
  return '单项选择';
}

export const WrongBookPracticeView: React.FC<WrongBookPracticeViewProps> = ({
  questions,
  sourceMode,
  initialFocusId,
}) => {
  const {
    state,
    recordAttempt,
    setErrorTag,
    toggleStar,
    navigateToLesson,
    navigateToGrammar,
  } = useStudy();

  const questionMap = useMemo(() => {
    const map = new Map<string, Question>();
    ALL_QUESTIONS.forEach((q) => map.set(q.id, q));
    return map;
  }, []);

  const [sessionIds, setSessionIds] = useState<string[] | null>(null);
  const [sessionResults, setSessionResults] = useState<Record<string, SessionResult>>({});
  const [prevWrongMap, setPrevWrongMap] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (!initialFocusId) return 0;
    const idx = questions.findIndex((q) => q.id === initialFocusId);
    return idx >= 0 ? idx : 0;
  });
  const [inputMode, setInputMode] = useState<'assisted' | 'typing'>('assisted');
  const [autoRemoveOnCorrect, setAutoRemoveOnCorrect] = useState(true);
  const [typedValue, setTypedValue] = useState('');
  const [accentWarnMsg, setAccentWarnMsg] = useState<string | null>(null);
  const [knowledgeOpen, setKnowledgeOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeQueue = useMemo(() => {
    if (!sessionIds) return questions;
    return sessionIds
      .map((id) => questionMap.get(id))
      .filter((q): q is Question => Boolean(q));
  }, [sessionIds, questions, questionMap]);

  const safeIndex = Math.min(currentIndex, Math.max(0, activeQueue.length - 1));
  const currentQ = activeQueue[safeIndex];

  if (!currentQ) {
    return (
      <div className="bg-white rounded-2xl border border-[#E6EAF2] p-10 text-center space-y-3">
        <div className="text-base font-bold text-slate-800">当前筛选下没有可练习的题目</div>
        <p className="text-xs text-slate-500">请调整课次或错因筛选条件，或前往专题练习继续刷题。</p>
      </div>
    );
  }

  const sessionAttempt = sessionResults[currentQ.id];
  const globalAttempt = state.attempts[currentQ.id];
  const isStarred = state.starredIds.includes(currentQ.id);

  const answeredCount = activeQueue.filter((q) => Boolean(sessionResults[q.id])).length;
  const correctCount = activeQueue.filter((q) => sessionResults[q.id]?.isCorrect).length;
  const sessionWrongIds = activeQueue
    .filter((q) => sessionResults[q.id] && !sessionResults[q.id].isCorrect)
    .map((q) => q.id);
  const wrongCount = sessionWrongIds.length;
  const percent = activeQueue.length > 0 ? (answeredCount / activeQueue.length) * 100 : 0;
  const allCompleted = activeQueue.length > 0 && answeredCount === activeQueue.length;
  const newQuestionsCount = sessionIds
    ? questions.filter((q) => !sessionIds.includes(q.id)).length
    : 0;
  const wrongBookOrigin = {
    tab: 'wrongbook' as const,
    label: `${sourceMode === 'wrong' ? '错题重练' : '收藏练习'} · 第 ${safeIndex + 1} 题`,
  };
  const questionAnchorId = resolveGrammarAnchor(
    currentQ.grammarChapterId,
    `${currentQ.knowledgeTitle} ${currentQ.explanation}`,
    currentQ.id
  );

  const snapshotPrevWrong = (queue: Question[]): Record<string, string> => {
    const snap: Record<string, string> = {};
    queue.forEach((q) => {
      const att = state.attempts[q.id];
      if (att && !att.isCorrect) {
        snap[q.id] = att.userAnswer;
      }
    });
    return snap;
  };

  const commitAnswer = (
    userAnswer: string,
    isCorrect: boolean,
    accentWarning?: boolean
  ) => {
    if (!sessionIds) {
      setSessionIds(activeQueue.map((q) => q.id));
      setPrevWrongMap(snapshotPrevWrong(activeQueue));
    }

    const shouldRemove = isCorrect && sourceMode === 'wrong' && autoRemoveOnCorrect;

    setSessionResults((prev) => ({
      ...prev,
      [currentQ.id]: {
        userAnswer,
        isCorrect,
        removedFromWrongBook: shouldRemove,
      },
    }));

    setAccentWarnMsg(
      accentWarning
        ? '字母拼写接近，但注意法语重音符号（é / è / à / ç / ’）或连字符！'
        : null
    );

    if (sourceMode === 'starred' || !isCorrect || autoRemoveOnCorrect) {
      recordAttempt(currentQ.id, userAnswer, isCorrect);
    }
  };

  const handleSelectOption = (opt: string) => {
    if (sessionAttempt) return;
    const isCorrect = opt === currentQ.answer;
    setTypedValue(opt);
    commitAnswer(opt, isCorrect, false);
  };

  const handleSubmitTyped = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (sessionAttempt || !typedValue.trim()) return;
    const evalRes = evaluateFrenchAnswer(
      typedValue,
      currentQ.answer,
      currentQ.acceptedAnswers
    );
    commitAnswer(typedValue.trim(), evalRes.isCorrect, evalRes.accentWarning);
  };

  const handleInsertChar = (ch: string) => {
    const el = inputRef.current;
    if (!el) {
      setTypedValue((prev) => prev + ch);
      return;
    }
    const start = el.selectionStart ?? typedValue.length;
    const end = el.selectionEnd ?? typedValue.length;
    const next = typedValue.slice(0, start) + ch + typedValue.slice(end);
    setTypedValue(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  const handleManualRemove = () => {
    if (!sessionAttempt || !sessionAttempt.isCorrect) return;
    recordAttempt(currentQ.id, sessionAttempt.userAnswer, true);
    setSessionResults((prev) => ({
      ...prev,
      [currentQ.id]: {
        ...sessionAttempt,
        removedFromWrongBook: true,
      },
    }));
  };

  const handleRedoCurrent = () => {
    setSessionResults((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
    setTypedValue('');
    setAccentWarnMsg(null);
    setKnowledgeOpen(false);
  };

  const navigateToIndex = (nextIdx: number) => {
    const bounded = Math.max(0, Math.min(activeQueue.length - 1, nextIdx));
    const nextQ = activeQueue[bounded];
    setCurrentIndex(bounded);
    setTypedValue(nextQ ? sessionResults[nextQ.id]?.userAnswer ?? '' : '');
    setAccentWarnMsg(null);
    setKnowledgeOpen(false);
  };

  const handleShuffle = () => {
    const shuffled = shuffleIds(activeQueue.map((q) => q.id));
    setPrevWrongMap(snapshotPrevWrong(activeQueue));
    setSessionIds(shuffled);
    setSessionResults({});
    setCurrentIndex(0);
    setTypedValue('');
    setAccentWarnMsg(null);
    setKnowledgeOpen(false);
  };

  const handleRestartRound = () => {
    setSessionIds(null);
    setSessionResults({});
    setPrevWrongMap({});
    setCurrentIndex(0);
    setTypedValue('');
    setAccentWarnMsg(null);
    setKnowledgeOpen(false);
  };

  const handleDrillStillWrong = () => {
    if (sessionWrongIds.length === 0) return;
    setPrevWrongMap(snapshotPrevWrong(activeQueue));
    setSessionIds(sessionWrongIds);
    setSessionResults({});
    setCurrentIndex(0);
    setTypedValue('');
    setAccentWarnMsg(null);
    setKnowledgeOpen(false);
  };

  // Never leak answer in TTS before the user answers in this round
  const fullSentenceAudio =
    currentQ.kind === 'intruder'
      ? currentQ.options.join(', ')
      : currentQ.kind === 'rewrite'
      ? sessionAttempt
        ? `${currentQ.sentenceBefore ?? ''} ${currentQ.answer}`
        : currentQ.sentenceBefore ?? ''
      : sessionAttempt
      ? `${currentQ.sentenceBefore ?? ''} ${currentQ.answer} ${currentQ.sentenceAfter ?? ''}`
      : `${currentQ.sentenceBefore ?? ''} ${currentQ.sentenceAfter ?? ''}`.trim();

  const kindLabel = getKindLabel(currentQ);
  const priorWrongAnswer =
    sourceMode === 'wrong' ? prevWrongMap[currentQ.id] : undefined;

  return (
    <div className="space-y-5">
      {/* Top Practice Control Bar */}
      <div className="bg-white rounded-2xl border border-[#E6EAF2] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Input mode toggle */}
          <div className="inline-flex flex-wrap items-center rounded-xl bg-slate-50 border border-[#E6EAF2] p-0.5 gap-0.5">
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

          {sourceMode === 'wrong' ? (
            <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-xs font-semibold text-emerald-800 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoRemoveOnCorrect}
                onChange={(e) => setAutoRemoveOnCorrect(e.target.checked)}
                className="w-3.5 h-3.5 accent-emerald-600 cursor-pointer"
              />
              <span>答对自动移出错题本</span>
            </label>
          ) : (
            <span className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800">
              收藏夹练习（答对不会取消收藏）
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#DCE5F7] text-xs font-semibold text-slate-700 hover:bg-blue-50/70 transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5 text-[#1E40AF]" />
            <span>随机打乱</span>
          </button>
          <button
            type="button"
            onClick={handleRestartRound}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#DCE5F7] text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>重新开始本轮</span>
            {newQuestionsCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                刷新新题 (+{newQuestionsCount})
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main 2-column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Question Card */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E6EAF2] p-6 sm:p-8 space-y-6">
          {/* Card top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#1E40AF] text-xs font-semibold">
                {kindLabel}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                {currentQ.lesson === 0 ? '基础拓展' : `第 ${currentQ.lesson} 课`}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                第 {safeIndex + 1} / {activeQueue.length} 题
              </span>
              {sourceMode === 'wrong' && globalAttempt?.errorTag && !sessionAttempt && (
                <span className="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold">
                  原错因：{globalAttempt.errorTag}
                </span>
              )}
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

          {/* Optional Passage Box */}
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
                      sessionAttempt
                        ? sessionAttempt.isCorrect
                          ? 'border-emerald-500 text-emerald-700 bg-emerald-50/60 rounded-t'
                          : 'border-rose-500 text-rose-700 bg-rose-50/60 rounded-t'
                        : 'border-blue-500 text-[#1E40AF]'
                    }`}
                  >
                    {sessionAttempt ? sessionAttempt.userAnswer : typedValue || '______'}
                  </span>
                  <span> {currentQ.sentenceAfter}</span>
                </>
              )}
            </div>
          </div>

          {/* Interaction Area */}
          {inputMode === 'assisted' ? (
            <div className="space-y-2">
              <div className="text-xs text-slate-500">
                {currentQ.kind === 'rewrite' ? '选择最准确的改写句' : '辅助选词（作答前不显示历史错答与答案）'}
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
                  const isChosen = sessionAttempt?.userAnswer === opt;
                  const isAnswer = opt === currentQ.answer;

                  let styleClass =
                    'bg-white border-[#E6EAF2] text-slate-800 hover:border-blue-300 hover:bg-blue-50/30';
                  if (sessionAttempt) {
                    if (isAnswer) {
                      styleClass =
                        'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                    } else if (isChosen && !isAnswer) {
                      styleClass = 'bg-rose-50 border-rose-300 text-rose-900';
                    } else {
                      styleClass = 'bg-slate-50/50 border-[#E6EAF2] text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(sessionAttempt)}
                      onClick={() => handleSelectOption(opt)}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left transition-all ${
                        sessionAttempt ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-md text-xs font-semibold flex items-center justify-center shrink-0 ${
                            sessionAttempt && isAnswer
                              ? 'bg-emerald-600 text-white'
                              : sessionAttempt && isChosen && !isAnswer
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {OPTION_LETTERS[idx] ?? idx + 1}
                        </span>
                        <span className="font-french text-base">{opt}</span>
                      </div>
                      {sessionAttempt && isAnswer && (
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {sessionAttempt && isChosen && !isAnswer && (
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
                  disabled={Boolean(sessionAttempt)}
                  onChange={(e) => setTypedValue(e.target.value)}
                  placeholder={
                    currentQ.kind === 'rewrite'
                      ? '输入完整改写后的法语句子…'
                      : '输入法语答案（如 de la / j’en ai / Manges-en）…'
                  }
                  className="flex-1 px-4 py-3 rounded-xl border border-[#DCE5F7] bg-white font-french text-base text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                />
                {!sessionAttempt && (
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-[#1E3A8A] transition-colors cursor-pointer shrink-0"
                  >
                    核对答案
                  </button>
                )}
              </div>
              {!sessionAttempt && <AccentKeyboard onInsert={handleInsertChar} />}
            </form>
          )}

          {/* Feedback Panel after Answering */}
          {sessionAttempt && (
            <div
              className={`rounded-2xl p-5 border space-y-3.5 ${
                sessionAttempt.isCorrect
                  ? 'bg-emerald-50/45 border-emerald-200'
                  : 'bg-[#F8FAFF] border-[#DCE5F7]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                    sessionAttempt.isCorrect ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {sessionAttempt.isCorrect && <CheckCircle2 className="w-4 h-4" />}
                  <span>
                    {sessionAttempt.isCorrect
                      ? sourceMode === 'wrong'
                        ? sessionAttempt.removedFromWrongBook
                          ? '回答正确 · 已攻克并移出错题本'
                          : '回答正确 · 本轮已通过（仍保留在错题本）'
                        : '回答正确'
                      : '再想一想 · 仍需巩固'}
                  </span>
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {sessionAttempt.isCorrect &&
                    sourceMode === 'wrong' &&
                    !sessionAttempt.removedFromWrongBook && (
                      <button
                        type="button"
                        onClick={handleManualRemove}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>移出错题本</span>
                      </button>
                    )}
                  {accentWarnMsg && (
                    <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      {accentWarnMsg}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-slate-500 font-medium shrink-0 w-20">
                    参考答案
                  </span>
                  <span className="font-french font-bold text-slate-900 text-base">
                    {currentQ.answer}
                  </span>
                </div>

                {priorWrongAnswer && (
                  <div className="flex items-start gap-3">
                    <span className="text-slate-500 font-medium shrink-0 w-20">
                      本轮前错答
                    </span>
                    <span className="font-french font-semibold text-rose-700 line-through">
                      {priorWrongAnswer}
                    </span>
                  </div>
                )}

                {!sessionAttempt.isCorrect && (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <span className="text-slate-500 font-medium shrink-0 w-20">
                      标记错因
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ERROR_TAGS.map((tag: ErrorTag) => {
                        const selected = globalAttempt?.errorTag === tag;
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
                  <span className="text-slate-500 font-medium shrink-0 w-20">
                    中译
                  </span>
                  <span className="text-slate-700">{currentQ.translation}</span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-slate-500 font-medium shrink-0 w-20">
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
                  onClick={() => setKnowledgeOpen((v) => !v)}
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
                    <span>
                      <RichText text={currentQ.knowledgeSummary} />
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateToGrammar(currentQ.grammarChapterId, wrongBookOrigin, questionAnchorId)}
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
                  onClick={handleRedoCurrent}
                  className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重做本题</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateToLesson(
                      currentQ.lesson === 0 ? 13 : currentQ.lesson,
                      wrongBookOrigin
                    )
                  }
                  className="hover:underline cursor-pointer"
                >
                  对照课文
                </button>
                <button
                  type="button"
                  onClick={() => navigateToGrammar(currentQ.grammarChapterId, wrongBookOrigin, questionAnchorId)}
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
              disabled={safeIndex === 0}
              onClick={() => navigateToIndex(safeIndex - 1)}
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
              disabled={safeIndex >= activeQueue.length - 1}
              onClick={() => navigateToIndex(safeIndex + 1)}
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

        {/* Right Sidebar: Session Progress + Answer Sheet */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-5">
            <h2 className="text-base font-bold text-slate-900">
              {sourceMode === 'wrong' ? '本轮重练进度' : '收藏练习进度'}
            </h2>

            <div className="flex items-center justify-around gap-4">
              <ProgressRing percent={percent} />
              <div className="space-y-2 text-sm min-w-[120px]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    已练
                  </span>
                  <span className="font-bold text-slate-900 text-xs">
                    {answeredCount} / {activeQueue.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    本轮答对
                  </span>
                  <span className="font-bold text-emerald-700 text-xs">
                    {correctCount}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    本轮仍错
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
                  {safeIndex + 1} / {activeQueue.length}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {activeQueue.map((q, idx) => {
                  const res = sessionResults[q.id];
                  const isCurrent = idx === safeIndex;
                  let cls = 'bg-white border-[#E6EAF2] text-slate-600 hover:border-blue-300';
                  if (res) {
                    cls = res.isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold'
                      : 'bg-rose-50 border-rose-200 text-rose-700 font-semibold';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => navigateToIndex(idx)}
                      className={`h-9 rounded-lg border text-xs transition-all cursor-pointer ${cls} ${
                        isCurrent ? 'ring-2 ring-blue-500 ring-offset-1' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {wrongCount > 0 && (
              <button
                type="button"
                onClick={handleDrillStillWrong}
                className="w-full py-2.5 px-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100/80 transition-colors cursor-pointer"
              >
                只练本轮仍错题 ({wrongCount})
              </button>
            )}

            {allCompleted && wrongCount === 0 && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2.5 text-center">
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                  <Trophy className="w-4 h-4" />
                  <span>本轮题目已全部答对！</span>
                </div>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  {sourceMode === 'wrong' && autoRemoveOnCorrect
                    ? '答对题目已自动从错题本移除，点击下方可刷新最新列表。'
                    : '你可以点击下方按钮同步最新题单并开始新一轮巩固。'}
                </p>
                <button
                  type="button"
                  onClick={handleRestartRound}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>同步最新错题列表</span>
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
