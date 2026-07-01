# Human First Finance — Design System

**Brand:** Human First Finance (HFF)
**Author:** K. Kistain
**Format:** Social posts at 1080×1350 (4:5 Instagram feed), proposals, brand materials
**Tagline philosophy:** Listen first, advise second. Money is emotion, memory, and meaning.
**Signature:** -K.Kistain (always bottom-right, white script)
**Voice:** Direct, conversational, no jargon. Hot takes welcome. SA audience (ZAR).

---

## Brand Overview

Human First Finance is a personal finance advisory brand. The voice is direct, provocative, and empathetic — cutting through traditional financial advice with blunt, real-world truths. Every post feels like a conversation with a trusted advisor who won't sugarcoat things.

The visual identity is cinematic and authoritative: dark backgrounds, bold white typography, optional B&W documentary or film-still imagery, and a single red accent that lands like a punch.

---

## Content Fundamentals

**Voice & Tone:**
- Direct, second-person ("You don't need more information.")
- Short sentence structures. Often one line per thought.
- Contrasting pairs: "The X was real. The Y wasn't."
- Hot takes welcome — contrarian, opinionated openers
- Never preachy — observational and honest
- No hashtags, no emojis, no exclamation marks
- The red phrase is always the tension — the thing that stings

**Copy patterns (post archetypes):**
1. **Hot take** — "Hot take: [contrarian statement in red]. [Supporting line]. Agree or disagree?"
2. **Personality framing** — "Everyone has a [thing]. Some [A], some [B], some [C]. Which one are you?"
3. **Reframe** — "You're not paying for [obvious thing]. You're paying for [real thing in red]."
4. **Numbers shock** — "You're not spending [small number]. You're losing [big number in red] of your future."
5. **Series card** — Category label (SAVERS) → trait description → "Do you relate?"

---

## Visual Foundations

**Backgrounds:** `#0A0A0A` (text-only) or `#1A1A1A` (when imagery sits behind). No gradients. No textures.

**Photography:** Always B&W. Style options — documentary photography, classic film stills (Godfather era), or cartoon stills (Looney Tunes, Tom & Jerry, SpongeBob style). 40–60% black overlay required when text sits over imagery.

**Subject placement:** Subject in lower-right or full-frame. Top-left quadrant must stay readable for the headline. Avoid stock-photo clichés (no handshake-meeting-suit unless ironic).

**Animation:** None. Static cards. Slow fade-in only if animated.

**Borders, radii, shadows:** None. Everything flat and square. Radius is `0`.

**Spacing:** 96px from left and top edges. Signature 64px from bottom-right corner.

**Layout:** Left-aligned text. Z-order: Background → B&W image → 55% black overlay → Text → Signature.

---

## Color System

| Token | Hex | Usage |
|---|---|---|
| `--hff-black` | `#0A0A0A` | Primary background (text-only posts, deep panels) |
| `--hff-surface` | `#1A1A1A` | Lifted dark grey when imagery sits behind |
| `--hff-charcoal` | `#2B2B2B` | Tertiary surface, dividers on dark |
| `--hff-white` | `#FFFFFF` | Primary text, signature, headlines |
| `--hff-white-80` | `rgba(255,255,255,0.8)` | Secondary body text on dark |
| `--hff-red` | `#EE3A3A` | Accent — emphasis words, CTAs, key phrases |
| `--hff-red-deep` | `#C92A2A` | Hover/pressed (web only) |
| `--hff-overlay` | `rgba(0,0,0,0.55)` | Image darkening overlay |

**Rule:** Red is for *one* idea per post — the punchline word, the question, the action. Never use red for full sentences.

---

## Typography

**Headline / body font:** League Spartan
**Signature font:** Canva Signature (or web fallbacks: Allura, Great Vibes)

### Type scale — social post (1080×1350)

| Style | Font | Weight | Size | Line height | Letter spacing | Usage |
|---|---|---|---|---|---|---|
| `header-mark` | League Spartan | Bold | 48px | 1.15 | 0 | "Human First Finance" top-left lockup |
| `category` | League Spartan | Bold | 64px | 1.1 | 2px | Series labels: SAVERS, SPENDERS, INVESTORS |
| `headline` | League Spartan | Bold | 54px | 1.25 | 0 | Main message body |
| `cta` | League Spartan | Bold | 44px | 1.3 | 0 | "Agree or disagree?" |
| `signature` | Allura/Great Vibes | Regular | 88px | 1 | 0 | -K.Kistain |

### Web/proposal scale (16px base)

| Style | Size | Line height | Weight |
|---|---|---|---|
| Display | 48px | 1.15 | Bold |
| H1 | 36px | 1.2 | Bold |
| H2 | 28px | 1.3 | Bold |
| Body | 18px | 1.5 | Regular |
| Small | 14px | 1.4 | Regular |

**Rules:**
- All body and headline text on social posts is **bold** — regular weight reads as too light against dark backgrounds
- White is default text colour
- Red emphasis: same size and weight as surrounding text, mid-sentence on key phrases only

---

## Spacing (8px base)

| Token | px | Usage |
|---|---|---|
| `xs` | 8 | Tight gaps inside text blocks |
| `sm` | 16 | Between paragraph lines |
| `md` | 32 | Between text block and CTA |
| `lg` | 64 | Section breathing room (also signature offset) |
| `xl` | 96 | Top/left padding on social posts |
| `2xl` | 128 | Large vertical separation |

---

## Layout — Social Post (1080×1350)

```
┌─────────────────────────────────────┐
│  ↕ 96px                             │
│  ← 96px                             │
│  Human First Finance                │ ← Header mark · 48px Bold
│  ↕ 64px                             │
│  Main headline text                 │
│  with [RED EMPHASIS]                │ ← Headline · 54px Bold
│  on a key phrase.                   │
│  ↕ 32px                             │
│  CTA prompt?                        │ ← CTA · 44px (often red)
│                                     │
│         [imagery sits behind]       │
│                                     │
│                          -K.Kistain │ ← Signature · 88px script
│  ↕ 64px ←───── 64px →               │
└─────────────────────────────────────┘
```

**Aspect ratio:** 4:5 (1080×1350) — Instagram feed standard
**Safe zone:** Keep all text within 96px of edges

---

## Components

1. **Header Mark** — "Human First Finance", `header-mark` (48px), white, top-left 96px
2. **Category Label** — uppercase series label (SAVERS), `category` (64px, +2px tracking) — replaces header mark on series cards
3. **Body Text Block** — `headline` (54px), max width ~880px, red emphasis on the tension phrase, 32px below header
4. **CTA Prompt** — `cta` (44px), white or red. Common: "Agree or disagree?" / "Which one are you?" / "Do you relate?" / "Is this you?"
5. **Signature Lockup** — "-K.Kistain", `signature` (88px script), bottom-right 64px from edges. **Always present.**
6. **Image Layer** — B&W (saturation 0), 55% black overlay for legibility, optional subtle grain
7. **Post Template variants:**
   - `text-only` — pure black, no image
   - `image-backed` — image with overlay (background uses surface `#1A1A1A`)
   - `series-card` — category label instead of header mark
   - `hot-take` — opens with "Hot take:" in red

---

## Iconography

No icon system. Visual language is purely typographic + photographic.

---

## File Index

```
README.md                    — This file
colors_and_type.css          — CSS variables for color + type system
SKILL.md                     — Agent skill definition
preview/                     — Design system card previews
  colors.html
  typography.html
  layout.html
  voice.html
  photography.html
  dos_and_donts.html
ui_kits/social_cards/        — Quote card UI kit (1080×1350)
  index.html                 — Interactive quote card builder
```
