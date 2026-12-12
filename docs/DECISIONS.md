# Decision log

One entry per decision: what was chosen, what lost, why, and what would change my mind. Entries marked OPEN need an answer from you or a test before they are final. The Master Plan is the starting point; entries say where I depart from it.

## D1. Hosting: Cloudflare, Workers static assets or Pages: OPEN (low stakes)

Plan says Pages. Cloudflare still documents Pages and has set no shutdown date, but its own migration guide and its newer material point new projects at Workers static assets. Both serve the same `dist/` folder, both read `_headers` and `_redirects`, both are free for static files. Workers on the free plan allows 20,000 files per version and 25 MiB per file; this site will be a few hundred files at most.

My call: ship a five-line `wrangler.jsonc` and deploy as Workers static assets, because it is the direction the vendor is moving. The cost is a `*.workers.dev` address instead of `*.pages.dev`; both are temporary once you have a domain. Switching later is a settings change, not a rebuild.

Also rejected: Vercel. You already use it, but I believe the free Hobby plan is for non-commercial use and the Hire page makes this site commercial-adjacent. Check their current terms if you want to reopen this.

## D2. Markdown: `marked`

Zero dependencies, hookable renderer. See `DEPENDENCIES.md`. Would change if posts need footnotes in a way `marked` cannot do cleanly; then `markdown-it` with its footnote plugin.

## D3. Front matter: own 30-line reader, no YAML library

Five flat fields (title, date, status, kind, summary, tags). A YAML library is a new attack surface and a heavier install for no gain. The reader fails the build with the file name and line on any malformed field.

## D4. CSS: hand-written, bundled and minified by lightningcss

One file, design tokens as CSS custom properties, Day and Night as two token sets. Browser targets set for older Android WebViews. No utility framework.

## D5. Images: `sharp`, AVIF with JPEG fallback

Portrait under 60 KB. Every image gets width, height and mandatory alt text, enforced in the build.

## D6. CV PDFs: print the real CV page with Chrome

One CV page, one print stylesheet, two PDFs (industry order, academic order) from `data/cv.json`. The PDFs are generated on your machine and committed, so Cloudflare's build never needs a browser. To stop a stale PDF reaching the site, each PDF gets a hash of `cv.json` recorded beside it, and the build fails if they differ. This is an addition to the plan.

## D7. Checks: tests plus CI

Built-in `node:test` for the build script, `html-validate` and axe on every page type, internal link and alt-text checks inside the build. Lighthouse runs in GitHub Actions against budgets from Master Plan section 10, so it costs you no download. 

## D8. Fonts: instanced and subset, 123 KB for five files: see `FONT-REPORT.md`

Plan budget is 130 KB for up to four files. Measured result is five files at 123.3 KB because the serif italic earns its place in long posts. Plan allowed Martian Mono to drop weights if over; it did not need to. Departure: the display name uses a 3.4 KB file containing only the glyphs of the name at width 75 and weight 900, instead of loading the width axis for the whole alphabet (which would cost 60 to 90 KB).

## D9. No `wrangler` locally; own 20-line preview server

Cloudflare builds in its cloud. Locally the build script serves `dist/` with Node's built-in `http` module and rebuilds on change with `node --watch`.

## D10. Copy lint in the build: addition to the plan

You asked for no AI-sounding writing. The plan's banned-word list becomes a check: the build fails when a page contains one of the banned words, or patterns from Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) guide (stock openers and closers, "not just X but Y" constructions, stacked em dashes, vague claims with no number, name or date). It is a tripwire, not a judge: it catches the mechanical tells so your reading time goes on voice. Words I write for you go through the same check.

## D11. Night theme and index styling: OPEN, decided with mockups in Phase 2

This is the main place I disagree with the plan. Two sources I read this session list the same patterns as the current "second wave" of AI-generated sites: [near-black background with one acid-green accent](https://capitalandcompute.net/blog/fix-ai-slop-design/), small monospace labels on everything, 01/02/03 numbering on content that is not a sequence, all-caps labels, and `A · B · C` meta strings. The plan's Night theme and its numbered index rows with mono status tags are that set.

What stays: the Day theme (white, condensed 900-weight name, one red block) is not on any list I found and is the stronger idea. The pulse line is yours and comes from your field. Keep both.

What I propose to test: three Night directions rendered side by side, judged on a phone, with the lime one as the control. Number rows only where the order matters (case study sections, CV revisions). Project rows lead with year and plain-word status, not a number. Mono kept only for real data (part numbers, dates, file sizes), not as decoration. Decision after you see them.

## D12. Domain: OPEN, not before launch is stable

Dynadot lists `.mw`, `.co.mw`, `.org.mw` and others at US$59.96 a year, renewal the same, and states that privacy protection is not allowed on `.mw`. If that holds across registrars, your registration details could be public. A `.com` or `.dev` costs a fraction and supports privacy. My suggestion: launch on the free address, then decide between `fap5ive` on a common extension and a `.mw` name once you have checked what registration details are published.

## D13. Analytics: none at launch

Cloudflare's cookie-free web analytics is available later in the same account. Decide with real traffic in mind.

## D14. Public contact: email only until you decide on a phone number

`cv.json` has `phone` and `whatsapp` as `null`.

## Open questions for you

1. Repository name and visibility. My default: `site`, public.
2. Which stack items from the list in `cv.json` (`openItems`) are true.
3. Code licence (MIT is the usual choice) and a separate all-rights-reserved line for your photos and writing.
4. The hero study link did not open from my side (the artifact host is blocked in this environment). The plan's tokens are enough to start. If the study shows anything not in the plan, send screenshots.
