/**
 * Conferência inicial de ocupações contra o Anexo XI da Resolução CGSN 140/2018.
 *
 * "listed" significa que a ocupação oficial foi localizada com correspondência
 * direta para a atividade popular. Não significa elegibilidade automática ao
 * nanoempreendedor: os demais requisitos legais ainda precisam ser avaliados.
 *
 * "needs_detail" indica que o nome popular abrange mais de uma ocupação ou
 * atividade com escopo diferente. "not_reviewed" não significa atividade vedada.
 */
export type ProfessionReviewStatus = 'listed' | 'needs_detail' | 'not_reviewed';

export interface ProfessionReview {
  status: ProfessionReviewStatus;
  officialOccupation?: string;
  cnae?: string;
  cnaeDescription?: string;
  note: string;
}

const REVIEWED_PROFESSIONS: Record<string, ProfessionReview> = {
  Alfaiate: {
    status: 'listed',
    officialOccupation: 'ALFAIATE INDEPENDENTE',
    cnae: '1412-6/02',
    cnaeDescription: 'Confecção sob medida de peças do vestuário, exceto roupas íntimas',
    note: 'O Anexo XI contém a ocupação de alfaiate independente.',
  },
  Azulejista: {
    status: 'listed',
    officialOccupation: 'AZULEJISTA INDEPENDENTE',
    cnae: '4330-4/05',
    cnaeDescription: 'Aplicação de revestimentos e de resinas em interiores e exteriores',
    note: 'O Anexo XI contém a ocupação de azulejista independente.',
  },
  Barbeiro: {
    status: 'listed',
    officialOccupation: 'BARBEIRO INDEPENDENTE',
    cnae: '9602-5/01',
    cnaeDescription: 'Cabeleireiros, manicure e pedicure',
    note: 'O Anexo XI contém a ocupação de barbeiro independente.',
  },
  Cabeleireiro: {
    status: 'listed',
    officialOccupation: 'CABELEIREIRO(A) INDEPENDENTE',
    cnae: '9602-5/01',
    cnaeDescription: 'Cabeleireiros, manicure e pedicure',
    note: 'O Anexo XI contém a ocupação de cabeleireiro independente.',
  },
  Diarista: {
    status: 'listed',
    officialOccupation: 'DIARISTA INDEPENDENTE',
    cnae: '9700-5/00',
    cnaeDescription: 'Serviços domésticos',
    note: 'O Anexo XI contém a ocupação de diarista independente.',
  },
  Jardineiro: {
    status: 'listed',
    officialOccupation: 'JARDINEIRO(A) INDEPENDENTE',
    cnae: '8130-3/00',
    cnaeDescription: 'Atividades paisagísticas',
    note: 'O Anexo XI contém a ocupação de jardineiro independente.',
  },
  'Manicure e Pedicure': {
    status: 'listed',
    officialOccupation: 'MANICURE/PEDICURE INDEPENDENTE',
    cnae: '9602-5/01',
    cnaeDescription: 'Cabeleireiros, manicure e pedicure',
    note: 'O Anexo XI contém a ocupação de manicure/pedicure independente.',
  },
  Maquiador: {
    status: 'listed',
    officialOccupation: 'MAQUIADOR(A) INDEPENDENTE',
    cnae: '9602-5/02',
    cnaeDescription: 'Atividades de estética e outros serviços de cuidados com a beleza',
    note: 'O Anexo XI contém a ocupação de maquiador independente.',
  },
  Pedreiro: {
    status: 'listed',
    officialOccupation: 'PEDREIRO INDEPENDENTE',
    cnae: '4399-1/03',
    cnaeDescription: 'Obras de alvenaria',
    note: 'O Anexo XI contém a ocupação de pedreiro independente.',
  },
  'Professor particular': {
    status: 'listed',
    officialOccupation: 'PROFESSOR(A) PARTICULAR INDEPENDENTE',
    cnae: '8599-6/99',
    cnaeDescription: 'Outras atividades de ensino não especificadas anteriormente',
    note: 'O Anexo XI contém a ocupação de professor particular independente.',
  },
  Borracheiro: {
    status: 'listed',
    officialOccupation: 'BORRACHEIRO(A) INDEPENDENTE',
    cnae: '4520-0/06',
    cnaeDescription: 'Serviços de borracharia para veículos automotores',
    note: 'O Anexo XI contém a ocupação de borracheiro independente.',
  },
  Encanador: {
    status: 'listed',
    officialOccupation: 'ENCANADOR INDEPENDENTE',
    cnae: '4322-3/01',
    cnaeDescription: 'Instalações hidráulicas, sanitárias e de gás',
    note: 'O Anexo XI contém a ocupação de encanador independente.',
  },
  'Cuidador de idosos': {
    status: 'listed',
    officialOccupation: 'CUIDADOR(A) DE IDOSOS E ENFERMOS INDEPENDENTE',
    cnae: '8712-3/00',
    cnaeDescription: 'Atividades de fornecimento de infraestrutura de apoio e assistência a paciente no domicílio',
    note: 'O Anexo XI contém a ocupação de cuidador de idosos e enfermos independente.',
  },
  'Lavador de estofados': {
    status: 'listed',
    officialOccupation: 'LAVADOR(A) DE ESTOFADO E SOFÁ INDEPENDENTE',
    cnae: '9609-2/99',
    cnaeDescription: 'Outras atividades de serviços pessoais não especificadas anteriormente',
    note: 'O Anexo XI contém a ocupação de lavador de estofado e sofá independente.',
  },
  'Editor de vídeo': {
    status: 'listed',
    officialOccupation: 'EDITOR(A) DE VÍDEO INDEPENDENTE',
    cnae: '5912-0/99',
    cnaeDescription: 'Atividades de pós-produção cinematográfica, de vídeos e de programas de televisão não especificadas anteriormente',
    note: 'O Anexo XI contém a ocupação de editor de vídeo independente.',
  },
  'Músico': {
    status: 'listed',
    officialOccupation: 'CANTOR(A)/MÚSICO(A) INDEPENDENTE',
    cnae: '9001-9/02',
    cnaeDescription: 'Produção musical',
    note: 'O Anexo XI contém a ocupação de cantor/músico independente.',
  },
  'Esteticista': {
    status: 'listed',
    officialOccupation: 'ESTETICISTA INDEPENDENTE',
    cnae: '9602-5/02',
    cnaeDescription: 'Atividades de estética e outros serviços de cuidados com a beleza',
    note: 'O Anexo XI contém a ocupação de esteticista independente.',
  },
  Depiladora: {
    status: 'listed',
    officialOccupation: 'DEPILADOR(A) INDEPENDENTE',
    cnae: '9602-5/02',
    cnaeDescription: 'Atividades de estética e outros serviços de cuidados com a beleza',
    note: 'O Anexo XI contém a ocupação de depilador independente.',
  },
  'Eletricista': {
    status: 'needs_detail',
    officialOccupation: 'ELETRICISTA EM RESIDÊNCIAS E ESTABELECIMENTOS COMERCIAIS INDEPENDENTE',
    cnae: '4321-5/00',
    cnaeDescription: 'Instalação e manutenção elétrica',
    note: 'A lista oficial distingue, por exemplo, eletricista residencial/comercial e eletricista de automóveis. É necessário identificar o serviço realizado.',
  },
  'Pintor': {
    status: 'needs_detail',
    officialOccupation: 'PINTOR(A) DE PAREDE INDEPENDENTE',
    cnae: '4330-4/04',
    cnaeDescription: 'Serviços de pintura de edifícios em geral',
    note: 'A lista oficial distingue pintura de parede e pintura de automóveis. É necessário identificar o serviço realizado.',
  },
  'Mecânico': {
    status: 'needs_detail',
    officialOccupation: 'MECÂNICO(A) DE VEÍCULOS INDEPENDENTE / MECÂNICO(A) DE MOTOCICLETAS E MOTONETAS INDEPENDENTE',
    cnae: '4520-0/01 ou 4543-9/00',
    note: 'A lista oficial diferencia mecânica de veículos e mecânica de motocicletas. É necessário identificar o tipo de serviço.',
  },
  'Costureira': {
    status: 'needs_detail',
    officialOccupation: 'COSTUREIRO(A) DE ROUPAS, EXCETO SOB MEDIDA, INDEPENDENTE / COSTUREIRO(A) DE ROUPAS SOB MEDIDA INDEPENDENTE',
    cnae: '1412-6/01 ou 1412-6/02',
    note: 'A lista oficial diferencia confecção de roupas sob medida e não sob medida. É necessário identificar o serviço realizado.',
  },
  'Churrasqueiro': {
    status: 'needs_detail',
    officialOccupation: 'CHURRASQUEIRO(A) AMBULANTE INDEPENDENTE / CHURRASQUEIRO(A) EM DOMICÍLIO INDEPENDENTE',
    cnae: '5612-1/00 ou 5620-1/02',
    note: 'A lista oficial diferencia o serviço ambulante daquele prestado em domicílio/eventos. É necessário identificar como o serviço é realizado.',
  },
  'Serralheiro': {
    status: 'needs_detail',
    officialOccupation: 'SERRALHEIRO(A), EXCETO PARA ESQUADRIAS, SOB ENCOMENDA OU NÃO, INDEPENDENTE',
    cnae: '2542-0/00',
    note: 'A ocupação oficial tem escopo específico e exclui esquadrias. É necessário confirmar o tipo de trabalho.',
  },
  'Soldador': {
    status: 'listed',
    officialOccupation: 'SOLDADOR(A)/BRASADOR(A) INDEPENDENTE',
    cnae: '2539-0/01',
    cnaeDescription: 'Serviços de usinagem, tornearia e solda',
    note: 'O Anexo XI contém a ocupação de soldador/brasador independente.',
  },
  'Marceneiro': {
    status: 'listed',
    officialOccupation: 'MARCENEIRO(A) SOB ENCOMENDA OU NÃO, INDEPENDENTE',
    cnae: '3101-2/00',
    cnaeDescription: 'Fabricação de móveis com predominância de madeira',
    note: 'O Anexo XI contém a ocupação de marceneiro independente.',
  },
  'Fotógrafo': {
    status: 'needs_detail',
    officialOccupation: 'FOTÓGRAFO(A) INDEPENDENTE',
    cnae: '7420-0/01',
    note: 'O Anexo XI diferencia fotografia comum de fotografia aérea e submarina. É necessário confirmar o tipo de serviço.',
  },
};

export function getProfessionReview(profession: string): ProfessionReview {
  const normalized = profession.trim().toLocaleLowerCase('pt-BR');
  const match = Object.entries(REVIEWED_PROFESSIONS).find(
    ([name]) => name.toLocaleLowerCase('pt-BR') === normalized,
  );

  return match?.[1] ?? {
    status: 'not_reviewed',
    note: 'Esta atividade ainda não foi conferida individualmente no catálogo oficial. O aplicativo não vai presumir que ela esteja permitida nem que seja proibida.',
  };
}

export function getProfessionReviewLabel(status: ProfessionReviewStatus): string {
  if (status === 'listed') return 'Ocupação localizada no Anexo XI';
  if (status === 'needs_detail') return 'Precisamos identificar o serviço exato';
  return 'Atividade ainda em conferência';
}
