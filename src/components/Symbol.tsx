// Role symbol: stacked platform layers joined by a signal path — "platform engineer".
export default function RoleSymbol({ size = 120, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} fill="none">
      <defs>
        <linearGradient id="sym-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c6cff" />
          <stop offset="1" stopColor="#2fd6b5" />
        </linearGradient>
      </defs>
      <path d="M60 14 102 36 60 58 18 36Z" fill="url(#sym-g)" />
      <path d="M18 56 60 78 102 56" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M18 76 60 98 102 76" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" opacity=".45" />
      <circle cx="60" cy="36" r="5" fill="#0c0d12" />
    </svg>
  );
}
