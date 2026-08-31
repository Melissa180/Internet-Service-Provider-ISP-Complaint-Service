import { ReactNode } from "react";

interface AlertProps {
  variant: "success" | "error";
  children: ReactNode;
}

const variantClasses = {
  success: "bg-green-900/40 border-green-700 text-green-300",
  error: "bg-red-900/40 border-red-700 text-red-300",
};

export default function Alert({ variant, children }: AlertProps) {
  return (
    <div role="status" className={`w-full rounded border px-4 py-3 text-sm ${variantClasses[variant]}`}>
      {children}
    </div>
  );
}
