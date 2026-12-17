import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAnnualConsideredRevenue,
  getConsideredRevenue,
  getNanoEntrepreneurAnnualLimit,
} from './fiscal';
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
  it('não reduz a receita apenas pelo texto livre da profissão', () => {
    assert.equal(getConsideredRevenue(entry({ profession: 'Motorista de aplicativo' })), 1000);
    assert.equal(getConsideredRevenue(entry({ profession: 'Motoboy/Entregador' })), 1000);
  });
  it('separa lançamentos por ano-calendário', () => {
    const entries = [
      entry({ amount: 1000, createdAt: '2026-12-31T12:00:00.000Z' }),
      entry({ amount: 2000, createdAt: '2027-01-01T12:00:00.000Z' }),
      entry({ amount: 3000, createdAt: '2028-01-01T12:00:00.000Z' }),
    ];
    assert.equal(calculateAnnualConsideredRevenue(entries, 2026), 1000);
    assert.equal(calculateAnnualConsideredRevenue(entries, 2027), 2000);
    assert.equal(calculateAnnualConsideredRevenue(entries, 2028), 3000);
  });
  it('ignora valores inválidos ou negativos', () => {
    assert.equal(getConsideredRevenue(entry({ amount: Number.NaN })), 0);
    assert.equal(getConsideredRevenue(entry({ amount: -10 })), 0);
  });
});

describe('limites legais cadastrados', () => {
  it('usa metade do limite anual MEI conhecido', () => {
    assert.equal(getNanoEntrepreneurAnnualLimit(2026), 40500);
    assert.equal(getNanoEntrepreneurAnnualLimit(2027), 55000);
    assert.equal(getNanoEntrepreneurAnnualLimit(2028), 70000);
    assert.equal(getNanoEntrepreneurAnnualLimit(2029), null);
  });
});

