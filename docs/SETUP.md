# Setup, start to finish

Do the parts in order. Each step says what you should see. If what you see differs, stop and send me the message you got.

Commands use `$` as the prompt. Do not type the `$`.

## Part A. Install the tools

### A1. Windows

Open PowerShell (Start menu, type `PowerShell`, Enter).

```
$ winget install --id Git.Git -e
$ winget install --id OpenJS.NodeJS.LTS -e
```

Close PowerShell and open it again. Then check:

```
$ git --version
$ node -v
$ npm -v
```

You should see a Git version, a Node version starting `v22` or higher, and an npm version. If `winget` is not found, install "App Installer" from the Microsoft Store, or download Git from git-scm.com and Node from nodejs.org and run the installers with the default options.

### A1. macOS

Open Terminal. If you do not have Homebrew, install it from brew.sh first.

```
$ brew install git node@22
$ brew link --overwrite node@22
$ git --version
$ node -v
```

### A1. Linux

```
$ curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
```

Close and reopen the terminal, then:

```
$ nvm install 22
$ node -v
$ git --version
```

### A2. Chrome

Install Google Chrome if it is not already there. Nothing else to do. The PDF and test tools find it.

### A3. Tell Git who you are

Use your GitHub no-reply address so your personal email is not stamped into every commit. On GitHub: Settings, Emails, tick "Keep my email addresses private", and copy the `...@users.noreply.github.com` address shown.

```
$ git config --global user.name "Fyaupi Guthrie Mwenelupembe"
$ git config --global user.email "YOUR-NOREPLY-ADDRESS"
$ git config --global init.defaultBranch main
```

## Part B. Create the repository

1. On github.com, signed in as `FAP5iVE`, click New repository.
2. Name: `portfolio`.
3. Public. Leave "Add a README", ".gitignore" and "license" all unticked. The kit already has what is needed.
4. Click Create repository. Leave the page open.

## Part C. Put the kit in the repository

1. Unzip `fap5ive-site-m0.zip` somewhere you can find it, for example `Documents`. You get a folder `fap5ive-site-m0`. Rename it `portfolio` if you like; the name does not matter to Git.
2. Open a terminal in that folder. On Windows: open the folder in File Explorer, click the address bar, type `powershell`, press Enter.
3. Run:

```
$ git init
$ git add .
$ git commit -m "Milestone 0: setup kit and master CV data"
$ git remote add origin https://github.com/FAP5iVE/portfolio.git
$ git push -u origin main
```

A browser window opens asking you to sign in to GitHub the first time. Approve it. You should see the files on your repository page after refreshing.

## Part D. Install the six packages

Still in the same folder:

```
$ npm install
```

You should see `added 27 packages` (the number can differ a little by operating system). This creates `node_modules/` (about 73 MB, ignored by Git) and `package-lock.json`. Then:

```
$ npm ls --depth=0
```

You should see exactly six packages, at the versions in `DEPENDENCIES.md`. Commit the lock file:

```
$ git add package-lock.json
$ git commit -m "Add lock file"
$ git push
```

**If your data is metered:** run `npm install` once on a good connection. After that, nothing in this project downloads a browser or large files.

If `sharp` fails to install, send me the full error text and your operating system. It is the only package with a native download that can fail on a restricted network.

## Part E. Run it on your computer (Milestone 1 onwards)

In the project folder:

```
$ npm run build
```

You should see `Built 9 pages into dist/`, one warning (placeholders still to fill), and no errors.

```
$ npm run dev
```

Open http://localhost:8787 in Chrome. This build includes the draft case studies and the draft post. Edit any file in `content/`, `templates/`, `assets/` or `data/` and the preview rebuilds. Press Ctrl+C to stop.

```
$ npm test
```

Runs 29 checks: unit tests, HTML validation, accessibility rules in both themes, size budgets, the build rules. It opens Chrome briefly. All 29 should pass. If Chrome is installed somewhere unusual, set `CHROME_PATH` to its file and run again.

### Make the CV PDFs (Milestone 3 onwards)

```
$ npm run cv:pdf
```

This needs Chrome installed, the same one `npm test` uses. It writes two PDFs into `assets/cv/` and a small `.sha256` file beside each. Run it again after **every** edit to `data/cv.json`, then commit the PDFs. If you forget, `npm run build` stops and tells you the PDF is out of date.

## Part F. Cloudflare (first deploy)

1. Go to dash.cloudflare.com/sign-up. Enter your email and a password. Verify the email.
2. In the dashboard, open Workers and Pages, create a new application and choose to import a Git repository.
3. Authorise Cloudflare's GitHub app for **only** the `portfolio` repository, not all repositories.
4. Build command: `npm run build`. Deploy command: leave the default (`npx wrangler deploy`). Root directory: leave blank. The repository's `wrangler.jsonc` tells Cloudflare to serve the `dist/` folder.
5. Save and deploy. When the build finishes Cloudflare shows your free `workers.dev` address. Open it. The site is set to `noindex`, so search engines ignore it until launch.
6. Send me that address. I will put it in `data/site.json` before launch.

Cloudflare renames menus now and then. If a label differs from the above, send me a screenshot and I will give you the exact click path.

If you prefer Pages to Workers, the same repository works: choose Pages instead, build command `npm run build`, output directory `dist`.

## Part G. At launch (Phase 5)

0. Set `launched` to `true` in `data/site.json`. Make `contact.website` in `data/cv.json` equal `url` in `data/site.json`, run `npm run cv:pdf`, then `npm run build`. The build refuses to launch with any `[NEEDS: ...]` left on a published page, or with a stale CV PDF.
1. Google Search Console: search.google.com/search-console, add the site as a URL-prefix property, verify with the HTML tag method (I will put the tag in the template), submit `sitemap.xml`.
2. Bing Webmaster Tools: bing.com/webmasters, sign in with a Microsoft account, choose Import from Google Search Console.

## Every later milestone

Each zip contains only the files that changed, plus `README.md` (what changed and what to run) and `MANIFEST.md` (every file in the zip). Unzip it over your project folder, replacing files when asked, then:

```
$ git add -A
$ git commit -m "Milestone N"
$ git push
```
