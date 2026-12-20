---
title: Skydiving past the screen
summary: Skydive made "say it and the computer does it" real for one screen, and most of what people want to talk to has no screen. What Waypoint becomes when every device, from a phone to a drone, publishes what it can do as tools, and every call to them is checked, whatever medium it came in.
verdict: Screen agents prove people want to say it and have it done; Waypoint's job is to carry that past the screen, with a Pilot on every device that reaches it through its own interface first and its pixels last. This chapter is a design, not yet a build.
date: 2026-12-19
---

On December 14 OpenAI shipped [Skydive](https://openai.com/index/meet-skydive/). You talk, and your Mac does it. It watches a live feed of the screen, clicks and types while you are still speaking, and pauses before it sends a message. Four days later it ran on Windows too. In the same four days, people who did not want to wait built their own: a phone that works as Skydive's remote, an unofficial Android port, and [Freefall](https://github.com/walidboulanouar/freefall), an open-source version that works with any model and had passed 30,000 stars by the end of the week.

I spent the week watching the demos, and one thing kept bothering me. Every one of them ends at a screen. Many of the things people most want to talk to have none: a drone, a 3D printer, the lights, the speaker in the kitchen. And the phone in a car mount has a screen the driver should not be looking at.

Waypoint turns what each device you own can do into tools an agent can call. A daemon on each device, **Pilot**, publishes those tools and keeps the device's keys. One layer, **Tower**, gathers them into a single catalog and checks every call before it reaches the device. It is not a tunnel to your machines: an agent never gets a path in, only a list of specific things it may do. The [last post](/blog/project-waypoint/the-pi-in-the-kitchen) got a Raspberry Pi publishing its tools on first boot. This post asks what those tools look like when the device is not a server but a phone, a drone or a light switch.

<div class="diagram">
<div class="cap">One door, any medium, every device <small>A request reaches Tower as speech, text or a switch press. Tower routes it by name to the Pilot that owns it, and the answer comes back the same way. Live video and voice do not pass through Tower; they run directly between the two ends.</small></div>
<svg viewBox="0 0 760 430" role="img" aria-label="On the left, a person asks in any medium: voice, text, or a switch, glance or gesture. Each request goes to Tower, the front door, which routes it by name to one of five Pilots: on a phone for maps and messages, on a laptop for apps and its screen, on a home hub for lights, speaker and vacuum, on a 3D printer for its print queue, and on a drone for its flight controller and camera. Each Pilot holds its own keys. A request travels from the voice chip through Tower to the phone, and a result travels back. A dashed line runs directly from the drone to the person, outside Tower: a live video stream over WebRTC.">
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
<g class="dl" style="--d:.7s"><text class="sub" x="330" y="140" text-anchor="middle" style="fill:#fff">request in, answer out</text><text class="sub" x="330" y="180" text-anchor="middle" style="fill:#fff">routes by name</text><text class="sub" x="330" y="220" text-anchor="middle" style="fill:#fff">introduces streams</text><text class="sub" x="330" y="260" text-anchor="middle" style="fill:#fff">records every action</text><text class="sub" x="330" y="300" text-anchor="middle" style="fill:#fff">holds no keys</text></g>
<g style="--k:#4338ca"><rect class="box dl" style="--d:.6s" x="490" y="20" width="255" height="366" rx="16"/><text class="tag dl" style="--d:.6s" x="504" y="34">A Pilot on each device</text></g>
<g class="dn tint" style="--d:.85s;--k:#4338ca"><rect x="505" y="42" width="225" height="52" rx="12"/><use href="#i-smartphone" x="517" y="52" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="50" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="65" text-anchor="start">Phone</text><text class="sub" x="541" y="83" text-anchor="start">maps · messages · calls</text></g>
<g class="dn tint" style="--d:.9s;--k:#4338ca"><rect x="505" y="110" width="225" height="52" rx="12"/><use href="#i-laptop" x="517" y="120" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="118" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="133" text-anchor="start">Laptop</text><text class="sub" x="541" y="151" text-anchor="start">apps · files · its screen</text></g>
<g class="dn tint" style="--d:.95s;--k:#4338ca"><rect x="505" y="178" width="225" height="52" rx="12"/><use href="#i-house" x="517" y="188" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="186" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="201" text-anchor="start">Home hub</text><text class="sub" x="541" y="219" text-anchor="start">lights · speaker · vacuum</text></g>
<g class="dn tint" style="--d:1s;--k:#4338ca"><rect x="505" y="246" width="225" height="52" rx="12"/><use href="#i-printer" x="517" y="256" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="254" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="269" text-anchor="start">3D printer</text><text class="sub" x="541" y="287" text-anchor="start">the print queue · its camera</text></g>
<g class="dn tint" style="--d:1.05s;--k:#a16207"><rect x="505" y="314" width="225" height="52" rx="12"/><use href="#i-drone" x="517" y="324" width="16" height="16" class="ico"/><use href="#i-lock" x="708" y="322" width="12" height="12" class="ico" style="color:#a16207"/><text x="541" y="337" text-anchor="start">Drone</text><text class="sub" x="541" y="355" text-anchor="start">flight controller · video</text></g>
<path class="de dash" style="--d:1.3s;--k:#a16207" d="M540 366 C520 418 150 420 95 240"/>
<text class="sub dl" style="--d:1.4s" x="330" y="412" text-anchor="middle">live video · WebRTC · straight to you, not through Tower</text>
<circle class="ring" cx="330" cy="200" r="30" style="--k:#0f766e;--d:1.8s"/>
<g class="pki" style="--k:#0f766e"><use href="#i-mic" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="6s" begin="0s" repeatCount="indefinite" path="M158 80 C205 80 205 160 250 160 L410 68 H505"/></g>
<g class="pki" style="--k:#4338ca"><use href="#i-check" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="6s" begin="-3s" repeatCount="indefinite" path="M505 68 H410 L250 160 C205 160 205 80 158 80"/></g>
<g class="pki" style="--k:#a16207"><use href="#i-eye" x="-7" y="-7" width="14" height="14" class="ico"/><animateMotion dur="5s" begin="-1s" repeatCount="indefinite" path="M540 366 C520 418 150 420 95 240"/></g>
</svg>
</div>

## What a screen agent gets right

Skydive and Freefall share a shape. Stream the screen and the voice in, plan, check each action, act with the mouse and keyboard, look again. Freefall lays it out plainly: a planner model writes one command per line, a fast decision model answers small questions like "is this risky?", and a safety gate asks before anything that sends, deletes, pays or types a password.

That shape is right for one computer, and the gate is the part I would copy first. It also confirms something I have been circling for three posts. People do not want to configure an agent. They want to say what they want and watch it happen.

But a screen agent reaches a device through its least precise interface. A button is a picture of an action. When the action exists as an API, driving the picture is slower and more fragile than calling it. And most devices around a person have no picture to drive at all.

## A Pilot on everything

So I sketched Waypoint with that as the goal. Most of the pieces are already in the design. Pilot lives on one machine, turns what is there into tools and holds the keys. Tower is the one door in front of every Pilot, routes by name and holds no keys. Two things change.

**Pilot becomes a daemon on every OS.** Not only a cluster, a cloud box and a Pi, but a Mac, a Windows laptop, an Android phone, and a small box beside the home hub that speaks for the things that cannot run anything themselves.

**Tower carries a request, not only a tool call.** A request can arrive as speech, as typing or as a single switch press, and the answer goes back the same way.

Each Pilot publishes what its device can do as tools, and reaches the device the way the device already wants to be reached. These are the examples I keep coming back to. None of them is built.

| Device | Tools its Pilot publishes | How the Pilot reaches it | What you might say |
|---|---|---|---|
| **iPhone or Android phone** | `messages.read`, `messages.reply`, `maps.navigate` | App links and intents, the reply action on a message notification, the screen as a last resort | "Take me to the airport, no tolls" |
| **MacBook** | `notes.search`, `calendar.add`, `files.export` | Apps' own commands and files, and a screen agent for what is left | "Export these slides as a PDF" |
| **Home Assistant** | `lights.set`, `thermostat.set`, `vacuum.start`, `lock.unlock` | The hub every light, lock and vacuum already reports to | "Lights to thirty percent, start the vacuum when I leave" |
| **Smart speaker** | `speaker.say`, `speaker.listen` | Through the same hub, as a microphone and a voice | "Is anyone at the door?" |
| **3D printer** | `print.status`, `print.pause` | Its print server's own API, like OctoPrint or Moonraker | "Pause the print and tell me how long is left" |
| **DJI or PX4 drone** | `drone.takeoff`, `drone.hold`, `camera.live` | The flight controller's own protocol, MAVLink, plus its video feed | "Take off, hold at ten metres, show me the gutter" |

The agent never sees a device, an address or a key. It sees `lock.unlock`, and Tower decides whether this agent may call it right now.

## The car

The scene that made it concrete for me. You are driving, phone in the mount. "Take me to the airport, avoid tolls, and find a gas station on the way." A text arrives. "Read it. Tell them I'm twenty minutes out."

A screen agent would do all of that by looking at Maps and tapping. It would work, slowly, and every tap would be a guess about where a button sits this week. A phone Pilot would split the sentence and take each part through the best door the phone has.

<div data-figure="car"></div>

The destination and the toll setting go through a link Maps already accepts from other apps. The reply goes through the reply action Android puts on a message notification, the same one a watch uses. Only the gas stop, which no link expresses, falls through to the screen. The two actions with consequences, sending the reply and starting the route, wait for a spoken yes. Skydive pauses before it sends a message for the same reason.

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

## Where Skydive and Freefall fit

I do not want to build a screen agent. Those are being built, fast and well. What interests me is that they are already close to the shape Waypoint needs. Freefall serves its controls over MCP, so another agent can start a task or send a command through its safety gate. On a Mac, that makes it a natural engine behind Pilot: the laptop's last-resort tool, sitting next to the laptop's own apps, reached through Tower like anything else. I have not wired that up.

What Waypoint adds is everything around the screen. One door to every device. The keys stay on each device. Every action lands in one record. And a gate that knows a drone taking off is not a click.

## Where it stands

| Part | Status | |
|---|---|---|
| Tower, Pilot in Rust, a cluster, a cloud device and a Pi behind one door | Built, from the last post | <span class="pill good">built</span> |
| The gate: approvals and allowlists | The record exists; the gate does not | <span class="pill warn">next</span> |
| Pilot on Android, Mac and Windows | Designed here, not started | <span class="pill">later</span> |
| Streams over WebRTC, with Tower introducing the ends | Designed here | <span class="pill">later</span> |
| Pilots for a home hub, a printer and a drone | Examples, not built | <span class="pill">later</span> |
| Turning any medium into one request | A direction; recognition models untested | <span class="pill">open</span> |

**The screen is one door, and usually the worst one.** Skydive and Freefall proved that people want to say it and have it done. Waypoint's part is to carry that past the screen: a Pilot on every device that reaches it the way the device wants to be reached, a front door that takes the request in whatever medium a person has, and an answer that comes back the same way. Before any of this flies a drone or sends a text, the gate has to exist. That is next.
