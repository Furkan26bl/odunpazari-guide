# Framework Selection Decision — Odunpazarı Guide (Deliverable E7)

## 1. Selected Framework
**Bootstrap v5.3.3** (integrated via jsDelivr CDN without modifying core framework files).

## 2. Comparative Rationale
After implementing the same landmark card component and evaluating **Bootstrap v5.3.3**, **Foundation v6.8.1**, and **W3.CSS v4.15** across six measurable criteria (`comparison.html`), Bootstrap was selected for the final website for four primary reasons:

1. **Built-in Accessibility & ARIA Support:** Bootstrap natively provides keyboard-accessible navigation toggles, clear `:focus-visible` states, and semantic form validation styling aligned with **WCAG 2.2 Level AA**, whereas W3.CSS requires manual ARIA and focus management.
2. **Non-Destructive Customisation:** Using CSS custom properties (`:root`) and an external override stylesheet (`css/custom.css`), we easily adapted Bootstrap to Odunpazarı's Ottoman indigo (`#1B3B5A`) and terracotta (`#9E2A2B`) palette without needing a Sass build pipeline (unlike Foundation).
3. **Mobile-First 12-Column Responsive Grid:** Bootstrap's responsive breakpoints (`col-12`, `col-md-6`, `col-lg-4`) eliminated horizontal scrolling at `360 px` while maintaining clean multi-column layouts on `1280 px` desktop screens.
4. **Documentation & Maintainability:** Extensive official documentation and predictable utility classes (`mb-3`, `g-4`, `h-100`) accelerate development and simplify future maintenance.
