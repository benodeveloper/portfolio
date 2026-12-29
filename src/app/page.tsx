import { BookMarked, CircleDot, GitCommitHorizontal, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/button";
import JsonLd from "@/components/json-ld";
import LocalTime from "@/components/local-time";
import { experiences } from "@/data/experience";
import { languageColors, pinnedRepos } from "@/data/repos";
import { formatDate, getPosts } from "@/lib/content";
import { site } from "@/lib/site";

const stack = ["Laravel", "React", "Next.js", "TypeScript", "Spring Boot", "Flutter", "Docker", "AWS"];
const teams = ["go-digital", "Doctori", "Grafimage", "Cabinet Advice", "RoadRed", "Capital Business City"];

const figures = [
  { value: "7 years", label: "shipping web platforms" },
  { value: "4", label: "client platforms led at go-digital" },
  { value: "80K+", label: "visitor peaks on a platform I scaled" },
];

/** The hero's picture: a profile README, drawn the way a repository renders one. */
function ReadmeCard() {
  return (
    <div className="box overflow-hidden shadow-[0_24px_80px_-24px_rgba(31,111,235,0.55)]">
      <div className="box-header text-sm">
        <BookMarked className="h-4 w-4 text-muted" aria-hidden="true" />
        <span className="font-mono text-muted">benodeveloper / <span className="font-semibold text-fg">README.md</span></span>
      </div>
      <div className="space-y-5 p-6">
        <div className="flex items-center gap-4">
          <Image
            src="/linkedin-profile-photo.png"
            alt="Portrait of Hassan Benadardor"
            width={600}
            height={750}
            priority
            sizes="80px"
            className="h-20 w-20 rounded-full object-cover ring-1 ring-line"
          />
          <div className="min-w-0">
            <p className="text-xl font-semibold">{site.name}</p>
            <p className="text-muted">benodeveloper</p>
          </div>
        </div>
        <p className="text-[0.95rem]">Lead Software Developer. I build and lead Laravel, React and Next.js platforms.</p>
        <ul className="space-y-1.5 text-sm text-muted">
          <li className="flex items-center gap-2"><Star className="h-4 w-4" aria-hidden="true" />{site.jobTitle} at {site.employer}</li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {site.location.city}, {site.location.country}
            <LocalTime />
          </li>
        </ul>
        <div className="border-t border-line-muted pt-4">
          <p className="mb-2 text-sm font-semibold">Stack</p>
          <ul className="flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <li key={s} className="label topic">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const posts = getPosts().slice(0, 4);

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

      {/* Hero */}
      <section className="relative isolate">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="min-w-0 space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-green-fg" aria-hidden="true" />
              Lead Software Developer at go-digital
            </p>
            <h1 className="text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]">
              Build and ship web platforms, from data model to deployment
            </h1>
            <p className="max-w-2xl text-lg text-muted md:text-xl">
              I&apos;m {site.name}. For almost seven years I have built and led Laravel, React and Next.js platforms,
              and run them on Docker, AWS and CI/CD.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" size="lg">Start a conversation</Button>
              <Button href={site.github} variant="outline" size="lg">See my GitHub</Button>
            </div>
          </div>
          <ReadmeCard />
        </div>
      </section>

      {/* Teams */}
      <section aria-label="Teams I have built for" className="border-b border-line-muted">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-3 py-8">
          <p className="text-sm text-muted">Teams I have built for</p>
          <ul className="flex flex-wrap gap-x-10 gap-y-3 text-lg font-semibold text-[#c9d1d9]">
            {teams.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Figures */}
      <section className="wrap py-16 md:py-20">
        <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.025em] md:text-5xl">
          Platforms for real users, <span className="text-muted">built to stay fast as they grow.</span>
        </h2>
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {figures.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end border-l-2 border-blue pl-5">
              <dt className="mt-1 text-muted">{label}</dt>
              <dd className="text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Pinned repositories */}
      <section className="wrap pb-16 md:pb-20">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold">Pinned</h2>
          <a href={`${site.github}?tab=repositories`} target="_blank" rel="noreferrer" className="text-sm text-link hover:underline">
            All repositories
          </a>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pinnedRepos.map((r) => (
            <li key={r.name} className="min-w-0">
              <a href={`${site.github}/${r.name}`} target="_blank" rel="noreferrer" className="box flex h-full flex-col gap-2 p-4">
                <div className="flex items-center gap-2">
                  <BookMarked className="h-4 w-4 flex-none text-muted" aria-hidden="true" />
                  <span className="truncate font-semibold text-link">{r.name}</span>
                  <span className="label ml-auto flex-none">Public</span>
                </div>
                <p className="text-sm text-muted">{r.description}</p>
                <p className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="lang-dot" style={{ background: languageColors[r.language] }} aria-hidden="true" />
                    {r.language}
                  </span>
                  {r.stars > 0 && (
                    <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5" aria-hidden="true" />{r.stars}</span>
                  )}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience as a commit history, and the latest posts */}
      <section className="border-y border-line-muted bg-inset">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="min-w-0">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h2 className="text-3xl font-semibold tracking-[-0.025em]">Experience</h2>
              <Link href="/experience" className="text-sm text-link hover:underline">Full history</Link>
            </div>
            <ol className="relative ml-2 border-l-2 border-line-muted">
              {experiences.filter((e) => e.kind !== "Education").slice(0, 5).map((j) => (
                <li key={`${j.period}-${j.org}`} className="relative pb-7 pl-7 last:pb-0">
                  <span className="absolute -left-[11px] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-inset text-muted" aria-hidden="true">
                    <GitCommitHorizontal className="h-4 w-4" />
                  </span>
                  <p className="text-xs text-muted">{j.period}</p>
                  <p className="mt-0.5 font-semibold">
                    {j.role} <span className="font-normal text-muted">at {j.org}</span>
                  </p>
                  <p className="mt-1 text-sm text-muted">{j.points[0]}</p>
                </li>
              ))}
            </ol>
          </div>

          {posts.length > 0 && (
            <div className="min-w-0">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 className="text-3xl font-semibold tracking-[-0.025em]">Writing</h2>
                <Link href="/blog" className="text-sm text-link hover:underline">All posts</Link>
              </div>
              <div className="box overflow-hidden">
                <div className="box-header text-sm font-semibold">
                  <CircleDot className="h-4 w-4 text-green-fg" aria-hidden="true" />
                  {posts.length} latest posts
                </div>
                {posts.map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="box-row block">
                    <p className="font-semibold leading-snug hover:text-link">{p.title}</p>
                    <p className="mt-1 text-xs text-muted">
                      <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min read
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="relative isolate overflow-hidden">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap relative flex flex-col items-center gap-6 py-20 text-center md:py-28">
          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-6xl">
            Have a platform to build?
          </h2>
          <p className="max-w-xl text-lg text-muted">
            Full-stack web work, platform architecture, technical leadership and Flutter apps.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/contact" size="lg">Get in touch</Button>
            <Button href={site.resume} variant="outline" size="lg">Read my résumé</Button>
          </div>
        </div>
      </section>
    </>
  );
}
