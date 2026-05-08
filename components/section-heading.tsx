export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="font-display text-xs font-bold uppercase tracking-[0.32em] text-toxic">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-[0.08em] text-white md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-lg leading-8 text-steel">{description}</p> : null}
    </div>
  );
}
