import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateAnnualConsideredRevenue, calculateNanoEntrepreneurAnnualThreshold, getConsideredRevenue } from './fiscal';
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

describe('limite proporcional no início da atividade', () => {
  it('mantém a referência anual integral para atividade iniciada antes ou em janeiro', () => {
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2026-05-10', 2027), 55000);
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2027-01-31', 2027), 55000);
  });

  it('considera o mês de início inteiro e calcula os meses restantes', () => {
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2027-07-20', 2027), 27500.01);
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2027-12-31', 2027), 4583.34);
  });

  it('retorna zero quando a atividade começa após o exercício fiscal', () => {
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2028-01-01', 2027), 0);
  });
});
