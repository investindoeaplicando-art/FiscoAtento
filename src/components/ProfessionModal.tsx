import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { filterProfessions } from '../data/professions';
import { getProfessionReview, getProfessionReviewLabel } from '../data/professionCatalog';

interface ProfessionModalProps {
  isOpen: boolean;
  selectedProfession: string;
  onSelect: (profession: string) => void;
  onClose: () => void;
}

export function ProfessionModal({
  isOpen,
  selectedProfession,
  onSelect,
  onClose,
}: ProfessionModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const filtered = useMemo(() => filterProfessions(query), [query]);

  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profession-modal-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-h-[82%] bg-white rounded-t-3xl border-t border-[#E5E7EB] shadow-2xl flex flex-col overflow-hidden">
        {/* Barra de arrasto */}
        <div className="pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1 bg-[#D1D5DB] rounded-full" />
        </div>

        {/* Cabeçalho do modal */}
        <div className="px-5 pt-2 pb-3 flex items-center justify-between border-b border-[#F3F4F6] shrink-0">
          <div className="w-11" aria-hidden="true" />
          <h2
            id="profession-modal-title"
            className="font-display font-bold text-[16px] text-[#111827] text-center"
          >
            Selecione sua atividade
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar seleção de profissão"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Busca instantânea */}
        <div className="px-5 py-3 border-b border-[#F3F4F6] shrink-0 bg-[#F8F9FA]">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar profissão (ex: Eletricista, Designer)..."
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D4AF37]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute right-1 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <p className="px-5 pb-2 text-[11px] leading-relaxed text-[#6B7280] bg-[#F8F9FA]">
          O Fisco Atento confere as ocupações no Anexo XI. Quando o nome popular abranger mais de um serviço, faremos uma pergunta para identificar a atividade correta.
        </p>

        {/* Lista alfabética */}
        <div className="flex-1 overflow-y-auto mobile-scroll divide-y divide-[#F3F4F6] px-2 pb-6">
          {filtered.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <p className="text-[14px] font-medium text-[#4B5563]">
                Não encontramos uma correspondência cadastrada para "{query}".
              </p>
              <p className="text-[12px] text-[#6B7280] mt-1">
                Você pode informar essa atividade. O Fisco Atento vai mantê-la como não verificada até conseguir relacioná-la com segurança a uma ocupação oficial.
              </p>
              {query.trim().length >= 2 && (
                <button
                  type="button"
                  onClick={() => {
                    onSelect(query.trim());
                    onClose();
                  }}
                  className="mt-4 min-h-[44px] px-4 py-2 rounded-xl bg-[#F8F9FA] border border-[#D1D5DB] text-[13px] font-semibold text-[#111827]"
                >
                  Informar esta atividade
                </button>
              )}
              <a
                href="https://normas.receita.fazenda.gov.br/sijut2consulta/anexoOutros.action?idArquivoBinario=58961"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-[12px] font-semibold text-[#8A6500] underline underline-offset-2"
              >
                Consultar Anexo XI oficial
              </a>
            </div>
          ) : (
            filtered.map((item) => {
              const isSelected = item === selectedProfession;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                  className={`w-full min-h-[50px] px-4 py-3 flex items-center justify-between text-left rounded-xl transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4AF37]/10 text-[#111827] font-semibold'
                      : 'text-[#111827] hover:bg-[#F8F9FA]'
                  }`}
                >
                  <span className="min-w-0 flex-1"><span className="block text-[15px]">{item}</span><span className={`block text-[10px] mt-0.5 ${getProfessionReview(item).status === "listed" ? "text-emerald-700" : getProfessionReview(item).status === "needs_detail" ? "text-amber-700" : "text-[#6B7280]"}`}>{getProfessionReviewLabel(getProfessionReview(item).status)}</span></span>
                  {isSelected && <Check className="w-4 h-4 text-[#B8860B] shrink-0" />}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
