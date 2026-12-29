import type { Metadata } from "next";
import Button from "@/components/button";
import PageHead from "@/components/page-head";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
};

/** 404 for unknown URLs and for notFound() calls (e.g. a blog slug that does not exist). */
export default function NotFound() {
  const hasPosts = getPosts().length > 0;

  return (
    <PageHead
      eyebrow={<p className="font-mono text-accent">404</p>}
      title="Page not found"
      intro="The page may have moved, or the link has a typo."
    >
      <div className="flex flex-wrap gap-3 pt-2">
        <Button href="/">Back home</Button>
        {hasPosts && <Button href="/blog" variant="outline">Read the blog</Button>}
        <Button href="/contact" variant="outline">Contact</Button>
      </div>
    </PageHead>
  );
}
