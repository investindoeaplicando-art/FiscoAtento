import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAnnualRecordedRevenue,
  getRecordedRevenue,
  getNanoEntrepreneurAnnualLimit,
  getFiscalAlertStage,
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
    assert.equal(getRecordedRevenue(entry()), 1000);
  });
  it('não reduz a receita apenas pelo texto livre da profissão', () => {
    assert.equal(getRecordedRevenue(entry({ profession: 'Motorista de aplicativo' })), 1000);
    assert.equal(getRecordedRevenue(entry({ profession: 'Motoboy/Entregador' })), 1000);
  });
  it('separa lançamentos por ano-calendário', () => {
    const entries = [
      entry({ amount: 1000, createdAt: '2026-12-31T12:00:00.000Z' }),
      entry({ amount: 2000, createdAt: '2027-01-01T12:00:00.000Z' }),
      entry({ amount: 3000, createdAt: '2028-01-01T12:00:00.000Z' }),
    ];
    assert.equal(calculateAnnualRecordedRevenue(entries, 2026), 1000);
    assert.equal(calculateAnnualRecordedRevenue(entries, 2027), 2000);
    assert.equal(calculateAnnualRecordedRevenue(entries, 2028), 3000);
  });
  it('ignora valores inválidos ou negativos', () => {
    assert.equal(getRecordedRevenue(entry({ amount: Number.NaN })), 0);
    assert.equal(getRecordedRevenue(entry({ amount: -10 })), 0);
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


describe('estágios de alerta preventivo', () => {
  it('aplica três avisos progressivos antes de atingir a referência', () => {
    assert.equal(getFiscalAlertStage(49.9), 'normal');
    assert.equal(getFiscalAlertStage(50), 'attention');
    assert.equal(getFiscalAlertStage(69.9), 'attention');
    assert.equal(getFiscalAlertStage(70), 'warning');
    assert.equal(getFiscalAlertStage(84.9), 'warning');
    assert.equal(getFiscalAlertStage(85), 'critical');
    assert.equal(getFiscalAlertStage(99.9), 'critical');
    assert.equal(getFiscalAlertStage(100), 'reached');
  });
  it('trata percentuais inválidos ou negativos como normais', () => {
    assert.equal(getFiscalAlertStage(-1), 'normal');
    assert.equal(getFiscalAlertStage(Number.NaN), 'normal');
  });
});
