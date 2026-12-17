const RAW_PROFESSIONS = [
  'Alfaiate',
  'Aplicador de revestimentos',
  'Artesão',
  'Azulejista',
  'Babá',
  'Barbeiro',
  'Boleiro e confeiteiro',
  'Borracheiro',
  'Cabeleireiro',
  'Chaveiro',
  'Churrasqueiro',
  'Costureira',
  'Cozinheiro particular',
  'Cuidador de idosos',
  'Depiladora',
  'Desenvolvedor autônomo',
  'Designer',
  'Diarista',
  'Doceiro artesanal',
  'Editor de vídeo',
  'Eletricista',
  'Encanador',
  'Esteticista',
  'Fotógrafo',
  'Gesseiro',
  'Guia de turismo',
  'Instalador de ar-condicionado',
  'Jardineiro',
  'Lavador de estofados',
  'Manicure e Pedicure',
  'Maquiador',
  'Marceneiro',
  'Massoterapeuta',
  'Mecânico',
  'Motoboy/Entregador',
  'Motorista de aplicativo',
  'Músico',
  'Padeiro artesanal',
  'Passeador de cães',
  'Pedreiro',
  'Personal Trainer',
  'Pintor',
  'Podólogo',
  'Professor particular',
  'Reparo de eletrodomésticos',
  'Sapateiro',
  'Serralheiro',
  'Social media',
  'Soldador',
  'Tapeceiro',
  'Técnico de informática',
  'Tradutor',
  'Vidraceiro',
];

export const PROFESSIONS: string[] = [...RAW_PROFESSIONS].sort((a, b) =>
  a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
);

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
