import Image from "next/image";
import Link from "next/link";
import Button from "@/components/button";
import JsonLd from "@/components/json-ld";
import { experiences } from "@/data/experience";
import { formatDate, getPosts } from "@/lib/content";
import { site } from "@/lib/site";

const specs = [
  { label: "Role", value: "Lead Software Developer" },
  { label: "Based in", value: "Agadir, Morocco · works remotely" },
  { label: "Main stack", value: "Laravel, React, Next.js" },
  { label: "Also ships", value: "Spring Boot, Flutter, Docker, AWS" },
];

const figures = [
  { value: "7 years", label: "building for the web, since 2019" },
  { value: "4", label: "client platforms led at go-digital" },
  { value: "80K+", label: "visitor peaks on a tourism platform I scaled" },
  { value: "8", label: "people on the Doctori product team" },
];

const work = [
  {
    meta: "go-digital · 2024 to now",
    title: "CRI Souss-Massa platform",
    body: "Support-request platform with real-time updates and a business plan generator in French and Arabic.",
    stack: "Laravel 11 · React · Inertia · Reverb",
  },
  {
    meta: "Cabinet Advice · 2023 to 2025",
    title: "Gestancia",
    body: "From custom software to a SaaS for assistance providers: missions, fleet tracking, real-time invoicing.",
    stack: "Laravel · React · Dashboards",
    href: "https://gestancia.com",
  },
  {
    meta: "Doctori · 2022 to 2024",
    title: "Online doctor booking",
    body: "Backend refactor from Symfony to Laravel, video consultations with Vonage, and the Flutter app.",
    stack: "Laravel · Vonage · Flutter",
    href: "https://doctori.ma",
  },
];

/** The architecture of the platform currently being built, drawn as stacked boxes. */
function Architecture() {
  // connectors stretch, so the diagram fills the panel when the text column beside it is taller
  const line = <div className="ml-7 min-h-5 w-0.5 flex-1 bg-paper" aria-hidden="true" />;
  return (
    <figure className="on-dark flex min-w-0 flex-col gap-4 bg-cobalt p-6 text-paper md:p-7">
      <div className="flex items-center gap-4">
        <Image
          src="/linkedin-profile-photo.png"
          alt="Portrait of Hassan Benadardor"
          width={600}
          height={750}
          priority
          sizes="72px"
          className="h-[72px] w-[72px] border-[3px] border-paper object-cover"
        />
        <div>
          <p className="font-display text-lg font-semibold">Currently building</p>
          <p className="text-sm text-sky">CRI Souss-Massa support platform</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col font-mono text-sm" role="img" aria-label="Browser running React and Inertia.js, talking to a Laravel 11 app that uses Reverb for real time and Redis for queues and cache, all running on Docker with AWS media storage and GitHub Actions">
        <div className="flex flex-wrap justify-between gap-2 bg-paper px-3.5 py-3 text-ink"><span>Browser</span><span className="text-cobalt">React + Inertia.js</span></div>
        {line}
        <div className="flex flex-wrap justify-between gap-2 bg-paper px-3.5 py-3 text-ink"><span>App</span><span className="text-cobalt">Laravel 11</span></div>
        <div className="grid flex-1 grid-cols-2 gap-3">
          <div className="flex flex-col">{line}<div className="border-2 border-paper px-3 py-2.5">Reverb<br /><span className="text-sky">real time</span></div></div>
          <div className="flex flex-col">{line}<div className="border-2 border-paper px-3 py-2.5">Redis<br /><span className="text-sky">queues, cache</span></div></div>
        </div>
        {line}
        <div className="flex flex-wrap justify-between gap-2 bg-night px-3.5 py-3"><span>Docker</span><span className="text-[#9fb4ff]">AWS media · GitHub Actions</span></div>
      </div>
      <figcaption className="text-sm text-sky">
        Laravel 11, React, Inertia.js, Reverb, Redis and Docker, with a business plan generator in French and Arabic.
      </figcaption>
    </figure>
  );
}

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

      <section className="wrap pb-14 pt-12 md:pb-16 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex min-w-0 flex-col gap-7">
            <p className="flex items-center gap-2.5 text-[0.95rem] font-semibold text-cobalt">
              <span className="h-2.5 w-2.5 rounded-full bg-go" aria-hidden="true" />
              {site.jobTitle} at {site.employer}, {site.location.city}
            </p>
            <h1 className="font-display text-[2.6rem] font-semibold leading-[1.03] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              I build and lead web platforms, from the data model to deployment.
            </h1>
            <p className="max-w-[38rem] text-lg text-body">
              For almost seven years I have shipped Laravel, React and Next.js platforms, run them on Docker, AWS and
              CI/CD, and led the teams behind them. Before that: Doctori, Grafimage, and a Linux and networking
              background that still shapes how I tune performance.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact">Start a conversation</Button>
              <Button href="/experience" variant="outline">See the work</Button>
              <Button href={site.github} variant="outline">GitHub</Button>
            </div>
            <dl className="mt-2 grid border-t-2 border-ink sm:grid-cols-2">
              {specs.map(({ label, value }, i) => (
                <div key={label} className={`border-b border-line py-3.5 ${i % 2 ? "sm:border-l sm:pl-4" : "sm:pr-4"}`}>
                  <dt className="text-[0.8rem] muted">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Architecture />
        </div>
      </section>

      <section aria-label="Key figures" className="bg-mist">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
          {figures.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-body">{label}</dt>
              <dd className="figure">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap band">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-semibold leading-tight">Selected work</h2>
          <Link href="/experience" className="font-semibold text-cobalt hover:underline">Full experience</Link>
        </div>
        <div className="grid border-2 border-ink md:grid-cols-3">
          {work.map((w, i) => (
            <article key={w.title} className={`flex flex-col gap-3 p-6 ${i ? "border-t border-line md:border-l md:border-t-0" : ""}`}>
              <p className="text-[0.8rem] muted">{w.meta}</p>
              <h3 className="font-display text-2xl font-semibold leading-tight">
                {w.href ? <a href={w.href} target="_blank" rel="noreferrer" className="hover:text-cobalt hover:underline">{w.title}</a> : w.title}
              </h3>
              <p className="text-[0.95rem] text-body">{w.body}</p>
              <p className="mt-auto pt-2 font-mono text-[0.8rem] text-cobalt">{w.stack}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="on-dark bg-night text-paper">
        <div className="wrap band">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-semibold leading-tight">Experience</h2>
            <Link href="/experience" className="font-semibold text-[#9fb4ff] hover:underline">Full timeline</Link>
          </div>
          <ol className="border-t-2 border-paper">
            {jobs.map((j) => (
              <li key={`${j.period}-${j.org}`} className="grid gap-x-6 gap-y-1 border-b border-[#2c3352] py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,4fr)_minmax(0,6fr)]">
                <p className="font-mono text-sm text-[#9fb4ff]">{j.period}</p>
                <div>
                  <p className="font-display text-xl font-semibold">{j.role}</p>
                  <p className="text-[#b8c0dc]">{j.org} · {j.location}</p>
                </div>
                <p className="text-[0.95rem] text-[#d5daec]">{j.points[0]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="wrap band">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-semibold leading-tight">Writing</h2>
            <div className="flex gap-5 font-semibold text-cobalt">
              <Link href="/blog" className="hover:underline">All posts</Link>
              <a href={site.feed} className="hover:underline">RSS feed</a>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="row-link flex flex-col gap-2.5">
                <p className="text-[0.8rem] muted">
                  <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.tags.slice(0, 2).join(", ")}
                </p>
                <h3 className="font-display text-2xl font-semibold leading-tight">{p.title}</h3>
                <p className="text-[0.95rem]">{p.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="on-dark bg-cobalt text-paper">
        <div className="wrap band grid items-end gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex min-w-0 flex-col gap-4">
            <h2 className="font-display text-4xl font-semibold leading-[1.05] md:text-[3.25rem]">Tell me what you are building.</h2>
            <p className="max-w-xl text-lg text-sky">Full-stack web work, platform architecture, technical leadership and Flutter apps.</p>
            <a href={`mailto:${site.email}`} className="break-all font-display text-2xl font-semibold underline underline-offset-[6px] md:text-3xl">
              {site.email}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button href={site.github} variant="inverse" className="justify-start">GitHub</Button>
            <Button href={site.linkedin} variant="inverse" className="justify-start">LinkedIn</Button>
            <Button href={site.resume} variant="ghost" className="justify-start">Résumé</Button>
            <Button href="/contact" variant="ghost" className="justify-start">Contact page</Button>
          </div>
        </div>
      </section>
    </>
  );
}
