# Manifest: Milestone 1 delta

Only new and changed files are here. Files from Milestone 0 that are not listed are unchanged. `package-lock.json` is not included: your own, from `npm install`, is still correct because the packages did not change.

| File | Status | Bytes | Purpose |
| --- | --- | ---: | --- |
| `.github/workflows/check.yml` | new | 612 | GitHub Actions: build, tests, Lighthouse |
| `.gitignore` | changed | 111 | Also ignores lab screenshots and Lighthouse output |
| `LICENSE` | new | 1261 | MIT for code; content excluded |
| `MANIFEST.md` | changed | - | This list |
| `README.md` | changed | 4618 | This milestone: how to apply it, what is in it, what was measured |
| `assets/css/base.css` | new | 3083 | Stylesheet |
| `assets/css/components.css` | new | 2209 | Stylesheet |
| `assets/css/fonts.css` | new | 931 | Stylesheet |
| `assets/css/hero.css` | new | 2428 | Stylesheet |
| `assets/css/main.css` | new | 165 | Stylesheet |
| `assets/css/pages.css` | new | 3473 | Stylesheet |
| `assets/css/print.css` | new | 604 | Stylesheet |
| `assets/css/tokens.css` | new | 1152 | Stylesheet |
| `assets/fonts/LICENSE-OFL.txt` | new | 4735 | Font licence |
| `assets/fonts/archivo-display.woff2` | new | 5264 | Font file |
| `assets/fonts/archivo-ui.woff2` | new | 32804 | Font file |
| `assets/fonts/martian-mono.woff2` | new | 16696 | Font file |
| `assets/fonts/source-serif-italic.woff2` | new | 35664 | Font file |
| `assets/fonts/source-serif-roman.woff2` | new | 34956 | Font file |
| `assets/js/site.js` | new | 1717 | Site script (theme switch, copy email, work filter) |
| `build.js` | new | 10851 | The build script |
| `content/pages/about.md` | new | 994 | Draft content with [NEEDS] markers for you to fill |
| `content/pages/hire.md` | new | 1002 | Draft content with [NEEDS] markers for you to fill |
| `content/work/baremetal-os.md` | new | 465 | Draft content with [NEEDS] markers for you to fill |
| `content/work/pastage.md` | new | 510 | Draft content with [NEEDS] markers for you to fill |
| `content/work/smart-door-and-fan.md` | new | 566 | Draft content with [NEEDS] markers for you to fill |
| `content/work/sms-malawi.md` | new | 1053 | Draft content with [NEEDS] markers for you to fill |
| `content/writing/how-this-site-is-built.md` | new | 358 | Draft content with [NEEDS] markers for you to fill |
| `data/cv.json` | changed | 6761 | Adds the stack you confirmed; public revision note |
| `data/site.json` | new | 695 | Name, identity sentence, contact, launch switch |
| `docs/DECISIONS.md` | changed | 10055 | Decision log D1 to D20 |
| `docs/DEPENDENCIES.md` | changed | 7482 | Corrected package count; sharp and Lighthouse notes |
| `docs/DESIGN.md` | new | 2771 | Design system |
| `docs/FONT-REPORT.md` | changed | 3213 | Final font sizes and preload rules |
| `docs/SETUP.md` | changed | 5929 | Repository named portfolio; run and Cloudflare steps |
| `lab/night-lab.mjs` | new | 3037 | Renders Night palettes side by side |
| `lab/night-options.png` | new | 553102 | The four Night palettes, desktop and phone |
| `lab/shoot.mjs` | new | 1205 | Screenshots pages in both themes |
| `lighthouserc.json` | new | 498 | Lighthouse budgets for CI |
| `package.json` | changed | 846 | Adds scripts (build, dev, test, check) and the MIT licence field |
| `public/favicon.svg` | new | 304 | Favicon |
| `templates/base.html` | new | 1465 | Page template |
| `templates/case.html` | new | 265 | Page template |
| `templates/cv.html` | new | 215 | Page template |
| `templates/home.html` | new | 713 | Page template |
| `templates/list-page.html` | new | 154 | Page template |
| `templates/lost.html` | new | 322 | Page template |
| `templates/page.html` | new | 176 | Page template |
| `templates/post.html` | new | 356 | Page template |
| `test/browser.test.js` | new | 6936 | Tests |
| `test/build.test.js` | new | 7702 | Tests |
| `test/helpers.js` | new | 1258 | Tests |
| `test/html.test.js` | new | 1117 | Tests |
| `test/images.test.js` | new | 1541 | Tests |
| `test/units.test.js` | new | 4373 | Tests |
| `tools/check.js` | new | 2089 | Build module |
| `tools/contrast.js` | new | 413 | Build module |
| `tools/css.js` | new | 532 | Build module |
| `tools/cv.js` | new | 1740 | Build module |
| `tools/dev.js` | new | 343 | Build module |
| `tools/feeds.js` | new | 2286 | Build module |
| `tools/frontmatter.js` | new | 1199 | Build module |
| `tools/images.js` | new | 2392 | Build module |
| `tools/jsonld.js` | new | 1872 | Build module |
| `tools/lint-copy.js` | new | 2397 | Build module |
| `tools/markdown.js` | new | 984 | Build module |
| `tools/pages.js` | new | 10466 | Build module |
| `tools/pulse.js` | new | 1147 | Build module |
| `tools/serve.js` | new | 1515 | Build module |
| `tools/template.js` | new | 539 | Build module |
| `tools/util.js` | new | 841 | Build module |
| `wrangler.jsonc` | new | 230 | Cloudflare: serve dist/ as static assets |
