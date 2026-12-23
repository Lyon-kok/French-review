import React from 'react';
import { StudyProvider, useStudy } from './context/StudyContext';
import { Navbar } from './components/layout/Navbar';
import { CloudSyncModal } from './components/common/CloudSyncModal';
import { DashboardPage } from './components/pages/DashboardPage';
import { GrammarHubPage } from './components/pages/GrammarHubPage';
import { PracticePage } from './components/pages/PracticePage';
import { MockExamPage } from './components/pages/MockExamPage';
import { TextsPage } from './components/pages/TextsPage';
import { VocabularyPage } from './components/pages/VocabularyPage';
import { WrongBookPage } from './components/pages/WrongBookPage';

const AppContent: React.FC = () => {
  const { activeTab, uiResetNonce } = useStudy();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FC] text-slate-800">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'dashboard' && <DashboardPage />}
        {activeTab === 'grammar' && <GrammarHubPage />}
        {activeTab === 'texts' && <TextsPage />}

        {/* Keep practice modules mounted so question indices, drafts, filters, and exam answers survive tab jumps */}
        <div
          key={`practice-${uiResetNonce}`}
          className={activeTab === 'practice' ? '' : 'hidden'}
        >
          <PracticePage />
        </div>
        <div
          key={`wrongbook-${uiResetNonce}`}
          className={activeTab === 'wrongbook' ? '' : 'hidden'}
        >
          <WrongBookPage />
        </div>
        <div
          key={`exam-${uiResetNonce}`}
          className={activeTab === 'exam' ? '' : 'hidden'}
        >
          <MockExamPage />
        </div>
        <div
          key={`vocabulary-${uiResetNonce}`}
          className={activeTab === 'vocabulary' ? '' : 'hidden'}
        >
          <VocabularyPage />
        </div>
      </main>
      <footer className="border-t border-[#E6EAF2] bg-white/70 py-4 text-center text-xs text-slate-400 no-print">
        Atelier Français · 二外法语期末复习精研室（《走遍法国 1 下》第 13–16 课 + 基础拓展 · 12月28日考试冲刺）
      </footer>
      <CloudSyncModal />
    </div>
  );
};

export function App() {
  return (
    <StudyProvider>
      <AppContent />
    </StudyProvider>
  );
}

export default App;
