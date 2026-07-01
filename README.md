# Human First Finance

Source for **[humanfirst.finance](https://humanfirst.finance)** — a one‑page site for a financial advisor + digital agency co‑owner working with South African founders and side‑hustlers.

## Live file

**`index.html`** — the only file the deploy needs. Self‑contained: inline CSS and JS, external dependencies are Google Fonts (DM Sans + Pinyon Script) and the image assets in the folders below.

CloudRevolution picks this up and ships it to the domain.

## Folder map

| Path | What's in it | Referenced by `index.html`? |
|---|---|---|
| `brand/` | Logos (cream + dark marks) and the K. Kistain signature. | yes |
| `case-studies/` | Four 1:1 posters used in the hero carousel (`22.png`, `25.png`, `28.png`, `31.png`). | yes |
| `social/may-2026-feed/` | The 24‑card May 2026 Instagram drop (`post-01.png` … `post-24.png`) plus the launch video. The 9 strongest cards run in the marquee on the live site. | yes (subset) |
| `extracted/` | Original Claude Design project export — `.jsx` / `.css` / `.html` source for animations, posts, and the design system. Reference only, not built or shipped. | no |

## Conventions

- Lowercase, hyphenated filenames. No spaces, no parentheses. Anything in those folders becomes a public URL when deployed.
- Image paths in `index.html` are relative — moving `index.html` will break them.
- Don't rename anything in `brand/`, `case-studies/`, or `social/may-2026-feed/` without updating `index.html` at the same time.

## To‑dos before deploy

- [ ] `og-image.png` at the site root — 1200×630 social card. Referenced by the `og:image` tag, not yet produced.
- [ ] Verify DNS records point at the CloudRevolution host before going live.

## Local preview

It's a static file — open `index.html` directly in a browser, or serve the folder:

```sh
python -m http.server 8000
# then visit http://localhost:8000
```
