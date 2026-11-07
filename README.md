# Georgios Kokolakis

Academic homepage: https://kokol16.github.io/

A static website with publications, research experience, education, and a downloadable CV. The page uses HTML, CSS, and JavaScript without a build step.

## Edit the site

- `index.html` contains the biography and publication entries.
- `fuzzwarp.html` is the FuzzWarp paper page with citation metadata.
- `style.css` contains the responsive notebook layout and the software-to-hardware stack sketch.
- `script.js` handles publication filters, summaries, and BibTeX citations.
- `Georgios-Kokolakis-CV.pdf` is the current CV downloaded from Overleaf on October 29, 2026.
- `.nojekyll` enables direct static hosting.

Replace the PDF with the latest compiled CV to update the download. Update citation metadata in `script.js` when editing publications.

To preview locally, run `python3 -m http.server 8766` from this folder. GitHub Pages serves the `main` branch from the repository root.

Google Fonts supplies IBM Plex Sans, used for all text, with system font fallbacks. BibTeX citations use the system monospace font. The site has no analytics or tracking scripts.
