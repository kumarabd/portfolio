// Renders a 1200x630 link-preview card for every blog post into public/og/<series>/<slug>.png:
// the series and title beside the post's overview diagram, or a title card when it has none.
// Run after adding or changing a post: node scripts/og-images.mjs [series/slug ...]
// Needs Google Chrome (Playwright drives it) and network access for the fonts.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const index = JSON.parse(readFileSync(join(root, "src/content/blog.generated.json"), "utf8"));
const css = readFileSync(join(root, "src/app/(site)/site.css"), "utf8");
const sprite = JSON.parse(readFileSync(join(root, "src/components/blog-icons.tsx"), "utf8").match(/const SPRITE = ("(?:[^"\\]|\\.)*");/)[1]);
const only = process.argv.slice(2);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// the overview diagram is the first .diagram in the post; drop its caption, the card has a title
const overviewOf = (body) => {
  const m = body.match(/<div class="diagram">\n<div class="cap">[\s\S]*?<\/svg>\n(?:<div class="legend">[\s\S]*?<\/div>\n)?<\/div>/);
  return m ? m[0].replace(/<div class="cap">[\s\S]*?<\/div>\n/, "") : null;
};

// posts without a diagram show their first chart or stats strip, or else their verdict
const visualOf = (body) => body.match(/<div class="chart">\n[\s\S]*?\n<\/div>(?=\n|$)/)?.[0] ?? body.match(/<div class="stats">\n[\s\S]*?\n<\/div>(?=\n|$)/)?.[0] ?? null;

const page = (s, p, n, diagram, visual) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@600&display=swap">
<style>${css}
html,body{margin:0}
.site{--font-body-face:"Figtree";--font-display-face:"Fraunces";--font-mono-face:"JetBrains Mono";min-height:0}
.card{width:1200px;height:630px;box-sizing:border-box;display:flex;gap:44px;align-items:center;padding:56px 60px;background:#f5efe3;color:#1c1a24;font-family:"Figtree",system-ui,sans-serif;overflow:hidden}
.text{flex:${diagram ? "0 0 400px" : "1"};display:flex;flex-direction:column;height:100%}
.kick{font:600 17px/1.3 "JetBrains Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#a16207}
h1{font:600 ${diagram ? (p.title.length > 44 ? 38 : 50) : (p.title.length > 44 ? 52 : 66)}px/1.05 "Fraunces",Georgia,serif;letter-spacing:-.02em;margin:18px 0 18px}
.sum{font-size:${diagram ? 21 : 27}px;line-height:1.4;color:#4f4a5c;margin:0;display:-webkit-box;-webkit-line-clamp:${diagram ? 5 : 4};-webkit-box-orient:vertical;overflow:hidden}
.foot{margin-top:auto;display:flex;align-items:center;gap:12px;font-size:20px;font-weight:600}
.foot i{width:10px;height:10px;border-radius:50%;background:#0f766e}
.foot span{color:#4f4a5c;font-weight:500}
.fig{flex:1;align-self:center}
.fig .diagram{margin:0;padding:22px 20px 14px;border-radius:22px;background:#fffdf8;box-shadow:0 18px 40px -24px rgb(28 26 36/.45)}
.fig .diagram svg{min-width:0}
.fig .legend{font-size:13px}
.card.wide{flex-direction:column;align-items:stretch;gap:0}
.wide .text{flex:none;height:auto}
.wide h1{margin:16px 0 12px}
.wide .sum{-webkit-line-clamp:2;font-size:24px}
.below{flex:1;display:flex;align-items:center;min-height:0;margin:18px 0 14px}
.below.prose{max-width:none}
.below>*{width:100%;max-width:none;margin:0!important}
.below .chart{padding:18px 24px;border-radius:20px;background:#fffdf8;box-shadow:0 18px 40px -24px rgb(28 26 36/.45);font-size:17px}
.below .stats{font-size:17px}
.quote{font:600 30px/1.3 "Fraunces",Georgia,serif;border-left:4px solid #0f766e;padding-left:22px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.wide .foot{margin-top:0}
</style></head><body><div style="position:absolute;width:0;height:0;overflow:hidden">${sprite}</div>
<div class="site"><div class="card${diagram ? "" : " wide"}">
<div class="text"><div class="kick">${esc(s.title)} · Part ${n}</div><h1>${esc(p.title)}</h1><p class="sum">${esc(p.summary)}</p>
${diagram ? `<div class="foot"><i></i>abishekkumar.me <span>· ${esc(p.when)}</span></div>` : ""}</div>
${diagram ? `<div class="fig prose">${diagram}</div>` : `<div class="below prose" data-in="">${visual ?? `<div class="quote">${esc(p.verdict || p.summary)}</div>`}</div><div class="foot"><i></i>abishekkumar.me <span>· ${esc(p.when)}</span></div>`}
</div></div></body></html>`;

const browser = await chromium.launch({ channel: "chrome" });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
let count = 0;
for (const s of index) {
  for (const [i, p] of s.posts.entries()) {
    if (only.length && !only.includes(`${s.slug}/${p.slug}`)) continue;
    const body = readFileSync(join(root, "content/blog", s.slug, p.file), "utf8");
    const diagram = overviewOf(body);
    await tab.setContent(page(s, p, i + 1, diagram, diagram ? null : visualOf(body)), { waitUntil: "networkidle" });
    await tab.evaluate(() => document.fonts.ready);
    // shrink a chart or stats strip that is taller than the room under the title
    await tab.evaluate(() => { const b = document.querySelector(".below"), c = b?.firstElementChild; if (c) c.style.zoom = String(Math.min(1, b.clientHeight / c.scrollHeight)); });
    const out = join(root, "public/og", s.slug, `${p.slug}.png`);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, await tab.screenshot({ type: "png" }));
    count++;
  }
}
await browser.close();
console.log(`og images: ${count}`);
