/** The header at the top of every inner page, on the same glow as the home hero. */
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
    <header className="relative isolate">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap relative space-y-5 py-14 md:py-20">
        {eyebrow}
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-[-0.025em] md:text-[3.25rem]">{title}</h1>
        {intro && <p className="max-w-3xl text-lg text-muted md:text-xl">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
