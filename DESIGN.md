---
name: Luxia-IT
description: "Spatial obsidian dark design system for sovereign identity, cryptographic auditability, and human-governed AI infrastructure."
colors:
  obsidian-canvas: "#060709"
  obsidian-elevated: "#0a0c10"
  surface-panel: "#0f1218"
  surface-raised: "#151a22"
  cobalt-primary: "#2563eb"
  cobalt-hover: "#3b82f6"
  electric-signal: "#5fa0ff"
  link-ice: "#7cb3ff"
  alma-teal: "#2dd4bf"
  alma-mint: "#99f6e4"
  violet-ai: "#a78bfa"
  titanium-ink: "#f4f6fa"
  slate-ink: "#b8c0cc"
  muted-ink: "#838e9e"
  hairline: "#1c222d"
  hairline-strong: "#4e596d"
  ochre-signal: "#f0c070"
  sage-verified: "#7fd3a8"
  terra-alert: "#ff8a73"
  pure-white: "#ffffff"
  pure-black: "#000000"
  dark-radial: "rgb(47 111 224 / 0.16)"
typography:
  display:
    fontFamily: "Inter Tight, Roboto Variable, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.1rem + 5.8vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter Tight, Roboto Variable, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.4rem + 1.9vw, 3rem)"
    fontWeight: 590
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter Tight, Roboto Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 580
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Roboto Variable, Roboto Fallback, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Roboto Variable, Roboto Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: "Roboto Variable, Roboto Fallback, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: "Roboto Variable, Roboto Fallback, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
  mono-sm:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  architectural: "2px"
  media: "12px"
  card: "16px"
  bento: "20px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "64px"
  section: "clamp(64px, 8vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-primary}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.titanium-ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  bento-card:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.bento}"
    padding: "28px"
  field-input:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.titanium-ink}"
    rounded: "{rounded.architectural}"
    padding: "10px 12px"
    height: "48px"
---

# Design System: Luxia-IT

## Overview

**Creative North Star: "The Sovereign Obsidian Command Deck"**

Luxia-IT's visual language pairs the software-craft restraint of reference dark systems (`linear.app`, `vercel`, `raycast` in `awesome-design-md`) with a persistent WebGL 2 abyssal ocean field (`spatial-field.ts`) and scroll-choreographed depth worlds (`worlds.css`). Instead of decorative SaaS gradients or generic icon grids, every screen reads like an auditable cryptographic instrument: obsidian surfaces, optical titanium typography, razor-sharp 1px hairlines, and studio-grade renders of real hardware (iPhone Pro passkey companions, sapphire cryptographic cores, optical approval gates).

Each major surface inhabits a calibrated atmospheric world (`command`, `architecture`, `workbench`, `key-studio`, `vault`, `ai-lab`, `advisory`, `editorial`) that subtly shifts deep-slate undertones while maintaining strict WCAG 2.2 AA contrast (`>= 6.17:1` muted ink on surface, `>= 4.70:1` white on primary cobalt). Everything degrades cleanly without JavaScript and honors `prefers-reduced-motion: reduce`.

**Key Characteristics:**
- Continuous abyssal WebGL 2 backdrop (`spatial-field.ts`): near-black obsidian water, one cobalt light falling from the surface, crisp caustic filaments, and a soft lamp that follows the pointer. A fixed film grain (`/textures/grain.svg`, `4.5%`) removes banding in the dark gradients.
- Neutral obsidian glass chambers (`--glass-bg`): colour comes from light, never from tinted glass. Hovered chambers catch a pointer-tracked spotlight (`spotlight.ts`).
- Evidence-first editorial discipline: zero fake metrics, zero stock clichés, explicit maturity tags on every technical capability.
- Self-hosted variable typography (`Inter Tight`, `Roboto Variable` with metric-matched fallback, `JetBrains Mono`) delivering zero font-swap layout shift (`CLS = 0`).
- Strict CSP compatibility: zero inline `style=""` attributes and zero inline executable scripts.

## Colors

A disciplined dark monochrome foundation of abyssal obsidian and titanium white, punctuated by precision cobalt for primary actions and strictly scoped domain accents for AI governance.

### Primary
- **Precision Cobalt** (`#2563eb`) & **Cobalt Hover** (`#3b82f6`): Primary interactive fills, active tab pills, text selection highlight, and high-conviction conversion actions (`Demander une démo`).
- **Electric Signal** (`#5fa0ff`) & **Ice Link** (`#7cb3ff`): Instant `:focus-visible` outlines, interactive text links, and directional horizon hairlines.

### Secondary
- **ALMA Emerald Teal** (`#2dd4bf`) & **ALMA Mint Ink** (`#99f6e4`): Exclusively reserved for `ai-lab` and the ALMA human-in-the-loop agent approval chain (`Analyser → Planifier → Exécuter → Approbation → Validé`).
- **AI Violet** (`#a78bfa`): Scoped strictly to `data-universe="alma"` accents; never mixed with cobalt into a purple-to-blue gradient.

### Tertiary
- **Verified Sage** (`#7fd3a8`), **Signal Ochre** (`#f0c070`), **Alert Terra** (`#ff8a73`): Semantic evidence badges, form validation states, and operational telemetry indicators.

### Neutral
- **Obsidian Canvas** (`#060709`) & **Elevated Obsidian** (`#0a0c10`): Base viewport canvas and alternating structural bands.
- **Surface Panel** (`#0f1218`) & **Surface Raised** (`#151a22`): Technical forms, sticky tables of contents, disclosure blocks, and code/diagram frames.
- **Titanium Ink** (`#f4f6fa`), **Slate Ink** (`#b8c0cc`), **Muted Ink** (`#838e9e`): Three-tier typographic hierarchy verified above WCAG 2.2 AA on all dark surfaces.
- **Orthogonal Hairline** (`#1c222d`) & **Strong Field Line** (`#4e596d`): 1px structural dividers and `>= 3:1` accessible form control borders.

### Named Rules
**The Scoped Chromatic Signal Rule.** Cobalt governs navigation and primary conversion; emerald/violet appear only inside AI governance (`ALMA`) contexts; semantic sage/ochre/terra appear only on evidence tags and validation states.

**The Zero Purple-Blue Gradient Rule.** Never blend violet and blue in a linear gradient on text, buttons, or hero backgrounds. Depth comes from dark tonal layering and single-hue radial horizon glows (`--world-glow`).

## Typography

**Display Font:** `Inter Tight` variable (self-hosted Latin subset, `font-display: optional`)
**Body Font:** `Roboto Variable` with metric-tuned `Roboto Fallback` (`size-adjust: 100.3%`)
**Label/Mono Font:** `JetBrains Mono` variable (self-hosted, used strictly for protocol names, durations, evidence codes, and architecture diagrams)

**Character:** Authoritative, geometric, and calm under pressure—tight display tracking gives headlines architectural mass while open `Roboto` body copy keeps dense security specifications effortless to read.

### Hierarchy
- **Display** (`600`, `clamp(2.5rem, 1.4rem + 4.6vw, 5.25rem)`, `1.02`, `-0.035em`): Hero primary thesis (`<= 14ch` measure, `overflow-wrap: break-word`).
- **Headline H1 / H2** (`590–600`, `clamp(1.875rem, 1.4rem + 1.9vw, 3rem)`, `1.05–1.1`, `-0.025em`): World titles and architectural section headers (`text-wrap: balance`).
- **Title H3 / H4** (`580`, `1.1875rem–1.625rem`, `1.15`, `-0.015em`): Bento product titles, capability claims, and advisory cards.
- **Body** (`400`, `1.0625rem` / `17px`, `1.6`): Long-form prose, evidence explanations, and technical guides (`65–72ch` max measure, `text-wrap: pretty`).
- **Technical Mono** (`500`, `0.8125rem–0.875rem`, `1.4`, `0.04em`): Protocol marquee (`WebAuthn / FIDO2`, `SCIM 2.0`), reading times, and ALMA state steps.

### Named Rules
**The Metric-Locked Swap Rule.** Webfonts use `font-display: optional` paired with `Roboto Fallback` overrides so late network responses never shift a single line of layout.

**The Mono-For-Data-Only Rule.** `JetBrains Mono` is reserved for protocols, state steps, timestamps, and architectural identifiers—never for marketing paragraphs or decorative eyebrows.

## Layout

- **Capped Centered Container:** `.wrap` is capped at `1200px` (`--max`) with fluid gutters `clamp(16px, 4vw, 40px)`. At `1920px+`, outer gutters expand while content measure and grids stay locked.
- **Spatial Worlds Rhythm:** Landing worlds breathe with `clamp(88px, 11vw, 152px)` vertical padding separated by a 1px horizon light-line (`.world::before`); interior specification sections use `clamp(64px, 8vw, 112px)`.
- **Asymmetric Bento & Split Grids:** All multi-column grids use `minmax(0, 1fr)` tracks to prevent media or long-token blowout (`3`-column asymmetric Bento on desktop `>= 960px`, `4fr / 8fr` sticky-TOC split on technical guides `>= 1024px`).
- **Floating Header Clearance:** `scroll-padding-top: calc(var(--header-h) + 24px)` ensures anchored jumps clear the `64px` floating glass header.

## Elevation & Depth

Depth is achieved through **translucent abyssal glass over the live 3D ocean canvas** combined with restrained vertical shadow projection—never glowing neon halos at rest.

### Shadow Vocabulary
- **Submerged Bento Lift** (`box-shadow: 0 24px 48px -24px rgb(0 0 0 / 0.82)`): Applied on `:hover` of `.bento__card` alongside `-3px` Y translation and brightened border (`rgb(125 185 255 / 0.46)`).
- **Floating Pill Header & Chat Panel** (`backdrop-filter: blur(14px)` over `rgb(6 8 13 / 0.92)` + `1px` `rgb(125 185 255 / 0.2)` border): Separates persistent chrome from scrolling worlds without opaque heavy bars.
- **Flat Technical Surfaces:** Forms, data tables, and disclosure panels sit flat at rest (`background: var(--surface)`, `1px solid var(--line)`).

### Named Rules
**The Spotlight Rule.** Glass chambers (`.bento__card`, `.why-card`, `.hub-card`, `.flip-card__face`, or any `.spot`) receive `--mx/--my` from one delegated listener in `spotlight.ts`. `::before` lights the interior under the text, `::after` lights only the 1px frame. Fine pointers only; nothing happens on touch or without JavaScript.

**The Text Never Fades Rule.** Scroll choreography moves chambers in depth (`world-chamber`: translate and rotate only). Text is never faded or blurred while it is on screen. The one sanctioned exception is the home manifesto, which goes from `--ink-3` to `--ink` word by word (both AA) as it is read.

**The Pointer-Events Passthrough Rule.** When a fixed header wrapper uses `pointer-events: none` to keep side gutters click-through, every interactive child and `<dialog>` modal (`UniverseNavigator`) must explicitly restore `pointer-events: auto`.

## Shapes

- **Dual-Register Corner Grammar:**
  - **Architectural & Editorial Register (`2px`):** Technical inputs, data tables, legal/specification callouts, and focus rings use crisp `2px` corners (`--radius`) for institutional rigor.
  - **Spatial Chamber & Control Register (`16px–20px` & `999px`):** Primary Bento chambers (`20px`), framed 16:9 hardware renders (`12px` inner radius = `20px` outer minus padding harmony), floating navigation/chat triggers, and primary action pills (`999px`).
- **1px Hairline Framing:** Every container is bounded by a `1px` translucent ice-blue or slate hairline rather than heavy drop shadows or thick left borders.

## Components

### Buttons
- **Shape:** Full pill (`999px`) on hero/navigation/drawer CTAs; crisp `2px` architectural rectangle on interior specification forms.
- **Primary:** Precision Cobalt (`#2563eb`) background, pure white (`#ffffff`) label, `12px 22px` padding, subtle `translateY(1px)` active press.
- **Hover / Focus:** Shifts to `#3b82f6` on hover; instant `2px solid #5fa0ff` outline with `3px` offset on `:focus-visible`.
- **Primary sheen:** a top-down white sheen (`16%` to `0`) and a cobalt drop shadow with real offset (`0 10px 28px -12px`).
- **Secondary:** Obsidian glass (`rgb(255 255 255 / 0.04)`, `blur(10px)`), `1px` `--glass-border-hover` frame, Titanium Ink; the frame brightens on hover instead of inverting to white.

### Bento & World Cards
- **Corner Style:** `20px` outer chamber radius; `12px` inner media radius (`aspect-ratio: 16 / 9`, `object-fit: cover`).
- **Background:** `linear-gradient(180deg, rgb(16 21 32 / 0.74), rgb(8 11 18 / 0.86))` with `backdrop-filter: blur(14px)` and a `1px` inner top highlight (`--glass-edge`).
- **Border:** `1px solid rgb(160 190 240 / 0.13)`, brightening to `0.32` alpha on hover, plus the pointer spotlight.

### Page Openings (`PageHead`)
- A tall chamber (`62svh`, `44svh` for task pages without photo or scene): a cobalt dawn glow from above, a fine 64px grid masked to the centre, and a horizon hairline that draws itself at the bottom. Photos sit in `12px` framed chambers with a deep shadow.

### Product Console (`ProductScreen`)
- Rendered as a dark obsidian console (`#111723` panels, `#0b0f17` workspace, `#e8edf5` ink) so it belongs to the scene. On the home page it tilts toward the pointer (`--rx/--ry`, `home-immersion.ts`) and settles flat on scroll.

### Closing Call to Action (`CtaBlock`)
- Centred `t-h1` title over a rising horizon: a planet-scale arc with a `1px` lit rim and a cobalt dawn, lifted by `animation-timeline: view()` as the section enters. One pill action, one text link.

### Inputs & Validated Forms
- **Style:** `48px` minimum touch height, `#0f1218` fill, `1px solid #4e596d` (`>= 3:1` contrast), `2px` radius. Never rely on `placeholder` attributes—pair every control with a visible `<label>` (or `.visually-hidden` label in compact chat bars) and `aria-describedby` hints.
- **Focus & Error:** `2px solid #2563eb` on `:focus-visible`; `2px solid #ff8a73` on `[aria-invalid="true"]` with explicit recovery text.

### Navigation & Universe Explorer
- **Header:** Fixed floating glass pill (`--header-h: 64px`), brand emblem left, core routes center, `Explorer` `<dialog>` trigger and primary `Demander une démo` pill right.

### Hybrid Assistant (`ChatWidget`)
- **Signature Component:** Bottom-right floating pill/bubble opening an accessible dark glass panel with Luxia-IT emblem, quick-prompt chips, keyboard Escape handling, and cited internal route links powered by `/api/chat/`.

## Do's and Don'ts

### Do:
- **Do** route every color, font, and spacing value through `:root` CSS custom properties in `src/styles/global.css` and `src/styles/worlds.css`.
- **Do** keep CSS strictly external (zero inline `style=""` attributes) and scripts strictly external (`script-src 'self'`) so `scripts/check-dist.mjs` and the production CSP pass without exception.
- **Do** theme browser-native surfaces (`::selection`, `caret-color`, `scrollbar-color`, `:focus-visible`) from the obsidian/cobalt palette.
- **Do** provide `prefers-reduced-motion: reduce` fallbacks for every keyframe, scroll-driven animation, and WebGL loop.

### Don't:
- **Don't** use the literal word or HTML attribute `placeholder` anywhere in rendered templates (`scripts/check-dist.mjs` rejects it); use `<label>` + `.field__hint` instead.
- **Don't** add `transition: all`, animate layout box properties (`width`, `height`, `top`, `left`), or nest cards inside cards.
- **Don't** invent metrics, customer logos, certifications, or superlative claims (`leader`, `révolutionnaire`, `inégalé` are blocked by `scripts/lint-content.mjs`).
- **Don't** use emojis as icons—use the stroke-consistent SVG registry in `src/components/Icon.astro`.
- **Don't** put a label or eyebrow above a heading (`.kicker`, `chapter`): the heading carries its own weight. Mono labels stay on data (`<dt>`, protocols, evidence codes).
- **Don't** give a section an opaque band colour: `.section--alt/--blue/--sage/--dark` stay translucent so the abyss reads as one continuous space.
