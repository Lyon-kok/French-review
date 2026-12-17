import React from 'react';
import {
  BookOpen,
  ClipboardCheck,
  AlertCircle,
  BookMarked,
  LayoutDashboard,
  Sparkles,
  GraduationCap,
  Calendar,
  Cloud,
  RefreshCw,
} from 'lucide-react';
import type { NavTab } from '../../data/types';
import { EXAM_DATE_ISO } from '../../data/examBlueprint';
import { useStudy } from '../../context/StudyContext';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: '备考总览', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'grammar', label: '语法精讲', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'practice', label: '专题练习', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'exam', label: '模拟考试', icon: <ClipboardCheck className="w-4 h-4" /> },
  { id: 'texts', label: '双语课文', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'vocabulary', label: '词汇词性', icon: <BookMarked className="w-4 h-4" /> },
  { id: 'wrongbook', label: '错题本', icon: <AlertCircle className="w-4 h-4" /> },
];

function getDaysRemaining(): number {
  const now = new Date();
  const exam = new Date(EXAM_DATE_ISO);
  const diff = exam.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    state,
    syncStatus,
    syncConfig,
    setSyncModalOpen,
  } = useStudy();
  const daysLeft = getDaysRemaining();

  const wrongCount = Object.values(state.attempts).filter((a) => !a.isCorrect).length;

  const syncPillClass =
    syncStatus === 'synced'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100/70'
      : syncStatus === 'syncing'
      ? 'bg-blue-50 border-blue-200 text-[#1E40AF]'
      : syncStatus === 'error'
      ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100/70'
      : 'bg-slate-50 border-[#E6EAF2] text-slate-600 hover:bg-slate-100';

  const syncPillLabel = !syncConfig
    ? '云同步'
    : syncStatus === 'syncing'
    ? '同步中'
    : syncStatus === 'error'
    ? '同步异常'
    : '已同步';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E6EAF2] no-print">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-16 py-2 lg:py-0 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 sm:gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-2.5 text-left shrink-0 group cursor-pointer"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#3B82F6] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <span className="font-french font-bold text-sm sm:text-base tracking-tight">Fr</span>
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm sm:text-base leading-tight">
              法语精研室
            </div>
            <div className="text-[11px] text-slate-500 leading-tight hidden sm:block">
              走遍法国 1 下 · 13–16 课
            </div>
          </div>
        </button>

        {/* Center Nav */}
        <nav className="flex flex-wrap items-center gap-1 py-0.5">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-1.5 px-2.5 py-1.5 lg:px-3 lg:py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1E40AF] bg-blue-50/90'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.id === 'wrongbook' && wrongCount > 0 && (
                  <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-rose-100 text-rose-700">
                    {wrongCount}
                  </span>
                )}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#2563EB] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Cloud Sync + Exam Countdown */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSyncModalOpen(true)}
            title="Windows ↔ Mac 全自动 GitHub Gist 云同步"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${syncPillClass}`}
          >
            {syncStatus === 'syncing' ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Cloud className="w-3.5 h-3.5" />
            )}
            <span>{syncPillLabel}</span>
          </button>

          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-[#E6EAF2] text-xs text-slate-600 shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#1E40AF]" />
            <span>12月28日</span>
            <span className="text-slate-300">|</span>
            <span>
              距考试 <strong className="text-[#1E40AF] text-sm">{daysLeft}</strong> 天
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
