import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Info, Menu, Minus, Plus } from 'lucide-react';
import { formatBRL, formatPercentPT, parseCurrencyInput } from '../utils/format';
import { getFiscalAlertStage } from '../utils/fiscal';
import { getProfessionReview } from '../data/professionCatalog';
import { KeyedVideo, KeyedVideoHandle } from './KeyedVideo';
import { Logo } from './Logo';

interface DashboardScreenProps {
  profession: string;
  totalAnnual: number;
  fiscalYear: number;
  annualLimit: number | null;
  onOpenHistory: () => void;
  onOpenAssessment: () => void;
  onRegisterEntry: (amount: number, description: string) => boolean;
}

const STEP_VALUE = 10;

export function DashboardScreen({
  profession,
  totalAnnual,
  fiscalYear,
  annualLimit,
  onOpenHistory,
  onOpenAssessment,
  onRegisterEntry,
}: DashboardScreenProps) {
  const [amount, setAmount] = useState<number>(0);
  const [amountText, setAmountText] = useState<string>('0,00');
  const [isEditingAmount, setIsEditingAmount] = useState(false);

  const [description, setDescription] = useState<string>('');
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState<boolean>(false);
  const [hasOverflow, setHasOverflow] = useState<boolean>(false);

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );
  const [activeInfo, setActiveInfo] = useState<'profession' | 'amount' | null>(null);

  const assessmentAnswers = (() => {
    try {
      const key = `fisco_atento_assessment_answers:${profession.trim().toLocaleLowerCase('pt-BR')}`;
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) as Record<string, boolean | null> : null;
    } catch {
      return null;
    }
  })();
  const assessmentCompleted = Boolean(
    assessmentAnswers &&
    ['optedMei', 'participatesInCompany', 'multipleEstablishments', 'assignsLabor', 'tooManyEmployees', 'allRevenueRecorded']
      .every((key) => typeof assessmentAnswers[key] === 'boolean')
  );

  const amountInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const dollarVideoRef = useRef<KeyedVideoHandle>(null);
  const lionVideoRef = useRef<KeyedVideoHandle>(null);

  // Medição rigorosa de até 5 linhas visíveis por padrão no textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    const prevHeight = el.style.height;
    el.style.height = 'auto';
    const fullHeight = el.scrollHeight;

    // 5 linhas * 22px (leading-[22px]) + tolerância de 2px
    const fiveLineLimit = 110;
    const overflowsFiveLines = fullHeight > fiveLineLimit + 2;
    setHasOverflow(overflowsFiveLines);

    if (!overflowsFiveLines && isDescriptionExpanded) {
      setIsDescriptionExpanded(false);
    }

    if (isDescriptionExpanded) {
      el.style.height = `${fullHeight}px`;
    } else {
      const minTwoLines = 44;
      const clampedHeight = Math.min(Math.max(fullHeight, minTwoLines), fiveLineLimit);
      el.style.height = `${clampedHeight}px`;
    }

    // Evita salto de atributo caso não tenha mudado
    if (prevHeight && !el.style.height) {
      el.style.height = prevHeight;
    }
  }, [description, isDescriptionExpanded]);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 2600);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const rawPercent = annualLimit && annualLimit > 0 ? (totalAnnual / annualLimit) * 100 : 0;
  const barPercent = Math.min(100, Math.max(0, rawPercent));
  const freeMargin = annualLimit == null ? 0 : Math.max(0, annualLimit - totalAnnual);
  const exceededAmount = annualLimit == null ? 0 : Math.max(0, totalAnnual - annualLimit);

  const alertStage = getFiscalAlertStage(totalAnnual, annualLimit);
  const isExceeded = alertStage === 'exceeded';
  const isWarning = alertStage === 'warning';
  const isCritical = alertStage === 'critical';
  const isHighAlert = alertStage === 'high';

  const progressBarClass = isExceeded
    ? 'bg-red-600'
    : isHighAlert
      ? 'bg-red-500'
      : isCritical
        ? 'bg-orange-500'
        : isWarning
          ? 'bg-amber-500'
        : 'bg-gradient-to-r from-[#E6C252] via-[#D4AF37] to-[#B8860B]';

  function syncAmountValue(nextValue: number) {
    const safe = Math.max(0, Math.round(nextValue * 100) / 100);
    setAmount(safe);
    setAmountText(
      new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(safe)
    );
  }

  function handleStep(delta: number) {
    setIsEditingAmount(false);
    syncAmountValue(amount + delta);
  }

  function handleAmountFocus() {
    setIsEditingAmount(true);
    if (amount === 0) {
      setAmountText('');
    } else {
      setAmountText(amount.toFixed(2).replace('.', ','));
    }
  }

  function handleAmountChange(rawValue: string) {
    // Permite apenas dígitos, vírgula e ponto durante a digitação
    const cleaned = rawValue.replace(/[^\d.,]/g, '');
    setAmountText(cleaned);
    setAmount(parseCurrencyInput(cleaned));
  }

  function handleAmountBlur() {
    setIsEditingAmount(false);
    syncAmountValue(amount);
  }

  function handleSubmit() {
    if (amount <= 0) {
      setFeedback({ type: 'error', message: 'Informe um valor maior que R$ 0,00.' });
      amountInputRef.current?.focus();
      return;
    }

    const registered = onRegisterEntry(amount, description.trim());
    if (registered) {
      dollarVideoRef.current?.playFromStart();
      lionVideoRef.current?.playFromStart();
      syncAmountValue(0);
      setDescription('');
      setIsDescriptionExpanded(false);
      setFeedback({ type: 'success', message: 'Lançamento registrado com sucesso.' });
    }
  }

  const displayInputValue = isEditingAmount
    ? amountText
    : new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(amount);

  return (
    <div className="relative flex-1 flex flex-col bg-[#EAECEF] overflow-hidden">
      {/* Cabeçalho compacto: logo à esquerda (sem botão voltar) e menu sanduíche à direita */}
      <header className="h-14 px-4 bg-white border-b border-[#E2E5EA] flex items-center justify-between shrink-0">
        <Logo variant="compact" />

        <div className="flex items-center gap-1 min-w-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveInfo((current) => current === 'profession' ? null : 'profession')}
              disabled={!profession}
              aria-expanded={activeInfo === 'profession'}
              aria-label={profession ? `Informações sobre ${profession}` : 'Atividade não selecionada'}
              className="min-h-[40px] max-w-[150px] sm:max-w-[190px] px-1 sm:px-2 flex items-center gap-1 rounded-lg text-[#6B4D00] hover:bg-amber-50 disabled:opacity-50 disabled:cursor-default"
            >
              <span className="truncate text-[14px] sm:text-[15px] font-semibold">{profession || 'Atividade'}</span>
              <Info className="w-[18px] h-[18px] shrink-0" />
            </button>
            {activeInfo === 'profession' && (
              <div className="absolute top-[46px] right-0 z-[60] w-[min(320px,calc(100vw-28px))] rounded-2xl border border-[#D1D5DB] bg-white p-4 text-left shadow-[0_12px_36px_rgba(0,0,0,0.24)]">
                <span aria-hidden="true" className="absolute -top-2 right-[18px] h-4 w-4 rotate-45 border-l border-t border-[#D1D5DB] bg-white" />
                <div className="relative">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <p className="text-[16px] font-bold text-[#111827]">{profession}</p>
                    <button type="button" onClick={() => setActiveInfo(null)} aria-label="Fechar informação" className="min-h-[30px] min-w-[30px] -mr-1 -mt-1 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6]">
                      <span className="text-[22px] leading-none">×</span>
                    </button>
                  </div>
                  {(() => {
                    const review = getProfessionReview(profession);
                    const activityMessage = review.status === 'listed'
                      ? 'Esta ocupação aparece na lista oficial de atividades permitidas ao MEI. Isso atende ao requisito da atividade, mas os demais critérios também precisam ser verificados.'
                      : review.status === 'needs_detail'
                        ? 'A lista oficial diferencia tipos de serviço nesta profissão. Precisamos confirmar qual trabalho você realiza para identificar a ocupação correta.'
                        : 'Ainda não identificamos uma correspondência segura desta atividade na lista oficial. Vamos precisar de mais detalhes antes de orientar você.';
                    return (
                      <>
                        <p className="text-[14px] leading-snug text-[#374151]">{activityMessage}</p>
                        {review.officialOccupation && (
                          <p className="mt-2 text-[13px] leading-snug text-[#4B5563]">
                            <strong>{review.officialOccupation}</strong>{review.cnae ? ` · CNAE ${review.cnae}` : ''}
                          </p>
                        )}
                        <p className="mt-2 text-[13px] leading-snug text-[#6B7280]">
                          {assessmentCompleted
                            ? 'Você já respondeu às perguntas desta atividade. Suas respostas estão salvas e podem ser consultadas ou atualizadas.'
                            : 'Responda a algumas perguntas simples para verificarmos os outros requisitos.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveInfo(null);
                            onOpenAssessment();
                          }}
                          className="mt-3 min-h-[42px] w-full rounded-xl bg-[#D4AF37] px-3 text-[14px] font-bold text-[#111827] hover:bg-[#C9A22E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6500]"
                        >
                          {assessmentCompleted ? 'Consultar minha situação' : 'Consultar minha situação'}
                        </button>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>

        <button
          type="button"
          onClick={onOpenHistory}
          className="min-w-[44px] min-h-[44px] -mr-1.5 flex items-center justify-center rounded-xl text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
        >
          <Menu className="w-6 h-6" />
        </button>
        </div>
      </header>

      {activeInfo && (
        <button
          type="button"
          aria-label="Fechar informação"
          onClick={() => setActiveInfo(null)}
          className="absolute inset-0 z-[30] bg-black/35 backdrop-blur-[1px]"
        />
      )}

      {/* Corpo rigorosamente centralizado */}
      <main className="flex-1 min-h-0 overflow-y-auto mobile-scroll px-3 pt-2 pb-2 flex flex-col items-center justify-between gap-2">
        <div className="w-full flex flex-col items-center gap-2">
          {/* 1. Termômetro Fiscal */}
          <section
            aria-label={`Termômetro Fiscal ${fiscalYear}`}
            className="w-full bg-white border border-[#E2E5EA] rounded-2xl px-3 py-2 shadow-[0_2px_10px_-3px_rgba(17,24,39,0.06)] text-center"
          >
            <p className="text-[16px] font-bold text-[#111827]">
              Recebimentos registrados em {fiscalYear}
            </p>

            <p className="font-display font-extrabold text-[28px] leading-tight text-[#111827] tabular-nums tracking-tight mt-0.5">
              {formatBRL(totalAnnual)}
            </p>

            <p className="text-[14px] text-[#6B7280] tabular-nums mt-0.5">
              {annualLimit == null ? 'Limite de referência ainda não cadastrado para este ano' : `Referência legal anual: menos de ${formatBRL(annualLimit)}`}
            </p>

            {/* Barra de progresso visual com cifrão no ponto de avanço e leão no canto direito */}
            <div className="relative flex items-center mt-1.5 mb-0.5 min-h-[48px] pl-3 pr-[54px]">
              <div
                className="relative w-full h-3 bg-[#F3F4F6] rounded-full"
                role="progressbar"
                aria-valuenow={Math.round(rawPercent)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="w-full h-full rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${progressBarClass}`}
                    style={{ width: `${barPercent}%` }}
                  />
                </div>

                {/* Vídeo do cifrão ($) posicionado no ponto da barra */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-[left] duration-500 ease-out z-10 pointer-events-none"
                  style={{ left: `${barPercent}%` }}
                >
                  <KeyedVideo
                    ref={dollarVideoRef}
                    src="/assets/aistudio/lv_0_20261216213253_3ea1a109.mp4"
                    alt="Indicador cifrão na barra de progresso"
                    canvasSize={128}
                    className="w-10 h-10 object-contain drop-shadow-[0_2px_4px_rgba(17,24,39,0.2)]"
                  />
                </div>
              </div>

              {/* Vídeo do leão no canto direito esperando o cifrão chegar */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 pointer-events-none -mr-1">
                <KeyedVideo
                  ref={lionVideoRef}
                  src="/assets/aistudio/lv_0_20261216212824_0c165682.mp4"
                  alt="Leão do Fisco aguardando no fim da barra"
                  canvasSize={160}
                  className="w-[58px] h-[58px] object-contain"
                />
              </div>
            </div>

            <p className="text-[14px] font-medium text-[#4B5563] tabular-nums">
              <span>{formatPercentPT(rawPercent)}% utilizado</span>
              <span aria-hidden="true" className="mx-1.5 text-[#D1D5DB]">
                ·
              </span>
              <span>Margem livre: {formatBRL(freeMargin)}</span>
            </p>

            {alertStage !== 'none' && (
              <p className={`mt-1.5 text-[14px] leading-snug font-semibold ${isExceeded || isHighAlert ? 'text-red-700' : isCritical ? 'text-orange-700' : 'text-amber-700'}`}>
                {isWarning && 'Atenção: você chegou a 50% da referência anual. Confira sua situação.'}
                {isCritical && 'Atenção reforçada: você chegou a 75% da referência anual. Confira sua situação.'}
                {isHighAlert && !isExceeded && 'Alerta importante: você chegou a 80% da referência anual. Confira sua situação agora.'}
                {isExceeded && `Referência anual atingida ou ultrapassada em ${formatBRL(exceededAmount)}. Confira sua situação antes de decidir.`}
              </p>
            )}

            <div className="mt-2 flex items-center justify-center">
              <button
                type="button"
                onClick={onOpenAssessment}
                className="min-h-[38px] px-4 rounded-full border border-[#D4AF37] bg-[#FFFDF5] text-[14px] font-bold text-[#6B4D00] hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
              >
                Conferir minha situação
              </button>
            </div>
          </section>

          {/* 2. Campo Valor Recebido (R$) com - e + nas extremidades e centro rigoroso */}
          <div className="w-full bg-white border border-[#E2E5EA] rounded-2xl px-3 py-2 shadow-[0_2px_8px_-3px_rgba(17,24,39,0.05)] flex flex-col items-center text-center">
            <label
              htmlFor="amount-input"
              className="text-[16px] font-bold text-[#111827] mb-1"
            >
              Valor recebido
            </label>
            <div className="relative mb-1 flex items-center justify-center gap-1.5">
              <span className="text-[13px] leading-snug text-[#6B7280]">Quanto você recebeu pelo seu trabalho?</span>
              <button
                type="button"
                onClick={() => setActiveInfo((current) => current === 'amount' ? null : 'amount')}
                aria-label="Mais informações sobre o valor recebido"
                aria-expanded={activeInfo === 'amount'}
                className="relative z-[50] min-h-[30px] min-w-[30px] flex items-center justify-center rounded-full text-[#8A6500] hover:bg-amber-50"
              >
                <Info className="h-[17px] w-[17px]" />
              </button>
              {activeInfo === 'amount' && (
                <div className="absolute top-full left-0 right-0 z-[60] mt-2 rounded-2xl border border-[#D1D5DB] bg-white p-3 text-left shadow-[0_12px_36px_rgba(0,0,0,0.24)]">
                  <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#D1D5DB] bg-white" />
                  <div className="relative flex items-start gap-2">
                    <p className="flex-1 text-[14px] leading-snug text-[#374151]">Registre apenas o dinheiro recebido pelo seu trabalho por conta própria. Não inclua salário, aposentadoria ou outras rendas pessoais.</p>
                    <button type="button" onClick={() => setActiveInfo(null)} aria-label="Fechar informação" className="min-h-[28px] min-w-[28px] -mr-1 -mt-1 text-[20px] leading-none text-[#6B7280]">×</button>
                  </div>
                </div>
              )}
            </div>

            <div className="w-full flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleStep(-STEP_VALUE)}
                aria-label="Diminuir R$ 10,00"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] hover:bg-[#F3F4F6] active:scale-95 flex items-center justify-center text-[#111827] transition-transform cursor-pointer shrink-0"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div
                onClick={() => amountInputRef.current?.focus()}
                className="flex-1 flex items-center justify-center gap-1.5 cursor-text min-h-[44px]"
              >
                <span className="font-display font-bold text-[20px] text-[#4B5563] select-none">
                  R$
                </span>
                <input
                  ref={amountInputRef}
                  id="amount-input"
                  type="text"
                  inputMode="decimal"
                  value={displayInputValue}
                  placeholder="0,00"
                  onFocus={handleAmountFocus}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  onBlur={handleAmountBlur}
                  style={{ width: `${Math.max(4, (displayInputValue || '0,00').length + 0.4)}ch` }}
                  className="font-display font-extrabold text-[26px] text-[#111827] tabular-nums bg-transparent text-center focus:outline-none placeholder:text-[#9CA3AF]"
                />
              </div>

              <button
                type="button"
                onClick={() => handleStep(STEP_VALUE)}
                aria-label="Aumentar R$ 10,00"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] hover:bg-[#F3F4F6] active:scale-95 flex items-center justify-center text-[#111827] transition-transform cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3. Campo Descrição do Serviço (opcional) com máximo 5 linhas por padrão */}
          <div className="w-full bg-white border border-[#E2E5EA] rounded-2xl px-4 py-2 shadow-[0_2px_8px_-3px_rgba(17,24,39,0.05)] flex flex-col items-center text-center">
            <label
              htmlFor="description-input"
              className="text-[13px] font-bold text-[#111827] mb-1"
            >
              Descrição do serviço (opcional)
            </label>

            <textarea
              ref={textareaRef}
              id="description-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Corte e acabamento, troca de fiação..."
              rows={2}
              className={`w-full text-center text-[14px] leading-[20px] text-[#111827] placeholder:text-[#9CA3AF] bg-transparent resize-none focus:outline-none ${
                isDescriptionExpanded ? 'overflow-y-auto' : 'overflow-hidden'
              }`}
            />

            {hasOverflow && (
              <button
                type="button"
                onClick={() => setIsDescriptionExpanded((prev) => !prev)}
                className="mt-1 pt-1 border-t border-[#F3F4F6] w-full flex items-center justify-center gap-1 text-[12px] font-semibold text-[#B8860B] hover:text-[#9A6F08] transition-colors cursor-pointer min-h-[32px]"
              >
                {isDescriptionExpanded ? (
                  <>
                    <span>Recolher texto</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>Expandir texto</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* 4. Botão de Ação + feedback visual rápido */}
        <div className="w-full flex flex-col items-center gap-1.5 pb-1">
          {feedback && (
            <div
              role="status"
              className={`flex items-center justify-center gap-1.5 text-[13px] font-semibold ${
                feedback.type === 'success' ? 'text-emerald-700' : 'text-red-600'
              }`}
            >
              {feedback.type === 'success' && <Check className="w-4 h-4 shrink-0" />}
              <span>{feedback.message}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="btn-gold relative overflow-hidden w-full min-h-[54px] px-5 py-3.5 rounded-2xl flex items-center justify-center font-display font-bold text-[16px] tracking-[-0.01em] text-[#111827] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            <span aria-hidden="true" className="shimmer-beam pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            <span className="relative z-10 whitespace-nowrap tabular-nums">
              + Registrar {formatBRL(amount)}
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}
