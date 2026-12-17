import { Logo } from './Logo';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <main className="flex-1 flex flex-col items-center justify-between px-7 py-10 bg-[#F8F9FA] overflow-hidden">
      {/* Respiro superior equilibrado */}
      <div className="flex-1 min-h-4 max-h-12" aria-hidden="true" />

      {/* Bloco central estático: Logotipo + Título de impacto + Subtítulo */}
      <div className="w-full flex flex-col items-center text-center">
        <div className="mb-7">
          <Logo variant="hero" />
        </div>

        <h1
          className="font-display font-extrabold text-[28px] sm:text-[30px] leading-[1.16] tracking-[-0.02em] mb-4"
          style={{ textWrap: 'balance' }}
        >
          <span className="block text-[#111827]">O Leão está de olho.</span>
          <span className="block bg-gradient-to-r from-[#D4AF37] via-[#B8860B] to-[#C99A1E] bg-clip-text text-transparent">
            E você, está atento?
          </span>
        </h1>

        <p className="text-[15px] leading-[1.55] text-[#4B5563] max-w-[300px]">
          Registre seus recebimentos, acompanhe sua atividade e receba alertas para se antecipar a possíveis obrigações fiscais.
        </p>
      </div>

      {/* Espaçamento vertical equilibrado para preencher a proporção 9:16 */}
      <div className="flex-1 min-h-8 max-h-20" aria-hidden="true" />

      {/* Zona inferior de ação (Thumb Zone) */}
      <div className="w-full flex flex-col items-center gap-3.5 pb-2">
        <button
          type="button"
          onClick={onStart}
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
      </div>
    </main>
  );
}
