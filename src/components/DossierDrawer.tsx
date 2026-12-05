import React from 'react';
import {
  X,
  ArrowLeft,
  Building2,
  MapPin,
  Calendar,
  TrendingUp,
  Cpu,
  Users,
  Briefcase,
  GraduationCap,
  Link2,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import {
  COMPANY_BY_ID,
  PERSON_BY_ID,
  getInvestorsForCompany,
  getPeopleForCompany,
  getPortfolioForCompany,
  ALL_COMPANIES,
} from '../data';
import { DensityMode, LISTING_META, SECTOR_META } from '../types/atlas';

export type DossierTarget =
  | { type: 'company'; id: string }
  | { type: 'person'; id: string }
  | null;

interface DossierDrawerProps {
  target: DossierTarget;
  canGoBack: boolean;
  density: DensityMode;
  onClose: () => void;
  onBack: () => void;
  onSelectCompany: (id: string) => void;
  onSelectPerson: (id: string) => void;
}

export const DossierDrawer: React.FC<DossierDrawerProps> = ({
  target,
  canGoBack,
  density,
  onClose,
  onBack,
  onSelectCompany,
  onSelectPerson,
}) => {
  if (!target) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        className="relative flex h-full w-full max-w-[720px] flex-col border-l border-slate-800 bg-[#080D1A] shadow-2xl shadow-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0B1224] px-6 py-4">
          <div className="flex items-center gap-2.5">
            {canGoBack && (
              <button
                onClick={onBack}
                aria-label="이전 도시에로 돌아가기"
                className="flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-cyan-500/40 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                이전
              </button>
            )}
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
              {target.type === 'company' ? 'COMPANY INTELLIGENCE DOSSIER' : 'EXECUTIVE & TALENT PROFILE'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            aria-label="닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {target.type === 'company' ? (
            <CompanyDossierContent
              companyId={target.id}
              density={density}
              onSelectCompany={onSelectCompany}
              onSelectPerson={onSelectPerson}
            />
          ) : (
            <PersonDossierContent
              personId={target.id}
              density={density}
              onSelectCompany={onSelectCompany}
            />
          )}
        </div>
      </aside>
    </div>
  );
};

const CompanyDossierContent: React.FC<{
  companyId: string;
  density: DensityMode;
  onSelectCompany: (id: string) => void;
  onSelectPerson: (id: string) => void;
}> = ({ companyId, density, onSelectCompany, onSelectPerson }) => {
  const company = COMPANY_BY_ID[companyId];
  if (!company) return <div className="text-sm text-slate-300">기업 정보를 찾을 수 없습니다.</div>;

  const sm = SECTOR_META[company.sector];
  const lm = LISTING_META[company.listingStatus];
  const people = getPeopleForCompany(company.id);
  const investors = getInvestorsForCompany(company.id);
  const portfolio = getPortfolioForCompany(company.id);
  const parentCompany = company.parentGroupId ? COMPANY_BY_ID[company.parentGroupId] : undefined;
  const childCompanies = ALL_COMPANIES.filter((c) => c.parentGroupId === company.id);

  return (
    <div className="space-y-6">
      {/* Header Title Block */}
      <div>
        <div className="mb-2.5 flex flex-wrap items-center gap-2">
          <span className={`rounded border px-2.5 py-0.5 text-xs font-semibold ${sm.bgClass} ${sm.textClass} ${sm.borderClass}`}>
            {sm.labelKo}
          </span>
          <span className={`rounded border px-2.5 py-0.5 text-xs font-semibold ${lm.badgeClass}`}>
            {lm.labelKo}
          </span>
          {company.ticker && (
            <span className="rounded border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300">
              {company.ticker}
            </span>
          )}
        </div>
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{company.nameKo}</h2>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-300">
          <span className="font-mono">{company.nameEn}</span>
          <span>·</span>
          <span>{company.nameZh}</span>
        </div>
        <p className="mt-2 text-sm font-semibold text-cyan-300">{company.subSector}</p>
      </div>

      {/* Telemetry Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <TrendingUp className="h-4 w-4 text-cyan-400" />
            가치 / 시총
          </div>
          <div className="mt-1.5 font-mono text-sm font-bold text-white">
            {company.valuationDisplay}
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <MapPin className="h-4 w-4 text-amber-400" />
            본사 거점
          </div>
          <div className="mt-1.5 text-sm font-bold text-white">{company.hqCity}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar className="h-4 w-4 text-violet-400" />
            설립연도
          </div>
          <div className="mt-1.5 font-mono text-sm font-bold text-white">{company.founded}년</div>
        </div>
      </div>

      {/* Summary Box */}
      <div className="rounded-xl border border-slate-800 bg-[#0D1528] p-5">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-slate-100">
            {density === 'beginner' ? '입문 핵심 요약' : '전략 · 기술 심층 브리핑'}
          </span>
          <span className="rounded bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
            {density === 'beginner' ? '쉽게 보기' : '전문가 분석'}
          </span>
        </div>
        <p className="text-[15px] leading-relaxed text-slate-100">
          {density === 'beginner' ? company.summaryBeginner : company.summaryExpert}
        </p>
        {density === 'expert' && (
          <p className="mt-3 border-t border-slate-800 pt-3 text-sm leading-relaxed text-slate-300">
            <strong className="text-slate-100">한줄 요약:</strong> {company.summaryBeginner}
          </p>
        )}
      </div>

      {/* Parent & Subsidiaries */}
      {(parentCompany || childCompanies.length > 0) && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
            <Building2 className="h-4 w-4 text-cyan-400" />
            모그룹 · 계열사 관계
          </h3>
          <div className="space-y-3">
            {parentCompany && (
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                <div>
                  <span className="text-xs text-slate-400">모그룹 / 모회사</span>
                  <div className="text-base font-bold text-white">{parentCompany.nameKo}</div>
                </div>
                <button
                  onClick={() => onSelectCompany(parentCompany.id)}
                  className="flex items-center gap-1.5 rounded-md border border-cyan-500/35 bg-cyan-500/12 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20"
                >
                  열기 <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
            {childCompanies.length > 0 && (
              <div>
                <div className="mb-2 text-xs text-slate-400">주요 연결 자회사 · 분사 법인</div>
                <div className="flex flex-wrap gap-2">
                  {childCompanies.map((ch) => (
                    <button
                      key={ch.id}
                      onClick={() => onSelectCompany(ch.id)}
                      className="rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-500/50 hover:text-cyan-200"
                    >
                      {ch.nameKo}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Flagship Products & US Benchmarks */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold text-slate-200">
            <Cpu className="h-4 w-4 text-violet-400" />
            핵심 제품 · 모델 · 기술
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {company.flagshipProducts.map((prod) => (
              <span
                key={prod}
                className="rounded-md border border-slate-700/80 bg-slate-800/90 px-2.5 py-1 text-xs font-medium text-slate-100"
              >
                {prod}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold text-slate-200">
            <ShieldAlert className="h-4 w-4 text-rose-400" />
            미국 대응 경쟁 진영
          </h3>
          <div className="flex flex-wrap gap-2">
            {company.usBenchmarks.map((us) => (
              <span
                key={us}
                className="rounded-md border border-rose-500/35 bg-rose-500/12 px-2.5 py-1 font-mono text-xs font-bold uppercase text-rose-200"
              >
                vs {us}
              </span>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {company.tags.map((t) => (
              <span
                key={t}
                className="rounded bg-slate-800/90 px-2 py-0.5 text-xs text-slate-300"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2025-2026 Key Developments */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-amber-300">
          2025–2026 주요 변곡점 & 최신 동향
        </h3>
        <ul className="space-y-2.5">
          {company.keyEvents2025_2026.map((ev, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>{ev}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Key People */}
      {people.length > 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
            <Users className="h-4 w-4 text-amber-400" />
            핵심 인물 (학력 · 경력 보기)
          </h3>
          <div className="space-y-2.5">
            {people.map((person) => (
              <button
                key={person.id}
                onClick={() => onSelectPerson(person.id)}
                className="flex w-full items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-left transition hover:border-amber-500/40 hover:bg-slate-900"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white">{person.nameKo}</span>
                    <span className="text-xs text-slate-400">{person.nameZh}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-cyan-300">{person.role}</p>
                  <p className="mt-1 text-xs text-slate-300">
                    {person.education.map((e) => e.school).join(' · ')}
                  </p>
                </div>
                <span className="shrink-0 rounded border border-amber-500/35 bg-amber-500/12 px-2.5 py-1 text-xs font-semibold text-amber-200">
                  프로필 →
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Investors (Inbound) */}
      {investors.length > 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
            <Link2 className="h-4 w-4 text-emerald-400" />
            주요 전략 투자자 ({investors.length})
          </h3>
          <div className="space-y-2.5">
            {investors.map(({ edge, investor }) => (
              <div
                key={edge.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    {investor?.linkedCompanyId ? (
                      <button
                        onClick={() => onSelectCompany(investor.linkedCompanyId!)}
                        className="text-sm font-bold text-emerald-300 hover:underline"
                      >
                        {investor.nameKo}
                      </button>
                    ) : (
                      <span className="text-sm font-bold text-emerald-300">
                        {investor?.nameKo ?? edge.investorId}
                      </span>
                    )}
                    <span className="font-mono text-xs text-slate-400">{edge.year}</span>
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-200">{edge.roundInfo}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{edge.significance}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Portfolio (Outbound Investments) */}
      {portfolio.length > 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
            <Link2 className="h-4 w-4 text-cyan-400" />
            이 기업이 투자한 AI 생태계 기업 ({portfolio.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {portfolio.map(({ edge, target }) => (
              <button
                key={edge.id}
                onClick={() => onSelectCompany(target.id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                  edge.relationshipType === 'divested'
                    ? 'border-slate-700 bg-slate-900/50 text-slate-400 line-through hover:border-slate-500'
                    : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-100 hover:border-cyan-400/60 hover:bg-cyan-500/20'
                }`}
              >
                <div className="text-sm font-bold">{target.nameKo}</div>
                <div className="text-xs text-slate-300">{edge.year} · {edge.roundInfo}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const PersonDossierContent: React.FC<{
  personId: string;
  density: DensityMode;
  onSelectCompany: (id: string) => void;
}> = ({ personId, density, onSelectCompany }) => {
  const person = PERSON_BY_ID[personId];
  if (!person) return <div className="text-sm text-slate-300">인물 정보를 찾을 수 없습니다.</div>;

  const mainCompany = COMPANY_BY_ID[person.companyId];
  const otherCompanies = (person.otherCompanyIds ?? [])
    .map((id) => COMPANY_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2.5 flex flex-wrap gap-2">
          {person.almaMaterClusters.map((cluster) => (
            <span
              key={cluster}
              className="rounded border border-violet-500/35 bg-violet-500/15 px-2.5 py-0.5 text-xs font-semibold text-violet-200"
            >
              🎓 {cluster}
            </span>
          ))}
          {person.corporateMafias.map((mafia) => (
            <span
              key={mafia}
              className="rounded border border-amber-500/35 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-200"
            >
              🏛️ {mafia}
            </span>
          ))}
        </div>

        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{person.nameKo}</h2>
        <div className="mt-1 flex items-center gap-2 text-sm text-slate-300">
          <span className="font-mono">{person.nameEn}</span>
          <span>·</span>
          <span>{person.nameZh}</span>
        </div>
        <p className="mt-2 text-base font-semibold text-cyan-300">{person.role}</p>
      </div>

      {/* Highlight */}
      <div className="rounded-xl border border-slate-800 bg-[#0D1528] p-5">
        <div className="mb-2 text-xs font-bold text-slate-300">
          {density === 'beginner' ? '핵심 인물 요약' : '전략적 위상 · 심층 평가'}
        </div>
        <p className="text-[15px] leading-relaxed text-slate-100">
          {density === 'beginner' ? person.highlightBeginner : person.highlightExpert}
        </p>
      </div>

      {/* Associated Companies */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
          <Building2 className="h-4 w-4 text-cyan-400" />
          소속 및 연관 기업
        </h3>
        <div className="flex flex-wrap gap-2">
          {mainCompany && (
            <button
              onClick={() => onSelectCompany(mainCompany.id)}
              className="flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-sm font-bold text-cyan-100 hover:bg-cyan-500/25"
            >
              <span>{mainCompany.nameKo}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          )}
          {otherCompanies.map((c) => (
            <button
              key={c.id}
              onClick={() => onSelectCompany(c.id)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-sm text-slate-200 hover:border-cyan-500/40 hover:text-white"
            >
              <span>{c.nameKo}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>

      {/* Education Timeline */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h3 className="mb-3.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
          <GraduationCap className="h-4 w-4 text-violet-400" />
          학력 (Education)
        </h3>
        <div className="space-y-3.5 border-l-2 border-violet-500/35 pl-4">
          {person.education.map((edu, idx) => (
            <div key={idx} className="relative">
              <span className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full border-2 border-[#080D1A] bg-violet-400" />
              <div className="text-base font-bold text-white">{edu.school}</div>
              <div className="text-sm text-violet-200">
                {edu.degree}
                {edu.major ? ` · ${edu.major}` : ''}
              </div>
              {edu.note && <div className="mt-0.5 text-xs text-slate-300">{edu.note}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Career Timeline */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h3 className="mb-3.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
          <Briefcase className="h-4 w-4 text-amber-400" />
          주요 경력 (Career Path)
        </h3>
        <div className="space-y-3.5 border-l-2 border-amber-500/35 pl-4">
          {person.career.map((car, idx) => (
            <div key={idx} className="relative">
              <span className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full border-2 border-[#080D1A] bg-amber-400" />
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-white">{car.org}</span>
                {car.period && (
                  <span className="font-mono text-xs text-slate-300">{car.period}</span>
                )}
              </div>
              <div className="mt-0.5 text-sm text-slate-200">{car.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
