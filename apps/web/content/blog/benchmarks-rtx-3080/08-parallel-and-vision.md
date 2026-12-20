---
title: The 35B with parallel slots and image input
summary: Four more speed runs on the big model. Four parallel slots lift output throughput by 50%, image input costs nothing in text speed, and benchmarking it takes the whole local stack offline.
verdict: Four parallel slots raise the 35B's output throughput at 4 concurrent requests from 47 to 71 tok/s, and image input costs nothing in text speed. It still can't reuse a prompt and still needs the rest of the stack switched off, so fit, not quality, is what holds it back.
date: 2026-11-16
---

[Post 7](/blog/benchmarks-rtx-3080/does-bigger-pay-off) showed the 35B makes far better decisions than the 8B, but it can't sit beside the rest of the stack, and with one slot its throughput is flat. Two things were still open: whether more parallel slots rescue its throughput, and whether image input, which the 8B on Ollama does not have, changes the picture. I ran both on Strata, the same engine as [post 6](/blog/benchmarks-rtx-3080/engines-head-to-head).

<div class="stats">
<div><b>71 <small>tok/s</small></b><span>output throughput at 4 concurrent requests with 4 slots, up from 47 with one</span></div>
<div><b>18 <small>tok/s</small></b><span>decode speed each of those 4 requests gets</span></div>
<div><b>54 <small>tok/s</small></b><span>single-stream decode, unchanged by slots or image input</span></div>
<div><b>~11 <small>GB</small></b><span>of resident services that must be paused to run it</span></div>
</div>

## The runs

If slots could lift throughput without extra memory, or if vision came free, the case for the bigger model would improve.

Four runs on Strata: one slot as a baseline, then two and four slots with image input enabled, all through the same harness and the same 1k-token prompts. The engine and the model stay fixed, so the only variables are slots and vision.

| Measured, 35B on Strata | 1 slot ([post 6](/blog/benchmarks-rtx-3080/engines-head-to-head)) | 2 slots, image input | 4 slots, image input | |
|---|---|---|---|---|
| Decode at 1k | 54.1 tok/s | 54.4 tok/s | 54.4 tok/s | <span class="pill good">unchanged</span> |
| Cold TTFT at 1k | 0.754 s | 0.754 s | 0.754 s | <span class="pill good">unchanged</span> |
| Warm TTFT at 1k | 0.753 s | 0.753 s | 0.753 s | <span class="pill bad">still no reuse</span> |
| Output throughput, 1 concurrent | 46.9 tok/s | 46.9 tok/s | 46.5 tok/s | |
| Output throughput, 2 concurrent | 47.2 tok/s | 56.6 tok/s | 57.0 tok/s | <span class="pill warn">+20%</span> |
| Output throughput, 4 concurrent | 47.1 tok/s | 57.0 tok/s | 70.8 tok/s | <span class="pill warn">+50%</span> |

## What the runs found

### Parallel slots

<div class="chart">
<div class="cap">Output throughput at 4 concurrent requests <small>1k-token prompts. The last bar is the 8B model from <a href="/blog/benchmarks-rtx-3080/engines-head-to-head">post 6</a>, for scale.</small></div>
<div class="row"><span class="k">35B, 1 slot</span><span class="bar a5"><i style="--w:20.5%"></i></span><span class="v">47.1</span></div>
<div class="row"><span class="k">35B, 2 slots</span><span class="bar a4"><i style="--w:24.8%"></i></span><span class="v">57.0</span></div>
<div class="row"><span class="k">35B, 4 slots</span><span class="bar a4"><i style="--w:30.8%"></i></span><span class="v">70.8</span></div>
<div class="row"><span class="k">8B on llama.cpp, 4 slots</span><span class="bar a3"><i style="--w:98.4%"></i></span><span class="v">226.4</span></div>
<div class="legend"><span>Axis 0 to 230 tok/s. The two models are not comparable in quality, only in how throughput scales.</span></div>
</div>

Slots help, but the gain is modest. Four slots take throughput to 1.5 times a single request, against 2.5 times for the 8B in [post 6](/blog/benchmarks-rtx-3080/engines-head-to-head), and each request's decode slows from 46 to about 18 tok/s. A likely reason, if part of the model lives on the CPU, is that CPU-side work is limited by memory traffic, and more streams do not make system memory faster. I have not isolated it.

### Image input costs nothing in text speed

The runs are labelled as vision runs, which I take to mean image input was enabled. Text speed with it on is the same as without: 54.4 against 54.1 tok/s decode, and the same 0.754 s cold TTFT. So enabling image input appears free when no image is sent. The runs sent text prompts; what an image itself costs, image encode plus prompt read, is not measured here.

| Prompt | Cold TTFT | Prefill |
|---|---|---|
| 811 tokens | 0.754 s | about 1,080 tok/s |
| 3,100 tokens | 2.444 s | about 1,270 tok/s |
| 6,150 tokens | 4.581 s | about 1,340 tok/s |

### The price of testing it

Running a model this size means making room for it. Benchmark mode pauses seven services: the LLM server, embeddings and both rerankers, speech to text and text to speech, and the task classifier. About 11 GB of resident services go down, and until they are restored the local LLM, embeddings, reranking, speech and the classifier are all unavailable.

That is [post 1](/blog/benchmarks-rtx-3080/the-chip-and-the-goal)'s criterion in practice: a model that cannot coexist with the rest of the stack is not a candidate for an always-on agent, however fast it is.

## What I learned

How the 35B has fared against the criteria from [post 1](/blog/benchmarks-rtx-3080/the-chip-and-the-goal):

| Criterion | The 35B so far | |
|---|---|---|
| Fits, resident, shareable | Needs about 11 GB of other services paused | <span class="pill bad">no</span> |
| Fast enough | 54 tok/s decode, 71 tok/s throughput at 4 concurrent. Can't reuse a prompt | <span class="pill warn">partly</span> |
| Decisions I would trust | 72/81 on the corrected journey suite, above the 8B's 32 ([evals](/blog/wtf-is-agent/knowing-it-works)). Not re-run with slots | <span class="pill good">better</span> |
| Easy to run | A separate engine and a mode that stops the stack | <span class="pill bad">no</span> |

**Slots and vision don't rescue the 35B's fit.** They raise throughput by half and add image input at no text cost, but the model still can't reuse a prompt and still needs the stack switched off to run. On decisions it passes 72 of 81 journeys against the 8B's 32, so what blocks it is fit, not quality. The question for the next post is different: is there a model that is fast enough, small enough, and good enough to sit beside everything else?
