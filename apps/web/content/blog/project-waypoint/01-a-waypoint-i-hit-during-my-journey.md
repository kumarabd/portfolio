---
title: A 'waypoint' that I hit during my journey
summary: Agents reach the world by carrying keys, with no one place to manage what they connect to. Why I started Waypoint, and the system I want instead.
verdict: One front door I own, in front of every machine I own, with each machine's Pilot holding its keys: the design is settled, Pilot's core is built, and Tower is next.
date: 2026-12-05
---

Say you hire a contractor to work across your house, your office and your cabin. The usual way is to hand them a ring of keys. They keep copies. If they get confused, they open the wrong door, or leave the keys somewhere they shouldn't. A well-run building does it differently: the contractor asks the **front desk**, and each building's own **doorman** opens the door. The contractor never touches a key.

That is the agent problem exactly. Every agent today reaches the world by carrying its own keys, and nothing in one place manages what it connects to. Waypoint is the front desk and the doormen for agents, set up for my own buildings.

<div class="diagram">
<div class="cap">Waypoint as a whole <small>Apps and agents only ever see Tower. Tower knows which machine serves which tool and passes each call over a private network to that machine, where its Pilot holds the keys. The moving icons are a tool call to my laptop and an app request to the cloud.</small></div>
<svg viewBox="0 0 760 420" role="img" aria-label="Apps and remote agents pass the router; agents running next to Tower go straight to it. Tower routes each call over a private network to a machine: my cloud, my laptop, or any machine I own. Each machine runs its own Pilot, with a lock on its keys.">
<path class="de" pathLength="1" style="--d:.25s" d="M150 76 C168 76 168 105 185 105"/>
<path class="de" pathLength="1" style="--d:.3s" d="M150 156 C168 156 168 135 185 135"/>
<path class="de" pathLength="1" style="--d:.45s;--k:#0f766e" d="M300 120 H335"/>
<path class="de" pathLength="1" style="--d:.45s;--k:#0f766e" d="M150 316 H335"/>
<path class="de" pathLength="1" style="--d:1s;--k:#4338ca" d="M515 104 H560"/>
<path class="de" pathLength="1" style="--d:1.1s;--k:#4338ca" d="M515 218 H560"/>
<path class="de dash" style="--d:1.2s;--k:#4338ca" d="M515 320 H560"/>
<g class="dn" style="--d:.1s"><rect x="20" y="50" width="130" height="52" rx="12"/><use href="#i-app-window" x="32" y="62" width="14" height="14" class="ico"/><text x="54" y="73" text-anchor="start">Apps</text><text class="sub" x="54" y="90" text-anchor="start">web · iOS</text></g>
<g class="dn" style="--d:.15s"><rect x="20" y="130" width="130" height="52" rx="12"/><use href="#i-bot" x="32" y="142" width="14" height="14" class="ico"/><text x="54" y="153" text-anchor="start" style="font-size:12.5px">Remote agents</text><text class="sub" x="54" y="170" text-anchor="start">on a laptop</text></g>
<g class="dn solid" style="--d:.2s"><rect x="20" y="290" width="130" height="52" rx="12"/><use href="#i-bot" x="32" y="302" width="14" height="14" class="ico"/><text x="54" y="313" text-anchor="start">Agents</text><text class="sub" x="54" y="330" text-anchor="start" style="fill:#d8d4e4">beside Tower</text></g>
<g class="dn tint" style="--d:.3s;--k:#6b6677"><rect x="185" y="80" width="115" height="80" rx="12"/><use href="#i-badge-check" x="197" y="92" width="14" height="14" class="ico"/><text x="242" y="110" text-anchor="middle">Router</text><text class="sub" x="242" y="128" text-anchor="middle">badge check</text><text class="sub" x="242" y="144" text-anchor="middle">who are you?</text></g>
<g class="dn solid" style="--d:.5s;--k:#0f766e"><rect x="335" y="50" width="180" height="300" rx="18"/><use href="#i-door-open" x="352" y="68" width="24" height="24" class="ico"/><text x="425" y="84" text-anchor="middle" style="font-size:17px">Tower</text><text class="sub" x="425" y="104" text-anchor="middle" style="fill:#d8f0ec">the front desk</text></g>
<g class="dl" style="--d:.7s"><path d="M355 124 H495" style="stroke:#d8f0ec;stroke-opacity:.35;fill:none"/><text class="sub" x="425" y="156" text-anchor="middle" style="fill:#fff">one list of every tool</text><text class="sub" x="425" y="196" text-anchor="middle" style="fill:#fff">knows which building has it</text><text class="sub" x="425" y="236" text-anchor="middle" style="fill:#fff">keeps the event log</text><text class="sub" x="425" y="276" text-anchor="middle" style="fill:#fff">shows who is offline</text><text class="sub" x="425" y="316" text-anchor="middle" style="fill:#fff">holds no keys</text></g>
<g style="--k:#4338ca"><rect class="box dl" style="--d:.8s" x="545" y="20" width="200" height="380" rx="16"/><use href="#i-route" x="559" y="30" width="12" height="12" class="ico" style="color:#4338ca"/><text class="tag dl" style="--d:.8s" x="577" y="42">Private road · VPN</text></g>
<g class="dn tint" style="--d:.95s;--k:#4338ca"><rect x="560" y="56" width="170" height="96" rx="12"/><use href="#i-cloud" x="574" y="66" width="14" height="14" class="ico"/><use href="#i-lock" x="704" y="64" width="12" height="12" class="ico" style="color:#a16207"/><text x="645" y="78" text-anchor="middle">Cloud</text><text class="sub" x="645" y="94" text-anchor="middle">a server I run</text><rect x="574" y="104" width="142" height="22" rx="6" style="fill:#4338ca;stroke:none"/><text x="645" y="120" text-anchor="middle" style="fill:#fff;font-size:12px">Pilot · holds keys</text><text class="sub" x="645" y="142" text-anchor="middle">engines · database · storage</text></g>
<g class="dn tint" style="--d:1.05s;--k:#4338ca"><rect x="560" y="170" width="170" height="96" rx="12"/><use href="#i-laptop" x="574" y="180" width="14" height="14" class="ico"/><use href="#i-lock" x="704" y="178" width="12" height="12" class="ico" style="color:#a16207"/><text x="645" y="192" text-anchor="middle">My laptop</text><text class="sub" x="645" y="208" text-anchor="middle">local</text><rect x="574" y="218" width="142" height="22" rx="6" style="fill:#4338ca;stroke:none"/><text x="645" y="234" text-anchor="middle" style="fill:#fff;font-size:12px">Pilot · holds keys</text><text class="sub" x="645" y="256" text-anchor="middle">files · local apps</text></g>
<g class="dn" style="--d:1.15s;--k:#4338ca"><rect x="560" y="290" width="170" height="60" rx="12" stroke-dasharray="5 4"/><use href="#i-server" x="574" y="300" width="14" height="14" class="ico"/><use href="#i-lock" x="704" y="296" width="12" height="12" class="ico" style="color:#a16207"/><text x="645" y="315" text-anchor="middle">Any machine</text><text class="sub" x="645" y="333" text-anchor="middle">any machine I own</text></g>
<g class="pki" style="--k:#a16207"><use href="#i-send" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="5s" begin="0s" repeatCount="indefinite" path="M150 156 C168 156 168 135 185 135 L300 120 H335 L425 218 H560 L645 218"/></g>
<g class="pki" style="--k:#4338ca"><use href="#i-app-window" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="5s" begin="-2.5s" repeatCount="indefinite" path="M150 76 C168 76 168 105 185 105 L300 120 H335 L425 104 H560 L645 104"/></g>
</svg>
</div>

<div class="stats">
<div><b>No keys</b><span>The agent never holds a password, token or API key.</span></div>
<div><b>One door</b><span>Every system is reached through the same front desk, so connections are managed in one place.</span></div>
<div><b>Any machine</b><span>My laptop, my phone, my home server and my cloud all join the same way.</span></div>
</div>

## Why agents carry keys

Two things are broken at once.

| | The problem | What it costs |
|---|---|---|
| **1** | **No one place manages connections.** Each agent keeps its own list of tool servers, and a system on my laptop or home server is not reachable unless I expose it | Every new agent repeats the setup, and nothing shows what is connected to what |
| **2** | **Agents hold the keys.** Even behind MCP, credentials live in each agent's setup: keys in config files, tokens stored by each client. An agent that misbehaves can read them and reuse them somewhere else | A confused or compromised agent leaks keys into logs, memory or the wrong task |

<div class="diagram">
<div class="cap">Today: every agent carries its own keyring <small>Each agent wires itself to each system, wherever it lives, and holds a key for every connection (the amber keys). Nothing manages these in one place, and when an agent misbehaves, its keys go with it.</small></div>
<svg viewBox="0 0 760 310" role="img" aria-label="Two agents each connect directly to services on the internet, on my laptop and on my home server, holding a key for every connection. One agent's key leaks into logs, memory or another task.">
<path class="de" pathLength="1" style="--d:.5s;--k:#4338ca" d="M170 85 C320 85 320 66 470 66"/>
<path class="de" pathLength="1" style="--d:.55s;--k:#4338ca" d="M170 95 C320 95 320 148 470 148"/>
<path class="de" pathLength="1" style="--d:.6s;--k:#4338ca" d="M170 105 C320 105 320 228 470 228"/>
<path class="de" pathLength="1" style="--d:.65s;--k:#4338ca" d="M170 185 C320 185 320 74 470 74"/>
<path class="de" pathLength="1" style="--d:.7s;--k:#4338ca" d="M170 195 C320 195 320 156 470 156"/>
<path class="de" pathLength="1" style="--d:.75s;--k:#4338ca" d="M170 205 C320 205 320 236 470 236"/>
<use href="#i-key" x="314" y="70" width="12" height="12" class="ico" style="color:#a16207"/>
<use href="#i-key" x="314" y="115" width="12" height="12" class="ico" style="color:#a16207"/>
<use href="#i-key" x="314" y="160" width="12" height="12" class="ico" style="color:#a16207"/>
<use href="#i-key" x="314" y="124" width="12" height="12" class="ico" style="color:#a16207"/>
<use href="#i-key" x="314" y="169" width="12" height="12" class="ico" style="color:#a16207"/>
<use href="#i-key" x="314" y="214" width="12" height="12" class="ico" style="color:#a16207"/>
<g class="dn solid" style="--d:.1s"><rect x="20" y="60" width="150" height="70" rx="12"/><use href="#i-bot" x="34" y="74" width="18" height="18" class="ico"/><text x="60" y="90" text-anchor="start">My agent</text><text class="sub" x="60" y="108" text-anchor="start" style="fill:#d8d4e4">holds 3 keys</text></g>
<g class="dn solid" style="--d:.15s"><rect x="20" y="160" width="150" height="70" rx="12"/><use href="#i-bot" x="34" y="174" width="18" height="18" class="ico"/><text x="60" y="190" text-anchor="start">Another agent</text><text class="sub" x="60" y="208" text-anchor="start" style="fill:#d8d4e4">its own copies</text></g>
<g style="--k:#4338ca"><rect class="box dl" style="--d:.2s" x="470" y="20" width="270" height="82" rx="14"/><text class="tag dl" style="--d:.2s" x="484" y="40">The internet</text></g>
<g class="dn tint" style="--d:.3s;--k:#4338ca"><rect x="484" y="54" width="74" height="30" rx="8"/><use href="#i-gmail" x="491" y="62" width="13" height="13" class="ico fill"/><text x="510" y="74" text-anchor="start" style="font-size:12.5px">Gmail</text></g>
<g class="dn tint" style="--d:.32s;--k:#4338ca"><rect x="568" y="54" width="74" height="30" rx="8"/><use href="#i-notion" x="575" y="62" width="13" height="13" class="ico fill"/><text x="594" y="74" text-anchor="start" style="font-size:12.5px">Notion</text></g>
<g class="dn tint" style="--d:.34s;--k:#4338ca"><rect x="652" y="54" width="74" height="30" rx="8"/><use href="#i-github" x="659" y="62" width="13" height="13" class="ico fill"/><text x="678" y="74" text-anchor="start" style="font-size:12.5px">GitHub</text></g>
<g style="--k:#0f766e"><rect class="box dl" style="--d:.25s" x="470" y="112" width="270" height="72" rx="14"/><use href="#i-laptop" x="484" y="119" width="14" height="14" class="ico" style="color:#0f766e"/><text class="tag dl" style="--d:.25s" x="504" y="131">My laptop</text></g>
<g class="dn tint" style="--d:.36s;--k:#0f766e"><rect x="484" y="142" width="74" height="30" rx="8"/><use href="#i-file-text" x="492" y="150" width="12" height="12" class="ico"/><text x="510" y="162" text-anchor="start" style="font-size:12.5px">Files</text></g>
<g class="dn tint" style="--d:.38s;--k:#0f766e"><rect x="568" y="142" width="90" height="30" rx="8"/><use href="#i-database" x="576" y="150" width="12" height="12" class="ico"/><text x="594" y="162" text-anchor="start" style="font-size:12.5px">Local DB</text></g>
<g style="--k:#6b6677"><rect class="box dl" style="--d:.3s" x="470" y="194" width="270" height="72" rx="14"/><use href="#i-server" x="484" y="201" width="14" height="14" class="ico" style="color:#6b6677"/><text class="tag dl" style="--d:.3s" x="504" y="213">My home server</text></g>
<g class="dn tint" style="--d:.4s;--k:#6b6677"><rect x="484" y="224" width="120" height="30" rx="8"/><use href="#i-image" x="492" y="232" width="12" height="12" class="ico"/><text x="510" y="244" text-anchor="start" style="font-size:12.5px">Photo library</text></g>
<path class="de dash" style="--d:1.4s;--k:#be185d" d="M95 230 C95 268 150 286 210 286"/>
<g class="dn bad" style="--d:1.5s"><rect x="210" y="268" width="220" height="36" rx="10"/><text x="320" y="290" text-anchor="middle" style="font-size:12.5px">logs · memory · another task</text></g>
<circle class="ring" cx="320" cy="286" r="26" style="--k:#be185d;--d:1.8s"/>
<g class="pki" style="--k:#be185d"><use href="#i-key" x="-6" y="-6" width="12" height="12" class="ico"/><animateMotion dur="4s" begin="0s" repeatCount="indefinite" path="M95 230 C95 268 150 286 210 286"/></g>
</svg>
</div>

## The first answer, and the wall

I solved the second part once already, with the first version of Pilot: one hub that holds every login, so no agent ever does. It worked, but only inside one room: my computer. The first part, reaching systems wherever they live, it could not do.

<div class="diagram">
<div class="cap">Pilot: keys held, but only inside one fence <small>Pilot and every engine live inside one computer and share one database. A machine outside it has no way in, and the only security is the fence.</small></div>
<svg viewBox="0 0 760 300" role="img" aria-label="Agents, Pilot and four engines all sit inside one computer and share one database. Pilot holds the keys. My laptop and my home server cannot join.">
<g style="--k:#6b6677"><rect class="box dl" style="--d:.1s" x="20" y="20" width="470" height="262" rx="16"/><use href="#i-cpu" x="34" y="26" width="13" height="13" class="ico" style="color:#6b6677"/><text class="tag dl" style="--d:.1s" x="54" y="38">My computer</text></g>
<path class="de" pathLength="1" style="--d:.3s" d="M160 92 H190"/>
<path class="de" pathLength="1" style="--d:.45s;--k:#4338ca" d="M320 92 C335 92 335 71 350 71"/>
<path class="de" pathLength="1" style="--d:.5s;--k:#4338ca" d="M320 92 C335 92 335 107 350 107"/>
<path class="de" pathLength="1" style="--d:.55s;--k:#4338ca" d="M320 92 C335 92 335 143 350 143"/>
<path class="de" pathLength="1" style="--d:.6s;--k:#4338ca" d="M320 92 C335 92 335 179 350 179"/>
<path class="de" pathLength="1" style="--d:.85s;--k:#be185d" d="M255 120 V214"/>
<path class="de" pathLength="1" style="--d:.9s;--k:#be185d" d="M410 194 V214"/>
<g class="dn solid" style="--d:.2s"><rect x="40" y="64" width="120" height="56" rx="12"/><use href="#i-bot" x="52" y="78" width="16" height="16" class="ico"/><text x="74" y="92" text-anchor="start">Agents</text><text class="sub" x="74" y="108" text-anchor="start" style="fill:#d8d4e4">no keys</text></g>
<g class="dn tint" style="--d:.35s;--k:#0f766e"><rect x="190" y="64" width="130" height="56" rx="12"/><use href="#i-lock" x="202" y="78" width="16" height="16" class="ico"/><text x="224" y="92" text-anchor="start">Pilot</text><text class="sub" x="224" y="108" text-anchor="start">holds every key</text></g>
<g class="dn tint" style="--d:.5s;--k:#4338ca"><rect x="350" y="56" width="120" height="30" rx="9"/><use href="#i-map-pin" x="358" y="64" width="12" height="12" class="ico"/><text x="376" y="76" text-anchor="start" style="font-size:12.5px">maps</text></g>
<g class="dn tint" style="--d:.55s;--k:#4338ca"><rect x="350" y="92" width="120" height="30" rx="9"/><use href="#i-file-text" x="358" y="100" width="12" height="12" class="ico"/><text x="376" y="112" text-anchor="start" style="font-size:12.5px">files</text></g>
<g class="dn tint" style="--d:.6s;--k:#4338ca"><rect x="350" y="128" width="120" height="30" rx="9"/><use href="#i-file-text" x="358" y="136" width="12" height="12" class="ico"/><text x="376" y="148" text-anchor="start" style="font-size:12.5px">notes</text></g>
<g class="dn tint" style="--d:.65s;--k:#4338ca"><rect x="350" y="164" width="120" height="30" rx="9"/><use href="#i-calendar" x="358" y="172" width="12" height="12" class="ico"/><text x="376" y="184" text-anchor="start" style="font-size:12.5px">calendar · mail</text></g>
<g class="dn tint" style="--d:.95s;--k:#be185d"><rect x="40" y="214" width="430" height="44" rx="10"/><use href="#i-database" x="48" y="222" width="14" height="14" class="ico"/><text x="68" y="235" text-anchor="start">One database</text><text class="sub" x="68" y="252" text-anchor="start">Pilot · every engine</text></g>
<use href="#i-shield" x="34" y="262" width="12" height="12" class="ico" style="color:#6b6677"/><text class="sub dl" style="--d:1.2s" x="54" y="272" text-anchor="start">Trust is this fence. Nothing checks who calls.</text>
<g class="dn" style="--d:1.1s;--k:#4338ca"><rect x="570" y="70" width="170" height="70" rx="12" stroke-dasharray="5 4"/><use href="#i-laptop" x="584" y="84" width="14" height="14" class="ico"/><text x="604" y="100" text-anchor="start">My laptop</text><text class="sub" x="604" y="118" text-anchor="start">local files · local apps</text></g>
<g class="dn bad" style="--d:1.2s"><rect x="570" y="180" width="170" height="70" rx="12"/><use href="#i-server" x="584" y="194" width="14" height="14" class="ico"/><text x="604" y="210" text-anchor="start">My home server</text><text class="sub" x="604" y="228" text-anchor="start">no way to join</text></g>
<path class="de dash" style="--d:1.3s;--k:#be185d" d="M470 105 H570"/>
<use href="#i-x" x="482" y="97" width="16" height="16" class="ico" style="color:#be185d"/>
<circle class="ring" cx="490" cy="105" r="19" style="--k:#be185d;--d:1.6s"/>

</svg>
</div>

The wall was structural: Pilot and every engine assumed one computer. A second machine could not join, and the only thing standing between a bad caller and a key was the fence.

## The front desk and the doormen

The contractor only ever talks to the front desk. The desk knows which building has what, and only the desk can drive the private road to my buildings. Inside each one, its own doorman, Pilot, holds its keys. That is the picture at the top of this post.

| In a building | In Waypoint | What it does |
|---|---|---|
| Contractor | Agent or app | Asks for a job to be done, never holds a key |
| Front desk | **Tower** | Joins every machine's Pilot behind one door, and passes each request to the right one |
| Building | Machine I own: my laptop, my home server, my cloud | Where the systems and their data actually live |
| Doorman | **Pilot** | Lives on one machine, turns its systems into tools, holds their keys |
| Keys | Credentials: tokens, API keys, sign-ins | Stay with the doorman, sealed |
| Badge check at the entrance | Router | Checks who you are before you reach the desk |
| Private road | A private network (VPN) | Only my front desk can drive to my buildings |

| Rule | In a building | In Waypoint |
|---|---|---|
| One door | Contractors come through the front desk, never a side door | Agents and apps call Tower, never a machine |
| The keys stay in the building | Each doorman keeps the keys to their own building | Credentials stay in each machine's Pilot, sealed |
| The desk holds no keys | The front desk can ask a doorman, not open a door | Tower routes calls and holds no credentials |
| A private road | Only my desk can drive to my buildings | A private network (VPN) lets my Tower reach only my machines |
| Closed is shown, not hidden | "The cabin is closed today", not a quiet substitute | An offline machine leaves the list, and its apps answer "maps is on my home server, which is offline" |

If a system moves from the cloud to a home server, the contractor still asks for "the records". Only the front desk's directory changes; the agent's tool names stay the same. That is the point of putting one desk in front of every building.

## What the design leaves open

| Part | Status | |
|---|---|---|
| The design | Written down as an architecture decision, proposed Dec 5 | <span class="pill good">decided</span> |
| Pilot: which systems can be connected, connections, sealed keys | Built and tested | <span class="pill good">built</span> |
| Pilot: tools over MCP, sign-in, event outbox, app proxy | Next | <span class="pill warn">next</span> |
| Tower | Not built yet | <span class="pill">later</span> |
| Other machines join, and systems move | After Tower proves itself with one machine behind it | <span class="pill">later</span> |

**Stop handing agents the keys.** Pilot already kept keys away from agents, but only inside one fence. Waypoint keeps that rule everywhere: one front desk I own, in front of every system I own, on the internet, on my laptop or at home, and each machine's own Pilot holding its keys, joined behind one door by Tower. Next: rewriting Pilot in Rust, and why connections became data.
