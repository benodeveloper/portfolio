import type { Metadata } from "next";
import { Cloud, Sparkle, Squiggle } from "@/components/doodles";
import InkButton from "@/components/ink-button";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist.",
};

/** 404 for unknown URLs and for notFound() calls (e.g. a blog slug that does not exist). */
export default function NotFound() {
  const hasPosts = getPosts().length > 0;

  return (
    <section className="relative pt-24 pb-16">
      <Cloud className="w-28 top-16 right-[8%]" delay={0.2} wiggle={-3} />
      <Sparkle className="w-10 top-14 right-[24%]" delay={0.4} />
      <Squiggle className="w-32 bottom-4 left-[45%]" delay={0.6} wiggle={3} />

      <div className="sec-head">
        <span className="section-num" aria-hidden="true">404</span>
        <div>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight">Page not found</h1>
          <p className="soak mt-4 max-w-2xl text-lg leading-relaxed">
            The ink ran dry here. The page may have moved, or the link has a typo.
          </p>
        </div>
      </div>

      <div className="btn-pop flex flex-wrap gap-5">
        <InkButton href="/" variant="dark">Back home</InkButton>
        {hasPosts && <InkButton href="/blog" variant="light">Read the blog</InkButton>}
        <InkButton href="/contact" variant="light">Contact</InkButton>
      </div>
    </section>
  );
}
