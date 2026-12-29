import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="dark">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="flex items-center gap-2 font-display text-3xl font-medium">
            <span className="text-terracotta" aria-hidden="true">✻</span>
            Hassan
          </p>
          <p className="max-w-xs text-sm text-muted">I design and build web platforms that stay fast as they grow.</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-display text-lg">Pages</p>
          <ul className="space-y-1.5 text-muted">
            <li><Link className="hover:text-cream" href="/blog">Blog</Link></li>
            <li><Link className="hover:text-cream" href="/experience">Experience</Link></li>
            <li><Link className="hover:text-cream" href={site.resume}>Résumé</Link></li>
            <li><Link className="hover:text-cream" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-display text-lg">Elsewhere</p>
          <ul className="space-y-1.5 text-muted">
            <li><a className="hover:text-cream" href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="hover:text-cream" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            {/* a plain link: the feed is a route handler, not a page */}
            <li><a className="hover:text-cream" href={site.feed}>RSS</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line-muted">
        <p className="wrap py-5 text-xs text-muted">
          © {new Date().getFullYear()} {site.name} · {site.location.city}, {site.location.country}
        </p>
      </div>
    </footer>
  );
}
