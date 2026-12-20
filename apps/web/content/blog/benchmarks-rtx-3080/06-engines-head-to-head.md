---
title: Engines head to head
summary: Ollama against the llama.cpp server underneath it, then a third engine that did not reuse a prompt in my run. Decode tok/s, cold and warm TTFT, and output throughput at 1, 2 and 4 concurrent requests.
verdict: Stay on Ollama: it costs 2 to 8% decode speed and under 6% TTFT. In my run Strata did not reuse a prompt, which made warm TTFT 42 times slower.
date: 2026-11-11
---

[Post 3](/blog/benchmarks-rtx-3080/vllm-first) chose Ollama for operations and left a doubt: does it cost speed compared with the llama.cpp server it runs on? I put the same model, prompts and client in front of both, then later added a third engine.

<div class="stats">
<div><b>2–8%</b><span>decode speed Ollama gives up to llama.cpp</span></div>
<div><b>&lt; 6%</b><span>cold TTFT Ollama gives up</span></div>
<div><b>2.5×</b><span>output throughput at 4 concurrent requests from a 4-slot llama.cpp server</span></div>
<div><b>42×</b><span>slower warm TTFT on Strata, which did not reuse a prompt in my run</span></div>
</div>

## The comparison

An engine can cost speed in three places. **Decode tok/s** is the easy one, and it's mostly set by the hardware. **TTFT** depends on prefill and on prompt reuse. An agent resends a long system prompt every turn, so an engine that caches the prompt answers a repeated one (warm TTFT) far faster than a new one (cold TTFT). **Output throughput under concurrency** depends on batching: one pass over the weights can serve several requests at once, if the engine runs them in parallel slots.

The same model, prompts and client in front of Ollama and the llama.cpp server. Later, Strata, a different engine, ran the 35B mixture-of-experts model through the same harness. The model differs from the other runs, so compare engine behaviour, not absolute speed.

| Engine | Decode at 1k | Warm TTFT, 14k | Output throughput, 4 concurrent | |
|---|---|---|---|---|
| Ollama, 8B | 101 tok/s | 0.20 s | 77 tok/s | <span class="pill good">keep</span> |
| llama.cpp server, 8B | 109 tok/s | 0.16 s | 226 tok/s with 4 slots | <span class="pill good">if agents run in parallel</span> |
| Strata, 35B | 54 tok/s | 8.27 s | 47 tok/s, same as 1 request | <span class="pill bad">no prompt reuse in this run</span> |

## What the comparison found

### Ollama against llama.cpp

| Context | Prompt tokens | Decode: Ollama | Decode: llama.cpp | Cold TTFT: Ollama | Cold TTFT: llama.cpp |
|---|---|---|---|---|---|
| 1k | about 800 | 101.3 tok/s | 109.2 tok/s <span class="pill good">+7.8%</span> | 0.356 s | 0.350 s |
| 8k | 6,138 | 89.0 tok/s | 93.0 tok/s <span class="pill good">+4.5%</span> | 1.879 s | 1.854 s |
| 14k | about 10,460 | 80.2 tok/s | 82.0 tok/s <span class="pill good">+2.1%</span> | 3.430 s | 3.253 s |

Ollama's cost is small at every length: 2 to 8% of decode and under 6% of TTFT, shrinking as the context grows. Warm TTFT, the same prompt again, is 0.16 to 0.20 s on both, so both reuse the cache. Against the 151 tok/s ceiling from [post 5](/blog/benchmarks-rtx-3080/raw-speed):

<div class="chart">
<div class="cap">Decode speed against the bandwidth ceiling <small>Qwen3 8B Q4_K_M; the line is 151 tok/s</small></div>
<div class="row"><span class="k">Ceiling</span><span class="bar"><i style="--w:100%"></i></span><span class="v">151</span></div>
<div class="row"><span class="k">Engine bench, empty</span><span class="bar a3"><i style="--w:79%"></i><u style="--at:100%"></u></span><span class="v">119.3 · 79%</span></div>
<div class="row"><span class="k">llama-server, 1k</span><span class="bar a2"><i style="--w:72.3%"></i><u style="--at:100%"></u></span><span class="v">109.2 · 72%</span></div>
<div class="row"><span class="k">Ollama, 1k</span><span class="bar a4"><i style="--w:67.1%"></i><u style="--at:100%"></u></span><span class="v">101.3 · 67%</span></div>
<div class="row"><span class="k">llama-server, 14k</span><span class="bar a2"><i style="--w:54.3%"></i><u style="--at:100%"></u></span><span class="v">82.0 · 54%</span></div>
<div class="row"><span class="k">Ollama, 14k</span><span class="bar a4"><i style="--w:53.1%"></i><u style="--at:100%"></u></span><span class="v">80.2 · 53%</span></div>
</div>

Speed falls as context grows because every generated token must also read the whole KV cache, so the bytes per token rise even though the weights do not. The gap between engines shrinks for the same reason: at long context the KV reads dominate and the engine matters less.

### Concurrency is where the gap opens

<div class="chart">
<div class="cap">Output throughput with N concurrent requests <small>Total output tokens per second across all requests, 1k-token prompts</small></div>
<div class="row"><span class="k">Ollama, 1 / 2 / 4</span><span class="bar a4"><i style="--w:33%"></i></span><span class="v">83 · 75 · 77</span></div>
<div class="row"><span class="k">llama-server, default</span><span class="bar a2"><i style="--w:35%"></i></span><span class="v">79 · 82 · 82</span></div>
<div class="row"><span class="k">llama-server, 4 slots</span><span class="bar a3"><i style="--w:98%"></i></span><span class="v">89 · 158 · 226</span></div>
<div class="legend"><span>Bars show the 4-in-flight case. Axis 0 to 230 tok/s</span></div>
</div>

With one slot per model, extra requests wait in a queue and total throughput stays flat near 80 tok/s. With four slots, four concurrent requests deliver **226 tok/s, 2.5 times a single request**, while each request's own decode slows from 89 to about 57 tok/s. One pass over the weights can serve several streams, so batching buys throughput at the cost of per-request speed. The 4-slot run covered only the 1k context point.

### A third engine: Strata

| | Ollama, 8B | llama.cpp, 35B best split | Strata, 35B |
|---|---|---|---|
| Decode at 1k | 101.3 tok/s | 67.5 tok/s | 54.1 tok/s |
| Decode at 14k | 80.2 tok/s | not measured | 44.2 tok/s |
| Cold TTFT, 8k | 1.88 s | not measured | 4.58 s |
| Warm TTFT, 14k | 0.20 s | not measured | 8.27 s |
| Output throughput, 4 concurrent | 77 tok/s | not measured | 47 tok/s, same as 1 request |

On Strata, warm TTFT equals cold TTFT at every length: 4.58 s against 4.58 s at 8k, and 0.75 s against 0.75 s at 1k. In this run it did not reuse a cached prompt, while Ollama does. I ran only the 35B pack, so I couldn't tell whether that was the engine, the pack or a setting. ([Post 9](/blog/benchmarks-rtx-3080/a-faster-challenger) later showed that the engine can reuse a prompt with a different pack.) For an agent that resends a 10k-token catalog every turn, that is a **42× difference** at 14k. Strata does process long prompts about 1.5 times faster than llama.cpp's best split (about 1,300 against 840 tok/s) and generates about 20% slower, with a different quantization, so treat that as rough.

## What I learned

| Question | Answer | |
|---|---|---|
| Fits | 8B at 40k, 8.3 GB ([post 4](/blog/benchmarks-rtx-3080/fitting-a-model)) | <span class="pill good">held</span> |
| Decode | 79% of the ceiling empty, 53 to 72% at 1k to 14k context | <span class="pill good">held</span> |
| Prompt speed | Over 4,000 tok/s, ceiling assumption was wrong ([post 5](/blog/benchmarks-rtx-3080/raw-speed)) | <span class="pill bad">corrected</span> |
| What does Ollama cost? | 2 to 8% decode, under 6% TTFT | <span class="pill good">small</span> |
| Can an engine reuse a prompt? | Ollama and llama.cpp yes. Strata, with the 35B pack in this run, no | <span class="pill bad">decides it</span> |

**Stay on Ollama.** It costs 2 to 8% against the engine underneath, and gives me model management for free. If agents ever run in parallel, a llama-server with 4 slots gives 2.5 times the throughput. Strata, as I ran it, is out for agent loops until it reuses a prompt, because without that a 0.2 s warm TTFT becomes 8 s. On the models I have run, speed is settled. Whether a bigger model is worth its cost is a quality question, and that is next.
