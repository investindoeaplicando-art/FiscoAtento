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

O questionário em `src/components/EligibilityAssessmentModal.tsx` foi substituído por um fluxo adaptativo. Ele pergunta: (1) se a pessoa já é MEI para a atividade; (2) se participa de outra empresa como titular, sócia ou administradora; (3) se mantém mais de um estabelecimento; (4) quando necessário, qual é a modalidade concreta da atividade; e (5) se há receita de outras atividades que ainda não esteja registrada no aplicativo. A pergunta sobre empregados foi removida porque contratar empregado não é impedimento geral no § 4º vigente do art. 18-A; a pergunta sobre disponibilizar trabalhadores também foi removida por não constar como impedimento autônomo nesse dispositivo. A confirmação genérica de todos os recebimentos foi substituída pelo cálculo automático dos lançamentos e por uma pergunta objetiva sobre outras atividades não registradas.

As respostas ficam salvas localmente na versão 2 do questionário. O cálculo soma a receita da atividade selecionada, as demais atividades já lançadas e, se informada, a receita externa ainda não lançada. Para motorista de aplicativo e motoboy/entregador, o fluxo pergunta se o serviço efetivamente é transporte privado individual de passageiros ou entrega de bens; somente nesse caso aplica 25% à receita daquela atividade. As demais receitas permanecem consideradas integralmente, conforme o art. 26, § 10, da LC 214/2025, com redação da LC 227/2026.

**Distinção obrigatória de resultados:** a análise separa a situação de MEI, as condições verificadas para nanoempreendedor e os casos que precisam de orientação adicional. Não ser nano, inclusive por ultrapassar a referência de receita ou por incorrer em impedimento, não significa automaticamente que a pessoa precise abrir empresa ou inscrever-se como PFAE. A eventual obrigação de inscrição depende da condição de contribuinte do IBS/CBS e das regras aplicáveis ao caso. O motor não deve concluir que há obrigação de PFAE sem dados suficientes para verificar essa condição. A inscrição PFAE é cadastral e não transforma a pessoa física em pessoa jurídica.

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
- Atingir ou ultrapassar a referência financeira não significa, isoladamente, obrigação automática de abrir CNPJ ou constituir empresa. O aplicativo deve informar que a condição de nano não foi atendida pelo critério de receita e orientar a conferência da situação, sem afirmar que PFAE é obrigatório.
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
2. Expandir e revisar as perguntas adaptativas para todas as atividades do seletor, incluindo regras específicas de receita e situações de prestação de serviço, sempre vinculadas à redação vigente das normas.
3. Validar a conferência automática da receita bruta total, incluindo outras atividades e regras especiais, sem depender apenas dos lançamentos do aplicativo. O protótipo já soma atividades registradas e permite informar receitas externas não lançadas.
4. Fazer revisão jurídica/contábil das regras e datas de vigência, inclusive da regra de 25%.
5. Implementar atualização controlada do catálogo e das regras, com fonte, data de vigência, revisão e testes. Nesta etapa, o catálogo ampliado ainda cobre apenas parte das atividades do seletor.
6. Não exibir resultado conclusivo de elegibilidade enquanto qualquer requisito estiver desconhecido ou não validado.
