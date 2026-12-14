---
title: 5iveStack School ERP
summary: An ERP for private schools in Malawi, built around each school's own brand: admissions, records, finance, a library, guardians, and MSCE results with university placement.
kind: software
status: deployed
year: 2025
stack: [TypeScript, Next.js, PostgreSQL, Firestore]
repo: https://github.com/FAP5iVE/sms-malawi
demo: https://sms-malawi.vercel.app
draft: false
---
## What it is and why it exists

5iveStack School ERP, called SMS Malawi until recently, is one system that runs a private school: admissions, student and staff records, fees and payroll, a library, a guardian portal, and the step that matters most to Form 4 students, turning MSCE results into university placement advice. The repository and the demo address still carry the old name.

It is built around the school's brand and needs, so that the owner who acquires it feels ownership of it, not that they are renting a product.

I started it after working on a school project for a primary school. A conversation with a school director about what private school management lacks gave me the drive to build it properly. I began planning in December 2025.

The demo runs on seeded data. Scripts generate the students, staff, fees and grades, and no real student records are on it.

## The problem in its Malawian context

At the end of Form 4, students sit the MSCE examination. The National Council for Higher Education (NCHE) then runs one harmonised selection into the public universities. In the 2024/25 round, applications were [exclusively online](https://must.ac.mw/storage/424/NCHE-2024_25-PUBLIC-UNIVERSITIES-SELECTION---CALL-FOR-APPLICATIONS_104326.pdf) and a candidate needed at least six credit passes, English among them. A student, a guardian or a form teacher has to read a result slip against those rules and decide where to apply. The ERP does that matching in code and shows its working.

The other constraint is cost. I build and run the ERP on free-tier hosting, and that has shaped the design more than any feature list. Vercel's Hobby plan limits scheduled jobs, so a GitHub Actions workflow calls a protected endpoint every five minutes to refresh the monitoring data. It also limits how long a request may run, so every call to the Gemini API gives up after seven seconds and the page falls back to plain text.

## Architecture

[NEEDS: Your diagram.]

The ERP is a pnpm monorepo with a Next.js and TypeScript web app and a shared package of types, schemas and constants, deployed on Vercel. PostgreSQL on Neon, accessed through Prisma, holds every school record, including the finance data. Firebase handles sign-in. I chose it for its authentication model, and nothing else is stored in it.

## What I built and how

- **Admissions.** An application form that mirrors the student record, so nothing is retyped when an applicant becomes a student: village, optional National ID, health, welfare and special needs.
- **Records.** Students, staff, subjects, leave and each staff member's salary structure.
- **Finance.** Fees receivable, spending, payroll and supplier invoices, on a chart of accounts with an audit log.
- **Library.** Catalogue, borrowing, recommendations, reports, and typed fines.
- **Guardian portal.** Guardians are linked to their students and see their own children's information.
- **University placement.** Staff enter official placements from the NCHE gazette, or a graduated student claims one. A claim waits as pending approval until a staff member with the right permission confirms or rejects it, so a placement is always pending approval, confirmed or rejected. A matching engine reads MSCE results and applies the selection rules.
- **Monitoring.** An administrator tab for errors and deployment status.

[NEEDS: Four to six screenshots using seed data only, each with alt text saying what it shows. Suggestions are in the chat.]

## Decisions and trade-offs

**The model explains, the code decides.** The server recomputes a student's eligibility from the raw grades on every request and ignores any verdict the browser sends. The Gemini API receives only that result and is told not to state a cutoff, grade or status beyond it. If the key is missing, the call times out or the model errors, the page shows its own plain-text explanation. I call the API with a plain `fetch` request and no SDK, because a days-old SDK release threw an uncaught error that crashed the serverless function. The cost is a few lines I maintain myself. The benefit is that a failure in the model can never take a page down or change a placement.

**Fines are typed, and amounts are entered by hand.** A library fine is late, damaged, lost or other, and a loan can carry several. For lost and damaged books the librarian types the amount, because the catalogue holds no book prices. The cost is typing; the benefit is that no wrong price can be charged to a family.

**Firebase for sign-in, PostgreSQL for everything else.** I wanted Firebase's authentication model. The cost is two services to keep running and to keep in step, where one database could do both.

**A second service as the scheduler.** Using GitHub Actions to trigger the sync solves the Hobby plan limit at no cost. The trade-off is that monitoring now depends on two services being up, not one.

## What is tested and what is not

The repository has three kinds of automated test, counted on 13 December 2026.

- **About 2,600 unit tests in 179 files.** They cover business rules, permissions, route guards, money handling, rate limits, guardian identity checks, library fines, dashboard tiers and several interface components.
- **180 integration tests in 21 files, run against a real PostgreSQL database.** Each run builds its own database from the migrations and drops it afterwards. They cover the finance core: chart of accounts, accounting entries, invoice numbering, payroll, supplier invoices, budgets, and library fine payments and waivers. The audit log tests check that the log cannot be edited or emptied, that many writers at once still produce one unbroken chain, and that a money decision and its audit row are saved together or not at all.
- **16 end-to-end browser tests in one file**, for the student side: sign-in, the application form, the students list, finances, exams and the library.

Not covered: I found no test that imports the eligibility function, none for the Gemini service or the advisory prompt, and the browser tests do not touch the guardian portal, placement or payroll screens.

[NEEDS: Run the unit, integration and browser suites once and replace the "about" counts with the exact totals and a pass or fail result.]

## Status

Deployed as a demo with seeded data at [sms-malawi.vercel.app](https://sms-malawi.vercel.app). The repository is public. The finance hardening work was merged into the main branch in December 2026.
