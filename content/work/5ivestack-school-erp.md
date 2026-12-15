---
title: 5iveStack School ERP
summary: One system for a private school in Malawi, built around the school's own brand: registration, exams, finance, staff, library, guardians and approvals.
kind: software
status: deployed
year: 2025
stack: [TypeScript, Next.js, PostgreSQL, Firestore]
repo: https://github.com/FAP5iVE/sms-malawi
demo: https://sms-malawi.vercel.app
order: 1
draft: false
---
## What it is and why it exists

5iveStack School ERP, called SMS Malawi until recently, runs a private school from the first application to the last payslip. A family applies online. Staff review the application and admit the student. Teachers enter marks, and the system computes results, report cards and transcripts. The finance office invoices fees, takes payments, pays suppliers and staff, and keeps books that balance. Guardians follow their own children. The head sees every request that needs a decision in one place. The repository and the demo address still carry the old name.

It is built around the school's brand and needs, so that the owner who acquires it feels ownership of it, not that they are renting a product.

I started it after working on a school project for a primary school. A conversation with a school director about what private school management lacks gave me the drive to build it properly. I began planning in December 2025.

By the numbers, counted from the repository on 13 December 2026: ten user roles, 50 screens, 100 service files, 45 API route files, 158 database tables and 78 migrations.

The demo runs on seeded data. Scripts generate the students, staff, fees and grades, and no real student records are on it.

## The shape of the system

The screens below come from a demo database of invented people and records. The real school's name and logo are masked out of the screenshots.

**Registration.** A public application page feeds a review queue. Staff admit an applicant and the application becomes a student record, with the same fields, so nothing is retyped. Registration numbers are generated per year, and two admissions at the same moment cannot receive the same number: the service retries on a unique-constraint collision.

![The public application form, step 1 of 6, titled Apply for Admission. A step list on the left runs Personal, Contact, Academic, Guardian, Welfare, Review. The form asks for names, date of birth, sex, nationality, district of origin and optional ID details.](erp-register.png)

**Exams and results.** A school keeps its own list of who is registered with the national examinations board, and marks entry for the national examinations is allowed only for a student on that list. Grading scales are set per track in Settings, and the computed results read them. The default MSCE scale follows the real MANEB definitions: grades 1 and 2 are distinctions, 3 to 6 credits, 7 and 8 passes, and only 9 fails. Report cards come in four layouts, for the school's own JCE and MSCE tracks and for the national JCE and MSCE results, with the best-six MSCE aggregate worked out by the system. Transcripts and end-of-year promotion run from the same results.

![A student's results page for Term 1: average 64.9 percent, overall grade C, position 11 of 22 against a class average of 63 percent, then a subject table with average, grade and pass or fail. English shows 0.0 percent and a fail.](erp-results.png)

**Finance.** The deepest part of the system, described in its own section below.

![A guardian's view of one child's fees: an outstanding balance of MK 0, one paid term invoice of MK 278,500 and two bank transfers listed under payments received.](erp-fees.png)

**People and operations.** Staff records, leave and payroll. Attendance, timetable and a school calendar. A library with borrowing, typed fines and a digital library. Assets, inventory and stocktakes. Announcements and push notifications. A student risk score, computed in one place so every screen agrees.

![The library page: 1,302 books, 16 on loan, 32 overdue, 2 digital files and MK 165,850 in pending fines, above a searchable catalogue with copies available per title.](erp-library.png)

**Approvals.** Each module keeps the state of its own requests. A registry of adapters turns them into one queue, so a head can review admissions, academic, finance, payroll, HR, library, procurement and announcement requests in one place without a central table that every module would have to be rewritten around.

![The head's dashboard for Term 1: 143 active students, 95.4 percent attendance, 94.3 percent pass rate and an 82.2 percent fee collection rate, with a list of overdue loans, overdue invoices and pending approvals below.](erp-leadership.png)

**Guardians.** A guardian account is created only through an invitation, holds no staff permissions, and can reach nothing except its own children's pages and a short list of self-service endpoints.

**The public website.** Admissions, news, events, notices, a gallery and leadership pages, in the school's brand.

**Monitoring.** An administrator tab for errors and deployment status.

![The system health tab: PostgreSQL on Neon, Cloudflare R2 storage, Firestore, Resend email and push notifications, each reported Ok with a response time.](erp-health.png)

## Finance in depth

The finance module is a double-entry accounting engine under the school's day-to-day money. A journal entry must balance before it is posted, and a posted mistake is corrected by a reversing entry. Fee invoices, instalments, receipts, refunds, scholarships, sponsor payments and student credit post to a chart of accounts. Spending runs through budgets, expenses, procurement and supplier invoices. Payroll computes tax and pension from rates held in Settings, and handles approvals, staff loans, statutory remittances and period locks.

In November 2026 I checked two audits of the module against the code, and found that both were wrong in places. The plan that followed is documented in six files in the repository, and its rules are worth stating:

- **Verify before trusting.** Every behaviour described as current was read in the code, and anything that could not be proven offline is marked to verify.
- **Harden, do not rebuild.** Schema changes are additive, and legacy columns stay until a later, approved clean-up.
- **Money is checked every night.** An integrity monitor runs read-only queries for broken invariants: every posted entry balances, an invoice's balance equals its total minus what was paid, each money event has exactly one entry, an entry is reversed at most once, and each account's stored balance equals the sum of its posted lines.
- **The audit log is a chain.** It is built so that it cannot be edited or emptied, and a money decision and its audit row are saved together or not at all.

## Decisions and trade-offs

**Settings must change results.** While wiring the grading scale and the tax brackets I found that several administrator panels stored values that no calculation read. Payroll still used tax brackets and a pension rate written into the code, and results ignored the grading panel. The fix was to make the calculations read the settings. The cost was touching code that appeared to work. The benefit is that a school can change a tax bracket or a grade boundary and the next payslip or report card follows.

**Real grades, not tidy ones.** An early seed used a Merit A and B tier that does not exist in the MANEB system and marked grades 7 and 8 as failing. I replaced it with the real scale. A school system that disagrees with the national examinations board about who passed has no use.

**One queue, many owners.** The approvals hub reads each module's own table through an adapter. The cost is one adapter per module. The benefit is that no module had to change its data model to join.

**Firebase where it fits, PostgreSQL for records.** I chose Firebase for its authentication model. Firestore holds announcements, calendar events, each user's in-app notifications, push tokens and security events, behind security rules based on the user's role. Attendance began in Firestore and I moved it to PostgreSQL, so every write goes through a service that logs it. The cost is two data stores to run. The benefit is that everything with money or marks attached sits behind one transactional database.

**A second service as the scheduler.** Vercel's Hobby plan limits scheduled jobs, so a GitHub Actions workflow calls a protected endpoint every five minutes to refresh the monitoring data. The trade-off is that monitoring depends on two services being up, not one.

## Architecture

<svg viewBox="0 0 480 600" role="img" aria-labelledby="arch-t arch-d" fill="none" stroke="currentColor" stroke-width="1.5">
<title id="arch-t">How the school ERP fits together</title>
<desc id="arch-d">Staff, students and guardians use a browser. The browser talks to one Next.js application on Vercel, which holds the screens, API routes and services. The application reads and writes PostgreSQL on Neon through Prisma, uses Firebase for sign-in and Firestore, and calls the Gemini API only for placement explanations. Sentry and Vercel report on it, and a GitHub Actions job calls it every five minutes.</desc>
<rect x="130" y="8" width="220" height="62" rx="4"/><text x="240" y="34" text-anchor="middle" fill="currentColor" stroke="none" font-size="16">Browser</text><text x="240" y="56" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">staff, students, guardians, public</text>
<path d="M240 70V100"/>
<rect x="40" y="100" width="400" height="150" rx="4"/><text x="240" y="126" text-anchor="middle" fill="currentColor" stroke="none" font-size="16">Next.js app on Vercel</text><text x="240" y="152" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">50 screens, 45 API route files</text><text x="240" y="176" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">100 services: registration, exams, finance,</text><text x="240" y="196" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">HR, library, approvals</text><text x="240" y="224" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">TypeScript in a pnpm monorepo</text>
<path d="M40 175H24V560M24 320H60M24 400H60M24 480H60M24 560H60"/>
<rect x="60" y="290" width="380" height="60" rx="4"/><text x="250" y="316" text-anchor="middle" fill="currentColor" stroke="none" font-size="16">PostgreSQL on Neon</text><text x="250" y="337" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">158 tables through Prisma: records, marks, money</text>
<rect x="60" y="370" width="380" height="60" rx="4"/><text x="250" y="396" text-anchor="middle" fill="currentColor" stroke="none" font-size="16">Firebase</text><text x="250" y="417" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">Sign-in, plus Firestore for notices and notifications</text>
<rect x="60" y="450" width="380" height="60" rx="4"/><text x="250" y="476" text-anchor="middle" fill="currentColor" stroke="none" font-size="16">Gemini API</text><text x="250" y="497" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">Explains placement results only</text>
<rect x="60" y="530" width="380" height="60" rx="4"/><text x="250" y="556" text-anchor="middle" fill="currentColor" stroke="none" font-size="16">Sentry and Vercel reports</text><text x="250" y="577" text-anchor="middle" fill="currentColor" stroke="none" font-size="14">GitHub Actions calls the app every 5 minutes</text>
</svg>

## University placement

This is the least finished module. Staff enter official placements from the NCHE gazette, or a graduated student claims one. A claim waits as pending approval until a staff member with the right permission confirms or rejects it, so a placement is pending approval, confirmed or rejected. The National Council for Higher Education runs one harmonised selection into the public universities. In the 2024/25 round, applications were [exclusively online](https://must.ac.mw/storage/424/NCHE-2024_25-PUBLIC-UNIVERSITIES-SELECTION---CALL-FOR-APPLICATIONS_104326.pdf) and a candidate needed at least six credit passes, English among them. An advisory tool matches a student's MSCE results to programme requirements.

I kept the language model on a short lead here. The server recomputes eligibility from the raw grades on every request and ignores any verdict the browser sends. The Gemini API receives only that result and is told not to state a cutoff, grade or status beyond it. Every call gives up after seven seconds, to stay inside the Hobby plan's function limit, and never retries. If the key is missing, the call times out or the model errors, the page shows its own plain-text explanation. I call the API with a plain `fetch` request and no SDK, because a days-old SDK release threw an uncaught error that crashed the serverless function. The model explains, and the code decides.

## What is tested and what is not

The repository has three kinds of automated test, counted on 13 December 2026.

- **About 2,600 unit tests in 179 files.** They cover business rules, permissions, route guards, money handling, rate limits, guardian identity checks, library fines, dashboard tiers and several interface components.
- **180 integration tests in 21 files, run against a real PostgreSQL database.** Each run builds its own database from the migrations and drops it afterwards. They cover the finance core: chart of accounts, accounting entries, invoice numbering, payroll, supplier invoices, budgets, and library fine payments and waivers. The audit log tests check that the log cannot be edited or emptied, that many writers at once still produce one unbroken chain, and that a money decision and its audit row are saved together or not at all.
- **16 end-to-end browser tests in one file**, for the student side: sign-in, the application form, the students list, finances, exams and the library.

Not covered: I found no test that imports the placement eligibility function, none for the Gemini service or the advisory prompt, and the browser tests do not touch the guardian portal, placement or payroll screens.

[NEEDS: Run the unit, integration and browser suites once and replace the "about" counts with the exact totals and a pass or fail result. Integration tests skip when no test database is set. Five integration files (assetAdvances, budgetHardening, commitmentLifecycle, expensePayments, supplierInvoices) carry a note that they were written without a database to run them. If they pass now, nothing more to say; if any fail, tell me and I will reword this section.]

## Status

Deployed as a demo with seeded data at [sms-malawi.vercel.app](https://sms-malawi.vercel.app). The repository is public. The finance hardening work was merged into the main branch in December 2026. Registration, exams and finance are the most complete parts. University placement is the least.
