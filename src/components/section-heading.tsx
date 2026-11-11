/** A numbered eyebrow ("02 —— Challenge") above a project-page section title. */
export function SectionHeading({
  id,
  number,
  label,
  title,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] text-olive uppercase">
        <span>{number}</span>
        <span aria-hidden className="h-px w-8 bg-olive/40" />
        <span>{label}</span>
      </p>
      <h2 id={id} className="font-serif text-[28px] leading-[1.2] font-semibold text-ink sm:text-[32px]">
        {title}
      </h2>
    </div>
  );
}
