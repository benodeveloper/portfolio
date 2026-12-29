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
    <div className={cn("glass mt-10 flex flex-wrap items-center justify-between gap-6 p-6 md:p-8", className)}>
      <div className="max-w-xl">
        <p className="font-display text-2xl font-semibold tracking-[-0.02em]">{title}</p>
        <p className="mt-2 text-muted">{body}</p>
      </div>
      <Button href={href}>{cta}</Button>
    </div>
  );
}
