import { Clouds } from "@/components/art";

/** The espresso header at the top of every inner page, with a few clouds passing. */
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
    <header className="dark isolate overflow-hidden">
      <Clouds
        className="-z-10 hidden md:block md:left-[72%]"
        clouds={[
          { top: "24%", width: 150, dur: 40, delay: -10, opacity: 0.9 },
          { top: "62%", width: 110, dur: 50, delay: -30, opacity: 0.8 },
        ]}
      />
      <div className="wrap relative space-y-5 pb-14 pt-32 md:pb-20 md:pt-40">
        {eyebrow}
        <h1 className="display max-w-4xl text-[2.6rem] md:text-[4rem]">{title}</h1>
        {intro && <p className="max-w-3xl text-lg text-muted md:text-xl">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
