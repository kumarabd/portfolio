---
title: The Pi in the kitchen
summary: Agents can reach the cloud but not the machines you actually own. I spent the week making a Raspberry Pi join through one outbound link, with no open port and no key in the agent.
verdict: A Raspberry Pi now joins the door from one flashed card, with no open port and no key in the agent; what is left is the gate in front of the places that already exist.
date: 2026-12-12
---

If you run agents on your own machines, you know the wall. The agent can read a document in someone else's cloud, but it cannot see the files on your laptop, the photos on your home server, or the Pi in the kitchen. To give it that reach you open a port, hand it a key, or copy the data somewhere it can see. Each option trades away the thing that made you keep the machine in the first place.

Waypoint is my answer to that trade. A machine you own should be able to join an agent's world without becoming reachable from the internet, without giving the agent a key, and without moving its data. The [first post](/blog/project-waypoint/a-waypoint-i-hit-during-my-journey) laid out the design: one front desk, **Tower**, and a doorman, **Pilot**, on every machine. This post is the week that design started running.

The test I cared about most was the least server-like machine I own. I added a Raspberry Pi from the Hub (the web and iOS app), typed the Wi-Fi password, flashed the card, and booted it. A new place appeared in the Hub, online; an agent pointed at my Tower could use its tools. No shell, no config file, nothing on the Pi open to the internet.

<div class="stats">
<div><b>2 <small>days</small></b><span>from the design decision to a Pi linked on first boot</span></div>
<div><b>0</b><span>inbound ports on any device</span></div>
<div><b>0</b><span>credentials the agent ever holds</span></div>
<div><b>3</b><span>kinds of place behind one door: cluster, cloud, Pi</span></div>
</div>

## The wall

The first post solved the keys: no agent holds one, and one place manages what is connected. But a machine still has to get into the catalog, and the usual ways each lose something.

| What a place needs | The usual answer | What it costs |
|---|---|---|
| A way in from any network | A tunnel or an open port | The machine becomes reachable, and you maintain the tunnel |
| One set of names | A list per agent, with addresses | Move a service and every agent needs the new address |
| No second copy of the place | A gateway mirrors state and keys | Another thing to secure, and another thing to go stale |
| Honest offline | A hung call or a silent fallback | The agent cannot tell "gone" from "slow", and a substitute lies |
| Adding a machine without a shell | An install and a config file | Only people who already run servers get to join |

The last one is what made the Pi the real test. A server can be configured. A Pi in a kitchen cannot.

## The idea that unlocked it

I kept thinking of a device as an address to connect to. The thing that changed the week was to stop. A device is a link that is open.

Every device dials one outbound connection to Tower and keeps it open. When the link opens, the device says what it serves, by name. When it closes, the device is gone. Nothing connects in. A home router needs no port forwarding; a Pi needs no inbound rule. The open link is liveness, enrollment and routing in one thing.

<div class="diagram">
<div class="cap">One door, three kinds of place <small>Every device dials one link to Tower. The link is its liveness; the desk routes by name and holds no keys.</small></div>
<svg viewBox="0 0 760 420" role="img" aria-label="Agents and apps call Tower, the front door. Tower holds one outbound link to each place: the cluster's server, a cloud device and a Raspberry Pi. Each place runs a Pilot with its own lock on the credentials. A radio signal travels from the Pi to Tower; a request travels from the agents to Tower.">
<path class="de" pathLength="1" style="--d:.4s;--k:#0f766e" d="M160 102 H250"/>
<path class="de" pathLength="1" style="--d:.7s;--k:#4338ca" d="M420 98 H560"/>
<path class="de" pathLength="1" style="--d:.8s;--k:#4338ca" d="M420 208 H560"/>
<path class="de" pathLength="1" style="--d:.9s;--k:#a16207" d="M420 328 H560"/>
<g class="dn solid" style="--d:.1s;--k:#1c1a24"><rect x="20" y="70" width="140" height="64" rx="12"/><use href="#i-bot" x="32" y="82" width="20" height="20" class="ico"/><text x="60" y="98" text-anchor="start">Agents</text><text class="sub" x="60" y="116" text-anchor="start" style="fill:#d8d4e4">one endpoint</text></g>
<g class="dn solid" style="--d:.2s;--k:#0f766e"><rect x="250" y="45" width="170" height="330" rx="18"/><use href="#i-door-open" x="268" y="64" width="26" height="26" class="ico"/><text x="302" y="86" text-anchor="start" style="font-size:17px">Tower</text><text class="sub" x="302" y="104" text-anchor="start" style="fill:#d8f0ec">the front desk</text></g>
<g class="dl" style="--d:.6s"><text class="sub" x="335" y="160" text-anchor="middle" style="fill:#fff">routes by name</text><text class="sub" x="335" y="195" text-anchor="middle" style="fill:#fff">asks each device</text><text class="sub" x="335" y="230" text-anchor="middle" style="fill:#fff">keeps the record</text><text class="sub" x="335" y="265" text-anchor="middle" style="fill:#fff">holds no keys</text><text class="sub" x="335" y="300" text-anchor="middle" style="fill:#fff">knows who is offline</text></g>
<g style="--k:#6b6677"><rect class="box dl" style="--d:.15s" x="540" y="20" width="200" height="380" rx="16"/><text class="tag dl" style="--d:.15s" x="554" y="40">Places you own</text></g>
<g class="dn tint" style="--d:.5s;--k:#4338ca"><rect x="560" y="55" width="160" height="86" rx="12"/><use href="#i-server" x="629" y="62" width="22" height="22" class="ico"/><use href="#i-lock" x="700" y="62" width="14" height="14" class="ico" style="color:#a16207"/><text x="640" y="100" text-anchor="middle">The cluster</text><text class="sub" x="640" y="118" text-anchor="middle">Pilot · keys · engines</text></g>
<g class="dn tint" style="--d:.6s;--k:#4338ca"><rect x="560" y="165" width="160" height="86" rx="12"/><use href="#i-cloud" x="629" y="172" width="22" height="22" class="ico"/><use href="#i-lock" x="700" y="172" width="14" height="14" class="ico" style="color:#a16207"/><text x="640" y="210" text-anchor="middle">Cloud device</text><text class="sub" x="640" y="228" text-anchor="middle">Pilot · its own data</text></g>
<g class="dn tint" style="--d:.7s;--k:#a16207"><rect x="560" y="285" width="160" height="86" rx="12"/><use href="#i-raspberrypi" x="628" y="292" width="24" height="24" class="ico fill" style="color:#a16207"/><use href="#i-lock" x="700" y="292" width="14" height="14" class="ico" style="color:#a16207"/><text x="640" y="330" text-anchor="middle">Raspberry Pi</text><text class="sub" x="640" y="348" text-anchor="middle">Pilot · its own database</text></g>
<use href="#i-unplug" x="558" y="380" width="14" height="14" class="ico" style="color:#6b6677"/><text class="sub" x="578" y="391" text-anchor="start">no inbound ports</text>
<circle class="ring" cx="707" cy="299" r="13" style="--k:#a16207;--d:1.4s"/>
<g class="pki" style="--k:#0f766e"><use href="#i-send" x="-8" y="-8" width="16" height="16" class="ico"/><animateMotion dur="4s" begin="0s" repeatCount="indefinite" path="M160 102 H250"/></g>
<g class="pki" style="--k:#a16207"><use href="#i-radio" x="-8" y="-8" width="16" height="16" class="ico"/><animateMotion dur="4s" begin="-2s" repeatCount="indefinite" path="M560 328 H420"/></g>
</svg>
</div>

Tower routes by the names on the link, not by an address. A tool call, an app request and a sign-in all arrive at Tower and leave over the link of the device that owns the name. If the link drops, the name leaves the catalog and the app route answers with the device's name and the fact that it is offline. No fallback. A quiet substitute is a lie.

## The desk with no keys

The part I like most: **Tower holds no keys.** Not one. It keeps the names a device declared, in memory, while the link is open. It asks the device for its tool list when an agent asks, and for a connection's status when the Hub shows it. Its only stored data is the event log. The thing agents trust is a router, not a vault.

That is also why the desk does not go stale. A device is the source of truth for what it serves; Tower knows where the name is, not what the answer is.

## A contract small enough for a Pi

The contract is small enough to fit on a Pi: one origin that serves its tools, its catalog, its services and icons, its connections and sign-in, its engines' app APIs, and health. It dials the link and serves every request Tower sends over it. Anything that does that is a device. That is why the cluster, a cloud box and a Pi are the same thing to Tower, and why a new kind of place does not change the door.

Pilot was rewritten in Rust rather than ported. That was the right call for this: an independent system with no old shape to preserve, and nothing migrated from the running one.

## The Pi was the fun part

Adding one from the Hub asks for the board and the Wi-Fi. The workflow mints a one-time key, writes the key and the device's name into the image, and fills in the Wi-Fi before streaming it. Flash it and boot it: the first boot joins the private network, starts Pilot, links to Tower, and blanks the key. The first boot is the install.

<div class="diagram">
<div class="cap">From the Hub to a linked device <small>The key and the name are written into the image. First boot joins the network and blanks the key; nothing is typed on the Pi.</small></div>
<svg viewBox="0 0 760 260" role="img" aria-label="Four steps: the Hub adds a Raspberry Pi and asks for Wi-Fi; the image is personalized with a one-time key and the device's name; first boot joins the private network and starts Pilot; the device links to Tower and appears online with its names declared.">
<path class="de" pathLength="1" style="--d:.4s;--k:#4338ca" d="M180 115 H215"/>
<path class="de" pathLength="1" style="--d:.6s;--k:#a16207" d="M375 115 H410"/>
<path class="de" pathLength="1" style="--d:.8s;--k:#0f766e" d="M580 115 H615"/>
<g class="dn tint" style="--d:.1s;--k:#4338ca"><rect x="20" y="60" width="160" height="110" rx="12"/><use href="#i-app-window" x="90" y="72" width="20" height="20" class="ico"/><text x="100" y="108" text-anchor="middle">Hub</text><text class="sub" x="100" y="126" text-anchor="middle">add a device</text><text class="sub" x="100" y="142" text-anchor="middle">choose Wi-Fi</text></g>
<g class="dn tint" style="--d:.25s;--k:#a16207"><rect x="215" y="60" width="160" height="110" rx="12"/><use href="#i-memory-stick" x="285" y="72" width="20" height="20" class="ico"/><text x="295" y="108" text-anchor="middle">Image</text><text class="sub" x="295" y="126" text-anchor="middle">one-time key + name</text><text class="sub" x="295" y="142" text-anchor="middle">written in</text></g>
<g class="dn tint" style="--d:.4s;--k:#0f766e"><rect x="410" y="60" width="170" height="110" rx="12"/><use href="#i-raspberrypi" x="485" y="72" width="20" height="20" class="ico fill" style="color:#0f766e"/><text x="495" y="108" text-anchor="middle">First boot</text><text class="sub" x="495" y="126" text-anchor="middle">join the private network</text><text class="sub" x="495" y="142" text-anchor="middle">start Pilot · blank the key</text></g>
<g class="dn solid" style="--d:.55s;--k:#1c1a24"><rect x="615" y="60" width="125" height="110" rx="12"/><use href="#i-door-open" x="667" y="72" width="20" height="20" class="ico"/><text x="677" y="108" text-anchor="middle">Linked</text><text class="sub" x="677" y="126" text-anchor="middle" style="fill:#d8d4e4">online</text><text class="sub" x="677" y="142" text-anchor="middle" style="fill:#d8d4e4">names declared</text></g>
<g class="pki" style="--k:#a16207"><use href="#i-key" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="4.5s" begin="0s" repeatCount="indefinite" path="M180 115 H215"/></g>
<g class="pki" style="--k:#a16207"><use href="#i-memory-stick" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="4.5s" begin="-1.5s" repeatCount="indefinite" path="M375 115 H410"/></g>
<g class="pki" style="--k:#0f766e"><use href="#i-check" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="4.5s" begin="-3s" repeatCount="indefinite" path="M580 115 H615"/></g>
</svg>
</div>

The key is single-use and dies within a day, so a leaked image enrols one device, once. The Hub names the device before it boots, so Tower can show it waiting for its first link. The record starts before the hardware does.

## What surprised me

I expected routing to be the hard part. The record turned out to matter just as much. Tower keeps every device's state: waiting for its first boot, online while the link is open, offline with the last time it was seen, expired if the key ran out before it linked. The Hub lists devices above services. Choosing one narrows the list to what runs there. Every place but the original can be removed, and removing it cuts its tools.

Connections became data, as the first post promised. A service is a row: name, address, how it signs in. Registering a service connects nothing; it stays disconnected until the person signs in. The credentials are sealed at rest and never leave the device. Adding a service is not the same as granting access.

The event log completes the record. An engine holds a notice until Pilot has it; Pilot holds it in an outbox until Tower commits it to the log; each consumer reads at its own cursor. The desk's job ends at the record. Who an event is for is the consumer's business.

## What the tests caught

The parts I was most afraid to hand-wave are tested. Thirty-six tests cover the workspace; these are the ones that matter to the story:

| Behaviour | Where | |
|---|---|---|
| An agent uses every device through one endpoint | Tower, Pilot | <span class="pill good">tested</span> |
| A second device claiming a linked id is refused | Tower | <span class="pill good">tested</span> |
| A device relinks when its Tower goes silent and another takes its address | Tower, Pilot | <span class="pill good">tested</span> |
| Notices leave the outbox only once the log commits them | Tower, Pilot | <span class="pill good">tested</span> |
| Every call is logged with its caller; notice tools stay hidden | Pilot | <span class="pill good">tested</span> |
| An unreachable service says why | Pilot | <span class="pill good">tested</span> |

## What this leaves open

| Part | Status | |
|---|---|---|
| Tower: one door, name routing, the event log | Built and running on my cluster | <span class="pill good">built</span> |
| Pilot in Rust: tools, connections, sealed keys, event outbox | Built and tested | <span class="pill good">built</span> |
| The cluster, a cloud device, a Raspberry Pi | All three run; a Pi linked on first boot | <span class="pill good">built</span> |
| The device record and the Hub | Waiting, online, offline, expired; add and remove | <span class="pill good">built</span> |
| Approvals and allowlists | The door records every action; the gate is not built | <span class="pill warn">next</span> |
| Services installed on a Pi | The Pi runs Pilot and nothing else for now | <span class="pill">later</span> |
| Pilot apps for iPhone and Mac | The contract is there; the packaging is not | <span class="pill">later</span> |

The limits are written down, not hidden. One Tower replica holds every link in process. One connection per device carries all of its traffic. A second device offering the same name is refused, not balanced. A device is still trusted to describe its own tools; pinning a definition for approval is later. And enrollment is the network: whatever can reach a Tower may link as one of its devices. The private network is the gate today.

**The front desk is real, and the cool part is how little it asks of a place.** One outbound link, one name, no open port, no key in the agent. A Pi in a kitchen joins as naturally as a server in a rack. If you run agents at home, that is the difference between an agent that can only talk to the cloud and one that can touch the things you actually own, while every action lands in one record. The remaining gap is not another place. It is the gate in front of the places that already exist.
