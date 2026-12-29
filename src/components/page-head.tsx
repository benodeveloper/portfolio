/** The pale band at the top of every inner page: title, intro and optional extras (chips, buttons). */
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
    <header className="bg-mist">
      <div className="wrap py-12 md:py-16 space-y-5">
        {eyebrow}
        <h1 className="max-w-4xl font-display text-4xl md:text-[3.25rem] font-semibold leading-[1.05] tracking-tight">{title}</h1>
        {intro && <p className="max-w-3xl text-lg md:text-xl text-body">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
