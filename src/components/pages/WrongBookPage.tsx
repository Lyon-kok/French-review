import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Columns2,
  PenLine,
  PlayCircle,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../../data';
import { ERROR_TAGS, type ErrorTag } from '../../data/types';
import { useStudy } from '../../context/StudyContext';
import { AudioButton } from '../common/AudioButton';
import { RichText } from '../common/RichText';
import { resolveGrammarAnchor } from '../../utils/grammarAnchor';
import { ParisBanner } from '../layout/ParisBanner';
import { WrongBookPracticeView } from './WrongBookPracticeView';

export const WrongBookPage: React.FC = () => {
  const { state, navigateToPractice, navigateToGrammar, clearAttempt, toggleStar } =
    useStudy();

  const [subPage, setSubPage] = useState<'practice' | 'review'>('practice');
  const [sourceMode, setSourceMode] = useState<'wrong' | 'starred'>('wrong');
  const [tagFilter, setTagFilter] = useState<'all' | ErrorTag>('all');
  const [lessonFilter, setLessonFilter] = useState<'all' | 13 | 14 | 15 | 16 | 0>('all');
  const [practiceFocusId, setPracticeFocusId] = useState<string | null>(null);
  const [practiceResetSeed, setPracticeResetSeed] = useState(0);

  const wrongQuestions = useMemo(
    () =>
      ALL_QUESTIONS.filter((q) => {
        const att = state.attempts[q.id];
        return att && !att.isCorrect;
      }),
    [state.attempts]
  );

  const starredQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => state.starredIds.includes(q.id)),
    [state.starredIds]
  );

  const baseList = sourceMode === 'wrong' ? wrongQuestions : starredQuestions;

  const filtered = useMemo(() => {
    return baseList.filter((q) => {
      if (lessonFilter !== 'all' && q.lesson !== lessonFilter) return false;
      if (sourceMode === 'wrong' && tagFilter !== 'all') {
        const att = state.attempts[q.id];
        if (att?.errorTag !== tagFilter) return false;
      }
      return true;
    });
  }, [baseList, lessonFilter, tagFilter, sourceMode, state.attempts]);

  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ERROR_TAGS.forEach((t) => {
      counts[t] = 0;
    });
    wrongQuestions.forEach((q) => {
      const t = state.attempts[q.id]?.errorTag;
      if (t && counts[t] !== undefined) counts[t] += 1;
    });
    return counts;
  }, [wrongQuestions, state.attempts]);

  const handleSourceChange = (next: 'wrong' | 'starred') => {
    setSourceMode(next);
    setPracticeFocusId(null);
  };

  const handleTagChange = (next: 'all' | ErrorTag) => {
    setTagFilter(next);
    setPracticeFocusId(null);
  };

  const handleLessonChange = (next: 'all' | 13 | 14 | 15 | 16 | 0) => {
    setLessonFilter(next);
    setPracticeFocusId(null);
  };

  const handlePracticeFromReview = (questionId: string) => {
    setPracticeFocusId(questionId);
    setPracticeResetSeed((s) => s + 1);
    setSubPage('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveWrong = (questionId: string) => {
    clearAttempt(questionId);
    setPracticeResetSeed((s) => s + 1);
  };

  return (
    <div className="space-y-6">
      <ParisBanner
        badge={`精准复盘中心 · 错题 ${wrongQuestions.length} 道 · 收藏 ${starredQuestions.length} 道`}
        title="错题本与高频错因诊断"
        subtitle="分为「错题重练」与「对照复习」两个子页面：既可直接刷题巩固，也可正误并列集中复盘"
        action={
          <div className="inline-flex flex-wrap gap-1.5 bg-white/90 p-1 rounded-2xl border border-[#DCE5F7] shadow-2xs max-w-full">
            <button
              type="button"
              onClick={() => setSubPage('practice')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                subPage === 'practice'
                  ? 'bg-[#1E40AF] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-blue-50/70'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>错题重练（直接练习）</span>
            </button>
            <button
              type="button"
              onClick={() => setSubPage('review')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                subPage === 'review'
                  ? 'bg-[#1E40AF] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-blue-50/70'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>对照复习（正误并列）</span>
            </button>
          </div>
        }
      />

      {/* Shared Compact Filter Card */}
      <div className="bg-white rounded-2xl border border-[#E6EAF2] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Source Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">题源：</span>
            <button
              type="button"
              onClick={() => handleSourceChange('wrong')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                sourceMode === 'wrong'
                  ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                  : 'bg-slate-50 text-slate-700 border-[#E6EAF2] hover:border-blue-300'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>错题集 ({wrongQuestions.length})</span>
            </button>
            <button
              type="button"
              onClick={() => handleSourceChange('starred')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                sourceMode === 'starred'
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-slate-50 text-slate-700 border-[#E6EAF2] hover:border-amber-300'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span>我的收藏 ({starredQuestions.length})</span>
            </button>
          </div>

          {/* Lesson Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500">按课次筛选：</span>
            {(['all', 13, 14, 15, 16, 0] as const).map((ln) => (
              <button
                key={String(ln)}
                type="button"
                onClick={() => handleLessonChange(ln)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  lessonFilter === ln
                    ? 'bg-blue-50 border-blue-300 text-[#1E40AF]'
                    : 'bg-white border-[#E6EAF2] text-slate-600 hover:bg-slate-50'
                }`}
              >
                {ln === 'all' ? '全部' : ln === 0 ? '基础拓展' : `第 ${ln} 课`}
              </button>
            ))}
          </div>
        </div>

        {/* Error Tag Filter */}
        {sourceMode === 'wrong' && wrongQuestions.length > 0 && (
          <div className="pt-3 border-t border-[#E6EAF2] flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">错因筛选：</span>
            <button
              type="button"
              onClick={() => handleTagChange('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                tagFilter === 'all'
                  ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                  : 'bg-slate-50 text-slate-600 border-[#E6EAF2] hover:border-blue-300'
              }`}
            >
              全部错题 ({wrongQuestions.length})
            </button>
            {ERROR_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagChange(tag)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  tagFilter === tag
                    ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                    : 'bg-slate-50 text-slate-600 border-[#E6EAF2] hover:border-blue-300'
                }`}
              >
                {tag} ({tagCounts[tag]})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-12 text-center space-y-3">
          <div className="text-base font-bold text-slate-800">
            {sourceMode === 'wrong'
              ? subPage === 'practice'
                ? '当前没有可重练的错题记录'
                : '目前没有符合条件的错题记录'
              : '暂无收藏的题目'}
          </div>
          <p className="text-xs text-slate-500">
            前往「专题练习」刷题时，答错的题目会自动收录于此，答对后或手动移除即可清空。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => navigateToPractice('topic-01')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] cursor-pointer"
            >
              <span>前往专题练习</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            {sourceMode === 'wrong' && starredQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => handleSourceChange('starred')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold hover:bg-amber-100/70 cursor-pointer"
              >
                <Star className="w-3.5 h-3.5" />
                <span>去练我的收藏 ({starredQuestions.length})</span>
              </button>
            )}
          </div>
        </div>
      ) : subPage === 'practice' ? (
        <WrongBookPracticeView
          key={`${sourceMode}-${tagFilter}-${lessonFilter}-${practiceResetSeed}`}
          questions={filtered}
          sourceMode={sourceMode}
          initialFocusId={practiceFocusId}
        />
      ) : (
        /* Sub-Page 2: Side-by-side Review View */
        <div className="space-y-4">
          {filtered.map((q) => {
            const att = state.attempts[q.id];
            const audioText =
              q.kind === 'intruder'
                ? q.options.join(', ')
                : q.kind === 'rewrite'
                ? `${q.sentenceBefore ?? ''} ${q.answer}`
                : `${q.sentenceBefore ?? ''} ${q.answer} ${q.sentenceAfter ?? ''}`;

            return (
              <div
                key={q.id}
                className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                      {q.lesson === 0 ? '基础拓展' : `第 ${q.lesson} 课`}
                    </span>
                    {att?.errorTag && (
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                        错因：{att.errorTag}
                      </span>
                    )}
                    <span className="text-xs text-slate-400">{q.source}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <AudioButton text={audioText} />
                    {sourceMode === 'wrong' && (
                      <button
                        type="button"
                        onClick={() => handleRemoveWrong(q.id)}
                        title="移出错题本"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E6EAF2] text-xs text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>移除</span>
                      </button>
                    )}
                    {sourceMode === 'starred' && (
                      <button
                        type="button"
                        onClick={() => toggleStar(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-amber-200 bg-amber-50 text-xs text-amber-700 cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>取消收藏</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigateToPractice(q.topicId, q.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#DCE5F7] bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>回原专题</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePracticeFromReview(q.id)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] cursor-pointer"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>直接练习本题</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  {q.instruction && (
                    <div className="text-xs font-semibold text-indigo-700">
                      {q.instruction}
                    </div>
                  )}
                  <div className="font-french text-lg text-slate-900">
                    {q.kind === 'intruder'
                      ? `${q.prompt} [${q.options.join(' / ')}]`
                      : q.kind === 'rewrite'
                      ? q.sentenceBefore ?? ''
                      : `${q.sentenceBefore ?? ''} ____ ${q.sentenceAfter ?? ''}`}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {att && (
                    <div className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-200 text-rose-900">
                      你的作答：
                      <span className="font-french font-semibold">{att.userAnswer}</span>
                    </div>
                  )}
                  <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-emerald-900">
                    参考答案：
                    <span className="font-french font-semibold">{q.answer}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 leading-relaxed">
                  <div className="flex-1 min-w-[220px]">
                    <strong>中译：</strong>
                    {q.translation} ｜ <strong>解析：</strong>
                    <RichText text={q.explanation} />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToGrammar(
                        q.grammarChapterId,
                        {
                          tab: 'wrongbook',
                          label: '错题本 · 对照复习',
                          scrollY: window.scrollY,
                          restoreScroll: true,
                        },
                        resolveGrammarAnchor(
                          q.grammarChapterId,
                          `${q.knowledgeTitle} ${q.explanation}`,
                          q.id
                        )
                      )
                    }
                    className="inline-flex items-center gap-1 text-[#1E40AF] font-semibold hover:underline shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>查看语法精讲</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
