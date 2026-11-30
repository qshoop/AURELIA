# AURÉLIA — Luxury Jewelry Website
Plain HTML, CSS and vanilla JavaScript. No build step.

## Run
Open `index.html`, or serve locally: `python3 -m http.server 8000` and visit http://localhost:8000

## Structure
- `index.html` — all sections
- `css/style.css` (design system, layout), `css/responsive.css` (breakpoints)
- `js/interactions.js` (nav, mobile menu, progress bar, scroll spy, reveals), `js/animations.js` (optional GSAP), `js/script.js` (footer year)
- `assets/images/*.svg` — placeholder illustrations

## Needs manual replacement
Photorealistic imagery could not be generated in this environment. Replace the SVGs with licensed
photography (a transparent `hero-ring.png` for the hero) and update the `src` paths in `index.html`.
Contact details and social links are omitted until real ones exist.
GSAP 3.12.5 loads from cdnjs. Without it the site still works, minus the hero float and parallax.
