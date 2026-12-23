import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  Highlighter,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import { LESSONS } from '../../data/lessons';
import type { GrammarHighlightCategory, SentenceHighlight } from '../../data/types';
import { useStudy } from '../../context/StudyContext';
import { AudioButton } from '../common/AudioButton';
import { ParisBanner } from '../layout/ParisBanner';
import { resolveGrammarAnchor } from '../../utils/grammarAnchor';

const HIGHLIGHT_META: Record<
  GrammarHighlightCategory,
  { label: string; badgeClass: string; inlineClass: string }
> = {
  article: {
    label: '冠词/量词',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    inlineClass: 'bg-blue-100/80 text-blue-900 border-b-2 border-blue-500',
  },
  pronoun: {
    label: '代词 (en/y/lui)',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    inlineClass: 'bg-emerald-100/80 text-emerald-900 border-b-2 border-emerald-500',
  },
  preposition: {
    label: '介词/时间词',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    inlineClass: 'bg-amber-100/80 text-amber-900 border-b-2 border-amber-500',
  },
  negation: {
    label: '否定/命令/ne..que',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    inlineClass: 'bg-rose-100/80 text-rose-900 border-b-2 border-rose-500',
  },
  inversion: {
    label: '疑问倒装',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
    inlineClass: 'bg-purple-100/80 text-purple-900 border-b-2 border-purple-500',
  },
};

export const TextsPage: React.FC = () => {
  const {
    selectedLessonNum,
    setSelectedLessonNum,
    navigateToGrammar,
    returnOrigin,
    returnToPracticeOrigin,
    clearReturnOrigin,
  } = useStudy();

  const [displayMode, setDisplayMode] = useState<'bilingual' | 'french' | 'mask'>(
    'bilingual'
  );
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [activeCategories, setActiveCategories] = useState<
    Record<GrammarHighlightCategory, boolean>
  >({
    article: true,
    pronoun: true,
    preposition: true,
    negation: true,
    inversion: true,
  });
  const [selectedNote, setSelectedNote] = useState<SentenceHighlight | null>(null);

  const lesson =
    LESSONS.find((l) => l.lessonNum === selectedLessonNum) ?? LESSONS[0];

  const toggleCategory = (cat: GrammarHighlightCategory) => {
    setActiveCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const renderHighlightedText = (
    text: string,
    highlights?: SentenceHighlight[]
  ) => {
    if (!highlights || highlights.length === 0) return <span>{text}</span>;

    const active = highlights.filter((h) => activeCategories[h.category]);
    if (active.length === 0) return <span>{text}</span>;

    // Split sequentially on first occurrence of each highlight phrase
    type Piece = { text: string; hl?: SentenceHighlight };
    let pieces: Piece[] = [{ text }];

    for (const hl of active) {
      const nextPieces: Piece[] = [];
      let matched = false;
      for (const piece of pieces) {
        if (piece.hl || matched) {
          nextPieces.push(piece);
          continue;
        }
        const idx = piece.text.indexOf(hl.phrase);
        if (idx === -1) {
          nextPieces.push(piece);
        } else {
          matched = true;
          if (idx > 0) nextPieces.push({ text: piece.text.slice(0, idx) });
          nextPieces.push({ text: hl.phrase, hl });
          if (idx + hl.phrase.length < piece.text.length) {
            nextPieces.push({ text: piece.text.slice(idx + hl.phrase.length) });
          }
        }
      }
      pieces = nextPieces;
    }

    return (
      <>
        {pieces.map((p, idx) =>
          p.hl ? (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedNote(p.hl!)}
              title="点击查看语法解析"
              className={`px-1 rounded cursor-pointer transition-opacity hover:opacity-85 ${
                HIGHLIGHT_META[p.hl.category].inlineClass
              }`}
            >
              {p.text}
            </button>
          ) : (
            <span key={idx}>{p.text}</span>
          )
        )}
      </>
    );
  };

  return (
    <div className="space-y-6">
      <ParisBanner
        badge="双语课文精读与语法高亮 · 第 13–16 课对话 + 阅读拓展"
        title={`第 ${lesson.lessonNum} 课 · ${lesson.titleFr}`}
        subtitle={`${lesson.titleZh} ｜ ${lesson.pageRef}`}
        action={
          <div className="flex flex-wrap gap-2">
            {LESSONS.map((l) => (
              <button
                key={l.lessonNum}
                type="button"
                onClick={() => {
                  setSelectedLessonNum(l.lessonNum);
                  setSelectedNote(null);
                  setRevealedIds({});
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  l.lessonNum === lesson.lessonNum
                    ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                    : 'bg-white text-slate-700 border-[#DCE5F7] hover:bg-blue-50'
                }`}
              >
                第 {l.lessonNum} 课 · {l.titleZh}
              </button>
            ))}
          </div>
        }
      />

      {returnOrigin && (
        <div className="rounded-2xl bg-blue-50/90 border border-blue-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-[#1E3A8A]">
            <span className="font-medium text-blue-700/80">刚从练习跳转过来：</span>
            <strong className="font-bold">{returnOrigin.label}</strong>
          </div>
          <div className="flex items-center gap-2">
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

      {/* Reading Controls Bar */}
      <div className="bg-white rounded-2xl border border-[#E6EAF2] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1">显示模式：</span>
          {[
            { id: 'bilingual' as const, label: '中法对照', icon: <BookOpen className="w-3.5 h-3.5" /> },
            { id: 'mask' as const, label: '遮盖译文自测', icon: <EyeOff className="w-3.5 h-3.5" /> },
            { id: 'french' as const, label: '纯法语沉浸', icon: <Eye className="w-3.5 h-3.5" /> },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setDisplayMode(m.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                displayMode === m.id
                  ? 'bg-blue-50 border-blue-300 text-[#1E40AF]'
                  : 'bg-white border-[#E6EAF2] text-slate-600 hover:bg-slate-50'
              }`}
            >
              {m.icon}
              <span>{m.label}</span>
            </button>
          ))}

          <span className="text-slate-200 mx-1 hidden sm:inline">|</span>
          <span className="text-xs font-semibold text-slate-500">语速：</span>
          {[
            { rate: 0.75, label: '0.75x 慢速' },
            { rate: 0.95, label: '1.0x 常速' },
          ].map((r) => (
            <button
              key={r.rate}
              type="button"
              onClick={() => setSpeechRate(r.rate)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer ${
                speechRate === r.rate
                  ? 'bg-slate-800 text-white border-slate-800'
                  : 'bg-white text-slate-600 border-[#E6EAF2]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Grammar highlight filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
            <Highlighter className="w-3.5 h-3.5 text-[#1E40AF]" />
            考点高亮：
          </span>
          {(Object.keys(HIGHLIGHT_META) as GrammarHighlightCategory[]).map((cat) => {
            const on = activeCategories[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-opacity cursor-pointer ${
                  on
                    ? HIGHLIGHT_META[cat].badgeClass
                    : 'bg-slate-50 text-slate-400 border-slate-200 opacity-60'
                }`}
              >
                {HIGHLIGHT_META[cat].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Highlight Popover Card */}
      {selectedNote && (
        <div className="rounded-2xl bg-blue-50/90 border border-blue-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                  HIGHLIGHT_META[selectedNote.category].badgeClass
                }`}
              >
                {HIGHLIGHT_META[selectedNote.category].label}
              </span>
              <span className="font-french font-bold text-slate-900">
                « {selectedNote.phrase} »
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700">{selectedNote.note}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                navigateToGrammar(
                  selectedNote.grammarChapterId,
                  undefined,
                  resolveGrammarAnchor(
                    selectedNote.grammarChapterId,
                    `${selectedNote.phrase} ${selectedNote.note}`
                  )
                )
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold hover:bg-[#1E3A8A] cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>跳转完整语法讲义</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedNote(null)}
              className="px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:bg-white cursor-pointer"
            >
              关闭
            </button>
          </div>
        </div>
      )}

      {/* Lesson Summary & Scenes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-2">
            <div className="text-xs font-semibold text-[#1E40AF]">{lesson.dossier}</div>
            <p className="text-sm text-slate-700 leading-relaxed">{lesson.summary}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {lesson.grammarFocus.map((f) => (
                <span
                  key={f}
                  className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          {lesson.scenes.map((scene, sIdx) => (
            <div
              key={sIdx}
              className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4"
            >
              <h2 className="text-base font-bold text-slate-900 border-b border-[#E6EAF2] pb-3">
                {scene.sceneTitle}
              </h2>

              <div className="space-y-4">
                {scene.lines.map((line) => {
                  const revealed = revealedIds[line.id];
                  return (
                    <div
                      key={line.id}
                      className="p-4 rounded-xl bg-slate-50/70 border border-[#E6EAF2] space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 flex-1">
                          {line.speaker && (
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#1E40AF]">
                                {line.speaker}
                              </span>
                              {line.stageDirection && (
                                <span className="text-[11px] text-slate-400 italic">
                                  ({line.stageDirection})
                                </span>
                              )}
                            </div>
                          )}
                          <div className="font-french text-base sm:text-lg text-slate-900 leading-relaxed">
                            {renderHighlightedText(line.fr, line.highlights)}
                          </div>
                        </div>
                        <AudioButton text={line.fr} rate={speechRate} />
                      </div>

                      {displayMode === 'bilingual' && (
                        <div className="text-xs sm:text-sm text-slate-600 pt-1 border-t border-slate-200/70">
                          {line.zh}
                        </div>
                      )}

                      {displayMode === 'mask' && (
                        <div className="pt-1 border-t border-slate-200/70">
                          {revealed ? (
                            <div className="text-xs sm:text-sm text-slate-600">
                              {line.zh}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedIds((prev) => ({
                                  ...prev,
                                  [line.id]: true,
                                }))
                              }
                              className="text-xs font-medium text-[#1E40AF] hover:underline cursor-pointer"
                            >
                              点击显示中文释义
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Reading Extension Article */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-6 space-y-4">
            <div className="border-b border-[#E6EAF2] pb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>阅读拓展精读（助力期末 28 分阅读理解）</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 font-french mt-0.5">
                  {lesson.readingArticle.title}
                </h2>
                <p className="text-xs text-slate-500">{lesson.readingArticle.subtitle}</p>
              </div>
            </div>

            <div className="space-y-4">
              {lesson.readingArticle.paragraphs.map((p) => {
                const revealed = revealedIds[p.id];
                return (
                  <div key={p.id} className="p-4 rounded-xl bg-slate-50/70 border border-[#E6EAF2] space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-french text-base text-slate-900 leading-relaxed flex-1">
                        {renderHighlightedText(p.fr, p.highlights)}
                      </p>
                      <AudioButton text={p.fr} rate={speechRate} />
                    </div>
                    {displayMode === 'bilingual' && (
                      <p className="text-xs sm:text-sm text-slate-600 pt-1 border-t border-slate-200/70">
                        {p.zh}
                      </p>
                    )}
                    {displayMode === 'mask' && (
                      <div className="pt-1 border-t border-slate-200/70">
                        {revealed ? (
                          <p className="text-xs sm:text-sm text-slate-600">{p.zh}</p>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedIds((prev) => ({ ...prev, [p.id]: true }))
                            }
                            className="text-xs font-medium text-[#1E40AF] hover:underline cursor-pointer"
                          >
                            点击显示段落译文
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Notes Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Info className="w-4 h-4 text-[#1E40AF]" />
              <span>课本文化与交际注释</span>
            </h3>
            <div className="space-y-3">
              {lesson.notes.map((n) => (
                <div
                  key={n.num}
                  className="p-3.5 rounded-xl bg-slate-50 border border-[#E6EAF2] space-y-1"
                >
                  <div className="text-xs font-bold text-[#1E40AF]">
                    Note {n.num} · {n.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
