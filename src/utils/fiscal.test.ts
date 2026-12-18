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


describe('faixas dos alertas preventivos', () => {
  const limit = 40500;

  it('não exibe alerta abaixo de 50%', () => {
    assert.equal(getFiscalAlertStage(limit * 0.499, limit), 'none');
  });
  it('inicia atenção preventiva exatamente em 50%', () => {
    assert.equal(getFiscalAlertStage(limit * 0.5, limit), 'warning');
  });
  it('muda para alerta intermediário exatamente em 75%', () => {
    assert.equal(getFiscalAlertStage(limit * 0.75, limit), 'critical');
  });
  it('muda para alerta importante exatamente em 80%', () => {
    assert.equal(getFiscalAlertStage(limit * 0.8, limit), 'high');
  });
  it('considera referência atingida exatamente em 100%', () => {
    assert.equal(getFiscalAlertStage(limit, limit), 'exceeded');
  });
  it('não inventa alertas quando não há limite anual cadastrado', () => {
    assert.equal(getFiscalAlertStage(50000, null), 'none');
    assert.equal(getFiscalAlertStage(50000, 0), 'none');
  });
});
