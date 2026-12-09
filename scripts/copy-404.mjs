import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["practice", "about", "team", "reviews", "contact"];
const areas = ["corporate", "realestate", "family", "criminal", "labour", "arbitration"];
const people = ["person-1", "person-2", "person-3", "person-4"];

for (const route of [...routes, ...areas.map((id) => `practice/${id}`), ...people.map((id) => `team/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log("route entries written");
