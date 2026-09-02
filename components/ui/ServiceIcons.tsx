interface IconProps {
  className?: string;
}

const shared = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function FlagIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...shared}>
      <path d="M5 3v18" />
      <path d="M5 4h11l-2 4 2 4H5" />
    </svg>
  );
}

export function ClockIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...shared}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export function HistoryIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...shared}>
      <path d="M6 3h9l5 5v13H6z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h7M9 17h7" />
    </svg>
  );
}

export function ChecklistIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...shared}>
      <rect x="5" y="4" width="14" height="17" rx="1" />
      <path d="M9 3h6v3H9z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function HeadsetIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...shared}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="13" width="4" height="6" rx="1" />
      <rect x="17" y="13" width="4" height="6" rx="1" />
      <path d="M19 19a4 4 0 0 1-4 3h-2" />
    </svg>
  );
}
