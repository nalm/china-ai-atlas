export type SectorId =
  | 'bigtech'
  | 'llm'
  | 'physical_robotics'
  | 'physical_auto'
  | 'chips';

export type USCompetitorId =
  | 'openai'
  | 'google'
  | 'anthropic'
  | 'meta'
  | 'nvidia'
  | 'tesla';

export type RegionId =
  | 'beijing'
  | 'hangzhou'
  | 'shanghai'
  | 'shenzhen'
  | 'hefei'
  | 'suzhou'
  | 'guangzhou'
  | 'wuhan'
  | 'other';

export type ListingStatus =
  | 'listed'
  | 'pre-ipo'
  | 'private'
  | 'subsidiary'
  | 'acquired';

export type DensityMode = 'beginner' | 'expert';

export type ThemeMode = 'light' | 'dark';

export type ActiveTab =
  | 'landscape'
  | 'groups'
  | 'investments'
  | 'people'
  | 'comparison'
  | 'regions'
  | 'timeline';

export interface Company {
  id: string;
  nameKo: string;
  nameEn: string;
  nameZh: string;
  sector: SectorId;
  subSector: string;
  founded: number;
  hqCity: string;
  regionId: RegionId;
  listingStatus: ListingStatus;
  ticker?: string;
  valuationDisplay: string;
  valuationUsdB: number; // Estimated USD billion for sorting/sizing
  parentGroupId?: string;
  flagshipProducts: string[];
  usBenchmarks: USCompetitorId[];
  summaryBeginner: string;
  summaryExpert: string;
  keyEvents2025_2026: string[];
  tags: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  major?: string;
  note?: string;
}

export interface CareerItem {
  org: string;
  role: string;
  period?: string;
}

export interface Person {
  id: string;
  nameKo: string;
  nameEn: string;
  nameZh: string;
  role: string;
  companyId: string;
  otherCompanyIds?: string[];
  education: EducationItem[];
  career: CareerItem[];
  almaMaterClusters: string[];
  corporateMafias: string[];
  highlightBeginner: string;
  highlightExpert: string;
}

export interface InvestorEntity {
  id: string;
  nameKo: string;
  nameEn: string;
  nameZh?: string;
  category: 'bigtech' | 'oem' | 'state' | 'vc' | 'ai_startup' | 'global';
  linkedCompanyId?: string;
  strategySummary: string;
}

export interface InvestmentEdge {
  id: string;
  investorId: string;
  targetCompanyId: string;
  roundInfo: string;
  year: string;
  relationshipType: 'equity' | 'lead' | 'subsidiary' | 'spinoff' | 'jv' | 'divested';
  significance: string;
}

export interface GroupUnit {
  nameKo: string;
  nameEn: string;
  role: string;
  status?: string;
  linkedCompanyId?: string;
}

export interface GroupBranch {
  category: string;
  units: GroupUnit[];
}

export interface ConglomerateGroup {
  id: string;
  companyId: string;
  nameKo: string;
  nameEn: string;
  nameZh: string;
  tagline: string;
  hqCity: string;
  tickerOrVal: string;
  architectureSummaryBeginner: string;
  architectureSummaryExpert: string;
  branches: GroupBranch[];
}

export interface USMatchupChallenger {
  companyId: string;
  product: string;
  parityNote: string;
  edge: 'us' | 'parity' | 'china';
}

export interface USMatchupDimension {
  dimension: string;
  usProduct: string;
  usStrength: string;
  chinaChallengers: USMatchupChallenger[];
}

export interface USCompetitorProfile {
  id: USCompetitorId;
  nameKo: string;
  nameEn: string;
  domain: string;
  accentHex: string;
  flagshipStack: string[];
  summaryBeginner: string;
  summaryExpert: string;
  chinaThreatScore: number; // 0-100 intensity meter
  matchups: USMatchupDimension[];
}

export interface TimelineEvent {
  id: string;
  date: string;
  sortDate: string; // YYYY-MM-DD
  category: 'ipo' | 'model' | 'physical_ai' | 'chips' | 'geopolitics' | 'talent';
  title: string;
  summaryBeginner: string;
  summaryExpert: string;
  relatedCompanyIds: string[];
  relatedPeopleIds?: string[];
  impactLevel: 'high' | 'critical';
}

export interface RegionCluster {
  id: RegionId;
  nameKo: string;
  nameEn: string;
  nameZh: string;
  svgX: number;
  svgY: number;
  subtitle: string;
  signatureBadge: string;
  universities: string[];
  strengthsBeginner: string;
  strengthsExpert: string;
}

export const SECTOR_META: Record<
  SectorId,
  {
    labelKo: string;
    shortKo: string;
    hex: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
    dotClass: string;
  }
> = {
  bigtech: {
    labelKo: '빅테크 모그룹',
    shortKo: '빅테크',
    hex: '#0891B2',
    bgClass: 'bg-cyan-50 dark:bg-cyan-500/12',
    textClass: 'text-cyan-800 dark:text-cyan-300',
    borderClass: 'border-cyan-200 dark:border-cyan-500/35',
    dotClass: 'bg-cyan-500 dark:bg-cyan-400',
  },
  llm: {
    labelKo: 'LLM · 생성형 AI',
    shortKo: 'LLM/GenAI',
    hex: '#7C3AED',
    bgClass: 'bg-violet-50 dark:bg-violet-500/12',
    textClass: 'text-violet-800 dark:text-violet-300',
    borderClass: 'border-violet-200 dark:border-violet-500/35',
    dotClass: 'bg-violet-500 dark:bg-violet-400',
  },
  physical_robotics: {
    labelKo: '피지컬 AI · 로봇',
    shortKo: '로봇/임바디드',
    hex: '#D97706',
    bgClass: 'bg-amber-50 dark:bg-amber-500/12',
    textClass: 'text-amber-800 dark:text-amber-300',
    borderClass: 'border-amber-200 dark:border-amber-500/35',
    dotClass: 'bg-amber-500 dark:bg-amber-400',
  },
  physical_auto: {
    labelKo: '자율주행 · 스마트 EV',
    shortKo: '자율주행/EV',
    hex: '#059669',
    bgClass: 'bg-emerald-50 dark:bg-emerald-500/12',
    textClass: 'text-emerald-800 dark:text-emerald-300',
    borderClass: 'border-emerald-200 dark:border-emerald-500/35',
    dotClass: 'bg-emerald-500 dark:bg-emerald-400',
  },
  chips: {
    labelKo: 'AI 반도체 · 인프라',
    shortKo: 'AI 반도체',
    hex: '#E11D48',
    bgClass: 'bg-rose-50 dark:bg-rose-500/12',
    textClass: 'text-rose-800 dark:text-rose-300',
    borderClass: 'border-rose-200 dark:border-rose-500/35',
    dotClass: 'bg-rose-500 dark:bg-rose-400',
  },
};

export const LISTING_META: Record<
  ListingStatus,
  { labelKo: string; badgeClass: string }
> = {
  listed: {
    labelKo: '상장사',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/35',
  },
  'pre-ipo': {
    labelKo: 'IPO 추진',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/35',
  },
  private: {
    labelKo: '비상장',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-500/15 dark:text-slate-300 dark:border-slate-500/35',
  },
  subsidiary: {
    labelKo: '핵심 계열사',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/35',
  },
  acquired: {
    labelKo: '인수/편입',
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/35',
  },
};
