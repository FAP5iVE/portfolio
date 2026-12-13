# FAP5iVE portfolio: Milestone 2 (delta)

13 December 2026. Your photos, your contact details, and the first drafts of About, Hire and the SMS Malawi case study.

This zip holds only new and changed files. Milestone 1 is the base; everything not listed in `MANIFEST.md` is unchanged.

## Apply it

1. Unzip into your `portfolio` folder, replacing files when asked. No wrapper folder, so everything lands in place.
2. In a terminal in that folder:

```
$ npm run build
$ npm test
$ npm run dev
```

   `npm run build` ends with `Built 9 pages` and warnings about the two missing CV PDFs (Milestone 3), one word in the CV, and the remaining `[NEEDS: ...]` markers. `npm test` reports 26 passing. The first build takes about 20 seconds because it encodes the photos; later builds take under a second. `npm run dev` serves http://localhost:8787.

3. Save and publish:

```
$ git add -A
$ git commit -m "Milestone 2: photos, contact details, About, Hire, SMS Malawi drafts"
$ git push
```

   Cloudflare rebuilds from the push. Check https://portfolio.fyaupipembe.workers.dev about a minute later. The site is still marked `noindex`, so search engines will not list it.

## What changed

- **Hero portrait.** The navy suit photo, cropped to 4:5 around your face. 21 KB on a desktop screen (AVIF), 9 KB on a small phone. Alt text is in `data/site.json`.
- **About.** The Geek Quest MW 2026 photo, cropped square. All image metadata, including any GPS position, is stripped before the photos enter the repository.
- **Contact.** Phone and WhatsApp +265 991 974 388, LinkedIn in the footer and on the Hire page, the workers.dev address in `data/site.json`. The number appears in the hero, on Hire, and in `data/cv.json` for the CV PDFs.
- **Hire.** Reply time written as: within an hour on working days, Monday to Friday, 08:00 to 17:00 Central Africa Time, otherwise the next working morning. Change it if it is not what you will keep to.
- **SMS Malawi** is now published on the preview site (it was a draft), so Hire can link to it. It still carries visible `[NEEDS: ...]` markers, which show in red.
- **Build.** Encoded photos are cached, so builds and tests stay fast (D22). Tests updated for the case study no longer being a draft.

14 `[NEEDS: ...]` markers remain. Launching is blocked until they are gone.

## Things to know

- **Your phone number is now in a public repository and on a public page.** That was your decision, and `docs/DECISIONS.md` D14 says how to undo it: set `phone` and `whatsapp` to `null` in `data/site.json`. Referee details are in neither file.
- **Lines I wrote that are interpretation, not fact from your CV.** Confirm or change each before launch: the paragraph on About beginning "Those three jobs have one thing in common"; "The model explains, the code decides" in the case study (I inferred it from "Gemini as a narration layer"); the monitoring description; the three-line trade-off on typed fines.
- **Not verified:** the GitHub Actions run and the Cloudflare rebuild; whether the SMS Malawi repository is public (the case study links to it).

## Questions for you

Answer by number. Short answers are fine; I will turn them into prose in your voice.

**About**
1. Which town or city are you based in, and do you want it on the page?
2. Where heading: which of these are truly yours? (a) Systems for places with weak or costly internet: SMS Malawi on free hosting, with the NCHE application online only. (b) Embedded access control: ESP32-C3 and RFID. (c) Operating system fundamentals: Baremetal OS in C. Pick one or two and say what you want to study.
3. What I believe: pick three or rewrite them. Each ties to something you built. (a) A language model should explain a decision, never make it. (b) A school system should never charge a family a number nobody checked. (c) A free-tier limit is a design constraint, not an excuse. (d) Log every machine you own; an inventory is the cheapest security you can buy.
4. What did you do at Geek Quest MW 2026: attend, speak, compete, volunteer?

**Hire**
5. Smart Door and Fan: what does it do today, in one sentence, and is it an idea, a prototype or in use?
6. PaStage: what is it, and what problem does it solve?
7. Is 5iveStack Labs registered, or a name you work under? I have only said "my company".

**SMS Malawi**
8. Why did you build it, and who first?
9. What lives in Firestore, and why is it not in PostgreSQL?
10. What are the three placement statuses?
11. What do the integration tests cover, roughly how many are there, and what is not tested?
12. The live demo address, the year you started, and whether the repository is public.
13. Four to six screenshots from the demo (seed data only), and what you want each to show.

## Next

When you answer these, I will write the final prose, remove the markers, and move to Milestone 3: the two CV PDFs. That milestone also needs the CV details settled: the St John's LAN line, and whether Photoshop, MATLAB, Proteus and Cisco routers stay.
