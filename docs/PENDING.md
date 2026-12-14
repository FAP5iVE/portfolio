# Pending: what I still need from you

This list is updated in every milestone zip. Tick items off as you send them. Nothing here blocks a build; each missing item shows up on the site as a `[NEEDS: ...]` note until it is filled, and the build refuses to launch while any remain.

## A. Screenshots of 5iveStack School ERP

Use the demo with **seed data only**. Before you send each one, check that it shows no real name, email address, phone number, API key or school name (the real school name is not used on the site). Send a collection; I choose and crop.

Format: PNG, browser window about 1440 px wide. Guardian portal on a phone, about 390 px wide. I convert them to AVIF, WebP and JPEG myself.

| Status | Module | What to capture |
|---|---|---|
| [ ] | Registration | The public application page; the review queue; an admission decision |
| [ ] | Exams | Marks entry for a class; the MANEB registration list; a MSCE report card or transcript |
| [ ] | Finance | Fee invoices; a receipt; the chart of accounts or a journal entry; a budget; a payroll run; the integrity monitor or the audit log |
| [ ] | People and operations | Leave; attendance, timetable or calendar; the library catalogue with fines; assets and stocktake |
| [ ] | Approvals | The single approvals queue |
| [ ] | Guardians | The guardian portal on a phone |
| [ ] | Public school website | The school's public site built by the system |
| [ ] | Placement (optional) | One screen, shown as the least finished part |
| [ ] | Monitoring (optional) | The monitoring tab |

## B. Photos and video

| Status | Item |
|---|---|
| [ ] | Smart Door and Fan: the whole build (2 to 3 photos), and any wiring diagram |
| [ ] | Smart Door and Fan: the door mechanism, relay and motor |
| [ ] | Smart Door and Fan: the fan with its temperature and PIR sensors |
| [ ] | Smart Door and Fan: a short video of it working (optional) |
| [ ] | Baremetal OS: a screenshot of it running (optional) |

## C. Facts and decisions

| Status | Question |
|---|---|
| [x] | Study direction: shelved at your request. About now says you are studying for a Bachelor's degree in Electronics and Computer Engineering (MUBAS, 2025 to 2028 expected, added to the CV). |
| [ ] | **ERP test totals.** To come with the screenshots. Run the three suites on the ERP repository (commands are in the Milestone 3 message) and paste the summary lines. Five integration files say they were written without a database: `assetAdvances`, `budgetHardening`, `commitmentLifecycle`, `expensePayments`, `supplierInvoices`. The case study states test results only after a real run. |
| [ ] | **Smart Door and Fan (team of three):** your part; why it was built; who the other two were and whether they may be named; the exact ESP32 board; whether a temperature sensor was ever part of it (the sketch in the repository reads motion only); the status label |
| [ ] | **Baremetal OS (pair project):** your part. The history shows most commits under Pukwani Banda; yours are the first commit and the merged pull requests. Also the full name of OPS411 |
| [ ] | **Pocket Budget:** the course name; one or two things you learned |
| [ ] | **StudyNotes:** the course name; confirm the "does not do" list |
| [ ] | **PaStage:** what you plan to use pgcrypto and pg_trgm for; your web and Python frameworks; how riders learn about a fare change today and who you will ask |
| [ ] | PaStage repository: the committed `.env` file holds only local development values, but remove it from tracking and add a `.env.example` (see the Milestone 4 message) |
| [ ] | CV: confirm the drafted profile paragraph |
| [ ] | CV: confirm "Took part in developing the hospital LAN" (replaced a line I judged too grand) |
| [ ] | About: confirm the paragraph that begins "Those three jobs have one thing in common" |
| [ ] | CV skills: do Photoshop, MATLAB and Cisco routers stay? |
| [ ] | The full name and spelling of "Masambiro Private Secondary School" |
| [ ] | The ERP repository has no README. I can draft one; say yes |
| [ ] | Your phone number is public on the site (your choice). To remove it, set `phone` and `whatsapp` to `null` in `data/site.json` |

## D. Decisions I am holding for launch

| Item | Note |
|---|---|
| Domain | A `.mw` name was about US$59.96 a year at Dynadot, and privacy protection is not allowed there. Decide before launch (D12). Until then the site stays on the workers.dev address. |
| Website address in the CV | When the address changes, change `url` in `data/site.json` and `contact.website` in `data/cv.json` together, then run `npm run cv:pdf`. |
