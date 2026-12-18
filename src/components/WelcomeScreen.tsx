import { useState } from 'react';
import { Logo } from './Logo';
import { ProfessionModal } from './ProfessionModal';

interface WelcomeScreenProps {
  onStart: (profession: string) => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [isProfessionModalOpen, setIsProfessionModalOpen] = useState(false);
  return (
    <main className="flex-1 flex flex-col items-center justify-between bg-[#F8F9FA] overflow-hidden px-7 py-8">
      <div className="flex-1 min-h-2 max-h-8" aria-hidden="true" />
      <div className="w-full flex flex-col items-center text-center">
        <div className="mb-5"><Logo variant="hero" /></div>
        <h1 className="font-display font-extrabold text-[27px] sm:text-[29px] leading-[1.15] tracking-[-0.02em] mb-3.5" style={{ textWrap: 'balance' }}>
          <span className="block text-[#111827]">O Leão está de olho.</span>
          <span className="block bg-gradient-to-r from-[#D4AF37] via-[#B8860B] to-[#C99A1E] bg-clip-text text-transparent">E você, está atento?</span>
        </h1>
        <p className="text-[17px] sm:text-[18px] leading-[1.52] text-[#4B5563] max-w-[310px]">
          Acompanhe o que você recebe pelo seu trabalho e saiba quando estiver se aproximando de uma referência importante.
        </p>
      </div>
      <div className="flex-1 min-h-4 max-h-10" aria-hidden="true" />
      <div className="w-full flex flex-col gap-3 pb-1">
        <button type="button" onClick={() => setIsProfessionModalOpen(true)} className="btn-gold relative overflow-hidden w-full min-h-[56px] px-6 py-4 rounded-2xl flex items-center justify-center font-display font-bold text-[16px] text-[#111827] tracking-[-0.01em] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]">
          <span aria-hidden="true" className="shimmer-beam pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          <span className="relative z-10 whitespace-nowrap">Escolher minha atividade →</span>
        </button>
        <p className="text-[16px] font-medium text-[#6B7280] text-center">Grátis e sem precisar criar conta</p>
      </div>
      <ProfessionModal isOpen={isProfessionModalOpen} selectedProfession="" onSelect={onStart} onClose={() => setIsProfessionModalOpen(false)} />
    </main>
  );
}
