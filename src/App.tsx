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
  const { activeTab } = useStudy();

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'grammar':
        return <GrammarHubPage />;
      case 'practice':
        return <PracticePage />;
      case 'exam':
        return <MockExamPage />;
      case 'texts':
        return <TextsPage />;
      case 'vocabulary':
        return <VocabularyPage />;
      case 'wrongbook':
        return <WrongBookPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FC] text-slate-800">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {renderPage()}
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
