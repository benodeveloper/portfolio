"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6 L18 18 M18 6 L6 18" /> : <path d="M4 7 H20 M4 12 H20 M4 17 H20" />}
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
      <nav className="wrap flex h-16 items-center gap-4" aria-label="Main">
        <Link href="/" className="flex items-center gap-3 font-semibold" aria-label={`${site.name}, home`}>
          <Image src="/linkedin-profile-photo.png" alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover ring-1 ring-line" />
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <ul className="ml-4 hidden items-center gap-1 md:flex">
          {all.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="nl" aria-current={isActive(href) ? "page" : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <a href={site.github} target="_blank" rel="noreferrer" className="btn btn-outline hidden min-h-[2.25rem] px-3 py-1.5 text-sm sm:inline-flex">
            GitHub
          </a>
          <Link href="/contact" className="btn btn-primary min-h-[2.25rem] px-3 py-1.5 text-sm">
            Get in touch
          </Link>
          <button
            ref={button}
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="overlay"
            onClick={() => (open ? close() : setOpen(true))}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </nav>

      {open && (
        <div ref={panel} id="overlay">
          <ul className="wrap pb-4">
            {[{ href: "/", label: "Home" }, ...all, { href: site.github, label: "GitHub" }].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="menu-link" aria-current={isActive(href) ? "page" : undefined} onClick={() => close(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
