# ActivePEC graphical assets — draft 0.1

Based on DESIGN-SYSTEM.md and both editorial ILLUSTRATION-BRIEFS.md. Original SVG geometry; no external assets, scripts or font files. Wordmark uses live text with Inter/Arial fallback; final typographic approval pending. The simplified favicon follows the below-24px convention.

## Integration
Copy assets/ into the publication root so existing ../assets/illustrations/ paths resolve. Use the base SVG for light surfaces and the -dark.svg variant for dark surfaces, including the hero; switch with the site theme rather than relying solely on OS preference. Use the existing article alt text and visible captions; do not rely on SVG title alone when embedded as img. The SVGs use explicit colours and transparent backgrounds. Use max-width:100%; height:auto; avoid reducing diagram labels below 14 CSS px (the 340-unit illustrations are intended for approximately 320px or more; use accessible text or reflow at narrower widths). The homepage comparison and hero are separate assets. Catalogue is for staging only. No publication authorization.

## Verification
All SVGs parsed as XML and rendered with CairoSVG. Browser theme switching, font selection, accessibility, mobile integration and clearance remain pending. Research and reconstruction diagrams explicitly distinguish reported results and proposed tests. No source editorial documents modified.
