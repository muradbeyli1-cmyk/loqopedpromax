export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" role="presentation">
      <circle cx="15" cy="30" r="7" fill="currentColor" />
      <path
        d="M27 18a14 14 0 0 1 0 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M37 10a24 24 0 0 1 0 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="0" y="55" width="64" height="5" fill="#D9482B" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-baseline gap-1.5 ${className}`}>
      <span
        className="font-display font-extrabold tracking-[-0.035em]"
        style={{ fontStretch: "112%" }}
      >
        Loqoped
      </span>
      <span className="bg-vermilion px-1.5 pb-0.5 pt-0.5 font-mono text-[0.62em] font-semibold tracking-[0.14em] text-paper">
        PRO
      </span>
    </span>
  );
}
