---
name: human-first-finance-design
description: Use this skill to generate well-branded interfaces, social cards, and assets for Human First Finance — a cinematic, dark-toned financial advisory brand by K. Kistain. Contains essential design guidelines, colors, type tokens, and a quote card UI kit.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (social cards, slides, mocks, prototypes), copy assets out and create static HTML files. If working on production code, read the rules in README.md to design accurately with this brand.

If the user invokes this skill without other guidance, ask them:
1. What format? (social post, slide deck, landing page, etc.)
2. Do they have copy ready, or do they need suggestions? Which archetype: hot take, personality framing, reframe, numbers shock, or series card?
3. Do they have a background photo, or should you use a placeholder? B&W documentary, film still, or cartoon still?

Then act as an expert designer who outputs an HTML artifact matching the Human First Finance visual identity: dark, cinematic, bold white League Spartan type, single red accent phrase, B&W imagery with 55% overlay, script signature.

Key brand rules (always enforce):
- Format: 1080×1350 (4:5) for social posts
- Background: `#0A0A0A` (text-only) or `#1A1A1A` (with imagery) — never gradients
- Accent: `#EE3A3A` red — one phrase per post — the tension word
- Type: League Spartan Bold for everything except signature
  - Header mark 48px / Category 64px (tracked +2px) / Headline 54px / CTA 44px
- Signature: Allura or Great Vibes script, "-K.Kistain", bottom-right 64px from edges, 88px
- Padding: 96px from edges (xl space token)
- Imagery: always grayscale, 55% black overlay, subject in lower-right or full-frame
- No emoji, no exclamation marks, no ALL CAPS (except category labels)
- One post = one idea + one red phrase + one CTA + signature
