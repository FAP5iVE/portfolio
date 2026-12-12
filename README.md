# FAP5iVE site: Milestone 0 kit

Date: 12 December 2026. Covers Phase 0 (foundations) of the Master Plan.

This kit has no site code yet. It settles what the site is built from, gives you the setup steps, and holds your master CV data. Milestone 1 (the build script and a blank site that deploys) follows once you have read the dependency list and answered the questions below.

## What to do with it

1. Read `docs/DEPENDENCIES.md`. Tell me if any package or account is a problem.
2. Follow `docs/SETUP.md` Parts A to D.
3. Answer the questions at the end of `docs/DECISIONS.md`, and the open items in `data/cv.json`.

## What is in it

See `MANIFEST.md` for every file. In short:

- `docs/DEPENDENCIES.md`: every package, tool and account, with the reason and what was rejected.
- `docs/SETUP.md`: install and connect everything, step by step, for Windows, macOS and Linux.
- `docs/DECISIONS.md`: the decision log, including where I depart from the Master Plan and why.
- `docs/FONT-REPORT.md`: measured font sizes against the 130 KB budget.
- `data/cv.json`: the single CV data file, with the conflicts settled as in plan section 5.
- `package.json`, `.nvmrc`, `.gitignore`, `.editorconfig`: project basics.

## What changed from the plan

Four departures, all explained in `docs/DECISIONS.md`: Workers static assets over Pages (D1), a hash check so a stale CV PDF cannot ship (D6), a copy lint in the build (D10), and the Night theme and numbered-row styling put up for testing (D11).

## Next zips

Delta zips: only changed files, with a README saying what to run and a MANIFEST listing every file in the zip.
