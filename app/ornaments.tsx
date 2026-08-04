export function SectionOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      width="120"
      height="14"
      viewBox="0 0 120 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer lines */}
      <line x1="0" y1="7" x2="40" y2="7" stroke="currentColor" strokeWidth="0.4" opacity="0.2" />
      <line x1="80" y1="7" x2="120" y2="7" stroke="currentColor" strokeWidth="0.4" opacity="0.2" />
      {/* Diamond */}
      <rect x="55" y="4" width="6" height="6" rx="0.3" stroke="currentColor" strokeWidth="0.5" opacity="0.3" transform="rotate(45 58 7)" />
      {/* Center dot */}
      <circle cx="66" cy="7" r="1" fill="currentColor" opacity="0.25" />
    </svg>
  );
}

export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="10"
      viewBox="0 0 16 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 5 Q 3 1.5, 5 5 T 9 5 T 13 5 T 15 4.5"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
    </svg>
  );
}

export function CornerDetail({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M1 19 V7 Q1 4, 4 3 H10" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" fill="none" opacity="0.2" />
      <circle cx="3.5" cy="6" r="0.8" fill="currentColor" opacity="0.2" />
    </svg>
  );
}
