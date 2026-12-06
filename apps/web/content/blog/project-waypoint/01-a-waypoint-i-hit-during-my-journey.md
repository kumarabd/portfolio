---
title: A 'waypoint' that I hit during my journey
summary: Agents reach the world by carrying keys, with no one place to manage what they connect to. Why I started Waypoint, and the system I want instead.
verdict: MCP gave agents a standard way to call tools, but every agent still keeps its own list of servers and its own copies of my credentials. Waypoint is one front door I set up for myself, with everything I own behind it: my laptop, my home server, my cloud. Agents only ever see that door, and the keys never leave my machines.
date: 2026-12-05
---

Say you hire a contractor to work across your house, your office and your cabin. The usual way is to hand them a ring of keys. They keep copies. If they get confused, they open the wrong door, or leave the keys somewhere they shouldn't. A well-run building does it differently: the contractor asks the **front desk**, and each building's own **doorman** opens the door. The contractor never touches a key.

Waypoint is that front desk and those doormen, for agents, and I set it up for my own buildings. Each doorman is a **Pilot**, one per machine: it turns that machine's systems into tools and holds their keys. The front desk, called **Tower**, joins every Pilot behind one door.

<div class="stats">
<div><b>No keys</b><span>The agent never holds a password, token or API key.</span></div>
<div><b>One door</b><span>Every system is reached through the same front desk, so connections are managed in one place.</span></div>
<div><b>Any machine</b><span>My laptop, my phone, my home server and my cloud all join the same way.</span></div>
</div>

## The cast

| In a building | In Waypoint | What it does |
|---|---|---|
| Contractor | Agent or app | Asks for a job to be done, never holds a key |
| Front desk | **Tower** | Joins every machine's Pilot behind one door, and passes each request to the right one |
| Building | Machine I own: my laptop, my home server, my cloud | Where the systems and their data actually live |
| Doorman | **Pilot** | Lives on one machine, turns its systems into tools, holds their keys |
| Keys | Credentials: tokens, API keys, sign-ins | Stay with the doorman, sealed |
| Badge check at the entrance | Router | Checks who you are before you reach the desk |
| Private road | A private network (VPN) | Only my front desk can drive to my buildings |

## The problem, in two parts

<div class="diagram">
<div class="cap">Today: every agent carries its own keyring <small>Each agent wires itself to each system, wherever it lives, and holds a key for every connection (the amber dots). Nothing manages these in one place, and when an agent misbehaves, its keys go with it.</small></div>
<svg viewBox="0 0 760 310" role="img" aria-label="Two agents each connect directly to services on the internet, on my laptop and on my home server, each holding its own keys. One agent's keys leak into logs, memory or another task.">
<path class="de" pathLength="1" style="--d:.5s;--k:#4338ca" d="M170 85 C320 85 320 66 470 66"/>
<path class="de" pathLength="1" style="--d:.55s;--k:#4338ca" d="M170 95 C320 95 320 148 470 148"/>
<path class="de" pathLength="1" style="--d:.6s;--k:#4338ca" d="M170 105 C320 105 320 228 470 228"/>
<path class="de" pathLength="1" style="--d:.65s;--k:#4338ca" d="M170 185 C320 185 320 74 470 74"/>
<path class="de" pathLength="1" style="--d:.7s;--k:#4338ca" d="M170 195 C320 195 320 156 470 156"/>
<path class="de" pathLength="1" style="--d:.75s;--k:#4338ca" d="M170 205 C320 205 320 236 470 236"/>
<g class="dn" style="--d:.9s;--k:#a16207"><circle cx="320" cy="76" r="6" style="fill:#a16207;stroke:none"/></g>
<g class="dn" style="--d:.95s;--k:#a16207"><circle cx="320" cy="121" r="6" style="fill:#a16207;stroke:none"/></g>
<g class="dn" style="--d:1s;--k:#a16207"><circle cx="320" cy="166" r="6" style="fill:#a16207;stroke:none"/></g>
<g class="dn" style="--d:1.05s;--k:#a16207"><circle cx="320" cy="130" r="6" style="fill:#a16207;stroke:none"/></g>
<g class="dn" style="--d:1.1s;--k:#a16207"><circle cx="320" cy="175" r="6" style="fill:#a16207;stroke:none"/></g>
<g class="dn" style="--d:1.15s;--k:#a16207"><circle cx="320" cy="220" r="6" style="fill:#a16207;stroke:none"/></g>
<g class="dn solid" style="--d:.1s"><rect x="20" y="60" width="150" height="70" rx="12"/><text x="95" y="90" text-anchor="middle">My agent</text><text class="sub" x="95" y="108" text-anchor="middle" style="fill:#d8d4e4">holds 3 keys</text></g>
<g class="dn solid" style="--d:.15s"><rect x="20" y="160" width="150" height="70" rx="12"/><text x="95" y="190" text-anchor="middle">Another agent</text><text class="sub" x="95" y="208" text-anchor="middle" style="fill:#d8d4e4">holds its own copies</text></g>
<g style="--k:#4338ca"><rect class="box dl" style="--d:.2s" x="470" y="20" width="270" height="82" rx="14"/><text class="tag dl" style="--d:.2s" x="484" y="40">The internet</text></g>
<g class="dn tint" style="--d:.3s;--k:#4338ca"><rect x="484" y="54" width="74" height="30" rx="8"/><text x="521" y="74" text-anchor="middle" style="font-size:12.5px">Gmail</text></g>
<g class="dn tint" style="--d:.32s;--k:#4338ca"><rect x="568" y="54" width="74" height="30" rx="8"/><text x="605" y="74" text-anchor="middle" style="font-size:12.5px">Notion</text></g>
<g class="dn tint" style="--d:.34s;--k:#4338ca"><rect x="652" y="54" width="74" height="30" rx="8"/><text x="689" y="74" text-anchor="middle" style="font-size:12.5px">GitHub</text></g>
<g style="--k:#0f766e"><rect class="box dl" style="--d:.25s" x="470" y="112" width="270" height="72" rx="14"/><text class="tag dl" style="--d:.25s" x="484" y="132">My laptop</text></g>
<g class="dn tint" style="--d:.36s;--k:#0f766e"><rect x="484" y="142" width="74" height="30" rx="8"/><text x="521" y="162" text-anchor="middle" style="font-size:12.5px">Files</text></g>
<g class="dn tint" style="--d:.38s;--k:#0f766e"><rect x="568" y="142" width="90" height="30" rx="8"/><text x="613" y="162" text-anchor="middle" style="font-size:12.5px">Local DB</text></g>
<g style="--k:#6b6677"><rect class="box dl" style="--d:.3s" x="470" y="194" width="270" height="72" rx="14"/><text class="tag dl" style="--d:.3s" x="484" y="214">My home server</text></g>
<g class="dn tint" style="--d:.4s;--k:#6b6677"><rect x="484" y="224" width="120" height="30" rx="8"/><text x="544" y="244" text-anchor="middle" style="font-size:12.5px">Photo library</text></g>
<path class="de dash" style="--d:1.4s;--k:#be185d" d="M95 230 C95 268 150 286 210 286"/>
<g class="dn bad" style="--d:1.5s"><rect x="210" y="268" width="220" height="36" rx="10"/><text x="320" y="290" text-anchor="middle" style="font-size:12.5px">logs · memory · another task</text></g>
<circle class="ring" cx="320" cy="286" r="26" style="--k:#be185d;--d:1.8s"/>
<circle class="pk" r="5" style="--k:#a16207"><animateMotion dur="4s" begin="0s" repeatCount="indefinite" path="M170 85 C320 85 320 66 470 66"/></circle>
<circle class="pk" r="5" style="--k:#be185d"><animateMotion dur="4s" begin="-2s" repeatCount="indefinite" path="M95 230 C95 268 150 286 210 286"/></circle>
</svg>
</div>

| | The problem | What it costs |
|---|---|---|
| **1** | **No one place manages connections.** Each agent keeps its own list of tool servers, and a system on my laptop or home server is not reachable unless I expose it | Every new agent repeats the setup, and nothing shows what is connected to what |
| **2** | **Agents hold the keys.** Even behind MCP, credentials live in each agent's setup: keys in config files, tokens stored by each client. An agent that misbehaves can read them and reuse them somewhere else | A confused or compromised agent leaks keys into logs, memory or the wrong task |

## My first answer, and where it stopped

I solved the second part once already, with the first version of Pilot: one hub that holds every login, so no agent ever does. It worked, but only inside one room: my computer. The first part, reaching systems wherever they live, it could not do.

<div class="diagram">
<div class="cap">Pilot: keys held, but only inside one fence <small>Every engine lives inside one computer and shares one database. A machine outside it has no way in, and the only security is the fence.</small></div>
<svg viewBox="0 0 760 300" role="img" aria-label="Agents, Pilot and four engines all sit inside one computer and share one database. My laptop and my home server cannot join.">
<g style="--k:#6b6677"><rect class="box dl" style="--d:.1s" x="20" y="20" width="470" height="262" rx="16"/><text class="tag dl" style="--d:.1s" x="36" y="42">My computer</text></g>
<path class="de" pathLength="1" style="--d:.3s" d="M160 92 H190"/>
<path class="de" pathLength="1" style="--d:.45s;--k:#4338ca" d="M320 92 C335 92 335 71 350 71"/>
<path class="de" pathLength="1" style="--d:.5s;--k:#4338ca" d="M320 92 C335 92 335 107 350 107"/>
<path class="de" pathLength="1" style="--d:.55s;--k:#4338ca" d="M320 92 C335 92 335 143 350 143"/>
<path class="de" pathLength="1" style="--d:.6s;--k:#4338ca" d="M320 92 C335 92 335 179 350 179"/>
<path class="de" pathLength="1" style="--d:.8s;--k:#be185d" d="M100 120 V214"/>
<path class="de" pathLength="1" style="--d:.85s;--k:#be185d" d="M255 120 V214"/>
<path class="de" pathLength="1" style="--d:.9s;--k:#be185d" d="M410 194 V214"/>
<g class="dn solid" style="--d:.2s"><rect x="40" y="64" width="120" height="56" rx="12"/><text x="100" y="89" text-anchor="middle">Agents</text><text class="sub" x="100" y="106" text-anchor="middle" style="fill:#d8d4e4">no keys</text></g>
<g class="dn tint" style="--d:.35s;--k:#0f766e"><rect x="190" y="64" width="130" height="56" rx="12"/><text x="255" y="89" text-anchor="middle">Pilot</text><text class="sub" x="255" y="106" text-anchor="middle">holds every key</text></g>
<g class="dn tint" style="--d:.5s;--k:#4338ca"><rect x="350" y="56" width="120" height="30" rx="9"/><text x="410" y="76" text-anchor="middle" style="font-size:12.5px">maps</text></g>
<g class="dn tint" style="--d:.55s;--k:#4338ca"><rect x="350" y="92" width="120" height="30" rx="9"/><text x="410" y="112" text-anchor="middle" style="font-size:12.5px">files</text></g>
<g class="dn tint" style="--d:.6s;--k:#4338ca"><rect x="350" y="128" width="120" height="30" rx="9"/><text x="410" y="148" text-anchor="middle" style="font-size:12.5px">notes</text></g>
<g class="dn tint" style="--d:.65s;--k:#4338ca"><rect x="350" y="164" width="120" height="30" rx="9"/><text x="410" y="184" text-anchor="middle" style="font-size:12.5px">calendar · mail · more</text></g>
<g class="dn tint" style="--d:.95s;--k:#be185d"><rect x="40" y="214" width="430" height="44" rx="10"/><text x="255" y="233" text-anchor="middle">One database</text><text class="sub" x="255" y="250" text-anchor="middle">agents · memory · Pilot · every engine</text></g>
<text class="sub dl" style="--d:1.2s" x="36" y="275">Trust is this fence. Nothing checks who calls.</text>
<g class="dn" style="--d:1.1s;--k:#4338ca"><rect x="570" y="70" width="170" height="70" rx="12" stroke-dasharray="5 4"/><text x="655" y="100" text-anchor="middle">My laptop</text><text class="sub" x="655" y="118" text-anchor="middle">local files · local apps</text></g>
<g class="dn bad" style="--d:1.2s"><rect x="570" y="180" width="170" height="70" rx="12"/><text x="655" y="210" text-anchor="middle">My home server</text><text class="sub" x="655" y="228" text-anchor="middle">no way to join</text></g>
<path class="de dash" style="--d:1.3s;--k:#be185d" d="M470 105 H570"/>
<g class="dn" style="--d:1.4s;--k:#be185d"><circle cx="490" cy="105" r="12"/><path d="M484 99 L496 111 M496 99 L484 111" style="stroke:#be185d;stroke-width:2.5;stroke-linecap:round"/></g>
<circle class="ring" cx="490" cy="105" r="19" style="--k:#be185d;--d:1.6s"/>
<text class="sub bad dl" style="--d:1.5s" x="530" y="96" text-anchor="middle">no way in</text>
</svg>
</div>

<ol class="timeline">
<li><time>Jul 2026</time><b>A hub for tools.</b> Pilot's first version: one hub that holds every login, so no agent ever holds a secret.</li>
<li><time>Nov 13</time><b>The hub becomes a device.</b> Like a browser for a person: find a capability, use it, let the device hold the sign-in.</li>
<li><time>Nov 14 – 29</time><b>It gets smaller.</b> A second door for code is removed, and search moves to the harness.</li>
<li><time>Dec 5</time><b>The wall.</b> My other machines cannot join, because Pilot and every engine assume one computer.</li>
<li class="end"><time>Dec 5</time><b>Waypoint.</b> Pilot now runs on every machine. A new front desk, Tower, joins them all behind one door.</li>
</ol>

## The vision: one front desk, any number of buildings

The contractor only ever talks to the front desk. The desk knows which building has what, and only the desk can drive the private road to my buildings. Inside each one, its own doorman, Pilot, holds its keys.

<div class="diagram">
<div class="cap">Waypoint as a whole <small>Apps and agents only ever see Tower. Tower knows which machine serves which tool and passes each call over a private network to that machine, where its Pilot holds the keys. The dots are a tool call to my laptop and an app request to the cloud.</small></div>
<svg viewBox="0 0 760 420" role="img" aria-label="Apps and remote agents pass the router; agents running next to Tower go straight to it. Tower routes each call over a private network to a machine: my cloud, my laptop, or any machine I own. Each machine runs its own Pilot, which holds its keys.">
<path class="de" pathLength="1" style="--d:.25s" d="M150 76 C168 76 168 105 185 105"/>
<path class="de" pathLength="1" style="--d:.3s" d="M150 156 C168 156 168 135 185 135"/>
<path class="de" pathLength="1" style="--d:.45s;--k:#0f766e" d="M300 120 H335"/>
<path class="de" pathLength="1" style="--d:.45s;--k:#0f766e" d="M150 316 H335"/>
<path class="de" pathLength="1" style="--d:1s;--k:#4338ca" d="M515 104 H560"/>
<path class="de" pathLength="1" style="--d:1.1s;--k:#4338ca" d="M515 218 H560"/>
<path class="de dash" style="--d:1.2s;--k:#4338ca" d="M515 320 H560"/>
<g class="dn" style="--d:.1s"><rect x="20" y="50" width="130" height="52" rx="12"/><text x="85" y="73" text-anchor="middle">Apps</text><text class="sub" x="85" y="90" text-anchor="middle">web · iOS</text></g>
<g class="dn" style="--d:.15s"><rect x="20" y="130" width="130" height="52" rx="12"/><text x="85" y="153" text-anchor="middle">Remote agents</text><text class="sub" x="85" y="170" text-anchor="middle">on a laptop</text></g>
<g class="dn solid" style="--d:.2s"><rect x="20" y="290" width="130" height="52" rx="12"/><text x="85" y="313" text-anchor="middle">Agents</text><text class="sub" x="85" y="330" text-anchor="middle" style="fill:#d8d4e4">running beside Tower</text></g>
<g class="dn tint" style="--d:.3s;--k:#6b6677"><rect x="185" y="80" width="115" height="80" rx="12"/><text x="242" y="110" text-anchor="middle">Router</text><text class="sub" x="242" y="128" text-anchor="middle">badge check</text><text class="sub" x="242" y="144" text-anchor="middle">who are you?</text></g>
<g class="dn solid" style="--d:.5s;--k:#0f766e"><rect x="335" y="50" width="180" height="300" rx="18"/><text x="425" y="84" text-anchor="middle" style="font-size:17px">Tower</text><text class="sub" x="425" y="104" text-anchor="middle" style="fill:#d8f0ec">the front desk</text></g>
<g class="dl" style="--d:.7s"><path d="M355 124 H495" style="stroke:#d8f0ec;stroke-opacity:.35;fill:none"/><text class="sub" x="425" y="156" text-anchor="middle" style="fill:#fff">one list of every tool</text><text class="sub" x="425" y="196" text-anchor="middle" style="fill:#fff">knows which building has it</text><text class="sub" x="425" y="236" text-anchor="middle" style="fill:#fff">keeps the event log</text><text class="sub" x="425" y="276" text-anchor="middle" style="fill:#fff">shows who is offline</text><text class="sub" x="425" y="316" text-anchor="middle" style="fill:#fff">holds no keys</text></g>
<g style="--k:#4338ca"><rect class="box dl" style="--d:.8s" x="545" y="20" width="200" height="380" rx="16"/><text class="tag dl" style="--d:.8s" x="559" y="42">Private road · VPN</text></g>
<g class="dn tint" style="--d:.95s;--k:#4338ca"><rect x="560" y="56" width="170" height="96" rx="12"/><text x="645" y="78" text-anchor="middle">Cloud</text><text class="sub" x="645" y="94" text-anchor="middle">a server I run</text><rect x="574" y="104" width="142" height="22" rx="6" style="fill:#4338ca;stroke:none"/><text x="645" y="120" text-anchor="middle" style="fill:#fff;font-size:12px">Pilot · holds keys</text><text class="sub" x="645" y="142" text-anchor="middle">engines · database · storage</text></g>
<g class="dn tint" style="--d:1.05s;--k:#4338ca"><rect x="560" y="170" width="170" height="96" rx="12"/><text x="645" y="192" text-anchor="middle">My laptop</text><text class="sub" x="645" y="208" text-anchor="middle">local</text><rect x="574" y="218" width="142" height="22" rx="6" style="fill:#4338ca;stroke:none"/><text x="645" y="234" text-anchor="middle" style="fill:#fff;font-size:12px">Pilot · holds keys</text><text class="sub" x="645" y="256" text-anchor="middle">files · local apps</text></g>
<g class="dn" style="--d:1.15s;--k:#4338ca"><rect x="560" y="290" width="170" height="60" rx="12" stroke-dasharray="5 4"/><text x="645" y="315" text-anchor="middle">Any machine</text><text class="sub" x="645" y="333" text-anchor="middle">any machine I own</text></g>
<circle class="pk" r="5" style="--k:#a16207"><animateMotion dur="5s" begin="0s" repeatCount="indefinite" path="M150 156 C168 156 168 135 185 135 L300 120 H335 L425 218 H560 L645 218"/></circle>
<circle class="pk" r="5" style="--k:#4338ca"><animateMotion dur="5s" begin="-2.5s" repeatCount="indefinite" path="M150 76 C168 76 168 105 185 105 L300 120 H335 L425 104 H560 L645 104"/></circle>
</svg>
</div>

| | The problem | How Waypoint answers it |
|---|---|---|
| **1** | No one place manages connections | Tower is the one door, and each machine's Pilot manages its own connections. A system on my laptop or home server joins the same way as one in the cloud |
| **2** | Agents hold the keys | Keys live with the Pilot of the machine they open, sealed. Agents, apps and even Tower never see one |

## Move a system, keep its name

If the records move from the office to the cabin, the contractor still asks for "the records". Only the front desk's directory changes.

<div class="diagram">
<div class="cap">A system moves to another machine <small>The maps engine moves from the cloud to a home server. The agent's tool names stay the same; one line in Tower's directory changes.</small></div>
<svg viewBox="0 0 760 250" role="img" aria-label="The agent sees maps__route, files__search and notes__create. The maps engine moves from the cloud to a home server; Tower's directory line changes from maps to cloud, to maps to home server, and the agent's view stays the same.">
<path class="de" pathLength="1" style="--d:.25s;--k:#0f766e" d="M210 130 H285"/>
<path class="de" pathLength="1" style="--d:.6s;--k:#4338ca" d="M475 110 C520 110 520 68 560 68"/>
<path class="de" pathLength="1" style="--d:.65s;--k:#4338ca" d="M475 150 C520 150 520 188 560 188"/>
<g class="dn" style="--d:.1s"><rect x="20" y="70" width="190" height="120" rx="14"/><text x="115" y="96" text-anchor="middle">What the agent sees</text><text class="sub" x="115" y="124" text-anchor="middle" style="font-family:var(--font-mono-face),monospace">maps__route</text><text class="sub" x="115" y="146" text-anchor="middle" style="font-family:var(--font-mono-face),monospace">files__search</text><text class="sub" x="115" y="168" text-anchor="middle" style="font-family:var(--font-mono-face),monospace">notes__create</text></g>
<g class="dn solid" style="--d:.3s;--k:#0f766e"><rect x="285" y="70" width="190" height="120" rx="14"/><text x="380" y="100" text-anchor="middle">Tower</text><text class="sub" x="380" y="120" text-anchor="middle" style="fill:#d8f0ec">directory</text></g>
<g class="dl" style="--d:.5s"><text class="swap-a" x="380" y="156" text-anchor="middle" style="fill:#fff;font-family:var(--font-mono-face),monospace;font-size:13px">maps → cloud</text><text class="swap-b" x="380" y="156" text-anchor="middle" style="fill:#fff;font-family:var(--font-mono-face),monospace;font-size:13px">maps → home-server</text></g>
<g class="dn tint" style="--d:.7s;--k:#4338ca"><rect x="560" y="20" width="180" height="96" rx="12"/><text x="650" y="44" text-anchor="middle">Cloud</text></g>
<g class="dn tint" style="--d:.75s;--k:#4338ca"><rect x="560" y="140" width="180" height="96" rx="12"/><text x="650" y="164" text-anchor="middle">Home server</text></g>
<rect class="dl" style="--d:.9s;fill:none;stroke:var(--rule);stroke-width:1.5;stroke-dasharray:4 4" x="574" y="182" width="70" height="32" rx="8"/>
<g class="dn" style="--d:.85s;--k:#4338ca"><rect x="654" y="62" width="74" height="32" rx="8"/><text x="691" y="83" text-anchor="middle" style="font-size:12.5px">files</text></g>
<g class="dn" style="--d:.85s;--k:#4338ca"><rect x="654" y="182" width="74" height="32" rx="8"/><text x="691" y="203" text-anchor="middle" style="font-size:12.5px">notes</text></g>
<g class="hop" style="--dy:120px"><g class="dn tint" style="--d:.9s;--k:#a16207"><rect x="574" y="62" width="70" height="32" rx="8"/><text x="609" y="83" text-anchor="middle" style="font-size:12.5px">maps</text></g></g>
</svg>
</div>

## The rules that hold it together

| Rule | In a building | In Waypoint |
|---|---|---|
| One door | Contractors come through the front desk, never a side door | Agents and apps call Tower, never a machine |
| The keys stay in the building | Each doorman keeps the keys to their own building | Credentials stay in each machine's Pilot, sealed |
| The desk holds no keys | The front desk can ask a doorman, not open a door | Tower routes calls and holds no credentials |
| A private road | Only my desk can drive to my buildings | A private network (VPN) lets my Tower reach only my machines |
| Closed is shown, not hidden | "The cabin is closed today", not a quiet substitute | An offline machine leaves the list, and its apps answer "maps is on home-server, which is offline" |

## Where it stands

| Part | Status | |
|---|---|---|
| The design | Written down as an architecture decision, proposed Dec 5 | <span class="pill good">decided</span> |
| Pilot: which systems can be connected, connections, sealed keys | Built and tested | <span class="pill good">built</span> |
| Pilot: tools over MCP, sign-in, event outbox, app proxy | Next | <span class="pill warn">next</span> |
| Tower | Not built yet | <span class="pill">later</span> |
| Other machines join, and systems move | After Tower proves itself with one machine behind it | <span class="pill">later</span> |

**Verdict: stop handing agents the keys.** Pilot already kept keys away from agents, but only inside one fence. Waypoint keeps that rule everywhere: one front desk I own, in front of every system I own, on the internet, on my laptop or at home, and each machine's own Pilot holding its keys, joined behind one door by Tower. Next: rewriting Pilot in Rust, and why connections became data.
