# ICH Policy Hackathon 2027 — Land Record Time Machine (prototype)

Illustrative prototype for Problem Statement 2. Synthetic data only; not a certified record.

- `index.html` — the finished single-file prototype (open directly, or serve via GitHub Pages).
- `prototype/src/` — source (`part1.html` layout/CSS, `part2.js` data + i18n, `part3.js` logic and scenes).
- `prototype/build.py` — assembles `src/` into `dist/index.html`.
- `prototype/test/` — `datatest.js` (Node data checks), `run.py` (Playwright UI checks).

Build: `cd prototype && python3 build.py`
