import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<typeof Link> & {
  /** primary/outline on light bands, inverse/ghost on cobalt or night bands */
  variant?: "primary" | "outline" | "inverse" | "ghost";
};

/** A link styled as a button. External links open in a new tab. */
export default function Button({ variant = "primary", className, href, ...props }: Props) {
  const external = typeof href === "string" && /^https?:/.test(href);

  return (
    <Link
      href={href}
      className={cn("btn", `btn-${variant}`, className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    />
  );
}
