# Sichen Shao · 邵嗣琛

A bilingual academic homepage adapted from [WowPage](https://github.com/WD7ang/WowPage). Uses the template's Outfit typography, subdued cloud background, profile layout and research cards, with static HTML for GitHub Pages.

Live site: https://neotheonevd.github.io/

- `index.html`: English homepage.
- `zh/index.html`: Chinese homepage.
- `assets/css/wowpage-*.css`: upstream template styles.
- `styles.css`: local layout adjustments and mobile refinements.
- `site.js`: language switching with section preservation, active navigation and footer year.
- `assets/portrait.jpeg`: owner's supplied portrait, approved for the homepage.
- `assets/chart-overview.png`: CHART manuscript, Figure 1.
- `assets/jesd-overview.png`: JESD-ReID manuscript, Figure 2.
- `assets/world-model-overview.png`: motivation figure from the owner's continual-world-model-recovery repository.

Only CHART and JESD-ReID are displayed in the research section. Their latest author-supplied manuscript PDFs are hosted directly in `papers/`, independently of arXiv, with links to their public code repositories. Full CVs are not hosted. Existing artwork is retained as unused assets. No build step, analytics or external scripts.

## Credits and licenses

Template: WowPage by Yue Su and Weidong Tang, based on AcademicPages and Minimal Mistakes. See `LICENSE-WowPage.txt` for the original MIT notice. The locally bundled Outfit font uses the SIL Open Font License in `assets/fonts/Outfit-OFL.txt`.

## Preview

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/ or http://127.0.0.1:8765/zh/.
GitHub Pages serves main at the repository root; .nojekyll keeps the static files unchanged.

## Papers and code

| Paper | PDF | Code |
| --- | --- | --- |
| CHART | [PDF](https://neotheonevd.github.io/papers/CHART.pdf) | [Code](https://github.com/Neotheonevd/CHART-agent) |
| JESD-ReID | [PDF](https://neotheonevd.github.io/papers/JESD-ReID.pdf) | [Code](https://github.com/Neotheonevd/JESD-ReID) |
