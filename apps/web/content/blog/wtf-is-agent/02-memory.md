---
title: Memory: remember, cite, forget
summary: Three layers, one provenance trail, and a forget that follows it. What I built, rebuilt and surveyed for an agent's long-term memory.
verdict: Store the raw text, keep facts small, derive everything else, and make every belief point back to its source so it can be traced and forgotten. The design is built; two journeys pass, but a memory benchmark is still missing.
date: 2026-06-03
---

An agent that forgets is a chatbot, so memory was the first thing I built. It was also the thing I rebuilt most. The first version was too clever.

<div class="diagram">
<div class="cap">Three layers, one trail <small>Every record points to what it was formed from. Forgetting a payload walks that trail upward.</small></div>
<svg viewBox="0 0 760 330" role="img" aria-label="Three layers: raw payloads at the bottom, facts in the middle, observations and profiles on top, joined by provenance edges. Forgetting one payload removes the facts only it supported and the observation formed from them.">
<g class="dl" style="--d:.1s"><rect class="box" style="--k:#4338ca" x="20" y="28" width="540" height="76" rx="14"/><use href="#i-eye" x="526" y="36" width="12" height="12" class="ico"/><text class="tag" style="--k:#4338ca" x="32" y="44">Derived: what the system concluded</text></g>
<g class="dl" style="--d:.2s"><rect class="box" style="--k:#0f766e" x="20" y="128" width="540" height="76" rx="14"/><use href="#i-file-text" x="526" y="136" width="12" height="12" class="ico"/><text class="tag" style="--k:#0f766e" x="32" y="144">Base: what it was told, as small facts</text></g>
<g class="dl" style="--d:.3s"><rect class="box" style="--k:#6b6677" x="20" y="228" width="540" height="76" rx="14"/><use href="#i-message-square" x="526" y="236" width="12" height="12" class="ico"/><text class="tag" style="--k:#6b6677" x="32" y="244">Raw: the text exactly as sent</text></g>
<g style="--k:#0f766e">
<path class="de" pathLength="1" style="--d:.9s" d="M295 84 C295 118 325 118 325 156"/>
<path class="de" pathLength="1" style="--d:1s" d="M465 84 C465 118 325 118 325 156"/>
<path class="de" pathLength="1" style="--d:1.1s" d="M325 190 V256"/>
<g class="fg"><path class="de" pathLength="1" style="--d:.9s" d="M125 84 C125 118 105 118 105 156"/><path class="de" pathLength="1" style="--d:.95s" d="M125 84 C125 118 195 118 195 156"/><path class="de" pathLength="1" style="--d:1.1s" d="M105 190 C105 220 140 224 155 256"/><path class="de" pathLength="1" style="--d:1.15s" d="M195 190 C195 220 170 224 155 256"/></g>
</g>
<g class="fg"><g class="dn tint" style="--d:.5s;--k:#4338ca"><rect x="70" y="50" width="110" height="34" rx="9"/><use href="#i-eye" x="76" y="56" width="10" height="10" class="ico"/><text x="125" y="72" text-anchor="middle" style="font-size:12.5px">Observation</text></g></g>
<g class="dn tint" style="--d:.55s;--k:#4338ca"><rect x="240" y="50" width="110" height="34" rx="9"/><use href="#i-eye" x="246" y="56" width="10" height="10" class="ico"/><text x="295" y="72" text-anchor="middle" style="font-size:12.5px">Observation</text></g>
<g class="dn tint" style="--d:.6s;--k:#4338ca"><rect x="410" y="50" width="110" height="34" rx="9"/><use href="#i-user" x="416" y="56" width="10" height="10" class="ico"/><text x="465" y="72" text-anchor="middle" style="font-size:12.5px">Entity profile</text></g>
<g class="fg"><g class="dn tint" style="--d:.7s;--k:#0f766e"><rect x="70" y="156" width="70" height="34" rx="9"/><use href="#i-file-text" x="76" y="162" width="10" height="10" class="ico"/><text x="105" y="178" text-anchor="middle" style="font-size:12.5px">fact</text></g><g class="dn tint" style="--d:.75s;--k:#0f766e"><rect x="160" y="156" width="70" height="34" rx="9"/><use href="#i-file-text" x="166" y="162" width="10" height="10" class="ico"/><text x="195" y="178" text-anchor="middle" style="font-size:12.5px">fact</text></g></g>
<g class="dn tint" style="--d:.8s;--k:#0f766e"><rect x="290" y="156" width="70" height="34" rx="9"/><use href="#i-file-text" x="296" y="162" width="10" height="10" class="ico"/><text x="325" y="178" text-anchor="middle" style="font-size:12.5px">fact</text></g>
<g class="fg"><g class="dn" style="--d:.9s;--k:#6b6677"><rect x="95" y="256" width="120" height="34" rx="9"/><use href="#i-message-square" x="101" y="262" width="10" height="10" class="ico"/><text x="155" y="278" text-anchor="middle" style="font-size:12.5px">payload A</text></g></g>
<g class="dn" style="--d:1s;--k:#6b6677"><rect x="265" y="256" width="120" height="34" rx="9"/><use href="#i-message-square" x="271" y="262" width="10" height="10" class="ico"/><text x="325" y="278" text-anchor="middle" style="font-size:12.5px">payload B</text></g>
<g class="dl" style="--d:1.4s"><g class="fg"><use href="#i-trash-2" x="576" y="48" width="12" height="12" class="ico" style="color:#be185d"/></g><use href="#i-route" x="576" y="178" width="12" height="12" class="ico" style="color:#6b6677"/><text class="big" x="596" y="60">forget(payload A)</text><text class="sub" x="596" y="82">removes the payload,</text><text class="sub" x="596" y="98">the facts only it supported,</text><text class="sub" x="596" y="114">and every conclusion</text><text class="sub" x="596" y="130">formed from them.</text><text class="big" x="590" y="190" style="font-size:13px">why do you believe this?</text><text class="sub" x="596" y="212">walk the edges down to</text><text class="sub" x="596" y="228">the words you said.</text></g>
</svg>
</div>

<div class="stats">
<div><b>3</b><span>layers: raw text, facts, conclusions</span></div>
<div><b>1</b><span>provenance table joining every kind of record</span></div>
<div><b>3</b><span>clocks per fact: happened, told, stored</span></div>
<div><b>2</b><span>memory journeys in the suite; the 35B passed all six samples</span></div>
</div>

## The first build

I started with a mining pipeline. It read conversations, pulled out entities and rules, clustered them into a knowledge graph, and consolidated in the background. It looked like the right shape: facts flowing into a graph, the graph getting smarter over time.

The problem was that every belief was a conclusion built on a guess. Nothing pointed back to the words that produced it, so when a fact was wrong I could not say why. The pipeline was also heavy: mining, clustering and consolidation each had their own failure modes, and none of them was easy to test. I took the whole thing out once the rebuild replaced it.

## The rebuild

I rebuilt memory on a published design, following Hindsight's four operations: **retain** (store a payload, extract facts), **recall** (find what is relevant), **reflect** (answer a question over what is stored) and **mental models** (a written answer about the user that is refreshed and cites its sources).

The rule underneath is one sentence: **every belief the agent holds must point back to the words it came from.**

Three layers: raw text at the bottom, small facts in the middle, conclusions on top. One provenance table joins every kind of record, so a profile, a relation and an observation all cite their sources the same way. Forgetting a payload walks the trail upward and removes the facts only it supported, and every conclusion formed from them.

## What I decided

| Decision | Why | The lesson behind it |
|---|---|---|
| Store the raw text as sent | Without it a belief cannot be traced to anything | Facts stored before this have no source, and there is no backfill because the text was discarded |
| Keep the base small, derive the rest | A summary is a conclusion, not a fact | A one-way rule: derived reads base, never the reverse, enforced by a test |
| One provenance table for every kind of record | Profiles, relations and observations all need the same trail | Two evidence tables turned out to be the same relation |
| The model proposes citations, code checks them | A model can cite a fact it never saw | Code accepts only ids that appeared in the evidence it was given |
| Three clocks: happened, told, stored | A fact told about 2019 and stored today is new to the system | I used the told time as a "new" marker in four places, so a fact told about 2019 would never have counted as new |

## What already exists

I read the main systems before rebuilding. What each keeps of where a memory came from:

| System | What it stores | Source of a memory | History when it changes | Deletion |
|---|---|---|---|---|
| [MemGPT / Letta](https://arxiv.org/abs/2310.08560) | Evicted messages, a rolling summary, archival store | Only that messages are still stored | Summary overwritten | Not described |
| [Mem0](https://arxiv.org/abs/2504.19413) | Facts the model adds, updates or deletes | No raw-text provenance described | Graph variant marks relations invalid | Model chooses DELETE |
| [A-MEM](https://arxiv.org/abs/2502.12110) | Linked notes that evolve | The original content stays on the note | Evolved note replaces the original | Not described |
| [Zep](https://arxiv.org/abs/2501.13956) | A temporal knowledge graph over raw episodes | Edges trace back to episodes | Edges are invalidated with timestamps | Not described |
| [Hindsight](https://arxiv.org/abs/2512.12818) | Four networks of facts and observations | Observations list their source fact ids (in the released code) | Facts can be invalidated | Deleting a document removes the observations built from it (in the released code) |
| Mine | Raw text, base facts, a derived layer | One table, for six kinds of record | Each conclusion supersedes with history | One operation walks the trail |

This is from my reading of the papers and, for Hindsight, its released code. I first believed that nobody had lineage or deletion. That was **wrong**: Hindsight's code has both for observations. What remains different is breadth, one trail covering profiles, relations and written answers, and history for conclusions.

## What I learned

| Question | Answer | |
|---|---|---|
| Does it remember across sessions? | Retain, recall, reflect and mental models run | <span class="pill good">yes</span> |
| Can a belief be traced to its words? | Yes, for everything formed after the raw layer | <span class="pill good">yes</span> |
| Can I forget something and what came from it? | One operation does it | <span class="pill good">yes</span> |
| Does it help the agent decide better? | Two journeys pass (a preference recalled, a fact saved); no with/without comparison | <span class="pill warn">thin</span> |
| Do conclusions earn their cost? | No with/without comparison yet | <span class="pill bad">unproven</span> |

**The design is sound and still under-tested.** The traceability and forgetting work as designed, and the journey suite now gives the memory layer a first signal: two scenarios, and the 35B passes all six samples (the thinking 8B misses one). That is not a memory benchmark. I still have no measurement that the derived layers improve what the agent does, which is the next thing I owe this component. Next: the harness, the loop that keeps that agent running.
