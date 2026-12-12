# Visual catalog

All blocks are plain markup inside the post body. The CSS lives in `src/app/(site)/site.css`; the entrance animation is triggered by `BlogMotion` when a block scrolls into view.

## Stats strip

The result at a glance: two to four numbers, each with a unit and one line of meaning. Use it for proof, not decoration.

```html
<div class="stats">
<div><b>151 <small>tok/s</small></b><span>the bandwidth ceiling for this model</span></div>
<div><b>119 <small>tok/s</small></b><span>measured generation, 79% of the ceiling</span></div>
</div>
```

## Chart

Comparison along one axis. `--w` is the bar width in percent of the chart's axis; `a2`–`a5` select the series colour; `u --at` draws a ceiling or target marker. `.stack` (not shown) draws the VRAM budget bars.

```html
<div class="chart">
<div class="cap">Generation speed against the ceiling <small>Qwen3 8B, tokens per second</small></div>
<div class="row"><span class="k">Ceiling</span><span class="bar"><i style="--w:100%"></i></span><span class="v">151</span></div>
<div class="row"><span class="k">Measured</span><span class="bar a3"><i style="--w:79%"></i><u style="--at:100%"></u></span><span class="v">119.3 · 79%</span></div>
</div>
```

## Diagram

The hero visual. Keep the viewBox 760 wide; the CSS scales it and handles mobile scrolling. Nodes use `dn`, edges `de`, labels `dl`, moving packets `pk`, and the pulse ring `ring`. Palette tokens: ink `#1c1a24`, indigo `#4338ca`, teal `#0f766e`, amber `#a16207`, magenta `#be185d`, grey `#6b6677`.

```html
<div class="diagram">
<div class="cap">One door in front of every machine <small>Tower routes each call; the keys never leave their machine.</small></div>
<svg viewBox="0 0 760 300" role="img" aria-label="Agents call Tower, which routes over a private network to three machines, each running a Pilot that holds its keys.">
<path class="de" pathLength="1" style="--d:.4s;--k:#0f766e" d="M150 120 H300"/>
<g class="dn tint" style="--d:.2s;--k:#0f766e"><rect x="30" y="90" width="120" height="56" rx="12"/><text x="90" y="115" text-anchor="middle">Agents</text><text class="sub" x="90" y="132" text-anchor="middle">no keys</text></g>
<g class="dn solid" style="--d:.5s"><rect x="300" y="70" width="160" height="100" rx="14"/><text x="380" y="112" text-anchor="middle">Tower</text><text class="sub" x="380" y="132" text-anchor="middle" style="fill:#d8d4e4">one door</text></g>
<circle class="pk" r="5" style="--k:#a16207"><animateMotion dur="4s" begin="0s" repeatCount="indefinite" path="M150 120 H300"/></circle>
</svg>
</div>
```

Conventions:

- `dn` animates in with a scale; `solid` fills the node, `tint` tints it, `bad` marks a failure. `--d` staggers delays in reading order.
- `de` draws the connection; add `pathLength="1"` so the dash animation works. `dash` is for a blocked or special path.
- `pk` packets follow the same path as their edge with `animateMotion`, so the reader sees a request move. Use one or two, not a swarm.
- `ring` pulses once around the thing that matters (a failure, a pause). `--k` sets its colour.
- `dl` is a label group that rises in; use it for callouts and captions inside the SVG.
- `box` + `tag` draw a dashed enclosure for a group (a machine, a sandbox).
- The `aria-label` narrates the whole diagram; the caption says what the reader should conclude.
- For a system that moves between machines, use `.hop` with `--dy` plus `.swap-a`/`.swap-b` labels; for a repeated forgetting cycle, `.fg`.

## Timeline

Only when the sequence is the argument. `time` is the stamp; `end` fills the final dot.

```html
<ol class="timeline">
<li><time>Apr</time><b>The first engine.</b> It claimed the whole card.</li>
<li class="end"><time>Oct</time><b>The small model stays.</b> One 8B, fully resident.</li>
</ol>
```

## Heat map

One row per category, one column per model, `--r` from 0 to 1 sets the intensity. `hi` inverts the text for high values; `z` marks a zero.

```html
<div class="heat" role="img" aria-label="Journey accuracy by category for four model settings">
<div class="hh"></div><div class="hh">8B fast</div><div class="hh">35B fast</div>
<div class="hl">Travel</div><div class="hc" style="--r:0.67">12/18</div><div class="hc hi" style="--r:1.00">18/18</div>
<div class="hl">Tasks</div><div class="hc z" style="--r:0.00">0/15</div><div class="hc" style="--r:0.60">9/15</div>
</div>
```

## Icons and icon packets

The post page renders a hidden sprite (`src/components/blog-icons.tsx`) with the blog's icon set. Reference an icon with `<use href="#i-name" x="..." y="..." width="16" height="16" class="ico"/>`:

- `ico` is a stroked UI glyph; it takes its colour from the surrounding `.dn` node (which sets `color` from `--k`) or from an inline `style="color:#a16207"`.
- `ico fill` is for a filled brand mark (Raspberry Pi, Gmail, Notion, GitHub, Python, JavaScript).
- A node with an icon should leave room for it: put the icon at the top-left and start the text after it, or centre the icon above the title.
- For a moving icon, wrap it in `<g class="pki" style="--k:#a16207">` with an `<animateMotion>` on the group. `pki` fades in after the diagram enters and is hidden under reduced motion. Use one or two per diagram.
- Available ids include `i-bot`, `i-user`, `i-door-open`, `i-server`, `i-laptop`, `i-cloud`, `i-smartphone`, `i-raspberrypi`, `i-key`, `i-lock`, `i-database`, `i-file-text`, `i-brain`, `i-wrench`, `i-workflow`, `i-terminal`, `i-shield`, `i-flask-conical`, `i-gauge`, `i-layers`, `i-globe`, `i-send`, `i-radio`, `i-inbox`, `i-refresh-cw`, `i-trash-2`, `i-check`, `i-x`, `i-alarm-clock`, `i-eye`, `i-square`, `i-python`, `i-javascript`, `i-gmail`, `i-notion`, `i-github`, plus the other symbols in the sprite.
- Never use emoji as an icon. Every icon is a real SVG from the set, matching the site's stroke weight.

## Pills and tables

`<span class="pill good">`, `pill bad`, `pill warn` for status. Markdown tables carry structured comparisons; keep the first column bold and the row count small. Tables are proof, not filler.
