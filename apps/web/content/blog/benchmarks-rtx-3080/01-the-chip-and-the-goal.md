---
title: The chip, and what I want from it
summary: What an RTX 3080 is on paper, the job I bought it for, and the questions this series answers with measurements.
verdict: A 10 GB, 760 GB/s card should fit a quantized 8B model and generate fast on paper. Sharing the card and decision quality are the open risks.
date: 2026-04-19
---

I have one GPU: an RTX 3080 with 10 GB of memory, in the home server that runs my agents. My goal is **fully local personal agents**: software that works on my email, finances, health data and tasks on hardware I own. Three properties matter:

- **Private.** The data never has to leave the house to be read by a model.
- **Always on.** No cold starts, no quota, nothing that stops when a subscription lapses.
- **No per-token meter.** An agent that loops a hundred times to finish a task should cost electricity, not dollars.

The question this series answers is whether one 10 GB card can carry that, and where it gives out. I start with the chip because every later decision is a move inside its limits.

<div class="stats">
<div><b>10 <small>GB</small></b><span>GDDR6X on a 320-bit bus</span></div>
<div><b>760 <small>GB/s</small></b><span>memory bandwidth</span></div>
<div><b>29.8 <small>TFLOPS</small></b><span>FP32 peak</span></div>
<div><b>320 <small>W</small></b><span>board power, always on</span></div>
</div>

## The card on paper

Two numbers decide what this card can do. Divide compute by bandwidth and you get its *balance*: about 39 operations per byte moved. Generating text does very few operations on each byte it reads, because every weight is read to produce one token. That job is **bandwidth-bound**, so the 760 GB/s matters more than the TFLOPS.

The third number, **10 GB**, is a cliff and not a slope. A model that needs 10.5 GB does not run slowly; it does not run. Fit is arithmetic: the weights, the KV cache that grows with context and concurrency, and overhead. Every choice in the series is a move inside that budget.

The card began as the home of the whole stack, chat, embeddings, speech and OCR included, and ended as the home of one language model. The record of that narrowing is the series.

## The questions

What would count as done:

| Criterion | How I measure it |
|---|---|
| It fits, stays resident, and can share | VRAM actually used, GPU offload |
| It is fast enough to feel interactive | First-token time, tokens per second, throughput under load |
| It makes decisions I would trust | Pass rate on tool-calling and routing cases |
| One person can keep it running | Number of moving parts, what breaks |

The datasheet already makes claims. These are the ones the rest of the series tests:

| Question | What the paper says | Tested in |
|---|---|---|
| Does a 7 to 8B model fit? | 4-bit weights are 3.5 to 5 GB, leaving room for context | [Post 4](/blog/benchmarks-rtx-3080/fitting-a-model) |
| How fast can it generate? | At most bandwidth ÷ weight bytes: 217 tok/s for 3.5 GB, 151 for 5 GB | [Post 5](/blog/benchmarks-rtx-3080/raw-speed) |
| How fast can it read a prompt? | Compute ÷ (2 × parameters), roughly 3,700 to 4,300 tok/s on FP16 numbers | [Post 5](/blog/benchmarks-rtx-3080/raw-speed) |
| Can several jobs share the card? | Only if their memory sums to under 10 GB | [Post 3](/blog/benchmarks-rtx-3080/vllm-first) |
| Is a small model good enough to decide? | The paper cannot say | [Post 7](/blog/benchmarks-rtx-3080/does-bigger-pay-off) |

## The starting line

Nothing is measured yet, so this is where the series begins:

| Criterion | Status |
|---|---|
| Fits, resident, shareable | <span class="pill warn">paper says yes for one model</span> |
| Fast enough | <span class="pill warn">paper gives ceilings, not results</span> |
| Decisions I would trust | <span class="pill">unknown</span> |
| Easy to run | <span class="pill">unknown</span> |

**Worth testing.** The datasheet says a small quantized model fits with room to spare and generates fast. The two things it cannot tell me, whether the card can be shared and whether a model this small decides well enough, are the ones that decide the goal, and they are what the next seven posts are about. Next: the instruments.
