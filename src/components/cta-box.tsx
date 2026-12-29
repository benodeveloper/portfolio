import Button from "@/components/button";
import { cn } from "@/lib/utils";

/** The coral tile that ends a page with one next step. */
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
    <div className={cn("tile tile-accent mt-6 flex flex-wrap items-center justify-between gap-6 p-7 md:p-8", className)}>
      <div className="max-w-xl">
        <p className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{title}</p>
        <p className="mt-2 opacity-80">{body}</p>
      </div>
      <Button href={href} variant="dark">{cta}</Button>
    </div>
  );
}
