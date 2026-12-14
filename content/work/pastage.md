---
title: PaStage
summary: A planned minibus guide for Blantyre: routes, stages and fares, with a notice when a fare changes. Setup has only just begun.
kind: software
status: idea
year: 2026
stack: [Python, PostgreSQL, Docker, GitHub Actions]
repo: https://github.com/FAP5iVE/PaStage
draft: true
---
## The problem it solves

Minibus fares in Blantyre move with fuel prices, and riders often learn the new price at the stage. PaStage will list each route with its stages and fare, and tell people when a fare changes. Blantyre comes first, then other districts, then the whole country.

[NEEDS: What happens today without it: how riders find out a fare, and who you spoke to.]

## What exists so far

Nothing a rider could use yet. What exists is the ground the project will stand on, set up before any feature code, in three commits from 3 to 8 December 2026.

- **Database.** PostgreSQL 16 runs locally in Docker. Changes to it are written as numbered migration files and applied with dbmate. The first migration only switches on two PostgreSQL extensions: pgcrypto, for hashing and random identifiers, and pg_trgm, for fuzzy text matching. [NEEDS: What you plan to use each for. Searching for a misspelt stage name is my guess for pg_trgm.]
- **Checks on every change.** Three GitHub Actions workflows. One checks the web app. One lints the Python code with ruff, applies the migrations to a fresh PostgreSQL and runs the tests. The third applies new migrations to the production database when they are merged into `main`.
- **Configuration.** The settings files for the editor, formatting and Python tooling, and a template for pull requests.

There are no tables, no API code and no web pages yet, and the test files are empty.

## What comes next

[NEEDS: The next concrete step, and how you will find fares for the first routes: who you will ask, and how often a fare changes.]

## Status

Idea. The repository is public. [NEEDS: Confirm which web framework and which Python framework you plan to use; the repository does not say.]
