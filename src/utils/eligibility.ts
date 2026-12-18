import type { ProfessionReviewStatus } from '../data/professionCatalog';

export type EligibilityResultCode =
  | 'nano_eligible'
  | 'mei_already'
  | 'requirements_review_required'
  | 'revenue_limit_reached'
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
      'Você já tem MEI para este trabalho',
      'Esta análise é para quem trabalha por conta própria sem MEI. Continue acompanhando suas receitas e as obrigações do seu MEI.',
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
      'Falta responder uma pergunta para concluir a análise.',
    );
  }

  if (
    input.participatesInCompany === true
    || input.multipleEstablishments === true
  ) {
    return result(
      'requirements_review_required',
      'Precisamos conferir sua situação',
      'Uma das suas respostas impede o enquadramento como nanoempreendedor. Isso não significa, por si só, que você precise abrir uma empresa ou fazer um CNPJ. Procure orientação para saber qual cadastro se aplica ao seu trabalho.',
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
      'Ainda precisamos confirmar exatamente qual trabalho você faz. Não vamos afirmar que está tudo certo nem indicar um cadastro sem essa conferência.',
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
      'revenue_limit_reached',
      'Seus recebimentos chegaram ao limite',
      'Pelo valor informado, você não atende ao limite de receita do nanoempreendedor. Isso não significa, sozinho, que precise abrir uma empresa ou fazer um CNPJ. Procure orientação para conferir como regularizar sua atividade.',
    );
  }

  return result(
    'nano_eligible',
    'Sua situação está dentro das condições verificadas',
    'Pelas respostas e pelos recebimentos informados, você está dentro das condições verificadas nesta análise. Continue registrando tudo o que receber e mantenha seus dados atualizados.',
  );
}
