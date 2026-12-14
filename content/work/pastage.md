---
title: PaStage
summary: A planned minibus guide for Blantyre: routes, stages and fares, with a notice when a fare changes. Setup has only just begun.
kind: software
status: idea
year: 2026
stack: [Python, PostgreSQL, Docker, GitHub Actions]
repo: https://github.com/FAP5iVE/PaStage
draft: false
---
## The problem it solves

Minibus fares in Blantyre move with fuel prices, so people need to be told when a fare changes. PaStage will list each route with its stages and fare, and tell people when a fare changes. Blantyre comes first, then other districts, then the whole country.

## What exists so far

Nothing a rider could use yet. What exists is the ground the project will stand on, set up before any feature code, in three commits from 3 to 8 December 2026.

- **Database.** PostgreSQL 16 runs locally in Docker. Changes to it are written as numbered migration files and applied with dbmate. The first migration only switches on two PostgreSQL extensions: pgcrypto, for hashing and random identifiers, and pg_trgm, for fuzzy text matching.
- **Checks on every change.** Three GitHub Actions workflows. One checks the web app. One lints the Python code with ruff, applies the migrations to a fresh PostgreSQL and runs the tests. The third applies new migrations to the production database when they are merged into `main`.
- **Configuration.** The settings files for the editor, formatting and Python tooling, and a template for pull requests.

There are no tables, no API code and no web pages yet, and the test files are empty.

## Status

Idea, at its first stage. The repository is public.
