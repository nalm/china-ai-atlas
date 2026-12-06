import React, { useMemo, useState } from 'react';
import { Network, Grid, Sparkles, RotateCcw, ArrowRight } from 'lucide-react';
import {
  COMPANY_BY_ID,
  INVESTMENT_EDGES,
  INVESTOR_BY_ID,
  INVESTOR_ENTITIES,
} from '../data';
import { DensityMode, SECTOR_META, SectorId, ThemeMode } from '../types/atlas';

interface InvestmentNetworkViewProps {
  density: DensityMode;
  theme: ThemeMode;
  onSelectCompany: (id: string) => void;
}

const INVESTOR_CAT_COLOR: Record<string, string> = {
  bigtech: '#0891B2',
  oem: '#059669',
  state: '#E11D48',
  ai_startup: '#7C3AED',
  global: '#D97706',
  vc: '#64748B',
};

const KEY_INSIGHTS = [
  {
    title: '딥시크 → 유니트리 (~2% 전략 지분)',
    badge: '항저우 6소룡 초결합',
    body: '중국 1위 오픈웨이트 LLM(딥시크)과 본토 1호 휴머노이드 상장사(유니트리)가 자본으로 결합해 범용 로봇 파운데이션 모델을 공동 개발합니다.',
    companyId: 'unitree',
  },
  {
    title: '알리바바 · 텐센트 · 바이두 → 커링 AI ($18B)',
    badge: '3대 빅테크 공동 베팅',
    body: '경쟁 관계인 3대 빅테크가 콰이쇼우에서 분사한 영상 AI 커링(Kling)에 동시에 투자하며 글로벌 1티어 영상 모델 패권을 지원했습니다.',
    companyId: 'kuaishou',
  },
  {
    title: '징둥(JD)의 2025–2026 임바디드 6개사 싹쓸이',
    badge: '물류·리테일 로봇 연합',
    body: '애지봇·스피릿AI·림엑스·팍시니·엔진AI에 단기간 연쇄 투자하며 자체 1,000만 시간 임바디드 데이터센터(JoyInside)와 결합했습니다.',
    companyId: 'jd',
  },
  {
    title: '텐센트의 자본 대전환 (JD·메이투안 → AI 칩·로봇)',
    badge: '포트폴리오 리밸런싱',
    body: 'JD($16.4B)와 메이투안($20.3B) 지분을 현물 배당으로 정리하고, 엔플레임(17~20%)·딥시크·마누스·유니트리·애지봇으로 AI 자본을 집중했습니다.',
    companyId: 'tencent',
  },
];

export const InvestmentNetworkView: React.FC<InvestmentNetworkViewProps> = ({
  density,
  theme,
  onSelectCompany,
}) => {
  const isDark = theme === 'dark';
  const [subMode, setSubMode] = useState<'graph' | 'matrix'>('graph');
  const [selectedInvestorId, setSelectedInvestorId] = useState<string | null>(null);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [sectorFilter, setSectorFilter] = useState<SectorId | 'all'>('all');
  const [hoveredNode, setHoveredNode] = useState<{ side: 'investor' | 'target'; id: string } | null>(
    null,
  );

  const visibleEdges = useMemo(() => {
    return INVESTMENT_EDGES.filter((e) => {
      const target = COMPANY_BY_ID[e.targetCompanyId];
      if (!target) return false;
      if (sectorFilter !== 'all' && target.sector !== sectorFilter) return false;
      if (selectedInvestorId && e.investorId !== selectedInvestorId) return false;
      if (selectedTargetId && e.targetCompanyId !== selectedTargetId) return false;
      return true;
    });
  }, [sectorFilter, selectedInvestorId, selectedTargetId]);

  const graphLayout = useMemo(() => {
    const invIds = Array.from(new Set(visibleEdges.map((e) => e.investorId)));
    const tgtIds = Array.from(new Set(visibleEdges.map((e) => e.targetCompanyId))).sort((a, b) => {
      const ca = COMPANY_BY_ID[a];
      const cb = COMPANY_BY_ID[b];
      if (ca.sector !== cb.sector) return ca.sector.localeCompare(cb.sector);
      const countA = visibleEdges.filter((e) => e.targetCompanyId === a).length;
      const countB = visibleEdges.filter((e) => e.targetCompanyId === b).length;
      return countB - countA;
    });

    const width = 1120;
    const height = Math.max(680, Math.max(invIds.length * 52, tgtIds.length * 30) + 96);

    const invNodes = invIds.map((id, idx) => ({
      id,
      entity: INVESTOR_BY_ID[id],
      x: 265,
      y: 48 + ((height - 96) * idx) / Math.max(1, invIds.length - 1),
      degree: visibleEdges.filter((e) => e.investorId === id).length,
    }));

    const tgtNodes = tgtIds.map((id, idx) => ({
      id,
      company: COMPANY_BY_ID[id],
      x: 825,
      y: 48 + ((height - 96) * idx) / Math.max(1, tgtIds.length - 1),
      degree: visibleEdges.filter((e) => e.targetCompanyId === id).length,
    }));

    const invMap = Object.fromEntries(invNodes.map((n) => [n.id, n]));
    const tgtMap = Object.fromEntries(tgtNodes.map((n) => [n.id, n]));

    return { width, height, invNodes, tgtNodes, invMap, tgtMap };
  }, [visibleEdges]);

  const matrixData = useMemo(() => {
    const majorInvestors = INVESTOR_ENTITIES.slice(0, 12);
    const targetCounts = new Map<string, number>();
    INVESTMENT_EDGES.forEach((e) => {
      if (e.relationshipType !== 'divested') {
        targetCounts.set(e.targetCompanyId, (targetCounts.get(e.targetCompanyId) ?? 0) + 1);
      }
    });
    const topTargets = Array.from(targetCounts.entries())
      .filter(([id, count]) => count >= 2 && COMPANY_BY_ID[id])
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => COMPANY_BY_ID[id]);

    return { majorInvestors, topTargets };
  }, []);

  const activeFocusEdges = useMemo(() => {
    if (hoveredNode) {
      return visibleEdges.filter((e) =>
        hoveredNode.side === 'investor'
          ? e.investorId === hoveredNode.id
          : e.targetCompanyId === hoveredNode.id,
      );
    }
    return visibleEdges.slice(0, 14);
  }, [hoveredNode, visibleEdges]);

  return (
    <div className="space-y-5">
      {/* Top Bar Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800/90 dark:bg-[#0B1120]">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center rounded-lg border border-slate-300 bg-slate-100 p-1 dark:border-slate-700/80 dark:bg-slate-950">
            <button
              onClick={() => setSubMode('graph')}
              className={`flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold transition ${
                subMode === 'graph'
                  ? 'bg-white text-cyan-800 shadow-xs dark:bg-cyan-500/20 dark:text-cyan-200'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Network className="h-4 w-4" />
              인터랙티브 관계망 그래프
            </button>
            <button
              onClick={() => setSubMode('matrix')}
              className={`flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold transition ${
                subMode === 'matrix'
                  ? 'bg-white text-cyan-800 shadow-xs dark:bg-cyan-500/20 dark:text-cyan-200'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Grid className="h-4 w-4" />
              교차 투자 히트맵 매트릭스
            </button>
          </div>

          {subMode === 'graph' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'llm', 'physical_robotics', 'physical_auto', 'chips'] as const).map(
                (sec) => (
                  <button
                    key={sec}
                    onClick={() => setSectorFilter(sec)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      sectorFilter === sec
                        ? 'border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-500/50 dark:bg-cyan-500/18 dark:text-cyan-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {sec === 'all' ? '전체 피투자사' : SECTOR_META[sec].shortKo}
                  </button>
                ),
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {(selectedInvestorId || selectedTargetId || sectorFilter !== 'all') && (
            <button
              onClick={() => {
                setSelectedInvestorId(null);
                setSelectedTargetId(null);
                setSectorFilter('all');
              }}
              className="flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/12 dark:text-amber-200 dark:hover:bg-amber-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              선택 초기화
            </button>
          )}
          <span className="font-mono text-sm text-slate-600 dark:text-slate-300">
            활성 투자 연결:{' '}
            <strong className="text-cyan-700 dark:text-cyan-300">{visibleEdges.length}건</strong>
          </span>
        </div>
      </div>

      {/* Main Visualization */}
      {subMode === 'graph' ? (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          {/* Interactive SVG Bipartite Flow Network */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xs xl:col-span-8 dark:border-slate-800/90 dark:bg-[#070C17]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600 dark:text-slate-300">
              <span>
                좌측 <strong className="text-cyan-700 dark:text-cyan-300">투자 주체(빅테크·완성차·국유기금)</strong> → 우측{' '}
                <strong className="text-amber-700 dark:text-amber-300">피투자 AI 기업</strong> (클릭: 집중 필터 · 더블클릭: 상세 도시에)
              </span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 bg-cyan-600 dark:bg-cyan-400" /> 리드/핵심
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-0.5 w-4 border-t border-dashed border-slate-400" /> 매각/배당
                </span>
              </div>
            </div>

            <div className="max-h-[760px] overflow-auto rounded-xl border border-slate-200 bg-slate-50/80 dark:border-slate-800/70 dark:bg-[#050911]">
              <svg
                viewBox={`0 0 ${graphLayout.width} ${graphLayout.height}`}
                className="h-auto w-full min-w-[820px]"
              >
                {/* Edges */}
                {visibleEdges.map((edge) => {
                  const inv = graphLayout.invMap[edge.investorId];
                  const tgt = graphLayout.tgtMap[edge.targetCompanyId];
                  if (!inv || !tgt) return null;

                  const isHighlighted =
                    !hoveredNode ||
                    (hoveredNode.side === 'investor' && hoveredNode.id === edge.investorId) ||
                    (hoveredNode.side === 'target' && hoveredNode.id === edge.targetCompanyId);

                  const color =
                    edge.relationshipType === 'divested'
                      ? '#64748B'
                      : SECTOR_META[tgt.company.sector].hex;

                  const cp1x = inv.x + 210;
                  const cp2x = tgt.x - 210;
                  const d = `M ${inv.x + 14} ${inv.y} C ${cp1x} ${inv.y}, ${cp2x} ${tgt.y}, ${tgt.x - 12} ${tgt.y}`;

                  return (
                    <path
                      key={edge.id}
                      d={d}
                      fill="none"
                      stroke={color}
                      strokeWidth={
                        hoveredNode && isHighlighted
                          ? 2.8
                          : edge.relationshipType === 'lead'
                          ? 1.9
                          : 1.3
                      }
                      strokeDasharray={edge.relationshipType === 'divested' ? '5 4' : undefined}
                      opacity={
                        hoveredNode ? (isHighlighted ? 0.92 : 0.08) : isDark ? 0.42 : 0.48
                      }
                      className="transition-opacity duration-150"
                    />
                  );
                })}

                {/* Investor Nodes (Left) */}
                {graphLayout.invNodes.map((node) => {
                  const color = INVESTOR_CAT_COLOR[node.entity?.category ?? 'vc'];
                  const isFocused = selectedInvestorId === node.id;
                  const isConnected =
                    !hoveredNode ||
                    (hoveredNode.side === 'investor' && hoveredNode.id === node.id) ||
                    (hoveredNode.side === 'target' &&
                      visibleEdges.some(
                        (e) => e.investorId === node.id && e.targetCompanyId === hoveredNode.id,
                      ));

                  const labelFill = isDark
                    ? isFocused
                      ? '#FFFFFF'
                      : '#E2E8F0'
                    : isFocused
                    ? '#020617'
                    : '#1E293B';

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      className="cursor-pointer"
                      opacity={isConnected ? 1 : 0.25}
                      onMouseEnter={() => setHoveredNode({ side: 'investor', id: node.id })}
                      onMouseLeave={() => setHoveredNode(null)}
                      onClick={() => {
                        setSelectedTargetId(null);
                        setSelectedInvestorId(isFocused ? null : node.id);
                      }}
                    >
                      <circle
                        r={Math.min(14, 7 + node.degree * 0.45)}
                        fill={color}
                        fillOpacity={isFocused ? 0.95 : isDark ? 0.3 : 0.22}
                        stroke={color}
                        strokeWidth={isFocused ? 2.6 : 1.8}
                      />
                      <text
                        x={-20}
                        y={5}
                        textAnchor="end"
                        fill={labelFill}
                        fontSize={13.5}
                        fontWeight={isFocused ? 800 : 600}
                      >
                        {node.entity?.nameKo ?? node.id} ({node.degree})
                      </text>
                    </g>
                  );
                })}

                {/* Target Company Nodes (Right) */}
                {graphLayout.tgtNodes.map((node) => {
                  const color = SECTOR_META[node.company.sector].hex;
                  const isFocused = selectedTargetId === node.id;
                  const isConnected =
                    !hoveredNode ||
                    (hoveredNode.side === 'target' && hoveredNode.id === node.id) ||
                    (hoveredNode.side === 'investor' &&
                      visibleEdges.some(
                        (e) => e.targetCompanyId === node.id && e.investorId === hoveredNode.id,
                      ));

                  const labelFill = isDark
                    ? isFocused
                      ? '#FFFFFF'
                      : '#F1F5F9'
                    : isFocused
                    ? '#020617'
                    : '#0F172A';

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      className="cursor-pointer"
                      opacity={isConnected ? 1 : 0.22}
                      onMouseEnter={() => setHoveredNode({ side: 'target', id: node.id })}
                      onMouseLeave={() => setHoveredNode(null)}
                      onClick={() => {
                        setSelectedInvestorId(null);
                        setSelectedTargetId(isFocused ? null : node.id);
                      }}
                      onDoubleClick={() => onSelectCompany(node.id)}
                    >
                      <circle
                        r={Math.min(11, 5 + node.degree * 0.7)}
                        fill={color}
                        fillOpacity={isFocused ? 0.95 : isDark ? 0.38 : 0.28}
                        stroke={color}
                        strokeWidth={isFocused ? 2.6 : 1.7}
                      />
                      <text
                        x={18}
                        y={5}
                        textAnchor="start"
                        fill={labelFill}
                        fontSize={13.5}
                        fontWeight={node.degree >= 3 || isFocused ? 700 : 500}
                      >
                        {node.company.nameKo}
                        {node.degree >= 2 ? ` (${node.degree})` : ''}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right Live Inspector Panel */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs xl:col-span-4 dark:border-slate-800/90 dark:bg-[#0B1120]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
              {hoveredNode
                ? hoveredNode.side === 'investor'
                  ? `투자자 포커스: ${INVESTOR_BY_ID[hoveredNode.id]?.nameKo}`
                  : `피투자사 포커스: ${COMPANY_BY_ID[hoveredNode.id]?.nameKo}`
                : selectedInvestorId
                ? `선택 투자자: ${INVESTOR_BY_ID[selectedInvestorId]?.nameKo}`
                : selectedTargetId
                ? `선택 기업: ${COMPANY_BY_ID[selectedTargetId]?.nameKo}`
                : '투자 연결 상세 인스펙터'}
            </h3>

            {selectedInvestorId && INVESTOR_BY_ID[selectedInvestorId] && (
              <div className="mt-3 rounded-xl border border-cyan-200 bg-cyan-50/70 p-3.5 text-sm leading-relaxed text-cyan-950 dark:border-cyan-500/35 dark:bg-cyan-500/10 dark:text-cyan-100">
                {INVESTOR_BY_ID[selectedInvestorId].strategySummary}
              </div>
            )}

            <div className="mt-3.5 flex-1 space-y-2.5 overflow-y-auto pr-1" style={{ maxHeight: 620 }}>
              {activeFocusEdges.map((edge) => {
                const inv = INVESTOR_BY_ID[edge.investorId];
                const tgt = COMPANY_BY_ID[edge.targetCompanyId];
                if (!tgt) return null;
                const sm = SECTOR_META[tgt.sector];
                return (
                  <div
                    key={edge.id}
                    onClick={() => onSelectCompany(tgt.id)}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 transition hover:border-cyan-500 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-cyan-500/50 dark:hover:bg-slate-800/80"
                  >
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                        <span className="text-cyan-700 dark:text-cyan-300">{inv?.nameKo}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        <span>{tgt.nameKo}</span>
                      </div>
                      <span className={`shrink-0 rounded border px-2 py-0.5 text-xs font-medium ${sm.bgClass} ${sm.textClass} ${sm.borderClass}`}>
                        {sm.shortKo}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-xs text-amber-700 dark:text-amber-300">
                      <span>{edge.roundInfo}</span>
                      <span className="text-slate-500 dark:text-slate-400">{edge.year}</span>
                    </div>
                    {density === 'expert' && (
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {edge.significance}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Co-Investor Heatmap Matrix */
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0B1120]">
          <div className="mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              빅테크 · 완성차 · 국유펀드 교차 투자 히트맵 (2곳 이상 공동 투자 핵심 기업)
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              어느 스타트업에 중국 자본이 중복 집중되었는지 한눈에 파악합니다. 기업명 클릭 시 도시에가 열립니다.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <th className="sticky left-0 z-10 bg-white py-3 pr-4 dark:bg-[#0B1120]">
                    피투자 기업 (중복수)
                  </th>
                  {matrixData.majorInvestors.map((inv) => (
                    <th key={inv.id} className="px-2 py-3 text-center font-semibold">
                      <div className="mx-auto max-w-[76px] leading-tight">
                        {inv.nameKo.split(' ')[0]}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
                {matrixData.topTargets.map((target) => {
                  const sm = SECTOR_META[target.sector];
                  const activeEdges = INVESTMENT_EDGES.filter(
                    (e) => e.targetCompanyId === target.id && e.relationshipType !== 'divested',
                  );
                  return (
                    <tr key={target.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="sticky left-0 z-10 bg-white py-3 pr-4 dark:bg-[#0B1120]">
                        <button
                          onClick={() => onSelectCompany(target.id)}
                          className="flex items-center gap-2 text-left hover:text-cyan-700 dark:hover:text-cyan-300"
                        >
                          <span className={`h-2.5 w-2.5 rounded-full ${sm.dotClass}`} />
                          <span className="font-bold text-slate-900 dark:text-white">
                            {target.nameKo}
                          </span>
                          <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
                            ({activeEdges.length})
                          </span>
                        </button>
                      </td>
                      {matrixData.majorInvestors.map((inv) => {
                        const match = activeEdges.find((e) => e.investorId === inv.id);
                        return (
                          <td key={inv.id} className="px-2 py-2.5 text-center">
                            {match ? (
                              <span
                                title={`${inv.nameKo} → ${target.nameKo}: ${match.roundInfo} (${match.year})`}
                                className={`inline-flex h-7 w-7 items-center justify-center rounded-md font-mono text-xs font-bold ${
                                  match.relationshipType === 'lead'
                                    ? 'bg-cyan-100 text-cyan-800 ring-1 ring-cyan-400 dark:bg-cyan-500/30 dark:text-cyan-200 dark:ring-cyan-400/60'
                                    : 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-400/70 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-500/40'
                                }`}
                              >
                                {match.relationshipType === 'lead' ? '★' : '●'}
                              </span>
                            ) : (
                              <span className="text-slate-300 dark:text-slate-700">·</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center gap-5 text-xs text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-cyan-100 text-xs text-cyan-800 dark:bg-cyan-500/30 dark:text-cyan-200">
                ★
              </span>
              리드 투자 / 핵심 최대주주
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-emerald-100 text-xs text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                ●
              </span>
              전략 지분 투자 참여
            </span>
          </div>
        </div>
      )}

      {/* Strategic Cross-Investment Insights */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {KEY_INSIGHTS.map((ins) => (
          <button
            key={ins.title}
            onClick={() => onSelectCompany(ins.companyId)}
            className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-cyan-500 hover:shadow-md dark:border-slate-800/90 dark:bg-[#0B1120] dark:hover:border-cyan-500/50 dark:hover:bg-[#0F182D]"
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-amber-700 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              {ins.badge}
            </div>
            <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">{ins.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {ins.body}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
