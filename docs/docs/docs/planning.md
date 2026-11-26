# Project Planning & Architecture — Odunpazarı Guide (Deliverables E1 & E2)

## 1. Sitemap (6 Pages)
- `index.html` — Home & District Highlights
- `places.html` — Historic Houses & Landmarks (Responsive Grid & Gallery)
- `gastronomy.html` — Local Gastronomy & Culinary Venues (Formatted Semantic Table)
- `article.html` — Integrated Academic Article (*AI's Contribution to Web Accessibility*)
- `contact.html` — Tourist Office Contacts & Interactive Inquiry Form
- `accessibility.html` — WCAG 2.2 Level AA Accessibility Statement

## 2. Low-Fidelity Wireframe Structure (E1)
- **Header & Navigation:** Full-width sticky/responsive top navigation bar (`navbar-odunpazari`) collapsing into a hamburger menu on screens `< 992px`.
- **Hero & Main Content:** Single-column mobile-first flow expanding into 2-column (`places.html`, `gastronomy.html`, `contact.html`) and 3-column (`index.html`, photo gallery) CSS Grid / Bootstrap Grid layouts.
- **Footer:** Two-column flex container displaying course metadata on the left and a quick "Back to top" anchor on the right.

## 3. Five-Stage Development Plan (E2)
1. **Analysis:** Identified the need for an accessible, mobile-friendly cultural guide for visitors exploring the Historic Odunpazarı Houses in Eskişehir (UNESCO Tentative List).
2. **Planning:** Defined a 6-page information architecture, semantic HTML5 structure, and WCAG 2.2 AA colour contrast standards (`style-guide.md`).
3. **Design:** Built a mobile-first layout using custom CSS variables (`style.css`) and Bootstrap v5.3.3 overrides (`custom.css`) inspired by Ottoman indigo, terracotta tiles, and ochre facades.
4. **Implementation:** Coded semantic HTML5 landmarks, accessible forms with native validation (`required`, `pattern`), formatted tables (`scope="col"`), and responsive grids.
5. **Marketing & Outreach:** Optimised page `<title>`, `<meta description>`, lazy-loaded images, and semantic headings (`h1`–`h3`) to maximise search engine visibility (SEO) and lighthouse scores.
