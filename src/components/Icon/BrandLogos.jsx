export function ClaudeLogo({ size = 24, className, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g stroke="#D97757" strokeWidth="2.4" strokeLinecap="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="4.2" y1="6" x2="19.8" y2="18" />
        <line x1="19.8" y1="6" x2="4.2" y2="18" />
      </g>
    </svg>
  );
}

export function CursorLogo({ size = 24, className, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#111" />
      <path d="M7.5 5.5 16.8 12.6 12.6 13.2 14.5 17.6 12.6 18.5 10.5 14.2 7.5 17Z" fill="#fff" />
    </svg>
  );
}
