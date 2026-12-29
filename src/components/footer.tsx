import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pb-8 pt-4 text-sm text-faint">
      <p>© {new Date().getFullYear()} {site.name} · {site.location.city}, {site.location.country}</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        <li><a className="hover:text-fg" href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
        <li><a className="hover:text-fg" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        {/* a plain link: the feed is a route handler, not a page */}
        <li><a className="hover:text-fg" href={site.feed}>RSS</a></li>
        <li><Link className="hover:text-fg" href="/contact">Contact</Link></li>
      </ul>
    </footer>
  );
}
