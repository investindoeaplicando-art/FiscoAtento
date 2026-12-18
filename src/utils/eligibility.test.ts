import test from 'node:test';
import assert from 'node:assert/strict';
import { assessNanoEligibility } from './eligibility';

const base = {
  optedMei: false,
  participatesInCompany: false,
  multipleEstablishments: false,
  activityStatus: 'listed' as const,
  annualRevenue: 20000,
  annualLimit: 55000,
  hasOtherActivity: false,
  otherActivityRevenue: 0,
};

test('aprova como nano quando todos os requisitos verificados são atendidos', () => {
  const result = assessNanoEligibility(base);
  assert.equal(result.code, 'nano_eligible');
  assert.equal(result.assessedRevenue, 20000);
});

test('não pede nova inscrição técnica quando a pessoa já está no MEI para a atividade', () => {
  const result = assessNanoEligibility({ ...base, optedMei: true });
  assert.equal(result.code, 'mei_already');
});

test('não presume obrigação de CNPJ quando a pessoa participa de outra empresa', () => {
  const result = assessNanoEligibility({ ...base, participatesInCompany: true });
  assert.equal(result.code, 'requirements_review_required');
  assert.match(result.message, /não significa, por si só/);
});

test('não presume obrigação de CNPJ quando existe mais de um estabelecimento', () => {
  const result = assessNanoEligibility({ ...base, multipleEstablishments: true });
  assert.equal(result.code, 'requirements_review_required');
  assert.match(result.message, /não significa, por si só/);
});

test('considera a receita adicional de outras atividades não registradas', () => {
  const result = assessNanoEligibility({
    ...base,
    annualRevenue: 40000,
    hasOtherActivity: true,
    otherActivityRevenue: 16000,
  });
  assert.equal(result.assessedRevenue, 56000);
  assert.equal(result.code, 'revenue_limit_reached');
});

test('a receita igual à metade do limite não atende ao requisito de nano', () => {
  const result = assessNanoEligibility({ ...base, annualRevenue: 55000 });
  assert.equal(result.code, 'revenue_limit_reached');
});

test('não presume enquadramento quando a ocupação não foi validada', () => {
  const result = assessNanoEligibility({ ...base, activityStatus: 'not_reviewed' });
  assert.equal(result.code, 'activity_review_required');
});

test('não conclui se faltarem respostas ou referência legal', () => {
  assert.equal(assessNanoEligibility({ ...base, optedMei: null }).code, 'missing_data');
  assert.equal(assessNanoEligibility({ ...base, annualLimit: null }).code, 'missing_data');
});

test('aplica 25% apenas à atividade de transporte/entrega e mantém outras receitas integrais', () => {
  const result = assessNanoEligibility({
    ...base,
    annualRevenue: 100000,
    otherRecordedRevenue: 10000,
    revenueFactor: 0.25,
  });
  assert.equal(result.assessedRevenue, 35000);
  assert.equal(result.code, 'nano_eligible');
});
