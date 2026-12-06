import React, { useCallback, useEffect, useState } from 'react';
import { ActiveTab, DensityMode, ThemeMode } from './types/atlas';
import { ALL_COMPANIES } from './data';
import { Header } from './components/Header';
import { CommandSearch } from './components/CommandSearch';
import { DossierDrawer, DossierTarget } from './components/DossierDrawer';
import { LandscapeView } from './components/LandscapeView';
import { GroupsView } from './components/GroupsView';
import { InvestmentNetworkView } from './components/InvestmentNetworkView';
import { PeopleView } from './components/PeopleView';
import { ComparisonView } from './components/ComparisonView';
import { RegionsView } from './components/RegionsView';
import { TimelineView } from './components/TimelineView';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('landscape');
  const [density, setDensity] = useState<DensityMode>('beginner');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('china-ai-atlas-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [dossierStack, setDossierStack] = useState<NonNullable<DossierTarget>[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('china-ai-atlas-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const currentDossier: DossierTarget =
    dossierStack.length > 0 ? dossierStack[dossierStack.length - 1] : null;

  const openCompany = useCallback((id: string) => {
    setDossierStack((prev) => {
      const top = prev[prev.length - 1];
      if (top && top.type === 'company' && top.id === id) return prev;
      return [...prev, { type: 'company', id }];
    });
  }, []);

  const openPerson = useCallback((id: string) => {
    setDossierStack((prev) => {
      const top = prev[prev.length - 1];
      if (top && top.type === 'person' && top.id === id) return prev;
      return [...prev, { type: 'person', id }];
    });
  }, []);

  const goBackDossier = useCallback(() => {
    setDossierStack((prev) => prev.slice(0, -1));
  }, []);

  const closeDossier = useCallback(() => {
    setDossierStack([]);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 intel-grid-bg transition-colors duration-200 dark:bg-[#060A13] dark:text-slate-100">
      <div className="intel-radial-glow flex min-h-screen flex-col">
        <Header
          activeTab={activeTab}
          onTabChange={setActiveTab}
          density={density}
          onDensityChange={setDensity}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
          totalCompanies={ALL_COMPANIES.length}
        />

        <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6">
          {activeTab === 'landscape' && (
            <LandscapeView density={density} onSelectCompany={openCompany} />
          )}
          {activeTab === 'groups' && (
            <GroupsView density={density} onSelectCompany={openCompany} />
          )}
          {activeTab === 'investments' && (
            <InvestmentNetworkView
              density={density}
              theme={theme}
              onSelectCompany={openCompany}
            />
          )}
          {activeTab === 'people' && (
            <PeopleView
              density={density}
              onSelectPerson={openPerson}
              onSelectCompany={openCompany}
            />
          )}
          {activeTab === 'comparison' && (
            <ComparisonView density={density} onSelectCompany={openCompany} />
          )}
          {activeTab === 'regions' && (
            <RegionsView
              density={density}
              theme={theme}
              onSelectCompany={openCompany}
            />
          )}
          {activeTab === 'timeline' && (
            <TimelineView
              density={density}
              onSelectCompany={openCompany}
              onSelectPerson={openPerson}
            />
          )}
        </main>

        <footer className="border-t border-slate-200 bg-white/85 py-5 dark:border-slate-800/80 dark:bg-[#050811]/90">
          <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 px-4 text-xs text-slate-600 sm:flex-row sm:px-6 dark:text-slate-400">
            <div>
              <strong className="font-mono text-slate-900 dark:text-slate-200">CHINA AI ATLAS</strong> · 미국 AI 빅테크 대항 중국 AI 생태계 전략 지형도 (2025–2026 기준)
            </div>
            <div className="font-mono">
              Ctrl+K 통합 검색 · 상단 [라이트/다크 테마] & [입문/심층] 전환 지원
            </div>
          </div>
        </footer>

        <CommandSearch
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectCompany={openCompany}
          onSelectPerson={openPerson}
        />

        <DossierDrawer
          target={currentDossier}
          canGoBack={dossierStack.length > 1}
          density={density}
          onClose={closeDossier}
          onBack={goBackDossier}
          onSelectCompany={openCompany}
          onSelectPerson={openPerson}
        />
      </div>
    </div>
  );
}

export default App;
