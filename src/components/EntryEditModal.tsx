import { useEffect, useState } from 'react';
import { ServiceEntry } from '../types';
import { formatEntryDate, parseCurrencyInput } from '../utils/format';

interface EntryEditModalProps {
  entry: ServiceEntry | null;
  onCancel: () => void;
  onSave: (amount: number, description: string) => void;
}

export function EntryEditModal({ entry, onCancel, onSave }: EntryEditModalProps) {
  const [amountText, setAmountText] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!entry) return;
    setAmountText(new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(entry.amount));
    setDescription(entry.description);
    setError('');
  }, [entry]);

  if (!entry) return null;

  function handleSave() {
    const amount = parseCurrencyInput(amountText);
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Informe um valor maior que R$ 0,00.');
      return;
    }
    onSave(Math.round(amount * 100) / 100, description.trim());
  }

  return (
    <div className="absolute inset-0 z-[55] flex items-center justify-center p-5 bg-black/55 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="edit-entry-title">
      <div className="absolute inset-0" onClick={onCancel} aria-hidden="true" />
      <div className="relative z-10 w-full bg-white rounded-3xl border border-[#E5E7EB] p-5 shadow-2xl">
        <h2 id="edit-entry-title" className="font-display font-bold text-[18px] text-[#111827]">Editar lançamento</h2>
        <p className="text-[12px] text-[#6B7280] mt-1">{entry.profession} · {formatEntryDate(entry.createdAt)}</p>
        <label htmlFor="edit-entry-amount" className="block text-[13px] font-bold text-[#111827] mt-5 mb-1">Valor recebido</label>
        <div className="flex items-center gap-2 rounded-xl border border-[#D1D5DB] px-3">
          <span className="text-[14px] font-semibold text-[#6B7280]">R$</span>
          <input id="edit-entry-amount" inputMode="decimal" value={amountText} onChange={(event) => { setAmountText(event.target.value.replace(/[^\d.,]/g, '')); setError(''); }} className="w-full min-h-[48px] text-[18px] font-bold text-[#111827] outline-none" />
        </div>
        <label htmlFor="edit-entry-description" className="block text-[13px] font-bold text-[#111827] mt-4 mb-1">Descrição (opcional)</label>
        <textarea id="edit-entry-description" value={description} onChange={(event) => setDescription(event.target.value)} rows={3} maxLength={500} placeholder="Descreva de onde veio esse recebimento..." className="w-full rounded-xl border border-[#D1D5DB] p-3 text-[14px] text-[#111827] outline-none focus:border-[#B8860B] resize-y" />
        {error && <p role="alert" className="text-[12px] font-semibold text-red-600 mt-2">{error}</p>}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={onCancel} className="min-h-[46px] rounded-xl border border-[#E5E7EB] bg-white text-[14px] font-semibold text-[#111827]">Cancelar</button>
          <button type="button" onClick={handleSave} className="min-h-[46px] rounded-xl bg-[#D4AF37] text-[14px] font-bold text-[#111827]">Salvar alterações</button>
        </div>
      </div>
    </div>
  );
}
