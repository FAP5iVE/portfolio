---
title: About
summary: Who I am, how I got here, what I am studying and what I believe about engineering.
---
## The short version

I am an electronics and computer engineer based in Blantyre, Malawi. I build software and systems for schools, colleges and other institutions: a school ERP, a door and fan controller on an ESP32-C3 with RFID, built in a student group, and a small ARM64 operating system kernel, written as a pair project. A minibus fare guide for Blantyre is at its first stage. My code is on GitHub as FAP5iVE. I founded 5iveStack Labs, a registered business, and take on client work through it.

## The road

I studied for a Diploma in Electronics and Computer Engineering at the Malawi University of Business and Applied Sciences, from 2019 to 2022. In January 2022 I started as ICT technician at St John's Hospital. I entered data into the Health Management Information System and monitored the servers so that staff could keep working. Patient data is confidential, so nothing about those records or that system appears on this site.

From August 2022 to April 2024 I was ICT Officer Assistant at Ekwendeni College of Health Sciences. I looked after the ICT lab and its inventory logs, supported staff and students every day, and taught part time. I helped extend the college LAN, set up a new computer lab, and customise and deploy DSpace, the college's digital repository.

In mid 2024 I spent three months as an intern at the National Registration Bureau, registering new citizens and correcting their details in the Bureau's database system. Again, nothing about the system itself belongs on a public page.

At the hospital I entered records into a system where a wrong entry would be found later, by someone else. At the National Registration Bureau I corrected citizens' details in a national database, where the same was true. At the college I monitored the network so that staff and students could carry on with their work. None of that software was mine, but I saw what it asks of the people who run it: it has to be right, and it has to be up. Now that I write the software, those are the two things I check first.

After a school project for a primary school, a conversation with a school director about what private school management lacks pushed me to start my own. I began planning it in December 2025. It is now 5iveStack School ERP.

![Fyaupi smiling through a cardboard photo frame made to look like a social media post, reading Geek Quest 2026, Beyond the Code, in front of a stone wall.](geek-quest-2026.jpg)

I attended Geek Quest MW 2026.

## What I am studying

I am studying for a Bachelor of Engineering in Electronics and Computer Engineering, after a diploma in the same subject. Two questions interest me beyond the coursework. The first is systems that work when the internet is expensive: what a page, an update or a notification costs a person who pays for data, and what a system should do when the connection drops. I weigh every page of this site in kilobytes for that reason, and I run the school ERP on free hosting, which forces the same discipline. The second is operating system fundamentals: what a kernel does between the hardware and the programs on it, which I studied on a pair project to build a small kernel for ARM64.

## What I believe about engineering

These are opinions. Each comes from something I built.

**A language model should surface options and trade-offs, never hold final authority over consequential decisions.** In the school ERP, a student's university eligibility is computed by code on the server. The language model only turns that result into plain words, and the page works without it.

**A school system should never bill a family without deterministic validation and a human audit trail.** What a family owes is the one number a school system has to be able to defend. The ERP's financial audit log is built as an unbroken chain, and its integration tests check that it cannot be edited or emptied.

**A free-tier limit is an architectural boundary that demands leaner design, not an excuse for degraded reliability.** The ERP runs on Vercel's Hobby plan, so each call to the language model gives up after seven seconds, never retries, and falls back to plain text.
