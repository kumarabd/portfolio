---
name: blog-authoring
description: House style for writing or revising posts and series in apps/web/content/blog. Use whenever drafting, rewriting or reviewing a blog post. Defines the series arc, the storytelling form of a post, the no-implementation-details and privacy rules, the visual-narration budget and the verdict contract.
---

# Blog authoring

A series has an arc. A post is a chapter, and a chapter is a story. Do not run the series arc inside every post.

## The series arc

Across its posts, a series tells one story in four movements:

1. **The goal, black box.** The first post, or the series page, says what the series is trying to make true, in plain language, with no jargon.
2. **The problem space.** Why it is hard: what exists today, what fails, what the usual answers cost.
3. **The attempts and the design.** Each middle post takes one attempt, experiment, component or decision and shows what happened. This is where most of the series lives.
4. **The verdict.** The last post, or a dedicated closing post, proves the result and says what remains open.

A series can spend many posts in the middle. Do not force every post to cover every movement.

## A post is a story

Each post is a chapter, not a spec sheet. It should have:

- **A scene or a question.** Start with a concrete moment: the first engine taking the whole card, the 9-of-24 score, adding a Pi from the Hub. Put the reader in it.
- **An attempt.** What I did, what I expected, and what actually happened. First person, chronological where it helps.
- **A turn.** The surprise, the failure, the thing I had to delete or rebuild. This is why the chapter exists.
- **A lesson.** What I learned, what it means for the series, and what comes next. A formal status table is optional; use one only when the chapter needs proof.

The reader should be able to retell the chapter as a story: "He tried X, it did Y, and he learned Z." Keep the series's black-box goal in view: a reader who lands on chapter five should still understand, within a few lines, what the whole thing is for and why this chapter matters to them.

Explainer posts (the AI basics appendix) are the exception: they explain one idea in order and are not build stories. They still end on a takeaway.

## Voice

- First person, plain sentences. Concrete moments over abstractions.
- Every claim is measured, observed, or explicitly marked unproven. Never round a limitation away.
- Numbers belong in the proof and the lesson; do not sprinkle them through the setup.
- Cut anything that only makes sense with the repo open: file paths, script names, links to files, internal note names.
- Never name internal machines, devices, tenants, networks, buckets or private endpoints. Write the role instead: "the cluster", "the main place", "a cloud device". A private name is not reader context, even when it is not a secret.
- Prefer deleting a sentence to qualifying it. If two sentences say the same thing, keep the one with the sharper detail.

## Visual narration

The post reads as words with a few dense pictures, not a picture book. Budget: **at most three diagrams or charts per post** — the scene, the turn, and the proof. A stats strip and tables are supporting summaries and do not count. Every visual must replace prose; if it only decorates, remove it.

- The overview visual goes in the opening: after the scene paragraphs, before the stats strip and the first `##`, so the reader sees the shape of the whole chapter before diving in. A later section that explains it refers back to "the picture at the top" instead of repeating it.
- The hero visual is the moment the chapter turns: a request travelling, a key moving, a node going offline, a system moving. Its caption states the point in one line (`<div class="cap">Title <small>so what</small></div>`).
- Animate only what carries meaning: connections draw, packets move, a failure ring pulses, a label swaps as a system moves. The CSS already respects reduced motion; never add motion that survives only as decoration.
- A chart is for comparison along one axis, a table for structured facts, a timeline only when the sequence itself is the argument. Never present the same data twice in two formats.
- Every SVG needs `role="img"` and an `aria-label` that narrates what it shows, including the failure path.
- Use the site's existing classes and palette tokens; do not invent a new visual system. Markup catalog: [visuals.md](visuals.md).

## Page contract

- Frontmatter: `title`, `summary` (the chapter's problem and promise), `verdict` (the chapter's one-line takeaway), `date`. Optional `draft: true`.
- Series file `_series.md`: `title`, `summary`, optional `order`. The series summary carries the black-box premise.
- Headings are natural prose, not "Act 1". One `##` per beat; avoid `###` unless there are genuinely parallel sub-arguments.
- A formal `## Where it stands` section is optional. Use it when a chapter genuinely closes a thread and needs a status/proof summary; the site auto-wraps it into the verdict panel. Otherwise end on the lesson or the next question.
- No file references, repo links, internal names or authoring notes in a post. Authoring mechanics live in `content/blog/README.md`.
- Explainer posts (the AI basics appendix) may end with `## What to take away` instead, closing on one bold takeaway line.

## Before publishing

- [ ] The post opens on a concrete scene or question
- [ ] The overview diagram sits in the opening, before the first section
- [ ] The attempt, the turn and the lesson are all present
- [ ] A reader can retell the chapter as a story
- [ ] The chapter advances the series arc; every movement is not forced into every post
- [ ] The voice is a build story, not a product or spec sheet
- [ ] No more than three diagrams or charts
- [ ] Every SVG has `role="img"` and a full `aria-label`
- [ ] A proof is present when the chapter makes a claim: numbers, a chart, a table or status pills
- [ ] Frontmatter `verdict` matches the chapter's lesson
- [ ] No file paths, script names, config keys or repo links
- [ ] Icons come from the blog sprite as SVG, never emoji
- [ ] No internal hostnames, device names, tenant names or private endpoints
