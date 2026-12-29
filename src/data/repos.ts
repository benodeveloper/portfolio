export type Repo = {
  name: string;
  description: string;
  language: string;
  stars: number;
};

/** Public repositories shown as "pinned" on the home page. Source: github.com/benodeveloper. */
export const pinnedRepos: Repo[] = [
  {
    name: "rust-framework",
    description: "A Laravel-style web application framework, implemented in Rust.",
    language: "Rust",
    stars: 1,
  },
  {
    name: "inertia-laravel-rust",
    description: "[Alpha] The Inertia.js server-side protocol for Laravel-style frameworks in Rust.",
    language: "Rust",
    stars: 1,
  },
  {
    name: "dotfiles",
    description: "Arch, Ubuntu/WSL and macOS dotfiles: lazy-loaded Neovim, fish, tmux and terminal configs, managed with GNU Stow.",
    language: "Shell",
    stars: 0,
  },
  {
    name: "tracking-fleet",
    description: "Tracking Fleet: a real-time vehicle tracking API.",
    language: "Java",
    stars: 0,
  },
  {
    name: "foklumi",
    description: "Pomodoro focus timer with fullscreen break overlays and German vocabulary lessons (PySide6).",
    language: "Python",
    stars: 0,
  },
  {
    name: "spring-boot-media-library",
    description: "A small project that shows how image manipulation works in Spring Boot: crop, convert and more.",
    language: "Java",
    stars: 1,
  },
];

/** Language colours as GitHub's Linguist defines them. */
export const languageColors: Record<string, string> = {
  Rust: "#dea584",
  Shell: "#89e051",
  Java: "#b07219",
  Python: "#3572A5",
  TypeScript: "#3178c6",
  PHP: "#4F5D95",
  Lua: "#000080",
};
