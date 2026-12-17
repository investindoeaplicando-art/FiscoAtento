import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Menu, Minus, Plus } from 'lucide-react';
import { formatBRL, formatPercentPT, parseCurrencyInput } from '../utils/format';
import { KeyedVideo, KeyedVideoHandle } from './KeyedVideo';
import { Logo } from './Logo';

interface DashboardScreenProps {
  totalAnnual: number;
  fiscalYear: number;
  annualLimit: number | null;
  profession: string;
  onOpenProfessions: () => void;
  onOpenHistory: () => void;
  onRegisterEntry: (amount: number, description: string) => boolean;
}

const STEP_VALUE = 10;

export function DashboardScreen({
  totalAnnual,
  fiscalYear,
  annualLimit,
  profession,
  onOpenProfessions,
  onOpenHistory,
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

    // 5 linhas * 20px (leading-[20px]) + tolerância de 2px
    const fiveLineLimit = 100;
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

  const isExceeded = annualLimit != null && totalAnnual >= annualLimit;
  const isWarning = annualLimit != null && rawPercent >= 60 && rawPercent < 80;
  const isCritical = annualLimit != null && rawPercent >= 80 && !isExceeded;

  const progressBarClass = isExceeded
    ? 'bg-red-600'
    : isCritical
      ? 'bg-red-500'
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
    <div className="flex-1 flex flex-col bg-[#EAECEF] overflow-hidden">
      {/* Cabeçalho compacto: logo à esquerda (sem botão voltar) e menu sanduíche à direita */}
      <header className="h-14 px-4 bg-white border-b border-[#E2E5EA] flex items-center justify-between shrink-0">
        <Logo variant="compact" />

        <button
          type="button"
          onClick={onOpenHistory}
          aria-label="Abrir menu, cota gratuita e histórico"
          className="min-w-[44px] min-h-[44px] -mr-1.5 flex items-center justify-center rounded-xl text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Corpo rigorosamente centralizado */}
      <main className="flex-1 overflow-y-auto mobile-scroll px-5 pt-4 pb-6 flex flex-col items-center justify-between gap-3.5">
        <div className="w-full flex flex-col items-center gap-3.5">
          {/* 1. Termômetro Fiscal */}
          <section
            aria-label={`Termômetro Fiscal ${fiscalYear}`}
            className="w-full bg-white border border-[#E2E5EA] rounded-2xl px-4 py-4 shadow-[0_2px_10px_-3px_rgba(17,24,39,0.06)] text-center"
          >
            <p className="text-[13px] font-medium text-[#4B5563]">
              Recebimentos registrados em {fiscalYear}
            </p>

            <p className="font-display font-extrabold text-[30px] leading-tight text-[#111827] tabular-nums tracking-tight mt-1">
              {formatBRL(totalAnnual)}
            </p>

            <p className="text-[12px] text-[#6B7280] tabular-nums mt-0.5">
              {annualLimit == null ? 'Limite de referência ainda não cadastrado para este ano' : `Referência legal anual: menos de ${formatBRL(annualLimit)}`}
            </p>

            {/* Barra de progresso visual com cifrão no ponto de avanço e leão no canto direito */}
            <div className="relative flex items-center mt-2 mb-1 min-h-[54px] pl-3 pr-[56px]">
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

            <p className="text-[12px] font-medium text-[#4B5563] tabular-nums">
              <span>{formatPercentPT(rawPercent)}% utilizado</span>
              <span aria-hidden="true" className="mx-1.5 text-[#D1D5DB]">
                ·
              </span>
              <span>Margem livre: {formatBRL(freeMargin)}</span>
            </p>

            {isWarning && (
              <p className="text-[12px] font-semibold text-amber-700 mt-1.5">
                Atenção preventiva: você já utilizou 60% da referência anual. Acompanhe seus próximos recebimentos.
              </p>
            )}

            {isCritical && (
              <p className="text-[12px] font-semibold text-red-600 mt-1.5">
                Alerta: você já utilizou 80% da referência. Consulte as orientações da sua atividade antes de continuar.
              </p>
            )}

            {(isCritical || isExceeded) && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-left">
                <p className="text-[13px] font-bold text-amber-900">Confira sua situação antes de tomar uma decisão</p>
                <ul className="mt-1 list-disc pl-4 text-[12px] leading-relaxed text-amber-900">
                  <li>Se você não optou pelo MEI;</li>
                  <li>Se sua ocupação consta no Anexo XI da Resolução CGSN nº 140/2018;</li>
                  <li>Se não possui impedimentos legais aplicáveis;</li>
                  <li>Se a receita bruta foi calculada com a regra correta para sua atividade.</li>
                </ul>
                <a
                  href="https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-da-pessoa-fisica/cnpj_para_pessoas_fisicas_guia_perguntas_respostas_1.2.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex min-h-[36px] items-center text-[12px] font-bold text-amber-950 underline underline-offset-2"
                >
                  Ver guia oficial da Receita Federal
                </a>
              </div>
            )}

            {isExceeded && (
              <p className="text-[12px] font-semibold text-red-600 mt-1.5 tabular-nums">
                Referência anual atingida ou ultrapassada em {formatBRL(exceededAmount)}. Isso não determina, sozinho, a obrigação de abrir CNPJ; verifique os demais requisitos.
              </p>
            )}

            {isExceeded && (
              <div role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-left">
                <p className="text-[13px] font-bold text-red-800">O que fazer agora?</p>
                <p className="mt-1 text-[12px] leading-relaxed text-red-800">
                  Não conclua que precisa abrir uma empresa apenas por este valor. O enquadramento também depende da ocupação e de outros requisitos. Confira a orientação oficial antes de tomar uma decisão.
                </p>
                <a
                  href="https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-da-pessoa-fisica"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex min-h-[36px] items-center text-[12px] font-bold text-red-900 underline underline-offset-2"
                >
                  Consultar orientações da Receita Federal
                </a>
              </div>
            )}
          </section>

          {/* 2. Seletor de Atividade Profissional */}
          <button
            type="button"
            onClick={onOpenProfessions}
            className="w-full bg-white border border-[#E2E5EA] hover:border-[#D4AF37] rounded-2xl px-4 py-2.5 min-h-[54px] shadow-[0_2px_8px_-3px_rgba(17,24,39,0.05)] flex flex-col items-center justify-center text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            <span className="text-[11px] font-medium text-[#6B7280]">
              Atividade profissional
            </span>
            <span className="flex items-center justify-center gap-1.5 mt-0.5 max-w-full">
              <span className="font-display font-semibold text-[15px] text-[#111827] truncate">
                {profession}
              </span>
              <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0" />
            </span>
          </button>
          <p className="w-full px-2 -mt-2 text-center text-[10px] leading-relaxed text-[#6B7280]">
            A atividade escolhida ainda precisa ser conferida no catálogo oficial e nos requisitos legais. O nome da profissão, sozinho, não confirma o enquadramento.
          </p>

          {/* 3. Campo Valor Recebido (R$) com - e + nas extremidades e centro rigoroso */}
          <div className="w-full bg-white border border-[#E2E5EA] rounded-2xl px-3 py-2.5 shadow-[0_2px_8px_-3px_rgba(17,24,39,0.05)] flex flex-col items-center text-center">
            <label
              htmlFor="amount-input"
              className="text-[11px] font-medium text-[#6B7280] mb-1"
            >
              Valor recebido
            </label>
            <p className="mb-1 text-[10px] leading-relaxed text-[#6B7280]">
              Informe somente o que recebeu pelo seu trabalho por conta própria. Não inclua salário, aposentadoria ou outras rendas pessoais.
            </p>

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
                <span className="font-display font-bold text-[18px] text-[#4B5563] select-none">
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
                  className="font-display font-extrabold text-[24px] text-[#111827] tabular-nums bg-transparent text-center focus:outline-none placeholder:text-[#9CA3AF]"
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

          {/* 4. Campo Descrição do Serviço (opcional) com máximo 5 linhas por padrão */}
          <div className="w-full bg-white border border-[#E2E5EA] rounded-2xl px-4 py-2.5 shadow-[0_2px_8px_-3px_rgba(17,24,39,0.05)] flex flex-col items-center text-center">
            <label
              htmlFor="description-input"
              className="text-[11px] font-medium text-[#6B7280] mb-1"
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
                className="mt-1.5 pt-1.5 border-t border-[#F3F4F6] w-full flex items-center justify-center gap-1 text-[12px] font-semibold text-[#B8860B] hover:text-[#9A6F08] transition-colors cursor-pointer min-h-[32px]"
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

        {/* 5. Botão de Ação + feedback visual rápido */}
        <div className="w-full flex flex-col items-center gap-2 pb-2">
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
            className="btn-gold relative overflow-hidden w-full min-h-[54px] px-5 py-3.5 rounded-2xl flex items-center justify-center font-display font-bold text-[16px] text-[#111827] tracking-[-0.01em] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            <span
              aria-hidden="true"
              className="shimmer-beam pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />
            <span className="relative z-10 whitespace-nowrap tabular-nums">
              + Registrar {formatBRL(amount)}
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}
