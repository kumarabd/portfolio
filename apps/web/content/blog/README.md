# Writing a series

Style guide: `.claude/skills/blog-authoring/SKILL.md` (four acts, visual budget, verdict contract).

```
content/blog/
  <series-slug>/
    _series.md        title, summary  (+ optional order)
    01-first-post.md  title, summary, date  (+ optional draft: true)
    02-second-post.md
```

Posts are ordered by their numeric filename prefix; the slug is the rest of the
filename. Body is Markdown. `pnpm dev` and `pnpm build` regenerate
`src/content/blog.generated.json` (the index the mind map reads).

## Link previews

Every post has a 1200x630 preview card in `public/og/<series>/<slug>.png`, used for
`og:image` and `twitter:image`: the title beside the post's overview diagram, or its
first chart, stats strip or verdict when it has no diagram. After adding a post or
changing its title, summary or overview diagram, regenerate it (needs Chrome):

    node scripts/og-images.mjs                  # every post
    node scripts/og-images.mjs series/slug      # one post
