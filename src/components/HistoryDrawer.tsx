import { ChevronRight, Pencil, X } from 'lucide-react';
import { Fragment } from 'react';
import { getEntryFiscalYear } from '../utils/fiscal';
import { ServiceEntry } from '../types';
import { formatBRL, formatEntryDate } from '../utils/format';
import { getProfessionReview, getProfessionReviewLabel } from '../data/professionCatalog';

interface HistoryDrawerProps {
  isOpen: boolean;
  entries: ServiceEntry[];
  profession: string;
  onOpenProfessions: () => void;
  onClose: () => void;
  onRequestDelete: (entry: ServiceEntry) => void;
  onRequestEdit: (entry: ServiceEntry) => void;
}

export function HistoryDrawer({
  isOpen,
  entries,
  profession,
  onOpenProfessions,
  onClose,
  onRequestDelete,
  onRequestEdit,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  const professionReview = getProfessionReview(profession);

  const entriesByYear = entries.reduce<Record<string, ServiceEntry[]>>((groups, entry) => {
    const year = getEntryFiscalYear(entry.createdAt);
    const key = year == null ? 'Data não identificada' : String(year);
    (groups[key] ??= []).push(entry);
    return groups;
  }, {});

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col bg-[#EAECEF]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-drawer-title"
    >
      {/* Cabeçalho da Tela 3 */}
      <header className="h-14 px-4 bg-white border-b border-[#E5E7EB] flex items-center justify-between shrink-0">
        <h2
          id="history-drawer-title"
          className="font-display font-bold text-[17px] text-[#111827]"
        >
          Histórico
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Voltar ao painel principal"
          className="min-w-[44px] min-h-[44px] -mr-1.5 flex items-center justify-center rounded-xl text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Conteúdo rolável */}
      <div className="flex-1 overflow-y-auto mobile-scroll px-4 py-4 space-y-5">
        {/* 2. Card de Atividade Profissional */}
        <section
          aria-label="Atividade profissional"
          className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.04)]"
        >
          <button
            type="button"
            onClick={onOpenProfessions}
            className="w-full flex items-center justify-between gap-3 text-left group cursor-pointer"
          >
            <div className="min-w-0">
              <span className="block text-[12px] font-medium text-[#6B7280]">
                Atividade profissional
              </span>
              <span className="block font-display font-bold text-[16px] text-[#111827] truncate mt-0.5">
                {profession || 'Selecionar atividade'}
              </span>
            </div>

            <span className="flex items-center gap-1 text-[13px] font-semibold text-[#B8860B] group-hover:text-[#9A6F08] shrink-0">
              <span>Alterar</span>
              <ChevronRight className="w-4 h-4" />
            </span>
          </button>

          <div className="mt-2.5 pt-2.5 border-t border-[#F3F4F6]">
            <p className={`text-[12px] font-semibold ${professionReview.status === "listed" ? "text-emerald-700" : professionReview.status === "needs_detail" ? "text-amber-700" : "text-[#6B7280]"}`}>
              {getProfessionReviewLabel(professionReview.status)}
            </p>
            <p className="text-[11px] leading-relaxed text-[#4B5563] mt-1">{professionReview.note}</p>
            {professionReview.officialOccupation && (
              <p className="text-[10px] leading-relaxed text-[#6B7280] mt-1">Ocupação oficial: {professionReview.officialOccupation}{professionReview.cnae ? ` · CNAE ${professionReview.cnae}` : ""}</p>
            )}
            <p className="text-[11px] leading-relaxed text-[#4B5563] mt-2">A presença no Anexo XI é apenas um dos requisitos. O aplicativo ainda precisa analisar as demais condições antes de apresentar uma orientação sobre nanoempreendedor.</p>
          </div>
          <p className="text-[11px] leading-relaxed text-[#6B7280] mt-2">Seus registros ficam salvos neste aparelho. Evite limpar os dados do navegador para não perder seu histórico.</p>
        </section>

        {/* 3. Lista de Histórico de Serviços Prestados */}
        <section aria-label="Histórico de serviços prestados">
          <div className="flex items-center justify-between px-1 mb-2.5">
            <h3 className="font-display font-bold text-[14px] text-[#111827]">
              Histórico de serviços
            </h3>
            <span className="text-[12px] text-[#6B7280] tabular-nums">
              {entries.length} {entries.length === 1 ? 'registro' : 'registros'}
            </span>
          </div>

          {entries.length === 0 ? (
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 text-center">
              <p className="text-[14px] font-medium text-[#4B5563]">
                Nenhum serviço registrado ainda.
              </p>
              <p className="text-[12px] text-[#6B7280] mt-1">
                Seus lançamentos aparecerão aqui em ordem cronológica.
              </p>
            </div>
          ) : (
            <ul className="bg-white border border-[#E5E7EB] rounded-2xl divide-y divide-[#F3F4F6] overflow-hidden">
              {Object.entries(entriesByYear).map(([year, yearEntries]) => (
                <Fragment key={year}>
                  <li className="bg-[#F8F9FA] px-4 py-2 text-[12px] font-bold text-[#4B5563]">
                    Exercício {year}
                  </li>
                  {yearEntries.map((entry) => (
                <li key={entry.id} className="p-4 flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-medium text-[#6B7280] truncate">
                      <span className="text-[#111827] font-semibold">{entry.profession}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#D1D5DB]">
                        ·
                      </span>
                      <span className="tabular-nums">{formatEntryDate(entry.createdAt)}</span>
                    </p>

                    <p className="font-display font-bold text-[17px] text-[#111827] tabular-nums mt-1">
                      {formatBRL(entry.amount)}
                    </p>

                    {entry.description && (
                      <p className="text-[13px] text-[#4B5563] mt-1.5 whitespace-pre-line break-words leading-relaxed">
                        {entry.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0 -mt-1.5 -mr-1.5">
                  <button type="button" onClick={() => onRequestEdit(entry)} aria-label={`Editar lançamento de ${formatBRL(entry.amount)}`} className="min-w-[40px] min-h-[44px] flex items-center justify-center rounded-xl text-[#9CA3AF] hover:text-[#8A6500] hover:bg-amber-50 transition-colors cursor-pointer">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestDelete(entry)}
                    aria-label={`Excluir lançamento de ${formatBRL(entry.amount)}`}
                    className="min-w-[44px] min-h-[44px] -mt-1.5 -mr-1.5 flex items-center justify-center rounded-xl text-[#9CA3AF] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  </div>
                </li>
                  ))}
                </Fragment>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
