export function ThinCircle({ className = "" }: { className?: string }) {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 2" opacity="0.25" />
    </svg>
  );
}

export function WavyLine({ className = "" }: { className?: string }) {
  return (
    <svg width="60" height="6" viewBox="0 0 60 6" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M0 3 Q 10 0.5, 15 3 T 30 3 T 45 3 T 60 2.5" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" opacity="0.25" />
    </svg>
  );
}

export function CrossMark({ className = "" }: { className?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M1 1 L9 9 M9 1 L1 9" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

export function HandUnderline({ className = "" }: { className?: string }) {
  return (
    <svg width="100%" height="4" viewBox="0 0 100 4" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M1 2 Q 15 0.5, 25 2 T 50 2 T 75 2 T 99 1.5" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" opacity="0.2" />
    </svg>
  );
}
