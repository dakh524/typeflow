export function DakhLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TypeFlux Logo"
    >
      <defs>
        <linearGradient id="tfGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#tfGrad)" fillOpacity="0.14" />
      <rect x="1" y="1" width="38" height="38" rx="9" stroke="url(#tfGrad)" strokeWidth="1.5" />
      <path
        d="M11 13H29M20 13V29M24 21H29"
        stroke="url(#tfGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
