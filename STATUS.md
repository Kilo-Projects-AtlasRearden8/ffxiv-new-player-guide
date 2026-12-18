# Status

## What was built

A spoiler-free beginner manual for new Final Fantasy XIV players who feel lost in Eorzea, published by Asdale Dynamics, LLC.

- `docs/getting-started.md` — first login, starting city, main scenario quests, class vs job, combat basics, Duty Finder, first-session checklist
- `docs/features-overview.md` — classes and jobs, combat, Duty Finder/dungeons, quest types, inventory and gear, travel, mounts, free trial limits, what to skip
- `docs/common-pitfalls.md` — ten mistakes new players make and how to avoid them
- `static-html/index.html` — landing page with local navigation to all pages
- `static-html/getting-started.html`, `features-overview.html`, `common-pitfalls.html` — HTML copies of each doc
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `README.md` — project overview, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `package.json` — `npm test` script
- `test/validate.mjs` — automated offline tests
- `idea.md` — product idea and verdict (VERDICT: BUILD)
- `STATUS.md` — this file

## How to run it

Open the static HTML site locally (no build step):

```bash
# Option 1: open directly
open static-html/index.html

# Option 2: serve with Python
python3 -m http.server --directory static-html 8000
# Visit http://localhost:8000

# Option 3: serve with Node
npx http-server static-html -p 8000
# Visit http://localhost:8000
```

Read the markdown docs directly:

```bash
cat docs/getting-started.md
```

Run the automated tests:

```bash
npm test
```

## Verification results

`npm test` — all 11 checks pass:

- docs/ has 3 markdown files (>= 3)
- docs/ combined word count is 3369 (>= 3000)
- docs/ stub markers: 0 (<= 3)
- static-html/index.html exists
- static-html/ has 4 HTML files (>= 4)
- HTML local broken links: 0
- LICENSE has exact copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- README has a Usage section
- README has copy-paste commands
- README credits Asdale Dynamics, LLC
- secret/personal data hits: 0

## Known gaps

- The manual covers the first 30-40 levels only; endgame (raids, gearing, level-cap story) is intentionally out of scope.
- No crafting, gathering, or player housing coverage — those are separate topics.
- The HTML site is static and not hosted; it is intended to be opened locally or published by Asdale Dynamics, LLC.
- No search function within the HTML site; navigation is via the top menu on each page.

## Credit

Published by Asdale Dynamics, LLC (Indiana, formed Oct 2026). Copyright (c) 2026 Asdale Dynamics, LLC.
