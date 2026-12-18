# A Beginner's Manual for New FFXIV Players

A spoiler-free, step-by-step guide for new players lost in Eorzea. Built and published by Asdale Dynamics, LLC.

This manual helps brand-new Final Fantasy XIV players get past the tutorial without wandering aimlessly or stumbling into endgame spoilers. It includes:

- Step-by-step early-game guidance (`docs/getting-started.md`)
- A plain-English features overview (`docs/features-overview.md`)
- A common-pitfalls checklist (`docs/common-pitfalls.md`)
- A static HTML site (`static-html/`) you can open locally

## Usage

Open the guide locally with no build step:

```bash
# View the landing page
open static-html/index.html

# Or, if you prefer the markdown docs, read them directly
cat docs/getting-started.md
```

If `open` is not available on your system, double-click `static-html/index.html` in your file browser, or run:

```bash
# Serve the static HTML site locally (Python)
python3 -m http.server --directory static-html 8000
# Then visit http://localhost:8000 in your browser
```

Or serve with Node:

```bash
# Serve the static HTML site locally (Node)
npx http-server static-html -p 8000
# Then visit http://localhost:8000 in your browser
```

### Read the docs

Start here:

1. `docs/getting-started.md` — first login, classes, combat, the Duty Finder
2. `docs/features-overview.md` — classes, jobs, quests, gear, travel, mounts
3. `docs/common-pitfalls.md` — ten mistakes new players make and how to avoid them

## Run the tests

This project includes automated tests that run offline:

```bash
npm test
```

The tests verify that all docs exist, the combined word count is at least 3000 words, the static HTML site files exist, local links resolve, the LICENSE contains the correct copyright line, and the README has a Usage section.

## Contents

- `idea.md` — product idea and verdict
- `docs/` — markdown beginner manual (3 docs, 3000+ words)
- `static-html/` — static HTML site (index.html + one page per doc)
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `README.md` — this file
- `STATUS.md` — build status, how to run, verification results, known gaps
- `package.json` — test script
- `test/validate.mjs` — automated offline tests

## Credit

This guide is published by Asdale Dynamics, LLC, a beginner-friendly AI education, books, and tools company founded by Dylan Asdale (registered nurse turned AI author, Indiana, formed Oct 2026). Learn more at dylanasdale.github.io.

Copyright (c) 2026 Asdale Dynamics, LLC. Licensed under the MIT License.
