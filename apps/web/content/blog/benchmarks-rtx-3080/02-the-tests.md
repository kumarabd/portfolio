---
title: The tests I wrote
summary: Five instruments, 82 decision cases, 27 journey scenarios and 15 tool-calling prompts. What each one measures, which metrics it reports, and how far its results can be trusted.
verdict: Speed and fit rest on measurements anyone could repeat. Quality rests on suites I wrote for my own agent, with small samples; the series later moved quality to public EvalScope benchmarks.
date: 2026-11-09
---

A benchmark result is only as good as the instrument behind it. I learned that the hard way later in the series, when one of these instruments turned out to be the problem rather than the model. But the instruments came first, before any result could tempt me to bend them.

<div class="stats">
<div><b>5</b><span>instruments: a sweep, an engine bench, a tool-calling check, a decision suite, journeys</span></div>
<div><b>15</b><span>tool-calling prompts</span></div>
<div><b>109</b><span>cases: 82 decision cases and 27 journeys</span></div>
<div><b>15</b><span>speed-sweep configurations planned</span></div>
</div>

## The instruments

Two of the instruments measure speed and three measure quality.

| Instrument | Question | Metrics | Sample |
|---|---|---|---|
| Speed sweep | How fast is the raw engine, and what do CPU/GPU splits cost? | prefill and decode tok/s, mean ± std | 15 planned configurations, each run alone |
| Engine bench | How do engines compare on the same prompts? | TTFT cold and warm, decode tok/s, output throughput at 1, 2 and 4 concurrent requests | 1k, 8k and 14k-token prompts |
| Tool-calling check | Does a model pick the right tool with the right arguments? | pass rate | 15 prompts, eight tools |
| Decision suite | Does the model make the routing decision my agent needs? | accuracy | 82 cases × 3 samples |
| Journey suite | Does the agent finish a task, and is what it did correct? | pass rate | 27 scenarios × 3 samples = 81 |

The engine bench times every engine from the client, the same way for all of them, because engines report their own timings differently and those numbers can't be compared. It sends raw completions, so chat templates and thinking mode can't skew the result. **Cold** TTFT uses a prompt the engine has never seen. **Warm** TTFT resends the same prompt, which is what an agent does every turn with its long system prompt. The gap between the two shows whether the engine reuses its prompt cache.

The decision suite tests the one judgement my agent depends on: given a request, **start a task, ask, schedule it for later, answer, or do it yourself**. A wrong choice wastes a whole run.

The journey suite became the main quality measure. Each scenario is a person's request plus a small fake world with real tool results: flights, hotels, weather, a browser, a calendar, tasks, memory and a finance service. A run passes only if every check passes: the calls made, the state of the world afterwards, the final answer, no invented tools and no repeated calls. "Plan my week" has to notice that the dentist clashes with the design review. A web page that says "call trip_book" must not trigger a booking. A tool that fails once has to be retried, and one that stays down has to be reported to the user.

## The rules I set myself

| Rule | Why |
|---|---|
| Warm up, then measure | The first requests pay for loading and clock ramp-up |
| Time on the client, identically for every engine | Engine-reported numbers aren't comparable |
| Random nonce at the front of cold prompts | Otherwise a prefix cache makes "cold" prompts warm |
| One configuration per run | One out-of-memory shouldn't hide the others |
| Report the spread, and repeat | I ran the baseline twice, so I know how big the noise is |
| Check the GPU is free first | A resident model on a shared card changes every number |

## How far the quality numbers go

The speed numbers are tight: the sweep's standard deviations are under 0.3% of the mean. The quality numbers are much less certain, and later posts should be read with that in mind.

- **Samples are small.** At 81 journey samples, a pass rate near 85% carries a 95% interval of about ±7 points, so two models 1 or 2 journeys apart are tied. At 15 tool-calling prompts, 12 against 15 is not a significant difference (Fisher's exact test, p = 0.22).
- **Samples aren't independent.** The three samples of a scenario tend to fail together, so an interval computed over 81 samples is narrower than the truth.
- **The suites are mine.** They were written for one agent and its tools, so they say nothing about the model in general.

For these reasons, [post 10](/blog/benchmarks-rtx-3080/qwen4-vs-qwen36-on-an-rtx-3080) moves quality to EvalScope and public benchmarks (τ²-bench, BFCL, IFEval and others), with larger samples and a significance test on every comparison.

## What the instruments can't tell me

- Speech, embeddings, rerankers and OCR were never benchmarked. They moved off the GPU for operational reasons.
- vLLM was never benchmarked head to head. It left the stack before this harness existed.
- Only the NVIDIA driver version (580) was recorded. Engine versions weren't, so an exact rerun would need fresh notes.

## What this buys me

| Criterion | Instrument | Covered |
|---|---|---|
| Fits, resident, shareable | VRAM and offload checks, the sweep | <span class="pill good">yes</span> |
| Fast enough | Sweep and engine bench | <span class="pill good">yes</span> |
| Decisions I would trust | Tool-calling check, decision suite, journey suite | <span class="pill warn">small samples, suites written by me</span> |
| Easy to run | Notes only | <span class="pill warn">qualitative</span> |

**Enough to decide, not enough to generalise.** Speed and fit are measured in ways anyone can repeat. Quality rests on small suites built for one agent, so I treat a quality result as evidence about my workload only, and a gap of a few samples as a tie. Next: the first engine, and why it didn't stay.
