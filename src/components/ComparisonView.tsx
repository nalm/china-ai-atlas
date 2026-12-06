import React, { useState } from 'react';
import { Swords, ExternalLink, Shield, Flame, Scale } from 'lucide-react';
import { COMPANY_BY_ID, US_COMPETITORS } from '../data';
import { DensityMode, SECTOR_META, USCompetitorId } from '../types/atlas';

interface ComparisonViewProps {
  density: DensityMode;
  onSelectCompany: (id: string) => void;
}

const EDGE_BADGE = {
  us: {
    label: '미국 우위',
    cls: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-200',
  },
  parity: {
    label: '근접 경합',
    cls: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  },
  china: {
    label: '중국 강세 / 가성비 우위',
    cls: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  },
};

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  density,
  onSelectCompany,
}) => {
  const [selectedUsId, setSelectedUsId] = useState<USCompetitorId>('openai');
  const current =
    US_COMPETITORS.find((u) => u.id === selectedUsId) ?? US_COMPETITORS[0];

  return (
    <div className="space-y-6">
      {/* US Big Tech Selector Strip */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
        {US_COMPETITORS.map((us) => {
          const active = us.id === current.id;
          return (
            <button
              key={us.id}
              onClick={() => setSelectedUsId(us.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-cyan-500 bg-cyan-50/70 shadow-sm dark:border-cyan-400/70 dark:bg-[#101C34] dark:shadow-[0_0_24px_rgba(6,182,212,0.16)]'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800/90 dark:bg-[#0B1120] dark:hover:border-slate-700 dark:hover:bg-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: us.accentHex }}
                />
                <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
                  추격 {us.chinaThreatScore}
                </span>
              </div>
              <div className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                {us.nameKo}
              </div>
              <div className="mt-1 line-clamp-1 text-xs text-slate-600 dark:text-slate-300">
                {us.domain}
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${us.chinaThreatScore}%`,
                    backgroundColor: us.accentHex,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* War Room Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-slate-50/70 to-rose-50/40 p-6 shadow-sm dark:border-slate-800 dark:from-[#0C1428] dark:via-[#0B1120] dark:to-[#131126] dark:shadow-xl">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-700 dark:text-rose-400">
              <Swords className="h-4 w-4" />
              US vs CHINA 1:1 STRATEGIC MATCHUP WAR ROOM
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              {current.nameKo}{' '}
              <span className="text-lg font-medium text-slate-500 dark:text-slate-300">
                vs 중국 핵심 대항마 진영
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-100">
              {density === 'beginner' ? current.summaryBeginner : current.summaryExpert}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {current.flagshipStack.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs lg:w-60 dark:border-slate-800 dark:bg-slate-950/75">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Flame className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              중국 진영 경쟁 강도
            </div>
            <div className="mt-1.5 font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
              {current.chinaThreatScore}
              <span className="text-base font-normal text-slate-400">/100</span>
            </div>
            <div className="mt-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
              {current.chinaThreatScore >= 90
                ? '초근접 / 일부 영역 역전'
                : current.chinaThreatScore >= 80
                ? '전방위 맹추격 · 가격 파괴'
                : '공정 제약 속 총력 자립전'}
            </div>
          </div>
        </div>
      </div>

      {/* Dimension-by-Dimension 1:1 Matchups */}
      <div className="space-y-5">
        {current.matchups.map((m, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800/90 dark:bg-[#0B1120]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  전선 {idx + 1}. {m.dimension}
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                중국 대항마 {m.chinaChallengers.length}개 진영
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0 dark:divide-slate-800">
              {/* Left: US Benchmark */}
              <div className="bg-slate-50/70 p-5 lg:col-span-4 dark:bg-slate-950/40">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                  <Shield className="h-4 w-4" />
                  미국 기준점 ({current.nameEn})
                </div>
                <div className="mt-2.5 text-xl font-bold text-slate-900 dark:text-white">
                  {m.usProduct}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {m.usStrength}
                </p>
              </div>

              {/* Right: China Challengers */}
              <div className="grid grid-cols-1 gap-3.5 p-5 sm:grid-cols-2 lg:col-span-8">
                {m.chinaChallengers.map((ch) => {
                  const comp = COMPANY_BY_ID[ch.companyId];
                  const sm = comp ? SECTOR_META[comp.sector] : null;
                  const edgeMeta = EDGE_BADGE[ch.edge];
                  return (
                    <button
                      key={ch.companyId + ch.product}
                      onClick={() => onSelectCompany(ch.companyId)}
                      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/75 p-4 text-left transition hover:border-cyan-500 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-[#0F182D] dark:hover:border-cyan-500/50 dark:hover:bg-[#14203C]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 text-base font-bold text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-200">
                            {comp?.nameKo ?? ch.companyId}
                            <ExternalLink className="h-3.5 w-3.5 text-cyan-600 opacity-75 dark:text-cyan-400" />
                          </span>
                          <span
                            className={`shrink-0 rounded border px-2 py-0.5 text-xs font-semibold ${edgeMeta.cls}`}
                          >
                            {edgeMeta.label}
                          </span>
                        </div>
                        <div className="mt-1.5 font-mono text-[13px] font-semibold text-cyan-700 dark:text-cyan-300">
                          {ch.product}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                          {ch.parityNote}
                        </p>
                      </div>

                      {comp && sm && (
                        <div className="mt-3.5 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs dark:border-slate-800/80">
                          <span className={`font-semibold ${sm.textClass}`}>{sm.shortKo}</span>
                          <span className="font-mono text-slate-600 dark:text-slate-300">
                            {comp.valuationDisplay}
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
