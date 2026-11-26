# Accessibility & SEO Audit Plan — Odunpazarı Guide (Deliverables E4 & E6)

## 1. Keyboard Navigation Test (E4)
- Tested full navigation across all 5 pages (`index.html`, `places.html`, `gastronomy.html`, `article.html`, and `contact.html`) using `Tab`, `Shift + Tab`, and `Enter`.
- All navigation links, expandable `<details>` summaries, and form inputs display a high-contrast `#E09F3E` focus ring (`:focus-visible`) with zero keyboard traps.

## 2. Initial Audit & Correction Plan (E6 — Lighthouse + WAVE)
Audited 3 representative pages of the Odunpazarı Historic Houses portal: `index.html`, `places.html`, and `contact.html`.

| Page | Tool | Reported Issue | Severity | Planned Correction (Next Session) |
| :--- | :--- | :--- | :--- | :--- |
| `places.html` | Lighthouse | External placeholder images for Odunpazarı landmarks lack local WebP/AVIF `<picture>` fallbacks | Medium | Replace placeholder URLs with local responsive WebP images inside `images/` |
| `contact.html` | WAVE | Visitor inquiry form `action="#"` does not provide live submission feedback | Low | Add client-side JavaScript validation feedback in Session 11 (E7) |
| `index.html` | Lighthouse | Render-blocking external CDN stylesheet delay on slow 3G | Low | Add `preconnect` hint for `cdn.jsdelivr.net` in `<head>` |
