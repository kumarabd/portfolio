// Builds the blog's isometric figures into HTML fragments that posts include with
// <div data-figure="name"></div>. Run: node scripts/figures/build.mjs [--preview dir]
import { existsSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../../content/blog/project-waypoint/figures");
const FIGURES = Object.fromEntries(["car", "desk"].filter((n) => existsSync(join(HERE, `${n}.mjs`))).map((n) => [n, `./${n}.mjs`]));

mkdirSync(OUT, { recursive: true });
const built = {};
for (const [name, file] of Object.entries(FIGURES)) {
  built[name] = (await import(file)).default;
  writeFileSync(join(OUT, `${name}.html`), built[name] + "\n");
  console.log(`figure ${name}: ${(built[name].length / 1024).toFixed(0)} KB`);
}

const preview = process.argv.indexOf("--preview");
if (preview > 0) {
  const css = readFileSync(join(HERE, "kit/iso.css"), "utf8") + readFileSync(join(HERE, "../../src/app/(site)/iso-figure.css"), "utf8");
  const page = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}body{margin:0;background:#f6f3ea;font:16px system-ui}main{width:min(720px,100% - 32px);margin:40px auto}</style></head><body><main class="prose">${Object.values(built).join("")}</main><script>document.querySelectorAll(".iso-figure").forEach(f=>f.setAttribute("data-in",""))</script></body></html>`;
  writeFileSync(join(process.argv[preview + 1], "figures.html"), page);
}
