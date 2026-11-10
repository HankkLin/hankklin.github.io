# CLAUDE.md

Personal portfolio of Han (Hank) Lin, served by GitHub Pages at <https://hankklin.github.io/>
from the root of `main`. Today it is dependency-free static HTML/CSS/JS with no build step;
a backend is planned, which may restructure the whole page.

## Design system: Signal (Hallmark) on this branch

All visual work on this branch follows **Signal (Hallmark)**: Hank's Signal system restyled
with the Hallmark skill (labels in sentence-case IBM Plex Sans, no mono, no eyebrows, no glow,
meta as lists). `main` still uses the original Signal until Hank decides.
- Source of truth: the "Hank Lin — Signal (Hallmark)" Design System artifact — <https://claude.ai/artifact/BXfVrvRtDDrf24aWzdCEbz>. Read its `project/README.md` (and component READMEs) before design work when you can reach it. The original Signal artifact is <https://claude.ai/artifact/BspjTEusD4rMEvYXCNJ5Ba>.
- In this repo: read **`DESIGN.md`** first. Tokens live in `design/tokens.json` → generated `tokens.css`; `styles.css` uses only `var(--token)` values.
- Do not introduce other palettes or fonts, and do not use older Evangelion/MAGI styles (green/amber CRT, Orbitron) — Signal replaced them.
- When tokens change: copy the artifact's `tokens.json` into `design/`, run `node design/build-tokens.mjs`, never hand-edit `tokens.css`.
- New UI: build it from the design system's components and rules (DESIGN.md has the class map). Missing a token? Add it to the design system, not a one-off value.

## Files

- `index.html` — the whole page
- `tokens.css` — generated design tokens (do not edit)
- `styles.css` — page and component styles
- `demo.js` — ClimbStream recovery-model demo (progressive enhancement; page works without JS)
- `theme.js` — Day/Night switch
- `back-to-top.js` — shows the floating Top button only while scrolling back up
- `headshot.jpg`
- `design/` — design tokens and generator (`node design/build-tokens.mjs`)
- `DESIGN.md` — Signal (Hallmark) rules for this repo

## Content rules

Content comes from Hank's résumé and public repo READMEs (see `README.md`). Don't invent
results, motivations or projects; label future work as future work. Keep private/employer
code and personal addresses off the site.

## Commits

End commit messages with the trailer `Co-designed: Claude Opus 5.5` (use the actual model name).
Do not use `Co-Authored-By`, and do not include an email address.

## Checking changes

Open `index.html` directly or serve the folder statically. Check desktop and ~390px mobile,
keyboard focus, and that no hard-coded colours crept into `styles.css`.
