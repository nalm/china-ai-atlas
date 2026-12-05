import { BIGTECH_AND_LLM_COMPANIES } from './companies_bigtech_llm';
import { PHYSICAL_AI_COMPANIES } from './companies_physical_ai';
import { CHIP_AND_INFRA_COMPANIES } from './companies_chips';
import { PEOPLE } from './people';
import { INVESTOR_ENTITIES, INVESTMENT_EDGES } from './investments';
import { CONGLOMERATE_GROUPS } from './conglomerates';
import { US_COMPETITORS } from './us_comparison';
import { TIMELINE_EVENTS } from './timeline';
import { REGION_CLUSTERS } from './regions';
import { Company, InvestorEntity, Person } from '../types/atlas';

export const ALL_COMPANIES: Company[] = [
  ...BIGTECH_AND_LLM_COMPANIES,
  ...PHYSICAL_AI_COMPANIES,
  ...CHIP_AND_INFRA_COMPANIES,
];

export const COMPANY_BY_ID: Record<string, Company> = Object.fromEntries(
  ALL_COMPANIES.map((c) => [c.id, c]),
);

export const PERSON_BY_ID: Record<string, Person> = Object.fromEntries(
  PEOPLE.map((p) => [p.id, p]),
);

export const INVESTOR_BY_ID: Record<string, InvestorEntity> = Object.fromEntries(
  INVESTOR_ENTITIES.map((inv) => [inv.id, inv]),
);

export function getPeopleForCompany(companyId: string): Person[] {
  return PEOPLE.filter(
    (p) => p.companyId === companyId || p.otherCompanyIds?.includes(companyId),
  );
}

export function getInvestorsForCompany(companyId: string) {
  return INVESTMENT_EDGES.filter((e) => e.targetCompanyId === companyId).map((edge) => ({
    edge,
    investor: INVESTOR_BY_ID[edge.investorId],
  }));
}

export function getPortfolioForCompany(companyId: string) {
  // Match investor entities linked to this companyId
  const matchingInvestorIds = INVESTOR_ENTITIES.filter(
    (inv) => inv.linkedCompanyId === companyId || inv.id === companyId,
  ).map((inv) => inv.id);

  return INVESTMENT_EDGES.filter((e) => matchingInvestorIds.includes(e.investorId)).map((edge) => ({
    edge,
    target: COMPANY_BY_ID[edge.targetCompanyId],
  })).filter((x) => Boolean(x.target));
}

export {
  PEOPLE,
  INVESTOR_ENTITIES,
  INVESTMENT_EDGES,
  CONGLOMERATE_GROUPS,
  US_COMPETITORS,
  TIMELINE_EVENTS,
  REGION_CLUSTERS,
};
