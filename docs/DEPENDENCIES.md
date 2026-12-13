# Dependencies, tools and accounts

Checked 12 December 2026 against the npm registry and vendor pages. Versions are pinned exactly in `package.json`.

## The short version

- **Nothing is shipped to visitors.** The site has no JavaScript library, no framework and no third-party script. Every package below runs on your computer or in the build.
- **Six npm packages**, all `devDependencies`. npm reports "added 27 packages" when it installs them, about 73 MB on disk (measured on Linux; Windows is similar). The lock file lists more entries because it records the native builds for every operating system; only yours is downloaded.
- **No browser download.** The PDF and accessibility tools drive the Google Chrome you already have.
- **Two accounts needed now** (GitHub, Cloudflare). Three more at launch, one more if you buy a domain.

## 1. npm packages

| Package | Pinned | Used for | Runs where | Ships to visitors |
| --- | --- | --- | --- | --- |
| `marked` | 18.4.1 | Turns your Markdown posts and case studies into HTML | Build script | No |
| `lightningcss` | 1.33.0 | Bundles and minifies the one CSS file, and rewrites newer CSS for older phones | Build script | No (its output does) |
| `sharp` | 0.35.6 | Resizes images and writes AVIF, WebP and JPEG versions (`tools/images.js`, tested; first real use when your portrait arrives) | Build script | No (its output does) |
| `playwright-core` | 1.66.0 | Prints the two CV PDFs from the CV page and takes screenshots, using your installed Chrome | Your computer, on demand | No |
| `@axe-core/playwright` | 4.14.1 | Runs the axe accessibility rules against every page type | Tests | No |
| `html-validate` | 11.28.0 | Checks the generated HTML against the standard, offline | Tests | No |

### Why each one, and what lost

**marked.** It has no dependencies of its own (checked in the installed package). It lets the build script override how images render, which is how the build will refuse an image with no alt text and add width and height. Rejected: `markdown-it` (2 MB unpacked, larger plugin world than this site needs), `remark`/`unified` (dozens of packages), writing a Markdown parser (edge-case bugs in your own posts).

**lightningcss.** Written in Rust, reads CSS only, bundles `@import` files, minifies, and can lower modern syntax for a stated browser list. That matters here: your Malawian audience is mostly low-cost Android phones, and their browsers can be old. Rejected: Tailwind (a framework, and its defaults are the look you asked me to avoid), PostCSS (a plugin chain for something one tool does).

**sharp.** The standard Node image library, using libvips, with prebuilt binaries so no compiler is needed on Windows. The portrait budget is 60 KB, and AVIF with a JPEG fallback is how to meet it. Rejected: ImageMagick (separate system install, results differ by OS).

**playwright-core.** The plan wants both CV PDFs generated from one data file. Printing the real CV web page with Chrome keeps one layout and one print stylesheet, so the web CV and the PDFs cannot drift apart. We install `playwright-core`, not `playwright`, because `playwright` downloads its own Chromium (a large download on metered data). `playwright-core` downloads nothing and we point it at your installed Chrome. Rejected: Typst (a second template language, so the PDF would look different from the web page), WeasyPrint (Python plus system libraries, awkward on Windows), `pdfkit` and `pdf-lib` (you position every line by hand). To verify at Milestone 3: Playwright's `page.pdf()` has `tagged` and `outline` options for accessible PDFs; I will check the output with a PDF accessibility checker before calling it done.

**@axe-core/playwright.** axe is the accessibility engine behind most audit tools. It finds contrast failures, missing names and bad landmarks in both themes. It does not replace the keyboard and screen reader pass in the launch checklist; it catches the mechanical failures first.

**html-validate.** Runs in Node with no Java. The alternative, the W3C Nu validator, needs Java installed.

### Deliberately not installed

| Not used | Reason |
| --- | --- |
| Any front-end framework, bundler or UI library | The plan's budget is under 10 KB of JavaScript. Three small features do not need one. |
| Tailwind | See above. |
| `wrangler` (Cloudflare CLI) | Cloudflare builds and deploys from your GitHub repository in its own cloud. You can run `npx wrangler` once if you ever want a local Cloudflare preview. About 9 MB plus a runtime binary that is not worth carrying. |
| `gray-matter` and a YAML library | Front matter here is five flat fields. About 30 lines of your own code reads them, with errors that name the file and line. |
| ESLint, Prettier | A 150-line build script and a 10 KB script. `node --check` and the tests catch what matters. Revisit if the script grows. |
| `highlight.js` or Shiki | No code highlighting at launch. If the writing needs it, highlight at build time so no script reaches visitors (Phase 4 decision). |
| Lighthouse as a local package | 19 MB unpacked. It runs in GitHub Actions through `npx @lhci/cli@0.17.0` (nothing installed), and you can run it by hand in Chrome DevTools. |

## 2. Tools on your computer

| Tool | Version | Why | Check it |
| --- | --- | --- | --- |
| Node.js | 22 or newer | Runs the build script. Built in: test runner, file watching, HTTP server. | `node -v` |
| npm | comes with Node | Installs the six packages | `npm -v` |
| Git | any recent | Version control and pushing to GitHub | `git --version` |
| Google Chrome | current | PDF printing, screenshots, accessibility tests, DevTools Lighthouse | open it |
| A code editor | any | VS Code is fine | n/a |

Exact install commands for Windows, macOS and Linux are in `SETUP.md`.

## 3. Services and accounts

| Service | When | Cost | What it does here |
| --- | --- | --- | --- |
| **GitHub** | Now | Free | Holds the code. You have this (`FAP5iVE`). A public repository gets unlimited GitHub Actions minutes. |
| **Cloudflare** | Milestone 1 | Free | Hosts the site, free `*.workers.dev` or `*.pages.dev` address, optional cookie-free analytics, DNS later. Sign-up needs an email only. If it asks for a card, stop and tell me. |
| **GitHub Actions** | Milestone 2 | Free | Runs the checks and Lighthouse on every push. Same GitHub account, no new sign-up. |
| **Google Search Console** | Launch | Free | Submit the sitemap, see how Google indexes you. Uses a Google account. |
| **Bing Webmaster Tools** | Launch | Free | Same for Bing. It can import the site from Search Console. Uses a Microsoft account. |
| **Domain registrar** | Your decision | Varies | Only when you choose a domain. See `DECISIONS.md`, D12. |

Not needed: Vercel, Netlify, any database, any email service, any analytics account.

## 4. Sources

- [Cloudflare: migrate from Pages to Workers static assets](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/)
- [Cloudflare changelog: static asset limits](https://developers.cloudflare.com/changelog/2025-09-02-increased-static-asset-limits/)
- [Cloudflare Pages vs Workers, June 2026](https://mecanik.dev/en/posts/cloudflare-pages-vs-workers-which-to-use-in-2026/)
- [Dynadot: .mw domains](https://www.dynadot.com/domain/mw?select_tld=com.mw)
- [Fontsource: Archivo, Source Serif 4, Martian Mono](https://fontsource.org/) (npm packages `@fontsource-variable/*`)
- npm registry pages for each package above, read 12 December 2026
