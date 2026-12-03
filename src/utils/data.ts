import brandsRaw from '../data/brands.json';
import plansRaw from '../data/plans.json';
import historicalPlansRaw from '../data/historical-plans.json';
import clientsRaw from '../data/clients.json';
import protocolsRaw from '../data/protocols.json';
import routesRaw from '../data/routes.json';
import conflictsRaw from '../data/conflicts.json';

export type Brand = (typeof brandsRaw)[number];
export type Plan = (typeof plansRaw)[number];
export type HistoricalPlan = (typeof historicalPlansRaw)[number];
export type ClientApp = (typeof clientsRaw)[number];
export type ProtocolInfo = (typeof protocolsRaw)[number];
export type RouteInfo = (typeof routesRaw)[number];
export type ConflictRecord = (typeof conflictsRaw)[number];

export const brands: Brand[] = brandsRaw;
export const plans: Plan[] = plansRaw;
export const historicalPlans: HistoricalPlan[] = historicalPlansRaw;
export const clients: ClientApp[] = clientsRaw;
export const protocols: ProtocolInfo[] = protocolsRaw;
export const routes: RouteInfo[] = routesRaw;
export const conflicts: ConflictRecord[] = conflictsRaw;

export function getCommercialBrands(): Brand[] {
  return brands
    .filter((b) => b.displayOrder !== null)
    .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function getPlansByBrand(slug: string): Plan[] {
  return plans.filter((p) => p.brandSlug === slug);
}

export function getHistoricalPlansByBrand(slug: string): HistoricalPlan[] {
  return historicalPlans.filter((p) => p.brandSlug === slug);
}

export function getConflictsByBrand(slug: string): ConflictRecord[] {
  return conflicts.filter((c) => c.brandSlug === slug);
}

export function getClientsByPlatform(platform: string): ClientApp[] {
  return clients.filter((c) => c.platforms.includes(platform));
}

export function getClientBySlug(slug: string): ClientApp | undefined {
  return clients.find((c) => c.slug === slug);
}
