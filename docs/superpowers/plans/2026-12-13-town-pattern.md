# Town Pattern Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the topographic pattern with the approved isometric town tile across the design system and prototype.

**Architecture:** A Python generator draws a seamless 800×400 isometric town as SVG in two palettes (beige+grey, navy). `.asp-pattern::before` switches from a one-colour mask to a full-colour background image; tones pick the tile.

**Tech Stack:** Python 3 (generator, stdlib only), CSS, React/TypeScript, esbuild. No test runner in the repo: verification is `tsc` + builds + Playwright screenshots.

**Spec:** `docs/superpowers/specs/2026-12-13-town-pattern-design.md`

## Global Constraints
- Tile 800 × 400 px, repeats seamlessly, never scales.
- Logo, colours, layouts and the orange big button unchanged.
- No river. Palette: beige/cream walls, orange roofs, mixed with light grey and dark slate (option C in the redesign directions preview).
- `navy` tone: same town in navy tones, low contrast, white text readable.

## Review Focus
- Tile seams: edges must line up when repeated (check a 2×2 render).
- Text over the town (main header title, welcome headings, profile cards) stays readable on a phone viewport.
- `--asp-pattern-url` override still works for anyone who set it.
- Blue intervention header (`.proto-main__head.is-blue`) still reads as blue.
- Old `--asp-pattern-ink` no longer applies; nothing should look broken where it was set.

---

### Task 1: Town tile generator and tiles

**Files:**
- Create: `scripts/town-pattern.py` (from /home/claude/redesign/greytown.py + beigetown.py, river code removed)
- Create: `src/patterns/town.svg`, `src/patterns/town-navy.svg`

**Interfaces:**
- Produces: `python3 scripts/town-pattern.py` writes both SVGs, 800×400 each.

- [ ] Step 1: Move `build(pal)` and palettes `BEIGE` (approved variants) and `NAVY` (ground #2C2E3C, walls/roofs in #34374A–#4A4E66 range) into the script; output paths `src/patterns/town.svg` and `src/patterns/town-navy.svg`.
- [ ] Step 2: Run it. Expected: both files exist, `width="800" height="400"`.
- [ ] Step 3: Render each tile repeated 2×2 with Playwright. Expected: no visible seams.
- [ ] Step 4: Commit.

### Task 2: Swap the pattern in the design system

**Files:**
- Modify: `src/styles.css` (pattern block, lines ~281–289)
- Modify: `src/components/PatternSurface.tsx` (doc comments)
- Modify: `prototype/prototype.css` (`.is-blue` header: blue overlay over the town)

**Interfaces:**
- Consumes: `src/patterns/town.svg`, `src/patterns/town-navy.svg`
- Produces: `.asp-pattern::before { background: var(--asp-pattern-url, url('./patterns/town.svg')) 0 0 / 800px 400px repeat; }`; `--navy` sets `--asp-pattern-url: url('./patterns/town-navy.svg')`.

- [ ] Step 1: Replace mask with background image; cream/white/peach use `town.svg` over their ground colour; navy uses `town-navy.svg`.
- [ ] Step 2: `.proto-main__head.is-blue::before` gets a blue tint layer so the header stays blue; add a soft veil behind header and welcome text where needed.
- [ ] Step 3: Run `/tmp/buildchk.sh`. Expected: tsc, `npm run build`, `npm run prototype` all succeed.
- [ ] Step 4: Screenshot on iPhone 13: main, welcome, profile, security intervention, intervention in progress. Expected: town visible, text readable, button unchanged.
- [ ] Step 5: Commit, push, open PR against main.

### Task 3: Update previews
- [ ] Republish the design system artifact (dist bundle) and the prototype artifact from this branch's build.
