import { HTMLAttributes } from "react";

export default function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`w-full bg-neutral-950/90 border border-neutral-800 rounded-xl p-6 sm:p-8 ${className}`}
      {...props}
    />
  );
}
