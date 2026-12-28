# Georgios Kokolakis

[Academic homepage](https://kokol16.github.io/) hosted on GitHub Pages from the root of `main`.

Open `index.html` in a browser or run `python3 -m http.server 8766 --bind 127.0.0.1` in this directory and visit [the local preview](http://127.0.0.1:8766/). No build step is required.

## Editing

- Edit the bio, papers, experience and education in `index.html`. Each paper has a permanent ID and a space-separated list of categories in `data-categories`. Add `selected` to feature a paper on the homepage. The full list is visible without JavaScript.
- Keep BibTeX entries in `script.js` in sync with the `data-cite` attributes on citation buttons.
- Keep the citation metadata in `fuzzwarp.html` and the local copy of the paper in `fuzzwarp.ndss27.pdf` together.
- To update the CV, replace `Georgios-Kokolakis-CV.pdf`.
- Both pages use `style.css`. The wider portrait is `georgios-portrait.webp` and the close-up is `georgios.webp`. The little blue beetle doubles as the favicon.
- Newsreader and Source Sans 3 are served locally. Their licenses are in `FONT-LICENSES.txt`.
