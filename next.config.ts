import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let phones/tablets on the local network load dev resources (HMR, client JS) when testing
  // against `next dev` via the machine's LAN IP. Without this the page renders but never
  // hydrates, so nothing interactive works. Dev-only: has no effect on production builds.
  allowedDevOrigins: ["192.168.*.*"],
  // The résumé PDF is read from /private at request time; make sure it ships with the server build.
  outputFileTracingIncludes: {
    "/api/resume/file": ["./private/*.pdf"],
  },
};

// MDX content lives in /content (blog posts and projects), not in /app, so no pageExtensions
// change is needed. Plugins are passed by name so they work with Turbopack.
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-frontmatter", // parse the YAML block at the top of each file instead of rendering it
      "remark-mdx-frontmatter", // ...and expose it as `export const frontmatter`
      "remark-gfm", // tables, strikethrough, task lists, autolinks
    ],
    rehypePlugins: [
      // Syntax-highlight fenced code blocks with Shiki at build time (no client JS). The theme's
      // background is dropped so blocks keep the site's own dark background from globals.css.
      ["rehype-pretty-code", { theme: "github-dark", keepBackground: false }],
    ],
  },
});

export default withMDX(nextConfig);
