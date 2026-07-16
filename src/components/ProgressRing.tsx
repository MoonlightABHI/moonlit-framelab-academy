interface ProgressRingProps {
  value: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ProgressRing({ value, label, size = 'md' }: ProgressRingProps) {
  const normalized = Math.max(0, Math.min(100, Math.round(value)));
  const dimension = size === 'sm' ? 72 : size === 'lg' ? 124 : 96;
  const stroke = size === 'sm' ? 8 : 10;
  const radius = (dimension - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (normalized / 100) * circumference;
  return (
    <div className="inline-flex flex-col items-center gap-2">
      <svg width={dimension} height={dimension} className="-rotate-90">
        <circle cx={dimension / 2} cy={dimension / 2} r={radius} stroke="rgba(148,163,184,.18)" strokeWidth={stroke} fill="none" />
        <circle
          cx={dimension / 2}
          cy={dimension / 2}
          r={radius}
          stroke="url(#ringGradient)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex items-center justify-center" style={{ width: dimension, height: dimension }}>
        <span className="text-xl font-black">{normalized}%</span>
      </div>
      {label && <p className="max-w-[120px] text-center text-xs font-semibold text-slate-400">{label}</p>}
    </div>
  );
}
