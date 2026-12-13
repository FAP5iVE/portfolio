# FAP5iVE portfolio: Milestone 1

13 December 2026. The build, the design system, the home page and the page templates. Phase 1 of the Master Plan, plus the part of Phase 2 that does not need your photos or your writing.

The site builds and previews now. It is deliberately not launchable yet: every page you have to write still has a `[NEEDS: ...]` marker, and the build refuses to launch until they are gone.

## Apply it

1. Unzip this file into your `portfolio` folder. Replace files when asked. (It has no wrapper folder, so the files land in the right places.)
2. In that folder, in a terminal:

```
$ npm run build
$ npm test
$ npm run dev
```

`npm run build` should end with `Built 8 pages` and three warnings. `npm test` should report 26 passing. `npm run dev` serves http://localhost:8787 with the draft case studies included. You do not need `npm install` again: the packages did not change.

3. Save it to GitHub:

```
git add -A
git commit -m "Milestone 1: build, design system, home"
git push
```

4. Deploy: `docs/SETUP.md` Part F, the Cloudflare steps. Send me the address it gives you.

## What is in it

- `build.js` and `tools/`: the build. Markdown and JSON in, static pages out, with hashed CSS and font file names, a Content-Security-Policy, sitemap, RSS, structured data and page weights in every footer.
- `templates/`, `assets/css/`, `assets/js/`: the home, work, case study, writing, post, About, Hire, CV, colophon and 404 pages. Day and Night themes.
- `assets/fonts/`: the five font files, 125,384 bytes in total, with their licence.
- `content/`: About and Hire with questions for you to answer; four draft case studies and one draft post with the headings the plan asks for.
- `test/`: 26 checks. `.github/workflows/check.yml` runs them, plus Lighthouse, on every push.
- `lab/`: the Night palette comparison (`night-options.png`) and the scripts that made it.
- `docs/DESIGN.md`, `docs/DECISIONS.md`: the design system and the reasons for every choice. D11 is the Night theme decision.

## Measured

| What | Result |
| --- | --- |
| Tests | 26 of 26 pass: unit, HTML validity, axe accessibility in both themes at desktop and phone, size budgets, build rules |
| Lighthouse, mobile, throttled (home, Work, About, CV) | Performance 100, accessibility 100, best practices 100 |
| Lighthouse SEO | 63, because the site is set to `noindex` until launch. This is the one expected miss. |
| Layout shift | 0 on About and CV, 0 to 0.03 on home, 0 on Work (limit for "good" is 0.1) |
| Largest content paint | 0.8 s on every page tested |
| Page weight | Home 43 KB, Work 38 KB, prose pages about 73 KB |
| CSS, script, fonts | 3.1 KB, 0.6 KB, 125.4 KB (budgets 25, 10, 130) |
| Name fit | Fills 96 to 100 percent of the column at 320, 390, 768, 1024, 1440 and 1920 px |

Lighthouse ran in Chrome on a local server, not on Cloudflare, so real-network numbers can differ.

## Changes from the plan, now applied

Workers static assets with a `wrangler.jsonc` (D1). Fonts instanced to 125 KB (D8). Night theme: soldermask green and gold, chosen from four rendered options (D11, `lab/night-options.png`). Line on the home page is your handle as a UART signal (D15). Name is about 45 px on phones, not 64, because the longest line physically cannot be larger (D16). CSP and cached assets (D17). Noindex until launch (D18). Page weight in footers (D19). A stale CV PDF cannot ship, and banned words fail the build (earlier decisions D6, D10).

## Not checked

- The GitHub Actions workflow and the Lighthouse step in it. I have not run them; your first push will. If the Lighthouse step fails on something odd, send me the log.
- The Cloudflare deploy.
- A screen reader. Axe covers the mechanical rules only.
- Real photos. The hero shows its colour block until `assets/img/src/portrait.jpg` exists.

## What I need from you

1. A portrait for the hero (plan section 11, items 1 and 2), and the alt text for it.
2. Your LinkedIn address.
3. Phone or WhatsApp number on the site: yes or no.
4. How fast you reply, for the Hire page.
5. Your prose. `npm run build` prints how many `[NEEDS: ...]` markers remain (29 today). Start with About, "The short version", and the SMS Malawi case study; those two do the most for audiences 1 and 2.

`data/cv.json` is in a public repository. It holds no phone numbers or referee details; the `openItems` notes in it are for you, and the site never shows them.

## Next

Milestone 2: portrait in the hero, SMS Malawi case study with your screenshots, About and Hire with your words, and the motion pass. Milestone 3: the two CV PDFs and the print layout.
