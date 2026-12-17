import { ANNUAL_LIMIT, MEI_STARTUP_MONTHLY_LIMIT, ServiceEntry } from '../types';

const TRANSPORT_ACTIVITIES = new Set([
  'motorista de aplicativo',
  'motoboy/entregador',
]);

/**
 * A LC 214/2025, art. 26, § 10, com redação da LC 227/2026,
 * considera 25% do valor bruto recebido no transporte privado
 * individual de passageiros e na entrega de bens para o limite
 * de enquadramento como nanoempreendedor.
 */
export function getConsideredRevenue(entry: ServiceEntry): number {
  const amount = Number(entry.amount);
  if (!Number.isFinite(amount) || amount <= 0) return 0;

  const normalizedProfession = entry.profession
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .trim();

  const factor = TRANSPORT_ACTIVITIES.has(normalizedProfession) ? 0.25 : 1;
  return Math.round(amount * factor * 100) / 100;
}

export function calculateAnnualConsideredRevenue(
  entries: ServiceEntry[],
  fiscalYear: number
): number {
  return entries.reduce((total, entry) => {
    const date = new Date(entry.createdAt);
    if (Number.isNaN(date.getTime()) || date.getFullYear() !== fiscalYear) return total;
    return total + getConsideredRevenue(entry);
  }, 0);
}

/**
 * Calcula a referência anual do nanoempreendedor para 2027.
 * A LC 238/2026, art. 2º, parágrafo único, prevê R$ 9.166,67
 * por mês de atividade no ano de início, considerando frações
 * de mês como mês inteiro. O limite do nanoempreendedor é 50%.
 */
export function calculateNanoEntrepreneurAnnualThreshold(
  activityStartDate: string,
  fiscalYear: number
): number {
  const [year, month] = activityStartDate.split('-').map(Number);
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    return ANNUAL_LIMIT;
  }

  if (year < fiscalYear) return ANNUAL_LIMIT;
  if (year > fiscalYear) return 0;

  const monthsInActivityYear = 13 - month;
  if (monthsInActivityYear >= 12) return ANNUAL_LIMIT;

  return Math.round(MEI_STARTUP_MONTHLY_LIMIT * monthsInActivityYear * 0.5 * 100) / 100;
}
