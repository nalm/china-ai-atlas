import React from 'react';
import {
  LayoutGrid,
  Network,
  GitBranch,
  GraduationCap,
  Swords,
  MapPin,
  Clock,
  Search,
  Sparkles,
  Radar,
  Sun,
  Moon,
} from 'lucide-react';
import { ActiveTab, DensityMode, ThemeMode } from '../types/atlas';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  density: DensityMode;
  onDensityChange: (mode: DensityMode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  totalCompanies: number;
}

const TABS: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'landscape', label: '전체 지형도', icon: LayoutGrid },
  { id: 'groups', label: '모그룹·계열사', icon: GitBranch },
  { id: 'investments', label: '상호투자 네트워크', icon: Network },
  { id: 'people', label: '인물 학력·계보', icon: GraduationCap },
  { id: 'comparison', label: '미·중 1:1 비교', icon: Swords },
  { id: 'regions', label: '지역 클러스터', icon: MapPin },
  { id: 'timeline', label: '2025–2026 타임라인', icon: Clock },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  density,
  onDensityChange,
  theme,
  onToggleTheme,
  onOpenSearch,
  totalCompanies,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/92 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-[#060A13]/92">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        {/* Top Row: Brand + Controls */}
        <div className="flex min-h-16 items-center justify-between gap-3 py-2">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-200 bg-cyan-50 text-cyan-700 shadow-sm dark:border-cyan-500/40 dark:bg-cyan-500/10 dark:text-cyan-400 dark:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
              <Radar className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-base font-extrabold tracking-wider text-slate-900 sm:text-lg dark:text-white">
                  CHINA AI ATLAS
                </h1>
                <span className="hidden rounded border border-cyan-200 bg-cyan-50 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-800 sm:inline-block dark:border-cyan-500/35 dark:bg-cyan-500/12 dark:text-cyan-300">
                  2025–2026 INTEL
                </span>
              </div>
              <p className="hidden text-xs text-slate-600 md:block dark:text-slate-300">
                미국 빅테크 대항 중국 AI 생태계 전략 지형도 · {totalCompanies}개 기업/계열사 전수 수록
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-500 hover:bg-white hover:text-slate-950 sm:text-sm dark:border-slate-700/90 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-white"
              title="통합 검색 (Ctrl+K)"
            >
              <Search className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span className="hidden sm:inline">기업 · 인물 · 투자사 검색</span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-xs text-slate-600 md:inline dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Ctrl K
              </kbd>
            </button>

            {/* Beginner vs Expert Density Toggle */}
            <div
              className="flex items-center rounded-lg border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700/90 dark:bg-slate-900/90"
              role="group"
              aria-label="정보 밀도 전환"
            >
              <button
                onClick={() => onDensityChange('beginner')}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 sm:text-sm ${
                  density === 'beginner'
                    ? 'bg-white text-cyan-800 shadow-sm ring-1 ring-cyan-500/30 dark:bg-cyan-500/20 dark:text-cyan-200 dark:ring-cyan-500/40'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>입문 요약</span>
              </button>
              <button
                onClick={() => onDensityChange('expert')}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition sm:px-3 sm:text-sm ${
                  density === 'expert'
                    ? 'bg-white text-amber-800 shadow-sm ring-1 ring-amber-500/30 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-500/40'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                전문가 심층
              </button>
            </div>

            {/* Light / Dark Theme Toggle */}
            <button
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
              title={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-cyan-500 hover:text-slate-950 sm:text-sm dark:border-slate-700/90 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-white"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-4 w-4 text-slate-700" />
                  <span className="hidden lg:inline">다크</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span className="hidden lg:inline">라이트</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="-mb-px flex items-center gap-1 overflow-x-auto pb-0.5 pt-0.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`group flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-3 text-sm font-semibold transition ${
                  active
                    ? 'border-cyan-600 text-cyan-700 dark:border-cyan-400 dark:text-cyan-300'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 transition ${
                    active
                      ? 'text-cyan-600 dark:text-cyan-400'
                      : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200'
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
