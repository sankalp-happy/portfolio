# Portfolio

Single-page portfolio for Sankalp Shankar (ML engineer). The live site is `index.html`,
one self-hosted font (`fonts/`), `portrait.webp` (the closing photo, in colour
and uncut) and `share.png`, the link-preview image. No build step, no dependencies, no
third-party requests. Netlify publishes the repo root as-is (`netlify.toml`).

```bash
python3 -m http.server 4173     # then http://localhost:4173
node studio/check.mjs           # Fig. 4 engine, Fig. 1 data and the copy rules below
node studio/commits.mjs         # prints a fresh DATA line for Fig. 1 (needs gh)
```

One continuous scroll: opening, Experience, Skills, Projects (`#projects`), Awards (`#ledger`), Limits,
Contact. The old ids are kept so existing deep links work. The opening graph is about him,
not about a project; that was the client's explicit correction, so keep it that way.

- `Fig. 1` a stream of public commits, one band per kind of work, with the two jobs as bars.
  A line is not a commit; the width of a band is how much was going on. `Fig. 2` is
  Kapture's calls, passing through the five parts of the job (`stages`). Both are drawn by the
  same lines on one canvas (`#sky`). No client names, volumes or internal names there.
- `Fig. 3` the railway's address and ETag. `Fig. 4` a cut-down Kab Tak? engine (`makeSim`)
  that really runs. `Fig. 5` SwitchBoard's threshold. `Fig. 6` PharmaGuard's rules and its AI.
  The AI can reach the result (see `PRODUCT.md`), so never call that line one-way.
  `Fig. 7` calls that static analysis misses.
- Projects opens with a full-width band in the opposite ground (`.slats`, `.chap`), which scroll
  closes up from hairlines. It is the break between the jobs and the projects.
- The closing portrait is the plain colour photo, uncovered by scroll (`--w`). The client
  rejected a line drawing and a grey cut-out of it. Do not process it again.
- `Fig. 4` draws in WebGL, because 1,000 lines took a 2D canvas about 17 ms a frame at
  2880x1340 on an M5, and about 270 ms when Chrome drew it in software. WebGL takes about 9.
  `draw2d()` is the fallback. Lines on `#sky` stay one device pixel wide while they curve, which
  is much cheaper in software. To measure, force a read-back, and pass `willReadFrequently:
  false`, or Chrome moves the canvas to software after a few reads and you time that instead.

Scroll is the clock. Every figure is a `scene(where, paint, rest)`: progress from 0 to 1,
drawn from that number alone, so it runs backwards and can stop anywhere. `rest` is what
reduced motion shows. Never put text on top of the lines, and never hijack the scroll. Once
a reader touches a control, scrolling must leave it alone.

Limits cites `Fig. 6`, so renumbering means updating that too. Red means the thing that goes
wrong or gets missed; do not use it as decoration.

- `PRODUCT.md` holds product truth: users, positioning, and the facts no work may
  invent. Read it before changing copy.
- `studio/STRATEGY.md` holds the visual system for the live page: tokens, figure
  stroke language, layout families, motion rules.
- `studio/figures.html` is the figure sandbox, not shipped.
- `archived/` holds superseded versions, kept as evidence only: `archived/vite/` is
  the Vite + React 19 + Tailwind build, `archived/legacy/` the first single-file
  site, `archived/explore/` three direction studies.

Hard rules that are easy to break by accident:

- Plain words. The client found the old copy hard to understand. Short everyday sentences, one
  idea each. Explain a technical term where it first appears, or leave it out.
- Every project, and the railway job, is a `dl.brief` with the same rows, What, Why, How,
  Result, Tools. Kapture's lines start with a verb and the outcome. Say when a team built it.
- Each project fits on about one screen. From 1160px (`.show`) its demo sits under the title,
  beside the words. Do not put a demo back below the text there, or pin one while it plays.
- Below 860px there are no diagrams except `Fig. 1`. The client found them cramped on a phone, so
  Figs. 2 to 7 are hidden and `Fig. 1` scrolls away. Words that point at a demo go in
  `<span class="demo">`, which is hidden there too. Do not add phone layouts for the figures.
- The five band names on `Fig. 1` (`FIELD`) are Build, Learn, Train, Ship, Research. The client
  chose them after finding subject names dull and phrases too descriptive. They also set how
  wide the graph is.
- No colons as mid-sentence connectors. A colon before a list or a real example is
  fine; `X: the thing that Y` is not. Removing em-dashes by swapping in colons just
  trades one tell for another, which is exactly how they got here.
- A figure caption describes the drawing. The prose above it makes the argument. If the
  caption restates a sentence from the body in different words, cut the caption's
  version, not the body's.
- No em-dashes or en-dashes anywhere visible, entities included. `grep` for the raw
  character misses `&mdash;` and `&ndash;`, so check with:
  `perl -CSD -ne 'print "$.: $_" if /[\x{2013}\x{2014}]|&[mn]dash;/' index.html`
  Hits inside CSS or JS comments are fine; anything the reader can see is not.
- Every number on the page must trace to the resume or to `PRODUCT.md`. Nothing rounded up,
  nothing added. Numbers Fig. 4 computes live are exempt, and its caption must keep saying
  the shop is invented. Do not print commit counts.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec
