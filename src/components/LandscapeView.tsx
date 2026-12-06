import React, { useMemo, useState } from 'react';
import {
  LayoutGrid,
  Columns,
  Table as TableIcon,
  Filter,
  ArrowUpDown,
  TrendingUp,
  Building2,
  Cpu,
  Users,
  Network,
  Search,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { ALL_COMPANIES, INVESTMENT_EDGES, PEOPLE } from '../data';
import {
  Company,
  DensityMode,
  LISTING_META,
  ListingStatus,
  SECTOR_META,
  SectorId,
} from '../types/atlas';

interface LandscapeViewProps {
  density: DensityMode;
  onSelectCompany: (id: string) => void;
}

const SECTORS: SectorId[] = [
  'bigtech',
  'llm',
  'physical_robotics',
  'physical_auto',
  'chips',
];

const SPECIAL_CLUSTERS = [
  '항저우 6소룡',
  'AI 6소룡',
  'GPU 4소룡',
  '1세대 AI 4소룡',
  '2026 IPO',
  'VLA',
  '오픈소스',
];

export const LandscapeView: React.FC<LandscapeViewProps> = ({
  density,
  onSelectCompany,
}) => {
  const [sectorFilter, setSectorFilter] = useState<SectorId | 'all'>('all');
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [listingFilter, setListingFilter] = useState<ListingStatus | 'all'>('all');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState<'valuation' | 'founded' | 'name'>('valuation');
  const [viewMode, setViewMode] = useState<'board' | 'grid' | 'table'>('board');
  const [expandedSectors, setExpandedSectors] = useState<Record<string, boolean>>({});

  const SECTOR_PREVIEW_LIMIT = 6;
  const isFilterActive =
    sectorFilter !== 'all' ||
    Boolean(tagFilter) ||
    listingFilter !== 'all' ||
    searchText.trim().length > 0;

  const allSectorsExpanded = SECTORS.every((s) => expandedSectors[s]);

  const toggleAllSectors = () => {
    if (allSectorsExpanded) {
      setExpandedSectors({});
    } else {
      setExpandedSectors(Object.fromEntries(SECTORS.map((s) => [s, true])));
    }
  };

  const toggleSectorExpand = (sec: SectorId) => {
    setExpandedSectors((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  const kpis = useMemo(() => {
    const ipo2026 = ALL_COMPANIES.filter((c) => c.tags.includes('2026 IPO')).length;
    const physicalCount = ALL_COMPANIES.filter(
      (c) => c.sector === 'physical_robotics' || c.sector === 'physical_auto',
    ).length;
    const chipCount = ALL_COMPANIES.filter((c) => c.sector === 'chips').length;
    return {
      total: ALL_COMPANIES.length,
      ipo2026,
      physicalCount,
      chipCount,
      peopleCount: PEOPLE.length,
      edgesCount: INVESTMENT_EDGES.length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return ALL_COMPANIES.filter((c) => {
      if (sectorFilter !== 'all' && c.sector !== sectorFilter) return false;
      if (listingFilter !== 'all' && c.listingStatus !== listingFilter) return false;
      if (tagFilter && !c.tags.includes(tagFilter)) return false;
      if (q) {
        const hay = [
          c.nameKo,
          c.nameEn,
          c.nameZh,
          c.subSector,
          c.hqCity,
          c.ticker ?? '',
          ...c.flagshipProducts,
          ...c.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'valuation') return b.valuationUsdB - a.valuationUsdB;
      if (sortBy === 'founded') return b.founded - a.founded;
      return a.nameKo.localeCompare(b.nameKo, 'ko');
    });
  }, [sectorFilter, listingFilter, tagFilter, searchText, sortBy]);

  return (
    <div className="space-y-6">
      {/* Hero Telemetry Ribbon */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
        <KpiCard
          icon={<Building2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />}
          label="수록 기업 · 계열사"
          value={`${kpis.total}개`}
          sub="5대 산업 축 전수"
        />
        <KpiCard
          icon={<TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />}
          label="2025–2026 신규 IPO"
          value={`${kpis.ipo2026}개사`}
          sub="HKEX · STAR 러시"
        />
        <KpiCard
          icon={<Cpu className="h-4 w-4 text-amber-600 dark:text-amber-400" />}
          label="피지컬 AI 진영"
          value={`${kpis.physicalCount}개사`}
          sub="휴머노이드 · 자율주행"
        />
        <KpiCard
          icon={<Cpu className="h-4 w-4 text-rose-600 dark:text-rose-400" />}
          label="AI 반도체 · 인프라"
          value={`${kpis.chipCount}개사`}
          sub="GPU 4소룡 · 파운드리"
        />
        <KpiCard
          icon={<Users className="h-4 w-4 text-violet-600 dark:text-violet-400" />}
          label="핵심 인물 계보"
          value={`${kpis.peopleCount}명`}
          sub="학력 · 경력 · 사관학교"
        />
        <KpiCard
          icon={<Network className="h-4 w-4 text-sky-600 dark:text-sky-400" />}
          label="상호투자 링크"
          value={`${kpis.edgesCount}건`}
          sub="빅테크·완성차·대펀드"
        />
      </div>

      {/* Control & Filter Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800/90 dark:bg-[#0B1120]/95 dark:shadow-lg">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Sector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSectorFilter('all')}
              className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition ${
                sectorFilter === 'all'
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-500/50 dark:bg-cyan-500/18 dark:text-cyan-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
              }`}
            >
              전체 ({ALL_COMPANIES.length})
            </button>
            {SECTORS.map((sec) => {
              const sm = SECTOR_META[sec];
              const count = ALL_COMPANIES.filter((c) => c.sector === sec).length;
              const active = sectorFilter === sec;
              return (
                <button
                  key={sec}
                  onClick={() => setSectorFilter(active ? 'all' : sec)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? `${sm.borderClass} ${sm.bgClass} ${sm.textClass}`
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${sm.dotClass}`} />
                  <span>{sm.labelKo}</span>
                  <span className="font-mono text-xs opacity-75">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Search + View Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="지형도 내 빠른 필터..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500 focus:bg-white dark:border-slate-700/90 dark:bg-slate-950/90 dark:text-white dark:focus:border-cyan-500/60"
              />
            </div>

            <select
              value={listingFilter}
              onChange={(e) => setListingFilter(e.target.value as ListingStatus | 'all')}
              className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500 dark:border-slate-700/90 dark:bg-slate-950/90 dark:text-slate-200 dark:focus:border-cyan-500/60"
              aria-label="상장 상태 필터"
            >
              <option value="all">모든 상장 상태</option>
              <option value="listed">상장사</option>
              <option value="pre-ipo">IPO 추진</option>
              <option value="private">비상장</option>
              <option value="subsidiary">핵심 계열사</option>
            </select>

            <button
              onClick={() =>
                setSortBy((prev) =>
                  prev === 'valuation' ? 'founded' : prev === 'founded' ? 'name' : 'valuation',
                )
              }
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800 hover:border-slate-400 hover:bg-white dark:border-slate-700/90 dark:bg-slate-950/90 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
              title="정렬 기준 전환"
            >
              <ArrowUpDown className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>
                {sortBy === 'valuation' ? '가치순' : sortBy === 'founded' ? '최신설립순' : '가나다순'}
              </span>
            </button>

            <div className="flex items-center rounded-lg border border-slate-300 bg-slate-100 p-1 dark:border-slate-700/90 dark:bg-slate-950">
              <button
                onClick={() => setViewMode('board')}
                className={`rounded-md p-1.5 transition ${
                  viewMode === 'board'
                    ? 'bg-white text-cyan-700 shadow-xs dark:bg-slate-800 dark:text-cyan-300'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                title="섹터별 전략 보드"
              >
                <Columns className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`rounded-md p-1.5 transition ${
                  viewMode === 'grid'
                    ? 'bg-white text-cyan-700 shadow-xs dark:bg-slate-800 dark:text-cyan-300'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                title="상세 카드 그리드"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`rounded-md p-1.5 transition ${
                  viewMode === 'table'
                    ? 'bg-white text-cyan-700 shadow-xs dark:bg-slate-800 dark:text-cyan-300'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                title="데이터 테이블"
              >
                <TableIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Special Cluster Quick Tags */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3.5 dark:border-slate-800/80">
          <span className="mr-1 flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Filter className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            핵심 테마:
          </span>
          {SPECIAL_CLUSTERS.map((tag) => {
            const active = tagFilter === tag;
            return (
              <button
                key={tag}
                onClick={() => setTagFilter(active ? null : tag)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-amber-400 bg-amber-50 font-semibold text-amber-800 dark:border-amber-400/60 dark:bg-amber-500/20 dark:text-amber-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white'
                }`}
              >
                #{tag}
              </button>
            );
          })}
          {(sectorFilter !== 'all' || tagFilter || listingFilter !== 'all' || searchText) ? (
            <button
              onClick={() => {
                setSectorFilter('all');
                setTagFilter(null);
                setListingFilter('all');
                setSearchText('');
              }}
              className="ml-auto text-xs font-semibold text-cyan-700 hover:underline dark:text-cyan-300"
            >
              필터 초기화 ({filtered.length}개 표시)
            </button>
          ) : (
            viewMode === 'board' && (
              <button
                onClick={toggleAllSectors}
                className="ml-auto flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 hover:bg-white hover:text-cyan-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-200"
              >
                {allSectorsExpanded ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>섹터별 핵심 6개씩 요약</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>전체 {filtered.length}개 모두 펼치기</span>
                  </>
                )}
              </button>
            )
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-base text-slate-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300">
          조건에 맞는 기업이 없습니다. 필터를 완화해 보세요.
        </div>
      ) : viewMode === 'board' ? (
        <div className="grid grid-cols-1 gap-5">
          {SECTORS.filter((s) => sectorFilter === 'all' || sectorFilter === s).map((sec) => {
            const sm = SECTOR_META[sec];
            const items = filtered.filter((c) => c.sector === sec);
            if (items.length === 0) return null;

            const isExpanded = isFilterActive || Boolean(expandedSectors[sec]);
            const visibleItems = isExpanded ? items : items.slice(0, SECTOR_PREVIEW_LIMIT);
            const hiddenCount = items.length - visibleItems.length;

            return (
              <section
                key={sec}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white/95 shadow-sm dark:border-slate-800/90 dark:bg-[#0A101E]/95 dark:shadow-lg"
              >
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800/90"
                  style={{
                    borderTop: `3px solid ${sm.hex}`,
                    borderTopLeftRadius: '1rem',
                    borderTopRightRadius: '1rem',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`h-3 w-3 rounded-full ${sm.dotClass}`} />
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {sm.labelKo}
                    </h2>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                      {!isExpanded && hiddenCount > 0
                        ? `상위 ${visibleItems.length} / ${items.length}개사`
                        : `${items.length}개사`}
                    </span>
                  </div>

                  {!isFilterActive && items.length > SECTOR_PREVIEW_LIMIT && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleSectorExpand(sec)}
                        className="flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 hover:bg-white hover:text-cyan-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-200"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" />
                            <span>핵심 {SECTOR_PREVIEW_LIMIT}개만 보기</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" />
                            <span>+{hiddenCount}개 더 보기</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => setSectorFilter(sec)}
                        className="rounded-lg border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-500/35 dark:bg-cyan-500/12 dark:text-cyan-200 dark:hover:bg-cyan-500/20"
                      >
                        단독 보기 →
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid flex-1 grid-cols-1 gap-3.5 p-4 md:grid-cols-2 xl:grid-cols-3">
                  {visibleItems.map((c) => (
                    <BoardCompanyCard
                      key={c.id}
                      company={c}
                      density={density}
                      onClick={() => onSelectCompany(c.id)}
                    />
                  ))}
                </div>

                {!isExpanded && hiddenCount > 0 && (
                  <div className="border-t border-slate-200/80 px-4 py-2.5 text-center dark:border-slate-800/80">
                    <button
                      onClick={() => toggleSectorExpand(sec)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-50 dark:text-cyan-300 dark:hover:bg-cyan-500/10"
                    >
                      <ChevronDown className="h-4 w-4" />
                      <span>
                        {sm.labelKo} 나머지 {hiddenCount}개 기업 모두 펼치기
                      </span>
                    </button>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((c) => (
            <GridCompanyCard
              key={c.id}
              company={c}
              density={density}
              onClick={() => onSelectCompany(c.id)}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0B1120]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3.5">기업명</th>
                  <th className="px-3 py-3.5">섹터</th>
                  <th className="px-3 py-3.5">거점</th>
                  <th className="px-3 py-3.5">상장 / 티커</th>
                  <th className="px-3 py-3.5">가치 / 시총</th>
                  <th className="px-3 py-3.5">핵심 제품 · 모델</th>
                  <th className="px-3 py-3.5">미국 경쟁사</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70">
                {filtered.map((c) => {
                  const sm = SECTOR_META[c.sector];
                  const lm = LISTING_META[c.listingStatus];
                  return (
                    <tr
                      key={c.id}
                      onClick={() => onSelectCompany(c.id)}
                      className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <td className="px-4 py-3.5">
                        <div className="text-[15px] font-bold text-slate-900 dark:text-white">
                          {c.nameKo}
                        </div>
                        <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {c.nameEn} · {c.nameZh}
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <span className={`rounded border px-2 py-0.5 text-xs font-medium ${sm.bgClass} ${sm.textClass} ${sm.borderClass}`}>
                          {sm.shortKo}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 text-slate-700 dark:text-slate-200">{c.hqCity}</td>
                      <td className="px-3 py-3.5">
                        <span className={`rounded border px-2 py-0.5 text-xs font-medium ${lm.badgeClass}`}>
                          {c.ticker ? c.ticker.split(' ')[0] : lm.labelKo}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                        {c.valuationDisplay}
                      </td>
                      <td className="max-w-xs truncate px-3 py-3.5 text-slate-700 dark:text-slate-200">
                        {c.flagshipProducts.slice(0, 2).join(', ')}
                      </td>
                      <td className="px-3 py-3.5 font-mono text-xs font-semibold uppercase text-rose-700 dark:text-rose-300">
                        {c.usBenchmarks.join(' / ')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

const KpiCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}> = ({ icon, label, value, sub }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800/90 dark:bg-[#0B1120]/95 dark:shadow-sm">
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{label}</span>
      {icon}
    </div>
    <div className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
      {value}
    </div>
    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{sub}</div>
  </div>
);

const BoardCompanyCard: React.FC<{
  company: Company;
  density: DensityMode;
  onClick: () => void;
}> = ({ company, density, onClick }) => {
  const lm = LISTING_META[company.listingStatus];
  return (
    <button
      onClick={onClick}
      className="group flex h-full w-full flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/75 p-3.5 text-left transition hover:-translate-y-0.5 hover:border-cyan-500 hover:bg-white hover:shadow-md dark:border-slate-800/90 dark:bg-[#0E1629]/95 dark:hover:border-cyan-500/50 dark:hover:bg-[#131E36] dark:hover:shadow-cyan-950/30"
    >
      <div className="w-full">
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <div className="truncate text-[15px] font-bold text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-200">
              {company.nameKo}
            </div>
            <div className="mt-0.5 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
              {company.nameEn}
            </div>
          </div>
          <span className={`shrink-0 rounded border px-2 py-0.5 text-xs font-semibold ${lm.badgeClass}`}>
            {company.listingStatus === 'listed' ? '상장' : lm.labelKo}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 font-mono text-xs">
          <span className="truncate font-semibold text-cyan-700 dark:text-cyan-300">
            {company.valuationDisplay}
          </span>
          <span className="shrink-0 text-slate-500 dark:text-slate-400">{company.hqCity}</span>
        </div>

        <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-200">
          {density === 'beginner' ? company.summaryBeginner : company.summaryExpert}
        </p>
      </div>

      {density === 'expert' && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {company.flagshipProducts.slice(0, 2).map((p) => (
            <span
              key={p}
              className="max-w-full truncate rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-700 dark:border-slate-700/70 dark:bg-slate-900/90 dark:text-slate-200"
            >
              {p}
            </span>
          ))}
        </div>
      )}
    </button>
  );
};

const GridCompanyCard: React.FC<{
  company: Company;
  density: DensityMode;
  onClick: () => void;
}> = ({ company, density, onClick }) => {
  const sm = SECTOR_META[company.sector];
  const lm = LISTING_META[company.listingStatus];
  return (
    <button
      onClick={onClick}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md dark:border-slate-800/90 dark:bg-[#0B1120] dark:hover:border-cyan-500/50 dark:hover:bg-[#10192F]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded border px-2.5 py-0.5 text-xs font-semibold ${sm.bgClass} ${sm.textClass} ${sm.borderClass}`}>
            {sm.shortKo}
          </span>
          <span className={`rounded border px-2.5 py-0.5 text-xs font-semibold ${lm.badgeClass}`}>
            {company.ticker ? company.ticker.split(' ')[0] : lm.labelKo}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-200">
          {company.nameKo}
        </h3>
        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono">{company.nameEn}</span>
          <span>·</span>
          <span>{company.hqCity}</span>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {density === 'beginner' ? company.summaryBeginner : company.summaryExpert}
        </p>
      </div>

      <div className="mt-4 border-t border-slate-200 pt-3.5 dark:border-slate-800/80">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono font-semibold text-cyan-700 dark:text-cyan-300">
            {company.valuationDisplay}
          </span>
          <span className="font-mono font-semibold uppercase text-rose-700 dark:text-rose-300">
            vs {company.usBenchmarks.slice(0, 2).join(', ')}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {company.flagshipProducts.slice(0, 3).map((prod) => (
            <span
              key={prod}
              className="truncate rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {prod}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
};
