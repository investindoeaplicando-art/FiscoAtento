import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateAnnualConsideredRevenue, getConsideredRevenue } from './fiscal';
import { ServiceEntry } from '../types';

function entry(overrides: Partial<ServiceEntry> = {}): ServiceEntry {
  return {
    id: 'test',
    amount: 1000,
    profession: 'Artesão',
    description: '',
    createdAt: '2027-06-15T12:00:00.000Z',
    ...overrides,
  };
}

describe('cálculo da receita considerada', () => {
  it('considera 100% para atividades gerais', () => {
    assert.equal(getConsideredRevenue(entry()), 1000);
  });

  it('considera 25% para motorista de aplicativo e entregador', () => {
    assert.equal(getConsideredRevenue(entry({ profession: 'Motorista de aplicativo' })), 250);
    assert.equal(getConsideredRevenue(entry({ profession: 'Motoboy/Entregador' })), 250);
  });

  it('soma somente lançamentos do exercício solicitado', () => {
    const entries = [
      entry({ amount: 1000 }),
      entry({ amount: 2000, createdAt: '2026-12-31T12:00:00.000Z' }),
      entry({ amount: 400, profession: 'Motorista de aplicativo' }),
    ];
    assert.equal(calculateAnnualConsideredRevenue(entries, 2027), 1100);
  });

  it('ignora valores inválidos ou negativos', () => {
    assert.equal(getConsideredRevenue(entry({ amount: Number.NaN })), 0);
    assert.equal(getConsideredRevenue(entry({ amount: -10 })), 0);
  });
});
