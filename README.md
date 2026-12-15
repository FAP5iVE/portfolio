# Milestone 6, update 2: CV and About answers

Unzip over your `portfolio` folder and replace files when asked. Apply after the Milestone 6 update 1 zip. `README.md` and `MANIFEST.md` here are notes only: read them, then delete them.

## What changed

- **CV profile** rewritten, and it now mentions the Bachelor of Engineering. "Over two years of ICT work" is counted from your three jobs (about 27 months in total).
- **Degree** is named "Bachelor of Engineering in Electronics and Computer Engineering" on the CV and the About page.
- **Skills:** MATLAB and Photoshop are removed. The CV PDFs are rebuilt.
- **About:** the paragraph after your three jobs is now in the first person. Check that every sentence is true of you.
- **Domain:** your plan to buy a `.com` on Cloudflare later is recorded in D12.
- `docs/PENDING.md` updated.

## Apply

```
npm run build
npm test
git add -A
git commit -m "Milestone 6 update 2: CV profile, degree name, skills, About"
git push
```

Expected: `Built 15 pages` with one warning (1 `[NEEDS: ...]`, the ERP test totals). 30 tests pass.
