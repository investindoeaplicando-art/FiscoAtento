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
  aliases?: string[];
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
  'Vendedor ambulante de alimentos': {
    status: 'listed',
    officialOccupation: 'VENDEDOR(A) AMBULANTE DE PRODUTOS ALIMENTÍCIOS INDEPENDENTE',
    cnae: '5612-1/00',
    cnaeDescription: 'Serviços ambulantes de alimentação',
    note: 'Correspondência direta com a ocupação de vendedor ambulante de produtos alimentícios no Anexo XI.',
    aliases: ['Vendedor de pastel na rua', 'Pipoqueiro', 'Vendedor ambulante de pastel', 'Vendedor de cachorro-quente na rua'],
  },
  'Comerciante de calçados': {
    status: 'listed',
    officialOccupation: 'COMERCIANTE DE CALÇADOS INDEPENDENTE',
    cnae: '4782-2/01',
    cnaeDescription: 'Comércio varejista de calçados',
    note: 'Correspondência direta para comércio varejista de calçados. Não abrange automaticamente a fabricação ou o conserto de calçados.',
    aliases: ['Vendedor de chinelos', 'Vendedor de sapatos', 'Comerciante de chinelos'],
  },
  'Pintor de parede': {
    status: 'listed',
    officialOccupation: 'PINTOR(A) DE PAREDE INDEPENDENTE',
    cnae: '4330-4/04',
    cnaeDescription: 'Serviços de pintura de edifícios em geral',
    note: 'Correspondência direta com pintura de paredes e edifícios. Pintura de veículos é outra ocupação.',
    aliases: ['Pintor residencial', 'Pintor de casas', 'Pintor de edifícios'],
  },
  'Pintor de automóveis': {
    status: 'listed',
    officialOccupation: 'PINTOR(A) DE AUTOMÓVEIS INDEPENDENTE',
    cnae: '4520-0/02',
    cnaeDescription: 'Serviços de lanternagem ou funilaria e pintura de veículos automotores',
    note: 'Correspondência direta com pintura de veículos automotores.',
    aliases: ['Pintor automotivo', 'Pintor de carros'],
  },
  'Gesseiro': {
    status: 'listed',
    officialOccupation: 'GESSEIRO(A) INDEPENDENTE',
    cnae: '4330-4/03',
    cnaeDescription: 'Obras de acabamento em gesso e estuque',
    note: 'Correspondência direta com a ocupação de gesseiro independente.',
  },
  'Pastilheiro': {
    status: 'listed',
    officialOccupation: 'PASTILHEIRO(A) INDEPENDENTE',
    cnae: '4330-4/05',
    cnaeDescription: 'Aplicação de revestimentos e de resinas em interiores e exteriores',
    note: 'Correspondência direta com a ocupação de pastilheiro independente.',
  },
  'Artesão em madeira': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM MADEIRA INDEPENDENTE',
    cnae: '1629-3/01',
    cnaeDescription: 'Fabricação de artefatos diversos de madeira, exceto móveis',
    note: 'Correspondência direta para artesanato em madeira. Fabricação de móveis pode corresponder a outra ocupação.',
    aliases: ['Artesão de madeira', 'Artesanato em madeira'],
  },
  'Artesão em cerâmica': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM CERÂMICA INDEPENDENTE',
    cnae: '2349-4/99',
    cnaeDescription: 'Fabricação de produtos cerâmicos não refratários não especificados anteriormente',
    note: 'Correspondência direta para artesanato em cerâmica.',
    aliases: ['Artesão de cerâmica', 'Artesanato em cerâmica'],
  },
  'Artesão em couro': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM COURO INDEPENDENTE',
    cnae: '1529-7/00',
    cnaeDescription: 'Fabricação de artefatos de couro não especificados anteriormente',
    note: 'Correspondência direta para artesanato em couro.',
    aliases: ['Artesão de couro', 'Artesanato em couro'],
  },
  'Artesão de bijuterias': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) DE BIJUTERIAS INDEPENDENTE',
    cnae: '3212-4/00',
    cnaeDescription: 'Fabricação de bijuterias e artefatos semelhantes',
    note: 'Correspondência direta para fabricação artesanal de bijuterias.',
    aliases: ['Artesã de bijuterias', 'Artesanato de bijuterias'],
  },
  'Costureira sob medida': {
    status: 'listed',
    officialOccupation: 'COSTUREIRO(A) DE ROUPAS, SOB MEDIDA INDEPENDENTE',
    cnae: '1412-6/02',
    cnaeDescription: 'Confecção, sob medida, de peças do vestuário, exceto roupas íntimas',
    note: 'Correspondência direta para confecção de roupas sob medida.',
    aliases: ['Costureiro sob medida', 'Costureira que faz roupa sob medida'],
  },
  'Costureira de roupas': {
    status: 'listed',
    officialOccupation: 'COSTUREIRO(A) DE ROUPAS, EXCETO SOB MEDIDA INDEPENDENTE',
    cnae: '1412-6/01',
    cnaeDescription: 'Confecção de peças do vestuário, exceto roupas íntimas e as confeccionadas sob medida',
    note: 'Correspondência direta para confecção de roupas que não são feitas sob medida.',
    aliases: ['Costureira de produção', 'Costureiro de roupas'],
  },
  'Assentador de pisos': {
    status: 'needs_detail',
    officialOccupation: 'AZULEJISTA INDEPENDENTE / PASTILHEIRO(A) INDEPENDENTE',
    cnae: '4330-4/05',
    note: 'O serviço pode corresponder à aplicação de revestimentos como azulejista ou pastilheiro. A descrição concreta do trabalho deve confirmar a ocupação.',
    aliases: ['Assentador de piso', 'Assentador de porcelanato', 'Instalador de pisos'],
  },
  'Eletricista residencial e comercial': {
    status: 'listed',
    officialOccupation: 'ELETRICISTA EM RESIDÊNCIAS E ESTABELECIMENTOS COMERCIAIS INDEPENDENTE',
    cnae: '4321-5/00',
    cnaeDescription: 'Instalação e manutenção elétrica',
    note: 'Correspondência oficial para instalação e manutenção elétrica em residências e estabelecimentos comerciais.',
  },
  'Eletricista de automóveis': {
    status: 'listed',
    officialOccupation: 'ELETRICISTA DE AUTOMÓVEIS INDEPENDENTE',
    cnae: '4520-0/03',
    cnaeDescription: 'Serviços de manutenção e reparação elétrica de veículos automotores',
    note: 'Correspondência oficial para serviços elétricos em veículos automotores.',
  },
  'Mecânico de veículos': {
    status: 'listed',
    officialOccupation: 'MECÂNICO(A) DE VEÍCULOS INDEPENDENTE',
    cnae: '4520-0/01',
    cnaeDescription: 'Serviços de manutenção e reparação mecânica de veículos automotores',
    note: 'Correspondência oficial para manutenção e reparação mecânica de veículos automotores.',
  },
  'Mecânico de motocicletas': {
    status: 'listed',
    officialOccupation: 'MECÂNICO(A) DE MOTOCICLETAS E MOTONETAS INDEPENDENTE',
    cnae: '4543-9/00',
    cnaeDescription: 'Manutenção e reparação de motocicletas e motonetas',
    note: 'Correspondência oficial para manutenção e reparação de motocicletas e motonetas.',
  },
  'Churrasqueiro ambulante': {
    status: 'listed',
    officialOccupation: 'CHURRASQUEIRO(A) AMBULANTE INDEPENDENTE',
    cnae: '5612-1/00',
    cnaeDescription: 'Serviços ambulantes de alimentação',
    note: 'Correspondência oficial para churrasqueiro que atua de forma ambulante.',
  },
  'Churrasqueiro em domicílio': {
    status: 'listed',
    officialOccupation: 'CHURRASQUEIRO(A) EM DOMICÍLIO INDEPENDENTE',
    cnae: '5620-1/02',
    cnaeDescription: 'Serviços de alimentação para eventos e recepções - bufê',
    note: 'Correspondência oficial para churrasqueiro que presta serviço em domicílio ou eventos.',
  },
  'Serralheiro exceto esquadrias': {
    status: 'listed',
    officialOccupation: 'SERRALHEIRO(A), EXCETO PARA ESQUADRIAS, SOB ENCOMENDA OU NÃO, INDEPENDENTE',
    cnae: '2542-0/00',
    cnaeDescription: 'Fabricação de artigos de serralheria, exceto esquadrias',
    note: 'Correspondência oficial para serralheria que não envolve fabricação de esquadrias.',
  },
  'Fotógrafo de eventos e retratos': {
    status: 'listed',
    officialOccupation: 'FOTÓGRAFO(A) INDEPENDENTE',
    cnae: '7420-0/01',
    cnaeDescription: 'Atividades de produção de fotografias, exceto aérea e submarina',
    note: 'Correspondência para fotografia convencional, eventos e retratos.',
  },
  'Motoboy/Entregador': {
    status: 'listed',
    officialOccupation: 'MOTOBOY INDEPENDENTE',
    cnae: '5320-2/02',
    cnaeDescription: 'Serviços de entrega rápida',
    note: 'Correspondência oficial para motoboy independente. A regra de receita de 25% só se aplica quando o serviço é entrega de bens.',
  },
  'Motorista de aplicativo': {
    status: 'listed',
    officialOccupation: 'MOTORISTA (POR APLICATIVO OU NÃO) INDEPENDENTE',
    cnae: '5229-0/99',
    cnaeDescription: 'Outras atividades auxiliares dos transportes terrestres não especificadas anteriormente',
    note: 'Correspondência oficial para motorista independente. A regra de receita de 25% se aplica ao transporte privado individual de passageiros.',
  },
  'Artesão em borracha': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM BORRACHA INDEPENDENTE',
    cnae: '2219-6/00',
    cnaeDescription: 'Fabricação de artefatos de borracha não especificados anteriormente',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em cimento': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM CIMENTO INDEPENDENTE',
    cnae: '2330-3/99',
    cnaeDescription: 'Fabricação de outros artefatos e produtos de concreto, cimento, fibrocimento, gesso e materiais semelhantes',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em cortiça e bambu': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM CORTIÇA, BAMBU E AFINS INDEPENDENTE',
    cnae: '1629-3/02',
    cnaeDescription: 'Fabricação de artefatos de cortiça, bambu, palha, vime e outros materiais trançados',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em gesso': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM GESSO INDEPENDENTE',
    cnae: '2330-3/99',
    cnaeDescription: 'Fabricação de artefatos e produtos de gesso',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em louças e vidro': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM LOUÇAS, VIDRO E CRISTAL INDEPENDENTE',
    cnae: '2399-1/01',
    cnaeDescription: 'Decoração, lapidação, gravação, vitrificação e trabalhos em cerâmica, louça, vidro e cristal',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em mármore e pedras': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM MÁRMORE, GRANITO, ARDÓSIA E OUTRAS PEDRAS INDEPENDENTE',
    cnae: '2391-5/03',
    cnaeDescription: 'Aparelhamento de placas e execução de trabalhos em pedras',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em metais': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM METAIS INDEPENDENTE',
    cnae: '2599-3/99',
    cnaeDescription: 'Fabricação de outros produtos de metal não especificados anteriormente',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em metais preciosos': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM METAIS PRECIOSOS INDEPENDENTE',
    cnae: '3211-6/02',
    cnaeDescription: 'Fabricação de artefatos de joalheria e ourivesaria',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em outros materiais': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM OUTROS MATERIAIS INDEPENDENTE',
    cnae: '3299-0/99',
    cnaeDescription: 'Fabricação de produtos diversos não especificados anteriormente',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em papel': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM PAPEL INDEPENDENTE',
    cnae: '1749-4/00',
    cnaeDescription: 'Fabricação de produtos de papel, cartolina e papelão',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em plástico': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM PLÁSTICO INDEPENDENTE',
    cnae: '2229-3/99',
    cnaeDescription: 'Fabricação de artefatos de material plástico',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão em vidro': {
    status: 'listed',
    officialOccupation: 'ARTESÃO(Ã) EM VIDRO INDEPENDENTE',
    cnae: '2319-2/00',
    cnaeDescription: 'Fabricação de artigos de vidro',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
  'Artesão têxtil': {
    status: 'listed',
    officialOccupation: 'ARTESÃO TÊXTIL',
    cnae: '1359-6/00',
    cnaeDescription: 'Fabricação de outros produtos têxteis não especificados',
    note: 'O Anexo XI contém esta ocupação específica de artesanato.',
  },
};

function normalizeProfession(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function getProfessionReview(profession: string): ProfessionReview {
  const normalized = normalizeProfession(profession);
  const match = Object.entries(REVIEWED_PROFESSIONS).find(([name, review]) =>
    normalizeProfession(name) === normalized
    || (review.aliases ?? []).some((alias) => normalizeProfession(alias) === normalized),
  );

  if (match) return match[1];

  // Nomes genéricos que podem abranger ocupações oficiais distintas não recebem
  // enquadramento automático apenas por semelhança de palavras.
  if (normalized === 'artesao' || normalized === 'artesa') {
    return {
      status: 'needs_detail',
      note: 'O Anexo XI possui ocupações diferentes para artesãos conforme o material produzido. O aplicativo precisa identificar o material principal.',
    };
  }

  return {
    status: 'not_reviewed',
    note: 'A atividade ainda não possui correspondência validada no catálogo oficial. Isso não significa que seja proibida.',
  };
}

export function getProfessionReviewLabel(status: ProfessionReviewStatus): string {
  if (status === 'listed') return 'Ocupação localizada no Anexo XI';
  if (status === 'needs_detail') return 'Precisamos identificar o serviço exato';
  return 'Atividade ainda em conferência';
}
