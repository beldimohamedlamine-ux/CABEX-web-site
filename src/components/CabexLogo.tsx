interface CabexLogoProps {
  variant?: 'default' | 'inverse' | 'compact';
  className?: string;
}

export function CabexLogo({ variant = 'default', className = '' }: CabexLogoProps) {
  const isInverse = variant === 'inverse';
  const showWordmark = variant !== 'compact';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 180 180"
        className="h-11 w-11 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        {/* Arc C bleu institutionnel */}
        <path
          d="M88 12 C42 12 8 46 8 90 C8 134 42 168 88 168 L88 145 C55 145 31 121 31 90 C31 59 55 35 88 35 Z"
          fill={isInverse ? '#38BDF8' : '#0068B0'}
        />
        {/* E intérieur */}
        <path
          d="M88 43 C60 43 39 64 39 90 C39 116 60 137 88 137 L88 120 C69 120 55 107 55 90 C55 73 69 60 88 60 Z"
          fill={isInverse ? '#94A3B8' : '#D4D4D4'}
        />
        <rect
          x="52"
          y="83"
          width="36"
          height="14"
          fill={isInverse ? '#94A3B8' : '#D4D4D4'}
        />
        {/* Demi-globe filaire */}
        <g
          stroke={isInverse ? '#94A3B8' : '#CBD5E1'}
          strokeWidth="2.8"
          strokeLinecap="round"
        >
          <path d="M93 12 C139 12 172 46 172 90 C172 134 139 168 93 168" />
          <path d="M93 12 C123 12 146 46 146 90 C146 134 123 168 93 168" />
          <path d="M93 12 C108 12 119 46 119 90 C119 134 108 168 93 168" />
          <line x1="93" y1="12" x2="93" y2="168" />
          <line x1="93" y1="90" x2="172" y2="90" />
          <path d="M93 52 Q130 57 162 52" />
          <path d="M93 128 Q130 123 162 128" />
          <path d="M93 29 Q118 32 142 29" />
          <path d="M93 151 Q118 148 142 151" />
        </g>
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-lg font-extrabold tracking-[0.14em] ${
              isInverse ? 'text-white' : 'text-[#DC0000]'
            }`}
          >
            CAB.EX
          </span>
          <span
            className={`mt-0.5 text-[11px] font-bold tracking-wide ${
              isInverse ? 'text-slate-300' : 'text-[#DC0000]'
            }`}
          >
            Contrôle &amp; Expertise
          </span>
          <span
            className={`mt-0.5 text-[10px] font-semibold uppercase tracking-wider ${
              isInverse ? 'text-sky-300' : 'text-[#0068B0]'
            }`}
          >
            Certification Algeria
          </span>
        </span>
      )}
    </span>
  );
}
