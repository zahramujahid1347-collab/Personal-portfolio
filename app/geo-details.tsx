export function GeoDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      width="200"
      height="12"
      viewBox="0 0 200 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="0" y1="6" x2="72" y2="6" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <line x1="128" y1="6" x2="200" y2="6" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <rect x="88" y="2" width="8" height="8" rx="0.5" stroke="currentColor" strokeWidth="0.6" opacity="0.3" transform="rotate(45 92 6)" />
      <circle cx="104" cy="6" r="2.5" stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
      <circle cx="112" cy="6" r="1.2" fill="currentColor" opacity="0.25" />
    </svg>
  );
}

export function GeoStar({ className = "" }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 8-pointed star */}
      <rect x="10" y="2" width="4" height="20" rx="0.3" fill="currentColor" opacity="0.2" />
      <rect x="2" y="10" width="20" height="4" rx="0.3" fill="currentColor" opacity="0.2" />
      <rect x="5.5" y="5.5" width="4" height="4" rx="0.3" fill="currentColor" opacity="0.2" transform="rotate(45 7.5 7.5)" />
      <rect x="14.5" y="14.5" width="4" height="4" rx="0.3" fill="currentColor" opacity="0.2" transform="rotate(45 16.5 16.5)" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" opacity="0.35" />
    </svg>
  );
}
