# FAP5iVE portfolio: case study rewrite

14 December 2026. The 5iveStack School ERP case study now leads with registration, exams and finance, and placement is one short, honestly labelled section.

## Apply it

1. Unzip into your `portfolio` folder, replacing files when asked. No wrapper folder, nothing to delete.
2. In a terminal in that folder:

```
$ npm run build
$ npm test
```

   `npm run build` ends with `Built 9 pages`. `npm test` reports 26 passing.

3. Publish:

```
$ git add -A
$ git commit -m "Rewrite school ERP case study around registration, exams and finance"
$ git push
```

## What changed

- **The story.** Ten roles, 50 screens, 158 tables and 78 migrations, counted from the repository. Registration, exams and results, finance, people and operations, approvals, guardians, the public website and monitoring each have a paragraph. Finance has its own section.
- **Decisions, from the code.** Settings that changed nothing and were wired to the calculations; the MANEB grade scale corrected; one approvals queue built from adapters; where Firestore stays and what moved to PostgreSQL; the GitHub Actions scheduler.
- **Placement** is the last section and says it is the least finished module.
- **Correction.** My earlier draft said Firebase holds nothing but sign-in. The code shows Firestore also holds announcements, calendar events, in-app notifications, push tokens and security events, and that attendance used to live there and was moved to PostgreSQL. The page now says so.
- **Architecture diagram**, drawn from the code, readable on a phone, in both themes.
- **Hire.** The ERP is the evidence for school work and for backend work. Smart Door and Fan: designed, built, tested, worked. PaStage: the very start, with only environment setup in the repository.

## Check

- The counts are from reading the repository. The tests section still carries a marker asking you for exact totals.
- "In November 2026 I checked two audits of the module against the code and found both wrong in places" comes from the finance plan document. Tell me if that is not how it happened.
- The case study date is 2025, the year you began planning.

## Screenshots: a collection

Send as many as you like. Name or group them by module, because the page is arranged that way: registration, exams and results, finance, people and operations, approvals, guardians, public website, placement. I will pick the strongest from each, set alt text, and lay them out as a gallery. Use seed data only and check for real emails and keys.

## Still needed

1. The screenshots.
2. Exact totals from the three test suites.
3. Photos of the Smart Door and Fan build, and the year.
4. What you want to study next and where, in one sentence, for About.
