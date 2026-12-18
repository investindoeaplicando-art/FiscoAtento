import type { ProfessionReviewStatus } from '../data/professionCatalog';

export type EligibilityResultCode =
  | 'nano_eligible'
  | 'mei_already'
  | 'pfae_required'
  | 'activity_review_required'
  | 'missing_data';

export interface EligibilityInput {
  optedMei: boolean | null;
  participatesInCompany: boolean | null;
  multipleEstablishments: boolean | null;
  activityStatus: ProfessionReviewStatus;
  annualRevenue: number;
  otherActivityRevenue?: number | null;
  otherRecordedRevenue?: number;
  revenueFactor?: 1 | 0.25;
  annualLimit: number | null;
  hasOtherActivity?: boolean | null;
}

export interface EligibilityResult {
  code: EligibilityResultCode;
  title: string;
  message: string;
  assessedRevenue: number;
  annualLimit: number | null;
}

export function assessNanoEligibility(input: EligibilityInput): EligibilityResult {
  const otherRevenue = input.otherActivityRevenue ?? 0;
  const assessedRevenue = Math.max(0, input.annualRevenue) * (input.revenueFactor ?? 1)
    + Math.max(0, input.otherRecordedRevenue ?? 0)
    + Math.max(0, otherRevenue);

  const result = (
    code: EligibilityResultCode,
    title: string,
    message: string,
  ): EligibilityResult => ({
    code,
    title,
    message,
    assessedRevenue,
    annualLimit: input.annualLimit,
  });

  if (input.optedMei === true) {
    return result(
      'mei_already',
      'Você já está no MEI',
      'Para a atividade cadastrada como MEI, você já possui o CNPJ do MEI. Esta análise não indica a abertura de outro CNPJ técnico para a mesma atividade.',
    );
  }

  if (
    input.optedMei === null
    || input.participatesInCompany === null
    || input.multipleEstablishments === null
  ) {
    return result(
      'missing_data',
      'Falta uma informação',
      'Responda à pergunta indicada para concluir a análise.',
    );
  }

  if (
    input.participatesInCompany === true
    || input.multipleEstablishments === true
  ) {
    return result(
      'pfae_required',
      'Você não atende aos requisitos de nanoempreendedor',
      'A participação em outra empresa ou a existência de mais de um estabelecimento impede esse enquadramento. Como você exerce atividade econômica por conta própria, a inscrição como Pessoa Física com Atividade Econômica (CNPJ técnico) é necessária para as operações sujeitas ao IBS e à CBS.',
    );
  }

  if (
    input.hasOtherActivity === null
    || (input.hasOtherActivity && input.otherActivityRevenue == null)
  ) {
    return result(
      'missing_data',
      'Falta uma informação',
      'Responda à pergunta indicada para concluir a análise.',
    );
  }

  if (input.activityStatus !== 'listed') {
    return result(
      'activity_review_required',
      'Precisamos validar sua atividade',
      'A atividade ainda não tem uma correspondência oficial confirmada no catálogo. Isso não significa que seja proibida. O aplicativo não vai afirmar que você está dispensado nem exigir um CNPJ técnico sem validar a ocupação correta.',
    );
  }

  if (input.annualLimit == null || !Number.isFinite(input.annualLimit) || input.annualLimit <= 0) {
    return result(
      'missing_data',
      'Limite legal não disponível',
      'A referência legal deste ano ainda não está cadastrada. Atualize o aplicativo antes de usar esta análise.',
    );
  }

  if (assessedRevenue >= input.annualLimit) {
    return result(
      'pfae_required',
      'Você ultrapassou a faixa do nanoempreendedor',
      'Sua receita bruta considerada atingiu ou ultrapassou a metade do limite anual do MEI. Você deixa de atender ao requisito de nanoempreendedor e, por exercer atividade econômica de forma profissional, deve providenciar a inscrição como Pessoa Física com Atividade Econômica (CNPJ técnico), observadas as regras de transição e a data de início da obrigação.',
    );
  }

  return result(
    'nano_eligible',
    'Você atende aos requisitos de nanoempreendedor',
    'Com a atividade identificada, as respostas informadas e a receita registrada abaixo da metade do limite anual do MEI, você está dispensado do CNPJ técnico para fins de IBS e CBS enquanto continuar atendendo a essas condições e não optar pelo regime regular.',
  );
}
