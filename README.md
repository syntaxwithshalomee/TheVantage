# The Vantage — Zimbabwe Mall Development Portal

**Live demo:** https://syntaxwithshalomee.github.io/TheVantage/
**Designed & built by** [Shalome Zivanai](https://syntaxwithshalomee.github.io/shalome.de-freelance/)

A concept single-page portal presenting a portfolio of 10 imagined mall developments across
Zimbabwe: searchable, filterable listings, an interactive map, a phased roadmap and
detail modals with procedurally drawn SVG architecture. Pure HTML/CSS/JS front end,
with an optional tiny Python API server.

> Concept project. Mall names, figures, tenants and timelines are illustrative only,
> not a real development or investment offer.

## Files
- `index.html` — page markup
- `styles.css` — all styling
- `script.js` — rendering, filtering, search, modal, map, counters
- `data.json` — the mall portfolio data (edit this to change content)
- `server.py` — optional local server exposing `/api/*` JSON endpoints

The front end works with **or without** `server.py`: `script.js` loads
`data.json` with a relative path, so it runs as a plain static site (including
GitHub Pages project URLs) and under the Python server.

## Option A — Deploy as a static site (recommended, simplest)
Any static host works since there's no build step:

- **Netlify / Vercel**: drag the folder (minus `server.py`) into the dashboard,
  or connect a Git repo — no build command needed, publish directory is `.`
- **GitHub Pages**: push these files to a repo and enable Pages on the
  branch/folder
- **Any other static host** (S3+CloudFront, Cloudflare Pages, etc.): upload
  `index.html`, `styles.css`, `script.js`, `data.json`

## Option B — Run the included Python server
Useful for local development or a small VPS that also wants `/api/*` routes.

```bash
python3 server.py
```

Serves on port `8080` by default (override with `PORT=3000 python3 server.py`).

Endpoints:
- `GET /api/data` — full dataset
- `GET /api/malls` — array of malls
- `GET /api/mall/<id>` — single mall by id
- `GET /api/stats` — summary stats

For real deployment behind this server, put it behind a process manager
(systemd, pm2, supervisor) and a reverse proxy (nginx/Caddy) for TLS —
`http.server`-based scripts aren't meant to face the internet directly at
scale, but are fine for low-traffic or internal use.

## Editing content
Everything shown on the site — mall names, stats, features, anchors,
coordinates, investment figures — comes from `data.json`. Edit that file and
reload; no code changes needed to add/remove a mall or update figures.

## Notes
- All mall "photos" are procedurally generated SVG illustrations drawn in
  `script.js` (see `getMallImage`), not photographs — there are no external
  image assets to manage or that could break as dead links.
- Contact links point to the designer's portfolio; there are no placeholder
  company emails or phone numbers.
- `© <year>` in the footer updates automatically.
