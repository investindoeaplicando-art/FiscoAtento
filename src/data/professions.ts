const RAW_PROFESSIONS = [
  'Açougueiro',
  'Adestrador de animais',
  'Ajudante de pedreiro',
  'Alfaiate',
  'Animador de festas',
  'Antiquário',
  'Aplicador de revestimentos',
  'Artesão',
  'Auxiliar de mudanças',
  'Azulejista',
  'Babá',
  'Banhista de animais',
  'Cuidador de animais',,
  'Barbeiro',
  'Boleiro e confeiteiro',
  'Borracheiro',
  'Cabeleireiro',
  'Chaveiro',
  'Churrasqueiro',
  'Costureira',
  'Cozinheiro particular',
  'Carpinteiro',
  'Catador de materiais recicláveis',
  'Chapeiro',
  'Comerciante de roupas',
  'Confeiteiro',
  'Cuidador de casas',
  'Cuidador de idosos',
  'Depiladora',
  'Desenvolvedor autônomo',
  'Designer',
  'Diarista',
  'Envernizador de móveis',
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
  'Lavador de carros',
  'Lavador de roupas',
  'Lavador de estofados',
  'Manicure e Pedicure',
  'Maquiador',
  'Marceneiro',
  'Massoterapeuta',
  'Mecânico',
  'Montador de móveis',
  'Mudanças e fretes',
  'Motoboy/Entregador',
  'Motorista de aplicativo',
  'Músico',
  'Padeiro artesanal',
  'Passadeira de roupas',
  'Pescador artesanal',
  'Pipoqueiro',
  'Passeador de cães',
  'Pedreiro',
  'Personal Trainer',
  'Pintor',
  'Podólogo',
  'Professor particular',
  'Reparo de eletrodomésticos',
  'Reparador de bicicletas',
  'Reparador de celulares',
  'Revendedor de cosméticos',
  'Sapateiro',
  'Serralheiro',
  'Social media',
  'Soldador',
  'Tapeceiro',
  'Técnico de informática',
  'Tradutor',
  'Vidraceiro',
  'Vendedor ambulante de alimentos',
  'Vendedor de água',
  'Vendedor de roupas',
  'Comerciante de calçados',
  'Pintor de parede',
  'Pintor de automóveis',
  'Pastilheiro',
  'Artesão em madeira',
  'Artesão em cerâmica',
  'Artesão em couro',
  'Artesão de bijuterias',
  'Costureira sob medida',
  'Costureira de roupas',
  'Assentador de pisos',
];

export const PROFESSIONS: string[] = Array.from(new Set(RAW_PROFESSIONS)).sort((a, b) =>
  a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
);

const PROFESSION_KEYWORDS: Record<string, string[]> = {
  Alfaiate: ['roupa', 'terno', 'ajuste', 'costura'],
  'Aplicador de revestimentos': ['piso', 'porcelanato', 'ceramica', 'revestimento'],
  Artesão: ['artesanato', 'manual', 'feito a mao', 'croche', 'biscuit'],
  Azulejista: ['azulejo', 'piso', 'ceramica', 'reforma'],
  Babá: ['crianca', 'bebe', 'cuidadora'],
  Barbeiro: ['barba', 'cabelo', 'corte', 'barbearia'],
  'Boleiro e confeiteiro': ['bolo', 'torta', 'confeitaria', 'festa', 'doceria'],
  Borracheiro: ['pneu', 'borracharia', 'roda'],
  Cabeleireiro: ['cabelo', 'salao', 'escova', 'tintura', 'corte'],
  Chaveiro: ['chave', 'fechadura', 'porta', 'copia'],
  Churrasqueiro: ['churrasco', 'carne', 'evento', 'festa'],
  Costureira: ['costura', 'roupa', 'bainha', 'conserto', 'vestido'],
  'Cozinheiro particular': ['comida', 'marmita', 'cozinha', 'chef', 'refeicao'],
  'Cuidador de idosos': ['idoso', 'acompanhante', 'saude'],
  Depiladora: ['depilacao', 'cera', 'estetica'],
  'Desenvolvedor autônomo': ['programador', 'site', 'app', 'software', 'sistema', 'dev'],
  Designer: ['arte', 'logo', 'grafico', 'identidade visual', 'canva'],
  Diarista: ['faxina', 'limpeza', 'casa', 'domestica'],
  'Doceiro artesanal': ['doce', 'brigadeiro', 'trufa', 'chocolate', 'sobremesa'],
  'Editor de vídeo': ['video', 'edicao', 'reels', 'youtube', 'filmagem'],
  Eletricista: ['eletrica', 'fiacao', 'tomada', 'luz', 'disjuntor', 'energia'],
  Encanador: ['cano', 'hidraulica', 'vazamento', 'torneira', 'encanamento'],
  Esteticista: ['pele', 'limpeza de pele', 'estetica', 'beleza', 'sobrancelha'],
  Fotógrafo: ['foto', 'ensaio', 'casamento', 'camera', 'fotografia'],
  Gesseiro: ['gesso', 'drywall', 'forro', 'sanca'],
  'Guia de turismo': ['turismo', 'passeio', 'viagem', 'excursao'],
  'Instalador de ar-condicionado': ['ar condicionado', 'climatizacao', 'split', 'refrigeracao'],
  Jardineiro: ['jardim', 'grama', 'poda', 'planta', 'paisagismo'],
  'Lavador de estofados': ['sofa', 'colchao', 'tapete', 'higienizacao'],
  'Manicure e Pedicure': ['unha', 'esmalte', 'nail', 'gel', 'alongamento'],
  Maquiador: ['maquiagem', 'make', 'noiva', 'beleza'],
  Marceneiro: ['madeira', 'movel', 'moveis', 'armario', 'planejado'],
  Massoterapeuta: ['massagem', 'relaxamento', 'drenagem'],
  Mecânico: ['carro', 'moto', 'oficina', 'motor', 'automovel'],
  'Motoboy/Entregador': ['ifood', 'rappi', 'entrega', 'delivery', 'moto', 'frete'],
  'Motorista de aplicativo': ['uber', '99', 'indriver', 'carro', 'corrida', 'passageiro'],
  Músico: ['musica', 'show', 'cantor', 'banda', 'instrumento', 'evento'],
  'Padeiro artesanal': ['pao', 'padaria', 'fermentacao', 'salgado'],
  'Passeador de cães': ['cachorro', 'cao', 'pet', 'dog walker', 'animal'],
  Pedreiro: ['obra', 'reforma', 'construcao', 'alvenaria', 'reboco'],
  'Personal Trainer': ['academia', 'treino', 'exercicio', 'fitness', 'educacao fisica'],
  Pintor: ['pintura', 'tinta', 'parede', 'textura', 'reforma'],
  Podólogo: ['pe', 'podologia', 'unha encravada'],
  'Professor particular': ['aula', 'reforco', 'ingles', 'ensino', 'tutor'],
  'Reparo de eletrodomésticos': ['geladeira', 'maquina de lavar', 'microondas', 'conserto'],
  Sapateiro: ['sapato', 'tenis', 'calcado', 'bolsa', 'conserto'],
  Serralheiro: ['ferro', 'portao', 'grade', 'serralheria', 'aluminio'],
  'Social media': ['instagram', 'redes sociais', 'post', 'marketing', 'conteudo'],
  Soldador: ['solda', 'metal', 'estrutura'],
  Tapeceiro: ['estofado', 'sofa', 'poltrona', 'tecido'],
  'Técnico de informática': ['computador', 'notebook', 'pc', 'celular', 'formatacao', 'ti'],
  Tradutor: ['traducao', 'ingles', 'espanhol', 'idioma', 'texto'],
  Vidraceiro: ['vidro', 'box', 'espelho', 'blindex', 'janela'],
  'Vendedor ambulante de alimentos': ['pastel', 'pastel na rua', 'cachorro quente', 'pipoca', 'lanche ambulante', 'comida na rua'],
  'Comerciante de calçados': ['chinelo', 'chinelos', 'sapato', 'tenis', 'calçado'],
  'Pintor de parede': ['parede', 'casa', 'residencial', 'edificio'],
  'Pintor de automóveis': ['carro', 'automotivo', 'veiculo', 'funilaria'],
  Pastilheiro: ['pastilha', 'revestimento', 'azulejo'],
  'Artesão em madeira': ['artesanato madeira', 'escultura madeira', 'arte em madeira'],
  'Artesão em cerâmica': ['artesanato ceramica', 'vaso ceramica', 'ceramista'],
  'Artesão em couro': ['artesanato couro', 'bolsa couro', 'arte couro'],
  'Artesão de bijuterias': ['bijuteria', 'bijuterias', 'colar', 'pulseira artesanal'],
  'Costureira sob medida': ['roupa sob medida', 'alfaiataria', 'vestido sob medida'],
  'Costureira de roupas': ['costura produção', 'confecção roupas', 'roupa pronta'],
  'Assentador de pisos': ['assentador', 'piso', 'porcelanato', 'revestimento', 'azulejo'],
};

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterProfessions(query: string): string[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return PROFESSIONS;

  const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean);

  const scored: { name: string; score: number }[] = [];

  for (const name of PROFESSIONS) {
    const normalizedName = normalizeText(name);
    const keywords = (PROFESSION_KEYWORDS[name] ?? []).map(normalizeText);
    const searchable = `${normalizedName} ${keywords.join(' ')}`;

    const matchesAllTerms = queryTerms.every((term) => searchable.includes(term));
    if (!matchesAllTerms) continue;

    let score = 3;
    if (normalizedName.startsWith(normalizedQuery)) {
      score = 0;
    } else if (
      normalizedName
        .split(/[\s/]+/)
        .some((word) => word.startsWith(normalizedQuery))
    ) {
      score = 1;
    } else if (normalizedName.includes(normalizedQuery)) {
      score = 2;
    }

    scored.push({ name, score });
  }

  scored.sort((a, b) => {
    if (a.score !== b.score) return a.score - b.score;
    return a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
  });

  return scored.map((item) => item.name);
}
