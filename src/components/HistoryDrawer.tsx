import { ArrowUpRight, ChevronRight, Smartphone, X } from 'lucide-react';
import { Fragment } from 'react';
import { getEntryFiscalYear } from '../utils/fiscal';
import { MONTHLY_FREE_QUOTA, ServiceEntry } from '../types';
import { formatBRL, formatEntryDate, getCurrentMonthLabel } from '../utils/format';

interface HistoryDrawerProps {
  isOpen: boolean;
  entries: ServiceEntry[];
  monthlyUsedCount: number;
  profession: string;
  onOpenProfessions: () => void;
  onClose: () => void;
  onOpenPro: () => void;
  onRequestDelete: (entry: ServiceEntry) => void;
}

export function HistoryDrawer({
  isOpen,
  entries,
  monthlyUsedCount,
  profession,
  onOpenProfessions,
  onClose,
  onOpenPro,
  onRequestDelete,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  const remaining = Math.max(0, MONTHLY_FREE_QUOTA - monthlyUsedCount);
  const quotaPercent = Math.min(100, (monthlyUsedCount / MONTHLY_FREE_QUOTA) * 100);
  const currentMonth = getCurrentMonthLabel();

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
          Cota e Histórico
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
        {/* 1. Card de Status do Plano Gratuito */}
        <section
          aria-label="Status do Plano Gratuito"
          className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-[0_2px_10px_-4px_rgba(17,24,39,0.04)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-display font-bold text-[15px] text-[#111827]">
              Plano Gratuito
            </span>
            <span className="text-[12px] font-medium text-[#6B7280] tabular-nums">
              {currentMonth} · Reinicia dia 1º
            </span>
          </div>

          <p className="text-[14px] font-semibold text-[#111827] mt-2.5 tabular-nums">
            {remaining === 0
              ? 'Você usou todos os 15 registros grátis deste mês'
              : `Restam ${remaining} de ${MONTHLY_FREE_QUOTA} registros grátis neste mês`}
          </p>

          <div className="w-full h-2 bg-[#F3F4F6] rounded-full overflow-hidden mt-2.5 mb-3">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                remaining === 0
                  ? 'bg-red-600'
                  : remaining <= 3
                    ? 'bg-amber-500'
                    : 'bg-gradient-to-r from-[#E6C252] to-[#B8860B]'
              }`}
              style={{ width: `${quotaPercent}%` }}
            />
          </div>

          <div className="flex items-center gap-2 text-[12px] text-[#6B7280] mb-3.5">
            <Smartphone className="w-3.5 h-3.5 shrink-0 text-[#6B7280]" />
            <span>Seus dados estão salvos apenas neste aparelho.</span>
          </div>

          <button
            type="button"
            onClick={onOpenPro}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#111827] font-display font-bold text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Conhecer Plano Pro (ilimitado + nuvem)</span>
            <ArrowUpRight className="w-4 h-4 text-[#B8860B]" />
          </button>
        </section>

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

          <p className="text-[11px] leading-relaxed text-[#6B7280] mt-2.5 pt-2.5 border-t border-[#F3F4F6]">
            A atividade escolhida ainda precisa ser conferida no catálogo oficial e nos requisitos legais. O nome da profissão, sozinho, não confirma o enquadramento.
          </p>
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

                  <button
                    type="button"
                    onClick={() => onRequestDelete(entry)}
                    aria-label={`Excluir lançamento de ${formatBRL(entry.amount)}`}
                    className="min-w-[44px] min-h-[44px] -mt-1.5 -mr-1.5 flex items-center justify-center rounded-xl text-[#9CA3AF] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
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
