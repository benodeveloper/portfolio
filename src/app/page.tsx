import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Clouds, Protractor, TowerArt } from "@/components/art";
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

const figures = [
  { value: "7 years", label: "building web platforms" },
  { value: "4", label: "client platforms I lead at go-digital" },
  { value: "80K+", label: "visitors at peak on a platform I scaled" },
];

/** Three rows of names and dates that scroll past, with small towers between them. */
const ledger: { text: string; tile?: { kind: "slab" | "stack" | "stepped"; bg: string; stone: string } }[][] = [
  [
    { text: "CRI Souss-Massa", tile: { kind: "slab", bg: "bg-sky", stone: "#3f6f85" } },
    { text: "Laravel 11 · Reverb" },
    { text: "October 2024" },
    { text: "go-digital", tile: { kind: "stepped", bg: "bg-amber", stone: "#b4532f" } },
    { text: "Real-time support" },
  ],
  [
    { text: "Gestancia" },
    { text: "SaaS for assistance providers", tile: { kind: "stack", bg: "bg-peach", stone: "#c4623a" } },
    { text: "July 2023" },
    { text: "Cabinet Advice" },
    { text: "Fleet tracking", tile: { kind: "slab", bg: "bg-blush", stone: "#7d3b2a" } },
  ],
  [
    { text: "Doctori", tile: { kind: "stepped", bg: "bg-sky", stone: "#e2b36e" } },
    { text: "Symfony to Laravel" },
    { text: "February 2022" },
    { text: "Video consultations", tile: { kind: "stack", bg: "bg-amber", stone: "#7d3b2a" } },
    { text: "Flutter app" },
  ],
];

const capabilities = [
  {
    title: "Platform architecture",
    body: "Data models, queues, caching and real time, planned so the platform holds up when traffic grows.",
    bg: "bg-blush",
    art: <TowerArt kind="stepped" stone="#7d3b2a" className="h-48 w-auto" />,
  },
  {
    title: "Full-stack delivery",
    body: "Laravel and Spring Boot on the server, React, Next.js and Inertia in the browser, Flutter on phones.",
    bg: "bg-sky",
    art: <TowerArt kind="slab" stone="#3f6f85" className="h-52 w-auto" />,
  },
  {
    title: "Technical leadership",
    body: "Code reviews, CI/CD and DevOps workflows, and a team that ships every week without drama.",
    bg: "bg-peach",
    art: <TowerArt kind="house" stone="#e2b36e" className="h-40 w-auto" />,
  },
];

const work = [
  {
    meta: "go-digital · 2024 to now",
    title: "CRI Souss-Massa platform",
    body: "Support requests in real time, with a business plan generator in French and Arabic.",
    stack: ["Laravel 11", "React", "Inertia", "Reverb", "Redis", "Docker"],
    bg: "bg-amber",
    art: <TowerArt kind="slab" stone="#b4532f" className="h-56 w-auto" />,
  },
  {
    meta: "Cabinet Advice · 2023 to 2025",
    title: "Gestancia",
    body: "From custom software to a SaaS for assistance providers: missions, fleet tracking, real-time invoicing.",
    stack: ["Laravel", "React", "Dashboards"],
    href: "https://gestancia.com",
    bg: "bg-sky",
    art: <TowerArt kind="stack" stone="#3f6f85" className="h-52 w-auto" />,
  },
  {
    meta: "Doctori · 2022 to 2024",
    title: "Online doctor booking",
    body: "Backend refactor from Symfony to Laravel, video consultations with Vonage, and the Flutter app.",
    stack: ["Laravel", "Vonage", "Flutter"],
    href: "https://doctori.ma",
    bg: "bg-blush",
    art: <TowerArt kind="stepped" stone="#7d3b2a" className="h-56 w-auto" />,
  },
];

const repoTints = ["bg-peach", "bg-sky", "bg-blush", "bg-sky", "bg-blush", "bg-peach"];
const stack = ["Laravel", "React", "Next.js", "TypeScript", "Inertia.js", "Spring Boot", "Flutter", "Redis", "Docker", "AWS", "Rust"];

/** Splits a headline into words that rise in one after another when the page loads. */
function Words({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <span key={i} className={`word ${className ?? ""}`} style={{ animationDelay: `${150 + (start + i) * 80}ms` }}>
      {w}
      {i < words.length - 1 ? " " : ""}
    </span>
  ));
}

function Heading({ script, children, className = "" }: { script?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      {script && <p className="script -mb-1 text-4xl md:text-5xl">{script}</p>}
      <h2 className="display text-4xl md:text-6xl">{children}</h2>
    </div>
  );
}

function Ledger() {
  return (
    <section aria-label="Recent projects" className="overflow-hidden py-12 md:py-16">
      {ledger.map((row, r) => (
        <div key={r} className={`marquee ${r % 2 ? "reverse" : ""} border-b border-line py-3 md:py-4`} style={{ ["--speed" as string]: `${46 + r * 8}s` }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-track display text-3xl md:text-[2.6rem]" aria-hidden={copy === 1 || undefined}>
              {row.map((item, i) => (
                <li key={i} className="flex items-center gap-5 whitespace-nowrap">
                  {item.tile && (
                    <span className={`inline-flex h-12 w-20 items-end justify-center overflow-hidden rounded-sm md:h-14 md:w-24 ${item.tile.bg}`}>
                      <TowerArt kind={item.tile.kind} stone={item.tile.stone} className="h-[115%] w-auto translate-y-[8%]" />
                    </span>
                  )}
                  {item.text}
                  <span className="text-xl text-terracotta" aria-hidden="true">✻</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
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

      {/* Hero: a tower built from the stack, going up floor by floor under a drifting sky */}
      <section className="dark isolate flex min-h-[100svh] flex-col overflow-hidden md:flex-row md:items-center">
        {/* clouds keep to the open sky: the tower's half on wide screens, the tower's strip on phones */}
        <Clouds
          className="-z-20 hidden md:block md:left-1/2"
          clouds={[
            { top: "14%", width: 170, dur: 55, delay: -10 },
            { top: "56%", width: 120, dur: 70, delay: -45, opacity: 0.85 },
            { top: "34%", width: 90, dur: 48, delay: -30, opacity: 0.7 },
          ]}
        />
        <Clouds
          className="-z-20 top-auto h-[380px] md:hidden"
          clouds={[
            { top: "8%", width: 120, dur: 40, delay: -8 },
            { top: "55%", width: 90, dur: 52, delay: -30, opacity: 0.8 },
          ]}
        />
        <HeroScene />
        {/* clouds that pass in front of the tower */}
        <Clouds
          className="-z-[5] hidden md:block md:left-1/2"
          clouds={[
            { top: "72%", width: 200, dur: 45, delay: -20 },
            { top: "24%", width: 130, dur: 60, delay: -40, opacity: 0.95 },
          ]}
        />
        <Protractor size={360} className="spin-slow pointer-events-none absolute -right-28 top-24 -z-10 hidden text-cream/25 lg:block" />

        <div className="wrap pb-6 pt-28 md:py-32">
          <div className="max-w-xl space-y-7">
            <p className="script text-5xl md:text-6xl">Est. 2019</p>
            <h1 className="display -mt-3 text-[3.1rem] sm:text-7xl lg:text-[5.6rem]">
              <Words text="Software built" />{" "}
              <Words text="with an" start={2} />{" "}
              <Words text="architect’s" start={4} className="accent" />{" "}
              <Words text="sense." start={5} />
            </h1>
            <p className="max-w-md text-lg text-muted">
              I&apos;m {site.name}, a {site.jobTitle.toLowerCase()} in {site.location.city}. I design and build Laravel,
              React and Next.js platforms, floor by floor, from the data model up to the cloud.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Button href="/contact" size="lg">Start a conversation</Button>
              <div className="flex items-center gap-3">
                <Image
                  src="/linkedin-profile-photo.png"
                  alt=""
                  width={600}
                  height={750}
                  priority
                  sizes="48px"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-amber"
                />
                <p className="text-sm leading-snug text-muted">
                  Lead developer, ready
                  <br />
                  to build with you
                  <LocalTime />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* on phones the tower stands here, under the text */}
        <div className="h-[380px] flex-none md:hidden" aria-hidden="true" />

        <Link href="/experience" className="stamp absolute bottom-10 right-[max(1rem,4vw)] hidden md:inline-flex">
          Read my story
        </Link>
      </section>

      <Ledger />

      {/* Capabilities */}
      <section className="wrap rise pb-20 md:pb-28">
        <Heading script="Crafted" className="text-center">
          Turn ideas into <span className="accent">running</span> platforms
        </Heading>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3 text-xs font-semibold uppercase tracking-[0.12em]">
          <span>Platform engineering</span>
          <span className="text-muted">Laravel · React · Next.js · Flutter</span>
          <span>Since 2019</span>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {capabilities.map((c) => (
            <article key={c.title} className={`flex min-h-[25rem] flex-col overflow-hidden rounded-[0.9rem] ${c.bg}`}>
              <div className="p-7">
                <h3 className="display text-3xl">{c.title}</h3>
                <p className="mt-3 text-[0.95rem] text-ink/75">{c.body}</p>
              </div>
              <div className="build mt-auto flex justify-center">{c.art}</div>
            </article>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="dark overflow-hidden py-20 md:py-28">
        <div className="wrap">
          <div className="rise flex flex-wrap items-end justify-between gap-6">
            <Heading script="Lately">
              I shape platforms <span className="accent">that last</span>
            </Heading>
            <Link href="/experience" className="btn btn-outline">Full experience</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {work.map((w) => (
              <TiltCard key={w.title} className="flex flex-col overflow-hidden rounded-[0.9rem] bg-cream text-ink">
                <div className={`flex h-64 items-end justify-center overflow-hidden ${w.bg}`}>
                  <div className="build">{w.art}</div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">{w.meta}</p>
                  <h3 className="pop display text-3xl">
                    {w.href ? <a href={w.href} target="_blank" rel="noreferrer" className="hover:text-terracotta">{w.title}</a> : w.title}
                  </h3>
                  <p className="text-[0.95rem] text-ink/75">{w.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {w.stack.map((s) => (
                      <li key={s} className="rounded-full border border-ink/15 px-2.5 py-0.5 text-xs">{s}</li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            ))}
          </div>

          <dl className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
            {figures.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-muted">{label}</dt>
                <dd className="display text-6xl text-amber">
                  <CountUp value={value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Open source */}
      <section className="wrap rise py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading script="Open">
            Things I build <span className="accent">in the open</span>
          </Heading>
          <a href={`${site.github}?tab=repositories`} target="_blank" rel="noreferrer" className="btn btn-outline">
            All repositories
          </a>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pinnedRepos.map((r, i) => (
            <li key={r.name} className="min-w-0">
              <a href={`${site.github}/${r.name}`} target="_blank" rel="noreferrer" className={`flex h-full flex-col gap-3 rounded-[0.9rem] p-6 transition-transform hover:-translate-y-1 ${repoTints[i % repoTints.length]}`}>
                <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">
                  [ Repository ]
                  {r.stars > 0 && (
                    <span className="flex items-center gap-1 text-base font-normal normal-case tracking-normal text-ink">
                      <Star className="h-4 w-4 fill-amber text-amber" aria-hidden="true" />
                      {r.stars}
                    </span>
                  )}
                </span>
                <span className="display break-words text-2xl">{r.name}</span>
                <span className="text-sm text-ink/75">{r.description}</span>
                <span className="mt-auto flex items-center gap-2 pt-3 text-sm">
                  <span className="h-3 w-3 rounded-full" style={{ background: languageColors[r.language] }} aria-hidden="true" />
                  {r.language}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Stack, in alternating solid and outlined serif */}
      <section aria-label="Stack" className="overflow-hidden border-y border-line py-5">
        {[0, 1].map((row) => (
          <div key={row} className={`marquee ${row ? "reverse" : ""}`} style={{ ["--speed" as string]: "55s" }}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="marquee-track display py-1 text-3xl md:text-4xl" aria-hidden={copy === 1 || undefined}>
                {stack.map((s, i) => (
                  <li key={s} className="flex items-center gap-7 whitespace-nowrap">
                    <span className={(i + row) % 2 ? "outline-text on-cream" : ""}>{s}</span>
                    <span className="text-lg text-terracotta" aria-hidden="true">✻</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </section>

      {/* Experience and writing */}
      <section className="wrap rise grid gap-14 py-20 md:py-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="min-w-0">
          <div className="mb-8 flex items-end justify-between gap-4">
            <Heading script="Story">Where I have built</Heading>
            <Link href="/experience" className="text-sm underline underline-offset-4 hover:text-terracotta">Full history</Link>
          </div>
          <ol className="border-t border-line">
            {jobs.map((j) => (
              <li key={`${j.period}-${j.org}`} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <p className="text-sm text-muted">{j.period}</p>
                <div>
                  <p className="display text-2xl">
                    {j.role} <span className="accent text-xl">at {j.org}</span>
                  </p>
                  <p className="mt-1 text-sm text-muted">{j.points[0]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {posts.length > 0 && (
          <div className="min-w-0">
            <div className="mb-8 flex items-end justify-between gap-4">
              <Heading script="Notes">Writing</Heading>
              <Link href="/blog" className="text-sm underline underline-offset-4 hover:text-terracotta">All posts</Link>
            </div>
            <div className="grid gap-4">
              {posts.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className={`block rounded-[0.9rem] p-6 transition-transform hover:-translate-y-1 ${["bg-sky", "bg-blush", "bg-peach"][i % 3]}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min read
                  </p>
                  <p className="display mt-2 text-2xl leading-tight">{p.title}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Closing call to action */}
      <section className="wrap rise grid items-center gap-12 pb-24 md:pb-32 lg:grid-cols-2">
        <div className="relative grid h-[26rem] grid-cols-2 gap-4">
          <div className="flex items-end justify-center overflow-hidden rounded-[0.9rem] bg-sky pt-10">
            <TowerArt kind="slab" stone="#3f6f85" className="build h-[92%] w-auto" />
          </div>
          <div className="relative mt-10 flex items-end justify-center overflow-hidden rounded-[0.9rem] bg-amber">
            <p className="display absolute left-0 right-0 top-6 text-center text-2xl">Talk to the builder</p>
            <TowerArt kind="stepped" stone="#b4532f" className="build h-[78%] w-auto" />
          </div>
          <Clouds className="z-10" clouds={[{ top: "8%", width: 120, dur: 60, delay: -30 }]} />
        </div>
        <div className="space-y-6">
          <h2 className="display text-4xl md:text-6xl">
            Have a platform <span className="accent">to build?</span>
          </h2>
          <p className="max-w-lg text-lg text-muted">
            Full-stack web work, platform architecture, technical leadership and Flutter apps. Tell me what you are
            building and I will tell you how I would build it.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" size="lg">Get in touch</Button>
            <Button href={site.resume} variant="outline" size="lg">Read my résumé</Button>
          </div>
        </div>
      </section>
    </>
  );
}
