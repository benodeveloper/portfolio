import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBox from "@/components/cta-box";
import JsonLd from "@/components/json-ld";
import PageHead from "@/components/page-head";
import { absoluteUrl, formatDate, getPost, getPosts } from "@/lib/content";
import { feedAlternate, ogImage, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  // Link previews use the post's cover image when it has one, the site-wide card otherwise.
  const image = post.image
    ? { url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }
    : ogImage;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url, types: feedAlternate },
    openGraph: {
      images: [image],
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.name],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", images: [image.url], title: post.title, description: post.description },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { default: Body } = await import(`@content/blog/${slug}.mdx`);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          keywords: post.tags.join(", "),
          ...(post.image && {
            image: {
              "@type": "ImageObject",
              url: absoluteUrl(post.image.src),
              width: post.image.width,
              height: post.image.height,
              caption: post.image.alt,
              creditText: post.image.credit,
              ...(post.image.licenseUrl && { license: post.image.licenseUrl }),
              ...(post.image.creditUrl && { acquireLicensePage: post.image.creditUrl }),
            },
          }),
          url: absoluteUrl(`/blog/${post.slug}`),
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />

      <PageHead
        title={post.title}
        intro={post.description}
        eyebrow={<Link href="/blog" className="inline-block font-semibold text-accent hover:underline">Blog</Link>}
      >
        <div className="flex flex-wrap items-center gap-2">
          <time className="chip solid" dateTime={post.date}>{formatDate(post.date, "long")}</time>
          <span className="chip accent">{post.readingMinutes} min read</span>
          {post.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </PageHead>

      <div className="wrap py-6">
        <div className="max-w-3xl">
          {post.image && (
            <figure className="mb-12">
              <div className="relative overflow-hidden rounded-3xl border border-line bg-surface" style={{ aspectRatio: `${post.image.width} / ${post.image.height}` }}>
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  preload
                  sizes="(min-width: 768px) 48rem, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-faint">
                {post.image.creditUrl ? (
                  <a href={post.image.creditUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-accent">
                    {post.image.credit}
                  </a>
                ) : (
                  post.image.credit
                )}
                {post.image.license && (
                  <>
                    {", "}
                    {post.image.licenseUrl ? (
                      <a href={post.image.licenseUrl} target="_blank" rel="license noreferrer" className="underline underline-offset-2 hover:text-accent">
                        {post.image.license}
                      </a>
                    ) : (
                      post.image.license
                    )}
                  </>
                )}
              </figcaption>
            </figure>
          )}

          <div className="md">
            <Body />
          </div>

          <CtaBox title="Want to talk about it?" body="Send a note if you are working on something related." cta="Get in touch" />
        </div>
      </div>
    </article>
  );
}
