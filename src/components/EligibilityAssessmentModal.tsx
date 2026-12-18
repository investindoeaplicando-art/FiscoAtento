import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { getProfessionReview } from '../data/professionCatalog';
import { assessNanoEligibility } from '../utils/eligibility';

type YesNo = boolean | null;

type Answers = {
  optedMei: YesNo;
  participatesInCompany: YesNo;
  multipleEstablishments: YesNo;
  selectedDetail: string;
  hasOtherActivity: YesNo;
  otherActivityRevenue: string;
  specialRevenueRule: YesNo;
};

const STORAGE_PREFIX = 'fisco_atento_assessment_v2:';
const PROFILE_STORAGE_KEY = 'fisco_atento_profile_assessment_v1';

const DETAIL_OPTIONS: Record<string, { value: string; label: string }[]> = {
  Artesão: [
    { value: 'Artesão em madeira', label: 'Trabalho com madeira' },
    { value: 'Artesão em cerâmica', label: 'Faço peças de cerâmica' },
    { value: 'Artesão em couro', label: 'Trabalho com couro' },
    { value: 'Artesão de bijuterias', label: 'Faço bijuterias' },
    { value: 'Artesão em borracha', label: 'Trabalho com borracha' },
    { value: 'Artesão em cimento', label: 'Faço peças de cimento' },
    { value: 'Artesão em cortiça e bambu', label: 'Trabalho com cortiça, bambu ou palha' },
    { value: 'Artesão em gesso', label: 'Faço peças de gesso' },
    { value: 'Artesão em louças e vidro', label: 'Trabalho com louça, vidro ou cristal' },
    { value: 'Artesão em mármore e pedras', label: 'Trabalho com mármore e outras pedras' },
    { value: 'Artesão em metais', label: 'Trabalho com metais' },
    { value: 'Artesão em metais preciosos', label: 'Trabalho com ouro e metais preciosos' },
    { value: 'Artesão em outros materiais', label: 'Trabalho com outros materiais' },
    { value: 'Artesão em papel', label: 'Faço artesanato em papel' },
    { value: 'Artesão em plástico', label: 'Trabalho com plástico' },
    { value: 'Artesão em vidro', label: 'Trabalho com vidro' },
    { value: 'Artesão têxtil', label: 'Faço artesanato têxtil' },
    { value: 'Outro tipo de artesanato', label: 'Outro tipo de artesanato' },
  ],
  Pintor: [
    { value: 'Pintor de parede', label: 'Pinto casas e paredes' },
    { value: 'Pintor de automóveis', label: 'Pinto carros e veículos' },
    { value: 'Outro tipo de pintura', label: 'Outro tipo de pintura' },
  ],
  Costureira: [
    { value: 'Costureira sob medida', label: 'Faço roupas sob medida' },
    { value: 'Costureira de roupas', label: 'Faço roupas em produção' },
    { value: 'Outro tipo de costura', label: 'Faço consertos ou outro tipo de costura' },
  ],
  'Assentador de pisos': [
    { value: 'Azulejista', label: 'Assento azulejos e revestimentos' },
    { value: 'Pastilheiro', label: 'Aplico pastilhas' },
    { value: 'Outro tipo de instalação de piso', label: 'Outro tipo de instalação' },
  ],
  Eletricista: [
    { value: 'Eletricista residencial e comercial', label: 'Faço instalações em casas e comércios' },
    { value: 'Eletricista de automóveis', label: 'Faço serviços elétricos em veículos' },
    { value: 'Outro tipo de serviço elétrico', label: 'Outro tipo de serviço elétrico' },
  ],
  Mecânico: [
    { value: 'Mecânico de veículos', label: 'Conserto carros e outros veículos' },
    { value: 'Mecânico de motocicletas', label: 'Conserto motos' },
    { value: 'Outro tipo de mecânica', label: 'Outro tipo de mecânica' },
  ],
  Churrasqueiro: [
    { value: 'Churrasqueiro ambulante', label: 'Trabalho como churrasqueiro ambulante' },
    { value: 'Churrasqueiro em domicílio', label: 'Faço churrasco em casas e eventos' },
    { value: 'Outro tipo de serviço', label: 'Outro tipo de serviço' },
  ],
  Serralheiro: [
    { value: 'Serralheiro exceto esquadrias', label: 'Faço serviços de serralheria, exceto esquadrias' },
    { value: 'Fabricação de esquadrias', label: 'Fabrico esquadrias' },
  ],
  Fotógrafo: [
    { value: 'Fotógrafo de eventos e retratos', label: 'Faço fotos de pessoas, eventos e produtos' },
    { value: 'Fotografia aérea ou submarina', label: 'Faço fotografia aérea ou submarina' },
  ],
};

function emptyAnswers(): Answers {
  return {
    optedMei: null,
    participatesInCompany: null,
    multipleEstablishments: null,
    selectedDetail: '',
    hasOtherActivity: null,
    otherActivityRevenue: '',
    specialRevenueRule: null,
  };
}

function readAnswers(profession: string, fiscalYear: number): Answers {
  const empty = emptyAnswers();
  const activityKey = `${STORAGE_PREFIX}${profession.trim().toLocaleLowerCase('pt-BR')}`;
  try {
    const profile = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || 'null') as (Partial<Answers> & { revenueYear?: number }) | null;
    const activity = JSON.parse(localStorage.getItem(activityKey) || 'null') as Partial<Answers> | null;
    const personal = profile ?? activity ?? {};
    return {
      optedMei: typeof personal.optedMei === 'boolean' ? personal.optedMei : empty.optedMei,
      participatesInCompany: typeof personal.participatesInCompany === 'boolean' ? personal.participatesInCompany : empty.participatesInCompany,
      multipleEstablishments: typeof personal.multipleEstablishments === 'boolean' ? personal.multipleEstablishments : empty.multipleEstablishments,
      hasOtherActivity: typeof personal.hasOtherActivity === 'boolean' ? personal.hasOtherActivity : empty.hasOtherActivity,
      otherActivityRevenue: profile?.revenueYear === fiscalYear && typeof profile.otherActivityRevenue === 'string' ? profile.otherActivityRevenue : empty.otherActivityRevenue,
      selectedDetail: typeof activity?.selectedDetail === 'string' ? activity.selectedDetail : '',
      specialRevenueRule: typeof activity?.specialRevenueRule === 'boolean' ? activity.specialRevenueRule : null,
    };
  } catch { return empty; }
}

interface EligibilityAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  profession: string;
  annualRevenue: number;
  annualLimit: number | null;
  otherRecordedRevenue: number;
  fiscalYear: number;
}

type Question =
  | { key: 'optedMei' | 'participatesInCompany' | 'multipleEstablishments' | 'hasOtherActivity' | 'specialRevenueRule'; title: string; help: string; kind: 'yesno' }
  | { key: 'activityDetail'; title: string; help: string; kind: 'choice'; options: { value: string; label: string }[] }
  | { key: 'otherActivityRevenue'; title: string; help: string; kind: 'amount' };

export function EligibilityAssessmentModal({
  isOpen,
  onClose,
  profession,
  annualRevenue,
  annualLimit,
  otherRecordedRevenue,
  fiscalYear,
}: EligibilityAssessmentModalProps) {
  const [answers, setAnswers] = useState<Answers>(() => readAnswers(profession, fiscalYear));
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loadedForKey, setLoadedForKey] = useState<string | null>(null);
  const storageKey = `${STORAGE_PREFIX}${profession.trim().toLocaleLowerCase('pt-BR')}`;

  const selectedProfession = answers.selectedDetail || profession;
  const review = getProfessionReview(selectedProfession);
  const detailOptions = DETAIL_OPTIONS[profession] ?? [];
  const questions: Question[] = useMemo(() => {
    const list: Question[] = [];
    if (answers.optedMei === null) list.push({ key: 'optedMei', kind: 'yesno', title: 'Você já tem MEI ativo?', help: 'Essa informação fica no seu perfil e vale para todas as atividades.' });
    if (answers.participatesInCompany === null) list.push({ key: 'participatesInCompany', kind: 'yesno', title: 'Você é dono, sócio ou administrador de outra empresa?', help: 'Não conte emprego com carteira assinada. Essa resposta fica no seu perfil.' });
    if (answers.multipleEstablishments === null) list.push({ key: 'multipleEstablishments', kind: 'yesno', title: 'Você tem mais de um estabelecimento?', help: 'Por exemplo: duas lojas, oficinas ou pontos comerciais próprios.' });

    if (review.status === 'needs_detail' && detailOptions.length > 0 && !answers.selectedDetail) {
      list.push({
        key: 'activityDetail',
        kind: 'choice',
        title: 'Qual opção descreve melhor o seu trabalho?',
        help: 'Escolha a opção mais parecida com o que você faz no dia a dia.',
        options: detailOptions,
      });
    }

    if ((profession === 'Motoboy/Entregador' || profession === 'Motorista de aplicativo') && answers.specialRevenueRule === null) {
      list.push({
        key: 'specialRevenueRule',
        kind: 'yesno',
        title: profession === 'Motorista de aplicativo'
          ? 'Você faz transporte particular de passageiros?'
          : 'Você faz entrega de produtos ou mercadorias?',
        help: 'A legislação considera apenas 25% do valor bruto recebido para essa atividade, quando se trata de transporte individual de passageiros ou entrega de bens.',
      });
    }

    if (answers.hasOtherActivity === null) list.push({ key: 'hasOtherActivity', kind: 'yesno', title: 'Você também ganha dinheiro com outro trabalho por conta própria?', help: 'Essa resposta fica no seu perfil e não será perguntada novamente em cada atividade.' });
    if (answers.hasOtherActivity === true) list.push({ key: 'otherActivityRevenue', kind: 'amount', title: 'Quanto recebeu neste ano com os outros trabalhos?', help: 'Informe somente o valor que ainda não está registrado no Fisco Atento.' });

    return list;
  }, [profession, review.status, detailOptions, answers.optedMei, answers.participatesInCompany, answers.multipleEstablishments, answers.selectedDetail, answers.specialRevenueRule, answers.hasOtherActivity, answers.otherActivityRevenue]);

  useEffect(() => {
    if (loadedForKey !== storageKey) return;
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify({
        optedMei: answers.optedMei, participatesInCompany: answers.participatesInCompany,
        multipleEstablishments: answers.multipleEstablishments, hasOtherActivity: answers.hasOtherActivity,
        otherActivityRevenue: answers.otherActivityRevenue, revenueYear: fiscalYear, version: 1,
        completed: answers.optedMei !== null && answers.participatesInCompany !== null
          && answers.multipleEstablishments !== null && answers.hasOtherActivity !== null
          && (answers.hasOtherActivity !== true || answers.otherActivityRevenue.trim() !== ''),
      }));
      localStorage.setItem(storageKey, JSON.stringify({ selectedDetail: answers.selectedDetail, specialRevenueRule: answers.specialRevenueRule, version: 3 }));
    } catch { /* armazenamento pode estar indisponível */ }
  }, [answers, showResult, loadedForKey, storageKey]);

  useEffect(() => {
    if (isOpen) {
      setStep(0); setShowResult(false); setAnswers(readAnswers(profession, fiscalYear)); setLoadedForKey(storageKey);
    } else setLoadedForKey(null);
  }, [isOpen, profession, storageKey, fiscalYear]);

  useEffect(() => { if (isOpen && questions.length === 0) setShowResult(true); }, [isOpen, questions.length]);

  if (!isOpen) return null;

  const currentQuestion = questions[0] ?? null;
  const isShowingResult = showResult || currentQuestion === null;
  const hasBlocker = answers.participatesInCompany === true || answers.multipleEstablishments === true;
  const otherRevenue = answers.hasOtherActivity === true
    ? Number(answers.otherActivityRevenue.replace(',', '.'))
    : 0;
  const revenueInputValid = answers.hasOtherActivity !== true
    || (answers.otherActivityRevenue.trim() !== '' && Number.isFinite(otherRevenue) && otherRevenue >= 0);
  const result = assessNanoEligibility({
    optedMei: answers.optedMei,
    participatesInCompany: answers.participatesInCompany,
    multipleEstablishments: answers.multipleEstablishments,
    activityStatus: review.status,
    annualRevenue,
    otherRecordedRevenue,
    revenueFactor: answers.specialRevenueRule === true ? 0.25 : 1,
    annualLimit,
    hasOtherActivity: answers.hasOtherActivity,
    otherActivityRevenue: answers.hasOtherActivity === true && revenueInputValid ? otherRevenue : null,
  });

  function persistAndContinue() {
    if (!currentQuestion) return;
    if (currentQuestion.key === 'optedMei' && answers.optedMei === true) {
      setShowResult(true);
      return;
    }
    if (
      (currentQuestion.key === 'participatesInCompany' && answers.participatesInCompany === true)
      || (currentQuestion.key === 'multipleEstablishments' && answers.multipleEstablishments === true)
    ) {
      setShowResult(true);
      return;
    }
    if (currentQuestion.key === 'otherActivityRevenue' && !revenueInputValid) return;
    if (questions.length <= 1) setShowResult(true);
    else setStep(0);
  }

  function updateYesNo(key: 'optedMei' | 'participatesInCompany' | 'multipleEstablishments' | 'hasOtherActivity' | 'specialRevenueRule', value: boolean) {
    setAnswers((previous) => ({ ...previous, [key]: value }));
  }

  function restart() {
    try { localStorage.removeItem(PROFILE_STORAGE_KEY); localStorage.removeItem(storageKey); } catch { /* ignore */ }
    setAnswers(emptyAnswers()); setStep(0); setShowResult(false);
  }

  const resultTone = result.code === 'nano_eligible'
    ? 'border-green-200 bg-green-50'
    : result.code === 'mei_already'
      ? 'border-blue-200 bg-blue-50'
      : 'border-amber-200 bg-amber-50';

  const formatBRL = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const totalQuestions = Math.max(1, questions.length);
  const progress = isShowingResult ? 100 : 0;

  return (
    <div
      className="absolute inset-0 z-[80] flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-3"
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
            <p className="text-[16px] font-semibold text-[#111827]">{selectedProfession || 'Não informada'}</p>
            <p className="mt-1 text-[13px] text-[#6B7280]">Recebido nesta atividade em {fiscalYear}: {formatBRL(annualRevenue)}</p>
            {otherRecordedRevenue > 0 && <p className="text-[13px] text-[#6B7280]">Recebido em outros trabalhos: {formatBRL(otherRecordedRevenue)}</p>}
            {annualLimit !== null && <p className="text-[13px] text-[#6B7280]">Limite de referência deste ano: {formatBRL(annualLimit)}</p>}
          </div>

          {!isShowingResult && currentQuestion ? (
            <>
              <div className="mb-2 flex items-center justify-between text-[12px] text-[#6B7280]">
                <span>{totalQuestions} pergunta(s) restante(s)</span>
                <span>{progress}%</span>
              </div>
              <div className="mb-4 h-2 overflow-hidden rounded-full bg-[#E5E7EB]">
                <div className="h-full bg-[#B8860B] transition-all" style={{ width: `${progress}%` }} />
              </div>
              <h3 className="font-display text-[20px] font-bold leading-snug text-[#111827]">{currentQuestion.title}</h3>
              <p className="mb-4 mt-2 text-[16px] leading-relaxed text-[#6B7280]">{currentQuestion.help}</p>

              {currentQuestion.kind === 'yesno' && (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => updateYesNo(currentQuestion.key, true)}
                    className={`min-h-[54px] rounded-xl border text-[17px] font-bold ${answers[currentQuestion.key] === true ? 'border-[#B8860B] bg-amber-50 text-[#6B4D00]' : 'border-[#D1D5DB] text-[#111827]'}`}
                  >Sim</button>
                  <button
                    type="button"
                    onClick={() => updateYesNo(currentQuestion.key, false)}
                    className={`min-h-[54px] rounded-xl border text-[17px] font-bold ${answers[currentQuestion.key] === false ? 'border-[#B8860B] bg-amber-50 text-[#6B4D00]' : 'border-[#D1D5DB] text-[#111827]'}`}
                  >Não</button>
                </div>
              )}

              {currentQuestion.kind === 'choice' && (
                <div className="space-y-2">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setAnswers((previous) => ({ ...previous, selectedDetail: option.value }))}
                      className={`min-h-[50px] w-full rounded-xl border px-3 text-left text-[15px] font-semibold ${answers.selectedDetail === option.value ? 'border-[#B8860B] bg-amber-50 text-[#6B4D00]' : 'border-[#D1D5DB] text-[#111827]'}`}
                    >{option.label}</button>
                  ))}
                </div>
              )}

              {currentQuestion.kind === 'amount' && (
                <div>
                  <label htmlFor="other-activity-revenue" className="mb-2 block text-[14px] font-semibold text-[#374151]">Valor recebido no ano (R$)</label>
                  <input
                    id="other-activity-revenue"
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={answers.otherActivityRevenue}
                    onChange={(event) => setAnswers((previous) => ({ ...previous, otherActivityRevenue: event.target.value }))}
                    placeholder="Ex.: 5000"
                    className="min-h-[52px] w-full rounded-xl border border-[#D1D5DB] px-4 text-[18px] text-[#111827] outline-none focus:border-[#B8860B]"
                  />
                </div>
              )}
            </>
          ) : (
            <div className="space-y-3">
              <div className={`rounded-xl border p-4 ${resultTone}`}>
                <h3 className="text-[18px] font-bold text-[#111827]">{result.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#374151]">{result.message}</p>
                {(result.code === 'nano_eligible' || result.code === 'revenue_limit_reached') && (
                  <div className="mt-3 border-t border-black/10 pt-3">
                    <p className="text-[14px] text-[#374151]">Total considerado: <strong>{formatBRL(result.assessedRevenue)}</strong></p>
                    {annualLimit !== null && <p className="text-[14px] text-[#374151]">Referência anual: <strong>{formatBRL(annualLimit)}</strong></p>}
                  </div>
                )}
              </div>
              <p className="text-[13px] leading-relaxed text-[#6B7280]">
                Esta é uma orientação inicial com base nas respostas e nos valores informados. Se sua situação mudar, faça uma nova conferência.
              </p>
            </div>
          )}
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[#F0F1F3] bg-white px-4 py-3">
          {!isShowingResult && currentQuestion ? (
            <>
              <button
                type="button"
                disabled={
                  currentQuestion.kind === 'yesno'
                    ? answers[currentQuestion.key] === null
                    : currentQuestion.kind === 'choice'
                      ? !answers.selectedDetail
                      : !revenueInputValid
                }
                onClick={persistAndContinue}
                className="min-h-[46px] rounded-xl bg-[#D4AF37] px-5 text-[14px] font-bold text-[#111827] disabled:opacity-40"
              >
                {step === totalQuestions - 1 || answers.optedMei === true || hasBlocker ? 'Ver resultado' : 'Próxima'}
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={restart} className="min-h-[44px] rounded-xl border border-[#D1D5DB] px-3 text-[13px] font-semibold text-[#374151]">Atualizar meu perfil</button>
              <button type="button" onClick={onClose} className="min-h-[46px] rounded-xl bg-[#D4AF37] px-4 text-[14px] font-bold text-[#111827]">Voltar ao painel</button>
            </>
          )}
        </footer>
      </div>
    </div>
  );
}
