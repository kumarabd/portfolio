---
title: vLLM first, and why it did not stay
summary: April to September. The serious serving engine took the whole card, sharing the card did not hold, and the budget explains both.
verdict: vLLM claimed 8.5 of 10 GiB for a 7B model and sharing failed twice, so Ollama became the only thing on the GPU.
date: 2026-04-19
---

The goal from [post 1](/blog/benchmarks-rtx-3080/the-chip-and-the-goal) was one card carrying many jobs. The first engine I reached for was the one built for serious inference, and it taught me the most important rule about this card quickly: **fitting and sharing are different questions.**

<div class="stats">
<div><b>8.5 <small>GiB</small></b><span>claimed by vLLM for a 7B model</span></div>
<div><b>1.5 <small>GiB</small></b><span>left for everything else</span></div>
<div><b>4</b><span>weeks that GPU time-slicing lasted</span></div>
<div><b>0</b><span>requests a resident chat model received in 72 hours</span></div>
</div>

## The problem

A model on a GPU needs three kinds of memory:

- **Weights**: parameters × bytes per parameter. A 7B model is 14 GB in FP16 and roughly a third of that at 4 bits.
- **KV cache**: the attention keys and values for every token in the context, which grows with context length and with the number of requests in flight.
- **Overhead**: the CUDA context, framework buffers and activations, commonly several hundred megabytes up to a gigabyte.

Only the weights are fixed. The KV cache is a budget you choose, and that is where engines differ.

<div class="chart">
<div class="cap">VRAM budget over time <small>GiB of the 10 GiB card. Aug and Sep are planned allocations; Oct is measured and derived.</small></div>
<div class="vram"><span class="k">Jun · vLLM</span><div class="stack"><i style="--g:8.5;--bg:#a16207">vLLM 8.5</i><i class="free" style="--g:1.5">1.5 free</i></div></div>
<div class="vram"><span class="k">Aug · Ollama + STT</span><div class="stack"><i style="--g:4;--bg:#1c1a24">OCR 4.0</i><i style="--g:.4;--bg:#0f766e"></i><i style="--g:1.7;--bg:#6b6677">KV 1.7</i><i style="--g:3;--bg:#be185d">WhisperLive 3.0</i><i class="free" style="--g:.9"></i></div></div>
<div class="vram"><span class="k">Sep · Ollama</span><div class="stack"><i style="--g:4;--bg:#1c1a24">OCR 4.0</i><i style="--g:.4;--bg:#0f766e"></i><i style="--g:1.7;--bg:#6b6677">KV 1.7</i><i class="free" style="--g:3.9">3.9 free</i></div></div>
<div class="vram"><span class="k">Oct · Qwen3 8B</span><div class="stack"><i style="--g:4.7;--bg:#1c1a24">weights 4.7</i><i style="--g:3;--bg:#4338ca">KV 3.0</i><i style="--g:.6;--bg:#6b6677"></i><i style="--g:.3;--bg:#0f766e"></i><i class="free" style="--g:1.4">1.4 free</i></div></div>
<div class="legend"><span><i style="--bg:#a16207"></i>vLLM (all in)</span><span><i style="--bg:#1c1a24"></i>model weights</span><span><i style="--bg:#4338ca"></i>KV cache</span><span><i style="--bg:#6b6677"></i>overhead</span><span><i style="--bg:#0f766e"></i>embedder</span><span><i style="--bg:#be185d"></i>real-time STT</span></div>
</div>

## The design

vLLM is built for throughput: continuous batching, a paged KV cache, many concurrent requests. On paper it is the serious option. On this card it had one visible problem: it claimed 90% of the card up front and carved its own pool for the KV cache. That is good engineering for a dedicated server and the wrong shape for a shared card. The weights of a 7B 4-bit model were a fraction of the 8.5 GiB it took, and the rest was reserved for concurrency I was not using.

The second attempt was to share the card directly. Ollama loads and unloads models on demand, so several can coexist. I put an embedder on it, then an OCR model, then added real-time speech to text through GPU time-slicing, which makes one GPU look like two so two services can each claim one.

Time-slicing shares the schedule, not the memory. Both services could start, but they still shared one 10 GiB pool, and the 3 GiB for speech to text was never verified under load. The arrangement lasted about four weeks. Meanwhile the chat model that was holding VRAM had received zero requests in 72 hours.

Two rules came out of it: treat the budget as a sum that has to hold with every service running, and give nothing VRAM without measured traffic.

| Need | vLLM | Ollama |
|---|---|---|
| Share the GPU with other models | <span class="pill bad">wants the whole card</span> | <span class="pill good">loads on demand</span> |
| Several models resident | <span class="pill bad">no</span> | <span class="pill good">up to two</span> |
| Many concurrent requests | <span class="pill good">its strength (not benchmarked here)</span> | <span class="pill warn">one parallel request per model</span> |

## Where it stands

Against the starting position from [post 1](/blog/benchmarks-rtx-3080/the-chip-and-the-goal):

| Criterion | Status | |
|---|---|---|
| Fits, resident, shareable | vLLM took 8.5 of 10 GiB. Time-slicing shared the schedule, not the memory | <span class="pill bad">sharing failed twice</span> |
| Fast enough | Not measured yet. vLLM was never benchmarked head to head | <span class="pill">untested</span> |
| Decisions I would trust | Not measured yet | <span class="pill">untested</span> |
| Easy to run | vLLM needed a separate serving stack and a version pin. Ollama is one service | <span class="pill warn">Ollama simpler</span> |

**Verdict: Ollama, for operational reasons.** I never benchmarked vLLM, so I will not claim it is slower. What I can say is that it wants the whole card, my workload is one user plus agents, and everything else on this GPU got simpler once it left. vLLM would win on a dedicated card with many concurrent users.

Next: with one engine chosen, which model fits.
