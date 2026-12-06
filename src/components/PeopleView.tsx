import React, { useMemo, useState } from 'react';
import { GraduationCap, Briefcase, Building2, Search, RotateCcw } from 'lucide-react';
import { COMPANY_BY_ID, PEOPLE } from '../data';
import { DensityMode, SECTOR_META } from '../types/atlas';

interface PeopleViewProps {
  density: DensityMode;
  onSelectPerson: (id: string) => void;
  onSelectCompany: (id: string) => void;
}

const UNIVERSITY_CLUSTERS = [
  '칭화대',
  '칭화 야오반',
  '저장대',
  '중국과기대(USTC)',
  '베이징대',
  '하얼빈공대(HIT)',
  '상하이교통대',
  'HKUST',
  '해외 명문대',
];

const CORPORATE_MAFIAS = [
  'MSRA',
  '바이두 IDL/자율주행',
  '화웨이 천재소년/BU',
  'NVIDIA/AMD GPU 마피아',
  '미국 빅테크(OpenAI/Google/Meta)',
  'HKUST/DJI 하드웨어',
  '알리바바/텐센트/바이트댄스',
];

export const PeopleView: React.FC<PeopleViewProps> = ({
  density,
  onSelectPerson,
  onSelectCompany,
}) => {
  const [selectedUni, setSelectedUni] = useState<string | null>(null);
  const [selectedMafia, setSelectedMafia] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PEOPLE.filter((p) => {
      if (selectedUni && !p.almaMaterClusters.includes(selectedUni)) return false;
      if (selectedMafia && !p.corporateMafias.includes(selectedMafia)) return false;
      if (q) {
        const comp = COMPANY_BY_ID[p.companyId];
        const hay = [
          p.nameKo,
          p.nameEn,
          p.nameZh,
          p.role,
          comp?.nameKo ?? '',
          ...p.education.map((e) => `${e.school} ${e.major ?? ''}`),
          ...p.career.map((c) => `${c.org} ${c.role}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedUni, selectedMafia, query]);

  const uniStats = useMemo(
    () =>
      UNIVERSITY_CLUSTERS.map((u) => ({
        name: u,
        count: PEOPLE.filter((p) => p.almaMaterClusters.includes(u)).length,
      })).sort((a, b) => b.count - a.count),
    [],
  );

  return (
    <div className="space-y-5">
      {/* Filter Dashboard */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* University Clusters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 dark:border-slate-800/90 dark:bg-[#0B1120]">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              <GraduationCap className="h-4 w-4" />
              출신 대학 클러스터 (학벌 계보)
            </h2>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">클릭 시 필터링</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {uniStats.map((u) => {
              const active = selectedUni === u.name;
              return (
                <button
                  key={u.name}
                  onClick={() => setSelectedUni(active ? null : u.name)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                    active
                      ? 'border-violet-400 bg-violet-50 font-bold text-violet-900 dark:border-violet-400/60 dark:bg-violet-500/20 dark:text-violet-100'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-violet-500/40 dark:hover:text-white'
                  }`}
                >
                  <span>{u.name}</span>
                  <span className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-violet-700 ring-1 ring-slate-200 dark:bg-slate-950/70 dark:text-violet-300 dark:ring-0">
                    {u.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Corporate Mafias */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 dark:border-slate-800/90 dark:bg-[#0B1120]">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Briefcase className="h-4 w-4" />
              기업 사관학교 (전직 인맥 · Mafia)
            </h2>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">중복 조합 가능</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CORPORATE_MAFIAS.map((m) => {
              const count = PEOPLE.filter((p) => p.corporateMafias.includes(m)).length;
              const active = selectedMafia === m;
              return (
                <button
                  key={m}
                  onClick={() => setSelectedMafia(active ? null : m)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                    active
                      ? 'border-amber-400 bg-amber-50 font-bold text-amber-900 dark:border-amber-400/60 dark:bg-amber-500/20 dark:text-amber-100'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-amber-500/40 dark:hover:text-white'
                  }`}
                >
                  <span>{m}</span>
                  <span className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-amber-700 ring-1 ring-slate-200 dark:bg-slate-950/70 dark:text-amber-300 dark:ring-0">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs dark:border-slate-800/80 dark:bg-[#0B1120]">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="인물명, 대학(스탠퍼드, CMU, KAIST), 전직(OpenAI, MSRA)..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500 focus:bg-white dark:border-slate-700/90 dark:bg-slate-950/90 dark:text-white dark:focus:border-cyan-500/60"
          />
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span>
            표시 인물:{' '}
            <strong className="font-mono text-cyan-700 dark:text-cyan-300">{filtered.length}</strong> /{' '}
            {PEOPLE.length}명
          </span>
          {(selectedUni || selectedMafia || query) && (
            <button
              onClick={() => {
                setSelectedUni(null);
                setSelectedMafia(null);
                setQuery('');
              }}
              className="flex items-center gap-1 font-semibold text-amber-700 hover:underline dark:text-amber-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              초기화
            </button>
          )}
        </div>
      </div>

      {/* People Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((person) => {
          const company = COMPANY_BY_ID[person.companyId];
          const sm = company ? SECTOR_META[company.sector] : null;
          return (
            <div
              key={person.id}
              onClick={() => onSelectPerson(person.id)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md dark:border-slate-800/90 dark:bg-[#0B1120] dark:hover:border-cyan-500/50 dark:hover:bg-[#10192F]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-200">
                        {person.nameKo}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {person.nameZh}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                      {person.role}
                    </p>
                  </div>
                  {company && sm && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCompany(company.id);
                      }}
                      className={`flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition hover:brightness-95 dark:hover:brightness-125 ${sm.bgClass} ${sm.textClass} ${sm.borderClass}`}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                      {company.nameKo.split(' ')[0]}
                    </button>
                  )}
                </div>

                {/* Education & Career Compact Timeline */}
                <div className="mt-3.5 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-800/80 dark:bg-slate-950/60">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                    <div className="space-y-1 text-[13.5px] text-slate-800 dark:text-slate-100">
                      {person.education.map((edu, i) => (
                        <div key={i} className="leading-snug">
                          <span className="font-semibold">{edu.school}</span>{' '}
                          <span className="text-slate-600 dark:text-slate-300">
                            {edu.degree}
                            {edu.major ? ` (${edu.major})` : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 border-t border-slate-200 pt-2.5 dark:border-slate-800/70">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div className="space-y-1 text-[13px] text-slate-700 dark:text-slate-200">
                      {person.career.slice(0, density === 'expert' ? 4 : 2).map((car, i) => (
                        <div key={i} className="leading-snug">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {car.org}
                          </span>{' '}
                          — <span className="text-slate-600 dark:text-slate-300">{car.role}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {density === 'beginner' ? person.highlightBeginner : person.highlightExpert}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800/80">
                {person.almaMaterClusters.map((u) => (
                  <span
                    key={u}
                    className="rounded bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-800 ring-1 ring-violet-200/80 dark:bg-violet-500/15 dark:text-violet-200 dark:ring-0"
                  >
                    {u}
                  </span>
                ))}
                {person.corporateMafias.map((m) => (
                  <span
                    key={m}
                    className="rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-500/15 dark:text-amber-200 dark:ring-0"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
