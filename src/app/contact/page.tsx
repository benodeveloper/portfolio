import type { Metadata } from "next";
import Button from "@/components/button";
import PageHead from "@/components/page-head";
import { ogImage, site } from "@/lib/site";

const description =
  "Get in touch with Hassan Benadardor about web platforms, architecture, technical leadership or mobile apps.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { images: [ogImage], title: "Contact", description, url: "/contact" },
};

const facts = [
  { label: "Based in", body: "Agadir, Morocco. Working with teams remotely." },
  { label: "Good fits", body: "Laravel, React and Next.js platforms · architecture and technical leadership · mobile apps with Flutter" },
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        title="Contact"
        intro="Tell me what you are building, what is getting in the way, and what a good outcome looks like."
      />

      <section className="wrap band grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="on-dark flex min-w-0 flex-col gap-4 bg-cobalt p-7 text-paper md:p-9">
          <p className="font-display text-xl font-semibold">Email</p>
          <a className="break-all font-display text-2xl font-semibold underline underline-offset-[6px] md:text-4xl" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="max-w-lg text-sky">The best way to reach me. Tell me about the project, the timeline and what success looks like.</p>
          <div className="mt-auto pt-2">
            <a href={`mailto:${site.email}`} className="btn btn-inverse">Write an email</a>
          </div>
        </div>

        <div className="flex min-w-0 flex-col border-2 border-ink">
          {facts.map(({ label, body }) => (
            <div key={label} className="border-b border-line p-6">
              <p className="text-[0.8rem] muted">{label}</p>
              <p className="mt-1 font-semibold">{body}</p>
            </div>
          ))}
          <div className="border-b border-line p-6">
            <p className="text-[0.8rem] muted">Elsewhere</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Button href={site.github} variant="outline">GitHub</Button>
              <Button href={site.linkedin} variant="outline">LinkedIn</Button>
            </div>
          </div>
          <div className="p-6">
            <p className="text-[0.8rem] muted">Résumé</p>
            <p className="mt-1 font-semibold">Full work history, skills and education.</p>
            <Button href={site.resume} className="mt-3">Get the résumé</Button>
          </div>
        </div>
      </section>
    </>
  );
}
