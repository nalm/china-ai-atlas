import React, { useMemo, useState } from 'react';
import { MapPin, GraduationCap, Building2, Compass } from 'lucide-react';
import { ALL_COMPANIES, REGION_CLUSTERS } from '../data';
import { DensityMode, RegionId, SECTOR_META, ThemeMode } from '../types/atlas';

interface RegionsViewProps {
  density: DensityMode;
  theme: ThemeMode;
  onSelectCompany: (id: string) => void;
}

const CORRIDORS: [RegionId, RegionId][] = [
  ['beijing', 'shanghai'],
  ['beijing', 'hangzhou'],
  ['beijing', 'shenzhen'],
  ['shanghai', 'hangzhou'],
  ['shanghai', 'suzhou'],
  ['shanghai', 'hefei'],
  ['shenzhen', 'guangzhou'],
  ['wuhan', 'shenzhen'],
  ['wuhan', 'hefei'],
];

export const RegionsView: React.FC<RegionsViewProps> = ({
  density,
  theme,
  onSelectCompany,
}) => {
  const isDark = theme === 'dark';
  const [selectedRegion, setSelectedRegion] = useState<RegionId>('beijing');

  const regionMap = useMemo(
    () => Object.fromEntries(REGION_CLUSTERS.map((r) => [r.id, r])),
    [],
  );

  const activeCluster = regionMap[selectedRegion] ?? REGION_CLUSTERS[0];

  const companiesInRegion = useMemo(
    () =>
      ALL_COMPANIES.filter((c) => c.regionId === selectedRegion).sort(
        (a, b) => b.valuationUsdB - a.valuationUsdB,
      ),
    [selectedRegion],
  );

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      {/* Left: Stylized Tactical China Geo-Intelligence SVG Map */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-7 dark:border-slate-800/90 dark:bg-[#070C17]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Compass className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              중국 8대 AI 전략 클러스터 레이더 지도
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
              도시 거점을 클릭하면 해당 클러스터의 핵심 대학, 산업 DNA 및 소속 기업을 확인할 수 있습니다.
            </p>
          </div>
          <span className="rounded border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-800 dark:border-cyan-500/35 dark:bg-cyan-500/12 dark:text-cyan-300">
            GEO-INTEL LAYER
          </span>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-[#050912]">
          <svg viewBox="0 0 920 620" className="h-auto w-full">
            <defs>
              <radialGradient id="chinaGlow" cx="68%" cy="55%" r="48%">
                <stop
                  offset="0%"
                  stopColor={isDark ? '#06B6D4' : '#0EA5E9'}
                  stopOpacity={isDark ? '0.16' : '0.12'}
                />
                <stop
                  offset="100%"
                  stopColor={isDark ? '#050912' : '#F8FAFC'}
                  stopOpacity="0"
                />
              </radialGradient>
              <pattern id="geoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke={isDark ? '#1E293B' : '#CBD5E1'}
                  strokeWidth="0.7"
                  strokeOpacity={isDark ? '0.45' : '0.55'}
                />
              </pattern>
            </defs>

            <rect width="920" height="620" fill="url(#geoGrid)" />
            <rect width="920" height="620" fill="url(#chinaGlow)" />

            {/* Stylized China Mainland + Hainan + Taiwan Silhouette */}
            <path
              d="M 122 208 L 168 162 L 232 146 L 288 168 L 348 162 L 420 184 L 496 178 L 568 152 L 622 108 L 692 64 L 760 88 L 810 132 L 784 190 L 732 214 L 716 254 L 680 264 L 718 292 L 736 336 L 758 372 L 742 414 L 712 454 L 664 494 L 616 520 L 566 524 L 520 536 L 478 514 L 434 522 L 386 486 L 344 456 L 266 436 L 194 402 L 138 352 L 96 294 L 106 244 Z"
              fill={isDark ? '#0D1628' : '#E2E8F0'}
              stroke={isDark ? '#243554' : '#94A3B8'}
              strokeWidth="1.8"
            />
            <path
              d="M 550 554 L 578 548 L 584 568 L 558 576 Z"
              fill={isDark ? '#0D1628' : '#E2E8F0'}
              stroke={isDark ? '#243554' : '#94A3B8'}
              strokeWidth="1.4"
            />
            <path
              d="M 744 468 L 758 456 L 762 490 L 748 504 Z"
              fill={isDark ? '#0D1628' : '#E2E8F0'}
              stroke={isDark ? '#243554' : '#94A3B8'}
              strokeWidth="1.4"
            />

            {/* Strategic Corridors */}
            {CORRIDORS.map(([fromId, toId]) => {
              const a = regionMap[fromId];
              const b = regionMap[toId];
              if (!a || !b) return null;
              const isRelated = selectedRegion === fromId || selectedRegion === toId;
              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={a.svgX}
                  y1={a.svgY}
                  x2={b.svgX}
                  y2={b.svgY}
                  stroke={isRelated ? '#0891B2' : isDark ? '#334155' : '#94A3B8'}
                  strokeWidth={isRelated ? 2.1 : 1.2}
                  strokeDasharray="4 4"
                  opacity={isRelated ? 0.9 : 0.5}
                />
              );
            })}

            {/* Cluster Nodes */}
            {REGION_CLUSTERS.map((r) => {
              const count = ALL_COMPANIES.filter((c) => c.regionId === r.id).length;
              const active = selectedRegion === r.id;
              const radius = Math.min(20, 9 + count * 0.42);
              const labelOffset =
                r.id === 'shanghai'
                  ? { dx: 24, dy: -2, anchor: 'start' as const }
                  : r.id === 'suzhou'
                  ? { dx: -8, dy: -20, anchor: 'end' as const }
                  : r.id === 'hefei'
                  ? { dx: -18, dy: 4, anchor: 'end' as const }
                  : r.id === 'hangzhou'
                  ? { dx: 24, dy: 18, anchor: 'start' as const }
                  : r.id === 'guangzhou'
                  ? { dx: -22, dy: -6, anchor: 'end' as const }
                  : r.id === 'shenzhen'
                  ? { dx: 24, dy: 14, anchor: 'start' as const }
                  : r.id === 'wuhan'
                  ? { dx: -18, dy: 6, anchor: 'end' as const }
                  : { dx: 0, dy: -radius - 10, anchor: 'middle' as const };

              const textFill = isDark
                ? active
                  ? '#FFFFFF'
                  : '#E2E8F0'
                : active
                ? '#0F172A'
                : '#1E293B';

              return (
                <g
                  key={r.id}
                  transform={`translate(${r.svgX}, ${r.svgY})`}
                  onClick={() => setSelectedRegion(r.id)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle
                      r={radius + 10}
                      fill="none"
                      stroke="#0891B2"
                      strokeWidth="2"
                      opacity="0.6"
                    />
                  )}
                  <circle
                    r={radius}
                    fill={active ? '#0891B2' : '#D97706'}
                    fillOpacity={active ? 0.28 : 0.18}
                    stroke={active ? (isDark ? '#22D3EE' : '#0891B2') : '#D97706'}
                    strokeWidth={active ? 2.5 : 1.7}
                  />
                  <circle
                    r={4.5}
                    fill={active ? (isDark ? '#22D3EE' : '#0891B2') : '#D97706'}
                  />

                  <text
                    x={labelOffset.dx}
                    y={labelOffset.dy}
                    textAnchor={labelOffset.anchor}
                    fill={textFill}
                    stroke={isDark ? 'none' : '#F8FAFC'}
                    strokeWidth={isDark ? 0 : 3}
                    paintOrder="stroke"
                    fontSize={active ? 15.5 : 14}
                    fontWeight={700}
                  >
                    {r.nameKo.split(' ')[0]} ({count})
                  </text>
                </g>
              );
            })}

            {/* Map Legend */}
            <g transform="translate(24, 536)">
              <rect
                width="315"
                height="60"
                rx="10"
                fill={isDark ? '#0B1120' : '#FFFFFF'}
                fillOpacity="0.95"
                stroke={isDark ? '#1E293B' : '#CBD5E1'}
              />
              <text
                x="16"
                y="24"
                fill={isDark ? '#CBD5E1' : '#1E293B'}
                fontSize="12"
                fontWeight="700"
              >
                4대 핵심 AI 벨트 (수도권 · 장강삼각주 · 대만구 · 중부)
              </text>
              <text x="16" y="45" fill={isDark ? '#38BDF8' : '#0369A1'} fontSize="12">
                원 크기 = 수록 기업 밀도 · 클릭 시 상세 클러스터 전환
              </text>
            </g>
          </svg>
        </div>

        {/* Quick City Selector Pills */}
        <div className="mt-3.5 flex flex-wrap gap-2">
          {REGION_CLUSTERS.map((r) => {
            const count = ALL_COMPANIES.filter((c) => c.regionId === r.id).length;
            const active = selectedRegion === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setSelectedRegion(r.id)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${
                  active
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400/60 dark:bg-cyan-500/20 dark:text-cyan-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {r.nameKo.split(' ')[0]} <span className="font-mono text-xs">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Region Cluster Intelligence */}
      <div className="flex flex-col space-y-4 xl:col-span-5">
        <div className="rounded-2xl border border-cyan-200 bg-white p-5 shadow-xs dark:border-cyan-500/35 dark:bg-[#0B1120] dark:shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 rounded border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200">
              <MapPin className="h-3.5 w-3.5" />
              {activeCluster.signatureBadge}
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-300">
              {activeCluster.nameZh}
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
            {activeCluster.nameKo}
          </h3>
          <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
            {activeCluster.subtitle}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-100">
            {density === 'beginner' ? activeCluster.strengthsBeginner : activeCluster.strengthsExpert}
          </p>

          <div className="mt-4 border-t border-slate-200 pt-3.5 dark:border-slate-800/80">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-300">
              <GraduationCap className="h-4 w-4" />
              핵심 대학 · 연구 인재 공급원
            </div>
            <div className="flex flex-wrap gap-2">
              {activeCluster.universities.map((u) => (
                <span
                  key={u}
                  className="rounded-md border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/12 dark:text-violet-200"
                >
                  {u}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Companies in Region */}
        <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800/90 dark:bg-[#0B1120]">
          <h4 className="mb-3.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            <Building2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            {activeCluster.nameKo.split(' ')[0]} 거점 기업 ({companiesInRegion.length}개사)
          </h4>
          <div className="grid max-h-[450px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {companiesInRegion.map((c) => {
              const sm = SECTOR_META[c.sector];
              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCompany(c.id)}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-left transition hover:border-cyan-500 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-cyan-500/50 dark:hover:bg-slate-800/80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {c.nameKo}
                    </span>
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${sm.dotClass}`} />
                  </div>
                  <div className="mt-1 truncate text-xs text-slate-600 dark:text-slate-300">
                    {c.subSector}
                  </div>
                  <div className="mt-1.5 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                    {c.valuationDisplay}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
