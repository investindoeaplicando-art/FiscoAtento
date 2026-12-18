import { useEffect, useState } from 'react';
import { ChevronLeft, X } from 'lucide-react';

type Answer = boolean | null;
type Answers = {
  optedMei: Answer;
  participatesInCompany: Answer;
  multipleEstablishments: Answer;
  assignsLabor: Answer;
  tooManyEmployees: Answer;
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
];

function readAnswers(profession: string): Answers {
  const empty: Answers = {
    optedMei: null,
    participatesInCompany: null,
    multipleEstablishments: null,
    assignsLabor: null,
    tooManyEmployees: null,
  };
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}:${profession.trim().toLocaleLowerCase('pt-BR')}`);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<Answers>;
    return { ...empty, ...parsed };
  } catch {
    return empty;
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

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}:${profession.trim().toLocaleLowerCase('pt-BR')}`, JSON.stringify(answers));
    } catch {
      // O questionário continua utilizável mesmo se o armazenamento estiver indisponível.
    }
  }, [answers]);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setAnswers(readAnswers(profession));
    }
  }, [isOpen, profession]);

  if (!isOpen) return null;

  const answeredCount = Object.values(answers).filter((value) => value !== null).length;
  const complete = answeredCount === QUESTIONS.length;
  const hasPotentialBlocker = answers.optedMei === true
    || answers.participatesInCompany === true
    || answers.multipleEstablishments === true
    || answers.assignsLabor === true
    || answers.tooManyEmployees === true;
  const currentQuestion = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];
  const currentAnswer = answers[currentQuestion.key];

  function answer(value: boolean) {
    setAnswers((previous) => ({ ...previous, [currentQuestion.key]: value }));
  }

  function reset() {
    const empty: Answers = {
      optedMei: null,
      participatesInCompany: null,
      multipleEstablishments: null,
      assignsLabor: null,
      tooManyEmployees: null,
    };
    setAnswers(empty);
    setStep(0);
  }

  return (
    <div className="absolute inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="assessment-title">
      <div className="w-full max-h-[92%] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl text-[16px]">
        <header className="flex items-center justify-between gap-3 mb-4">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-wide text-[#8A6500]">Análise da sua atividade</p>
            <h2 id="assessment-title" className="font-display text-[19px] font-bold text-[#111827]">Vamos entender sua situação</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar questionário" className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-[#F3F4F6]">
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="rounded-xl bg-[#F8F9FA] p-3 mb-4">
          <p className="text-[18px] text-[#6B7280]">Atividade informada</p>
          <p className="font-semibold text-[15px] text-[#111827]">{profession || 'Não informada'}</p>
          <p className="text-[12px] text-[#6B7280] mt-1">Recebimentos registrados em {fiscalYear}: R$ {annualRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          {annualLimit !== null && <p className="text-[12px] text-[#6B7280]">Referência anual: menos de R$ {annualLimit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>}
        </div>

        {!complete ? (
          <>
            <div className="flex items-center justify-between text-[12px] text-[#6B7280] mb-2">
              <span>Pergunta {step + 1} de {QUESTIONS.length}</span>
              <span>{answeredCount} respondidas</span>
            </div>
            <div className="h-2 rounded-full bg-[#E5E7EB] overflow-hidden mb-5">
              <div className="h-full bg-[#B8860B] transition-all" style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }} />
            </div>
            <h3 className="font-display text-[21px] leading-snug font-bold text-[#111827]">{currentQuestion.key === 'tooManyEmployees' ? (fiscalYear >= 2027 ? 'Você contrata mais de dois empregados?' : 'Você contrata mais de um empregado?') : currentQuestion.title}</h3>
            <p className="text-[18px] leading-relaxed text-[#6B7280] mt-2 mb-5">{currentQuestion.help}</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => answer(true)} className={`min-h-[58px] rounded-xl border text-[18px] font-bold ${currentAnswer === true ? 'border-[#B8860B] bg-amber-50 text-[#6B4D00]' : 'border-[#D1D5DB] text-[#111827]'}`}>Sim</button>
              <button type="button" onClick={() => answer(false)} className={`min-h-[54px] rounded-xl border font-bold ${currentAnswer === false ? 'border-[#B8860B] bg-amber-50 text-[#6B4D00]' : 'border-[#D1D5DB] text-[#111827]'}`}>Não</button>
            </div>
            <div className="flex items-center justify-between mt-5">
              <button type="button" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))} className="min-h-[44px] px-3 flex items-center gap-1 text-[13px] font-semibold text-[#6B7280] disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" /> Voltar
              </button>
              <button type="button" disabled={currentAnswer === null} onClick={() => setStep((value) => value + 1)} className="min-h-[44px] px-5 rounded-xl bg-[#D4AF37] text-[#111827] font-bold text-[13px] disabled:opacity-40">
                {step === QUESTIONS.length - 1 ? 'Concluir respostas' : 'Próxima'}
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            <div className={`rounded-xl p-4 ${hasPotentialBlocker ? 'bg-amber-50 border border-amber-200' : 'bg-blue-50 border border-blue-200'}`}>
              <h3 className="font-bold text-[16px] text-[#111827]">{hasPotentialBlocker ? 'Encontramos um ponto que precisa de atenção' : 'Primeira etapa concluída'}</h3>
              <p className="text-[13px] leading-relaxed text-[#374151] mt-2">
                {hasPotentialBlocker
                  ? 'Uma ou mais respostas indicam uma condição que pode impedir o enquadramento como nanoempreendedor. Precisamos conferir a regra aplicável antes de orientar você.'
                  : 'Suas respostas não indicaram esses impedimentos iniciais. Ainda precisamos confirmar a ocupação oficial e a receita bruta considerada pela legislação.'}
              </p>
            </div>
            <p className="text-[12px] leading-relaxed text-[#6B7280]">Esta é uma análise inicial, não uma confirmação definitiva. O aplicativo ainda precisa conferir a atividade no Anexo XI e considerar toda a receita bruta da atividade, inclusive valores que não tenham sido registrados aqui. Esta etapa também não determina, sozinha, se existe obrigação de inscrição no CNPJ técnico.</p>
            <div className="flex gap-2">
              <button type="button" onClick={reset} className="flex-1 min-h-[46px] rounded-xl border border-[#D1D5DB] text-[13px] font-semibold text-[#374151]">Revisar respostas</button>
              <button type="button" onClick={onClose} className="flex-1 min-h-[46px] rounded-xl bg-[#D4AF37] text-[13px] font-bold text-[#111827]">Concluir</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
