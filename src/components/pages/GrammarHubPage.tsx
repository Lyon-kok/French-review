import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Eye,
  GraduationCap,
  Layers,
  ListChecks,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { GRAMMAR_CHAPTERS } from '../../data/grammar';
import { PRACTICE_TOPICS } from '../../data/examBlueprint';
import type { GrammarExample, GrammarRuleItem, GrammarRuleTone, GrammarTable } from '../../data/types';
import { useStudy } from '../../context/StudyContext';
import { AudioButton } from '../common/AudioButton';
import { RichText } from '../common/RichText';
import { ParisBanner } from '../layout/ParisBanner';
import { findGrammarAnchorMeta } from '../../utils/grammarAnchor';

const TONE_STYLES: Record<
  GrammarRuleTone,
  { badge: string; border: string; formula: string; dot: string }
> = {
  core: {
    badge: 'bg-blue-50 text-[#1E40AF] border-blue-200',
    border: 'border-l-[#2563EB]',
    formula: 'bg-blue-50/70 text-[#1E3A8A] border-blue-200/80',
    dot: 'bg-[#2563EB]',
  },
  rule: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    border: 'border-l-indigo-500',
    formula: 'bg-indigo-50/70 text-indigo-800 border-indigo-200/80',
    dot: 'bg-indigo-500',
  },
  warning: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    border: 'border-l-amber-500',
    formula: 'bg-amber-50/80 text-amber-900 border-amber-200/80',
    dot: 'bg-amber-500',
  },
  exception: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    border: 'border-l-rose-500',
    formula: 'bg-rose-50/80 text-rose-800 border-rose-200/80',
    dot: 'bg-rose-500',
  },
};

interface RuleModuleBlockProps {
  moduleId: string;
  title: string;
  badge?: string;
  ruleItems: GrammarRuleItem[];
  tables?: GrammarTable[];
  examples: GrammarExample[];
  variant?: 'section' | 'extended';
  isExpanded: boolean;
  onToggleExpand: () => void;
  highlightedId: string | null;
  focusedAnchorId?: string | null;
  onReturnToPractice?: () => void;
  onJumpToItem: (itemId: string, parentModuleId: string) => void;
}

const RuleModuleBlock: React.FC<RuleModuleBlockProps> = ({
  moduleId,
  title,
  badge,
  ruleItems,
  tables,
  examples,
  variant = 'section',
  isExpanded,
  onToggleExpand,
  highlightedId,
  focusedAnchorId,
  onReturnToPractice,
  onJumpToItem,
}) => {
  const isExtended = variant === 'extended';
  const isModuleHighlighted = highlightedId === moduleId;

  return (
    <section
      id={moduleId}
      className={`scroll-mt-32 rounded-2xl border p-5 sm:p-6 space-y-5 transition-all duration-300 ${
        isExtended
          ? 'border-indigo-200 bg-gradient-to-br from-indigo-50/60 via-white to-blue-50/40'
          : 'border-[#E6EAF2] bg-white'
      } ${isModuleHighlighted ? 'ring-2 ring-blue-400 bg-blue-50/30 shadow-md' : ''}`}
    >
      {/* Module Header */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 pb-3 border-b ${
          isExtended ? 'border-indigo-100' : 'border-[#E6EAF2]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {isExtended ? (
            <Layers className="w-5 h-5 text-indigo-600 shrink-0" />
          ) : (
            <GraduationCap className="w-5 h-5 text-[#1E40AF] shrink-0" />
          )}
          <h3
            className={`text-base sm:text-lg font-bold ${
              isExtended ? 'text-indigo-900' : 'text-slate-900'
            }`}
          >
            {title}
          </h3>
          {badge && (
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E40AF] text-xs font-semibold">
              {badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleExpand}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
            isExpanded
              ? 'bg-slate-50 border-[#E6EAF2] text-slate-600 hover:bg-slate-100'
              : 'bg-blue-50 border-blue-200 text-[#1E40AF] hover:bg-blue-100/70'
          }`}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>收起详解</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>展开详解</span>
            </>
          )}
        </button>
      </div>

      {/* Part A: Summary First (ALWAYS visible) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 font-semibold tracking-wide ${
              isExtended ? 'text-indigo-700' : 'text-[#1E40AF]'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            <span>本节要点速记 · 点击定位详解</span>
          </span>
          <span className="text-slate-400">共 {ruleItems.length} 条</span>
        </div>

        <div
          className={`rounded-xl border divide-y overflow-hidden ${
            isExtended
              ? 'bg-white/90 border-indigo-100 divide-indigo-100/80'
              : 'bg-slate-50/90 border-[#E6EAF2] divide-[#E6EAF2]'
          }`}
        >
          {ruleItems.map((item) => {
            const tone = TONE_STYLES[item.tone ?? 'core'];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToItem(item.id, moduleId)}
                className="w-full text-left px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 hover:bg-blue-50/60 transition-colors cursor-pointer group"
              >
                <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
                  <span
                    className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold whitespace-nowrap ${tone.badge}`}
                  >
                    {item.tag}
                  </span>
                  <span className="text-sm font-medium text-slate-900 leading-snug">
                    <RichText text={item.summary} />
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0 pl-0 sm:pl-2 max-w-full">
                  {item.formula && (
                    <span
                      className={`font-french text-xs font-semibold px-2 py-0.5 rounded-md border sm:whitespace-nowrap max-w-full break-words ${tone.formula}`}
                    >
                      {item.formula}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-400 group-hover:text-[#1E40AF] transition-colors whitespace-nowrap">
                    <span>详解</span>
                    <ArrowDown className="w-3 h-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Part B: Detailed Explanations, Tables & Examples (collapsible) */}
      {isExpanded ? (
        <div className="space-y-4 pt-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              详细解析与用法说明
            </span>
            <div className="h-px flex-1 bg-[#E6EAF2]" />
          </div>

          <div className="space-y-3">
            {ruleItems.map((item) => {
              const tone = TONE_STYLES[item.tone ?? 'core'];
              const highlighted = highlightedId === item.id;
              const isFocusedAnchor = focusedAnchorId === item.id;
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className={`scroll-mt-36 rounded-xl border border-[#E6EAF2] border-l-4 ${tone.border} p-4 space-y-2 transition-all duration-300 ${
                    highlighted
                      ? 'ring-2 ring-blue-400 bg-blue-50/40 shadow-sm'
                      : isFocusedAnchor
                      ? 'ring-1 ring-blue-300 bg-blue-50/25'
                      : isExtended
                      ? 'bg-white'
                      : 'bg-slate-50/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${tone.badge}`}
                      >
                        {item.tag}
                      </span>
                      {isFocusedAnchor && (
                        <span className="px-2 py-0.5 rounded-full bg-[#1E40AF] text-white text-[10px] font-bold">
                          当前题目对应语法点
                        </span>
                      )}
                      <h4 className="text-sm font-bold text-slate-900">
                        <RichText text={item.summary} />
                      </h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {isFocusedAnchor && onReturnToPractice && (
                        <button
                          type="button"
                          onClick={onReturnToPractice}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E40AF] hover:underline cursor-pointer"
                        >
                          <ArrowLeft className="w-3 h-3" />
                          <span>返回练习</span>
                        </button>
                      )}
                      {item.formula && (
                        <span
                          className={`font-french text-xs font-semibold px-2 py-0.5 rounded-md border max-w-full break-words ${tone.formula}`}
                        >
                          {item.formula}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    <RichText text={item.detail} />
                  </p>

                  {item.quickExample && (
                    <div className="inline-flex items-start gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[#E6EAF2] text-xs text-slate-800">
                      <span className="font-sans font-semibold text-slate-500 shrink-0">例：</span>
                      <span className="font-french text-[13px] font-medium">{item.quickExample}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Tables */}
          {tables &&
            tables.map((tbl, tIdx) => (
              <div
                key={tIdx}
                className="rounded-xl border border-[#E6EAF2] overflow-hidden bg-white"
              >
                <div className="bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 border-b border-[#E6EAF2]">
                  {tbl.caption}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-[#E6EAF2]">
                        {tbl.headers.map((h, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-3.5 py-2.5 font-semibold text-slate-800 whitespace-nowrap"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAF2]">
                      {tbl.rows.map((row, rowIdx) => (
                        <tr key={rowIdx} className="hover:bg-blue-50/30">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 text-slate-700 leading-relaxed ${
                                cIdx === 0 ? 'font-semibold text-slate-900' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

          {/* Examples */}
          {examples.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                典型例句（点击可朗读）
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border ${
                      isExtended
                        ? 'bg-white border-indigo-100'
                        : 'bg-slate-50/90 border-[#E6EAF2]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="font-french text-base text-slate-900 font-medium">
                        {ex.fr}
                      </div>
                      <div className="text-xs text-slate-600">{ex.zh}</div>
                    </div>
                    <AudioButton text={ex.fr} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={onToggleExpand}
          className="w-full py-2.5 px-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-blue-50/60 hover:border-blue-300 text-xs text-slate-500 hover:text-[#1E40AF] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ChevronDown className="w-3.5 h-3.5" />
          <span>
            已收起详细解释{tables && tables.length > 0 ? '、对照表格' : ''}与例句 · 点击上方任意要点或此处展开查看
          </span>
        </button>
      )}
    </section>
  );
};

export const GrammarHubPage: React.FC = () => {
  const {
    state,
    selectedGrammarId,
    setSelectedGrammarId,
    selectedGrammarAnchorId,
    grammarFocusNonce,
    clearGrammarAnchor,
    toggleGrammarComplete,
    navigateToPractice,
    returnOrigin,
    returnToPracticeOrigin,
    clearReturnOrigin,
  } = useStudy();

  const current =
    GRAMMAR_CHAPTERS.find((c) => c.id === selectedGrammarId) ?? GRAMMAR_CHAPTERS[0];
  const isCompleted = state.completedGrammarIds.includes(current.id);
  const anchorMeta = selectedGrammarAnchorId
    ? findGrammarAnchorMeta(current.id, selectedGrammarAnchorId)
    : null;

  const [cramMode, setCramMode] = useState(false);
  const [detailOverrides, setDetailOverrides] = useState<Record<string, boolean>>(() => {
    if (selectedGrammarAnchorId) {
      const meta = findGrammarAnchorMeta(current.id, selectedGrammarAnchorId);
      if (meta?.parentModuleId) {
        return { [meta.parentModuleId]: true };
      }
    }
    return {};
  });
  const [highlightedId, setHighlightedId] = useState<string | null>(
    () => selectedGrammarAnchorId
  );
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedGrammarAnchorId) return;
    const meta = findGrammarAnchorMeta(current.id, selectedGrammarAnchorId);
    const timer = window.setTimeout(() => {
      if (meta?.parentModuleId) {
        setDetailOverrides((prev) =>
          prev[meta.parentModuleId!] ? prev : { ...prev, [meta.parentModuleId!]: true }
        );
      }
      window.setTimeout(() => {
        const el = document.getElementById(selectedGrammarAnchorId);
        if (el) {
          el.scrollIntoView({
            behavior: 'smooth',
            block: meta?.isRuleItem ? 'center' : 'start',
          });
          if (highlightTimerRef.current !== null) {
            window.clearTimeout(highlightTimerRef.current);
          }
          setHighlightedId(selectedGrammarAnchorId);
          highlightTimerRef.current = window.setTimeout(() => {
            setHighlightedId(null);
            highlightTimerRef.current = null;
          }, 3200);
        }
      }, 40);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [selectedGrammarAnchorId, grammarFocusNonce, current.id]);

  const isModuleExpanded = (moduleId: string) =>
    detailOverrides[moduleId] ?? !cramMode;

  const toggleModuleExpand = (moduleId: string) => {
    setDetailOverrides((prev) => ({
      ...prev,
      [moduleId]: !(prev[moduleId] ?? !cramMode),
    }));
  };

  const handleSetCramMode = (nextCram: boolean) => {
    setCramMode(nextCram);
    setDetailOverrides({});
  };

  const handleSelectChapter = (chapterId: string) => {
    setSelectedGrammarId(chapterId);
    clearGrammarAnchor();
    setDetailOverrides({});
    setHighlightedId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerHighlight = (targetId: string) => {
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    setHighlightedId(targetId);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedId(null);
      highlightTimerRef.current = null;
    }, 2200);
  };

  const scrollToAnchor = (targetId: string, parentModuleId?: string) => {
    const needsExpand = Boolean(parentModuleId && !isModuleExpanded(parentModuleId));
    if (parentModuleId && needsExpand) {
      setDetailOverrides((prev) => ({
        ...prev,
        [parentModuleId]: true,
      }));
    }

    const doScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: 'smooth',
          block: parentModuleId ? 'center' : 'start',
        });
        triggerHighlight(targetId);
      }
    };

    if (needsExpand) {
      window.setTimeout(doScroll, 60);
    } else {
      doScroll();
    }
  };

  return (
    <div className="space-y-6">
      <ParisBanner
        badge="系统语法精讲中心 · 先速记总览再看详解"
        title="系统吃透 8 大期末核心语法体系"
        subtitle="每讲与每小节均采用「高度总结速记 → 点击定位详细解析」结构，支持一键切换「纯速记模式」高效冲刺"
      />

      {returnOrigin && (
        <div className="lg:sticky lg:top-[68px] z-20 rounded-2xl bg-blue-50/95 backdrop-blur border border-blue-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#1E3A8A]">
            <span>
              <span className="font-medium text-blue-700/80">刚从练习跳转过来：</span>
              <strong className="font-bold">{returnOrigin.label}</strong>
            </span>
            {anchorMeta && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-blue-200 text-[11px] font-semibold text-[#1E40AF]">
                已定位至：【{anchorMeta.tag ?? '对应章节'}】
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {anchorMeta && selectedGrammarAnchorId && (
              <button
                type="button"
                onClick={() =>
                  scrollToAnchor(selectedGrammarAnchorId, anchorMeta.parentModuleId)
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-blue-200 text-[#1E40AF] text-xs font-semibold hover:bg-blue-100/60 transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>再次定位</span>
              </button>
            )}
            <button
              type="button"
              onClick={returnToPracticeOrigin}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回刚才的练习</span>
            </button>
            <button
              type="button"
              onClick={clearReturnOrigin}
              title="关闭返回提示"
              className="p-1.5 rounded-lg border border-blue-200 bg-white text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left TOC Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-[#E6EAF2] p-4 lg:sticky lg:top-20 space-y-2">
          <div className="px-2 pb-2 border-b border-[#E6EAF2] flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              语法章节目录 ({state.completedGrammarIds.length}/{GRAMMAR_CHAPTERS.length})
            </span>
          </div>
          <div className="space-y-1.5">
            {GRAMMAR_CHAPTERS.map((ch) => {
              const active = ch.id === current.id;
              const done = state.completedGrammarIds.includes(ch.id);
              return (
                <div key={ch.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(ch.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
                      active
                        ? 'bg-blue-50/90 border-blue-200 text-[#1E40AF]'
                        : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold opacity-75">{ch.number}</div>
                      <div className="text-xs font-bold leading-snug line-clamp-2">
                        {ch.title}
                      </div>
                    </div>
                  </button>

                  {/* Sub-nav quick jump for active chapter */}
                  {active && (
                    <div className="ml-5 pl-3 border-l-2 border-blue-100 space-y-0.5 py-1">
                      <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2 pb-0.5">
                        章内快速定位
                      </div>
                      <button
                        type="button"
                        onClick={() => scrollToAnchor(`${ch.id}-quick`)}
                        className="w-full text-left px-2 py-1 rounded-lg text-[11px] font-medium text-slate-600 hover:text-[#1E40AF] hover:bg-blue-50/70 transition-colors cursor-pointer truncate"
                      >
                        本讲速记总览
                      </button>
                      {ch.sections.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => scrollToAnchor(sec.id)}
                          className="w-full text-left px-2 py-1 rounded-lg text-[11px] font-medium text-slate-600 hover:text-[#1E40AF] hover:bg-blue-50/70 transition-colors cursor-pointer truncate"
                          title={sec.title}
                        >
                          {sec.title}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => scrollToAnchor(ch.extendedFoundations.id)}
                        className="w-full text-left px-2 py-1 rounded-lg text-[11px] font-medium text-indigo-600 hover:bg-indigo-50/70 transition-colors cursor-pointer truncate"
                      >
                        基础必补
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToAnchor(`${ch.id}-pitfalls`)}
                        className="w-full text-left px-2 py-1 rounded-lg text-[11px] font-medium text-rose-600 hover:bg-rose-50/70 transition-colors cursor-pointer truncate"
                      >
                        高频失分避坑
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Detailed Lecture Content */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-5 min-w-0">
          {/* Chapter Header Card */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E40AF] text-xs font-semibold">
                    {current.number}
                  </span>
                  <span className="text-xs text-slate-500">{current.lessons}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {current.title}
                </h2>
                <p className="text-sm text-slate-500">{current.subtitle}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {current.examTypes.map((et) => (
                    <span
                      key={et}
                      className="px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium"
                    >
                      对应题型：{et}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleGrammarComplete(current.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-slate-50 border-[#E6EAF2] text-slate-600 hover:bg-slate-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompleted ? '已掌握本讲' : '标记为已掌握'}</span>
              </button>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-[#E6EAF2] text-sm text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">考纲定位：</span>
              {current.overview}
            </div>
          </div>

          {/* Chapter Top Quick Summary Card */}
          <section
            id={`${current.id}-quick`}
            className={`scroll-mt-24 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/40 p-5 sm:p-6 space-y-4 transition-all duration-300 ${
              highlightedId === `${current.id}-quick` ? 'ring-2 ring-blue-400 shadow-md' : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#1E40AF] text-white flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    本讲高度总结 · 核心记忆口诀
                  </h3>
                  <p className="text-xs text-slate-500">
                    先抓主干速记，点击任意卡片直接定位对应详解模块
                  </p>
                </div>
              </div>

              {/* Segmented View Mode Toggle */}
              <div className="inline-flex flex-wrap rounded-xl bg-white border border-[#E6EAF2] p-1 gap-1 max-w-full">
                <button
                  type="button"
                  onClick={() => handleSetCramMode(false)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    !cramMode
                      ? 'bg-[#1E40AF] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>完整学习（速记+详解）</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSetCramMode(true)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    cramMode
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>纯速记模式（收起详解）</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {current.quickTakeaways.map((tk) => (
                <button
                  key={tk.id}
                  type="button"
                  onClick={() => scrollToAnchor(tk.targetId)}
                  className="text-left p-3.5 rounded-xl bg-white border border-blue-100 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between gap-2 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1E40AF] text-[11px] font-bold">
                        {tk.tag}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-400 group-hover:text-[#1E40AF] transition-colors">
                        <span>定位</span>
                        <ArrowDown className="w-3 h-3" />
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                      {tk.memoryLine}
                    </p>
                  </div>
                  {tk.formula && (
                    <div className="pt-0.5">
                      <span className="inline-block font-french text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-50 border border-[#E6EAF2] text-[#1E3A8A]">
                        {tk.formula}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* Core Sections */}
          {current.sections.map((sec) => (
            <RuleModuleBlock
              key={sec.id}
              moduleId={sec.id}
              title={sec.title}
              badge={sec.badge}
              ruleItems={sec.ruleItems}
              tables={sec.tables}
              examples={sec.examples}
              variant="section"
              isExpanded={isModuleExpanded(sec.id)}
              onToggleExpand={() => toggleModuleExpand(sec.id)}
              highlightedId={highlightedId}
              focusedAnchorId={selectedGrammarAnchorId}
              onReturnToPractice={returnOrigin ? returnToPracticeOrigin : undefined}
              onJumpToItem={scrollToAnchor}
            />
          ))}

          {/* Extended Foundations (基础必补) */}
          <RuleModuleBlock
            moduleId={current.extendedFoundations.id}
            title={current.extendedFoundations.title}
            ruleItems={current.extendedFoundations.ruleItems}
            examples={current.extendedFoundations.examples}
            variant="extended"
            isExpanded={isModuleExpanded(current.extendedFoundations.id)}
            onToggleExpand={() => toggleModuleExpand(current.extendedFoundations.id)}
            highlightedId={highlightedId}
            focusedAnchorId={selectedGrammarAnchorId}
            onReturnToPractice={returnOrigin ? returnToPracticeOrigin : undefined}
            onJumpToItem={scrollToAnchor}
          />

          {/* Pitfalls */}
          <section
            id={`${current.id}-pitfalls`}
            className={`scroll-mt-24 bg-white rounded-2xl border border-[#E6EAF2] p-5 sm:p-6 space-y-4 transition-all duration-300 ${
              highlightedId === `${current.id}-pitfalls`
                ? 'ring-2 ring-rose-300 bg-rose-50/20 shadow-md'
                : ''
            }`}
          >
            <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-500" />
              <span>高频失分避坑对比（正误对照）</span>
            </h3>
            <div className="space-y-3">
              {current.pitfalls.map((p, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-rose-100 bg-rose-50/30 space-y-2"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200">
                      <span className="text-[11px] font-semibold text-rose-700 block mb-0.5">
                        常见误写 ×
                      </span>
                      <span className="font-french text-sm text-rose-900 line-through">
                        {p.wrong}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                      <span className="text-[11px] font-semibold text-emerald-700 block mb-0.5">
                        规范写法 ✓
                      </span>
                      <span className="font-french text-sm text-emerald-900 font-semibold">
                        {p.right}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">错因剖析：</strong>
                    {p.reason}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Linked Practice CTA */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1E40AF] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  学完本讲语法，立刻通过专题练习检验掌握度
                </div>
                <div className="text-xs text-slate-500">
                  支持「辅助选词」与「手写拼写」双模式切换，即时标错因
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {current.linkedTopicIds.map((tid) => {
                const topic = PRACTICE_TOPICS.find((t) => t.id === tid);
                if (!topic) return null;
                return (
                  <button
                    key={tid}
                    type="button"
                    onClick={() => navigateToPractice(tid)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {topic.number} · {topic.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
