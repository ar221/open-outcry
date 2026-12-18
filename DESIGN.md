---
version: alpha
contract: "2.0.1"
name: Open Outcry
description: "Ayaz's personal design language: Broadcast editorial voice, Console machine voice, and the Tape as live market connective tissue."
colors:
  primary: "#e9ab0e"
  on-primary: "#020302"
  primary-dim: "#b1841d"
  secondary: "#e8927c"
  secondary-dim: "#c77c68"
  on-secondary: "#181210"
  surface: "#070807"
  surface-void: "#020302"
  surface-console-stage: "#070807"
  surface-console-pane: "#131312"
  surface-console-smoke: "rgba(21, 18, 11, 0.72)"
  surface-broadcast-stage: "#181210"
  surface-broadcast-pane: "#231d1a"
  on-surface: "#eee8df"
  on-surface-warm: "#efe6dc"
  on-surface-dim: "#aaa39a"
  muted: "#91877f"
  muted-warm: "#a08b7b"
  ghost: "#3f3e3d"
  success: "#48dc7d"
  success-deep: "#1f9d55"
  danger: "#f15e75"
  evidence: "#5aa7ff"
  provider: "#b77aff"
  line: "#272725"
  line-warm: "#36302d"
  structure: "#3e3e3b"
  structure-warm: "#4c4541"
  control-edge: "#686662"
  control-edge-warm: "#726b66"
typography:
  display-broadcast:
    fontFamily: Fraunces
    fontSize: 96px
    fontWeight: 560
    lineHeight: 1.08
    letterSpacing: -0.01em
  display-console:
    fontFamily: Pixelify Sans
    fontSize: 88px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.02em
  reading-broadcast:
    fontFamily: Fraunces
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  meta:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.04em
  kicker:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.065em
  control:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0.065em
  ticker:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 1px
  md: 2px
spacing:
  rail-y: 12px
  button-x: 16px
  button-y: 8px
  pane-sm: 12px
  pane-md: 20px
  pane-lg: 32px
  grid-gap: 16px
  grid-gap-wide: 24px
  plate-y: 88px
  plate-bleed-y: 88px
  stage-gutter: 56px
  stage-gutter-narrow: 20px
components:
  pane:
    backgroundColor: "{colors.surface-console-pane}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.pane-md}"
  pane-armed:
    backgroundColor: "{colors.surface-console-pane}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.pane-md}"
  button:
    backgroundColor: "{colors.surface-console-pane}"
    textColor: "{colors.primary}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "{spacing.button-x}"
    height: 44px
  button-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "{spacing.button-x}"
    height: 44px
  rail:
    backgroundColor: "{colors.surface-console-stage}"
    textColor: "{colors.muted}"
    typography: "{typography.ticker}"
    rounded: "{rounded.none}"
    padding: "{spacing.rail-y}"
  tape:
    backgroundColor: "{colors.surface-console-stage}"
    textColor: "{colors.muted}"
    typography: "{typography.ticker}"
    rounded: "{rounded.none}"
  display-console:
    textColor: "{colors.primary}"
    typography: "{typography.display-console}"
  display-broadcast:
    textColor: "{colors.on-surface-warm}"
    typography: "{typography.display-broadcast}"
  stat:
    backgroundColor: "{colors.surface-console-pane}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.pane-md}"
  warning:
    backgroundColor: "{colors.surface-console-pane}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.pane-sm}"
  register-quote:
    backgroundColor: "{colors.surface-console-pane}"
    textColor: "{colors.on-surface-dim}"
    typography: "{typography.ticker}"
    rounded: "{rounded.md}"
    padding: "{spacing.button-x}"
---

## Overview

Open Outcry is Ayaz's personal brand language: a serious operator broadcasting from a live desk. It has one identity expressed through two registers and one connective tape.

**Broadcast** is the human voice: coffee-dark editorial surfaces, Fraunces display and reading type, grain, rhetoric, theses, openings, landing pages, and one italic peach accent phrase per plate.

**Console** is the machine voice: green-black CRT surfaces, Pixelify display type, JetBrains Mono chrome, amber command ink, scanlines, panes, rails, warnings, dashboards, and terminal-like receipts.

**The Tape** is the connective tissue: ticker rails, live status dots, market green/red semantics, real counts, and data-as-backdrop art. It runs through both registers and gives the system its aliveness.

The governing test is: **does it feel like a serious operator broadcasting from a live desk?**

## Colors

Open Outcry is 90% darkness, warm off-white text, and one voice accent. Color is earned by function, not decoration.

- **Primary / Console voice (`#e9ab0e`):** amber command ink. Use for console headlines, active chrome, live affordances, and the cursor heartbeat.
- **Dim voice (`#b1841d`):** subordinate gold. Use `--r-line` for optional rhythm, `--r-structure` for section and pane edges, `--r-control` for input and button boundaries. Armed strokes, activation and focus use the register voice.
- **Secondary / Broadcast voice (`#e8927c`, `#c77c68`):** peach and terracotta. Use for broadcast italic phrases, identity marks, editorial emphasis, and warm blooms.
- **Surface void (`#020302`):** outer electrical black. Void is atmosphere, not empty space.
- **Console surfaces (`#070807`, `#131312`, `rgba(21, 18, 11, 0.72)`):** CRT stage, pane, and smoky translucent hardware.
- **Broadcast surfaces (`#181210`, `#231d1a`):** coffee-warm editorial stage and pane.
- **Text (`#eee8df`, `#efe6dc`, `#aaa39a`):** warm stamped whites. Never use pure white as default body text.
- **Muted (`#91877f`, `#a08b7b`):** readable secondary ink for Console and Broadcast respectively. **Ghost (`#3f3e3d`) is decorative-only**: never use it for readable text or essential metadata.
- **Tape semantics:** green is live/up/safe; red is down/failure; gold with text is caution; blue is evidence/search ink only; violet is provider/external ink only.

Rules:

1. A plate is surface + text + one voice accent.
2. Semantic colors encode state only. Data visualizations may go polychrome because data earns color.
3. Blue is never a background, surface, or decorative glow.
4. Glow belongs to display titles, live dots, hover-arm panes, and the cursor — not generic decoration.

## Typography

Open Outcry uses three faces, but never all three as equal peers on a plate.

- **Fraunces** carries Broadcast prose and display: sentence case, large optical size, editorial gravity. The italic carries the peach accent phrase.
- **Pixelify Sans** is Console display: all caps, short phrases, trailing period, amber glow.
- **JetBrains Mono** sets Console prose and all rails, tickers, kickers, controls, metadata, receipts, and captions in both registers.

Type rules:

1. Max two faces per plate: the register display face plus JetBrains Mono.
2. The opposite register can appear only as a quotation pane.
3. Controls are always mono chrome, even inside Broadcast.
4. Reserve spaced capitals for short labels. Evidence, controls and essential metadata start at 14px.
5. Emphasis uses color, weight, and italic — not a fourth face.
6. Rejected alternates stay rejected unless a new design spec explicitly reopens them: Playfair Display, Instrument Serif, Silkscreen.

Use `.oo-display` for the cover, `.oo-heading` for a 26–40px section heading, and `.oo-read` only for paragraphs. Broadcast reads at 20px/1.55 up to 64ch (18px/1.6 on narrow screens). Console reads at 16px/1.65 up to 68ch. `.oo-prose` is a short aside. Keep the page default mono.

## Layout

Every Open Outcry surface is a captured plate: top rail, content plane, bottom rail or tape. The first viewport should have one dominant first-read object.

- **Stage:** centered, dark, bordered left/right, with a fixed horizontal gutter.
- **Plate:** one section of meaning, separated by thin strokes and generous vertical rhythm.
- **Pane:** opaque square hardware with 1px borders and 0–2px radius.
- **Rail:** mono path on the left, state on the right.
- **Tape:** ticker strip with real numbers, doubled for gapless scroll when animated.
- **Grid:** two or three columns on desktop; one column below narrow widths.
- **Void:** leave dark space visible. Do not fill every corner.

Mobile/fold adaptation: one column, tighter gutter, reduced display sizes, scanlines reduced or removed when they impair legibility, and controls retain a 44px minimum tap height.

## Elevation & Depth

Depth is not soft SaaS shadow. It is hardware layering:

- Console depth comes from scanlines, opaque pane fill, amber border ignition, and a slow scanbeam.
- Broadcast depth comes from coffee-dark stage, film grain, warm radial bloom, and editorial negative space.
- Interactive depth is the hover-arm: border ignites, inset glow appears, the pane lifts 1px, and active state inverts to black-on-voice.
- Diagrams use monoline SVG blueprint strokes, square joints, and semantic node dots.

Never use heavy blur-card glassmorphism, elastic parallax, decorative animated gradients, or chromatic aberration on instructional text.

## Shapes

Open Outcry is square hardware.

- Corners are `0px–2px` maximum.
- Strokes are thin and explicit.
- Panes, buttons, rails, and cards should feel bolted into a console, not pill-shaped.
- Live dots may be circular because they represent signal lights.
- Decorative rounded-card SaaS language is off-brand.

## Components

Components are a contract, not a full framework.

- **Pane:** opaque hardware. Padding is 20px; use .oo-pane--compact for 12px or .oo-pane--roomy for 32px. Use for cards, receipts, warnings, stats, and quoted machine output.
- **Armed pane:** a pane with full register-voice border; reserve for primary actions or active mechanism states.
- **Button:** `.oo-btn` owns its inset, edge and mono control text. `.oo-hover` adds hover feedback to interactive elements. Controls are chrome; chrome is always mono and at least `44px` high.
- **Rail:** path/state chrome. Sticky rails must use `background-color`, not the `background` shorthand.
- **Tape:** ticker chrome. Use real document, task, market, or system counts; do not invent fake metrics.
- **Kicker:** uppercase mono eyebrow with glyph syntax: `//`, `>`, or `< key = "value" >` depending on register.
- **Display console:** Pixelify, amber, uppercase, trailing period, glow.
- **Display broadcast:** Fraunces, warm white, one italic peach phrase.
- **Register quote:** the opposite register quoted inside the dominant register. It is a quotation, not a 50/50 mix.
- **Stats:** mono big-number lockups. Semantic `.up` and `.down` ink must win over base stat ink.
- **Warnings:** caution, so gold (`--r-warn`) boundary ink with a kicker that names the risk, on square hardware, not modal panic styling. Red is reserved for failure and down; a failed state names itself in red text.
- **Frame:** the hairline as four zero-blur box-shadows rather than a border. Use it *only* where cells abut at `gap: 0` — a ledger, a token table, a heat field — so seams stay one stroke wide instead of doubling. Standalone objects keep the pane border.
- **Seated fill:** a semantic used as a *fill* is 14% of the token mixed into the surface beneath it (`--r-seat-up` / `--r-seat-down` / `--r-seat-warn`), never the raw market token. Raw green as a slab breaks the void law. Keep zero neutral and missing data explicitly labelled. Include signs or words; never rely on color.
- **Plate figure:** sourced public-domain engraving delivered as an alpha mask, tinted by `--r-voice` so one file serves both registers. Native pixel scale, cropped never shrunk — a downscaled 1-bit dither averages to flat grey. Default `.14`, hard ceiling `.26`, `aria-hidden`, no pointer events. Editorial openers only; never behind live data or a number that must be read now.
- **Instructional media:** the other imagery class. `.oo-media` is content and evidence — screenshots, native assets, diagrams — and inverts every plate-figure rule: original colors preserved (no mask, no tint, no filter), intrinsic proportions preserved (`height: auto` + `aspect-ratio: auto`, even when width/height attributes reserve layout), useful alt text, a caption naming what the image does and does not claim, and provenance recorded beside the artifact. Contain is the default; `.oo-media--crop` is an explicit editorial opt-in and never touches evidence imagery. `.oo-media--pixel` scales native sprites up crisp at integer multiples, never down. The decorative engraving-mask rules do not apply to instructional images.
- **Selection:** void on register voice, scoped to the register classes. Without it every artifact inherits the OS blue-grey highlight — a blue surface, which this language bans.

### Consumer setup

Load `tokens.css` before `components.css`, load the three declared font families, and put the dominant register on the consumer root: `<body class="oo-root reg-broadcast">` or `<body class="oo-root reg-console">`. Do not depend on the Console aliases at `:root`: an explicit root register keeps aliases, register-scoped selection, and nested `.oo-*` composition aligned. Every plate still chooses one dominant register; quote the other rather than blending both.

### Artifact composition recipes

The three examples hold one illustrative subject constant — choosing static provenance for a published research note — and change only the document shape:

- [Quiet report (`examples/editorial-report.html`)](examples/editorial-report.html): a restrained Broadcast `.oo-stage`, `.oo-read` prose inside `.oo-plate` sections, and a static Console provenance quotation. Three A4 pages in the verified Chromium export.
- [Decision brief (`examples/decision-brief.html`)](examples/decision-brief.html): Broadcast recommendation first, concise consequences and alternative rows, then Console evidence. One A4 page in print.
- [Presentation (`examples/presentation.html`)](examples/presentation.html): one dominant first read per consumer-local `.art-slide`; alternate registers between slides, not within one. Five landscape A4 pages, with each citation footer kept in its slide flow.
- [Illustrated manual (`examples/field-manual.html`)](examples/field-manual.html): a Console reference manual — desktop section navigation that reflows on a phone, `.oo-media` explanatory imagery with captions and provenance, sprite/name/mechanic rows, labeled responsive tables, section search, and `<details>` disclosures. Composition stays page-local; verified with `experiments/verify-artifact.py` and packaged self-contained with `experiments/package-artifact.py`.

The optional [document sheet](examples/artifact-compositions.css) owns layout and pagination. The two shared files supply `.oo-plate-head` (wrapping heading and source), `.oo-ledger` (native dl with a div around each dt/dd pair, stacked on phones) and `.oo-field` (on a labelled native input/select). Table layouts remain local: reflow simple records with visible labels; put true matrices in named, keyboard-scrollable regions. Use captions, row and column headers, units and right-aligned figures.

[Market desk](examples/market-desk.html) shows a signed series change, unit, period, labelled baseline, finding, source and equivalent table. Break the line at missing observations. Compare up to three series with a solid voice line, dashed foreground and secondary markers; directly label them. Use small multiples beyond three.

### Paper

Add `.oo-print` to a registered document for automatic print ink. Use `.oo-paper` for an explicit screen preview. Nested quotations retain their type and use their own dark-on-light voice. Never rely on printed fills. Keep page size, interactive chrome removal, and slide breaks local. Preserve sources, disclose hidden evidence, and keep prose at least 11pt.

### Brand book usage

The public brand book is a navigable reference consumer, not another contract layer. Its Tape navigation carries six numbered acts plus the unnumbered **Use Open Outcry** adoption stop; the Ledger exposes direct links to tokens, seated fills, type, hardware, states, and motion. Use the adoption plate's source routes for `tokens.css`, `components.css`, and `DESIGN.md` when implementing. Page-local `--book-*` / `.book-*` covers brand-book composition and interactions, including navigation, adoption guidance, receipts, grids, the container-relative unit, and four fit-to-measure chapter mastheads; the opening identity lockup is clamped rather than fitted. The book consumes `.oo-frame`, seated fills, selection ink, and `.oo-plate-figure` from the shared contract.

Implementation trap: never use the CSS `background:` shorthand on an element carrying scanlines. It resets `background-image` and silently erases the scanline layer. Use `background-color:`.

Implementation trap: `minmax(0, 1fr)` constrains a grid *track*, not the grid *item* inside it. Items keep `min-width: auto` and will inflate to their own min-content regardless. Anything laid out as a grid child needs `min-width: 0`.

Implementation trap: `overflow: hidden` clips a ticker's paint but not its intrinsic width contribution, so a crawl in normal flow still widens every ancestor. Size containment is the fix, and it ships on the tape.

Every control carries a visible focus ring. Hover-arm is not focus: a pane expresses hover through `border-color` and `box-shadow`, neither of which the keyboard reaches. Focus is never colour alone.

Implementation trap: zero horizontal overflow is not visual sign-off. A `width: 100%` image that keeps an HTML `height` attribute renders vertically stretched inside a perfectly overflow-free page — measured live on a production field manual, where every screenshot distorted and the cover cropped while `scrollWidth` stayed green. The sizing law on `.oo-media` prevents the class of bug; artifact verification compares each rendered content box against `naturalWidth`/`naturalHeight` and inspects fresh screenshots visually.

## Do's and Don'ts

- Do choose one dominant register per plate.
- Do let the other register appear only as a quotation.
- Do use amber for Console function and peach/terracotta for Broadcast identity.
- Do use cyan/blue only as rare evidence/search ink.
- Do preserve the Tape: rails, live dots, real counts, market green/red semantics.
- Do make glyphs syntax, not decoration.
- Do use linear or `steps()` motion only.
- Do keep copy compressed: mechanism + consequence.
- Don't use rounded SaaS cards, pills, or soft generic dashboards.
- Don't use blue or purple as background atmosphere.
- Don't fake live metrics.
- Don't use icon packs or emoji as the visual language.
- Don't mix three fonts on a plate unless the third is a visibly labeled quotation.
- Don't say seamless, powerful, delightful, unlock, revolutionary, or supercharge when a mechanism should be named.
