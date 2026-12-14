# Milestone 5: all five projects published

Unzip over your `portfolio` folder and replace files when asked. Apply after the Milestone 4 zip.

## What changed

- **All six project pages are now public** on the Work page: 5iveStack School ERP, Baremetal OS, Smart Door and Fan, PaStage, Pocket Budget and StudyNotes. Each states only what its repository shows.
- **"My part" is written** for Baremetal OS and Smart Door and Fan, from what you told me: done together, and the code was pushed from a teammate's laptop. Smart Door and Fan says plainly that it has no temperature sensor.
- **Work page order:** the ERP, Baremetal OS and Smart Door and Fan come first, then the rest by year. This uses a new optional `order:` line at the top of a project file; lower numbers come first.
- **CV:** the Baremetal OS and Smart Door and Fan entries now link to their pages. The Android work stays one line.
- **docs/PENDING.md** updated.
- A new test checks the Work page order. `npm test` now has 30 tests.

## Apply

```
npm run build
npm test
git add -A
git commit -m "Milestone 5: publish all projects"
git push
```

The CV PDFs in this zip are already rebuilt from this `data/cv.json`.

Expected: `npm run build` says `Built 14 pages` with one warning: 3 `[NEEDS: ...]` placeholders (the ERP screenshots and test totals, and the Hire photos). `npm test` shows 30 pass.
