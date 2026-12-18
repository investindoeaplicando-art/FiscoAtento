import { X } from 'lucide-react';
import { getProfessionReview } from '../data/professionCatalog';

interface ProfessionInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  profession: string;
  onChangeProfession: () => void;
}

export function ProfessionInfoModal({ isOpen, onClose, profession, onChangeProfession }: ProfessionInfoModalProps) {
  if (!isOpen) return null;

  const review = getProfessionReview(profession);
  const title = review.status === 'listed'
    ? 'Atividade localizada na lista oficial'
    : review.status === 'needs_detail'
      ? 'Precisamos identificar o serviço'
      : 'Atividade ainda não conferida';

  return (
    <div className="absolute inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="profession-info-title">
      <div className="w-full max-h-[82%] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl">
        <header className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <p className="text-[14px] font-semibold uppercase tracking-wide text-[#8A6500]">Sua atividade</p>
            <h2 id="profession-info-title" className="font-display text-[22px] leading-tight font-bold text-[#111827]">{profession || 'Atividade não informada'}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar informações da atividade" className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-[#F3F4F6]">
            <X className="w-5 h-5" />
          </button>
        </header>

        <section className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
          <h3 className="text-[17px] font-bold text-[#111827]">{title}</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#374151]">{review.note}</p>
          {review.officialOccupation && (
            <div className="mt-3 border-t border-[#E5E7EB] pt-3">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[#6B7280]">Ocupação no Anexo XI</p>
              <p className="mt-1 text-[15px] font-semibold leading-relaxed text-[#111827]">{review.officialOccupation}</p>
              {review.cnae && <p className="mt-1 text-[14px] text-[#4B5563]">CNAE: {review.cnae}</p>}
            </div>
          )}
        </section>

        <div className="mt-3 rounded-2xl border border-[#E5E7EB] p-4">
          <p className="text-[15px] leading-relaxed text-[#374151]">Essa conferência trata somente da ocupação. Para orientar sua situação, o Fisco Atento também considera suas respostas, a receita bruta e os demais requisitos legais.</p>
          <p className="mt-2 text-[15px] leading-relaxed font-semibold text-[#374151]">A informação desta janela, sozinha, não confirma se você precisa ou não de CNPJ.</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={onChangeProfession} className="min-h-[50px] rounded-xl border border-[#D1D5DB] px-3 text-[15px] font-semibold text-[#374151]">Alterar atividade</button>
          <button type="button" onClick={onClose} className="min-h-[50px] rounded-xl bg-[#D4AF37] px-3 text-[16px] font-bold text-[#111827]">Entendi</button>
        </div>
      </div>
    </div>
  );
}
