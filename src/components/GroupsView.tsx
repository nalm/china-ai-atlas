import React, { useState } from 'react';
import { GitBranch, Building2, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { CONGLOMERATE_GROUPS } from '../data';
import { DensityMode } from '../types/atlas';

interface GroupsViewProps {
  density: DensityMode;
  onSelectCompany: (id: string) => void;
}

export const GroupsView: React.FC<GroupsViewProps> = ({ density, onSelectCompany }) => {
  const [selectedId, setSelectedId] = useState(CONGLOMERATE_GROUPS[0].id);
  const group =
    CONGLOMERATE_GROUPS.find((g) => g.id === selectedId) ?? CONGLOMERATE_GROUPS[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Sidebar: Group Selector */}
      <aside className="space-y-2.5 lg:col-span-4 xl:col-span-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-200">
            <GitBranch className="h-4 w-4 text-cyan-400" />
            핵심 모그룹 · 진영 ({CONGLOMERATE_GROUPS.length})
          </h2>
        </div>
        <div className="space-y-2">
          {CONGLOMERATE_GROUPS.map((g) => {
            const active = g.id === group.id;
            const totalUnits = g.branches.reduce((acc, b) => acc + b.units.length, 0);
            return (
              <button
                key={g.id}
                onClick={() => setSelectedId(g.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  active
                    ? 'border-cyan-500/60 bg-cyan-500/15 shadow-[0_0_24px_rgba(6,182,212,0.12)]'
                    : 'border-slate-800/90 bg-[#0B1120] hover:border-slate-700 hover:bg-[#0F172A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[15px] font-bold ${active ? 'text-cyan-200' : 'text-white'}`}>
                    {g.nameKo}
                  </span>
                  <span className="shrink-0 rounded bg-slate-900/90 px-2 py-0.5 font-mono text-xs text-slate-300">
                    {totalUnits} 유닛
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">{g.tagline}</p>
                <div className="mt-2 flex items-center justify-between font-mono text-xs text-slate-400">
                  <span>{g.hqCity}</span>
                  <span className="font-semibold text-cyan-300">{g.tickerOrVal}</span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Canvas: Visual Parent -> Branch -> Subsidiaries Org Tree */}
      <div className="space-y-5 lg:col-span-8 xl:col-span-9">
        {/* Parent Hub Node */}
        <div className="relative overflow-hidden rounded-2xl border border-cyan-500/40 bg-gradient-to-br from-[#0D172B] via-[#0B1222] to-[#080D19] p-6 shadow-xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase text-cyan-300">
                  PARENT CONGLOMERATE HUB
                </span>
                <span className="font-mono text-sm font-semibold text-emerald-300">
                  {group.tickerOrVal}
                </span>
              </div>
              <h2 className="mt-2.5 text-2xl font-extrabold text-white sm:text-3xl">
                {group.nameKo}
              </h2>
              <div className="mt-1 text-sm text-slate-300">
                {group.nameEn} · {group.nameZh} · 본사 {group.hqCity}
              </div>
              <p className="mt-3.5 max-w-3xl text-[15px] leading-relaxed text-slate-100">
                {density === 'beginner'
                  ? group.architectureSummaryBeginner
                  : group.architectureSummaryExpert}
              </p>
            </div>
            <button
              onClick={() => onSelectCompany(group.companyId)}
              className="flex shrink-0 items-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
            >
              <Building2 className="h-4 w-4" />
              모기업 상세 도시에
            </button>
          </div>
        </div>

        {/* Visual Connector Line */}
        <div className="flex justify-center">
          <div className="h-5 w-0.5 bg-gradient-to-b from-cyan-500/60 to-slate-700" />
        </div>

        {/* Branches Tree Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {group.branches.map((branch, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-5 shadow-md"
            >
              <div className="mb-3.5 flex items-center gap-2 border-b border-slate-800/80 pb-3">
                <Layers className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-100">
                  {branch.category}
                </h3>
              </div>

              <div className="space-y-3">
                {branch.units.map((unit, uIdx) => {
                  const clickable = Boolean(unit.linkedCompanyId);
                  return (
                    <div
                      key={uIdx}
                      onClick={() => unit.linkedCompanyId && onSelectCompany(unit.linkedCompanyId)}
                      className={`group relative rounded-xl border p-4 transition ${
                        clickable
                          ? 'cursor-pointer border-slate-800 bg-[#0F182D] hover:border-cyan-500/50 hover:bg-[#14203C]'
                          : 'border-slate-800/70 bg-slate-900/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-bold text-white group-hover:text-cyan-200">
                              {unit.nameKo}
                            </span>
                            {clickable && (
                              <ExternalLink className="h-3.5 w-3.5 text-cyan-400 opacity-75 group-hover:opacity-100" />
                            )}
                          </div>
                          <div className="mt-0.5 font-mono text-xs text-slate-400">{unit.nameEn}</div>
                        </div>
                        {unit.status && (
                          <span className="shrink-0 rounded border border-amber-500/35 bg-amber-500/12 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                            {unit.status}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{unit.role}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Tip Banner */}
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-3.5 text-sm text-slate-300">
          <Sparkles className="h-4 w-4 shrink-0 text-cyan-400" />
          <span>
            링크 아이콘(<ExternalLink className="mx-0.5 inline h-3.5 w-3.5 text-cyan-400" />)이 있는 계열사·분사 법인·핵심 지분 카드를 클릭하면 우측 상세 도시에에서 해당 기업의 인물과 투자 관계를 즉시 탐색할 수 있습니다.
          </span>
        </div>
      </div>
    </div>
  );
};
