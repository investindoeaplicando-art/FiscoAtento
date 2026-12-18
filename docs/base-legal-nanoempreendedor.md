# Base legal inicial — Fisco Atento

**Escopo:** acompanhamento preventivo de recebimentos de pessoas físicas que trabalham por conta própria, com foco no possível enquadramento como nanoempreendedor. Este documento não substitui análise individual nem orientação profissional.

## Requisitos legais para análise de nanoempreendedor

A orientação institucional da Receita Federal (Guia CNPJ para Pessoas Físicas, versão 1.2, dezembro de 2026, pergunta 16) apresenta quatro condições:
1. A pessoa física não pode ter optado pelo regime MEI.
2. A receita bruta anual deve ser inferior à metade do limite anual do MEI.
3. Não pode incorrer nos impedimentos legais aplicáveis à opção pelo MEI.
4. Deve exercer atividade que conste entre as ocupações autorizadas ao MEI, no Anexo XI da Resolução CGSN nº 140/2018.

A verificação da ocupação não pode ser feita apenas por semelhança textual ou por uma classificação CBO. É necessário relacionar a atividade efetivamente exercida à ocupação oficial descrita na primeira coluna do Anexo XI vigente. O CNAE é informação auxiliar: a Receita orienta que não se considere permitida uma ocupação apenas porque seu CNAE aparece na tabela.

## Catálogo inicial de ocupações

Em 17/12/2026 foi ampliada a conferência individual das atividades populares do aplicativo contra o Anexo XI oficial da Resolução CGSN nº 140/2018, consultado na página de normas da Receita Federal. A base de código fica em `src/data/professionCatalog.ts`. A conferência desta etapa inclui, entre outras, correspondências para vendedor ambulante de produtos alimentícios, comerciante de calçados, pintor de parede, pintor de automóveis, gesseiro, pastilheiro, artesãos por material e costureiros por tipo de confecção.

O catálogo distingue três situações:

- `listed`: foi localizada uma ocupação oficial com correspondência direta para o nome popular cadastrado;
- `needs_detail`: o nome popular pode representar ocupações oficiais diferentes, ou possui escopo mais amplo que a descrição oficial; é necessário esclarecer qual serviço é prestado;
- `not_reviewed`: a atividade ainda não foi conferida individualmente. Isso não significa que seja proibida.

A correspondência deve considerar a primeira coluna do Anexo XI (ocupação), não apenas o CNAE. A Receita Federal alerta que um mesmo CNAE pode abranger ocupações que não estão todas autorizadas. Sinônimos e palavras-chave servem para busca, mas não comprovam enquadramento.

A indicação `listed` é um estado interno do catálogo e não deve ser apresentada isoladamente como resultado ao usuário. Ela confirma somente que uma ocupação oficial foi localizada. Não confirma elegibilidade ao nanoempreendedor, que ainda depende de receita e dos demais requisitos legais. Sinônimos só podem ser associados quando descrevem a mesma atividade concreta; por exemplo, “vendedor de chinelos” só é associado a comerciante de calçados quando a atividade é revenda, não fabricação ou conserto.

O catálogo ampliado nesta etapa ainda não é uma cópia integral do Anexo XI. Atividades genéricas como “artesão”, “pintor” e “costureira” devem conduzir a uma pergunta curta para identificar o tipo real de trabalho. O catálogo deve ser completado, versionado e revisado sempre que o Anexo XI mudar.

## Questionário inicial de verificação

O questionário atual em `src/components/EligibilityAssessmentModal.tsx` ainda é um protótipo e não deve ser tratado como motor jurídico concluído. A próxima versão deve perguntar somente fatos que alterem a análise: opção pelo MEI; participação em outra empresa como titular, sócio ou administrador; mais de um estabelecimento; e, quando a atividade exigir, a forma concreta de prestação do serviço. Não se deve perguntar ao usuário se ele conhece o limite legal, se sabe classificar CNAE ou se pesquisou o Anexo XI. Também não se deve considerar “ter empregado” um impedimento genérico sem base na redação vigente: o inciso IV do § 4º do art. 18-A da LC 123/2006 foi revogado.

As respostas são armazenadas localmente no aparelho. A receita bruta deve ser calculada a partir dos registros de todas as atividades econômicas da pessoa no ano-calendário, e não apenas dos lançamentos vinculados a uma profissão escolhida. Se houver outra atividade econômica, o sistema deverá somar suas receitas ou coletar o valor correspondente de modo simples. Não se deve pedir confirmação genérica de “todos os recebimentos” quando o aplicativo puder fazer o cálculo a partir dos dados registrados.

**Distinção obrigatória de resultados:** não ser nanoempreendedor não significa, por si só, que o CNPJ técnico seja automaticamente obrigatório. O Guia CNPJ para Pessoas Físicas, versão 1.2, explica que a pessoa que não for nano nem MEI pode atuar como pessoa física; quando estiver enquadrada como contribuinte do IBS/CBS, deverá inscrever-se no CNPJ como PFAE e recolher pelo regime regular. A análise deve separar: (a) elegibilidade como nano; (b) situação de MEI; e (c) obrigação de inscrição PFAE/CNPJ técnico. A inscrição PFAE é cadastral e não transforma a pessoa física em pessoa jurídica.

O guia institucional informa que o nanoempreendedor está dispensado da inscrição no CNPJ e da emissão dos documentos fiscais eletrônicos relacionados ao IBS/CBS até 31/12/2028, salvo se optar pelo regime regular do IBS/CBS. Essa dispensa não deve ser confundida com dispensa de outras obrigações eventualmente aplicáveis, como regras municipais, estaduais, previdenciárias ou de imposto de renda.

## Referências anuais usadas pelo protótipo

| Ano-calendário | Limite MEI de referência | Metade (nano) |
|---|---:|---:|
| 2026 | R$ 81.000,00 | R$ 40.500,00 |
| 2027 | R$ 110.000,00 | R$ 55.000,00 |
| 2028 | R$ 140.000,00 | R$ 70.000,00 |

A regra do nano exige receita **inferior** à metade do limite, não igual. Os limites de 2027 e 2028 decorrem da LC nº 238/2026, observadas as respectivas datas de produção de efeitos.

## Regra especial de transporte e entrega

O art. 26, § 10, da LC nº 214/2025, com redação da LC nº 227/2026, determina que, para fins de enquadramento como nanoempreendedor, seja considerada receita bruta equivalente a 25% do valor bruto mensal recebido pela pessoa física prestadora de:
- serviço de transporte privado individual de passageiros; ou
- serviço de entrega de bens, inclusive quando intermediado por plataformas digitais.

Não aplicar essa redução a toda pessoa que se autodeclare motorista, entregador ou motoboy. A natureza concreta do serviço precisa ser verificada. Até que exista um cadastro oficial de atividades e regras validado, o protótipo registra 100% dos recebimentos, de forma conservadora, e não concede a redução automaticamente.

## Início da atividade no decorrer do ano

O protótipo não aplica proporcionalidade de limite automaticamente. A regra específica de nanoempreendedor no art. 26, IV, da LC nº 214/2025 remete ao limite do art. 18-A, § 1º, e aos §§ 4º e 4º-B da LC nº 123/2006; não se deve importar automaticamente para o nano a regra proporcional do § 2º do art. 18-A sem fundamento normativo ou orientação oficial específica.

## Orientação do aplicativo

- Os percentuais de 50%, 75% e 80% são alertas preventivos de produto, não limites ou faixas definidos em lei. A referência atingida (100%) é tratada separadamente; a regra legal exige receita inferior à metade do limite MEI.
- Atingir ou ultrapassar a referência financeira não significa, isoladamente, obrigação automática de abrir CNPJ ou constituir empresa.
- A ocupação, os impedimentos e as demais condições precisam ser verificados.
- O CNPJ para Pessoa Física com Atividade Econômica (PFAE), também chamado CNPJ técnico, é cadastral e não transforma a pessoa física em pessoa jurídica.
- O nanoempreendedor está dispensado da inscrição no CNPJ até 31/12/2028, conforme o guia institucional consultado, ressalvadas alterações normativas e hipóteses específicas.

## Fontes oficiais

- Receita Federal — Guia CNPJ para Pessoas Físicas, versão 1.2 (dezembro de 2026): https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-da-pessoa-fisica/cnpj_para_pessoas_fisicas_guia_perguntas_respostas_1.2.pdf
- Receita Federal — Anexo XI da Resolução CGSN nº 140/2018, ocupações permitidas ao MEI: https://normas.receita.fazenda.gov.br/sijut2consulta/anexoOutros.action?idArquivoBinario=59531
- Receita Federal/Simples Nacional — Anexo XI em PDF (Tabela A e Tabela B): https://www8.receita.fazenda.gov.br/simplesnacional/arquivos/manual/anexo_xi.pdf
- Receita Federal — Manual de Desenquadramento do SIMEI, orientação para conferir a coluna “ocupação”: https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Manual_Desenquadramento_SIMEI.pdf
- LC nº 214/2025 compilada: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214compilado.htm
- LC nº 238/2026: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm
- Receita Federal — CNPJ da Pessoa Física: https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-da-pessoa-fisica

## Pendências antes de declarar o motor fiscal pronto

1. Completar a conferência de todas as atividades oferecidas no seletor e importar/versionar o Anexo XI oficial completo, com CNAEs, descrições e aliases populares.
2. Substituir o questionário protótipo por perguntas adaptativas, estritamente necessárias, e validar cada condição com a redação vigente do art. 18-A, § 4º, da LC 123/2006 e da Resolução CGSN 140/2018; retirar perguntas que não correspondam a impedimentos legais.
3. Implementar a conferência automática da receita bruta total, incluindo outras atividades e regras especiais, sem depender apenas dos lançamentos do aplicativo.
4. Fazer revisão jurídica/contábil das regras e datas de vigência, inclusive da regra de 25%.
5. Implementar atualização controlada do catálogo e das regras, com fonte, data de vigência, revisão e testes. Nesta etapa, o catálogo ampliado ainda cobre apenas parte das atividades do seletor.
6. Não exibir resultado conclusivo de elegibilidade enquanto qualquer requisito estiver desconhecido ou não validado.
