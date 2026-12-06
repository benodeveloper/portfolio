import { absoluteUrl, getPosts } from "@/lib/content";
import { site } from "@/lib/site";

// Built once at deploy time from the MDX frontmatter (no per-request work).
export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const rfc822 = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

/** RSS 2.0 feed of published blog posts, newest first. */
export function GET() {
  const posts = getPosts();
  const self = absoluteUrl(site.feed);

  const items = posts
    .map((p) => {
      const url = absoluteUrl(`/blog/${p.slug}`);
      return [
        "    <item>",
        `      <title>${esc(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${rfc822(p.date)}</pubDate>`,
        `      <description>${esc(p.description)}</description>`,
        ...p.tags.map((t) => `      <category>${esc(t)}</category>`),
        ...(p.image ? [`      <media:content url="${esc(absoluteUrl(p.image.src))}" medium="image" width="${p.image.width}" height="${p.image.height}" />`] : []),
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${esc(`${site.name} | Blog`)}</title>
    <link>${absoluteUrl("/blog")}</link>
    <description>${esc(site.blogDescription)}</description>
    <language>en-us</language>
    <atom:link href="${self}" rel="self" type="application/rss+xml" />${posts[0] ? `\n    <lastBuildDate>${rfc822(posts[0].updated ?? posts[0].date)}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
