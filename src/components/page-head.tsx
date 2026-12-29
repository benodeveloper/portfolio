/** The tile at the top of every inner page: title, intro and optional extras (chips, buttons). */
export default function PageHead({
  title,
  intro,
  eyebrow,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap pt-6">
      <div className="tile space-y-5 p-7 md:p-10">
        <div className="glow" aria-hidden="true" />
        {eyebrow}
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-[3.25rem]">{title}</h1>
        {intro && <p className="max-w-3xl text-lg text-muted md:text-xl">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
