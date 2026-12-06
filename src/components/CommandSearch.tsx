import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, Building2, User, ArrowRight } from 'lucide-react';
import { ALL_COMPANIES, PEOPLE } from '../data';
import { SECTOR_META } from '../types/atlas';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  onSelectCompany: (companyId: string) => void;
  onSelectPerson: (personId: string) => void;
}

export const CommandSearch: React.FC<CommandSearchProps> = ({
  open,
  onClose,
  onSelectCompany,
  onSelectPerson,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        companies: ALL_COMPANIES.slice(0, 8),
        people: PEOPLE.slice(0, 6),
      };
    }

    const companies = ALL_COMPANIES.filter(
      (c) =>
        c.nameKo.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.nameZh.toLowerCase().includes(q) ||
        c.subSector.toLowerCase().includes(q) ||
        c.hqCity.toLowerCase().includes(q) ||
        c.flagshipProducts.some((p) => p.toLowerCase().includes(q)) ||
        c.tags.some((t) => t.toLowerCase().includes(q)) ||
        (c.ticker && c.ticker.toLowerCase().includes(q)),
    ).slice(0, 12);

    const people = PEOPLE.filter(
      (p) =>
        p.nameKo.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.nameZh.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.education.some((e) => e.school.toLowerCase().includes(q)) ||
        p.career.some((c) => c.org.toLowerCase().includes(q)) ||
        p.almaMaterClusters.some((a) => a.toLowerCase().includes(q)) ||
        p.corporateMafias.some((m) => m.toLowerCase().includes(q)),
    ).slice(0, 10);

    return { companies, people };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-16 backdrop-blur-sm dark:bg-black/75"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/90 dark:bg-[#0B1120] dark:shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <Search className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="기업명(딥시크, 유니트리), 티커(2513.HK), 제품(Qwen), 인물(량원펑), 대학(칭화대)..."
            className="w-full bg-transparent text-base text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto p-3.5">
          {results.companies.length === 0 && results.people.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-300">
              검색 결과가 없습니다. 다른 키워드(예: 항저우, 6소룡, 칭화, 화웨이, VLA)를 입력해 보세요.
            </div>
          ) : (
            <div className="space-y-4">
              {results.companies.length > 0 && (
                <div>
                  <div className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    기업 · 계열사 ({results.companies.length})
                  </div>
                  <div className="space-y-1">
                    {results.companies.map((c) => {
                      const sm = SECTOR_META[c.sector];
                      return (
                        <button
                          key={c.id}
                          onClick={() => {
                            onSelectCompany(c.id);
                            onClose();
                          }}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800/80"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Building2 className={`h-4 w-4 shrink-0 ${sm.textClass}`} />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                                  {c.nameKo}
                                </span>
                                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                                  {c.nameEn}
                                </span>
                              </div>
                              <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                                {c.subSector} · {c.hqCity}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span
                              className={`rounded border px-2 py-0.5 text-xs font-medium ${sm.bgClass} ${sm.textClass} ${sm.borderClass}`}
                            >
                              {sm.shortKo}
                            </span>
                            <ArrowRight className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.people.length > 0 && (
                <div>
                  <div className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    핵심 인물 ({results.people.length})
                  </div>
                  <div className="space-y-1">
                    {results.people.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onSelectPerson(p.id);
                          onClose();
                        }}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800/80"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <User className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-slate-900 dark:text-white">
                                {p.nameKo}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                {p.nameZh}
                              </span>
                            </div>
                            <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                              {p.role}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
