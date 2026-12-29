import { BookMarked, Star } from "lucide-react";
import Link from "next/link";
import Button from "@/components/button";
import CountUp from "@/components/count-up";
import HeroScene from "@/components/hero-scene";
import JsonLd from "@/components/json-ld";
import LocalTime from "@/components/local-time";
import TiltCard from "@/components/tilt-card";
import { experiences } from "@/data/experience";
import { languageColors, pinnedRepos } from "@/data/repos";
import { formatDate, getPosts } from "@/lib/content";
import { site } from "@/lib/site";

const stack = ["Laravel", "React", "Next.js", "TypeScript", "Inertia.js", "Spring Boot", "Flutter", "Redis", "Docker", "AWS", "GitHub Actions", "Rust"];

const figures = [
  { value: "7 years", label: "shipping web platforms" },
  { value: "4", label: "client platforms led at go-digital" },
  { value: "80K+", label: "visitor peaks on a platform I scaled" },
];

const work = [
  {
    meta: "go-digital · 2024 to now",
    title: "CRI Souss-Massa platform",
    body: "Support requests in real time, with a business plan generator in French and Arabic.",
    stack: ["Laravel 11", "React", "Inertia", "Reverb", "Redis", "Docker"],
  },
  {
    meta: "Cabinet Advice · 2023 to 2025",
    title: "Gestancia",
    body: "From custom software to a SaaS for assistance providers: missions, fleet tracking, real-time invoicing.",
    stack: ["Laravel", "React", "Dashboards"],
    href: "https://gestancia.com",
  },
  {
    meta: "Doctori · 2022 to 2024",
    title: "Online doctor booking",
    body: "Backend refactor from Symfony to Laravel, video consultations with Vonage, and the Flutter app.",
    stack: ["Laravel", "Vonage", "Flutter"],
    href: "https://doctori.ma",
  },
];

/** Splits a headline into words that rise in one after another when the page loads. */
function Words({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className={`word ${className ?? ""}`} style={{ animationDelay: `${120 + (start + i) * 70}ms` }}>
      {w}
      {i < text.split(" ").length - 1 ? " " : ""}
    </span>
  ));
}

function SectionTitle({ kicker, title, link }: { kicker: string; title: string; link?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-sm text-cyan">{kicker}</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] md:text-[2.75rem]">{title}</h2>
      </div>
      {link && (
        <Link href={link.href} className="text-sm text-muted hover:text-fg">
          {link.label}
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const posts = getPosts().slice(0, 3);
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

      {/* Hero: a live 3D model of the stack, which opens up as you scroll */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden md:items-center">
        <HeroScene />
        {/* keeps the text readable where it overlaps the scene */}
        <div className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-t from-bg via-bg/80 to-transparent md:bg-gradient-to-r md:via-bg/40" aria-hidden="true" />
        <div className="wrap pb-16 pt-[42svh] md:pb-24 md:pt-32">
          <div className="max-w-2xl space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_rgba(94,234,212,0.9)]" aria-hidden="true" />
              {site.jobTitle} · {site.location.city}
              <LocalTime />
            </p>
            <h1 className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-[4.6rem]">
              <Words text="I build the layers" />{" "}
              <Words text="your product runs on." start={4} className="lit" />
            </h1>
            <p className="max-w-xl text-lg text-muted md:text-xl">
              I&apos;m {site.name}. For almost seven years I have built and led Laravel, React and Next.js platforms,
              from the data model to Docker, AWS and CI/CD.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" size="lg">Start a conversation</Button>
              <Button href="#work" variant="outline" size="lg">Explore the work</Button>
            </div>
          </div>
        </div>
        <a href="#work" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted md:flex">
          <span className="scroll-cue" aria-hidden="true" />
          Scroll to open the stack
        </a>
      </section>

      {/* Stack marquee */}
      <section aria-label="Stack" className="border-y border-line-muted bg-white/[0.02] py-6">
        <div className="marquee font-display text-xl font-semibold text-muted md:text-2xl">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-track" aria-hidden={copy === 1 || undefined}>
              {stack.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Figures */}
      <section className="wrap rise py-20 md:py-28">
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl">
          Platforms for real users, <span className="text-muted">built to stay fast as they grow.</span>
        </h2>
        <dl className="mt-12 grid gap-4 sm:grid-cols-3">
          {figures.map(({ value, label }) => (
            <div key={label} className="glass run-border flex flex-col-reverse justify-end p-6">
              <dt className="mt-2 text-muted">{label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-[-0.04em]">
                <CountUp value={value} className="lit" />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Selected work */}
      <section id="work" className="wrap rise pb-20 md:pb-28">
        <SectionTitle kicker="Selected work" title="Platforms I have built and led" link={{ href: "/experience", label: "Full experience" }} />
        <div className="grid gap-5 md:grid-cols-3">
          {work.map((w) => (
            <TiltCard key={w.title} className="flex flex-col gap-4 p-7">
              <p className="pop text-xs text-muted">{w.meta}</p>
              <h3 className="pop font-display text-2xl font-semibold tracking-[-0.02em]">
                {w.href ? <a href={w.href} target="_blank" rel="noreferrer" className="hover:text-cyan">{w.title}</a> : w.title}
              </h3>
              <p className="text-muted">{w.body}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {w.stack.map((s) => (
                  <li key={s} className="label topic">{s}</li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Open source */}
      <section className="wrap rise pb-20 md:pb-28">
        <SectionTitle kicker="Open source" title="Things I build in the open" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pinnedRepos.map((r) => (
            <li key={r.name} className="min-w-0">
              <TiltCard className="p-0">
                <a href={`${site.github}/${r.name}`} target="_blank" rel="noreferrer" className="flex h-full flex-col gap-2 p-5">
                  <span className="flex items-center gap-2 font-semibold">
                    <BookMarked className="h-4 w-4 flex-none text-muted" aria-hidden="true" />
                    <span className="truncate">{r.name}</span>
                  </span>
                  <span className="text-sm text-muted">{r.description}</span>
                  <span className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: languageColors[r.language] }} aria-hidden="true" />
                      {r.language}
                    </span>
                    {r.stars > 0 && (
                      <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5" aria-hidden="true" />{r.stars}</span>
                    )}
                  </span>
                </a>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience and writing */}
      <section className="wrap rise grid gap-12 pb-20 md:pb-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="min-w-0">
          <SectionTitle kicker="Experience" title="Where I have built" link={{ href: "/experience", label: "Full history" }} />
          <ol className="relative ml-1.5 border-l border-line">
            {jobs.map((j, i) => (
              <li key={`${j.period}-${j.org}`} className="relative pb-8 pl-7 last:pb-0">
                <span
                  className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-cyan shadow-[0_0_12px_rgba(94,234,212,0.9)]" : "bg-line"}`}
                  aria-hidden="true"
                />
                <p className="text-xs text-muted">{j.period}</p>
                <p className="mt-1 font-display text-lg font-semibold">
                  {j.role} <span className="font-sans text-base font-normal text-muted">at {j.org}</span>
                </p>
                <p className="mt-1 text-sm text-muted">{j.points[0]}</p>
              </li>
            ))}
          </ol>
        </div>

        {posts.length > 0 && (
          <div className="min-w-0">
            <SectionTitle kicker="Writing" title="Latest posts" link={{ href: "/blog", label: "All posts" }} />
            <div className="grid gap-3">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="box block p-5">
                  <p className="text-xs text-muted">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min read
                  </p>
                  <p className="mt-1.5 font-display font-semibold leading-snug">{p.title}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Closing call to action */}
      <section className="relative isolate overflow-hidden border-t border-line-muted">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap rise relative flex flex-col items-center gap-6 py-24 text-center md:py-32">
          <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-7xl">
            Let&apos;s build <span className="lit">the next layer.</span>
          </h2>
          <p className="max-w-xl text-lg text-muted">Full-stack web work, platform architecture, technical leadership and Flutter apps.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/contact" size="lg">Get in touch</Button>
            <Button href={site.resume} variant="outline" size="lg">Read my résumé</Button>
          </div>
        </div>
      </section>
    </>
  );
}
