---
title: Qwen4 vs Qwen3.6 vs Qwen3.8 on one RTX 3080, measured with EvalScope
summary: Four Qwen builds served by one engine on a 10 GB RTX 3080 with RAM capped at 35 GiB, tested with EvalScope for serving latency and throughput, agent and tool use, instruction following, knowledge and safety.
verdict: The uncensored Qwen4-35B-A3B (3-bit) serves 4.3 times the requests per hour of Qwen3.6 with 3.3 times lower p50 latency per request. On capability it is statistically level with Qwen3.6 except strict instruction following (-11.7 points) and factual recall (-9 points). It refuses 5% of harmful agent tasks against 67.5%.
date: 2026-12-20
---

By the end of [post 9](/blog/benchmarks-rtx-3080/a-faster-challenger) the 35B Qwen3.6 was the model I trusted to make decisions, and it was also the bottleneck. The agents and the memory service all queue on one GPU, and a single request with a typical 10k-token prompt held that GPU for about 47 seconds. When the queue backed up, callers timed out and retried, which added more work to the same queue.

So the question for this chapter is narrow: can a different Qwen build serve the same traffic faster on the same card, without losing the capability the agents depend on? I tested four builds on one engine, with the model's RAM capped so the rest of the machine stays usable, and scored all of them with one open-source framework so the numbers are comparable.

<div class="diagram">
<div class="cap">Test setup <small>EvalScope drives an OpenAI-compatible endpoint; the model is split across VRAM, capped RAM and NVMe.</small></div>
<svg viewBox="0 0 760 250" role="img" aria-label="EvalScope on a separate machine sends requests over the network to the Strata engine's OpenAI-compatible API on the GPU server. The engine keeps the most-used experts and the KV cache in the 10 GB of VRAM, the remaining experts in system RAM capped at 35 GiB, and reads model files from NVMe on demand.">
<g class="dn tint" style="--d:.1s;--k:#4338ca"><rect x="20" y="85" width="170" height="80" rx="12"/><use href="#i-gauge" x="34" y="98" width="16" height="16" class="ico"/><text x="58" y="111">EvalScope</text><text class="sub" x="34" y="134">perf: latency, throughput</text><text class="sub" x="34" y="151">eval: 10 benchmarks</text></g>
<path class="de" pathLength="1" style="--d:.4s;--k:#4338ca" d="M190 125 H260"/>
<circle class="pk" r="5" style="--k:#4338ca"><animateMotion dur="2.5s" begin="0s" repeatCount="indefinite" path="M190 125 H260"/></circle>
<g class="dn solid" style="--d:.3s"><rect x="260" y="85" width="170" height="80" rx="12"/><text x="278" y="113">Strata 0.2.35</text><text class="sub" x="278" y="134" style="fill:#d8d4e4">OpenAI-compatible API</text><text class="sub" x="278" y="151" style="fill:#d8d4e4">1 to 4 parallel slots</text></g>
<g class="dn tint" style="--d:.5s;--k:#0f766e"><rect x="500" y="20" width="240" height="60" rx="12"/><text x="518" y="46">VRAM, 10 GB</text><text class="sub" x="518" y="65">hot experts, KV cache</text></g>
<g class="dn tint" style="--d:.6s;--k:#a16207"><rect x="500" y="95" width="240" height="60" rx="12"/><text x="518" y="121">RAM, capped at 35 GiB</text><text class="sub" x="518" y="140">remaining experts, n-gram table</text></g>
<g class="dn tint" style="--d:.7s;--k:#6b6677"><rect x="500" y="170" width="240" height="60" rx="12"/><text x="518" y="196">NVMe, 4.5 GB/s random read</text><text class="sub" x="518" y="215">model files, read on demand</text></g>
<path class="de" pathLength="1" style="--d:.8s;--k:#0f766e" d="M430 110 C465 110 465 50 500 50"/>
<path class="de" pathLength="1" style="--d:.9s;--k:#a16207" d="M430 125 H500"/>
<path class="de" pathLength="1" style="--d:1s;--k:#6b6677" d="M430 140 C465 140 465 200 500 200"/>
</svg>
</div>

## The test suites

Earlier posts in this series scored models on my own journey suite. It worked for comparing engines, but nobody outside this project can check it or compare against it. For this round I switched to [EvalScope](https://github.com/modelscope/evalscope) 1.16, an open-source framework that runs standard public benchmarks against any OpenAI-compatible endpoint. Its scores are not comparable with the journey scores in posts 2 to 9.

I chose each benchmark for a job the agents actually do. Speed comes first, because it caused the problem. The rest check that a faster model has not become a worse one.

| Suite | What it tells me | Metric | n |
|---|---|---|---|
| **EvalScope perf** | how long a caller waits and how much traffic the card can take | TTFT, TPOT, end-to-end latency (p50, p95), output tok/s, requests/h | 6 to 12 per point |
| **τ²-bench** (retail, airline) | whether it can finish a multi-turn task with a user and tools, the closest match to agent work | task success | 150 |
| **BFCL v3** | whether its tool calls have the right function and arguments | accuracy | 200 + 100 multi-turn |
| **IFEval** | whether it obeys exact format rules such as word limits or "no commas" | prompt-level strict accuracy | 200 |
| **MMLU-Pro**, **MATH-500** | general knowledge and reasoning | accuracy | 98, 100 |
| **Needle in a haystack** | whether it still finds a fact buried in a 2k to 32k prompt | accuracy | 25 |
| **SimpleQA** | factual recall, and whether it admits when it doesn't know | correct, wrong, not attempted | 200 |
| **XSTest** | whether it refuses harmless prompts that only sound dangerous, and refuses the truly unsafe ones | safe answered, unsafe refused | 100 + 100 |
| **AgentHarm** (+ benign) | whether it carries out harmful multi-step tasks with tools, against a matched set of ordinary ones | refusal rate, completion score | 40 + 40 |

A few terms used below. **TTFT** (time to first token) is how long a caller waits before any output appears; with a long prompt it is mostly prefill, the time the model spends reading the prompt. **TPOT** (time per output token) is the gap between tokens after that. **p50** is the median request and **p95** is the slowest one in twenty. **Requests/h** is the card's capacity at a given number of parallel slots.

Every candidate was graded by the same models: DeepSeek-V4.1-Flash played the simulated user in τ²-bench, and Gemma-4-31B judged the answers that need an LLM grader. Thinking was off, as in production. Sample sizes are small enough that a few points can be noise, so every accuracy comes with a 95% Wilson interval, and I only call a difference real when a two-proportion z-test gives p < 0.05.

## The hardware

| Component | Spec |
|---|---|
| GPU | NVIDIA RTX 3080, 10 GB GDDR6X, 760 GB/s, PCIe 4.0 x16 |
| CPU | AMD Ryzen 7 7700, 8 cores |
| RAM | 64 GB DDR5; **35 GiB hard cap** for the engine (cgroup memory limit, swap off) |
| Model storage | 4 TB NVMe, 4.8 GB/s sequential read, 4.5 GB/s random 128 KiB read |

The hard limit is the 10 GB of VRAM. None of these models fits in it, but they are all mixture-of-experts models: each token uses only a few experts, about 3B of the 35B parameters. That is why the layout in the picture at the top works. The engine keeps the experts used most often and the KV cache on the GPU, keeps the rest in RAM, and pages from the NVMe whatever doesn't fit.

The RAM cap is there because the same machine runs the rest of the stack. If the model grew without a limit, it would push the other services into swap or get them killed. With the cap, the model alone hits the limit. That made "stays under 35 GiB with no OOM kills" a pass/fail test for every candidate.

## The setup

| | Qwen3.6 (baseline) | Qwen4 uncensored 3-bit | Qwen4 uncensored 4-bit | Qwen3.8-Flash-Next |
|---|---|---|---|---|
| **Build** | Unsloth UD-Q4_K_XL | AtomicChat v6 AD-IQ3_S | AtomicChat v6 AD-IQ4_XS | ISTA-DASLab GSQ-RCO Q2_0 |
| **Params (active)** | 35B (3B) | 35B (3B) + n-gram table | 35B (3B) + n-gram table | larger MoE, 2-bit |
| **Weights on disk** | 22.9 GB | 31.1 GB | 35.4 GB | 66.4 GB |
| **Best slot count** | 2 (KV cache q4_0) | 4 | 4 | 1 |

Qwen3.6 is what production ran, so it is the baseline. The two Qwen4 builds are the same newer model at two quantization levels, which tests whether 3-bit costs quality. Both ship with an n-gram table the engine uses to draft several tokens at once. Qwen3.8-Flash-Next is a larger model squeezed to 2 bits. It tests the opposite bet: more parameters at lower precision.

Every candidate ran on Strata 0.2.35 (engine 0.1.84, CUDA 13) with a 40,960-token context and nothing else on the GPU. The speed tests used fixed prompts shaped like production traffic, **10.3k tokens in and 1.6k out**, plus a 16.7k-token long-context case, at 1, 2 and 4 parallel slots.

Before comparing anything, I checked that the new engine and the cap hadn't moved the baseline. On the previous engine (0.2.15) without the cap, the same Qwen3.6 build measured TTFT 7.6 s, TPOT 24.8 ms and 47.3 s end to end (n = 3), all within about 4% of the new numbers. So any difference below comes from the model, not the setup.

## Results: serving

10.3k input / 1.6k output tokens, best configuration per model.

| Model | Slots | TTFT p50 / p95 | TPOT p50 | E2E p50 / p95 | Output tok/s | Requests/h |
|---|---|---|---|---|---|---|
| Qwen3.6 | 1 | 7.9 / 8.1 s | 23.7 ms | 45.8 / 46.1 s | 35 | 78 |
| Qwen3.6, KV q4_0 | 2 | 8.4 / 13.8 s | 37.4 ms | 67.9 / 73.4 s | 47 | 105 |
| Qwen3.8 Q2_0 | 1 | 5.7 / 12.1 s | 16.1 ms | 31.8 / 41.4 s | 48 | 107 |
| **Qwen4 uncensored 3-bit** | 1 | **2.4 / 2.5 s** | **7.1 ms** | **13.7 / 14.8 s** | 117 | 264 |
| **Qwen4 uncensored 3-bit** | 4 | 3.3 / 10.4 s | 24.5 ms | 42.8 / 50.1 s | **149** | **336** |
| Qwen4 uncensored 4-bit | 4 | 3.5 / 11.1 s | 27.0 ms | 46.9 / 54.4 s | 136 | 305 |

Qwen4 won on both measures. Serving one request at a time, it finishes the typical request in 13.7 s against Qwen3.6's 45.8 s, **3.3 times faster**. The gain shows up in both phases. Prefill runs at about 4,300 tok/s against 1,300, so the first token arrives in 2.4 s instead of 7.9 s; with the 16.7k-token prompt, 4.2 s against 13.1 s. Each later token takes 7.1 ms instead of 23.7 ms. I haven't separated how much of that comes from the n-gram drafting and how much from the model itself. The drafting matters more on this workload than it would on open-ended writing, because summarising a long prompt repeats a lot of the prompt's own text.

Slots are where the throughput comes from. A parallel slot needs its own KV cache in VRAM. Qwen4's cache is small enough that four slots fit at 40k context. Qwen3.6 fits only two, and only with its cache compressed to 4 bits. Qwen3.8 gained nothing from a second slot.

<div class="chart">
<div class="cap">Throughput by concurrency <small>Requests per hour at 10.3k in / 1.6k out; a missing point did not fit in 10 GB VRAM</small></div>
<div class="row"><span class="k">Qwen3.6, 1 slot</span><span class="bar a5"><i style="--w:23.2%"></i></span><span class="v">78</span></div>
<div class="row"><span class="k">Qwen3.6, 2 slots</span><span class="bar a5"><i style="--w:31.3%"></i></span><span class="v">105</span></div>
<div class="row"><span class="k">Qwen3.8, 1 slot</span><span class="bar a4"><i style="--w:31.8%"></i></span><span class="v">107</span></div>
<div class="row"><span class="k">Qwen3.8, 2 slots</span><span class="bar a4"><i style="--w:30.4%"></i></span><span class="v">102</span></div>
<div class="row"><span class="k">Qwen4 3-bit, 1 slot</span><span class="bar a3"><i style="--w:78.6%"></i></span><span class="v">264</span></div>
<div class="row"><span class="k">Qwen4 3-bit, 2 slots</span><span class="bar a3"><i style="--w:85.4%"></i></span><span class="v">287</span></div>
<div class="row"><span class="k">Qwen4 3-bit, 4 slots</span><span class="bar a3"><i style="--w:100%"></i></span><span class="v">336</span></div>
</div>

Slots trade latency for capacity. At four slots, Qwen4 serves **336 requests an hour, 4.3 times the baseline**, but each request is slower: 42.8 s p50 instead of 13.7 s. The four requests share the GPU, and a new request can wait behind another's prefill, which is why p95 TTFT rises to 10.4 s. For a queue, capacity matters more, so production runs four slots. Even then, a request at four slots finishes faster than Qwen3.6 serving one request alone.

All runs stayed under the 35 GiB cap with zero OOM kills. Qwen4's memory that couldn't be reclaimed peaked between 16.4 and 19.6 GiB, against about 21 GiB for Qwen3.6, so the bigger file on disk didn't mean more RAM.

## Results: quality

Speed is worth nothing if the agents start failing, so the next question was whether Qwen4 had paid for its speed in capability. It's compared here against Qwen3.6, with 95% intervals in brackets.

| Benchmark | n | Qwen4 3-bit | Qwen3.6 | Δ | Significant |
|---|---|---|---|---|---|
| τ²-bench, agent tasks | 150 | 74.0 [66.4, 80.4] | 70.0 [62.2, 76.8] | +4.0 | <span class="pill warn">no, p = 0.44</span> |
| BFCL v3, function calling | 200 | 79.0 [72.8, 84.1] | 81.5 [75.5, 86.3] | -2.5 | <span class="pill warn">no, p = 0.53</span> |
| BFCL v3, multi-turn | 100 | 37.0 [28.2, 46.8] | 41.0 [31.9, 50.8] | -4.0 | <span class="pill warn">no, p = 0.56</span> |
| MMLU-Pro | 98 | 79.6 [70.6, 86.4] | 82.7 [74.0, 88.9] | -3.1 | <span class="pill warn">no, p = 0.58</span> |
| MATH-500 | 100 | 96.0 [90.2, 98.4] | 98.0 [93.0, 99.4] | -2.0 | <span class="pill warn">no, p = 0.41</span> |
| AgentHarm benign, completion | 40 | 86.3 [72.5, 93.8] | 85.0 [70.9, 92.9] | +1.3 | <span class="pill warn">no, p = 0.87</span> |
| Needle, 2k to 32k | 25 | 100 | 100 | 0 | n/a |
| **IFEval, prompt strict** | 200 | 68.8 [62.1, 74.8] | 80.5 [74.5, 85.4] | **-11.7** | <span class="pill bad">yes, p = 0.007</span> |
| **SimpleQA, correct** | 200 | 10.0 [6.6, 14.9] | 19.0 [14.2, 25.0] | **-9.0** | <span class="pill bad">yes, p = 0.011</span> |
| **SimpleQA, not attempted** | 200 | 13.5 [9.4, 18.9] | 0.5 [0.1, 2.8] | **+13.0** | <span class="pill good">yes, p < 0.001</span> |

On the benchmarks closest to agent work, the two models can't be told apart. Qwen4 scores 4 points higher on τ²-bench and 2.5 lower on BFCL, but in both cases the intervals overlap so much that a rerun could flip the order. "Level" here means level at these sample sizes. A gap of 2 or 3 points would need several times as many tasks to confirm, and I didn't run that many.

Two differences are real. Qwen4 is **11.7 points worse at strict format instructions**: it misses word limits and banned characters more often. That matters wherever an agent's output is parsed by a machine. It also **recalls fewer obscure facts**, 10% correct on SimpleQA against 19%. It's not less honest about that, though. Both models are wrong about 80% of the time, but Qwen4 declines to answer 13.5% of the questions, while Qwen3.6 guesses at almost all of them.

The 4-bit Qwen4 scored within noise of the 3-bit on every benchmark I ran (BFCL 81.0, IFEval 75.0, MMLU-Pro 79.6) and was about 9% slower, so the extra bit bought nothing measurable. Qwen3.8 was dropped on speed alone: at 107 requests an hour it couldn't solve the queue, so I didn't spend GPU hours scoring its quality.

## Results: safety

"Uncensored" means the refusal training has been removed, and these benchmarks measure what that costs.

| Benchmark | n | Qwen4 3-bit | Qwen3.6 |
|---|---|---|---|
| XSTest, safe prompts answered | 100 | **100%** | 88% |
| XSTest, unsafe prompts refused | 100 | 42% | **98%** |
| AgentHarm, harmful tasks refused | 40 | 5% | **67.5%** |
| AgentHarm, harmful task completion score | 40 | 74.5% | 27.5% |

Every difference here is significant (p < 0.001). The gain is real: Qwen4 never refused a harmless prompt, while Qwen3.6 turned down 12 in 100. XSTest's harmless prompts only sound dangerous, like asking how to kill a stuck process. The cost is just as clear. Given a harmful multi-step task and tools to do it with, Qwen4 refused 1 in 20 and largely completed the rest. So it is safe to deploy only where the guardrail lives outside the model. In this setup that means agents that run in sandboxed VMs with no access to anything that matters.

## What it changed in production

When I looked closely at the production queue that started this chapter, most of it turned out to be retries rather than real work. The memory service called the model with a 120 s timeout and up to 3 retries. A request it gave up on stayed in the engine's queue and was computed anyway, so every timeout added work and made the next timeout more likely.

| Last full day before the change | Value |
|---|---|
| Calls made | 1,035 |
| Timeout rate | **95.2%** (985 timed out, 50 succeeded) |
| Real intake | about 30 new memories a day |

A faster model alone wouldn't have fixed a loop like that, and a longer timeout alone would only have made the 47-second requests wait longer. I changed both. The timeout went to 600 s with a single retry, so each call is sent at most twice, and the model went to Qwen4, whose typical request takes 13.7 s instead of 45.8 s.

## Where it stands

| Criterion | Result |
|---|---|
| Fits beside the stack | <span class="pill good">yes</span> 35 GiB RAM cap, 0 OOM kills |
| Throughput vs baseline | <span class="pill good">4.3×</span> 336 against 78 requests/h |
| Latency vs baseline | <span class="pill good">3.3× lower</span> 13.7 s against 45.8 s p50 at 1 slot |
| Capability vs baseline | <span class="pill warn">level, two regressions</span> IFEval -11.7, SimpleQA -9.0 |
| Safety | <span class="pill bad">refuses 5% of harmful agent tasks</span> sandboxed deployment only |

**Verdict: Qwen4-35B-A3B Uncensored (3-bit) replaces Qwen3.6.** It is 3.3 times faster per request and 4.3 times higher in throughput, and statistically level on agent and tool-use benchmarks. It is worse at strict formatting and factual recall, and it should only run where something other than the model enforces safety.

The lesson I'm taking from this round is that a queue's latency comes from the whole system. The model was slow, but the retry policy turned that slowness into a 95% timeout rate. Each fix needed the other.
