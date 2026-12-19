// Fig 2 of "Skydiving past the screen": a desk set up for someone who uses one switch.
// The tablet scans phrases, one press picks "Running late", the reply is shown and sent only on a
// second press of the same switch, and the answer comes back as a buzz on the wrist and a spoken "sent".
import * as G from "./kit/lathe.mjs";
import { tubePieces, tubeSvg } from "./kit/tube.mjs";
import { k, tools, timeline, card } from "./shared.mjs";

const ID = "fig-desk";
const WIDTH = 600;
const HEIGHT = 400;
const PERIOD = 16;

const DESK = { x: -150, y: -78, w: 300, d: 170, r: 10 };
const DESK_H = 9;

const TAB = { x: -66, y: -46, w: 132, d: 5, r: 3 };
const TAB_Z = 34;
const TAB_H = 86;
const SCREEN_Y = TAB.y + TAB.d;
const SCR = { x0: TAB.x + 4.5, x1: TAB.x + TAB.w - 4.5, z0: TAB_Z + 4.5, z1: TAB_Z + TAB_H - 4.5 };
const LEDGE = { x: -70, y: -48, w: 140, d: 13, r: 2.5 };
const BAR = { x: -46, y: -40, w: 92, d: 7, r: 3 };

const SW = [-78, 40];
const BOX = { x: -132, y: -28, w: 34, d: 24, r: 5 };
const WATCH = { x: 72, y: 26, w: 32, d: 38, r: 9 };
const SPEAKER = [104, -36];

const P = k.fitProjection(
  [...k.boxCorners(DESK, -DESK_H - 4, 0), ...k.boxCorners(TAB, TAB_Z, TAB_Z + TAB_H), [SPEAKER[0], SPEAKER[1], 34]],
  WIDTH,
  HEIGHT,
  { pad: 24, azimuth: 52 },
);
const { at, S, L, D, byDepth, planeOf, flat, recess } = tools(P);
const T = timeline(ID, PERIOD);
const px = (offset) => {
  const [x, y] = k.translateAlong(P, offset).match(/-?[\d.]+/g).map(Number);
  return `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`;
};

function desk() {
  const out = [`<path class="iso-halo" d="${k.haloOf(DESK, -DESK_H - 4, DESK_H, P)}"/>`];
  for (const [x, y] of byDepth(k.corners(DESK, 24))) out.push(S(k.cylinder(x, y, 6, -DESK_H - 4, 4, P, 28), { tone: "lo" }));
  out.push(S(k.slabOf(DESK, -DESK_H, DESK_H, P, 10, 1.6), { tone: "mid", inner: L(k.sideSeam(DESK, -3, P, 10), { tone: "faint" }) }));
  out.push(L(k.planOutline(k.insetPlan(DESK, 6), 0, P, 10), { tone: "faint" }));
  return out.join("");
}

function stand() {
  const out = [];
  // a weighted foot, an upright behind the tablet and a ledge it rests on
  out.push(S(k.slabOf({ x: -48, y: -74, w: 96, d: 34, r: 6 }, 0, 4, P, 6, 0.6), { tone: "mid" }));
  out.push(D([at([-40, -66, 4]), at([40, -66, 4])], { size: 0.5 }));
  out.push(S(k.slabOf({ x: -22, y: -62, w: 44, d: 8, r: 2 }, 4, 74, P, 3, 0.5), { tone: "mid" }));
  out.push(S(k.slabOf({ x: -8, y: -54, w: 16, d: 8, r: 1.5 }, 26, 6, P, 3), { tone: "mid" }));
  out.push(S(k.slabOf(LEDGE, TAB_Z - 6, 6, P, 4, 0.6), { tone: "mid" }));
  return out.join("");
}

function tablet() {
  const out = [];
  out.push(S(k.slabOf(TAB, TAB_Z, TAB_H, P, 6, 0.6), { tone: "lo", crease: "lo" }));
  out.push(S(k.slabOf({ x: TAB.x + 14, y: TAB.y + 1.2, w: 16, d: 2.6, r: 1 }, TAB_Z + TAB_H, 1, P, 2), { tone: "mid", crease: "none" }));
  out.push(screen());
  // the eye-gaze bar clipped under the tablet: the same door for someone who answers with their eyes
  out.push(S(k.slabOf(BAR, TAB_Z - 12, 8, P, 4, 0.5), { tone: "lo", crease: "lo" }));
  const face = BAR.y + BAR.d;
  out.push(`<g transform="${planeOf(face)}"><path class="fx-ir-strip" d="${flat(BAR.x + 8, TAB_Z - 10, BAR.x + BAR.w - 8, TAB_Z - 6, 2)}"/>${[BAR.x + 14, BAR.x + BAR.w - 14].map((x) => `<circle class="fx-ir" cx="${x}" cy="${-(TAB_Z - 8)}" r="1.4"/>`).join("")}<circle class="fx-cam" cx="0" cy="${-(TAB_Z - 8)}" r="1.6"/></g>`);
  return out.join("");
}

const TILES = ["Yes", "No", "Running late", "Call me", "On my way", "Thanks"];
const SCAN = [[2.6, 3.4], [3.4, 4.2], [4.2, 4.85]];
const PRESS = [4.6, 8.5];

function screen() {
  const z = (v) => -v;
  const { x0, x1, z0, z1 } = SCR;
  const shape = flat(x0, z0, x1, z1, 3);
  const T_ = (name, a, b) => `style="animation-name:${T.window(name, a, b)}"`;
  const tileW = (x1 - x0 - 16) / 3;
  const tileH = 25;
  const tiles = TILES.map((label, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const tx = x0 + 4 + col * (tileW + 4);
    const tz = z1 - 26 - row * (tileH + 4);
    const box = flat(tx, tz - tileH, tx + tileW, tz, 3);
    const cx = tx + tileW / 2, cz = tz - tileH / 2;
    const words = (cls) => (label === "Running late" ? `<text class="fx-t ${cls}" x="${cx}" y="${z(cz) - 3.6}">Running</text><text class="fx-t ${cls}" x="${cx}" y="${z(cz) + 3.6}">late</text>` : `<text class="fx-t ${cls}" x="${cx}" y="${z(cz)}">${label}</text>`);
    let extra = "";
    if (i < SCAN.length) extra += `<path class="tl fx-scan" ${T_(`scan${i}`, SCAN[i][0], SCAN[i][1])} d="${flat(tx - 1.2, tz - tileH - 1.2, tx + tileW + 1.2, tz + 1.2, 4)}"/>`;
    if (i === 2) extra += `<g class="tl" data-still ${T_("picked", 4.85, 15.7)}><path class="fx-picked" d="${box}"/>${words("fx-on")}</g>`;
    return `<path class="fx-tile" d="${box}"/>${words("")}${extra}`;
  }).join("");
  const strip = (cls, name, a, b, text, still = false) => `<g class="tl"${still ? " data-still" : ""} ${T_(name, a, b)}><text class="fx-t fx-left ${cls}" x="${x0 + 18}" y="${z(z1 - 10.5)}">${text}</text></g>`;
  const content = [
    `<path class="fx-board" d="${shape}"/>`,
    `<path class="fx-card" d="${flat(x0 + 4, z1 - 19, x1 - 4, z1 - 3, 3)}"/>`,
    `<circle class="fx-avatar" cx="${x0 + 11}" cy="${z(z1 - 11)}" r="4.2"/>`,
    strip("", "m1", 0, 4.9, "Alex: where are you?"),
    strip("fx-blue", "m2", 4.95, 8.6, "Send “Running late”? Press again"),
    strip("fx-green", "m3", 8.7, 15.7, "✓ Sent to Alex: “Running late”", true),
    tiles,
  ].join("");
  return recess(ID, { ...SCR, r: 3, depth: 0.6 }, SCREEN_Y, content, "fx-glass");
}

function box() {
  const out = [];
  // the switch interface: a jack for the switch, a status light, a pairing button
  out.push(S(k.slabOf(BOX, 0, 12, P, 6, 0.8), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(BOX, 3), 12, P, 6), { tone: "faint" }));
  out.push(L([18, 12].map((w, i) => k.lineOnTop([BOX.x + 6, BOX.y + 7 + i * 3], [BOX.x + 6 + w, BOX.y + 7 + i * 3], 12, P)).join(""), { tone: "lo", free: true }));
  out.push(S(k.cylinder(BOX.x + BOX.w - 8, BOX.y + 8, 2.6, 12, 1, P, 20), { tone: "mid" }));
  out.push(`<g class="tl fx-led" data-ghost style="animation-name:${T.track("led", [[0, "opacity:0"], [PRESS[0], "opacity:0"], [PRESS[0] + 0.1, "opacity:1"], [PRESS[0] + 0.6, "opacity:0"], [PRESS[1], "opacity:0"], [PRESS[1] + 0.1, "opacity:1"], [PRESS[1] + 0.6, "opacity:0"], [PERIOD, "opacity:0"]])}">${D([at([BOX.x + 8, BOX.y + BOX.d - 6, 12])], { size: 1.6, tone: "hi" })}</g>`);
  out.push(D([at([BOX.x + 8, BOX.y + BOX.d - 6, 12])], { size: 0.8, tone: "mid" }));
  return out.join("");
}

const JACK = [BOX.x + BOX.w, BOX.y + BOX.d - 7, 5];
function cable() {
  // from the jack on the box's side, across the desk, into the back of the switch
  const route = G.fillet([[JACK[0] + 3, JACK[1], 5], [JACK[0] + 12, JACK[1], 1.4], [SW[0] - 6, SW[1] - 40, 1.4], [SW[0] - 6, SW[1] - 24, 1.4], [SW[0] - 6, SW[1] - 21.5, 3.2]], 8, 7, { P, tube: 1.2 });
  const pieces = tubePieces(route, 1.2, P, { maxLength: 400 });
  const plug = S(G.disc(0, 3, 2.2, G.frameAlong(JACK, [1, 0, 0]), P), { tone: "mid" });
  return plug + pieces.map((p) => tubeSvg(p, { tone: "mid" })).join("");
}

function button() {
  const out = [];
  const [x, y] = SW;
  out.push(`<path class="iso-halo" d="${k.haloOf({ x: x - 24, y: y - 24, w: 48, d: 48, r: 24 }, 0, 0.2, P)}" style="filter:blur(5px)"/>`);
  out.push(S(k.cylinder(x, y, 24, 0, 3, P, 72), { tone: "lo" }));
  out.push(S(k.cylinder(x, y, 22, 3, 6, P, 72, 0.8), { tone: "mid" }));
  out.push(L(k.ring(x, y, 20.4, 9, P, 72), { tone: "lo" }));
  const F = G.frameOf([x, y, 9], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const dome = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return [8.4 * Math.sin((t * Math.PI) / 2), 19.6 * Math.cos((t * Math.PI) / 2) || 0.01, 1];
  });
  const pressAnim = T.track("press", [
    [0, "transform:none"], [PRESS[0], "transform:none"], [PRESS[0] + 0.12, `transform:${px([0, 0, -2.4])}`], [PRESS[0] + 0.36, "transform:none"],
    [PRESS[1], "transform:none"], [PRESS[1] + 0.12, `transform:${px([0, 0, -2.4])}`], [PRESS[1] + 0.36, "transform:none"], [PERIOD, "transform:none"],
  ]);
  out.push(`<g class="tm fx-cap" style="animation-name:${pressAnim}">${S(G.solidOf([[0, 19.6], [1.2, 19.6], ...dome.slice(1).map(([s, r, f]) => [s + 1.2, r, f])], F, P), { tone: "hi", lit: true })}</g>`);
  return out.join("");
}

function watch() {
  const out = [];
  const W = WATCH;
  const cx = W.x + W.w / 2;
  // the strap runs under the body; holes on the near half, a buckle on the far one
  out.push(S(k.slabOf({ x: cx - 11, y: W.y - 34, w: 22, d: W.d + 68, r: 6 }, 0, 2.2, P, 6, 0.4), { tone: "lo" }));
  out.push(D([0, 1, 2, 3].map((i) => at([cx, W.y + W.d + 10 + i * 6, 2.2])), { size: 0.55, tone: "mid" }));
  out.push(S(k.slabOf({ x: cx - 12.5, y: W.y - 30, w: 25, d: 4, r: 1.5 }, 2.2, 1.6, P, 3), { tone: "mid" }));
  const shake = T.track("buzz", [
    [0, "transform:none"], [9.0, "transform:none"],
    ...Array.from({ length: 12 }, (_, i) => [9.05 + i * 0.12, `transform:translate(${i % 2 ? -1.1 : 1.1}px,0)`]),
    [10.6, "transform:none"], [PERIOD, "transform:none"],
  ]);
  const top = 11;
  const face = k.insetPlan(W, 3.2);
  const faceTf = k.topMatrix([cx, W.y + W.d / 2], top, P, "x");
  const body = [
    S(k.slabOf(W, 2.2, top - 2.2, P, 8, 0.8), { tone: "mid" }),
    S(k.slabOf({ x: W.x + W.w - 0.5, y: W.y + W.d / 2 - 4, w: 3.4, d: 8, r: 1.6 }, 5.4, 3.6, P, 3), { tone: "mid", crease: "none" }),
    `<path class="fx-watch" d="${k.planOutline(face, top, P, 8)}Z"/>`,
    `<g class="tl" data-still style="animation-name:${T.window("watchsent", 9.0, 15.7)}"><g transform="${faceTf}"><text class="fx-t fx-wt" x="0" y="-2">✓</text><text class="fx-t fx-wt fx-small" x="0" y="5">Sent</text></g></g>`,
  ];
  out.push(`<g class="tm fx-buzzing" style="animation-name:${shake}">${body.join("")}</g>`);
  // vibration marks either side while it buzzes
  const marks = [-1, 1].map((side) => {
    const xx = side < 0 ? W.x - 5 : W.x + W.w + 8;
    return k.segment([xx, W.y + 12, 6], [xx, W.y + W.d - 12, 6], P) + k.segment([xx + side * 4, W.y + 15, 6], [xx + side * 4, W.y + W.d - 15, 6], P);
  }).join("");
  out.push(`<g class="tl" ${`style="animation-name:${T.window("marks", 9.0, 10.5, 0.15)}"`}><path class="iso-line" data-tone="hi" data-free="" d="${marks}"/></g>`);
  return out.join("");
}

function speaker() {
  const out = [];
  const [x, y] = SPEAKER;
  out.push(`<path class="iso-halo" d="${k.haloOf({ x: x - 22, y: y - 22, w: 44, d: 44, r: 22 }, 0, 0.2, P)}" style="filter:blur(5px)"/>`);
  out.push(S(k.cylinder(x, y, 21, 0, 3, P, 72), { tone: "lo" }));
  out.push(S(k.cylinder(x, y, 22, 3, 24, P, 72, 0.6), { tone: "mid", crease: "lo" }));
  out.push(L(k.knurl(x, y, 22, 6, 24, 90, P, 0.3), { tone: "faint" }));
  out.push(L(k.sideArc(x, y, 22, 24, P, 72), { tone: "lo" }));
  out.push(S(k.cylinder(x, y, 18, 27, 1.4, P, 64), { tone: "mid" }));
  out.push(D(k.dotGrid(x - 6, y - 6, 4, 4, 4, 28.4, P), { size: 0.45, tone: "lo" }));
  out.push(L(k.ring(x, y, 20, 27, P, 72), { tone: "faint" }));
  // the light ring that shows it is speaking
  const speak = T.track("speak", [
    [0, "opacity:.15"], [0.2, "opacity:1"], [2.4, "opacity:1"], [2.7, "opacity:.15"],
    [5.1, "opacity:.15"], [5.3, "opacity:1"], [6.8, "opacity:1"], [7.1, "opacity:.15"],
    [9.2, "opacity:.15"], [9.4, "opacity:1"], [10.6, "opacity:1"], [10.9, "opacity:.15"], [PERIOD, "opacity:.15"],
  ]);
  out.push(`<g class="tl" data-still style="animation-name:${speak}"><path class="fx-voice" d="${k.ring(x, y, 20, 27.2, P, 72)}"/></g>`);
  return out.join("");
}

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "A desk set up for someone who uses one switch. At the back, a tablet stands on a stand with an eye-gaze bar clipped under it, showing a message from Alex and six phrase tiles. A smart speaker stands at the right; a wrist watch lies at the front right. At the front left, a large round switch is cabled to a small switch interface box. The speaker reads the message aloud, the tablet scans the tiles one by one, one press of the switch picks Running late, the tablet shows the reply and asks for a second press, the second press sends it, and the watch buzzes and shows Sent while the speaker says so.",
  body: [desk(), stand(), tablet(), speaker(), box(), cable(), button(), watch()],
});

const css = `
#${ID} .fx-glass{fill:#1d1f24}
#${ID} .fx-board{fill:#f3f1ec}
#${ID} .fx-card,#${ID} .fx-tile{fill:#fff}
#${ID} .fx-tile{stroke:#dcd9d2;stroke-width:.5;vector-effect:none}
#${ID} .fx-avatar{fill:#d9d6ee}
#${ID} .fx-scan{fill:none;stroke:var(--anatomy-blue);stroke-width:1.6;vector-effect:none}
#${ID} .fx-picked{fill:var(--anatomy-blue)}
#${ID} .fx-t{font:600 6px/1 var(--anatomy-sans,system-ui,sans-serif);fill:var(--anatomy-hi);dominant-baseline:middle;text-anchor:middle}
#${ID} .fx-left{text-anchor:start;font-size:5.4px}
#${ID} .fx-on{fill:#fff}
#${ID} .fx-blue{fill:var(--anatomy-blue)}
#${ID} .fx-green{fill:var(--anatomy-green)}
#${ID} .fx-ir-strip{fill:#2a2c31}
#${ID} .fx-ir{fill:#b2333b;animation:${ID}-ir 2.4s ease-in-out infinite}
#${ID} .fx-cam{fill:#55585f}
@keyframes ${ID}-ir{50%{fill:#e5484d}}
#${ID} .fx-watch{fill:#1d1f24;stroke:var(--anatomy-hi);stroke-width:.6}
#${ID} .fx-wt{fill:var(--anatomy-green);font-size:7px}
#${ID} .fx-small{font-size:4.6px;fill:#e8e8e8}
#${ID} .fx-voice{fill:none;stroke:var(--anatomy-blue);stroke-width:2.2;vector-effect:none}
@media (prefers-reduced-motion:reduce){#${ID} .fx-ir{animation:none}}
`;

export default card({
  id: ID,
  fig: "Fig 2",
  title: "In your own medium",
  hint: "One switch, start to finish",
  still: "read aloud · picked · shown · pressed again · buzz",
  readouts: [
    ["the speaker reads Alex's message aloud", 0, 2.5],
    ["the tablet scans · one press picks a phrase", 2.6, 4.9],
    ["shown before it acts: reply “Running late”", 5, 8.5],
    ["the same switch confirms · sent", 8.6, 10.9],
    ["the answer: a buzz on the wrist, a spoken “sent”", 11, 15.7],
  ],
  svg,
  keys: [
    ["lit", "The switch: the person's one input"],
    ["raised", "Tablet with eye-gaze bar, speaker, watch: where the answer comes back"],
  ],
  caption:
    "One switch, start to finish: a press picks the phrase, the reply is shown, a second press of the same switch sends it, and the answer comes back as a buzz and a spoken word. The eye-gaze bar under the tablet is the same door for someone who answers with their eyes.",
  css,
  T,
});
