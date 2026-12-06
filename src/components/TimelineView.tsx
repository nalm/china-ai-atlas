import React, { useMemo, useState } from 'react';
import { Clock, Flame, Building2, User } from 'lucide-react';
import { COMPANY_BY_ID, PERSON_BY_ID, TIMELINE_EVENTS } from '../data';
import { DensityMode, TimelineEvent } from '../types/atlas';

interface TimelineViewProps {
  density: DensityMode;
  onSelectCompany: (id: string) => void;
  onSelectPerson: (id: string) => void;
}

const CAT_META: Record<
  TimelineEvent['category'],
  { label: string; badgeClass: string; dotClass: string }
> = {
  ipo: {
    label: 'IPO 러시',
    badgeClass:
      'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
    dotClass: 'bg-emerald-500 dark:bg-emerald-400',
  },
  model: {
    label: '프론티어 모델',
    badgeClass:
      'border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200',
    dotClass: 'bg-violet-500 dark:bg-violet-400',
  },
  physical_ai: {
    label: '피지컬 AI',
    badgeClass:
      'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
    dotClass: 'bg-amber-500 dark:bg-amber-400',
  },
  chips: {
    label: 'AI 반도체',
    badgeClass:
      'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
    dotClass: 'bg-rose-500 dark:bg-rose-400',
  },
  geopolitics: {
    label: '지정학 · 규제',
    badgeClass:
      'border-red-200 bg-red-50 text-red-800 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-200',
    dotClass: 'bg-red-500 dark:bg-red-400',
  },
  talent: {
    label: '인재 대이동',
    badgeClass:
      'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200',
    dotClass: 'bg-cyan-500 dark:bg-cyan-400',
  },
};

export const TimelineView: React.FC<TimelineViewProps> = ({
  density,
  onSelectCompany,
  onSelectPerson,
}) => {
  const [catFilter, setCatFilter] = useState<TimelineEvent['category'] | 'all'>('all');
  const [order, setOrder] = useState<'desc' | 'asc'>('desc');

  const events = useMemo(() => {
    const list = TIMELINE_EVENTS.filter((e) => catFilter === 'all' || e.category === catFilter);
    return [...list].sort((a, b) =>
      order === 'desc'
        ? b.sortDate.localeCompare(a.sortDate)
        : a.sortDate.localeCompare(b.sortDate),
    );
  }, [catFilter, order]);

  return (
    <div className="space-y-5">
      {/* Header & Filter Bar */}
      <div className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between dark:border-slate-800/90 dark:bg-[#0B1120]">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Clock className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
            2024.11 – 2026.12 중국 AI 생태계 대전환 타임라인
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            딥시크 쇼크부터 홍콩·과창판 대규모 IPO 러시, 마누스 AI 인수 불허, 미국→중국 인재 역류까지 핵심 변곡점을 추적합니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCatFilter('all')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
              catFilter === 'all'
                ? 'border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400/60 dark:bg-cyan-500/18 dark:text-cyan-200'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            전체 ({TIMELINE_EVENTS.length})
          </button>
          {(Object.keys(CAT_META) as TimelineEvent['category'][]).map((cat) => {
            const m = CAT_META[cat];
            const active = catFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setCatFilter(active ? 'all' : cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? m.badgeClass
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {m.label}
              </button>
            );
          })}
          <button
            onClick={() => setOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
            className="ml-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 hover:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:text-white"
          >
            {order === 'desc' ? '최신순 ↓' : '시간순 ↑'}
          </button>
        </div>
      </div>

      {/* Vertical Strategic Feed */}
      <div className="relative ml-3 space-y-5 border-l-2 border-slate-300 pl-6 sm:ml-6 sm:pl-8 dark:border-slate-800">
        {events.map((ev) => {
          const cm = CAT_META[ev.category];
          return (
            <article
              key={ev.id}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#0B1120] dark:hover:border-slate-700"
            >
              {/* Timeline Node Dot */}
              <span
                className={`absolute -left-[33px] top-7 h-4 w-4 rounded-full border-[3px] border-[#F8FAFC] sm:-left-[41px] dark:border-[#060A13] ${cm.dotClass}`}
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-slate-100 px-3 py-0.5 font-mono text-sm font-bold text-cyan-800 dark:bg-slate-900 dark:text-cyan-300">
                  {ev.date}
                </span>
                <span className={`rounded border px-2.5 py-0.5 text-xs font-semibold ${cm.badgeClass}`}>
                  {cm.label}
                </span>
                {ev.impactLevel === 'critical' && (
                  <span className="flex items-center gap-1 rounded border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200">
                    <Flame className="h-3.5 w-3.5" />
                    핵심 변곡점
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                {ev.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                {density === 'beginner' ? ev.summaryBeginner : ev.summaryExpert}
              </p>

              {/* Related Companies & People Chips */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3.5 dark:border-slate-800/70">
                {ev.relatedCompanyIds.map((cid) => {
                  const comp = COMPANY_BY_ID[cid];
                  if (!comp) return null;
                  return (
                    <button
                      key={cid}
                      onClick={() => onSelectCompany(cid)}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:border-cyan-500 hover:bg-cyan-50/50 hover:text-cyan-800 sm:text-sm dark:border-slate-700/90 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:border-cyan-500/50 dark:hover:text-cyan-200"
                    >
                      <Building2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                      {comp.nameKo}
                    </button>
                  );
                })}
                {ev.relatedPeopleIds?.map((pid) => {
                  const person = PERSON_BY_ID[pid];
                  if (!person) return null;
                  return (
                    <button
                      key={pid}
                      onClick={() => onSelectPerson(pid)}
                      className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 transition hover:bg-amber-100 sm:text-sm dark:border-amber-500/35 dark:bg-amber-500/12 dark:text-amber-200 dark:hover:bg-amber-500/20"
                    >
                      <User className="h-3.5 w-3.5" />
                      {person.nameKo}
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
