import Button from "@/components/button";
import { cn } from "@/lib/utils";

/** A closing panel with one next step. */
export default function CtaBox({
  title,
  body,
  cta = "Start a conversation",
  href = "/contact",
  className,
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
  className?: string;
}) {
  return (
    <div className={cn("mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[0.9rem] bg-sky p-6 md:p-9", className)}>
      <div className="max-w-xl">
        <p className="display text-3xl">{title}</p>
        <p className="mt-2 text-ink/75">{body}</p>
      </div>
      <Button href={href}>{cta}</Button>
    </div>
  );
}
