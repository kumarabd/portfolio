// Fig 1 of "Skydiving past the screen": a car dashboard with a phone on a suction mount.
// The phone's Pilot takes one spoken request through three doors: the Maps link (route, no tolls),
// the notification's reply action, and only then the screen (a gas stop no link can add).
import * as G from "./kit/lathe.mjs";
import { k, tools, timeline, card } from "./shared.mjs";

const ID = "fig-car";
const WIDTH = 600;
const HEIGHT = 400;
const PERIOD = 16;

const DASH = { x: -150, y: -44, w: 292, d: 64, r: 6 };
const FRONT = DASH.y + DASH.d; // 20
const DASH_H = 70;
const PAD_H = 5;
const TOP = DASH_H + PAD_H;
const HOOD = { x: -146, y: -34, w: 96, d: 36, r: 12 };
const HOOD_H = 18;

const WHEEL_AXIS = G.unit3([0, 1, 0.42]);
const WHEEL_AT = [-102, FRONT + 40, 50];
const WHEEL_R = 31;

const VENTS = [
  { x0: -40, x1: -8, z0: 34, z1: 56, r: 4, depth: 5 },
  { x0: 8, x1: 40, z0: 34, z1: 56, r: 4, depth: 5 },
];
const CLUSTER = { x0: -144, x1: -56, z0: 42, z1: 66, r: 8, depth: 4 };
const GLOVE = { x0: 66, x1: 134, z0: 12, z1: 50 };

const MOUNT = [40, -6];
const PHONE = { x: -40, y: -3, w: 168, d: 5.4, r: 2.4 };
const PHONE_Z = 100;
const PHONE_H = 82.8;
const SCREEN_Y = PHONE.y + PHONE.d;
const SCR = { x0: PHONE.x + 5, x1: PHONE.x + PHONE.w - 5, z0: PHONE_Z + 5, z1: PHONE_Z + PHONE_H - 5 };

const wheelRim = (angle) => G.pointOf(G.frameOf(WHEEL_AT, WHEEL_AXIS, [1, 0, 0], G.cross3(WHEEL_AXIS, [1, 0, 0])), 0, WHEEL_R + 4, angle);
const P = k.fitProjection(
  [
    ...k.boxCorners(DASH, -4, TOP + HOOD_H),
    ...k.boxCorners(PHONE, PHONE_Z, PHONE_Z + PHONE_H),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => wheelRim((i / 8) * Math.PI * 2)),
  ],
  WIDTH,
  HEIGHT,
  { pad: 26, azimuth: 60 },
);
const { at, S, L, D, planeOf, flat, recess } = tools(P);
const T = timeline(ID, PERIOD);

function dashboard() {
  const out = [`<path class="iso-halo" d="${k.haloOf(k.insetPlan(DASH, -6), -4, 4, P)}"/>`];
  // lower trim, body, soft top pad
  out.push(S(k.slabOf(k.insetPlan(DASH, 2), -4, 6, P, 6), { tone: "lo" }));
  out.push(S(k.slabOf(DASH, 2, DASH_H - 2, P, 6, 1.2), { tone: "mid", inner: L(k.sideSeam(DASH, 24, P, 6), { tone: "faint" }) }));
  out.push(S(k.slabOf(k.insetPlan(DASH, 1), DASH_H, PAD_H, P, 6, 1.4), { tone: "mid" }));
  // defroster slot and speaker grille on the pad
  out.push(L(k.planOutline({ x: -40, y: DASH.y + 6, w: 170, d: 3, r: 1.5 }, TOP, P, 4), { tone: "lo" }));
  out.push(L(k.planOutline({ x: 60, y: -26, w: 70, d: 22, r: 4 }, TOP, P, 6), { tone: "faint" }));
  out.push(D(k.dotGrid(64, -23, 16, 5, 4, TOP, P), { size: 0.45, tone: "lo" }));
  // cluster hood
  out.push(S(k.slabOf(HOOD, TOP, HOOD_H, P, 10, 1.2), { tone: "mid" }));
  out.push(L(k.planOutline(k.insetPlan(HOOD, 4), TOP + HOOD_H, P, 10), { tone: "faint" }));
  return out.join("");
}

function fascia() {
  const out = [];
  // instrument cluster: two dials behind the wheel
  const dial = (cx, cz, r, needle) => {
    const ticks = Array.from({ length: 11 }, (_, i) => {
      const a = Math.PI * (0.8 + (i / 10) * 1.4);
      const r0 = r - (i % 5 === 0 ? 3 : 1.8);
      return `M${(cx + Math.cos(a) * r0).toFixed(1)} ${(-(cz - Math.sin(a) * r0)).toFixed(1)}L${(cx + Math.cos(a) * r).toFixed(1)} ${(-(cz - Math.sin(a) * r)).toFixed(1)}`;
    }).join("");
    const a = Math.PI * (0.8 + needle * 1.4);
    return `<circle class="fx-dial" cx="${cx}" cy="${-cz}" r="${r}"/><path class="iso-line" data-tone="lo" d="${ticks}"/><path class="iso-line" data-tone="hi" data-free="end" d="M${cx} ${-cz}L${(cx + Math.cos(a) * (r - 2)).toFixed(1)} ${(-(cz - Math.sin(a) * (r - 2))).toFixed(1)}"/><circle class="fx-hub" cx="${cx}" cy="${-cz}" r="1.2"/>`;
  };
  out.push(recess(ID, CLUSTER, FRONT, dial(-122, 54, 9, 0.35) + dial(-78, 54, 9, 0.62) + `<path class="iso-line" data-tone="faint" d="M-104 -47H-96"/>`, "fx-glass"));
  // vents with louvers and thumb wheels
  VENTS.forEach((v) => {
    const slats = [1, 2, 3, 4].map((i) => `M${v.x0} ${-(v.z0 + ((v.z1 - v.z0) * i) / 5)}H${v.x1}`).join("");
    const vanes = [1, 2, 3].map((i) => `M${v.x0 + ((v.x1 - v.x0) * i) / 4} ${-v.z0}V${-v.z1}`).join("");
    out.push(recess(ID, v, FRONT, `<path class="iso-line" data-tone="lo" d="${vanes}"/><path class="iso-line" data-tone="hi" d="${slats}"/>`, "fx-dark"));
    out.push(`<g transform="${planeOf(FRONT)}"><rect class="fx-knob" x="${(v.x0 + v.x1) / 2 - 3}" y="${-(v.z0 - 2)}" width="6" height="3.2" rx="1.2"/></g>`);
  });
  // hazard switch between the vents
  out.push(`<g transform="${planeOf(FRONT)}"><rect class="fx-knob" x="-5" y="-54" width="10" height="10" rx="2"/><path class="iso-line" data-tone="mid" d="M0 -51.6L2.7 -46.6H-2.7Z"/></g>`);
  // climate panel below the vents
  out.push(`<g transform="${planeOf(FRONT)}"><path class="iso-line" data-tone="lo" d="${flat(-40, 12, 40, 28, 4)}"/>${[-26, 0, 26].map((x) => `<circle class="fx-knob" cx="${x}" cy="-20" r="5"/><path class="iso-line" data-tone="mid" data-free="end" d="M${x} -20L${x + 3} -23"/>`).join("")}</g>`);
  // glovebox
  out.push(`<g transform="${planeOf(FRONT)}"><path class="iso-line" data-tone="lo" d="${flat(GLOVE.x0, GLOVE.z0, GLOVE.x1, GLOVE.z1, 6)}"/><path class="iso-line" data-tone="faint" d="${flat(GLOVE.x0 + 4, GLOVE.z0 + 4, GLOVE.x1 - 4, GLOVE.z1 - 4, 4)}"/><path class="iso-line" data-tone="mid" d="${flat(92, 40, 108, 44, 2)}"/></g>`);
  return out.join("");
}

function wheel() {
  const out = [];
  const F = G.frameOf(WHEEL_AT, WHEEL_AXIS, [1, 0, 0], G.cross3(WHEEL_AXIS, [1, 0, 0]));
  const back = -(WHEEL_AT[1] - FRONT) / WHEEL_AXIS[1];
  // column shroud from the fascia to the hub
  out.push(S(G.solidOf([[back, 9], [back * 0.55, 8, 1], [-6, 6.4]], F, P), { tone: "mid" }));
  // the rim, then spokes and the hub in front of it
  out.push(`<g class="fx-rim">${S(G.ringBand(-3, 3, WHEEL_R - 4, WHEEL_R + 3, F, P, { hole: [3, WHEEL_R - 4] }), { tone: "mid", inner: L(G.arcOf(F, 3, WHEEL_R - 0.5, P, { least: -1 }), { tone: "faint" }) })}</g>`);
  const spoke = (angle) => {
    const c = Math.cos(angle), s = Math.sin(angle), w0 = 4.2, w1 = 6;
    const pt = (r, w) => [c * r - s * w, s * r + c * w];
    return G.prismOf(F, [pt(10, -w0), pt(WHEEL_R - 3.5, -w1), pt(WHEEL_R - 3.5, w1), pt(10, w0)], -1.2, 1.2, P);
  };
  [Math.PI, 0, Math.PI / 2].forEach((a) => out.push(S(spoke(a), { tone: "mid" })));
  out.push(S(G.disc(-2, 4, 12, F, P), { tone: "hi", inner: L(G.circleOf(F, 4, 8.5, P), { tone: "faint" }) }));
  // thumb buttons on the left and right spokes
  out.push(D([G.pointOf(F, 1.3, 18, Math.PI), G.pointOf(F, 1.3, 22, Math.PI), G.pointOf(F, 1.3, 18, 0), G.pointOf(F, 1.3, 22, 0)].map((p) => at(p)), { size: 0.9, tone: "mid" }));
  return out.join("");
}

function mount() {
  const out = [];
  const [mx, my] = MOUNT;
  // suction cup, its lever and the neck up to the ball joint
  out.push(`<path class="iso-halo" d="${k.haloOf({ x: mx - 14, y: my - 14, w: 28, d: 28, r: 14 }, TOP, 0.2, P)}" style="filter:blur(4px)"/>`);
  out.push(S(k.cylinder(mx, my, 15, TOP, 1.6, P, 48), { tone: "lo" }));
  out.push(S(k.cylinder(mx, my, 11, TOP + 1.6, 5, P, 40, 0.6), { tone: "mid" }));
  out.push(S(k.slabOf({ x: mx + 6, y: my - 3, w: 10, d: 6, r: 2 }, TOP + 6.6, 2, P, 3), { tone: "mid" }));
  out.push(S(k.cylinder(mx, my, 3.4, TOP + 6.6, PHONE_Z - 14 - TOP - 6.6, P, 24), { tone: "mid", crease: "none" }));
  out.push(L(k.sideArc(mx, my, 3.4, TOP + 14, P, 16), { tone: "faint" }));
  out.push(S(G.sphereOf([mx, my, PHONE_Z - 10], 5.2, P), { tone: "mid" }));
  // cradle back plate behind the phone
  out.push(S(k.slabOf({ x: mx - 30, y: PHONE.y - 4, w: 60, d: 4, r: 1.5 }, PHONE_Z - 6, 40, P, 3, 0.4), { tone: "lo" }));
  return out.join("");
}

function phone() {
  const out = [];
  out.push(S(k.slabOf(PHONE, PHONE_Z, PHONE_H, P, 6, 0.6), { tone: "lo", crease: "lo" }));
  // volume and power buttons on the top edge
  out.push(S(k.slabOf({ x: PHONE.x + 22, y: PHONE.y + 1.4, w: 14, d: 2.6, r: 1 }, PHONE_Z + PHONE_H, 1, P, 2), { tone: "mid", crease: "none" }));
  out.push(S(k.slabOf({ x: PHONE.x + 40, y: PHONE.y + 1.4, w: 14, d: 2.6, r: 1 }, PHONE_Z + PHONE_H, 1, P, 2), { tone: "mid", crease: "none" }));
  out.push(screen());
  return out.join("");
}

function grips() {
  const out = [];
  // the cradle's spring grips hold both ends; its feet hold the bottom edge
  for (const x of [PHONE.x - 3.2, PHONE.x + PHONE.w - 2.8]) {
    out.push(S(k.slabOf({ x, y: PHONE.y - 3, w: 6, d: PHONE.d + 5, r: 1.6 }, PHONE_Z + 22, 26, P, 3, 0.4), { tone: "mid" }));
    out.push(L(k.lineOnTop([x, PHONE.y + PHONE.d + 0.6], [x + 6, PHONE.y + PHONE.d + 0.6], PHONE_Z + 48, P), { tone: "faint" }));
  }
  for (const x of [MOUNT[0] - 26, MOUNT[0] + 16]) out.push(S(k.slabOf({ x, y: PHONE.y - 3, w: 10, d: PHONE.d + 5, r: 1.6 }, PHONE_Z - 4, 6, P, 3, 0.4), { tone: "mid" }));
  return out.join("");
}

function screen() {
  // everything here is in the screen's own plane: local x is world x, local y is -z
  // the screen is laid out at 126 x 58 and scaled to fit the real one
  const z = (v) => -v;
  const x0 = SCR.x0, z0 = SCR.z0, x1 = x0 + 126, z1 = z0 + 58;
  const fit = (SCR.x1 - SCR.x0) / 126;
  const shape = flat(x0, z0, x1, z1, 3);
  const roads = [
    `M${x0} ${z(z0 + 12)}H${x1}`, `M${x0} ${z(z0 + 34)}H${x1}`, `M${x0 + 24} ${z(z0)}V${z(z1)}`, `M${x0 + 70} ${z(z0)}V${z(z1)}`,
    `M${x0 + 104} ${z(z0)}V${z(z1)}`, `M${x0} ${z(z0 + 52)}L${x0 + 46} ${z(z0 + 20)}`, `M${x0 + 82} ${z(z0)}L${x1} ${z(z0 + 30)}`,
  ].join("");
  const small = [`M${x0 + 8} ${z(z0)}V${z(z0 + 34)}`, `M${x0 + 46} ${z(z0 + 34)}V${z(z1)}`, `M${x0 + 88} ${z(z0 + 12)}V${z(z1)}`, `M${x0 + 24} ${z(z0 + 22)}H${x0 + 70}`].join("");
  const route = `M${x0 + 10} ${z(z0 + 12)}H${x0 + 24}V${z(z0 + 34)}H${x0 + 70}V${z(z0 + 46)}H${x0 + 104}V${z(z1 - 15)}`;
  const gas = [x0 + 52, z0 + 34];
  const pin = [x0 + 104, z1 - 15];
  const car = [x0 + 10, z0 + 12];
  const T_ = (name, a, b) => `style="animation-name:${T.window(name, a, b)}"`;
  const routeAnim = T.track("route", [[0, "opacity:0;stroke-dashoffset:1"], [2.6, "opacity:1;stroke-dashoffset:1"], [5.2, "opacity:1;stroke-dashoffset:0"], [15.7, "opacity:1;stroke-dashoffset:0"], [16, "opacity:0;stroke-dashoffset:0"]]);
  const bannerAnim = T.track("banner", [[0, "opacity:0;transform:translateY(-18px)"], [6.2, "opacity:0;transform:translateY(-18px)"], [6.7, "opacity:1;transform:translateY(0)"], [10.9, "opacity:1;transform:translateY(0)"], [11.3, "opacity:0;transform:translateY(-18px)"], [16, "opacity:0;transform:translateY(-18px)"]]);
  const tapAnim = T.track("tap", [[0, "opacity:0;transform:scale(.2)"], [11.2, "opacity:0;transform:scale(.2)"], [11.3, "opacity:1;transform:scale(.3)"], [12.2, "opacity:0;transform:scale(1.6)"], [16, "opacity:0;transform:scale(1.6)"]]);
  const finger = T.track("finger", [[0, "opacity:0;transform:translate(10px,8px)"], [10.6, "opacity:0;transform:translate(10px,8px)"], [11, "opacity:1;transform:translate(0,0)"], [11.8, "opacity:1;transform:translate(0,0)"], [12.3, "opacity:0;transform:translate(10px,8px)"], [16, "opacity:0"]]);
  const mic = [0, 1, 2, 3, 4].map((i) => {
    const anim = T.track(`mic${i}`, [[0, "opacity:1;transform:scaleY(.3)"], ...Array.from({ length: 8 }, (_, j) => [0.15 + j * 0.3, `opacity:1;transform:scaleY(${[0.9, 0.4, 1, 0.55, 0.8, 0.35, 0.95, 0.5][(i + j) % 8]})`]), [2.6, "opacity:1;transform:scaleY(.3)"], [2.9, "opacity:0;transform:scaleY(.3)"], [16, "opacity:0"]]);
    return `<rect class="tl fx-mic" style="animation-name:${anim}" x="${x0 + 10 + i * 3.2}" y="${z(z1 - 8) - 5}" width="1.8" height="10" rx=".9"/>`;
  }).join("");
  const content = [`<g transform="translate(${x0} ${-z0}) scale(${fit.toFixed(4)}) translate(${-x0} ${z0})">`,
    `<path class="fx-map" d="${shape}"/>`,
    `<path class="fx-road" d="${roads}"/><path class="fx-lane" d="${small}"/>`,
    `<path class="fx-park" d="${flat(x0 + 74, z0 + 14, x0 + 100, z0 + 30, 2)}"/>`,
    `<path class="tl fx-route" data-still pathLength="1" style="animation-name:${routeAnim}" d="${route}"/>`,
    // destination pin and the car's own position
    `<path class="fx-pin" d="M${pin[0]} ${z(pin[1]) + 1}l-3.4 -5.2a4 4 0 1 1 6.8 0Z"/><circle class="fx-map" cx="${pin[0]}" cy="${z(pin[1]) - 7.4}" r="1.4"/>`,
    `<circle class="fx-me-halo" cx="${car[0]}" cy="${z(car[1])}" r="5"/><circle class="fx-me" cx="${car[0]}" cy="${z(car[1])}" r="2.6"/>`,
    // the gas stop, added on the screen
    `<g class="tl" data-still ${T_("gas", 11.6, 15.7)}><circle class="fx-stop" cx="${gas[0]}" cy="${z(gas[1])}" r="4.6"/><path class="fx-stop-ico" d="M${gas[0] - 1.6} ${z(gas[1]) + 2.2}v-4.4h2.6v4.4M${gas[0] + 1} ${z(gas[1]) - 0.6}h1.2v2"/></g>`,
    `<circle class="tl fx-tap" style="animation-name:${tapAnim};transform-origin:${gas[0]}px ${z(gas[1])}px" cx="${gas[0]}" cy="${z(gas[1])}" r="9"/>`,
    `<g class="tl" style="animation-name:${finger}"><path class="fx-finger" d="M${gas[0] + 1} ${z(gas[1]) + 1}l3 9.5c.6 2 2.6 3.2 4.6 2.6l3.2-1c2-.6 3-2.6 2.4-4.6l-1.4-4.4c-.4-1.2-1.6-1.8-2.8-1.4l-1.2.4-.6-1.8c-.4-1.2-1.6-1.8-2.8-1.4l-.8.3-1.6-5c-.4-1.2-1.6-1.8-2.8-1.4s-1.8 1.6-1.4 2.8Z"/></g>`,
    // bottom sheet: destination, then the confirmation, then navigating
    `<path class="fx-sheet" d="${flat(x0, z0, x1, z0 + 11, 0)}"/>`,
    `<text class="tl fx-t" ${T_("s1", 3, 13.5)} x="${x0 + 5}" y="${z(z0 + 3.4)}">Airport · 34 min · no tolls</text>`,
    `<text class="tl fx-t fx-ask" ${T_("s2", 13.6, 14.6)} x="${x0 + 5}" y="${z(z0 + 3.4)}">Start route?  Say yes</text>`,
    `<text class="tl fx-t fx-go" data-still ${T_("s3", 14.7, 15.7)} x="${x0 + 5}" y="${z(z0 + 3.4)}">Navigating · 34 min</text>`,
    // listening
    `<g class="tl" ${T_("listen", 0, 2.6)}><path class="fx-card" d="${flat(x0 + 6, z1 - 14, x0 + 66, z1 - 3, 5)}"/><text class="fx-t" x="${x0 + 29}" y="${z(z1 - 10.2)}">Listening…</text></g>`,
    mic,
    // the message notification, answered through its own reply action
    `<g class="tl" style="animation-name:${bannerAnim}"><path class="fx-card" d="${flat(x0 + 4, z1 - 24, x1 - 4, z1 - 3, 4)}"/>`,
    `<circle class="fx-avatar" cx="${x0 + 12}" cy="${z(z1 - 13.5)}" r="4.4"/>`,
    `<text class="fx-t fx-b" x="${x0 + 20}" y="${z(z1 - 10.8)}">Alex</text><text class="fx-t fx-dim" x="${x0 + 38}" y="${z(z1 - 10.8)}">where are you?</text>`,
    `<g class="tl" ${T_("r1", 7.8, 9.5)}><text class="fx-t fx-reply" x="${x0 + 20}" y="${z(z1 - 20)}">↳ Running 20 min late · send?</text></g>`,
    `<g class="tl" ${T_("r2", 9.6, 10.9)}><text class="fx-t fx-sent" x="${x0 + 20}" y="${z(z1 - 20)}">✓ Sent: running 20 min late</text></g></g>`,
    `</g>`,
  ].join("");
  return recess(ID, { ...SCR, r: 3, depth: 0.6 }, SCREEN_Y, content, "fx-glass");
}

const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label:
    "A car dashboard seen from the passenger side: steering wheel and instrument cluster on the left, two air vents and a climate panel in the middle, a glovebox on the right. A phone stands on a suction mount on top of the dashboard. On its screen, the spoken request plays out in order: the route to the airport draws with no tolls, a message notification slides in and is answered from its own reply action after a spoken yes, a finger taps a gas stop onto the route because no link can add it, and the bottom bar asks to start the route and then shows navigating.",
  body: [dashboard(), fascia(), mount(), phone(), grips(), wheel()],
});

const css = `
#${ID} .fx-glass{fill:#1d1f24}
#${ID} .fx-dark{fill:var(--anatomy-shade-0)}
#${ID} .fx-well{fill:var(--anatomy-shade-0)}
#${ID} .fx-dial{fill:#24262b;stroke:#4a4d55;stroke-width:.6}
#${ID} .fx-glass .iso-line,#${ID} .fx-dial+.iso-line{stroke:#6b6f78}
#${ID} .fx-hub{fill:#e6e6e6}
#${ID} .fx-knob{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:.6}
#${ID} .fx-map{fill:#f1efe9}
#${ID} .fx-road{fill:none;stroke:#fff;stroke-width:3.4;stroke-linecap:round}
#${ID} .fx-lane{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round}
#${ID} .fx-park{fill:#dfe8d4}
#${ID} .fx-route{vector-effect:none;fill:none;stroke:var(--anatomy-blue);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1}
#${ID} .fx-pin{fill:var(--anatomy-red)}
#${ID} .fx-me{fill:var(--anatomy-blue);stroke:#fff;stroke-width:.8}
#${ID} .fx-me-halo{fill:var(--anatomy-blue);opacity:.16}
#${ID} .fx-stop{fill:#fff;stroke:var(--anatomy-hi);stroke-width:.8}
#${ID} .fx-stop-ico{fill:none;stroke:var(--anatomy-hi);stroke-width:.7;stroke-linejoin:round}
#${ID} .fx-tap{fill:none;stroke:var(--anatomy-hi);stroke-width:.8}
#${ID} .fx-finger{fill:#fff;stroke:var(--anatomy-hi);stroke-width:.6}
#${ID} .fx-sheet,#${ID} .fx-card{fill:#fff}
#${ID} .fx-card{filter:drop-shadow(0 .6px .8px rgb(0 0 0 / .18))}
#${ID} .fx-avatar{fill:#d9d6ee}
#${ID} .fx-mic{fill:var(--anatomy-blue);transform-box:fill-box;transform-origin:center}
#${ID} .fx-rim path{fill-rule:evenodd}
#${ID} .fx-t{font:600 5.4px/1 var(--anatomy-sans,system-ui,sans-serif);fill:var(--anatomy-hi);dominant-baseline:middle}
#${ID} .fx-dim{font-weight:500;fill:var(--anatomy-mid)}
#${ID} .fx-reply{fill:var(--anatomy-blue)}
#${ID} .fx-sent,#${ID} .fx-go{fill:var(--anatomy-green)}
#${ID} .fx-ask{fill:var(--anatomy-blue)}
`;

export default card({
  id: ID,
  fig: "Fig 1",
  title: "In the car",
  hint: "One request, three doors",
  still: "link · reply action · screen · navigating",
  readouts: [
    ["listening: airport, no tolls, gas on the way", 0, 2.6],
    ["1 · the Maps link: destination, no tolls", 2.8, 6.1],
    ["2 · the notification's reply action", 6.3, 11],
    ["3 · the screen: a gas stop no link can add", 11.1, 13.5],
    ["you said yes · navigating", 13.7, 15.7],
  ],
  svg,
  keys: [
    ["raised", "Dashboard, wheel and mount: the car as it is"],
    ["lit", "The phone's screen: what its Pilot does, in order"],
  ],
  caption:
    "One spoken request, three doors, in order: the Maps link, the notification's reply action, and only then the screen. Sending and starting wait for a spoken yes.",
  css,
  T,
});
