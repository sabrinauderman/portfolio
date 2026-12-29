// Runs after `vite build`. GitHub Pages serves a file for each page of the site,
// so shared links open normally and show their own title, text and image.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const DIST = "dist";
const SITE = "https://sabrinauderman.github.io/portfolio";

const pages = [
  { path: "projects", title: "Projects", text: "Product design for tools and SaaS, visual storytelling, and UX/UI for games.", image: "home" },
  { path: "projects/test-hub", title: "Test Hub", text: "Game Managers read their own test results without asking Analytics. 8 games, launched in 4 months.", image: "test-hub" },
  { path: "projects/remote-settings", title: "Remote Settings", text: "On 30 real issues, the old process caught 4. The new check catches 26. Tested, not launched.", image: "remote-settings" },
  { path: "projects/tracking-tool", title: "Tracking Tool", text: "One place for event tracking, with event filters set up automatically instead of by hand.", image: "tracking-tool" },
  { path: "projects/storytelling", title: "Strategic Storytelling", text: "Three decks and one-pagers that turn complex product work into decisions.", image: "home" },
  { path: "projects/design-system", title: "Madbox Design System", text: "A token-based design system for internal tools: foundations, 30+ components and shared patterns.", image: "home" },
  { path: "projects/game-design", title: "Games and learning apps", text: "Tiny Rush and Counting Land: core loops, onboarding, HUDs, controls and game feel.", image: "home" },
  { path: "projects/game-design/tiny-rush", title: "Tiny Rush", text: "A 60-second casual race for mobile and desktop browsers. Playable prototype.", image: "home" },
  { path: "projects/game-design/counting-land", title: "Counting Land", text: "An iPad app that teaches counting to children with Down Syndrome through play.", image: "home" },
];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const template = readFileSync(join(DIST, "index.html"), "utf8");

const setMeta = (html, key, value) => {
  const tag = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`);
  if (!tag.test(html)) throw new Error(`index.html has no ${key} tag`);
  return html.replace(tag, (_, before, after) => before + escape(value) + after);
};

for (const page of pages) {
  let html = template;
  html = setMeta(html, "description", page.text);
  html = setMeta(html, "og:title", `${page.title} · Sabrina Uderman`);
  html = setMeta(html, "og:description", page.text);
  html = setMeta(html, "og:url", `${SITE}/${page.path}`);
  html = setMeta(html, "og:image", `${SITE}/og/${page.image}.jpg`);
  for (const file of [`${page.path}.html`, `${page.path}/index.html`]) {
    const target = join(DIST, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, html);
  }
}

// Any other address still opens the app.
writeFileSync(join(DIST, "404.html"), template);
