import React, { useMemo, useState } from 'react';
import { MapPin, GraduationCap, Building2, Compass } from 'lucide-react';
import { ALL_COMPANIES, REGION_CLUSTERS } from '../data';
import { DensityMode, RegionId, SECTOR_META } from '../types/atlas';

interface RegionsViewProps {
  density: DensityMode;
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

export const RegionsView: React.FC<RegionsViewProps> = ({ density, onSelectCompany }) => {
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
      <div className="rounded-2xl border border-slate-800/90 bg-[#070C17] p-5 xl:col-span-7">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <Compass className="h-4 w-4 text-cyan-400" />
              중국 8대 AI 전략 클러스터 레이더 지도
            </h2>
            <p className="mt-0.5 text-sm text-slate-300">
              도시 거점을 클릭하면 해당 클러스터의 핵심 대학, 산업 DNA 및 소속 기업을 확인할 수 있습니다.
            </p>
          </div>
          <span className="rounded border border-cyan-500/35 bg-cyan-500/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-300">
            GEO-INTEL LAYER
          </span>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-slate-800/80 bg-[#050912]">
          <svg viewBox="0 0 920 620" className="h-auto w-full">
            <defs>
              <radialGradient id="chinaGlow" cx="68%" cy="55%" r="48%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#050912" stopOpacity="0" />
              </radialGradient>
              <pattern id="geoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="0.6"
                  strokeOpacity="0.45"
                />
              </pattern>
            </defs>

            <rect width="920" height="620" fill="url(#geoGrid)" />
            <rect width="920" height="620" fill="url(#chinaGlow)" />

            {/* Stylized China Mainland + Hainan + Taiwan Silhouette */}
            <path
              d="M 122 208 L 168 162 L 232 146 L 288 168 L 348 162 L 420 184 L 496 178 L 568 152 L 622 108 L 692 64 L 760 88 L 810 132 L 784 190 L 732 214 L 716 254 L 680 264 L 718 292 L 736 336 L 758 372 L 742 414 L 712 454 L 664 494 L 616 520 L 566 524 L 520 536 L 478 514 L 434 522 L 386 486 L 344 456 L 266 436 L 194 402 L 138 352 L 96 294 L 106 244 Z"
              fill="#0D1628"
              stroke="#243554"
              strokeWidth="1.8"
            />
            <path
              d="M 550 554 L 578 548 L 584 568 L 558 576 Z"
              fill="#0D1628"
              stroke="#243554"
              strokeWidth="1.4"
            />
            <path
              d="M 744 468 L 758 456 L 762 490 L 748 504 Z"
              fill="#0D1628"
              stroke="#243554"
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
                  stroke={isRelated ? '#06B6D4' : '#334155'}
                  strokeWidth={isRelated ? 2 : 1.1}
                  strokeDasharray="4 4"
                  opacity={isRelated ? 0.85 : 0.42}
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
                      stroke="#06B6D4"
                      strokeWidth="1.8"
                      opacity="0.6"
                    />
                  )}
                  <circle
                    r={radius}
                    fill={active ? '#06B6D4' : '#F59E0B'}
                    fillOpacity={active ? 0.34 : 0.2}
                    stroke={active ? '#22D3EE' : '#F59E0B'}
                    strokeWidth={active ? 2.5 : 1.6}
                  />
                  <circle r={4.5} fill={active ? '#22D3EE' : '#FBBF24'} />

                  <text
                    x={labelOffset.dx}
                    y={labelOffset.dy}
                    textAnchor={labelOffset.anchor}
                    fill={active ? '#FFFFFF' : '#E2E8F0'}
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
                fill="#0B1120"
                fillOpacity="0.92"
                stroke="#1E293B"
              />
              <text x="16" y="24" fill="#CBD5E1" fontSize="12" fontWeight="700">
                4대 핵심 AI 벨트 (수도권 · 장강삼각주 · 대만구 · 중부)
              </text>
              <text x="16" y="45" fill="#38BDF8" fontSize="12">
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
                    ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white'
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
        <div className="rounded-2xl border border-cyan-500/35 bg-[#0B1120] p-5 shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 rounded border border-amber-500/35 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
              <MapPin className="h-3.5 w-3.5" />
              {activeCluster.signatureBadge}
            </span>
            <span className="font-mono text-xs text-slate-300">{activeCluster.nameZh}</span>
          </div>

          <h3 className="mt-3 text-2xl font-extrabold text-white">{activeCluster.nameKo}</h3>
          <p className="mt-1 text-sm font-semibold text-cyan-300">{activeCluster.subtitle}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-100">
            {density === 'beginner' ? activeCluster.strengthsBeginner : activeCluster.strengthsExpert}
          </p>

          <div className="mt-4 border-t border-slate-800/80 pt-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-violet-300">
              <GraduationCap className="h-4 w-4" />
              핵심 대학 · 연구 인재 공급원
            </div>
            <div className="flex flex-wrap gap-2">
              {activeCluster.universities.map((u) => (
                <span
                  key={u}
                  className="rounded-md border border-violet-500/30 bg-violet-500/12 px-2.5 py-1 text-xs font-medium text-violet-200"
                >
                  {u}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Companies in Region */}
        <div className="flex-1 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-5">
          <h4 className="mb-3.5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-200">
            <Building2 className="h-4 w-4 text-cyan-400" />
            {activeCluster.nameKo.split(' ')[0]} 거점 기업 ({companiesInRegion.length}개사)
          </h4>
          <div className="grid max-h-[450px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {companiesInRegion.map((c) => {
              const sm = SECTOR_META[c.sector];
              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCompany(c.id)}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-left transition hover:border-cyan-500/50 hover:bg-slate-800/80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-white">{c.nameKo}</span>
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${sm.dotClass}`} />
                  </div>
                  <div className="mt-1 truncate text-xs text-slate-300">{c.subSector}</div>
                  <div className="mt-1.5 font-mono text-xs font-semibold text-cyan-300">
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
