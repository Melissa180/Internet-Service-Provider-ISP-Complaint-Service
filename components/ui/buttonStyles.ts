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

const base =
  "inline-flex items-center justify-center gap-2 font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 disabled:opacity-60 disabled:cursor-not-allowed";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-orange-500 hover:bg-orange-600 text-white",
  outline: "border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white",
  dark: "bg-gray-800 hover:bg-gray-700 text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "py-2 px-4 text-sm",
  md: "py-3 px-6",
};

const shapeClasses: Record<ButtonShape, string> = {
  default: "rounded",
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
