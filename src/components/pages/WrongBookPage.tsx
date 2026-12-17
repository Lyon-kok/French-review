import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../../data';
import { ERROR_TAGS, type ErrorTag } from '../../data/types';
import { useStudy } from '../../context/StudyContext';
import { RichText } from '../common/RichText';
import { ParisBanner } from '../layout/ParisBanner';

export const WrongBookPage: React.FC = () => {
  const { state, navigateToPractice, clearAttempt, toggleStar } = useStudy();

  const [viewMode, setViewMode] = useState<'wrong' | 'starred'>('wrong');
  const [tagFilter, setTagFilter] = useState<'all' | ErrorTag>('all');
  const [lessonFilter, setLessonFilter] = useState<'all' | 13 | 14 | 15 | 16 | 0>('all');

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

  const baseList = viewMode === 'wrong' ? wrongQuestions : starredQuestions;

  const filtered = useMemo(() => {
    return baseList.filter((q) => {
      if (lessonFilter !== 'all' && q.lesson !== lessonFilter) return false;
      if (viewMode === 'wrong' && tagFilter !== 'all') {
        const att = state.attempts[q.id];
        if (att?.errorTag !== tagFilter) return false;
      }
      return true;
    });
  }, [baseList, lessonFilter, tagFilter, viewMode, state.attempts]);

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

  return (
    <div className="space-y-6">
      <ParisBanner
        badge={`精准复盘中心 · 错题 ${wrongQuestions.length} 道 · 收藏 ${starredQuestions.length} 道`}
        title="错题本与高频错因诊断"
        subtitle="按 5 类错因（规则没记住、概念混淆、词序或变位、漏看条件、拼写失误）定位薄弱点，一键直达重练"
        action={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setViewMode('wrong')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                viewMode === 'wrong'
                  ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                  : 'bg-white text-slate-700 border-[#DCE5F7]'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>错题集 ({wrongQuestions.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('starred')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                viewMode === 'starred'
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-white text-slate-700 border-[#DCE5F7]'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span>我的收藏 ({starredQuestions.length})</span>
            </button>
          </div>
        }
      />

      {/* Error Tag Stats */}
      {viewMode === 'wrong' && wrongQuestions.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-3">
          <div className="text-xs font-bold text-slate-700">
            错因分布统计（点击筛选对应错题）
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTagFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                tagFilter === 'all'
                  ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                  : 'bg-slate-50 text-slate-600 border-[#E6EAF2]'
              }`}
            >
              全部错题 ({wrongQuestions.length})
            </button>
            {ERROR_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setTagFilter(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                  tagFilter === tag
                    ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                    : 'bg-slate-50 text-slate-600 border-[#E6EAF2] hover:border-blue-300'
                }`}
              >
                {tag} ({tagCounts[tag]})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lesson Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500">按课次筛选：</span>
        {(['all', 13, 14, 15, 16, 0] as const).map((ln) => (
          <button
            key={String(ln)}
            type="button"
            onClick={() => setLessonFilter(ln)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
              lessonFilter === ln
                ? 'bg-blue-50 border-blue-300 text-[#1E40AF]'
                : 'bg-white border-[#E6EAF2] text-slate-600'
            }`}
          >
            {ln === 'all' ? '全部' : ln === 0 ? '基础拓展' : `第 ${ln} 课`}
          </button>
        ))}
      </div>

      {/* Question List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-12 text-center space-y-3">
          <div className="text-base font-bold text-slate-800">
            {viewMode === 'wrong'
              ? '目前没有符合条件的错题记录'
              : '暂无收藏的题目'}
          </div>
          <p className="text-xs text-slate-500">
            前往「专题练习」刷题时，答错的题目会自动收录于此，答对后或手动重做即移除。
          </p>
          <button
            type="button"
            onClick={() => navigateToPractice('topic-01')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] cursor-pointer"
          >
            <span>前往专题练习</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q) => {
            const att = state.attempts[q.id];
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

                  <div className="flex items-center gap-2">
                    {viewMode === 'wrong' && (
                      <button
                        type="button"
                        onClick={() => clearAttempt(q.id)}
                        title="移出错题本"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E6EAF2] text-xs text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>移除</span>
                      </button>
                    )}
                    {viewMode === 'starred' && (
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
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>回原题重练</span>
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
                      你的作答：<span className="font-french font-semibold">{att.userAnswer}</span>
                    </div>
                  )}
                  <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-emerald-900">
                    参考答案：<span className="font-french font-semibold">{q.answer}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-600 leading-relaxed">
                  <strong>中译：</strong>
                  {q.translation} ｜ <strong>解析：</strong>
                  <RichText text={q.explanation} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
