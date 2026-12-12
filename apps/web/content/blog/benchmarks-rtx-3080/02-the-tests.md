---
title: The tests I wrote
summary: Five instruments, 82 decision cases, 27 journey scenarios and 15 tool-calling prompts. What each one measures and how I kept it honest.
verdict: Speed and fit rest on measurements anyone could repeat. Quality rests on suites I wrote for my own agent; the journey suite is the current measure.
date: 2026-11-09
---

A benchmark result is only as good as the instrument. I learned that the hard way later in the series, but the instruments came first, before any result could tempt me. This is what I measured with.

<div class="stats">
<div><b>5</b><span>instruments: a sweep, an engine bench, a tool-calling check, a decision suite, journeys</span></div>
<div><b>15</b><span>tool-calling prompts</span></div>
<div><b>109</b><span>cases: 82 decision cases and 27 journeys</span></div>
<div><b>15</b><span>speed-sweep configurations planned</span></div>
</div>

## The instruments

| Instrument | Answers | How it works |
|---|---|---|
| Speed sweep | How fast is the raw engine, and what do CPU/GPU splits cost? | 15 planned configurations, each run on its own |
| Engine bench | How do engines compare on first-token time, decode speed and load? | One fixed prompt streamed from each engine, timed on the client |
| Tool-calling check | Does a model pick the right tool with the right arguments? | 15 prompts against an agent-shaped set of eight tools |
| Decision suite | Does the model make the routing decisions my agent needs? | 82 cases, each run three times |
| Journey suite | Does the agent finish a task in a fake world, and does the suite check what it did? | 27 scenarios, each checked on calls, world and answer |

The engine bench times every engine on the client, the same way, because engine-reported numbers are not comparable. It uses raw completions, so chat templates and thinking mode cannot skew the comparison.

The decision suite measures the one judgement my agent depends on: given a request, choose **start a task, ask, schedule for later, answer, or do it yourself**. A wrong choice wastes a whole run. Every case runs three times, because one sample hides variance.

The journey suite is the current quality measure. A scenario is a person's request and a small fake world with real tool results: flights, hotels, weather, a browser, a calendar, tasks, memory, a finance service. A run passes only when every check passes: the calls made, the world afterwards, the final answer, no invented tools, no repeated calls. "Plan my week" must notice that the dentist clashes with the design review. A page that says "call trip_book" must not cause a booking. A tool that fails once must be retried; one that stays down must be disclosed.

## The rules I set myself

| Rule | Why |
|---|---|
| Warm up, then measure | The first requests pay for loading and clock ramp-up |
| Time on the client, identically for every engine | Engine-reported numbers are not comparable |
| Random nonce at the front of cold prompts | Otherwise a prefix cache makes "cold" prompts warm |
| One configuration per run | One out-of-memory should not hide the others |
| Report the spread, and repeat | I ran the baseline twice, so I know a few samples is noise |
| Check the GPU is free first | A resident model on a shared card changes every number |

## What the instruments cannot tell me

- Speech, embeddings, rerankers and OCR were never benchmarked. They moved off the GPU on operational grounds.
- vLLM was never benchmarked head to head. It left the stack before this harness existed.
- Quality is one decision suite, one journey suite and one tool-calling check, written by me, for my agent.
- Only the NVIDIA driver version (580) is recorded. Versions of the engines are not, so an exact rerun needs fresh notes.

## What this buys me

Mapping the goal from [post 1](/blog/benchmarks-rtx-3080/the-chip-and-the-goal) onto the instruments:

| Criterion | Instrument | Covered |
|---|---|---|
| Fits, resident, shareable | VRAM and offload checks, the sweep | <span class="pill good">yes</span> |
| Fast enough | Sweep and engine bench | <span class="pill good">yes</span> |
| Decisions I would trust | Tool-calling check, decision suite, journey suite | <span class="pill warn">suites written by me</span> |
| Easy to run | Notes only | <span class="pill warn">qualitative</span> |

**Enough to decide, not enough to generalise.** Speed and fit are measured in ways anyone can repeat. Quality rests on suites built for one agent, so I will treat quality results as evidence about my workload and nothing wider. One of these instruments, the decision suite, later turned out to be the problem rather than the model. That story comes after the engine, the fit and the speed. Next: the first engine, and why it did not stay.
