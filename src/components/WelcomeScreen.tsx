import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { PROFESSIONS, filterProfessions } from '../data/professions';
import { getProfessionReview, getProfessionReviewLabel } from '../data/professionCatalog';
import { Logo } from './Logo';

interface WelcomeScreenProps {
  selectedProfession: string;
  onSelectProfession: (profession: string) => void;
  onStart: () => void;
}

export function WelcomeScreen({
  selectedProfession,
  onSelectProfession,
  onStart,
}: WelcomeScreenProps) {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchText, setSearchText] = useState(selectedProfession);
  const [hasTyped, setHasTyped] = useState(false);
  const [showValidationError, setShowValidationError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [viewportMaxHeight, setViewportMaxHeight] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const shakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isSearchActive) {
      setSearchText(selectedProfession);
    }
  }, [selectedProfession, isSearchActive]);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
    };
  }, []);

  // Garante que o campo e a lista continuem visíveis quando o teclado do celular abrir
  useEffect(() => {
    if (!isSearchActive) {
      setViewportMaxHeight(null);
      return;
    }

    const vv = window.visualViewport;
    if (!vv) return;

    const updateHeight = () => {
      if (vv.height < window.innerHeight - 60) {
        setViewportMaxHeight(vv.height);
      } else {
        setViewportMaxHeight(null);
      }
    };

    updateHeight();
    vv.addEventListener('resize', updateHeight);
    vv.addEventListener('scroll', updateHeight);
    return () => {
      vv.removeEventListener('resize', updateHeight);
      vv.removeEventListener('scroll', updateHeight);
    };
  }, [isSearchActive]);

  const filteredProfessions = useMemo(() => {
    if (!hasTyped || !searchText.trim()) {
      return PROFESSIONS;
    }
    return filterProfessions(searchText);
  }, [hasTyped, searchText]);

  function triggerShakeError() {
    setShowValidationError(true);
    setIsShaking(false);

    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
    }

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([45, 30, 45]);
    }

    requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimerRef.current = window.setTimeout(() => {
        setIsShaking(false);
      }, 450);
    });
  }

  function handleActivateSearch() {
    setIsSearchActive(true);
    setHasTyped(false);
    setShowValidationError(false);
  }

  function handleCloseSearch() {
    setIsSearchActive(false);
    setHasTyped(false);
    setSearchText(selectedProfession);
    inputRef.current?.blur();
  }

  function handlePickProfession(profession: string) {
    onSelectProfession(profession);
    setSearchText(profession);
    setHasTyped(false);
    setShowValidationError(false);
    setIsSearchActive(false);
    inputRef.current?.blur();
  }

  function handleClearSelection(e: React.MouseEvent) {
    e.stopPropagation();
    onSelectProfession('');
    setSearchText('');
    setHasTyped(true);
    setShowValidationError(false);
    inputRef.current?.focus();
  }

  function handleStartClick() {
    if (!selectedProfession.trim()) {
      triggerShakeError();
      return;
    }
    onStart();
  }

  return (
    <main
      style={viewportMaxHeight ? { maxHeight: `${viewportMaxHeight}px` } : undefined}
      className={`flex-1 flex flex-col bg-[#F8F9FA] overflow-hidden ${
        isSearchActive ? 'justify-start px-5 pt-4 pb-3' : 'items-center justify-between px-7 py-8'
      }`}
    >
      {/* Topo da tela inicial (oculto quando o teclado/busca estiver ativo para manter o campo no topo) */}
      {!isSearchActive && (
        <>
          <div className="flex-1 min-h-2 max-h-8" aria-hidden="true" />

          <div className="w-full flex flex-col items-center text-center">
            <div className="mb-5">
              <Logo variant="hero" />
            </div>

            <h1
              className="font-display font-extrabold text-[27px] sm:text-[29px] leading-[1.15] tracking-[-0.02em] mb-3.5"
              style={{ textWrap: 'balance' }}
            >
              <span className="block text-[#111827]">O Leão está de olho.</span>
              <span className="block bg-gradient-to-r from-[#D4AF37] via-[#B8860B] to-[#C99A1E] bg-clip-text text-transparent">
                E você, está atento?
              </span>
            </h1>

            <p className="text-[14px] sm:text-[15px] leading-[1.52] text-[#4B5563] max-w-[300px]">
              Registre seus recebimentos, acompanhe sua atividade e receba alertas para se antecipar a possíveis obrigações fiscais.
            </p>
          </div>

          <div className="flex-1 min-h-4 max-h-10" aria-hidden="true" />
        </>
      )}

      {/* Cabeçalho compacto quando a busca está ativa (mantém o campo sempre visível acima do teclado) */}
      {isSearchActive && (
        <div className="w-full flex items-center justify-between mb-2.5 shrink-0">
          <span className="font-display font-bold text-[15px] text-[#111827]">
            Qual é a sua atividade?
          </span>
          <button
            type="button"
            onClick={handleCloseSearch}
            className="min-h-[40px] px-2.5 -mr-1.5 rounded-xl text-[13px] font-semibold text-[#4B5563] hover:text-[#111827] hover:bg-[#EAECEF] transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Campo de busca de atividade (logo acima do botão Começar grátis agora →) */}
      <div className={`w-full flex flex-col shrink-0 ${isSearchActive ? '' : 'gap-3 pb-1'}`}>
        <div className="w-full flex flex-col">
          <div
            className={`relative flex items-center w-full bg-white rounded-2xl border transition-colors ${
              isShaking ? 'animate-field-shake' : ''
            } ${
              showValidationError
                ? 'border-red-500 ring-2 ring-red-500/20'
                : isSearchActive
                  ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20'
                  : selectedProfession
                    ? 'border-[#D4AF37]/80 shadow-[0_2px_10px_-3px_rgba(17,24,39,0.06)]'
                    : 'border-[#D1D5DB] shadow-[0_2px_10px_-3px_rgba(17,24,39,0.05)]'
            }`}
          >
            {selectedProfession && !isSearchActive ? (
              <Check className="w-4 h-4 text-[#B8860B] absolute left-3.5 pointer-events-none shrink-0" />
            ) : (
              <Search
                className={`w-4 h-4 absolute left-3.5 pointer-events-none shrink-0 ${
                  showValidationError ? 'text-red-500' : 'text-[#6B7280]'
                }`}
              />
            )}

            <input
              ref={inputRef}
              type="text"
              value={searchText}
              onFocus={handleActivateSearch}
              onClick={handleActivateSearch}
              onChange={(e) => {
                const nextVal = e.target.value;
                setSearchText(nextVal);
                setHasTyped(true);
                setShowValidationError(false);
                if (!nextVal.trim()) {
                  onSelectProfession('');
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  handleCloseSearch();
                } else if (e.key === 'Enter' && isSearchActive && filteredProfessions.length > 0) {
                  e.preventDefault();
                  handlePickProfession(filteredProfessions[0]);
                }
              }}
              placeholder="Buscar ou escolher sua atividade..."
              aria-label="Buscar ou escolher sua atividade"
              aria-invalid={showValidationError}
              className="w-full min-h-[48px] pl-10 pr-10 py-2.5 bg-transparent text-[14px] font-medium text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none"
            />

            {(searchText || isSearchActive) ? (
              <button
                type="button"
                onClick={searchText ? handleClearSelection : handleCloseSearch}
                aria-label={searchText ? 'Limpar atividade' : 'Fechar lista'}
                className="absolute right-1 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <ChevronDown className="w-4 h-4 text-[#6B7280] absolute right-3.5 pointer-events-none" />
            )}
          </div>

          {showValidationError && !isSearchActive && (
            <p
              role="alert"
              className="text-[13px] font-semibold text-red-600 text-center mt-1.5"
            >
              Informe sua atividade
            </p>
          )}
        </div>

        {!isSearchActive && selectedProfession && (
          <p className="text-[11px] leading-relaxed text-center text-[#4B5563] px-1">
            {getProfessionReviewLabel(getProfessionReview(selectedProfession).status)}. O aplicativo continuará a análise depois da seleção.
          </p>
        )}

        {/* Botão principal e aviso discreto (exibidos quando a lista de busca está fechada) */}
        {!isSearchActive && (
          <>
            <button
              type="button"
              onClick={handleStartClick}
              className="btn-gold relative overflow-hidden w-full min-h-[56px] px-6 py-4 rounded-2xl flex items-center justify-center font-display font-bold text-[16px] text-[#111827] tracking-[-0.01em] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
            >
              <span
                aria-hidden="true"
                className="shimmer-beam pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
              <span className="relative z-10 whitespace-nowrap">Começar grátis agora →</span>
            </button>

            <p className="text-[13px] font-medium text-[#6B7280] text-center">
              Grátis e sem precisar criar conta
            </p>
          </>
        )}
      </div>

      {/* Lista inteligente de atividades exibida abaixo do campo quando focado/clicado */}
      {isSearchActive && (
        <div className="flex-1 min-h-0 mt-2.5 bg-white border border-[#E5E7EB] rounded-2xl overflow-y-auto mobile-scroll divide-y divide-[#F3F4F6] shadow-sm">
          {filteredProfessions.length === 0 ? (
            <div className="py-8 px-4 text-center">
              <p className="text-[14px] font-medium text-[#4B5563]">
                Não encontramos "{searchText.trim()}" na lista inicial.
              </p>
              <p className="text-[12px] text-[#6B7280] mt-1">
                Você pode informar esta atividade. O Fisco Atento vai mantê-la como não verificada até conseguir relacioná-la com segurança a uma ocupação oficial.
              </p>
              {searchText.trim().length >= 2 && (
                <button
                  type="button"
                  onClick={() => handlePickProfession(searchText.trim())}
                  className="mt-4 min-h-[44px] px-4 py-2 rounded-xl bg-[#F8F9FA] border border-[#D1D5DB] text-[13px] font-semibold text-[#111827] cursor-pointer"
                >
                  Informar "{searchText.trim()}"
                </button>
              )}
              <div>
                <a
                  href="https://normas.receita.fazenda.gov.br/sijut2consulta/anexoOutros.action?idArquivoBinario=58961"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-[12px] font-semibold text-[#8A6500] underline underline-offset-2"
                >
                  Consultar Anexo XI oficial
                </a>
              </div>
            </div>
          ) : (
            filteredProfessions.map((item) => {
              const isSelected = item === selectedProfession;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handlePickProfession(item)}
                  className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-between text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4AF37]/10 text-[#111827] font-semibold'
                      : 'text-[#111827] hover:bg-[#F8F9FA]'
                  }`}
                >
                  <span className="text-[15px]">{item}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#B8860B] shrink-0" />}
                </button>
              );
            })
          )}
        </div>
      )}
    </main>
  );
}
