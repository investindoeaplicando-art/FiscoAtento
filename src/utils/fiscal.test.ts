import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAnnualConsideredRevenue,
  calculateNanoEntrepreneurAnnualThreshold,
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
  it('considera 25% para motorista de aplicativo e entregador', () => {
    assert.equal(getConsideredRevenue(entry({ profession: 'Motorista de aplicativo' })), 250);
    assert.equal(getConsideredRevenue(entry({ profession: 'Motoboy/Entregador' })), 250);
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

describe('limite proporcional no início da atividade', () => {
  it('não presume data de abertura ausente ou inválida', () => {
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('', 2027), null);
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2027-02-30', 2027), null);
  });
  it('mantém referência anual integral para atividade iniciada antes do exercício', () => {
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2026-05-10', 2027), 55000);
  });
  it('conta o mês de início como mês inteiro', () => {
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2027-07-20', 2027), 27500.01);
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2027-12-31', 2027), 4583.33);
  });
  it('retorna zero se a atividade começa após o exercício', () => {
    assert.equal(calculateNanoEntrepreneurAnnualThreshold('2028-01-01', 2027), 0);
  });
});
