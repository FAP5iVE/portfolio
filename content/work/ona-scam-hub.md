---
title: Ona Scam Hub
summary: A planned web app for Malawi where people check a phone number, email, social account or website before sending mobile money, and report scam attempts. Only the plan exists.
kind: software
status: idea
year: 2026
stack: [Python, FastAPI, PostgreSQL, Next.js, TypeScript, Tailwind CSS]
repo: https://github.com/FAP5iVE/ona-scam-hub
draft: false
---
## The problem it solves

Mobile money scams in Malawi often start with a number or an account that a stranger asks you to pay. Ona Scam Hub is meant to let a person look that identifier up before sending money, and see whether others have reported it. The name is Chichewa: "Ona kaye usanatumize" means see before you send.

A person can check a phone number, an email address, a social media account or a website, and report a scam attempt. An honest seller can earn a verified-seller page that they share with customers.

## What exists so far

A plan and an empty skeleton. The repository was created on 10 December 2026. It holds the folder layout, as placeholder files, and nine planning documents of about 150 KB in total. There is no application code and nothing deployed.

The plan sets out:

- **The stack.** FastAPI and plain SQL with `psycopg` on PostgreSQL 18, with no ORM. A Next.js and TypeScript front end styled with Tailwind, validated with Zod and fetching with TanStack Query. Hosting on the free tiers of Neon, Render and Vercel, so the running cost is zero and no payment card is needed.
- **Accounts.** Login built in the project with argon2-cffi and PyJWT, with no outside auth service. One-time codes go through a sender that only prints to the console, because there is no SMS provider.
- **Privacy rules, to be enforced by tests.** A lookup is a POST request, so an identifier never appears in a URL or a log line. The browser never holds a token in a place JavaScript can read.
- **Scope.** 108 task cards in nine waves, each ending at a gate. The must-haves are phone lookup, report submission, a status engine, register and login with roles, moderation, appeals, privacy rules, tests, continuous integration and a live deployment. Other items are marked should-have or could-have. The calendar target for the last gate is 31 January 2027.

## Synthetic data only

The plan says every record in the code, tests, seed files, logs, screenshots and the deployed demo must be invented, and that the demo shows a visible notice saying so. Real reports about named people carry legal risk, and the plan says a Malawian lawyer should review that before any real data is used. It also plans a check that fails the build if a phone number appears outside the declared invented range.

## How it is meant to be built

The plan is written so that AI chat sessions build it. Each session takes one task card at a time and works alone, and separate sessions review the results. I run those sessions and decide what is accepted. This page says so because a reader should know that the code, when it exists, will largely be written by AI under the plan in the repository. My part is running the sessions, deciding, reviewing and testing.

## Status

Idea. Planning is done and building has not started.
