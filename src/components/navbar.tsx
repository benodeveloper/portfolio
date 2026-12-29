"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
      {open ? (
        <path d="M6 6 L18 18 M18 6 L6 18" />
      ) : (
        <path d="M4 7 H20 M4 12 H20 M4 17 H20" />
      )}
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
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    // the menu is for narrow screens: close it if the viewport grows past the breakpoint
    const wide = window.matchMedia("(min-width: 900px)");
    const onWide = () => wide.matches && close(false);

    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  return (
    <header id="nav" className="on-dark">
      <nav className="wrap flex h-[var(--nav-height)] items-center gap-4" aria-label="Main">
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-bold" aria-label={`${site.name}, home`}>
          <span className="monogram" aria-hidden="true">HB</span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <ul className="ml-auto hidden items-center gap-1 min-[900px]:flex">
          {all.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="nl" aria-current={isActive(href) ? "page" : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <a href={`mailto:${site.email}`} className="btn btn-inverse ml-auto min-h-[2.75rem] px-4 py-2 text-[0.95rem] min-[900px]:ml-2">
          Email me
        </a>
        <button
          ref={button}
          type="button"
          className="grid h-11 w-11 place-items-center min-[900px]:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="overlay"
          onClick={() => (open ? close() : setOpen(true))}
        >
          <MenuIcon open={open} />
        </button>
      </nav>

      {open && (
        <div ref={panel} id="overlay" className="on-dark">
          <nav className="wrap pb-8 pt-2" aria-label="Mobile">
            <ul>
              {[{ href: "/", label: "Home" }, ...all].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="menu-link" aria-current={isActive(href) ? "page" : undefined} onClick={() => close(false)}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-ghost" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
