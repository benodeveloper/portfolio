import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/button";
import CtaBox from "@/components/cta-box";
import PageHead from "@/components/page-head";
import { formatDate, getPosts } from "@/lib/content";
import { feedAlternate, ogImage, site } from "@/lib/site";

const description = site.blogDescription;

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog", types: feedAlternate },
  openGraph: { images: [ogImage], title: "Blog", description, url: "/blog" },
};

export default function BlogPage() {
  const posts = getPosts();
  // The section only exists once there is something to read (the nav link is hidden too).
  if (posts.length === 0) notFound();

  return (
    <>
      <PageHead title="Writing" intro={description}>
        <div className="flex flex-wrap gap-3 pt-1">
          {/* a plain link: the feed is a route handler, not a page, so client-side navigation doesn't apply */}
          <a href={site.feed} className="btn btn-primary">RSS feed</a>
          <Button href={site.github} variant="outline">GitHub</Button>
        </div>
      </PageHead>

      <section className="wrap py-10">
        <ol className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug} className="min-w-0">
              <Link href={`/blog/${post.slug}`} className="box p-5 hover:border-[#656c76] flex h-full flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <time className="label green" dateTime={post.date}>{formatDate(post.date)}</time>
                  <span className="label topic">{post.readingMinutes} min read</span>
                  {post.tags.slice(0, 3).map((t) => (
                    <span key={t} className="label">{t}</span>
                  ))}
                </div>
                <h2 className="text-2xl font-semibold leading-tight md:text-[1.7rem]">{post.title}</h2>
                <p className="text-[0.95rem]">{post.description}</p>
              </Link>
            </li>
          ))}
        </ol>

        <CtaBox
          title="Have a topic in mind?"
          body="I am happy to write about a problem you are working through. Send it over."
          cta="Get in touch"
        />
      </section>
    </>
  );
}
