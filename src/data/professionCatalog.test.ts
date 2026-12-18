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
  assert.match(review.note, /não significa que seja proibida/);
});

test('a busca do nome da atividade ignora diferenças de maiúsculas e acentos', () => {
  assert.equal(getProfessionReview('diarista').status, 'listed');
  assert.equal(getProfessionReview('GESSEIRO').status, 'listed');
});

test('reconhece vendedor ambulante de pastel como vendedor ambulante de alimentos', () => {
  const review = getProfessionReview('Vendedor de pastel na rua');
  assert.equal(review.status, 'listed');
  assert.equal(review.officialOccupation, 'VENDEDOR(A) AMBULANTE DE PRODUTOS ALIMENTÍCIOS INDEPENDENTE');
  assert.equal(review.cnae, '5612-1/00');
});

test('reconhece venda varejista de chinelos como comércio de calçados', () => {
  const review = getProfessionReview('Vendedor de chinelos');
  assert.equal(review.status, 'listed');
  assert.equal(review.officialOccupation, 'COMERCIANTE DE CALÇADOS INDEPENDENTE');
  assert.equal(review.cnae, '4782-2/01');
});

test('diferencia pintor de parede de pintor de automóveis', () => {
  assert.equal(getProfessionReview('Pintor de parede').cnae, '4330-4/04');
  assert.equal(getProfessionReview('Pintor de automóveis').cnae, '4520-0/02');
  assert.equal(getProfessionReview('Pintor').status, 'needs_detail');
});

test('não presume uma única ocupação para artesão genérico', () => {
  assert.equal(getProfessionReview('Artesão').status, 'needs_detail');
  assert.equal(getProfessionReview('Artesão em madeira').cnae, '1629-3/01');
  assert.equal(getProfessionReview('Artesão em cerâmica').cnae, '2349-4/99');
});

test('diferencia as duas ocupações de costureira', () => {
  assert.equal(getProfessionReview('Costureira').status, 'needs_detail');
  assert.equal(getProfessionReview('Costureira sob medida').cnae, '1412-6/02');
  assert.equal(getProfessionReview('Costureira de roupas').cnae, '1412-6/01');
});

test('mantém assentador de pisos como atividade que precisa de detalhe', () => {
  assert.equal(getProfessionReview('Assentador de pisos').status, 'needs_detail');
});

test('reconhece motorista de aplicativo e motoboy como ocupações oficiais', () => {
  assert.equal(getProfessionReview('Motorista de aplicativo').status, 'listed');
  assert.equal(getProfessionReview('Motorista de aplicativo').cnae, '5229-0/99');
  assert.equal(getProfessionReview('Motoboy/Entregador').status, 'listed');
  assert.equal(getProfessionReview('Motoboy/Entregador').cnae, '5320-2/02');
});

test('reconhece ocupações específicas depois de perguntar o tipo de serviço', () => {
  assert.equal(getProfessionReview('Eletricista residencial e comercial').status, 'listed');
  assert.equal(getProfessionReview('Eletricista de automóveis').status, 'listed');
  assert.equal(getProfessionReview('Mecânico de veículos').status, 'listed');
  assert.equal(getProfessionReview('Mecânico de motocicletas').status, 'listed');
  assert.equal(getProfessionReview('Churrasqueiro ambulante').status, 'listed');
  assert.equal(getProfessionReview('Churrasqueiro em domicílio').status, 'listed');
});

test('reconhece os materiais artesanais específicos previstos no Anexo XI', () => {
  assert.equal(getProfessionReview('Artesão em papel').status, 'listed');
  assert.equal(getProfessionReview('Artesão em plástico').status, 'listed');
  assert.equal(getProfessionReview('Artesão em metais preciosos').status, 'listed');
  assert.equal(getProfessionReview('Artesão têxtil').status, 'listed');
});
