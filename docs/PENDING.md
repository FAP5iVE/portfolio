# Pending: what I still need from you

This list is updated in every milestone zip. Tick items off as you send them. Nothing here blocks a build; each missing item shows up on the site as a `[NEEDS: ...]` note until it is filled, and the build refuses to launch while any remain.

## A. Screenshots of 5iveStack School ERP

Delivered on 15 December 2026 (27 screenshots). Six are on the ERP page: the public application form, a student's exam results, a guardian's fee view, the head's dashboard, the library and system health. The sidebar logo and school name are painted out, and window title bars are cropped. Still open:

| Status | Item |
|---|---|
| [x] | Names in the six screenshots confirmed as demo data (15 Dec) |
| [ ] | **Exam results-release screen (420).** Every card on it reads "Invalid Date". That is a display bug in the ERP. Fix it, take the screenshot again, and I will add the workflow screen |
| [ ] | **Exam results screen (426).** English shows 0.0% and a fail, so the class position and average look odd. Fine if it is seed data, but you may prefer a different student |
| [ ] | Guardian portal on a phone, about 390 px wide (optional) |
| [ ] | A finance screen from the staff side: chart of accounts, a journal entry or the integrity monitor (optional) |

## B. Photos and video

Delivered on 15 December 2026. Used: the model house with the reader, the bench with the lock, fan, breadboard and laptop, and a frame from the phone video showing the Blynk dashboard. Not used: the video that shows classmates, and two spare photos. If you would like a short clip of the door working on the page, say so and I will make a small, silent, captioned version from video 39.

| Status | Item |
|---|---|
| [ ] | Baremetal OS: a screenshot of it running in QEMU (optional) |
| [x] | Hire page: now uses the bench photo |

## C. Facts and decisions

| Status | Question |
|---|---|
| [x] | Study direction: shelved at your request. About now says you are studying for a Bachelor's degree in Electronics and Computer Engineering (MUBAS, 2025 to 2028 expected, added to the CV). |
| [ ] | **ERP test totals.** Your two test screenshots (430, 431) do not show results. The unit run failed to start: `@testing-library/jest-dom/vitest` could not be resolved, so all 142 tests are reported failed. Run `pnpm install` in the repository root, then `pnpm --filter web test:unit` again. The integration run skipped all 166 tests because no database was set: point `TEST_DATABASE_URL` at a throwaway database, never the live one, and run `pnpm --filter web test:integration` again. Then send the summary lines. Five integration files say they were written without a database: `assetAdvances`, `budgetHardening`, `commitmentLifecycle`, `expensePayments`, `supplierInvoices`. The case study states test results only after a real run. |
| [x] | Smart Door and Fan: rewritten from your group report and photos. The board is an ESP32-C3, the lock is electromagnetic, the dashboard is Blynk, and the temperature sensor is a recommendation only. |
| [x] | Smart Door and Fan: group of four (Pukwani, Promise, Tabitha and you), confirmed 15 Dec. Pages name the three by first name |
| [x] | Baremetal OS: written as pair work. OPS411 is the Operating Systems module. The laptop remark is removed. |
| [x] | Pocket Budget and StudyNotes: course named as Desktop and Mobile Applications |
| [x] | PaStage: page rewritten from the Project Handbook PDF. The description lives in that PDF, not in the repository, and the repository README is empty, so the page says so. Consider adding the handbook, or a short README, to the repository |
| [x] | PaStage: Leah named; the handbook marks tasks F (you) and L (Leah) |
| [ ] | PaStage: which pilot corridor was chosen in week 1? The page says it is chosen in week 1 and names none |
| [x] | Ona Scam Hub: new page from the plan in the repository. It says the plan is written for AI chat sessions to build |
| [ ] | Ona Scam Hub: confirm you are comfortable with the page stating that AI sessions will write most of the code |
| [ ] | (later, your call) PaStage repository: the committed `.env` file holds only local development values, but remove it from tracking and add a `.env.example` (see the Milestone 4 message) |
| [x] | CV profile rewritten (15 Dec) and degree named Bachelor of Engineering in Electronics and Computer Engineering |
| [x] | Hospital LAN line kept as written (your decision, 15 Dec) |
| [ ] | About: the paragraph after the three jobs is rewritten in the first person. Check every sentence is true of you; it starts "At the hospital I entered records" |
| [x] | CV skills: MATLAB and Photoshop dropped. Cisco routers, Packet Tracer, Raspberry Pi, ATMEL and Proteus stay, so be ready to discuss them |
| [ ] | The full name and spelling of "Masambiro Private Secondary School" |
| [ ] | (later, your call) The ERP repository has no README. I can draft one |
| [ ] | Your phone number is public on the site (your choice). To remove it, set `phone` and `whatsapp` to `null` in `data/site.json` |

## D. Decisions I am holding for launch

| Item | Note |
|---|---|
| Domain | You plan to buy a `.com` through Cloudflare later, once you can pay in foreign currency. Until then the site stays on the workers.dev address (D12). |
| Website address in the CV | When the address changes, change `url` in `data/site.json` and `contact.website` in `data/cv.json` together, then run `npm run cv:pdf`. |
