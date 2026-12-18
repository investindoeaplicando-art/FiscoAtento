import test from 'node:test';
import assert from 'node:assert/strict';
import { getProfessionReview } from './professionCatalog';

test('reconhece ocupação diretamente localizada no Anexo XI', () => {
  const review = getProfessionReview('Diarista');
  assert.equal(review.status, 'listed');
  assert.equal(review.officialOccupation, 'DIARISTA INDEPENDENTE');
  assert.equal(review.cnae, '9700-5/00');
});

test('exige detalhe quando o nome popular abrange mais de uma ocupação', () => {
  assert.equal(getProfessionReview('Eletricista').status, 'needs_detail');
  assert.equal(getProfessionReview('Costureira').status, 'needs_detail');
});

test('não transforma atividade ainda não conferida em permitida ou proibida', () => {
  const review = getProfessionReview('Designer');
  assert.equal(review.status, 'not_reviewed');
  assert.match(review.note, /não vai presumir que ela esteja permitida nem que seja proibida/);
});

test('a busca do nome da atividade ignora diferenças de maiúsculas', () => {
  assert.equal(getProfessionReview('diarista').status, 'listed');
});
