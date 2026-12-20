---
title: Does a bigger model pay off?
summary: The 35B is 1.8 times slower to decode than the 8B. My first decision suite said it wasn't better, but that suite had a ceiling no model could pass. The corrected journey suite says it is, by a wide margin.
verdict: Yes. On the corrected journey suite the 35B passes 72 of 81 (89%, 95% CI 80 to 94) and the 8B 32 of 81 (40%, CI 30 to 50), p < 0.001. The first suite's 9 of 24 ceiling was a fault in the suite, not a model limit.
date: 2026-11-11
---

[Post 5](/blog/benchmarks-rtx-3080/raw-speed) left the 35B mixture-of-experts model 1.8 times slower at decode and 5.4 times slower at prefill than Qwen3 8B. That's only worth paying for if its decisions are better. So I stopped measuring speed and measured decisions, first with the decision suite from [post 2](/blog/benchmarks-rtx-3080/the-tests), and then, after that suite failed me, with the journey suite.

<div class="stats">
<div><b>72 / 81</b><span>journeys passed by the 35B, 89% (95% CI 80 to 94)</span></div>
<div><b>32 / 81</b><span>journeys passed by the 8B, 40% (95% CI 30 to 50)</span></div>
<div><b>p &lt; 0.001</b><span>the gap is far outside noise</span></div>
<div><b>2.2–2.5×</b><span>longer to run the old suite on the 35B: 128 min against 52 and 57</span></div>
</div>

## The first suite said no

The decision suite asks the model for the one judgement my agent makes on every request: start a task, ask, schedule it, answer, or do it yourself. I ran three setups: the 8B on Ollama in fast and thinking modes, the 8B again to measure run-to-run noise, and the 35B on Strata. Every case runs three times, for 438 samples per setup.

| Suite | 8B run 1 | 8B run 2 | 35B | 35B vs 8B |
|---|---|---|---|---|
| Triage, fast | 52 | 50 | 50 | <span class="pill">level</span> |
| Triage, thinking | 47 | 47 | 52 | <span class="pill good">+5</span> |
| Freeform, fast | 63 | 63 | 49 | <span class="pill bad">−14</span> |
| Freeform, thinking | 62 | 59 | 53 | <span class="pill bad">−6 to −9</span> |
| Delegate | 51 | 51 | 54 | <span class="pill good">+3</span> |
| **All, of 438** | 275 (62.8%) | 270 (61.6%) | 258 (58.9%) | <span class="pill warn">not significant, p = 0.24</span> |

Taken at face value, the 35B lost overall. A significance test says otherwise: 258 against 275 out of 438 is within noise (p = 0.24), and the 8B's own two runs differed by 5. On this suite the two models were indistinguishable.

The one large gap was a single category. The 35B scored 0 of 15 on live-data requests (weather, scores, news, web search), in both modes, while the 8B scored 15. Because the model and the engine changed together, I couldn't tell whether that was the model or the engine's chat template.

The cost side was clear, though. The 35B took 2.2 to 2.5 times as long to get through the suite:

| Suite | Seconds per case: 8B (two runs) | 35B | 35B vs 8B |
|---|---|---|---|
| Triage, fast | 0.8 · 1.7 | 2.4 | <span class="pill bad">1.4–3×</span> |
| Triage, thinking | 7.2 · 6.3 | 39.8 | <span class="pill bad">5.5–6.3×</span> |
| Freeform, fast | 3.1 · 3.1 | 15.9 | <span class="pill bad">5.1×</span> |
| Freeform, thinking | 20.9 · 24.0 | 20.7 | <span class="pill good">level</span> |
| Delegate | 0.8 · 0.8 | 1.8 | <span class="pill bad">2.3×</span> |

Most of the freeform gap comes from [post 6](/blog/benchmarks-rtx-3080/engines-head-to-head)'s finding. In my run Strata didn't reuse the 10k-token tool catalog between turns, so every case re-read it from scratch. Thinking was cheap on the 8B (about 9 times the fast time on triage) and expensive on the 35B (about 17 times).

So the first answer was: no better, and more than twice as slow. Stay on the 8B.

## The ceiling that wasn't the model

One number didn't fit. In the hardest category, "start a task now", every run landed on 9 of 24.

<div class="chart">
<div class="cap">"Start a task now" cases correct <small>24 samples per run; two different models, two engines, two modes</small></div>
<div class="row"><span class="k">8B, four runs</span><span class="bar a2"><i style="--w:37.5%"></i></span><span class="v">9 · 9 · 9 · 9</span></div>
<div class="row"><span class="k">35B, four runs</span><span class="bar a4"><i style="--w:37.5%"></i></span><span class="v">9 · 9 · 9 · 10</span></div>
</div>

Two models of very different size, on two engines, in two modes, scored the same 9 of 24 in 11 of 12 runs. Real model differences don't produce a result that flat. Every failure was the same kind, "started a task but chose no skill", and when I looked, those cases asked for skills that didn't exist in the catalog. No model could pass them. The triage suite also scored capability and live-data cases that triage has no tools to answer, which explains the 0 of 15.

The suite was capping every score. A model swap couldn't fix that, so I fixed the instrument.

## The corrected result

The corrected suite dropped the unreachable cases and added a 95% interval. More importantly, I replaced it as the main measure with the journey suite from [post 2](/blog/benchmarks-rtx-3080/the-tests). That suite doesn't stop at the first decision. It checks the whole run: the calls made, the state of the fake world afterwards and the final answer. Both models ran its 27 scenarios three times.

| Journey suite, 81 samples | Passed | Rate | 95% CI |
|---|---|---|---|
| 35B-A3B, Strata | 72 | 89% | 80 to 94 |
| Qwen3 8B, Ollama | 32 | 40% | 30 to 50 |

The gap is 49 points, with intervals far apart (p < 0.001). Even allowing for the three samples of each scenario not being independent, which makes the real interval wider, the result doesn't change. The method and the failure cases are written up in [Knowing it works: evals](/blog/wtf-is-agent/knowing-it-works).

## Where it stands

| Criterion | Result | |
|---|---|---|
| Fits, resident, shareable | 8B: 8.3 GB at 40k context. 35B: needs other services paused ([post 8](/blog/benchmarks-rtx-3080/parallel-and-vision)) | <span class="pill warn">8B only</span> |
| Fast enough | 8B: 101 to 109 tok/s decode, 0.36 s cold TTFT at 1k. 35B: 54 tok/s | <span class="pill good">both usable</span> |
| Decisions I would trust | 35B 72/81 against 8B 32/81 on journeys | <span class="pill good">35B</span> |
| Easy to run | 8B: one Ollama deployment. 35B: a separate engine | <span class="pill warn">8B</span> |

**Verdict: the bigger model pays off on quality.** The 35B passes more than twice as many journeys as the 8B, a gap well outside noise, so its slower decode is worth paying. The first suite said the opposite only because it capped every model at the same score. The lesson I'm keeping: when two very different models hit the same ceiling, check the instrument before you swap the model.

What's still open is fit. The 35B can't stay resident beside the rest of the stack. Next: whether parallel slots and image input change that.
