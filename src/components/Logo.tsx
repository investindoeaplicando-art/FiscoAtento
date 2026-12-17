import { useState } from 'react';

const LOGO_SRC = '/assets/aistudio/1797447268-pisay_5f357b3e.png';

interface LogoProps {
  variant: 'hero' | 'compact' | 'shield';
}

function FallbackShieldSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 3L6 13V34C6 51.5 17.1 63.4 32 69C46.9 63.4 58 51.5 58 34V13L32 3Z"
        fill="#111827"
        stroke="#D4AF37"
        strokeWidth="3.5"
      />
      <path
        d="M32 13L18 24L22 44L32 54L42 44L46 24L32 13Z"
        fill="url(#goldGrad)"
      />
      <defs>
        <linearGradient id="goldGrad" x1="18" y1="13" x2="46" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6C252" />
          <stop offset="1" stopColor="#B8860B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ variant }: LogoProps) {
  const [imgError, setImgError] = useState(false);

  if (variant === 'shield') {
    return (
      <div className="w-16 h-16 overflow-hidden flex items-start justify-center mx-auto select-none">
        {imgError ? (
          <FallbackShieldSvg className="w-14 h-16" />
        ) : (
          <img
            src={LOGO_SRC}
            alt="Escudo Fisco Atento"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-16 h-[78px] max-w-none object-cover object-top mix-blend-multiply"
          />
        )}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2.5 shrink-0 select-none">
        <div className="w-8 h-8 overflow-hidden flex items-start justify-center shrink-0">
          {imgError ? (
            <FallbackShieldSvg className="w-7 h-8" />
          ) : (
            <img
              src={LOGO_SRC}
              alt="Escudo Fisco Atento"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-8 h-[39px] max-w-none object-cover object-top mix-blend-multiply"
            />
          )}
        </div>
        <span className="font-display font-bold text-[18px] tracking-tight whitespace-nowrap leading-none">
          <span className="text-[#111827]">Fisco </span>
          <span className="text-[#B8860B]">Atento</span>
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center select-none">
      {imgError ? (
        <div className="flex flex-col items-center gap-3">
          <FallbackShieldSvg className="w-28 h-32" />
          <span className="font-display font-extrabold text-3xl tracking-tight">
            <span className="text-[#111827]">Fisco </span>
            <span className="text-[#B8860B]">Atento</span>
          </span>
        </div>
      ) : (
        <img
          src={LOGO_SRC}
          alt="Fisco Atento — Escudo com Leão Dourado"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-40 h-40 sm:w-44 sm:h-44 object-contain mix-blend-multiply"
        />
      )}
    </div>
  );
}
