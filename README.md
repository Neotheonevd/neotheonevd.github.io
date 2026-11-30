# Sichen Shao · 邵嗣琛

Bilingual academic homepage with paper-like surfaces, green accents, concise research summaries and original paper figures.

Live site: https://neotheonevd.github.io/

- `index.html`: English homepage.
- `zh/index.html`: Chinese homepage.
- `styles.css`: responsive desktop and mobile layouts.
- `site.js`: language switching with section preservation, active navigation and footer year.
- `assets/chart-overview.png`: cropped from the owner's CHART manuscript, Figure 1.
- `assets/jesd-overview.png`: cropped from the owner's JESD-ReID manuscript, Figure 2.
- `assets/research-loop.svg`: decorative research-process illustration, not an experimental result.

Existing city artwork is retained in assets. Native HTML disclosure controls reveal contributions and results without requiring JavaScript. Figure links open the full-size images. No dependencies, build step, analytics or external scripts. Full CVs and unpublished paper PDFs are not hosted here.

## Preview

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/ or http://127.0.0.1:8765/zh/.
GitHub Pages serves main at the repository root; .nojekyll keeps the files unchanged.
