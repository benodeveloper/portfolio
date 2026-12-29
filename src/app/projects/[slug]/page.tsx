import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBox from "@/components/cta-box";
import Button from "@/components/button";
import JsonLd from "@/components/json-ld";
import PageHead from "@/components/page-head";
import { absoluteUrl, formatDate, getProject, getProjects } from "@/lib/content";
import { ogImage, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.description,
    keywords: project.tags,
    alternates: { canonical: url },
    openGraph: { images: [ogImage], title: project.title, description: project.description, url },
    twitter: { card: "summary_large_image", images: [ogImage.url], title: project.title, description: project.description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { default: Body } = await import(`@content/projects/${slug}.mdx`);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          keywords: project.tags.join(", "),
          url: absoluteUrl(`/projects/${project.slug}`),
          ...(project.date && { dateCreated: project.date }),
          ...(project.url && { sameAs: project.url }),
          creator: { "@type": "Person", name: site.name, url: site.url },
        }}
      />

      <PageHead
        title={project.title}
        intro={project.description}
        eyebrow={<Link href="/projects" className="inline-block font-semibold text-link hover:underline">Projects</Link>}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="label green">{project.role}</span>
          {project.date && <time className="label topic" dateTime={project.date}>{formatDate(project.date)}</time>}
          {project.tags.map((t) => (
            <span key={t} className="label">{t}</span>
          ))}
        </div>
        {(project.url || project.repo) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {project.url && <Button href={project.url}>Visit project</Button>}
            {project.repo && <Button href={project.repo} variant="outline">Source code</Button>}
          </div>
        )}
      </PageHead>

      <div className="wrap py-10">
        <div className="max-w-3xl">
          <div className="md">
            <Body />
          </div>
          <CtaBox title="Have something similar in mind?" body="I enjoy building platforms like this one. Tell me about yours." />
        </div>
      </div>
    </article>
  );
}
