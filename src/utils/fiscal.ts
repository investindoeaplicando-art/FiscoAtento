import { ServiceEntry } from '../types';

// Limites MEI por ano-calendário: 2026 (LC 123/2006), 2027 e 2028 (LC 238/2026).
// Para nanoempreendedor, a referência legal é inferior a 50% do limite MEI.
const MEI_ANNUAL_LIMITS: Record<number, number> = {
  2026: 81000,
  2027: 110000,
  2028: 140000,
};

export function getNanoEntrepreneurAnnualLimit(fiscalYear: number): number | null {
  const meiLimit = MEI_ANNUAL_LIMITS[fiscalYear];
  return meiLimit == null ? null : meiLimit / 2;
}

// A receita é registrada integralmente por padrão. A regra especial de 25%
// só pode ser aplicada após a ocupação e a natureza do serviço serem
// confirmadas por classificação oficial; o nome livre da profissão não basta.
export function getRecordedRevenue(entry: ServiceEntry): number {
  const amount = Number(entry.amount);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return Math.round(amount * 100) / 100;
}

export function getEntryFiscalYear(createdAt: string): number | null {
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? null : date.getFullYear();
}

export function calculateAnnualRecordedRevenue(entries: ServiceEntry[], fiscalYear: number): number {
  return entries.reduce((total, entry) =>
    getEntryFiscalYear(entry.createdAt) === fiscalYear ? total + getRecordedRevenue(entry) : total, 0);
}


export type FiscalAlertStage = 'none' | 'warning' | 'critical' | 'high' | 'exceeded';

/**
 * Faixa visual preventiva do aplicativo. Os percentuais são alertas de UX,
 * não limites ou faixas legais.
 */
export function getFiscalAlertStage(totalAnnual: number, annualLimit: number | null): FiscalAlertStage {
  if (annualLimit == null || !Number.isFinite(annualLimit) || annualLimit <= 0) return 'none';
  if (!Number.isFinite(totalAnnual) || totalAnnual < 0) return 'none';

  const percent = (totalAnnual / annualLimit) * 100;
  if (percent >= 100) return 'exceeded';
  if (percent >= 80) return 'high';
  if (percent >= 75) return 'critical';
  if (percent >= 50) return 'warning';
  return 'none';
}
