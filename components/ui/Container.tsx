import { HTMLAttributes } from "react";

export default function Container({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`w-full md:px-24 lg:px-20 mx-auto px-4 sm:px-6 ${className}`} {...props} />;
}
