# FAP5iVE portfolio: Milestone 2 update

14 December 2026. Your answers are in: the three pages now carry your facts and your words, and the project is renamed 5iveStack School ERP.

## Apply it

1. Delete `content/work/sms-malawi.md` from your `portfolio` folder. The case study now lives at `content/work/5ivestack-school-erp.md`, so its address is `/work/5ivestack-school-erp/`.
2. Unzip into the folder, replacing files when asked. No wrapper folder.
3. In a terminal in that folder:

```
$ npm run build
$ npm test
```

   `npm run build` ends with `Built 9 pages`. `npm test` reports 26 passing.

4. Publish:

```
$ git add -A
$ git commit -m "Milestone 2 update: About, Hire and school ERP case study from my answers"
$ git push
```

## What changed

- **About.** Blantyre; the founding story of the ERP; "I attended Geek Quest MW 2026"; a research direction on costly internet and operating systems; your three beliefs in your wording, each tied to something in the code.
- **Hire.** Smart Door and Fan and PaStage described from your notes. 5iveStack Labs called a registered business you founded.
- **Case study.** Renamed. The three placement statuses (pending approval, confirmed, rejected) come from your schema. The decisions section now rests on what the code says: the server recomputes eligibility and ignores the browser's verdict, the model has a seven second limit, and the page falls back to plain text. The tests section reports what I counted in the repository.
- **Firestore.** The plan assumed a PostgreSQL and Firestore split of content. Your answer shows there is none, so the page says Firebase is used for sign-in only and every record is in PostgreSQL.

## Check before launch

- The tests section gives counts I made by reading the repository (about 2,600 unit tests in 179 files, 180 integration tests in 21 files, 16 browser tests). I did not run them. A marker on the page asks you to run each suite and put in the exact totals.
- The page says I found no test that imports the eligibility function, and none for the Gemini service. If either exists, tell me and I will remove that sentence.
- "Those three jobs have one thing in common" on About is still my reading of your jobs.
- Your repository has no README, and the case study links to it. The plan called for one with a description and screenshots. Visitors who follow the link will see only the code.
- The page header year is 2025, from your planning date.

## Screenshots to take for the case study

Use the demo with seeded data. Take them at 1440 px wide, except the last, which is a phone. Send them as PNG files.

1. The placement advisory result for a seeded student: eligibility, the working and the plain-language explanation. This is the page the whole case study argues for.
2. The placements list showing all three statuses side by side.
3. The admissions application form, on a step with the village and National ID fields.
4. A finance screen showing the audit log or a ledger, to back the belief about audit trails.
5. The library fines tab, showing typed fines on one loan.
6. The guardian portal on a phone, showing one child's information.

Check each for real names, email addresses or keys before sending. Seeded names are fine.

## Still needed from you

1. The exact totals from running the three test suites (`pnpm --filter web test:unit`, `test:integration` with `TEST_DATABASE_URL` set, and the Playwright suite).
2. The six screenshots.
3. What you want to study next and where, in one sentence, for About.
4. Whether Smart Door and Fan is built and working, a prototype or a design.
5. What works in PaStage today, and whether it is a web app, an API or both.
6. A rough sketch of how the ERP fits together, with a photo of it as good as anything. I will draw it properly.
