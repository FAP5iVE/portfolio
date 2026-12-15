---
title: PaStage
summary: A minibus trip planner and fare tracker for Blantyre, planned for two developers over ten weeks. The plan is written and the setup is done. The features are not built yet.
kind: software
status: idea
year: 2026
stack: [Python, FastAPI, PostgreSQL, Next.js, TypeScript, Docker, GitHub Actions]
repo: https://github.com/FAP5iVE/PaStage
draft: false
---
## The problem it solves

Minibus fares in Blantyre move with fuel prices, and a rider often learns the new price at the stage. PaStage is meant to answer two questions. How do I get from here to there, with transfers if I need them? And what has that ride cost lately?

The aim is a web app that plans trips across one pilot corridor and shows how fares on it have moved. The corridor is chosen in the first week, and it has to be one that both developers can ride and collect data on. Other areas come after that works.

## The plan

The project has a written handbook, dated 30 November 2026, covering ten weeks from 30 November to 7 February 2027. It is for two developers who each build and learn every layer. I wrote it, and it splits the work between two developers: me, whose tasks are marked F, and Leah, whose tasks are marked L.

- **Vertical slices.** Each feature is built from database to screen to tests to deployment, and the two of us swap layer roles on each slice, so nobody is only the backend person.
- **A thin version live in week 2.** Every later week adds to something already deployed.
- **Plain SQL.** Queries are written by hand and always parameterised, with no ORM.
- **Small reviewed changes.** Pull requests stay under about 400 changed lines and merge only after a green check run and the other person's review.
- **Typing the code ourselves.** An assistant may explain, hint and critique, but it does not hand over finished features.

The planned stack is FastAPI for the API, PostgreSQL for the data, and Next.js with TypeScript for the web app. It is meant to run on free tiers: Vercel for the front end, Render for the API, and Neon for the database.

## How a trip and a fare are meant to work

A trip is a chain of rides, each on one route, joined at shared stages. The plan finds them with a recursive SQL query that walks outward from the starting stage, never visits a stage twice, and stops after three rides. Results are ranked by fewest transfers, then fewest rides with no known fare, then lowest price.

Fares come from rider reports. A report that falls far outside recent reports for the same ride, below half or above double, is flagged and waits for a moderator instead of changing the figures. Each trip gets a confidence label from how many approved reports its rides have had in the last 30 days and how recent they are. A fare is shown with its count, for example "MK 1,500, 7 reports, high confidence".

Stage names are searched with fuzzy matching, so a rider who types a stage name wrongly still finds it.

The scope is split into tiers. The must-haves are accounts and login, stage search, routes loaded from CSV files, confidence labels, fare reports with flagging, route fare history, moderation, and tests with continuous integration. Suggesting new stages and routes is a should-have. A fair-fare estimate linked to fuel prices is only a maybe.

## What exists so far

Nothing a rider could use yet. In the repository, the setup was done before any feature code, in three commits from 3 to 8 December 2026.

- **Database.** PostgreSQL 16 runs locally in Docker. Changes to it are written as numbered migration files and applied with dbmate. The first migration only switches on two PostgreSQL extensions: pgcrypto, for hashing and random identifiers, and pg_trgm, for fuzzy text matching.
- **Checks on every change.** Three GitHub Actions workflows. One checks the web app. One lints the Python code with ruff, applies the migrations to a fresh PostgreSQL and runs the tests. The third applies new migrations to the production database when they are merged into `main`.
- **An API skeleton.** A branch, not yet merged, adds the FastAPI project layout and pins its dependencies. The application files on it are still empty.
- **Configuration.** The settings files for the editor, formatting and Python tooling, and a template for pull requests.

There are no tables, no API endpoints and no web pages yet, and the test files are empty. The handbook is not in the repository. The repository's README is empty at the moment, so the plan is described here instead.

## Status

Idea, at the start of week 3. The repository is public.
