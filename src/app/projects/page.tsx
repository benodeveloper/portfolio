import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBox from "@/components/cta-box";
import PageHead from "@/components/page-head";
import { getProjects } from "@/lib/content";
import { ogImage } from "@/lib/site";

const description = "Client platforms, products and open-source projects built by Hassan Benadardor.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { images: [ogImage], title: "Projects", description, url: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  // The section only exists once there is a project (the nav link is hidden too).
  if (projects.length === 0) notFound();

  return (
    <>
      <PageHead title="Projects" intro="Client platforms, products and side projects. Open one for the full story." />
      <section className="wrap py-10">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="box p-5 hover:border-[#656c76] flex h-full flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-2xl font-semibold leading-tight">{project.title}</h2>
                <span className="label green shrink-0">{project.role}</span>
              </div>
              <p className="text-[0.95rem]">{project.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="label">{t}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
        <CtaBox
          title="Have something in mind?"
          body="I am always interested in thoughtful product work, especially projects that mix strong interfaces with solid engineering."
        />
      </section>
    </>
  );
}
