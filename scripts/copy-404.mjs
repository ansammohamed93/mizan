// GitHub Pages serves 404.html for unknown paths, so every real route gets a
// folder with its own index.html and deep links answer 200.
import { copyFileSync, mkdirSync } from "node:fs";
import { AREAS } from "../src/content/practice.js";

const routes = ["practice", "firm", "reviews", "contact", ...AREAS.map((a) => `practice/${a.slug}`)];

for (const route of routes) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}
copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length} route entries written`);
