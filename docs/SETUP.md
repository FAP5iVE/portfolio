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
2. Name: `portfolio` (change it if you prefer; use the same name below).
3. Public. Leave "Add a README", ".gitignore" and "license" all unticked. The kit already has what is needed.
4. Click Create repository. Leave the page open.

## Part C. Put the kit in the repository

1. Unzip `fap5ive-site-m0.zip` somewhere you can find it, for example `Documents`. You get a folder `fap5ive-site-m0`.
2. Open a terminal in that folder. On Windows: open the folder in File Explorer, click the address bar, type `powershell`, press Enter.
3. Run:

```
git init
git add .
git commit -m "Milestone 0: setup kit and master CV data"
git remote add origin https://github.com/FAP5iVE/portfolio.git
git push -u origin main
```

A browser window opens asking you to sign in to GitHub the first time. Approve it. You should see the files on your repository page after refreshing.

## Part D. Install the six packages

Still in the same folder:

```
$ npm install
```

You should see `added 60 packages`. This creates `node_modules/` (about 73 MB, ignored by Git) and `package-lock.json`. Then:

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

## Part E. Cloudflare (do this when I send Milestone 1)

Milestone 1 contains the build script and a deployable blank site. Do this part then, not before.

1. Go to dash.cloudflare.com/sign-up. Enter your email and a password. Verify the email.
2. In the dashboard, open Workers and Pages, then create a new application and choose to import a Git repository.
3. Authorise Cloudflare's GitHub app for **only** the `site` repository, not all repositories.
4. Build command: `npm run build`. Root directory: leave blank. The repository's `wrangler.jsonc` says where the built files are.
5. Save and deploy. Cloudflare prints your free address when the build finishes. Open it.

Cloudflare renames menus now and then. If a label differs from the above, send me a screenshot and I will give you the exact click path.

## Part F. At launch (Phase 5)

1. Google Search Console: search.google.com/search-console, add the site as a URL-prefix property, verify with the HTML tag method (I will put the tag in the template), submit `sitemap.xml`.
2. Bing Webmaster Tools: bing.com/webmasters, sign in with a Microsoft account, choose Import from Google Search Console.

## Every later milestone

Each zip contains only the files that changed, plus `README.md` (what changed and what to run) and `MANIFEST.md` (every file in the zip). Unzip it over your project folder, replacing files when asked, then:

```
$ git add -A
$ git commit -m "Milestone N"
$ git push
```
