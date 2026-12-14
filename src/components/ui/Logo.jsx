// The site mark: a request trace in miniature (same drawing as the favicon).
function Logo({ className = "" }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <rect x="1" y="1" width="62" height="62" rx="14" fill="#101B36" stroke="#1F2C50" strokeWidth="2" />
      <path d="M20 17v30" stroke="#2B3A64" strokeWidth="4" strokeLinecap="round" />
      <path d="M20 17v15" stroke="#F5B041" strokeWidth="4" strokeLinecap="round" />
      <circle cx="20" cy="17" r="5.5" fill="#F5B041" />
      <circle cx="20" cy="32" r="5" fill="#101B36" stroke="#F5B041" strokeWidth="3" />
      <circle cx="20" cy="47" r="5" fill="#101B36" stroke="#8CB8FF" strokeWidth="3" />
      <path d="M32 17h18M32 32h13M32 47h16" stroke="#EAF0FA" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default Logo;
