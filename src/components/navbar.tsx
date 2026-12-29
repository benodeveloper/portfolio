"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6 L18 18 M18 6 L6 18" /> : <path d="M4 8 H20 M4 16 H20" />}
    </svg>
  );
}

type NavLink = { href: string; label: string };

/** `links` comes from the server (lib/content.ts) so Blog/Projects only show when they have content. */
export default function Navbar({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const all = [...links.filter((l) => l.href !== "/"), { href: site.resume, label: "Résumé" }];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) button.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    // the menu is for narrow screens: close it if the viewport grows past the breakpoint
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && close(false);

    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open, close]);

  return (
    <header id="nav">
      <div className="mx-auto w-[min(100%-2rem,44rem)]">
        <nav className="flex items-center gap-1 p-1.5" aria-label="Main">
          <Link href="/" className="flex items-center gap-2.5 rounded-full px-3 py-1.5 font-display font-semibold" aria-label={`${site.name}, home`}>
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-cyan to-orange shadow-[0_0_12px_rgba(94,234,212,0.8)]" aria-hidden="true" />
            Hassan
          </Link>

          <ul className="ml-auto hidden items-center md:flex">
            {all.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="nl" aria-current={isActive(href) ? "page" : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="btn btn-primary ml-auto min-h-[2.4rem] px-4 py-1.5 text-sm md:ml-1">
            Let&apos;s talk
          </Link>
          <button
            ref={button}
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="overlay"
            onClick={() => (open ? close() : setOpen(true))}
          >
            <MenuIcon open={open} />
          </button>
        </nav>

        {open && (
          <div ref={panel} id="overlay">
            <ul>
              {[{ href: "/", label: "Home" }, ...all].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="menu-link" aria-current={isActive(href) ? "page" : undefined} onClick={() => close(false)}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
