---
title: SMS Malawi
summary: A school management system for Malawian secondary schools: admissions, records, finance, a library, guardian access, and MSCE results with university placement.
kind: software
status: deployed
year: 2026
stack: [TypeScript, Next.js, PostgreSQL, Firestore]
repo: https://github.com/FAP5iVE/sms-malawi
demo: null
draft: false
---
## What it is and why it exists

SMS Malawi is a web application for running a secondary school. It covers admissions, student and staff records, fees and payroll, a library, a guardian portal, and the part that matters most to Form 4 students: turning MSCE results into university placement advice.

The live demo runs on seeded data. Scripts generate the students, staff, fees and grades, and no real student records are on it.

[NEEDS: Why you built it, in two or three sentences. What you saw that made you start, and who you built it for first.]

## The problem in its Malawian context

At the end of Form 4, students sit the MSCE examination. The National Council for Higher Education (NCHE) then runs one harmonised selection into the public universities. In the 2024/25 round, applications were [exclusively online](https://must.ac.mw/storage/424/NCHE-2024_25-PUBLIC-UNIVERSITIES-SELECTION---CALL-FOR-APPLICATIONS_104326.pdf) and a candidate needed at least six credit passes, English among them. A student, a guardian or a form teacher has to read a result slip against those rules and decide where to apply. SMS Malawi does that matching in code and shows its working.

The other constraint is cost. I build and run SMS Malawi on free-tier hosting, and that has shaped the design more than any feature list. Vercel's Hobby plan limits scheduled jobs, so a GitHub Actions workflow calls a protected endpoint every five minutes to refresh the monitoring data instead.

[NEEDS: Any other constraint that shaped the design: phones and mobile data, a school with one computer, power cuts, nobody on site who maintains software. Only what is true of the schools you know.]

## Architecture

[NEEDS: Your diagram.]

SMS Malawi is a pnpm monorepo with a Next.js and TypeScript web app, deployed on Vercel. PostgreSQL on Neon, accessed through Prisma, holds the academic and financial records. Firebase handles sign-in.

[NEEDS: What lives in Firestore, and why it is not in PostgreSQL. Name the decision and the reason.]

## What I built and how

- **Admissions.** An application form that mirrors the student record, so nothing is retyped when an applicant becomes a student: village, optional National ID, health, welfare and special needs.
- **Records.** Students, staff, subjects, leave and each staff member's salary structure.
- **Finance.** Fees receivable, spending and payroll.
- **Library.** Catalogue, borrowing, recommendations, reports, and typed fines.
- **Guardian portal.** Guardians are linked to their students and see their own children's information.
- **University placement.** A matching engine that reads MSCE results and applies the selection rules, with a three-status placement model. [NEEDS: Name the three statuses.]
- **Monitoring.** An administrator tab for errors and deployment status.

[NEEDS: Four to six screenshots using seed data only, each with alt text saying what it shows.]

## Decisions and trade-offs

**The model explains, the code decides.** The placement engine is ordinary code that applies rules to results. The Gemini API only narrates the outcome in plain language for the student. I call it with a plain `fetch` request, after the SDK and endpoint behaviour gave me trouble. The cost is a few lines I maintain myself. The benefit is that a placement never depends on a language model's judgement.

**Fines are typed, and amounts are entered by hand.** A library fine is late, damaged, lost or other, and a loan can carry several. For lost and damaged books the librarian types the amount, because the catalogue holds no book prices. The cost is typing; the benefit is that no wrong price can be charged to a family.

**A second service as the scheduler.** Using GitHub Actions to trigger the sync solves the Hobby plan limit at no cost. The trade-off is that monitoring now depends on two services being up, not one.

## What is tested and what is not

[NEEDS: Exactly what the integration suite covers, how many tests there are, and what is not covered. A stranger should be able to ask three sharp questions and find the answers here.]

## Status

Deployed as a demo with seeded data. Finance hardening is in progress on separate branches and is not merged. [NEEDS: The demo address, and the year work began (the year in the header is 2026 for now).]
