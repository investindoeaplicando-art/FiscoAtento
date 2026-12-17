import { Check, Cloud, FileText, Infinity as InfinityIcon, ShieldCheck, X } from 'lucide-react';

interface ProModalProps {
  isOpen: boolean;
  reason: 'quota' | 'upgrade';
  waitlistJoined: boolean;
  onJoinWaitlist: () => void;
  onClose: () => void;
}

export function ProModal({
  isOpen,
  reason,
  waitlistJoined,
  onJoinWaitlist,
  onClose,
}: ProModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center p-5 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-modal-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full bg-white rounded-3xl border border-[#E5E7EB] p-6 shadow-2xl text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela do Plano Pro"
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E6C252] to-[#B8860B] text-[#111827] flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <h2
          id="pro-modal-title"
          className="font-display font-extrabold text-[22px] text-[#111827] tracking-tight"
        >
          Fisco Atento <span className="text-[#B8860B]">Pro</span>
        </h2>

        <p className="text-[14px] text-[#4B5563] mt-2 leading-relaxed">
          {reason === 'quota'
            ? 'Você atingiu o limite de 15 lançamentos gratuitos deste mês. Libere registros ilimitados com o Plano Pro.'
            : 'Proteja seus registros fiscais com lançamentos ilimitados e backup automático na nuvem.'}
        </p>

        <div className="mt-5 mb-6 space-y-3 text-left bg-[#F8F9FA] border border-[#E5E7EB] rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <InfinityIcon className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
            <p className="text-[13px] text-[#111827] font-medium">
              Lançamentos ilimitados todos os meses
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Cloud className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
            <p className="text-[13px] text-[#111827] font-medium">
              Backup seguro na nuvem (troque de celular sem perder nada)
            </p>
          </div>
          <div className="flex items-start gap-3">
            <FileText className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
            <p className="text-[13px] text-[#111827] font-medium">
              Resumo anual organizado para prestação de contas em 2027
            </p>
          </div>
        </div>

        {waitlistJoined ? (
          <div className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center gap-2 text-[14px] font-semibold">
            <Check className="w-4 h-4 shrink-0" />
            <span>Interesse salvo neste aparelho</span>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={onJoinWaitlist}
              className="btn-gold relative overflow-hidden w-full min-h-[50px] px-5 py-3 rounded-2xl font-display font-bold text-[15px] text-[#111827] cursor-pointer"
            >
              Salvar meu interesse no Plano Pro
            </button>
            <p className="text-[11px] leading-relaxed text-[#6B7280] mt-2">
              Este registro fica somente neste aparelho. Nenhum contato é enviado.
            </p>
          </>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-3 w-full min-h-[44px] text-[13px] font-medium text-[#6B7280] hover:text-[#111827] transition-colors cursor-pointer"
        >
          Continuar no plano gratuito
        </button>
      </div>
    </div>
  );
}
