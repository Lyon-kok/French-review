import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Download,
  GraduationCap,
  RotateCcw,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react';
import {
  EXAM_BLUEPRINT,
  EXAM_DATE_ISO,
  EXAM_DISPLAY_TIME,
  EXAM_GRADE_SPLIT,
  PRACTICE_TOPICS,
} from '../../data/examBlueprint';
import { GRAMMAR_CHAPTERS } from '../../data/grammar';
import { ALL_QUESTIONS } from '../../data';
import { VOCABULARY } from '../../data/vocabulary';
import { useStudy } from '../../context/StudyContext';
import { ParisBanner } from '../layout/ParisBanner';
import { ProgressRing } from '../common/ProgressRing';

export const DashboardPage: React.FC = () => {
  const {
    state,
    setActiveTab,
    navigateToGrammar,
    navigateToPractice,
    exportBackupJson,
    importBackupJson,
    resetAllProgress,
    syncConfig,
    syncStatus,
    setSyncModalOpen,
  } = useStudy();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);

  const now = new Date();
  const examDate = new Date(EXAM_DATE_ISO);
  const daysLeft = Math.max(
    0,
    Math.ceil((examDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  );

  const totalQuestions = ALL_QUESTIONS.length;
  const attempts = Object.values(state.attempts);
  const answeredCount = attempts.length;
  const correctCount = attempts.filter((a) => a.isCorrect).length;
  const wrongCount = answeredCount - correctCount;
  const overallProgress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  const grammarDone = state.completedGrammarIds.length;
  const latestExam = state.examHistory[0];

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `french-review-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage('已导出学习进度与错题本备份文件。');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importBackupJson(String(reader.result ?? ''));
      setBackupMessage(res.message);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <ParisBanner
        badge={`二外法语期末备考中枢 · ${EXAM_DISPLAY_TIME}`}
        title="Atelier Français · 法语期末精研室"
        subtitle={`覆盖《走遍法国 1 下》第 13–16 课核心语法与往期基础必补内容 · ${EXAM_GRADE_SPLIT}`}
        action={
          <>
            <button
              type="button"
              onClick={() => navigateToGrammar('grammar-01')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E40AF] text-white text-sm font-semibold hover:bg-[#1E3A8A] transition-colors shadow-xs cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              <span>系统学语法（8讲）</span>
            </button>
            <button
              type="button"
              onClick={() => navigateToPractice('topic-01')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#1E40AF] border border-blue-200 text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>第13课冠词专项（10分）</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('exam')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-700 border border-[#E6EAF2] text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 text-emerald-600" />
              <span>100分全真模考</span>
            </button>
          </>
        }
      />

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#1E40AF]" />
              距离期末考试
            </div>
            <div className="mt-1.5 text-3xl font-bold text-slate-900">
              {daysLeft} <span className="text-sm font-medium text-slate-500">天</span>
            </div>
            <div className="mt-1 text-xs text-slate-500">{EXAM_DISPLAY_TIME}</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1E40AF] flex items-center justify-center font-french font-bold text-lg">
            28
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500">专题题库进度</div>
            <div className="mt-1.5 text-2xl font-bold text-slate-900">
              {answeredCount} <span className="text-sm font-normal text-slate-400">/ {totalQuestions} 题</span>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              正确 <span className="text-emerald-600 font-semibold">{correctCount}</span> · 错题{' '}
              <span className="text-rose-600 font-semibold">{wrongCount}</span>
            </div>
          </div>
          <ProgressRing percent={overallProgress} size={74} strokeWidth={7} label="刷题" />
        </div>

        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500">语法与词汇掌握</div>
            <div className="mt-1.5 text-2xl font-bold text-slate-900">
              {grammarDone} <span className="text-sm font-normal text-slate-400">/ {GRAMMAR_CHAPTERS.length} 讲</span>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              已掌握词汇 {state.vocab.masteredIds.length} / {VOCABULARY.length} 词
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E6EAF2] p-5 flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-slate-500">全真模拟战绩</div>
            <div className="mt-1.5 text-2xl font-bold text-slate-900">
              {latestExam ? `${latestExam.totalScore}` : '—'}{' '}
              <span className="text-sm font-normal text-slate-400">/ 100 分</span>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {latestExam
                ? `最近：${latestExam.examId === 'examA' ? '模拟卷 A' : '模拟卷 B'}`
                : '尚未完成整卷模拟'}
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Exam Blueprint Breakdown + Study Strategy */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: 8 Exam Sections */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E6EAF2] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#1E40AF]" />
                <span>期末试卷 8 大题型分值与提分诊断</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                卷面满分 100 分，点击任意题型可直接进入对应专题训练或语法精讲
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#1E40AF] text-xs font-semibold">
              总分校验：100 分
            </span>
          </div>

          <div className="space-y-3">
            {EXAM_BLUEPRINT.map((sec) => {
              const relatedQuestions = ALL_QUESTIONS.filter(
                (q) => q.examSection === sec.sectionNumber
              );
              const done = relatedQuestions.filter((q) => state.attempts[q.id]).length;
              const ok = relatedQuestions.filter((q) => state.attempts[q.id]?.isCorrect).length;
              const pct =
                relatedQuestions.length > 0 ? Math.round((ok / relatedQuestions.length) * 100) : 0;

              return (
                <div
                  key={sec.sectionNumber}
                  className="p-4 rounded-xl border border-[#E6EAF2] hover:border-blue-200 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 flex-1 min-w-[220px]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">
                          {sec.title}
                        </span>
                        <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-blue-50 text-[#1E40AF]">
                          {sec.questionCount}×{sec.pointsPerQuestion} = {sec.totalPoints} 分
                        </span>
                        <span className="text-xs text-slate-500">{sec.focusLessons}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {sec.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => navigateToGrammar(sec.linkedGrammarIds[0])}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                      >
                        看讲义
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToPractice(sec.recommendedTopicIds[0])}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                      >
                        <span>去刷题</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Mastery bar */}
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-slate-500 shrink-0">
                      已练 {done}/{relatedQuestions.length} · 正确率 {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right col: Study Roadmap + Topic Quick Jump + Data Backup */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">
              考前四步高效复习路线
            </h2>
            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100">
                <div className="font-semibold text-[#1E40AF] flex items-center gap-1.5">
                  <span>Step 1 · 语法系统扫盲</span>
                </div>
                <p className="mt-1 leading-relaxed">
                  先通读「语法精讲」8大模块，重点攻克“五大冠词降级 vs 三大不变”、“en/y/lui/leur 指人指物界限”及“命令/倒装细则”。
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-[#E6EAF2]">
                <div className="font-semibold text-slate-900">
                  Step 2 · 词性闪电 + 专题双模式
                </div>
                <p className="mt-1 leading-relaxed">
                  在「词汇词性」刷完名词阴阳性（保住第4大题10分），再到「专题练习」先用辅助选词、后切手写拼写重音过关。
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-[#E6EAF2]">
                <div className="font-semibold text-slate-900">
                  Step 3 · 课文高亮精读（保28分阅读）
                </div>
                <p className="mt-1 leading-relaxed">
                  打开「双语课文」开启考点高亮开关，熟读4课对话与4篇文化读写短文。
                </p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <div className="font-semibold text-emerald-800">
                  Step 4 · 120分钟全真限时模考
                </div>
                <p className="mt-1 leading-relaxed">
                  依次完成模拟卷 A、B，交卷后针对得分薄弱大题，利用「错题本」复盘5类错因。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-6">
            <h2 className="text-base font-bold text-slate-900 mb-3">
              快速直达 10 大专题
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {PRACTICE_TOPICS.map((topic) => {
                const qs = ALL_QUESTIONS.filter((q) => q.topicId === topic.id);
                const ok = qs.filter((q) => state.attempts[q.id]?.isCorrect).length;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => navigateToPractice(topic.id)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl border border-[#E6EAF2] hover:border-blue-300 hover:bg-blue-50/40 text-left transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-semibold text-slate-800 truncate">
                        {topic.number} · {topic.title}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {topic.lessonLabel} · {topic.examSectionLabel}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#1E40AF] shrink-0">
                      {ok}/{qs.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Windows ↔ Mac Cloud Auto Sync Card */}
          <div className="bg-white rounded-2xl border border-[#DCE5F7] p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Cloud className="w-4 h-4 text-[#1E40AF]" />
                <span>Windows ↔ Mac 自动云同步</span>
              </h2>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                  !syncConfig
                    ? 'bg-slate-100 text-slate-600'
                    : syncStatus === 'error'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {!syncConfig ? '未开启' : syncStatus === 'error' ? '异常' : '已开启'}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {syncConfig
                ? `已绑定 GitHub 账号 ${syncConfig.githubUser ?? ''} 的私密 Gist。切回页面或做题后自动双向合并保存，另一台电脑凭配对码即可直接互通。`
                : '无需购买服务器：绑定一次自己的 GitHub Secret Gist 后，Windows 与 Mac 打开即自动同步刷题记录、错题本与模考成绩。'}
            </p>
            <button
              type="button"
              onClick={() => setSyncModalOpen(true)}
              className="w-full py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#1E40AF] text-xs font-semibold transition-colors cursor-pointer"
            >
              {syncConfig ? '管理云同步 / 获取 Mac 配对码' : '立即开启全自动云同步'}
            </button>
          </div>

          {/* LocalStorage Backup */}
          <div className="bg-white rounded-2xl border border-[#E6EAF2] p-6">
            <h2 className="text-base font-bold text-slate-900 mb-1.5">
              学习进度本地备份与恢复
            </h2>
            <p className="text-xs text-slate-500 mb-3">
              所有做题进度、错题与收藏默认自动保存在当前浏览器；你也可以随时导出 JSON 备份文件。
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>导出备份</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>导入恢复</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('确定清空全部做题记录、错题本与模拟考历史吗？此操作不可撤销。')) {
                    resetAllProgress();
                    setBackupMessage('已清空全部学习记录。');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-medium text-rose-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重置记录</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportFile}
              />
            </div>
            {backupMessage && (
              <div className="mt-2.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{backupMessage}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
