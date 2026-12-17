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


/** Faixas preventivas do aplicativo; não são limites definidos em lei. */
export type FiscalAlertStage = 'normal' | 'attention' | 'warning' | 'critical' | 'reached';
export function getFiscalAlertStage(percentage: number): FiscalAlertStage {
  if (!Number.isFinite(percentage) || percentage < 0) return 'normal';
  if (percentage >= 100) return 'reached';
  if (percentage >= 85) return 'critical';
  if (percentage >= 70) return 'warning';
  if (percentage >= 50) return 'attention';
  return 'normal';
}
