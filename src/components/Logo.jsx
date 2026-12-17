/** Логотип-марка «КОНТУР // РЕМОНТ»: контур квартиры в графитовом квадрате. */
export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="1" y="1" width="34" height="34" rx="9" fill="#1E2422" />
      <path
        d="M9.4 12.1 18 7.2l8.6 4.9v9.8L18 26.8l-8.6-4.9z"
        fill="none"
        stroke="#F4F0E8"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M13.6 14.2 18 11.7l4.4 2.5v5.4L18 22.1l-4.4-2.5z" fill="#B9522C" />
      <circle cx="26.9" cy="9.3" r="2.2" fill="#D59A2D" />
    </svg>
  );
}

/** Логотип для светлого фона: марка + название. */
export function BrandLockup({ light = false, className = "" }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span
        className={`whitespace-nowrap text-[15.5px] font-extrabold leading-none tracking-tight ${
          light ? "text-paper" : "text-ink"
        }`}
      >
        КОНТУР <span className={light ? "text-ochre" : "text-accent"}>//</span> РЕМОНТ
      </span>
    </span>
  );
}
