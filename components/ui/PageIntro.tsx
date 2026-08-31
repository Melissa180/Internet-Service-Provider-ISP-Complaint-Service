interface PageIntroProps {
  title: string;
  description?: string;
}

export default function PageIntro({ title, description }: PageIntroProps) {
  return (
    <div className="max-w-md text-center mb-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{title}</h1>
      {description && <p className="text-gray-300 text-sm sm:text-base">{description}</p>}
    </div>
  );
}
