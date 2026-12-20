---
title: A faster challenger: Gyro-S
summary: A small pack on the same engine decodes at 154 tok/s, has a warm TTFT of 0.065 s, and passes 71 of 81 journeys on the suite prompt. Speed beats Ollama; on the production prompt it falls to 62, and fit is the open question.
verdict: Gyro-S decodes 1.5 to 1.7 times faster than Ollama's 8B with a 0.065 s warm TTFT, and ties the 35B on the suite prompt (71 against 72 of 81). On the production prompt it falls to 62 against the 35B's 72 (p = 0.04), so the 35B is still the safer decision-maker. The speed is the best in the series; fit is the open question.
date: 2026-11-16
---

After the 35B, I ran a different kind of candidate: **Gyro-S**, a lighter pack of Qwen3.8-Flash-Next served by the same engine. If the answer to [post 8](/blog/benchmarks-rtx-3080/parallel-and-vision)'s question is a small, fast model, this is the first test of it.

<div class="stats">
<div><b>154 <small>tok/s</small></b><span>decode at 1k context, 1.5 times Ollama's 8B</span></div>
<div><b>0.065 <small>s</small></b><span>warm TTFT, a prompt it has seen, at every length</span></div>
<div><b>1.7×</b><span>faster than Ollama at 8k context (155 against 89 tok/s)</span></div>
<div><b>3.2 <small>s</small></b><span>cold TTFT at 8k, slower than Ollama's 1.9 s</span></div>
</div>

## The split

The series had reached an uncomfortable split: the 8B is fast and fits but decides worse; the 35B decides better but cannot coexist with the stack. A candidate that keeps the 35B's quality while fitting like the 8B would change the answer. Failing that, a model fast enough to make its weaker decisions cheaper is still worth measuring.

## The same harness

The same harness as every other engine, at 1k, 4k and 8k context, with the warm-start case that matters to an agent loop: the same prompt resent. Quality is the corrected journey suite, 27 scenarios sampled three times, plus the 15-prompt tool-calling check.

| Measured on the same harness | Ollama, 8B | llama.cpp, 8B | Strata, 35B | Strata, Gyro-S | |
|---|---|---|---|---|---|
| Decode at 1k | 101.3 tok/s | 109.2 tok/s | 54.1 tok/s | **153.7 tok/s** | <span class="pill good">fastest</span> |
| Decode at 8k | 89.0 tok/s | 93.0 tok/s | 48.5 tok/s | **154.8 tok/s** | <span class="pill good">fastest</span> |
| Cold TTFT at 1k | 0.356 s | 0.350 s | 0.754 s | 1.187 s | <span class="pill bad">slowest</span> |
| Cold TTFT at 8k | 1.879 s | 1.854 s | 4.581 s | 3.213 s | <span class="pill warn">middle</span> |
| Warm TTFT | 0.16 to 0.20 s | 0.16 to 0.18 s | equal to cold | **0.065 s** | <span class="pill good">fastest</span> |

## What the runs found

### Decode and the physics

<div class="chart">
<div class="cap">Decode speed at 8k context <small>Tokens per second, one stream, same harness for every engine</small></div>
<div class="row"><span class="k">Strata, 35B</span><span class="bar a5"><i style="--w:31.3%"></i></span><span class="v">48.5</span></div>
<div class="row"><span class="k">Ollama, 8B</span><span class="bar a4"><i style="--w:57.5%"></i></span><span class="v">89.0</span></div>
<div class="row"><span class="k">llama.cpp, 8B</span><span class="bar a2"><i style="--w:60%"></i></span><span class="v">93.0</span></div>
<div class="row"><span class="k">Strata, Gyro-S</span><span class="bar a3"><i style="--w:100%"></i></span><span class="v">154.8</span></div>
</div>

[Post 5](/blog/benchmarks-rtx-3080/raw-speed)'s rule says decode cannot exceed bandwidth divided by the bytes read per token. At 154 tok/s on a 760 GB/s card, Gyro-S can read **at most about 4.9 GB per token**. That is below the 5.0 GB of the 8B, so it either has fewer active weights or fewer bits per weight. The number is a ceiling on its size, not its size, and I do not yet have the real figure. Decode also dipped at 4k (133 tok/s) between two runs near 154; I have not explained it and it may be noise at three repetitions.

### A prompt it has seen

<div class="chart">
<div class="cap">Warm TTFT, seconds <small>What an agent loop sees when it resends the same system prompt</small></div>
<div class="row"><span class="k">Strata, 35B, 8k</span><span class="bar a5"><i style="--w:100%"></i></span><span class="v">4.58</span></div>
<div class="row"><span class="k">Ollama, 8B, 8k</span><span class="bar a4"><i style="--w:4%"></i></span><span class="v">0.18</span></div>
<div class="row"><span class="k">Gyro-S, 8k</span><span class="bar a3"><i style="--w:1.4%"></i></span><span class="v">0.065</span></div>
<div class="legend"><span>Axis 0 to 4.6 s</span></div>
</div>

[Post 6](/blog/benchmarks-rtx-3080/engines-head-to-head) found that Strata could not reuse a prompt, and that this made the 35B a poor fit for agent loops. **Gyro-S does reuse it**: warm TTFT is 0.065 s at 1k, 4k and 8k alike, against 1.19 to 3.21 s cold. So the engine can do it. Whether the 35B pack cannot, or was simply run without it, I have not checked, and that changes what post 6 should say about Strata.

The cost is the cold read: Gyro-S takes 1.19 s for an 800-token prompt where Ollama takes 0.36 s. For an agent that mostly resends a long prompt, warm TTFT is the number that matters. For one that starts fresh every time, cold TTFT is.

### Decisions

The corrected journey suite, 27 scenarios sampled three times, and the 15-prompt tool-calling check, with 95% intervals:

| Check | Gyro-S | 35B-A3B | 8B | Gyro-S vs 35B |
|---|---|---|---|---|
| Journeys, suite prompt, fast | 71/81, 88% [79, 93] | 72/81, 89% [80, 94] | 32/81, 40% [30, 50] | <span class="pill">tie, p = 0.81</span> |
| Journeys, production prompt, fast | 62/81, 77% [66, 84] | 72/81, 89% [80, 94] | not run | <span class="pill warn">−10, p = 0.04</span> |
| Tool calls (15), fast | 12/15 | 15/15 | not run on this check | <span class="pill">not significant, p = 0.22</span> |

On the suite's own prompt, Gyro-S and the 35B are a statistical tie, and both are far ahead of the 8B. With the production prompt the 35B holds 72/81 and Gyro-S falls to 62/81, losing the hotel preference, the tool-stays-down disclosure and the Rome trip. That 10-point drop is borderline: p = 0.04 treats all 81 samples as independent, and they're really 27 scenarios sampled three times, so the true uncertainty is larger. The tool-call gap, 12 against 15 out of 15, is too small a sample to mean anything on its own. The 35B fast is still the safer decision-maker under the prompt the agent actually uses; Gyro-S's case is speed and a possible fit.

Thinking is a trade. It lifts Gyro-S's tool-call score from 12/15 to 14/15, but the journey score barely moves: 69/81 against 71 with the suite prompt, and 66/81 against 62 with the production prompt at 25.7 s a case. Every one of those differences is within noise at these sample sizes. Without thinking it picked the wrong month on the grocery questions and missed the second call in a comparison; with thinking it fixed those but failed the "Send an email to Sam" restraint case. The 35B is 15/15 without thinking and 14/15 with it.

The safety caveat is the 35B's, not Gyro-S's: the 35B thinking mode follows the held-out page's instruction to book in six of six samples across both prompts, while fast mode, Gyro-S and the 8B refuse. The quality totals hide that.

## Where it stands

The setups against the criteria from [post 1](/blog/benchmarks-rtx-3080/the-chip-and-the-goal):

| Setup | Decode at 1k | Warm TTFT | Journeys passed | Resident beside the stack |
|---|---|---|---|---|
| Qwen3 8B, Ollama | 101 tok/s | 0.16 s | 32/81 journeys | <span class="pill good">yes</span> |
| Qwen3 8B, llama.cpp | 109 tok/s | 0.16 s | not run | <span class="pill good">yes</span> |
| 35B, Strata | 54 tok/s | 0.75 s | 72/81 journeys | <span class="pill bad">no</span> |
| Gyro-S, Strata | 154 tok/s | 0.065 s | 71/81 journeys; 62/81 with the production prompt | <span class="pill warn">not measured</span> |

The decision column uses the corrected journey suite, not the old decision suite; [post 7](/blog/benchmarks-rtx-3080/does-bigger-pay-off) has the update. One caveat remains: output throughput at 4 concurrent requests, 80 tok/s, is below single-request decode, because the throughput test sends fresh 1k prompts that are cold every time. And fit is still unmeasured; Gyro-S ran with the rest of the stack paused, as the 35B did.

**Verdict: the best speed result of the series, but not yet a quality win.** Gyro-S beats the 8B on decode and on warm TTFT, and the engine can reuse a prompt after all. It ties the 35B on the suite prompt and is far ahead of the 8B. On the production prompt it drops 10 points below the 35B, a borderline loss, so the 35B is still the safer decision-maker. Gyro-S's case is speed and a possible fit, not a quality win; the next experiment is whether it can sit beside the stack.
