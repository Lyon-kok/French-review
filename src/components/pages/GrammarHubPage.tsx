import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { GRAMMAR_CHAPTERS } from '../../data/grammar';
import { PRACTICE_TOPICS } from '../../data/examBlueprint';
import { useStudy } from '../../context/StudyContext';
import { AudioButton } from '../common/AudioButton';
import { RichText } from '../common/RichText';
import { ParisBanner } from '../layout/ParisBanner';

export const GrammarHubPage: React.FC = () => {
  const {
    state,
    selectedGrammarId,
    setSelectedGrammarId,
    toggleGrammarComplete,
    navigateToPractice,
  } = useStudy();

  const current =
    GRAMMAR_CHAPTERS.find((c) => c.id === selectedGrammarId) ?? GRAMMAR_CHAPTERS[0];
  const isCompleted = state.completedGrammarIds.includes(current.id);

  return (
    <div className="space-y-6">
      <ParisBanner
        badge="系统语法精讲中心 · 课本核心 + 同语法点必备基础拓展"
        title="系统吃透 8 大期末核心语法体系"
        subtitle="不仅整理《走遍法国 1 下》13–16 课原书语法，还补全每项语法下考试必考的基础前序知识与高危对比避坑"
      />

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
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedGrammarId(ch.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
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
              );
            })}
          </div>
        </aside>

        {/* Right Detailed Lecture Content */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* Chapter Header Card */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-6">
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

          {/* Core Sections */}
          {current.sections.map((sec, idx) => (
            <section
              key={idx}
              className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6EAF2]">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#1E40AF]" />
                  <span>{sec.title}</span>
                </h3>
                {sec.badge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1E40AF] text-xs font-semibold">
                    {sec.badge}
                  </span>
                )}
              </div>

              {/* Rules */}
              <div className="space-y-2.5">
                {sec.rules.map((rule, rIdx) => (
                  <div
                    key={rIdx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                    <p><RichText text={rule} /></p>
                  </div>
                ))}
              </div>

              {/* Tables */}
              {sec.tables &&
                sec.tables.map((tbl, tIdx) => (
                  <div
                    key={tIdx}
                    className="rounded-xl border border-[#E6EAF2] overflow-hidden"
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
              {sec.examples.length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    典型例句（点击可朗读）
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {sec.examples.map((ex, eIdx) => (
                      <div
                        key={eIdx}
                        className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-slate-50/90 border border-[#E6EAF2]"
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
            </section>
          ))}

          {/* Extended Foundations (基础必补) */}
          <section className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50/60 via-white to-blue-50/40 p-6 space-y-4">
            <div className="flex items-center gap-2 text-indigo-900">
              <Layers className="w-5 h-5 text-indigo-600" />
              <h3 className="text-base sm:text-lg font-bold">
                {current.extendedFoundations.title}
              </h3>
            </div>
            <div className="space-y-2.5">
              {current.extendedFoundations.points.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <p><RichText text={pt} /></p>
                </div>
              ))}
            </div>
            {current.extendedFoundations.examples.length > 0 && (
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {current.extendedFoundations.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-white border border-indigo-100"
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
            )}
          </section>

          {/* Pitfalls */}
          <section className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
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
