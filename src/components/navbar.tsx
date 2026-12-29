"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6 L18 18 M18 6 L6 18" /> : <path d="M4 8 H20 M4 16 H20" />}
    </svg>
  );
}

type NavLink = { href: string; label: string };

/** `links` comes from the server (lib/content.ts) so Blog/Projects only show when they have content. */
export default function Navbar({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const all = [...links.filter((l) => l.href !== "/"), { href: site.resume, label: "Résumé" }];
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) button.current?.focus();
  }, []);

  // every page opens on an espresso header, so the bar only needs a background once it leaves it
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    <header id="nav" data-scrolled={scrolled || open}>
      <nav className="wrap flex h-[4.5rem] items-center gap-2 text-cream" aria-label="Main">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-medium tracking-tight" aria-label={`${site.name}, home`}>
          <span className="text-terracotta" aria-hidden="true">✻</span>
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

        <Link href="/contact" className="btn btn-outline ml-auto min-h-[2.4rem] px-4 py-1.5 text-xs md:ml-3">
          Get in touch
        </Link>
        <button
          ref={button}
          type="button"
          className="grid h-11 w-11 place-items-center md:hidden"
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
          <ul className="wrap pb-6">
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
    </header>
  );
}
