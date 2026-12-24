interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  compact?: boolean;
}

export function BrandMark({
  variant = 'dark',
  showTagline = false,
  compact = false,
}: BrandMarkProps) {
  const titleColor = variant === 'light' ? 'text-white' : 'text-forest-900';
  const subColor = variant === 'light' ? 'text-gold-300' : 'text-gold-700';

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="48"
          height="48"
          rx="12"
          fill={variant === 'light' ? '#144D3B' : '#0F3D2E'}
        />
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="9.5"
          stroke="#C9A45C"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {/* Four-wheel / Dharma spoke crest */}
        <circle cx="24" cy="24" r="12.5" stroke="#C9A45C" strokeWidth="1.9" />
        <circle cx="24" cy="24" r="4.2" fill="#C9A45C" />
        <line x1="24" y1="11.5" x2="24" y2="18.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="24" y1="29.8" x2="24" y2="36.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="11.5" y1="24" x2="18.2" y2="24" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="29.8" y1="24" x2="36.5" y2="24" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="15.2" y1="15.2" x2="19.8" y2="19.8" stroke="#C9A45C" strokeWidth="1.35" strokeLinecap="round" />
        <line x1="28.2" y1="28.2" x2="32.8" y2="32.8" stroke="#C9A45C" strokeWidth="1.35" strokeLinecap="round" />
        <line x1="32.8" y1="15.2" x2="28.2" y2="19.8" stroke="#C9A45C" strokeWidth="1.35" strokeLinecap="round" />
        <line x1="19.8" y1="28.2" x2="15.2" y2="32.8" stroke="#C9A45C" strokeWidth="1.35" strokeLinecap="round" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight ${
            compact ? 'text-[17px]' : 'text-[19px]'
          } ${titleColor}`}
        >
          SafarSaathi
        </span>
        {showTagline ? (
          <span className={`mt-1 text-[10px] font-semibold tracking-[0.16em] uppercase ${subColor}`}>
            हर सफर में, आपका साथी।
          </span>
        ) : (
          <span className={`mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase ${subColor}`}>
            Deoghar &bull; Jharkhand
          </span>
        )}
      </span>
    </span>
  );
}
