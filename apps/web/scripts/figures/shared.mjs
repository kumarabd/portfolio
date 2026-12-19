// Helpers shared by the blog's isometric figures. Each figure is a static SVG card that animates
// with CSS only, so it runs inside a post rendered from Markdown (no client script).
import * as k from "./kit/iso-kit.mjs";

export { k };

export function tools(P) {
  const at = (point) => k.iso(point, P);
  const S = (paths, style) => k.solidSvg(paths, style);
  const L = (d, style) => k.lineSvg(d, style);
  const D = (points, style) => k.dotsSvg(points, style);
  const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  const planeOf = (y) => k.sideMatrix([0, y], 0, P, "left");
  // a rounded rectangle in a face plane's local (x, -z) coordinates
  const flat = (x0, z0, x1, z1, r, steps = 6) => k.pathOf(k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, steps).map(([u, z]) => [u, -z]), true);
  let clips = 0;
  // an opening in a vertical face at y, with its inner walls shaded and `back` drawn on its floor
  function recess(id, { x0, x1, z0, z1, r, depth }, y, back = "", backClass = "fx-well") {
    const clip = `${id}-clip-${clips++}`;
    const ring = k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, 6);
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    const { sinA } = k.cameraOf(P);
    const tops = [];
    const sides = [[], [], [], []];
    ring.forEach(([ax, az], index) => {
      const [bx, bz] = ring[(index + 1) % ring.length];
      const length = Math.hypot(bx - ax, bz - az) || 1;
      let [nx, nz] = [(bz - az) / length, -(bx - ax) / length];
      if (nx * (cx - (ax + bx) / 2) + nz * (cz - (az + bz) / 2) < 0) [nx, nz] = [-nx, -nz];
      if (nx <= 0 && nz <= 0) return;
      const quad = k.pathOf([at([ax, y, az]), at([bx, y, bz]), at([bx, y - depth, bz]), at([ax, y - depth, az])], true);
      if (nz >= nx) tops.push(quad);
      else sides[Math.min(3, Math.max(0, Math.floor(((nx * -sinA + 1) / 2) * 4)))].push(quad);
    });
    const shape = flat(x0, z0, x1, z1, r);
    return [
      `<clipPath id="${clip}"><path transform="${planeOf(y)}" d="${shape}"/></clipPath>`,
      `<g clip-path="url(#${clip})">`,
      `<path class="iso-top" d="${tops.join("")}"/>`,
      ...sides.map((d, shade) => (d.length ? `<path class="iso-shade" data-shade="${shade}" d="${d.join("")}"/>` : "")),
      `<g transform="${planeOf(y - depth)}"><path class="${backClass}" d="${shape}"/>${back}<path class="iso-line" data-tone="faint" d="${shape}"/></g>`,
      `</g>`,
      `<g transform="${planeOf(y)}"><path class="iso-line" data-tone="lo" d="${shape}"/></g>`,
    ].join("");
  }
  return { at, S, L, D, byDepth, planeOf, flat, recess };
}

// A timeline: each track is a list of [second, declarations] stops over one loop of `period` seconds.
// Elements get class "tl" and style="animation-name:<id>-<name>"; `still` marks what a reader
// who prefers reduced motion (or has no scrolling yet) sees: the end of the story.
export function timeline(id, period) {
  const tracks = [];
  const pct = (s) => `${Math.max(0, Math.min(100, (s / period) * 100)).toFixed(2)}%`;
  return {
    track(name, stops) {
      tracks.push(`@keyframes ${id}-${name}{${stops.map(([s, decl]) => `${pct(s)}{${decl}}`).join("")}}`);
      return `${id}-${name}`;
    },
    // visible from a to b (seconds), fading over f
    window(name, a, b, f = 0.3) {
      return this.track(name, [[0, "opacity:0"], [a, "opacity:0"], [a + f, "opacity:1"], [b, "opacity:1"], [b + f, "opacity:0"], [period, "opacity:0"]]);
    },
    css() {
      return [
        `#${id} .tl{opacity:0}`,
        `#${id} .tl[data-still]{opacity:1}`,
        `#${id} .tl[data-ghost]{opacity:0}`,
        `@media (scripting:enabled) and (prefers-reduced-motion:no-preference){#${id}[data-in] :is(.tl,.tm){animation-duration:${period}s;animation-iteration-count:infinite;animation-timing-function:cubic-bezier(.32,.72,0,1);animation-fill-mode:both}}`,
        `@media (scripting:enabled) and (prefers-reduced-motion:no-preference){#${id}[data-in] .tl{opacity:0}}`,
        ...tracks,
      ].join("\n");
    },
  };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The card: the kit's plate, with a readout that steps through `readouts` ([text, a, b] in seconds).
export function card({ id, fig, title, hint, readouts, still, svg, keys, caption, css, T }) {
  const reads = readouts.map(([text, a, b], i) => `<span class="tl fx-read" style="animation-name:${T.window(`read${i}`, a, b, 0.25)}">${esc(text)}</span>`).join("");
  const swatch = (mark) => `<svg class="iso-swatch" data-mark="${mark}" viewBox="0 0 16 10" aria-hidden="true"><path d="M1 7.5 8 4.5 15 7.5"/></svg>`;
  return `<figure class="iso-figure iso" data-theme="light" id="${id}"><style>${T.css()}\n${css}</style><div class="iso-plate"><div class="iso-plate-corners" aria-hidden="true"><span class="iso-plate-corner" data-corner="fig">${esc(fig)}</span><span class="iso-plate-corner" data-corner="title">${esc(title)}</span><span class="iso-plate-corner" data-corner="hint">${esc(hint)}</span><span class="iso-plate-corner fx-reads" data-corner="readout"><span class="fx-still">${esc(still)}</span>${reads}</span></div>${svg}</div><figcaption class="iso-legend"><span class="iso-keys">${keys.map(([mark, label]) => `<span class="iso-key">${swatch(mark)}${esc(label)}</span>`).join("")}</span><span class="iso-caption">${esc(caption)}</span></figcaption></figure>`;
}
