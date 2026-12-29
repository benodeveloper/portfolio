import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<typeof Link> & {
  /** primary: green · default: grey · outline: white border */
  variant?: "primary" | "default" | "outline";
  size?: "md" | "lg";
};

/** A link styled as a button. External links open in a new tab. */
export default function Button({ variant = "primary", size = "md", className, href, ...props }: Props) {
  const external = typeof href === "string" && /^https?:/.test(href);

  return (
    <Link
      href={href}
      className={cn("btn", `btn-${variant}`, size === "lg" && "btn-lg", className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    />
  );
}
