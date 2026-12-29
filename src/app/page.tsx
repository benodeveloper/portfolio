import Image from "next/image";
import Link from "next/link";
import Button from "@/components/button";
import JsonLd from "@/components/json-ld";
import LocalTime from "@/components/local-time";
import { experiences } from "@/data/experience";
import { formatDate, getPosts } from "@/lib/content";
import { site } from "@/lib/site";

const stack = ["Laravel", "React", "Next.js", "TypeScript", "Spring Boot", "Flutter", "Docker", "AWS"];

const work = [
  {
    mark: "CR",
    title: "CRI Souss-Massa platform",
    body: "Support requests in real time, with a business plan generator in French and Arabic.",
    meta: "go-digital · Laravel 11, React, Inertia, Reverb",
  },
  {
    mark: "GE",
    title: "Gestancia",
    body: "From custom software to a SaaS for assistance providers: missions, fleet tracking, real-time invoicing.",
    meta: "Cabinet Advice · Laravel, React",
    href: "https://gestancia.com",
  },
  {
    mark: "DO",
    title: "Doctori",
    body: "Symfony to Laravel refactor of the booking platform, video consultations, and the Flutter app.",
    meta: "Doctori · Laravel, Vonage, Flutter",
    href: "https://doctori.ma",
  },
];

/** "Oct 2024 — Present" -> "2024 to now"; "Feb 2022 — Oct 2024" -> "2022 to 2024" */
const years = (period: string) => {
  const [from, to] = period.split("—").map((s) => s.trim());
  const y = (s: string) => s.match(/\d{4}/)?.[0] ?? s;
  const end = to === "Present" ? "now" : y(to);
  return end === y(from) ? end : `${y(from)} to ${end}`;
};

export default function Home() {
  const posts = getPosts().slice(0, 4);
  const jobs = experiences.filter((e) => e.kind !== "Education").slice(0, 5);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${site.url}/#person`,
              name: site.name,
              alternateName: "El-Hassan Benadardor",
              jobTitle: site.jobTitle,
              worksFor: { "@type": "Organization", name: site.employer },
              address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.countryCode },
              url: site.url,
              image: `${site.url}/linkedin-profile-photo.png`,
              email: `mailto:${site.email}`,
              sameAs: [site.github, site.linkedin],
              knowsAbout: ["Laravel", "PHP", "React", "Next.js", "TypeScript", "Spring Boot", "Flutter", "Docker", "AWS"],
            },
            {
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              url: site.url,
              name: site.name,
              description: site.description,
              publisher: { "@id": `${site.url}/#person` },
            },
          ],
        }}
      />

      <div className="wrap grid auto-rows-[minmax(7.5rem,auto)] grid-cols-2 gap-4 pb-12 pt-6 md:grid-cols-12">
        {/* Intro */}
        <section className="tile col-span-2 flex flex-col justify-between gap-8 p-7 md:col-span-8 md:row-span-2 md:p-9">
          <div className="glow" aria-hidden="true" />
          <p className="flex items-center gap-2 text-sm text-muted">
            <span className="dot bg-go" aria-hidden="true" />
            {site.jobTitle} at {site.employer}
          </p>
          <div className="space-y-5">
            <h1 className="text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
              {site.name}.
              <br />
              <span className="text-faint">I build and lead web platforms.</span>
            </h1>
            <p className="max-w-xl text-[1.0625rem] text-muted">
              Almost seven years shipping Laravel, React and Next.js, from the data model to Docker, AWS and CI/CD.
              Before that: Doctori, Grafimage, and a Linux and networking background that still shapes how I tune
              performance.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button href="/contact">Start a conversation</Button>
            <Button href="/experience" variant="outline">See the work</Button>
          </div>
        </section>

        {/* Photo */}
        <section className="tile col-span-2 min-h-[20rem] md:col-span-4 md:row-span-2">
          <Image
            src="/linkedin-profile-photo.png"
            alt="Portrait of Hassan Benadardor"
            fill
            priority
            sizes="(min-width: 768px) 400px, 100vw"
            className="object-cover"
            style={{ position: "absolute" }}
          />
          <p className="absolute bottom-3.5 left-3.5 rounded-full bg-bg/80 px-3.5 py-2 text-sm backdrop-blur">
            {site.location.city}, {site.location.country}
            <LocalTime />
          </p>
        </section>

        {/* Figures */}
        {[
          { value: "7 yrs", label: "building for the web" },
          { value: "80K+", label: "visitor peaks on a platform I scaled" },
        ].map(({ value, label }) => (
          <section key={value} className="tile flex flex-col justify-end p-5 md:col-span-3 md:p-6">
            <p className="text-[2.25rem] font-semibold leading-none md:text-[2.75rem] tracking-[-0.04em]">{value}</p>
            <p className="mt-2 text-sm text-muted">{label}</p>
          </section>
        ))}

        {/* Stack */}
        <section className="tile col-span-2 flex flex-col gap-4 p-6 md:col-span-6">
          <h2 className="text-sm text-muted">Stack</h2>
          <ul className="flex flex-wrap gap-2 font-mono text-sm">
            {stack.map((s) => (
              <li key={s} className="rounded-full border border-line-strong px-3 py-1.5">{s}</li>
            ))}
          </ul>
        </section>

        {/* Selected work */}
        <section className="tile col-span-2 flex flex-col gap-1 p-7 md:col-span-7 md:row-span-2">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="text-[1.375rem] font-semibold tracking-[-0.02em]">Selected work</h2>
            <Link href="/experience" className="text-sm text-muted hover:text-fg">All experience</Link>
          </div>
          {work.map((w) => (
            <article key={w.title} className="flex gap-4 border-t border-line py-4">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-line font-semibold text-accent" aria-hidden="true">
                {w.mark}
              </span>
              <div className="min-w-0">
                <h3 className="text-[1.0625rem] font-semibold">
                  {w.href ? <a href={w.href} target="_blank" rel="noreferrer" className="hover:text-accent">{w.title}</a> : w.title}
                </h3>
                <p className="text-[0.95rem] text-muted">{w.body}</p>
                <p className="mt-1 font-mono text-[0.8rem] text-faint">{w.meta}</p>
              </div>
            </article>
          ))}
        </section>

        {/* Writing */}
        {posts.length > 0 && (
          <section className="tile col-span-2 flex flex-col gap-3 p-7 md:col-span-5 md:row-span-2">
            <div className="mb-1 flex items-baseline justify-between gap-3">
              <h2 className="text-[1.375rem] font-semibold tracking-[-0.02em]">Writing</h2>
              <Link href="/blog" className="text-sm text-muted hover:text-fg">All posts</Link>
            </div>
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="block rounded-2xl border border-line bg-bg px-4 py-3.5 transition-colors hover:border-line-strong"
              >
                <time className="text-[0.8rem] text-faint" dateTime={p.date}>{formatDate(p.date)}</time>
                <p className="font-medium leading-snug">{p.title}</p>
              </Link>
            ))}
          </section>
        )}

        {/* Experience */}
        <section className="tile col-span-2 flex flex-col p-7 md:col-span-8">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="text-[1.375rem] font-semibold tracking-[-0.02em]">Experience</h2>
            <Link href="/experience" className="text-sm text-muted hover:text-fg">Full timeline</Link>
          </div>
          <ol>
            {jobs.map((j) => (
              <li key={`${j.period}-${j.org}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-t border-line py-2.5">
                <p>
                  <span className="font-semibold">{j.role}</span> <span className="text-muted">· {j.org}</span>
                </p>
                <p className="font-mono text-[0.8rem] text-faint">{years(j.period)}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section className="tile col-span-2 tile-accent flex flex-col justify-between gap-6 p-7 md:col-span-4">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em]">Have a project in mind?</h2>
          <div className="space-y-3">
            <a href={`mailto:${site.email}`} className="block break-all font-semibold underline underline-offset-4">
              {site.email}
            </a>
            <div className="flex flex-wrap gap-2">
              <Button href={site.github} variant="dark">GitHub</Button>
              <Button href={site.linkedin} variant="dark">LinkedIn</Button>
              <Button href={site.resume} variant="dark">Résumé</Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
