import { HTMLAttributes } from "react";

export default function Container({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`w-full max-w-6xl mx-auto px-4 sm:px-6 ${className}`} {...props} />;
}
