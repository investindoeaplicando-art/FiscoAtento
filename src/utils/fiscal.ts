import { ServiceEntry } from '../types';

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
