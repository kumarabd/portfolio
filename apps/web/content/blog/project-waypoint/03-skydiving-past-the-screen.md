---
title: Skydiving past the screen
summary: Skydive lets one agent drive one screen. Most of what you own has no screen, and the screen is the riskiest way in. Waypoint turns what each device can do into tools any agent can call, and checks every call first.
verdict: Skydive gives one agent your screen; Waypoint gives every agent exactly the tools you allow, on everything you own, with every call checked first. The core runs today; phones, approvals and streams are designed here, not built.
date: 2026-12-19
---

On December 14 OpenAI shipped [Skydive](https://openai.com/index/meet-skydive/). An agent drives your Mac by watching the screen and clicking, while you are still talking. Within a week people had built a phone remote for it, an Android port, and [Freefall](https://github.com/walidboulanouar/freefall), an open-source version with more than 30,000 stars.

It is impressive, and it is one device. Clicking pixels is also the slowest, riskiest way into that device: a button is a picture of an action, and the agent guesses where it is. Most of what I own has no picture at all. The lights, the front door, the drone, and the phone in the car mount that the driver should not be looking at.

Your devices already know how to do things. Waypoint turns those capabilities into tools an agent can call. A daemon on each device, **Pilot**, publishes them and keeps the device's keys. One layer, **Tower**, gathers them into one catalog and checks every call. ChatGPT, Claude or Gemini call the tool: never the device, never the key. It is not a tunnel to your machines, only a list of specific things an agent may do on them.

<div class="diagram">
<div class="cap">Every device's tools, behind one checked door <small>Each device's Pilot publishes what it can do as tools. An agent calls them through Tower in any medium, and Tower checks every call before it reaches the device. Live video runs direct, outside Tower.</small></div>
<svg viewBox="0 0 760 430" role="img" aria-label="On the left, a person asks in any medium: voice, text, or a switch, glance or gesture. Each request goes to Tower, which checks who is asking, whether that agent may use the tool and whether you approved it, keeps the key on the device and records the call. Tower routes it to one of five Pilots, each publishing its device's tools: messages and maps on a phone, notes and calendar on a laptop, lights and the door lock on a home hub, print status and pause on a 3D printer, takeoff and the camera on a drone. Each Pilot holds its own keys. A request travels from the voice chip through Tower to the phone, and a result travels back. A dashed line runs directly from the drone to the person, outside Tower: a live video stream over WebRTC.">
<path class="de" pathLength="1" style="--d:.35s;--k:#0f766e" d="M158 80 C205 80 205 160 250 160"/>
<path class="de" pathLength="1" style="--d:.4s;--k:#0f766e" d="M158 140 C205 140 205 180 250 180"/>
<path class="de" pathLength="1" style="--d:.45s;--k:#0f766e" d="M158 200 C205 200 205 200 250 200"/>
<path class="de" pathLength="1" style="--d:.8s;--k:#4338ca" d="M410 68 H505"/>
<path class="de" pathLength="1" style="--d:.85s;--k:#4338ca" d="M410 136 H505"/>
<path class="de" pathLength="1" style="--d:.9s;--k:#4338ca" d="M410 204 H505"/>
<path class="de" pathLength="1" style="--d:.95s;--k:#4338ca" d="M410 272 H505"/>
<path class="de" pathLength="1" style="--d:1s;--k:#4338ca" d="M410 340 H505"/>
<g style="--k:#6b6677"><rect class="box dl" style="--d:.1s" x="20" y="40" width="150" height="200" rx="14"/><text class="tag dl" style="--d:.1s" x="32" y="34">You, any medium</text></g>
<g class="dn tint" style="--d:.2s;--k:#0f766e"><rect x="32" y="60" width="126" height="40" rx="10"/><use href="#i-mic" x="42" y="72" width="16" height="16" class="ico"/><text x="66" y="85" text-anchor="start" style="font-size:13px">Voice</text></g>
<g class="dn tint" style="--d:.25s;--k:#0f766e"><rect x="32" y="120" width="126" height="40" rx="10"/><use href="#i-message-square" x="42" y="132" width="16" height="16" class="ico"/><text x="66" y="145" text-anchor="start" style="font-size:13px">Text</text></g>
<g class="dn tint" style="--d:.3s;--k:#0f766e"><rect x="32" y="180" width="126" height="40" rx="10"/><use href="#i-hand" x="42" y="192" width="16" height="16" class="ico"/><text x="66" y="198" text-anchor="start" style="font-size:12px">Switch · glance</text><text class="sub" x="66" y="212" text-anchor="start" style="font-size:10.5px">or a gesture</text></g>
<g class="dn solid" style="--d:.5s;--k:#0f766e"><rect x="250" y="40" width="160" height="320" rx="18"/><use href="#i-door-open" x="266" y="58" width="24" height="24" class="ico"/><text x="298" y="76" text-anchor="start" style="font-size:17px">Tower</text><text class="sub" x="298" y="93" text-anchor="start" style="fill:#d8f0ec">the front door</text></g>
<g class="dl" style="--d:.7s"><text class="sub" x="330" y="140" text-anchor="middle" style="fill:#fff">who is asking?</text><text class="sub" x="330" y="180" text-anchor="middle" style="fill:#fff">may it use this tool?</text><text class="sub" x="330" y="220" text-anchor="middle" style="fill:#fff">did you approve it?</text><text class="sub" x="330" y="260" text-anchor="middle" style="fill:#fff">key stays on device</text><text class="sub" x="330" y="300" text-anchor="middle" style="fill:#fff">every call recorded</text></g>
<g style="--k:#4338ca"><rect class="box dl" style="--d:.6s" x="490" y="20" width="255" height="366" rx="16"/><text class="tag dl" style="--d:.6s" x="504" y="34">A Pilot on each device</text></g>
<g class="dn tint" style="--d:.85s;--k:#4338ca"><rect x="505" y="42" width="225" height="52" rx="12"/><use href="#i-smartphone" x="517" y="52" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="50" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="65" text-anchor="start">Phone</text><text class="sub" x="541" y="83" text-anchor="start">messages.read · maps.navigate</text></g>
<g class="dn tint" style="--d:.9s;--k:#4338ca"><rect x="505" y="110" width="225" height="52" rx="12"/><use href="#i-laptop" x="517" y="120" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="118" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="133" text-anchor="start">Laptop</text><text class="sub" x="541" y="151" text-anchor="start">notes.search · calendar.add</text></g>
<g class="dn tint" style="--d:.95s;--k:#4338ca"><rect x="505" y="178" width="225" height="52" rx="12"/><use href="#i-house" x="517" y="188" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="186" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="201" text-anchor="start">Home hub</text><text class="sub" x="541" y="219" text-anchor="start">lights.set · lock.unlock</text></g>
<g class="dn tint" style="--d:1s;--k:#4338ca"><rect x="505" y="246" width="225" height="52" rx="12"/><use href="#i-printer" x="517" y="256" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="254" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="269" text-anchor="start">3D printer</text><text class="sub" x="541" y="287" text-anchor="start">print.status · print.pause</text></g>
<g class="dn tint" style="--d:1.05s;--k:#a16207"><rect x="505" y="314" width="225" height="52" rx="12"/><use href="#i-drone" x="517" y="324" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="322" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="337" text-anchor="start">Drone</text><text class="sub" x="541" y="355" text-anchor="start">drone.takeoff · camera.live</text></g>
<path class="de dash" style="--d:1.3s;--k:#a16207" d="M540 366 C520 418 150 420 95 240"/>
<text class="sub dl" style="--d:1.4s" x="330" y="412" text-anchor="middle">live video · WebRTC · straight to you, not through Tower</text>
<circle class="ring" cx="330" cy="200" r="30" style="--k:#0f766e;--d:1.8s"/>
<g class="pki" style="--k:#0f766e"><use href="#i-mic" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="6s" begin="0s" repeatCount="indefinite" path="M158 80 C205 80 205 160 250 160 L410 68 H505"/></g>
<g class="pki" style="--k:#4338ca"><use href="#i-check" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="6s" begin="-3s" repeatCount="indefinite" path="M505 68 H410 L250 160 C205 160 205 80 158 80"/></g>
<g class="pki" style="--k:#a16207"><use href="#i-eye" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="5s" begin="-1s" repeatCount="indefinite" path="M540 366 C520 418 150 420 95 240"/></g>
</svg>
</div>

## Tools, not screens

The pieces were already in the design. Pilot lives on a machine, turns what is there into tools and holds the keys. Tower is the one door in front of every Pilot. What changes is how far they reach.

**Pilot becomes a daemon on every OS.** Not only a cluster, a cloud box and a Pi, but a Mac, a Windows laptop, an Android phone, and a small box beside the home hub that speaks for the things that cannot run anything themselves.

**Tower takes a request in any medium.** Speech, typing or a single switch press, and the answer goes back the same way.

Each Pilot reaches its device the way the device already wants to be reached: an app's own link, the operating system's own actions, a hub's API. The screen stays, as the last tool rather than the first. On a Mac, Freefall already serves its controls over MCP, so it could sit behind Pilot as the laptop's last-resort tool. I have not wired that up, and none of the examples below is built.

| Device | Tools its Pilot publishes | How the Pilot reaches it | What you might say |
|---|---|---|---|
| **iPhone or Android phone** | `messages.read`, `messages.reply`, `maps.navigate` | App links and intents, the reply action on a message notification, the screen as a last resort | "Take me to the airport, no tolls" |
| **MacBook** | `notes.search`, `calendar.add`, `files.export` | Apps' own commands and files, and a screen agent for what is left | "Export these slides as a PDF" |
| **Home Assistant** | `lights.set`, `thermostat.set`, `vacuum.start`, `lock.unlock` | The hub every light, lock and vacuum already reports to | "Lights to thirty percent, start the vacuum when I leave" |
| **Smart speaker** | `speaker.say`, `speaker.listen` | Through the same hub, as a microphone and a voice | "Is anyone at the door?" |
| **3D printer** | `print.status`, `print.pause` | Its print server's own API, like OctoPrint or Moonraker | "Pause the print and tell me how long is left" |
| **DJI or PX4 drone** | `drone.takeoff`, `drone.hold`, `camera.live` | The flight controller's own protocol, MAVLink, plus its video feed | "Take off, hold at ten metres, show me the gutter" |

The agent never sees a device, an address or a key. It sees `lock.unlock`, and Tower decides whether this agent may call it right now.

## Every call is checked

A tool is only safe to hand out if something decides who may call it. Every call passes the same checks before it reaches the device:

- **Who is asking?** An unknown agent stops at the door.
- **May this agent use this tool?** ChatGPT may call `notes.search`. It does not get `lock.unlock`.
- **Did you approve it?** Risky tools like `messages.reply`, `lock.unlock` or `drone.takeoff` wait for you.
- **Where is the key?** It stays on the device. The agent only calls the tool.
- **Is it recorded?** Every call lands in one record, allowed or refused.

Follow one call. Gemini asks for `lock.unlock` on the front door. It passes the first two checks, stops at the third, and you get a prompt. You say no. The door stays locked, and the refusal is in the record.

The same place works in the other direction. Revoking an agent removes every tool it had, on every device, at once. Adding a device adds tools, not trust: a drone that joins publishes `drone.takeoff`, and takeoff waits for you like any other risky call. Today the record is built; the approval gate is the next piece.

## The car

The scene that made it concrete for me. You are driving, phone in the mount. "Take me to the airport, avoid tolls, and find a gas station on the way." A text arrives. "Read it. Tell them I'm twenty minutes out."

A screen agent would do all of that by looking at Maps and tapping, and every tap would be a guess about where a button sits this week. The phone's Pilot turns the sentence into tool calls and takes each through the most exact way into the phone.

<div data-figure="car"></div>

`maps.navigate` carries the destination and the toll setting through a link Maps already accepts from other apps. `messages.reply` uses the reply action Android puts on a message notification, the same one a watch uses. Only the gas stop, which no tool expresses, falls through to the screen. Sending the reply and starting the route are risky calls, so they wait for a spoken yes.

This is an Android story. On an iPhone, one app cannot read another app's notifications or drive its screen. A Pilot there would reach only what apps choose to offer to Shortcuts and Siri, and I would rather say so now than discover it in a demo.

## Not everything is a call

My first drawing sent everything down the one link each device keeps open to Tower. Then I tried to fit the drone into it.

A tool call is a question and an answer: take off, hold, land. A camera feed is not. It is thirty frames a second that are useless a second late. Voice is the same: if speech queues behind a tool call, the conversation stutters. And the last post already wrote the limit down: one connection per device carries all of its traffic.

So the design splits in two. Calls stay calls: MCP, over the link, through Tower, recorded. Streams go direct. Tower introduces the two ends and records that a stream opened, and the audio or video flows over WebRTC between them, peer to peer, or through a relay when a network blocks that. Tower never sits in the middle of the video, and it still holds no keys.

| What moves | How | Through Tower? |
|---|---|---|
| **Tool calls and results** | MCP over the device's link | Yes, routed and recorded |
| **Events**, like a finished print or an opened door | The event log from the last post | Yes, committed once |
| **Voice, screen, camera** | WebRTC media | No: Tower introduces the ends and logs that a stream opened |
| **Small live controls**, like a nudge on the drone | A WebRTC data channel | No, and only inside a flight the gate already approved |
| **Pilot to the thing itself** | Whatever it speaks: an app intent, MAVLink, Matter, plain HTTP | Never leaves the device |

That last condition matters. A stream that bypasses the door must not bypass the gate. The drone accepts nudges only while a flight that someone approved is open, and the flight's start and end are calls, in the record.

## In your own medium

This is the direction I care about most. A screen agent still assumes you can talk to it clearly and follow a cursor. Many people cannot do one or the other. Someone with little hand movement may speak. Someone who cannot speak may use one switch, a glance or a gesture. Someone who is Deaf may sign.

The door does not have to care which. Tower takes the request in the person's medium, it is turned into one request once, the right Pilot carries it out on the device, and the answer goes back the way the question came: spoken, shown large, or as a buzz on the wrist.

<div data-figure="desk"></div>

Two rules fall out of this. The confirmation comes back in the same medium: a person using one switch confirms with the switch, not by answering a voice prompt they may not be able to answer. And the translation is something the person can see, so "reply: running late" is shown before it is sent. Recognising signs well enough to act on depends on models I have not tested, so I am writing that as a direction, not a claim.

## Where it stands

| Part | Status | |
|---|---|---|
| Tower, Pilot in Rust, tools published from a cluster, a cloud device and a Pi | Built, from the last post | <span class="pill good">built</span> |
| The checks: per-agent tool allowlists and approvals | The record exists; the gate does not | <span class="pill warn">next</span> |
| Pilot on Android, Mac and Windows, publishing their tools | Designed here, not started | <span class="pill">later</span> |
| Streams over WebRTC, with Tower introducing the ends | Designed here | <span class="pill">later</span> |
| Pilots for a home hub, a printer and a drone | Examples, not built | <span class="pill">later</span> |
| Turning any medium into one request | A direction; recognition models untested | <span class="pill">open</span> |

**Skydive gives one agent your screen. Waypoint gives every agent exactly the tools you allow, on everything you own.** The tools are the easy part to picture: your devices already have them. The checks are what make them safe to hand out, and the approval gate is what I build next.
