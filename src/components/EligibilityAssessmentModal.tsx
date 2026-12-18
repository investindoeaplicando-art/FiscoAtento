import { useEffect, useState } from 'react';
import { ChevronLeft, X } from 'lucide-react';
import { getProfessionReview } from '../data/professionCatalog';

type Answer = boolean | null;
type Answers = {
  optedMei: Answer;
  participatesInCompany: Answer;
  multipleEstablishments: Answer;
  assignsLabor: Answer;
  tooManyEmployees: Answer;
  allRevenueRecorded: Answer;
};

const STORAGE_KEY = 'fisco_atento_assessment_answers';

const QUESTIONS: {
  key: keyof Answers;
  title: string;
  help: string;
}[] = [
  {
    key: 'optedMei',
    title: 'Você já é MEI ou fez a opção pelo MEI?',
    help: 'Considere se você tem MEI ativo ou se já escolheu esse regime.',
  },
  {
    key: 'participatesInCompany',
    title: 'Você é titular, sócio ou administrador de outra empresa?',
    help: 'Não conte apenas um emprego com carteira assinada. A pergunta é sobre participação ou administração de empresa.',
  },
  {
    key: 'multipleEstablishments',
    title: 'Você mantém mais de um estabelecimento para exercer sua atividade?',
    help: 'Por exemplo: duas lojas, oficinas ou locais fixos próprios de atendimento.',
  },
  {
    key: 'assignsLabor',
    title: 'Você coloca trabalhadores à disposição de uma empresa para prestar serviços contínuos?',
    help: 'Isso pode ocorrer quando uma empresa mantém trabalhadores à disposição dela, nas próprias dependências ou nas de terceiros.',
  },
  {
    key: 'tooManyEmployees',
    title: 'Você contrata mais empregados do que o permitido para o ano de referência?',
    help: 'O limite de empregados permitido ao MEI muda conforme o ano. Se não tiver empregados, responda Não.',
  },
  {
    key: 'allRevenueRecorded',
    title: 'Você registrou aqui todo o dinheiro recebido por essa atividade neste ano?',
    help: 'Conte também os pagamentos recebidos em dinheiro, Pix ou por outros meios. Se faltou algum valor, responda Não.',
  },
];

function emptyAnswers(): Answers {
  return {
    optedMei: null,
    participatesInCompany: null,
    multipleEstablishments: null,
    assignsLabor: null,
    tooManyEmployees: null,
    allRevenueRecorded: null,
  };
}

function readAnswers(profession: string): Answers {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}:${profession.trim().toLocaleLowerCase('pt-BR')}`);
    if (!raw) return emptyAnswers();
    const parsed = JSON.parse(raw) as Partial<Answers>;
    const empty = emptyAnswers();
    return Object.fromEntries(
      Object.keys(empty).map((key) => [
        key,
        typeof parsed[key as keyof Answers] === 'boolean' ? parsed[key as keyof Answers] : null,
      ]),
    ) as Answers;
  } catch {
    return emptyAnswers();
  }
}

interface EligibilityAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  profession: string;
  annualRevenue: number;
  annualLimit: number | null;
  fiscalYear: number;
}

export function EligibilityAssessmentModal({
  isOpen,
  onClose,
  profession,
  annualRevenue,
  annualLimit,
  fiscalYear,
}: EligibilityAssessmentModalProps) {
  const [answers, setAnswers] = useState<Answers>(() => readAnswers(profession));
  const [step, setStep] = useState(0);
  const [loadedForKey, setLoadedForKey] = useState<string | null>(null);
  const professionKey = `${STORAGE_KEY}:${profession.trim().toLocaleLowerCase('pt-BR')}`;

  useEffect(() => {
    if (loadedForKey !== professionKey) return;
    try {
      localStorage.setItem(professionKey, JSON.stringify(answers));
    } catch {
      // O questionário continua utilizável mesmo se o armazenamento estiver indisponível.
    }
  }, [answers, loadedForKey, professionKey]);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setAnswers(readAnswers(profession));
      setLoadedForKey(professionKey);
    } else {
      setLoadedForKey(null);
    }
  }, [isOpen, profession, professionKey]);

  if (!isOpen) return null;

  const answeredCount = Object.values(answers).filter((value) => value !== null).length;
  const complete = answeredCount === QUESTIONS.length;
  const hasPotentialBlocker = answers.optedMei === true
    || answers.participatesInCompany === true
    || answers.multipleEstablishments === true
    || answers.assignsLabor === true
    || answers.tooManyEmployees === true;
  const review = getProfessionReview(profession);
  const activityConfirmed = review.status === 'listed';
  const revenueConfirmed = answers.allRevenueRecorded === true;
  const revenueBelowLimit = annualLimit !== null && annualRevenue < annualLimit;
  const currentQuestion = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];
  const currentAnswer = answers[currentQuestion.key];

  function answer(value: boolean) {
    setAnswers((previous) => ({ ...previous, [currentQuestion.key]: value }));
  }

  function reset() {
    setAnswers(emptyAnswers());
    setStep(0);
  }

  let resultTitle = 'Ainda não foi possível concluir sua análise';
  let resultMessage = 'Precisamos de mais informações antes de orientar você.';
  let resultTone = 'border-amber-200 bg-amber-50';

  if (answers.optedMei === true) {
    resultTitle = 'Você informou que já é MEI';
    resultMessage = 'A análise para nanoempreendedor não se aplica enquanto você estiver enquadrado como MEI.';
    resultTone = 'border-blue-200 bg-blue-50';
  } else if (
    answers.participatesInCompany === true
    || answers.multipleEstablishments === true
    || answers.assignsLabor === true
    || answers.tooManyEmployees === true
  ) {
    resultTitle = 'Encontramos um ponto que exige atenção';
    resultMessage = 'Uma de suas respostas pode indicar impedimento. É necessário conferir a regra específica antes de concluir sua situação.';
    resultTone = 'border-amber-200 bg-amber-50';
  } else if (!activityConfirmed) {
    resultTitle = 'Precisamos confirmar sua atividade';
    resultMessage = review.status === 'needs_detail'
      ? 'A descrição escolhida pode corresponder a ocupações diferentes. Precisamos identificar o serviço exato antes de confirmar o enquadramento.'
      : 'Ainda não há uma correspondência oficial validada para esta atividade no catálogo do aplicativo. Isso não significa que ela seja proibida.';
    resultTone = 'border-amber-200 bg-amber-50';
  } else if (!revenueConfirmed) {
    resultTitle = 'Precisamos confirmar seus recebimentos';
    resultMessage = 'Você informou que pode haver valores ainda não registrados. Atualize os lançamentos para que o aplicativo consiga comparar a receita anual.';
    resultTone = 'border-amber-200 bg-amber-50';
  } else if (annualLimit === null) {
    resultTitle = 'Limite anual ainda não disponível';
    resultMessage = 'O aplicativo ainda não tem uma referência legal cadastrada para este ano. Não é possível concluir a análise financeira.';
    resultTone = 'border-amber-200 bg-amber-50';
  } else if (!revenueBelowLimit) {
    resultTitle = 'A referência anual foi atingida';
    resultMessage = `Os recebimentos registrados (R$ ${annualRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}) atingiram ou ultrapassaram a referência de menos de R$ ${annualLimit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}. Com esses valores, o requisito de receita não está atendido.`;
    resultTone = 'border-red-200 bg-red-50';
  } else {
    resultTitle = 'Os dados informados são compatíveis';
    resultMessage = 'Sua atividade consta na lista oficial, suas respostas não apontaram os impedimentos perguntados e os recebimentos registrados estão abaixo da referência anual.';
    resultTone = 'border-green-200 bg-green-50';
  }

  return (
    <div
      className="absolute inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assessment-title"
    >
      <div className="flex w-full max-w-[480px] max-h-[calc(100dvh-24px)] flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-2xl">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#F0F1F3] px-4 py-3">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-[#8A6500]">Análise da sua atividade</p>
            <h2 id="assessment-title" className="font-display text-[18px] font-bold leading-tight text-[#111827]">Vamos entender sua situação</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar questionário" className="flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl hover:bg-[#F3F4F6]">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">
          <div className="mb-4 rounded-xl bg-[#F8F9FA] p-3">
            <p className="text-[14px] text-[#6B7280]">Atividade informada</p>
            <p className="text-[16px] font-semibold text-[#111827]">{profession || 'Não informada'}</p>
            <p className="mt-1 text-[13px] text-[#6B7280]">Recebimentos registrados em {fiscalYear}: R$ {annualRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
            {annualLimit !== null && <p className="text-[13px] text-[#6B7280]">Referência anual: menos de R$ {annualLimit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>}
          </div>

          {!complete ? (
            <>
              <div className="mb-2 flex items-center justify-between text-[12px] text-[#6B7280]">
                <span>Pergunta {step + 1} de {QUESTIONS.length}</span>
                <span>{answeredCount} respondidas</span>
              </div>
              <div className="mb-4 h-2 overflow-hidden rounded-full bg-[#E5E7EB]">
                <div className="h-full bg-[#B8860B] transition-all" style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }} />
              </div>
              <h3 className="font-display text-[20px] font-bold leading-snug text-[#111827]">
                {currentQuestion.key === 'tooManyEmployees'
                  ? (fiscalYear >= 2027 ? 'Você contrata mais de dois empregados?' : 'Você contrata mais de um empregado?')
                  : currentQuestion.title}
              </h3>
              <p className="mb-4 mt-2 text-[16px] leading-relaxed text-[#6B7280]">{currentQuestion.help}</p>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => answer(true)} className={`min-h-[54px] rounded-xl border text-[17px] font-bold ${currentAnswer === true ? 'border-[#B8860B] bg-amber-50 text-[#6B4D00]' : 'border-[#D1D5DB] text-[#111827]'}`}>Sim</button>
                <button type="button" onClick={() => answer(false)} className={`min-h-[54px] rounded-xl border text-[17px] font-bold ${currentAnswer === false ? 'border-[#B8860B] bg-amber-50 text-[#6B4D00]' : 'border-[#D1D5DB] text-[#111827]'}`}>Não</button>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className={`rounded-xl border p-4 ${resultTone}`}>
                <h3 className="text-[17px] font-bold text-[#111827]">{resultTitle}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#374151]">{resultMessage}</p>
              </div>
              <div className="rounded-xl bg-[#F8F9FA] p-3">
                <p className="text-[14px] font-semibold text-[#111827]">O que foi verificado</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-[#4B5563]">
                  <li>Suas respostas às perguntas iniciais.</li>
                  <li>{activityConfirmed ? 'A ocupação correspondente foi localizada no catálogo oficial.' : 'A ocupação ainda precisa de confirmação individual.'}</li>
                  <li>{revenueConfirmed ? 'Você confirmou que registrou todos os recebimentos desta atividade.' : 'Ainda falta confirmar se todos os recebimentos foram registrados.'}</li>
                </ul>
              </div>
              <p className="text-[13px] leading-relaxed text-[#6B7280]">
                {resultTitle === 'Os dados informados são compatíveis'
                  ? 'Esta é uma triagem automatizada com base nas informações fornecidas, não uma certidão nem uma confirmação definitiva de obrigação ou dispensa de CNPJ.'
                  : 'As respostas ficam salvas neste aparelho. Você pode voltar, completar as informações e consultar novamente.'}
              </p>
            </div>
          )}
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[#F0F1F3] bg-white px-4 py-3">
          {!complete ? (
            <>
              <button type="button" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))} className="flex min-h-[44px] items-center gap-1 rounded-xl px-2 text-[14px] font-semibold text-[#6B7280] disabled:opacity-30">
                <ChevronLeft className="h-4 w-4" /> Voltar
              </button>
              <button type="button" disabled={currentAnswer === null} onClick={() => setStep((value) => value + 1)} className="min-h-[46px] rounded-xl bg-[#D4AF37] px-5 text-[14px] font-bold text-[#111827] disabled:opacity-40">
                {step === QUESTIONS.length - 1 ? 'Ver resultado' : 'Próxima'}
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={reset} className="min-h-[44px] rounded-xl border border-[#D1D5DB] px-3 text-[13px] font-semibold text-[#374151]">Revisar respostas</button>
              <button type="button" onClick={onClose} className="min-h-[46px] rounded-xl bg-[#D4AF37] px-4 text-[14px] font-bold text-[#111827]">Voltar ao painel</button>
            </>
          )}
        </footer>
      </div>
    </div>
  );
}
