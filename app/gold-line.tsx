export function GoldLine({ className = "" }: { className?: string }) {
  return (
    <svg
      width="100%"
      height="1"
      viewBox="0 0 100 1"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="0" y1="0.5" x2="100" y2="0.5" stroke="url(#gl)" strokeWidth="0.5" />
      <defs>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="oklch(68% 0.12 72)" stopOpacity="0" />
          <stop offset="15%" stopColor="oklch(68% 0.12 72)" stopOpacity="0.2" />
          <stop offset="50%" stopColor="oklch(68% 0.12 72)" stopOpacity="0.3" />
          <stop offset="85%" stopColor="oklch(68% 0.12 72)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="oklch(68% 0.12 72)" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GoldAccent({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-[oklch(68%_0.12_72_/_0.25)]" />
      <span className="w-1 h-1 rounded-full bg-[oklch(68%_0.12_72_/_0.3)]" />
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-[oklch(68%_0.12_72_/_0.25)]" />
    </div>
  );
}
