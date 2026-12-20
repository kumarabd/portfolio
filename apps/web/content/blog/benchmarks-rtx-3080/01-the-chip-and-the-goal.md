---
title: The chip, and what I want from it
summary: What an RTX 3080 is on paper, the job I bought it for, and the questions this series answers with measurements.
verdict: A 10 GB, 760 GB/s card should fit a quantized 8B model and decode at up to about 150 tok/s on paper. Sharing the card and decision quality are the open risks.
date: 2026-04-19
---

I have one GPU: an RTX 3080 with 10 GB of memory, in the home server that runs my agents. My goal is **fully local personal agents**: software that works on my email, finances, health data and tasks on hardware I own. Three properties matter:

- **Private.** The data never has to leave the house to be read by a model.
- **Always on.** No cold starts, no quota, nothing that stops when a subscription lapses.
- **No per-token meter.** An agent that loops a hundred times to finish a task should cost electricity, not dollars.

The question this series answers is whether one 10 GB card can carry that, and where it gives out. I start with the chip, because every later decision has to fit inside its limits.

<div class="stats">
<div><b>10 <small>GB</small></b><span>GDDR6X on a 320-bit bus</span></div>
<div><b>760 <small>GB/s</small></b><span>memory bandwidth</span></div>
<div><b>29.8 <small>TFLOPS</small></b><span>FP32 peak</span></div>
<div><b>320 <small>W</small></b><span>board power, always on</span></div>
</div>

## The card on paper

An LLM request has two phases, and each is limited by a different part of the card.

**Decode** produces the answer one token at a time. Every token requires reading every active weight from memory once, with only about two arithmetic operations per weight. The card can do about 39 operations for each byte it moves, so decode leaves the compute idle and waits on memory. Its ceiling is **bandwidth ÷ bytes of weights**, which makes the 760 GB/s the number that matters here, not the TFLOPS.

**Prefill** reads the prompt. All prompt tokens go through the model together, so each weight is fetched once and reused for every token. That makes prefill limited by compute, with a ceiling of **compute ÷ (2 × parameters)** tokens per second. Prefill speed sets the time to first token (TTFT), which is what the user waits through before anything appears.

The third number, **10 GB**, is a cliff, not a slope. A model that needs 10.5 GB doesn't run slowly; it doesn't run, or spills onto the CPU at a fraction of the speed. The memory needed is the weights, plus the KV cache, which grows with context length and with the number of requests served at once, plus runtime overhead.

At first the card ran the whole stack: chat, embeddings, speech and OCR. It ended up running one language model. The series is the record of that narrowing.

## The questions

The goal, turned into criteria I can measure:

| Criterion | Metric |
|---|---|
| It fits, stays resident, and can share | VRAM used, share of layers on the GPU, whether other services still fit |
| It is fast enough to feel interactive | TTFT, decode tok/s, throughput at a stated number of concurrent requests |
| It makes decisions I would trust | pass rate on tool-calling and agent-task suites, with sample size |
| One person can keep it running | number of moving parts, what breaks |

The datasheet already predicts some of the answers. These are the predictions the rest of the series tests:

| Question | Paper prediction | Tested in |
|---|---|---|
| Does a 7 to 8B model fit? | 4-bit weights are 3.5 to 5 GB, leaving room for context | [Post 4](/blog/benchmarks-rtx-3080/fitting-a-model) |
| How fast can it decode? | At most 217 tok/s for 3.5 GB of weights, 151 for 5 GB | [Post 5](/blog/benchmarks-rtx-3080/raw-speed) |
| How fast can it prefill? | About 3,700 to 4,300 tok/s for an 8B, assuming FP16 tensor throughput | [Post 5](/blog/benchmarks-rtx-3080/raw-speed) |
| Can several jobs share the card? | Only if their memory adds up to less than 10 GB | [Post 3](/blog/benchmarks-rtx-3080/vllm-first) |
| Is a small model good enough to decide? | The paper can't say | [Post 7](/blog/benchmarks-rtx-3080/does-bigger-pay-off), [post 10](/blog/benchmarks-rtx-3080/qwen4-vs-qwen36-on-an-rtx-3080) |

## The starting line

Nothing is measured yet:

| Criterion | Status |
|---|---|
| Fits, resident, shareable | <span class="pill warn">paper says yes for one model</span> |
| Fast enough | <span class="pill warn">paper gives ceilings, not results</span> |
| Decisions I would trust | <span class="pill">unknown</span> |
| Easy to run | <span class="pill">unknown</span> |

**Worth testing.** The datasheet says a small quantized model fits with room to spare and decodes fast. It can't say whether the card can be shared, or whether a model that small decides well enough. Those two questions decide the goal, and the rest of the series measures them. Next: the instruments.
