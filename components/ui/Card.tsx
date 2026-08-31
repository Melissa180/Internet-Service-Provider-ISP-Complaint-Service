import { HTMLAttributes } from "react";

export default function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`w-full bg-gray-800/60 border border-gray-700 rounded-xl p-6 sm:p-8 ${className}`}
      {...props}
    />
  );
}
