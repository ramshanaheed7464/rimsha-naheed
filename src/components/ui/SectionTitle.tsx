interface SectionTitleProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({
  eyebrow,
  heading,
  subheading,
  align = 'left',
}: SectionTitleProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left';

  return (
    <div className={`flex flex-col mb-12 ${alignClass}`}>
      <p className="text-[#6366f1] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
        {eyebrow}
      </p>
      <h2 className="text-[#fafafa] text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-tight">
        {heading}
      </h2>
      {subheading && (
        <p className={`text-[#71717a] leading-relaxed ${align === 'center' ? 'max-w-xl' : 'max-w-2xl'}`}>
          {subheading}
        </p>
      )}
    </div>
  );
}
