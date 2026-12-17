import { ServiceEntry } from '../types';

const TRANSPORT_ACTIVITIES = new Set(['motorista de aplicativo', 'motoboy/entregador']);

// Limites MEI por ano-calendário: 2026 (LC 123/2006), 2027 e 2028 (LC 238/2026).
// Para nanoempreendedor, a referência legal é inferior a 50% do limite MEI.
const MEI_STARTUP_MONTHLY_LIMITS: Record<number, number> = {
  2026: 6750,
  2027: 9166.67,
  2028: 11666.67,
};

const MEI_ANNUAL_LIMITS: Record<number, number> = {
  2026: 81000,
  2027: 110000,
  2028: 140000,
};

export function getNanoEntrepreneurAnnualLimit(fiscalYear: number): number | null {
  const meiLimit = MEI_ANNUAL_LIMITS[fiscalYear];
  return meiLimit == null ? null : meiLimit / 2;
}

export function getConsideredRevenue(entry: ServiceEntry): number {
  const amount = Number(entry.amount);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const normalizedProfession = entry.profession.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
  return Math.round(amount * (TRANSPORT_ACTIVITIES.has(normalizedProfession) ? 0.25 : 1) * 100) / 100;
}

export function getEntryFiscalYear(createdAt: string): number | null {
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? null : date.getFullYear();
}

export function calculateAnnualConsideredRevenue(entries: ServiceEntry[], fiscalYear: number): number {
  return entries.reduce((total, entry) =>
    getEntryFiscalYear(entry.createdAt) === fiscalYear ? total + getConsideredRevenue(entry) : total, 0);
}

/**
 * A proporcionalidade considera os meses do ano-calendário a partir do mês
 * de início, contando fração de mês como mês inteiro (LC 123/2006, art. 18-A,
 * § 2º; regra específica de 2027 na LC 238/2026, art. 2º).
 * Sem data oficial de abertura, não presume um limite proporcional.
 */
export function calculateNanoEntrepreneurAnnualThreshold(activityStartDate: string, fiscalYear: number): number | null {
  const annualLimit = getNanoEntrepreneurAnnualLimit(fiscalYear);
  if (annualLimit == null || !activityStartDate) return null;
  const [year, month, day] = activityStartDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day) ||
      date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  if (year < fiscalYear) return annualLimit;
  if (year > fiscalYear) return 0;
  const monthlyMeiLimit = MEI_STARTUP_MONTHLY_LIMITS[fiscalYear];
  if (monthlyMeiLimit == null) return null;
  return Math.round(monthlyMeiLimit * 0.5 * (13 - month) * 100) / 100;
}
