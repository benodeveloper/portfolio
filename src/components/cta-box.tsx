import Button from "@/components/button";
import { cn } from "@/lib/utils";

/** A cobalt panel that ends a page with one next step. */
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
    <div className={cn("on-dark mt-16 flex flex-wrap items-center justify-between gap-6 bg-cobalt p-7 text-paper md:p-8", className)}>
      <div className="max-w-xl">
        <p className="font-display text-2xl font-semibold md:text-3xl">{title}</p>
        <p className="mt-2 text-sky">{body}</p>
      </div>
      <Button href={href} variant="inverse">{cta}</Button>
    </div>
  );
}
