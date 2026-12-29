import type { Metadata } from "next";
import CtaBox from "@/components/cta-box";
import PageHead from "@/components/page-head";
import { experiences } from "@/data/experience";
import { ogImage } from "@/lib/site";

const description =
  "Where Hassan Benadardor has worked and studied, from IT support to leading development teams: go-digital, Doctori, Grafimage and more.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: { canonical: "/experience" },
  openGraph: { images: [ogImage], title: "Experience", description, url: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHead title="Experience" intro="Where I have worked and what I have studied, newest first." />

      <section className="wrap band">
        <ol className="border-t-2 border-ink">
          {experiences.map((exp) => (
            <li
              key={`${exp.period}-${exp.org}`}
              className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]"
            >
              <div className="space-y-2">
                <p className="font-mono text-sm text-cobalt">{exp.period}</p>
                <span className={`chip ${exp.kind === "Education" ? "" : exp.kind === "Work" ? "solid" : "accent"}`}>{exp.kind}</span>
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-semibold leading-tight md:text-[1.75rem]">{exp.role}</h2>
                <p className="mt-1 font-semibold">
                  {exp.href ? (
                    <a href={exp.href} target="_blank" rel="noreferrer" className="text-cobalt underline underline-offset-4 hover:text-cobalt-deep">
                      {exp.org}
                    </a>
                  ) : (
                    exp.org
                  )}
                  <span className="font-normal muted"> · {exp.location}</span>
                </p>
                <ul className="mt-3 max-w-3xl list-[square] space-y-2 pl-5 text-body marker:text-cobalt">
                  {exp.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <CtaBox
          title="Let's talk about your next project"
          body="I am available for full-stack web work, platform architecture and technical leadership."
        />
      </section>
    </>
  );
}
