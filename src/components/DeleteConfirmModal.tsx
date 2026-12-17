import { ServiceEntry } from '../types';
import { formatBRL, formatEntryDate } from '../utils/format';

interface DeleteConfirmModalProps {
  entry: ServiceEntry | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({ entry, onCancel, onConfirm }: DeleteConfirmModalProps) {
  if (!entry) return null;

  return (
    <div
      className="absolute inset-0 z-[60] flex items-center justify-center p-5 bg-black/55 backdrop-blur-[2px]"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-confirm-title"
    >
      <div className="absolute inset-0" onClick={onCancel} aria-hidden="true" />

      <div className="relative z-10 w-full bg-white rounded-3xl border border-[#E5E7EB] p-6 shadow-2xl text-center">
        <h2
          id="delete-confirm-title"
          className="font-display font-bold text-[18px] text-[#111827]"
        >
          Deseja realmente excluir este lançamento?
        </h2>

        <div className="mt-4 p-4 rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] text-center">
          <p className="font-display font-extrabold text-[22px] text-[#111827] tabular-nums">
            {formatBRL(entry.amount)}
          </p>
          <p className="text-[12px] text-[#6B7280] mt-1">
            {entry.profession} · {formatEntryDate(entry.createdAt)}
          </p>
          {entry.description && (
            <p className="text-[13px] text-[#4B5563] mt-2 whitespace-pre-line break-words line-clamp-4">
              {entry.description}
            </p>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[14px] font-semibold text-[#111827] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[46px] px-4 py-2.5 rounded-xl bg-red-600 text-[14px] font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer"
          >
            Sim, excluir
          </button>
        </div>
      </div>
    </div>
  );
}
