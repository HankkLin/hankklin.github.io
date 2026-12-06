# Signal (Hallmark) — design rules for this site

On this branch the site uses **Signal (Hallmark)**: a copy of Hank Lin's Signal design
system restyled with the Hallmark design skill (v2.0.0, depth *restyle*, brand kept).
The source of truth is the **"Hank Lin — Signal (Hallmark)" Design System artifact**:
<https://claude.ai/artifact/BXfVrvRtDDrf24aWzdCEbz>
(its README lists exactly what Hallmark changed; its StyleTile card shows everything together).
The original Signal system (<https://claude.ai/artifact/BspjTEusD4rMEvYXCNJ5Ba>) is unchanged
and is still what `main` uses.

If this file and the artifact disagree, the artifact wins. Update this file to match.

## Where the system lives in this repo

| File | What | Edit it? |
| --- | --- | --- |
| `design/tokens.json` | Copy of the artifact's `project/tokens.json` | Only by copying a newer version from the artifact |
| `design/build-tokens.mjs` | Turns `tokens.json` into `tokens.css` | Rarely |
| `tokens.css` | Every token as a CSS custom property (`--void`, `--green`, `--space-5`, …) | **Never by hand.** Run `node design/build-tokens.mjs` |
| `styles.css` | Page and component styles, written only in `var(--token)` values | Yes |

To pick up a change made in the design system: copy the artifact's `tokens.json`
into `design/`, run `node design/build-tokens.mjs`, then check the page.
No hard-coded hex values, font stacks or pixel spacing in `styles.css` —
add a token to the design system instead.

## The rules that matter most

**Themes: Night (default) and Day.** Every colour token has a value for each.
The page follows the visitor's system setting; the nav switch (`theme.js`) overrides it
and remembers the choice (`html[data-theme="day|night"]`, saved in localStorage).
Write styles once with role tokens and both themes work. In particular:
- Text, links, thin lines and the focus ring use `green-text`, `orange-text`, `purple-text` — never the raw acid `green` / `orange`, which can't be read on Day's paper.
- Text on a purple fill uses `on-purple`, not `ink` (ink turns dark by day).
- A green fill gets a `green-edge` border (invisible at night, dark by day).
- Check both themes before shipping anything.

**Colour roles** (≈60% `void`, 15% `purple`, 10% `green`, ≤5% `orange`)
- `void` is the ground; panels sit on `surface`; hover fills use `surface-raised`.
- `purple` = identity, big slabs only (nav top edge, headshot block, demo top edge, filled tags, hover offset block). Text in purple uses `purple-text`.
- `green` = **clickable, and nothing else is green**: links, buttons, `<summary>`, focus ring.
- `orange` = "look here", in small doses: caution stripe, reticle corners, scope labels, flow arrows. Never a button.
- `red` (`danger`) = errors only, with an icon and a sentence.
- Never `ink` on `green` or `orange` — use `on-green` / `void`.

**Type**
- Display / h1 / h2: Noto Serif Black/ExtraBold at width 62.5 (`font-stretch:62.5%` + `"wdth" 62.5`). Display and h1 uppercase. One display per page (the name in the hero).
- Interface (h3, h4, buttons): Archivo ExtraBold. Buttons uppercase, tracked 0.04em at most; headings sentence case.
- Reading (lead, body): IBM Plex Sans, sentence case, ≤68ch.
- Labels (nav links, tags, badges, summaries, dates, meta, readouts): IBM Plex Sans, sentence case, never tracked or uppercase. Figures use `tabular-nums`.
- Code only: `--font-code` (the visitor's system monospace). Three web fonts, no IBM Plex Mono.
- Section heads are the `h2` itself; its Chinese twin sits under it as `.zh` in `ink-muted`. No `FILE 0X //` labels and no label above a heading.
- Meta is a `<ul class="meta">` of separate items, never a `·`-joined string. Date ranges read "May to Dec 2025".
- No arrows glued to link or button text (`Explore the projects`, not `Explore the projects →`).
- No emoji, no exclamation marks. Headlines loud, paragraphs calm.

**Shape**
- Square corners everywhere (`radius-0`). The 45° chamfer (`radius-cut`) only on decorative, non-focusable blocks (headshot, card media, title cards).
- No soft shadows and no glows. Hover elevation = `shadow-offset` (hard purple block). Primary button hover = `green-hover` fill.

**Layout & accessibility**
- 4px spacing scale (`space-1`…`space-9`), max width `container` (1200px). No raw pixel spacing.
- `overflow-x: clip` on `html` and `body`; grid tracks use `minmax(0, 1fr)`; big heads use `text-wrap: balance`.
- At most one primary (green-fill) button per view. Everything clickable ≥48px tall (`tap-target`).
- Focus: 3px solid `green`, offset 3px, appearing instantly (never transitioned). Respect `prefers-reduced-motion`.
- `styles.css` starts with the Hallmark stamp. Check changes with
  `node ~/.claude/skills/hallmark/scripts/sloplint.mjs <copy of the site> --genre modern-minimal`
  on a copy outside the repo (it writes a `.hallmark/` folder); keep it at 0 FAIL.
- Caution stripe at the very top, and at most once more as a section break.

## Component → class map

| Design-system component | Here |
| --- | --- |
| Button primary / secondary / ghost | `.btn.btn--primary`, `.btn--secondary`, `.demo-controls button`, `.demo-controls .secondary-button` |
| NavBar | `.site-header` / `.site-name` / `nav` |
| ProjectCard | `.story-index a` (offset-block hover) |
| Tag / badge | `.demo-badge` (filled purple tag) |
| Meta list | `.meta` (stack, year, place), `.hero-meta` |
| Section head | `.section-label h2` + `.zh` |
| Motifs | `.stripe`, `.grid-bg`, `.architecture-flow` grid, `.interactive-demo` reticle corners |

## When the site gets a backend

The site will probably move off plain static files. Keep Signal portable:
carry `design/tokens.json` + the generator (or emit tokens into the framework's
theme, e.g. a Tailwind `theme.extend` built from the same JSON), keep component
styles token-only, and rebuild components to the rules above rather than copying
old markup. Fonts currently load from Google Fonts (the design system's choice);
self-host them if the new stack needs that.
