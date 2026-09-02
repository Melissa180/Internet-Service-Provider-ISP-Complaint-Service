export type ButtonVariant = "primary" | "outline" | "dark";
export type ButtonSize = "sm" | "md";
export type ButtonShape = "default" | "pill";

interface ButtonClassOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  className?: string;
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

const base = `inline-flex items-center justify-center font-bold transition-all duration-200 ${focusRing} disabled:opacity-60 disabled:cursor-not-allowed`;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--brand-orange)] hover:bg-[var(--brand-orange-dark)] text-white hover:shadow-lg hover:shadow-[var(--brand-orange)]/30 hover:-translate-y-0.5",
  outline:
    "border border-[var(--brand-orange)] text-[var(--brand-orange)] hover:bg-[var(--brand-orange)] hover:text-white",
  dark: "bg-gray-800 hover:bg-gray-700 text-white hover:-translate-y-0.5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "py-2 px-4 text-sm",
  md: "py-3 px-6",
};

const shapeClasses: Record<ButtonShape, string> = {
  default: "rounded-none",
  pill: "rounded-full",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  shape = "default",
  fullWidth = false,
  className = "",
}: ButtonClassOptions = {}) {
  return [base, variantClasses[variant], sizeClasses[size], shapeClasses[shape], fullWidth ? "w-full" : "", className]
    .filter(Boolean)
    .join(" ");
}

/**
 * Primary CTA buttons render as a solid block with a trailing white icon box
 * (see StatsStrip's "About Us" button) instead of plain text.
 */
export function iconButtonClasses({
  size = "md",
  fullWidth = false,
  className = "",
}: {
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  const sizePad = size === "sm" ? "pl-5 pr-1.5 py-1.5 gap-3 text-sm" : "pl-6 pr-2 py-2 gap-4";
  return [
    "group inline-flex items-center rounded-none bg-[var(--brand-orange)] hover:bg-[var(--brand-orange-dark)] text-white font-bold transition-all duration-200 hover:shadow-lg hover:shadow-[var(--brand-orange)]/30 hover:-translate-y-0.5",
    sizePad,
    focusRing,
    "disabled:opacity-60 disabled:cursor-not-allowed",
    fullWidth ? "w-full justify-between" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function iconBoxClasses(size: ButtonSize = "md") {
  const dim = size === "sm" ? "w-7 h-7" : "w-9 h-9";
  return `inline-flex items-center justify-center ${dim} shrink-0 rounded-none bg-white text-black transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1`;
}
