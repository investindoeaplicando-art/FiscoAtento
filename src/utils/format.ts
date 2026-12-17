export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatBRLNumberOnly(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentPT(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatEntryDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const dayPart = date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const timePart = date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${dayPart} · ${timePart}`;
}

export function isSameCalendarMonth(isoString: string, reference: Date = new Date()): boolean {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return false;
  }
  return (
    date.getFullYear() === reference.getFullYear() &&
    date.getMonth() === reference.getMonth()
  );
}

export function getCurrentMonthLabel(reference: Date = new Date()): string {
  const raw = reference.toLocaleDateString('pt-BR', { month: 'long' });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export function parseCurrencyInput(raw: string): number {
  const sanitized = raw.replace(/[^\d.,]/g, '');
  if (!sanitized) return 0;

  // Se houver vírgula, considera o padrão brasileiro (1.250,50)
  if (sanitized.includes(',')) {
    const parts = sanitized.split(',');
    const intPart = parts[0].replace(/\./g, '') || '0';
    const decPart = (parts[1] || '').slice(0, 2);
    const num = Number(`${intPart}.${decPart}`);
    return Number.isFinite(num) ? Math.max(0, num) : 0;
  }

  // Sem vírgula: se houver um único ponto com 1 ou 2 casas decimais no final, trata como decimal
  const dotParts = sanitized.split('.');
  if (dotParts.length === 2 && dotParts[1].length <= 2) {
    const num = Number(`${dotParts[0] || '0'}.${dotParts[1]}`);
    return Number.isFinite(num) ? Math.max(0, num) : 0;
  }

  const whole = Number(sanitized.replace(/\./g, ''));
  return Number.isFinite(whole) ? Math.max(0, whole) : 0;
}
