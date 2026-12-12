---
name: blog-authoring
description: House style for writing or revising posts in apps/web/content/blog. Use whenever drafting, rewriting or reviewing a blog post. Defines the four-act structure, the no-implementation-details rule, the visual-narration budget and the verdict contract.
---

# Blog authoring

Every post is the same story told in four acts. Consistency comes from the order and the discipline, not from fixed headings.

## The four acts

1. **The goal, black box.** Open with what I set out to make true, in plain language. An intelligent reader outside the project should be able to retell it before seeing any design: no jargon, no architecture, no tool names. One to three paragraphs, then at most one dense visual that gives the mental model.
2. **The problem space.** Why this is hard. What exists today, what each option leaves broken, where the current way fails. This is the tension that makes the design necessary. A comparison table or a "before" diagram belongs here, not a build log.
3. **The core design.** The idea and its shape. Explain the mechanism conceptually, the trade-offs chosen and the rules that hold it together. One hero diagram carries the system. **No implementation details:** no code listings, config keys, CLI commands, file names, script names or step-by-step build order. Keep a specific only when it changes how the reader understands a trade-off.
4. **The verdict.** Begin the section with a `## Where it stands...` heading: the site auto-wraps it into the verdict panel and the "Full verdict" anchor. Prove the result with measured numbers, a proof chart or table, status pills. Say what held, what failed and what is still unknown. End with one bold **Verdict: ...** paragraph that a skimmer can take away.

The frontmatter `verdict` is the one-sentence "In short" strip at the top of the page. It must state the same conclusion as the closing verdict, with the strongest proof.

## Voice

- First person, plain sentences. Stated claims, not marketing.
- Every claim is measured, observed, or explicitly marked unproven. Never round a limitation away.
- Numbers belong in the proofs and the verdict; do not sprinkle them through the setup.
- Cut anything that only makes sense with the repo open: file paths, script names, links to files, internal note names. External papers and products are fine when they are part of the problem space.
- Prefer deleting a sentence to qualifying it. If two sentences say the same thing, keep the one with the sharper detail.

## Visual narration

The post reads as words with a few dense pictures, not a picture book. Budget: **at most three diagrams or charts per post** — one hero diagram, one proof visual, and at most one more if it carries a distinct part of the argument (a before/after, or a sequence). A stats strip and tables are supporting summaries and do not count toward the three. Every visual must replace prose; if it only decorates, remove it.

- The hero diagram is the argument. It shows the entities, the flows and the one behaviour that changes over time: a request travelling, a key moving, a node going offline. Its caption states the point in one line (`<div class="cap">Title <small>so what</small></div>`).
- Animate only what carries meaning: connections draw, packets move, a failure ring pulses, a label swaps as a system moves. The CSS already respects reduced motion; never add motion that survives only as decoration.
- A chart is for comparison along one axis, a table for structured facts, a timeline only when the sequence itself is the argument. Never present the same data twice in two formats.
- Every SVG needs `role="img"` and an `aria-label` that narrates what it shows, including the failure path.
- Use the site's existing classes and palette tokens; do not invent a new visual system. Markup catalog: [visuals.md](visuals.md).

## Page contract

- Frontmatter: `title`, `summary` (one sentence: problem plus promise), `verdict` (one sentence: conclusion plus strongest proof), `date`. Optional `draft: true`.
- Series file `_series.md`: `title`, `summary`, optional `order`.
- Headings are natural prose, not "Act 1". One `##` per idea; avoid `###` unless there are genuinely parallel sub-arguments.
- The final section must begin with `## Where it stands`.
- No file references, repo links or authoring notes in a post. Authoring mechanics live in `content/blog/README.md`.
- Explainer posts (the AI basics appendix) may end with `## What to take away` instead, still closing on one bold takeaway line.

## Before publishing

- [ ] Act 1 is understandable with no project context
- [ ] Act 2 names what fails today
- [ ] Act 3 explains mechanism and trade-offs without implementation artifacts
- [ ] The hero diagram earns its space and its caption states the point
- [ ] No more than three visual blocks
- [ ] Every SVG has `role="img"` and a full `aria-label`
- [ ] The closing section starts with `## Where it stands`
- [ ] A proof is present: numbers, a chart, a table or status pills
- [ ] Frontmatter `verdict` matches the closing verdict
- [ ] No file paths, script names, config keys or repo links
