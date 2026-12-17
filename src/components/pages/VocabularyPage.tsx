import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Layers,
  RotateCw,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import { VOCABULARY } from '../../data/vocabulary';
import type { VocabItem } from '../../data/types';
import { useStudy } from '../../context/StudyContext';
import { AudioButton } from '../common/AudioButton';
import { ParisBanner } from '../layout/ParisBanner';

const CATEGORIES: Array<'全部' | VocabItem['category']> = [
  '全部',
  '餐饮与食材',
  '餐具与厨房',
  '市场与计量',
  '办公与职场',
  '方位与动作',
  '常用虚词与表达',
];

export const VocabularyPage: React.FC = () => {
  const { state, toggleVocabMastered, recordGenderQuizResult } = useStudy();

  const [mode, setMode] = useState<'list' | 'flashcard' | 'gender'>('list');
  const [search, setSearch] = useState('');
  const [lessonFilter, setLessonFilter] = useState<0 | 13 | 14 | 15 | 16>(0);
  const [categoryFilter, setCategoryFilter] = useState<'全部' | VocabItem['category']>('全部');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Gender Lightning Quiz state
  const genderPool = useMemo(
    () =>
      VOCABULARY.filter(
        (v) => (v.gender === 'm' || v.gender === 'f') && v.article && !v.word.includes('/')
      ),
    []
  );
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<{
    chosen: 'm' | 'f';
    isCorrect: boolean;
  } | null>(null);

  const filteredVocab = useMemo(() => {
    return VOCABULARY.filter((v) => {
      if (lessonFilter !== 0 && v.lesson !== lessonFilter) return false;
      if (categoryFilter !== '全部' && v.category !== categoryFilter) return false;
      if (onlyUnmastered && state.vocab.masteredIds.includes(v.id)) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          v.word.toLowerCase().includes(q) ||
          v.zh.toLowerCase().includes(q) ||
          v.exampleFr.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [lessonFilter, categoryFilter, onlyUnmastered, search, state.vocab.masteredIds]);

  const currentCard = filteredVocab[cardIdx % Math.max(1, filteredVocab.length)];
  const currentQuizItem = genderPool[quizIdx % genderPool.length];

  const handleGenderAnswer = (chosen: 'm' | 'f') => {
    if (quizFeedback || !currentQuizItem) return;
    const isCorrect = chosen === currentQuizItem.gender;
    const nextStreak = isCorrect ? quizStreak + 1 : 0;
    setQuizStreak(nextStreak);
    setQuizFeedback({ chosen, isCorrect });
    recordGenderQuizResult(currentQuizItem.id, isCorrect, nextStreak);
  };

  const nextQuizItem = () => {
    setQuizFeedback(null);
    setQuizIdx((i) => (i + 1) % genderPool.length);
  };

  return (
    <div className="space-y-6">
      <ParisBanner
        badge={`核心词汇与词性特训 · 共 ${VOCABULARY.length} 词（已掌握 ${state.vocab.masteredIds.length} 词）`}
        title="第 13–16 课词表 · 闪卡 · 名词阴阳性闪电刷题"
        subtitle="专治第 4 大题「冠词填空」失分痛点——彻底分清 un légume (m.) / le beurre (m.) / la viande (f.) / l’armoire (f.)"
        action={
          <div className="inline-flex rounded-xl bg-white border border-[#DCE5F7] p-0.5 shadow-2xs">
            {[
              { id: 'list' as const, label: '词表精查', icon: <Search className="w-3.5 h-3.5" /> },
              { id: 'flashcard' as const, label: '翻转闪卡', icon: <Layers className="w-3.5 h-3.5" /> },
              { id: 'gender' as const, label: '阴阳性闪电战', icon: <Zap className="w-3.5 h-3.5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === tab.id
                    ? 'bg-[#1E40AF] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        }
      />

      {mode !== 'gender' && (
        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCardIdx(0);
                }}
                placeholder="搜索法语单词、中文释义或例句…"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E6EAF2] text-sm focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {([0, 13, 14, 15, 16] as const).map((ln) => (
                <button
                  key={ln}
                  type="button"
                  onClick={() => {
                    setLessonFilter(ln);
                    setCardIdx(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    lessonFilter === ln
                      ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                      : 'bg-white text-slate-600 border-[#E6EAF2]'
                  }`}
                >
                  {ln === 0 ? '全部课次' : `第 ${ln} 课`}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyUnmastered}
                onChange={(e) => {
                  setOnlyUnmastered(e.target.checked);
                  setCardIdx(0);
                }}
                className="rounded border-slate-300"
              />
              <span>仅看未掌握</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat);
                  setCardIdx(0);
                }}
                className={`px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-blue-50 border-blue-300 text-[#1E40AF]'
                    : 'bg-slate-50 border-[#E6EAF2] text-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* MODE 1: LIST */}
      {mode === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVocab.length === 0 ? (
            <div className="md:col-span-2 bg-white rounded-2xl border border-[#E6EAF2] p-10 text-center text-sm text-slate-500">
              当前筛选条件下暂无词汇
            </div>
          ) : (
            filteredVocab.map((v) => {
              const mastered = state.vocab.masteredIds.includes(v.id);
              return (
                <div
                  key={v.id}
                  className={`bg-white rounded-2xl border p-5 space-y-2.5 transition-colors ${
                    mastered ? 'border-emerald-200 bg-emerald-50/20' : 'border-[#E6EAF2]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {v.article && (
                          <span className="font-french text-sm text-slate-400">
                            {v.article}
                          </span>
                        )}
                        <span className="font-french text-xl font-bold text-slate-900">
                          {v.word}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono">
                          {v.pos}
                        </span>
                        {v.gender && (
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                              v.gender === 'm'
                                ? 'bg-blue-50 text-blue-700'
                                : v.gender === 'f'
                                ? 'bg-rose-50 text-rose-700'
                                : 'bg-purple-50 text-purple-700'
                            }`}
                          >
                            {v.gender === 'm' ? '阳性 m.' : v.gender === 'f' ? '阴性 f.' : 'm./f.'}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-medium text-slate-800 mt-1">
                        {v.zh}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <AudioButton text={`${v.article ?? ''} ${v.word}`} />
                      <button
                        type="button"
                        onClick={() => toggleVocabMastered(v.id)}
                        title={mastered ? '取消已掌握' : '标为已掌握'}
                        className={`p-1.5 rounded-lg border cursor-pointer ${
                          mastered
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-600'
                            : 'bg-white border-[#E6EAF2] text-slate-400 hover:text-emerald-600'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-[#E6EAF2] flex items-center justify-between gap-2">
                    <div className="text-xs space-y-0.5">
                      <div className="font-french text-slate-800">{v.exampleFr}</div>
                      <div className="text-slate-500">{v.exampleZh}</div>
                    </div>
                    <AudioButton text={v.exampleFr} />
                  </div>

                  {v.examTip && (
                    <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                      考场提醒：{v.examTip}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* MODE 2: FLASHCARDS */}
      {mode === 'flashcard' && currentCard && (
        <div className="max-w-xl mx-auto space-y-4">
          <div
            onClick={() => setFlipped((f) => !f)}
            className="bg-white rounded-3xl border border-[#DCE5F7] p-8 sm:p-10 min-h-[280px] flex flex-col items-center justify-center text-center cursor-pointer shadow-xs hover:border-blue-300 transition-all"
          >
            <span className="text-xs text-slate-400 mb-4">
              第 {cardIdx + 1} / {filteredVocab.length} 张 · 点击卡片翻转
            </span>
            {!flipped ? (
              <div className="space-y-3">
                <div className="font-french text-4xl font-bold text-slate-900">
                  {currentCard.word}
                </div>
                <div className="text-xs text-slate-500">
                  {currentCard.pos} · 第 {currentCard.lesson} 课
                </div>
                <div className="pt-2" onClick={(e) => e.stopPropagation()}>
                  <AudioButton text={currentCard.word} label="听发音" />
                </div>
              </div>
            ) : (
              <div className="space-y-3 w-full">
                <div className="font-french text-2xl font-bold text-[#1E40AF]">
                  {currentCard.article ? `${currentCard.article} ` : ''}
                  {currentCard.word}
                </div>
                <div className="text-lg font-bold text-slate-900">{currentCard.zh}</div>
                <div className="p-3 rounded-xl bg-slate-50 border border-[#E6EAF2] text-xs space-y-1">
                  <div className="font-french text-slate-800">{currentCard.exampleFr}</div>
                  <div className="text-slate-500">{currentCard.exampleZh}</div>
                </div>
                {currentCard.examTip && (
                  <div className="text-xs text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg">
                    {currentCard.examTip}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + filteredVocab.length) % filteredVocab.length);
              }}
              className="px-4 py-2.5 rounded-xl border border-[#E6EAF2] bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              上一张
            </button>
            <button
              type="button"
              onClick={() => {
                toggleVocabMastered(currentCard.id);
                setFlipped(false);
                setCardIdx((i) => (i + 1) % filteredVocab.length);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>标为掌握并下一张</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % filteredVocab.length);
              }}
              className="px-4 py-2.5 rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] cursor-pointer"
            >
              下一张
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: GENDER LIGHTNING QUIZ */}
      {mode === 'gender' && currentQuizItem && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-6 sm:p-8 text-center space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                <Flame className="w-4 h-4" />
                当前连对：{quizStreak} ｜ 最高连胜：{state.vocab.genderBestStreak}
              </span>
              <span>
                第 {quizIdx + 1} / {genderPool.length} 词
              </span>
            </div>

            <div className="space-y-2 py-4">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E40AF] text-xs font-semibold">
                判断该名词的阴阳性与冠词搭配
              </span>
              <div className="font-french text-4xl font-bold text-slate-900 pt-2">
                {currentQuizItem.word}
              </div>
              <div className="text-sm text-slate-500">{currentQuizItem.zh}</div>
              <div className="pt-1">
                <AudioButton text={currentQuizItem.word} label="听发音" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                disabled={Boolean(quizFeedback)}
                onClick={() => handleGenderAnswer('m')}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer disabled:cursor-default ${
                  quizFeedback
                    ? currentQuizItem.gender === 'm'
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : quizFeedback.chosen === 'm'
                      ? 'bg-rose-50 border-rose-300 text-rose-800'
                      : 'bg-slate-50 border-[#E6EAF2] text-slate-400'
                    : 'bg-blue-50/40 border-blue-200 hover:bg-blue-50 text-blue-900'
                }`}
              >
                <div className="text-base font-bold">阳性 (Masculin)</div>
                <div className="font-french text-sm opacity-80 mt-0.5">
                  un / le / du {currentQuizItem.word}
                </div>
              </button>

              <button
                type="button"
                disabled={Boolean(quizFeedback)}
                onClick={() => handleGenderAnswer('f')}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer disabled:cursor-default ${
                  quizFeedback
                    ? currentQuizItem.gender === 'f'
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : quizFeedback.chosen === 'f'
                      ? 'bg-rose-50 border-rose-300 text-rose-800'
                      : 'bg-slate-50 border-[#E6EAF2] text-slate-400'
                    : 'bg-rose-50/40 border-rose-200 hover:bg-rose-50 text-rose-900'
                }`}
              >
                <div className="text-base font-bold">阴性 (Féminin)</div>
                <div className="font-french text-sm opacity-80 mt-0.5">
                  une / la / de la {currentQuizItem.word}
                </div>
              </button>
            </div>

            {quizFeedback && (
              <div className="p-4 rounded-xl bg-slate-50 border border-[#E6EAF2] space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-sm font-bold ${
                      quizFeedback.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {quizFeedback.isCorrect
                      ? '✓ 判别正确！'
                      : `✗ 记忆强化：${currentQuizItem.article} ${currentQuizItem.word} (${currentQuizItem.pos})`}
                  </span>
                  <button
                    type="button"
                    onClick={nextQuizItem}
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>下一词</span>
                  </button>
                </div>
                <div className="text-xs text-slate-600">
                  例句：<span className="font-french text-slate-800">{currentQuizItem.exampleFr}</span>（{currentQuizItem.exampleZh}）
                </div>
                {currentQuizItem.examTip && (
                  <div className="text-xs text-amber-800 font-medium flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{currentQuizItem.examTip}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {state.vocab.genderWrongIds.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-2.5">
              <div className="text-xs font-bold text-rose-700">
                阴阳性易错词记录（{state.vocab.genderWrongIds.length} 词）
              </div>
              <div className="flex flex-wrap gap-2">
                {state.vocab.genderWrongIds.map((wid) => {
                  const w = VOCABULARY.find((v) => v.id === wid);
                  if (!w) return null;
                  return (
                    <span
                      key={wid}
                      className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-900"
                    >
                      <strong className="font-french">{w.article} {w.word}</strong> ({w.pos}) · {w.zh}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
