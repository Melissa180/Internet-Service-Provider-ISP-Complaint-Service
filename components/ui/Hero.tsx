import { ReactNode } from "react";

interface HeroProps {
  backgroundImage: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  minHeight?: string;
  align?: "left" | "center";
}

export default function Hero({
  backgroundImage,
  eyebrow,
  title,
  description,
  children,
  minHeight = "min-h-[60vh]",
  align = "left",
}: HeroProps) {
  const isLeft = align === "left";

  return (
    <section
      className={`relative -mt-24 ${minHeight} flex items-center bg-gray-900`}
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className={`relative z-10 w-full px-6 sm:px-12 lg:px-24 mt-16 sm:mt-36 ${isLeft ? "" : "flex justify-center text-center"}`}>
        <div className={`flex flex-col gap-5 ${isLeft ? "max-w-xl text-left" : "max-w-2xl items-center"}`}>
          {eyebrow && (
            <p className="text-white text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">{eyebrow}</p>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-base text-white leading-tight">{title}</h1>
          {description && <p className="text-gray-300 text-base sm:text-lg">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
