# Decision log

One entry per decision: what was chosen, what lost, why, and what would change my mind. Entries marked OPEN need an answer from you or a test before they are final. The Master Plan is the starting point; entries say where I depart from it.

## D1. Hosting: Cloudflare Workers static assets (Pages also works)

Plan says Pages. Cloudflare still documents Pages and has set no shutdown date, but its own migration guide and its newer material point new projects at Workers static assets. Both serve the same `dist/` folder, both read `_headers`, both are free for static files. Workers on the free plan allows 20,000 files per version and 25 MiB per file; this site will be a few hundred files at most.

Applied: `wrangler.jsonc` is in the repository (serve `dist/`, show `404.html` for unknown addresses). The cost is a `*.workers.dev` address instead of `*.pages.dev`; both are temporary once you have a domain. `SETUP.md` Part F says how to pick Pages instead; nothing else changes.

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

## D8. Fonts: instanced and subset, 125.4 KB for five files

Applied. See `FONT-REPORT.md` for every number. Plan budget was 130 KB for up to four files; five files fit at 125,384 bytes because the serif italic earns its place in long posts. Departures from the plan: the display name is its own 5.3 KB file (width 75, weight 900) instead of loading the width axis for the whole alphabet, which would cost 60 to 90 KB; the interface font is preloaded on the home page too, because Lighthouse measured a layout shift of 0.064 without it; the display file uses `font-display: block` because the hero layout depends on its exact widths. The font files are renamed "Portfolio ..." to comply with the Source Serif licence.
## D9. No `wrangler` locally; own 20-line preview server

Cloudflare builds in its cloud. Locally the build script serves `dist/` with Node's built-in `http` module and rebuilds on change with `node --watch`.

## D10. Copy lint in the build: addition to the plan

You asked for no AI-sounding writing. The plan's banned-word list becomes a check: the build fails when a page contains one of the banned words, or patterns from Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) guide (stock openers and closers, "not just X but Y" constructions, stacked em dashes, vague claims with no number, name or date). It is a tripwire, not a judge: it catches the mechanical tells so your reading time goes on voice. Words I write for you go through the same check.

## D11. Night theme and index styling: decided

The research flagged near-black plus one acid-green accent, small monospace labels on everything, 01/02/03 numbering on content that is not a sequence, all-caps labels and `A · B · C` meta strings as the current "second wave" of AI-generated sites ([source](https://capitalandcompute.net/blog/fix-ai-slop-design/)). The plan's Night theme and numbered rows matched that set.

I rendered four Night palettes on the real home page, desktop and phone (`lab/night-options.png`, made by `lab/night-lab.mjs`):

| Option | Ground | Accent | Text contrast | Accent contrast | Verdict |
| --- | --- | --- | --- | --- | --- |
| A. Signal (plan) | near-black | lime | 16.8 | 16.9 | The common look. Kept only as the control. |
| B. Soldermask | PCB green | gold pad | 13.3 | 7.7 | Chosen. Taken from your field: green board, white silkscreen, gold pads. |
| C. Blueprint | drawing blue | pale line | 12.7 | 9.1 | Distinct, but reads as generic tech blue. |
| D. Same red | warm black | Day red | 15.7 | 5.9 | Black plus vermilion is also on the flagged list. |

Applied: B is the Night theme. To switch, edit the second value in the seven `light-dark()` lines in `assets/css/tokens.css`; a test checks contrast on whatever you put there. Day is unchanged: white, condensed 900-weight name, one red block.

Also applied: no 01/02/03 numbering (rows lead with the year), no all-caps labels except the name, status shown as the word plus a square (solid when live, hollow when not), monospace used only for code and nowhere as decoration.
## D12. Domain: a .com on Cloudflare, bought later

Dynadot lists `.mw`, `.co.mw`, `.org.mw` and others at US$59.96 a year, renewal the same, and states that privacy protection is not allowed on `.mw`. If that holds across registrars, your registration details could be public. A `.com` or `.dev` costs a fraction and supports privacy. Decision (15 December 2026): you will buy a `.com` through Cloudflare when you can pay in foreign currency, and stay on workers.dev until then. Original suggestion: launch on the free address, then decide between `fap5ive` on a common extension and a `.mw` name once you have checked what registration details are published.

## D13. Analytics: none at launch

Cloudflare's cookie-free web analytics is available later in the same account. Decide with real traffic in mind.

## D14. Public contact: email, phone and WhatsApp (decided 13 Dec 2026)

You chose to publish +265 991 974 388 for both calls and WhatsApp. The number is in `data/site.json` and `data/cv.json`, so it is also in the public repository and will be found by anyone who scrapes GitHub or the site. That is a real cost (spam calls, WhatsApp cold messages) and your call to make. To remove it later, set `phone` and `whatsapp` to `null` in `data/site.json`: the site drops every phone link by itself. Referees' details stay out of both files. The older text of this decision said email only; it is replaced.

## D15. The line on the home page is the handle sent as a serial signal

The plan's "pulse line" needed a shape. Instead of a decorative wave, it is the text FAP5iVE as a UART frame (one start bit, eight data bits low bit first, one stop bit), drawn the way a logic analyser shows it. It comes from your field, an engineer can decode it, and the colophon says what it is. `test/units.test.js` checks the bit pattern. Departure: the plan reuses the line as a section divider. I did not, because repeating the one memorable element weakens it; dividers are plain thick rules. The 404 page uses the same line with nothing on it.

## D16. Name size on phones is about 45 px, not 64 px

The plan said about 64 px on a phone. Measured in the display cut, the longest line (MWENELUPEMBE) is 7.5 em wide, so at 360 px width with 16 px gutters it cannot be larger than about 43 px. The name is sized so that line fills the column exactly at every width, so on a 1440 px screen it reaches 165 px and on a phone about 45 px. A browser test checks the fit at six widths.

## D17. Security headers and cached assets

The build writes `_headers`: a Content-Security-Policy that allows only this site's own files plus the one inline theme script by its hash, no framing, no sniffing, and `immutable` caching for fonts, CSS and script, whose file names carry a content hash. A test fails the build if any page gains an inline style, an inline event handler or another inline script. Cloudflare Web Analytics, if you add it later, needs one line added to `script-src` and `connect-src`.

## D18. Nothing is indexable until launch

`data/site.json` has `"launched": false`. While false: `noindex` on every page, `robots.txt` disallows everything, `X-Robots-Tag: noindex`, no sitemap, no canonical links. Setting it to `true` requires the real https address in `url`, turns the indexing signals on, and makes every leftover `[NEEDS: ...]` placeholder and missing CV PDF a build error, so an unfinished page cannot go live by accident. Lighthouse SEO scores 63 now because of this, and should reach 95 or more after launch; the CI treats SEO as a warning until then.

## D19. Page weight is shown in each footer

Each footer prints what that page costs to load: its HTML and the CSS, script and fonts it uses, in Brotli-compressed bytes. Measured today: home 43.2 KB, work and writing 37.5 KB, prose pages about 73 KB (the serif font is 35 KB of that). A prose page is the heaviest; if you want it lighter, the option is to drop the serif italic or set long text in the interface font, at some cost to reading comfort.

## D20. Page-to-page view transitions are off for now

The plan lists them as optional motion. I left them out of Milestone 1 so the only animated moment is the line drawing once. They can be added in the motion pass (Milestone 2) once the case-study layout exists to animate between.

## D21. Photos: which one, how cropped, and what is stripped

The hero uses the navy-suit portrait, cropped to 4:5 around the face so the block beside the name is a tall portrait and not a square. It is the only photo with a plain, quiet background and a direct look, which is what the audiences who read About first (clients, scholarship panels) respond to. The Geek Quest MW 2026 photo is on About, cropped square. Both are re-encoded from your originals with all metadata removed, so GPS position, camera and time stamps do not reach the public repository or the site. The page-load cost of each at phone and desktop widths is in the footer figures. Photographs are all rights reserved (see `LICENSE`).

## D22. Encoded images are cached

AVIF encoding of two photographs at three widths took 19 seconds per build, and the test suite builds a dozen times. `tools/images.js` now stores each encoded file in `node_modules/.cache/` keyed by the source photo's content hash, so only a changed photo is re-encoded. Change `CACHE_VERSION` in that file if the encoder settings change. Cloudflare's build starts with an empty cache and pays the 19 seconds once per deploy.

## D23. CV PDFs: one renderer, two orders, committed with a hash

The web CV page, the industry PDF and the academic PDF all come from one function, `tools/cv-render.js`, reading `data/cv.json`. That removes the usual failure where the PDF and the page drift apart. The two PDFs differ only in section order: industry leads with experience, academic leads with education and projects. Chrome (the one the tests already use) prints them with tags and a bookmark outline so screen readers and recruiters' parsers can read them; fonts are embedded. Chrome writes variable fonts as Type 3, which still extracts as text but does not look as sharp in some old viewers.

The PDFs are committed to the repository, not built on Cloudflare, because Cloudflare's build machine has no Chrome. Next to each is a `.pdf.sha256` file holding a hash of the CV data. The build compares it with the current data: a stale PDF is an error, a missing one is a warning before launch and an error after. After any edit to `data/cv.json`, run `npm run cv:pdf` and commit the PDFs.

The PDFs print the website address, so at launch `contact.website` in `data/cv.json` must equal `url` in `data/site.json`; the build refuses a launch where they differ. Would change if: the CV needs more than two pages, or Cloudflare's build gains Chrome (then the PDFs can be built there and left out of the repository).

## D24. Shared work is labelled as shared, and every claim is checked against the repository

Smart Door and Fan (a student group), Baremetal OS (two), and Pocket Budget (ten contributors) are team projects. An early draft of this site wrote them in the first person as sole work, which is the kind of claim a recruiter or lecturer can disprove in a minute by opening the repository. The rule now: a team project says so on its page, on the CV and on About; the page states only what the code and the Git history show, in the author's own words only for the "My part" section; and anything the repository cannot show is left as a `[NEEDS: ...]` note until the author supplies it. Limits found in the code are published, because a case study that lists them is more credible than one that does not. Would change if: the author supplies his part for each project, in which case that section is written and the placeholder removed.

## D25. Screenshots are shown wide, masked, and linked to the full size

A 1920 px interface screenshot shrunk to the text column is about a third of its size, and its small type cannot be read. Screenshots (PNG sources) now render at up to 62rem, with a thin border, and link to the largest encoded copy. Photos stay at text width. The real school's logo and name were painted over with the sidebar's own background colour, not replaced by a made-up brand, and window title bars and taskbars were cropped. The screens are chosen to show the breadth of the system (registration, exams, finance, leadership, library, operations) and not to hide faults: the English 0.0% row stays, and a screen with a visible "Invalid Date" bug was left out until it is fixed. Would change if: screenshots are no longer taken at 1920 px, or the school agrees to be named.

## Open questions for you

See the questions at the end of the Milestone 2 README. The build counts the remaining `[NEEDS: ...]` markers.
