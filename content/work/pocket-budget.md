---
title: Pocket Budget
summary: An Android expense tracker in Kotlin, built by a class group of ten over one week. I set up the project and built the entry screen, its validation and the category options.
kind: software
status: archived
year: 2026
stack: [Kotlin, Android, Room, LiveData]
repo: https://github.com/Blessings704/Group-project-
draft: true
---
## What it is

Pocket Budget records personal expenses on an Android phone. You enter a description, an amount and an optional note, pick a category (Food, Transport, Books or Other), and flag the expense as essential or recurring. Saved expenses appear as cards in a list, newest first. The app shows two totals: what was spent in this session and the all-time total from the database. Tapping a card opens a detail screen where the expense can be shared or marked reviewed, and a long press deletes it. Records survive a phone restart. Amounts are shown in kwacha.

It was a group project of ten contributors, built from 20 to 25 October 2026 in 31 commits. [NEEDS: The course it was for and the full name of the course, so the page can say so.] The work is split into labs, numbered 0 to 8, and each lab was given to a different person or pair.

## How it is built

The app uses Kotlin with Room, the Android library for a local SQLite database. The code separates a data class for an expense, a data-access object that holds the SQL, the database itself, a repository, and a ViewModel that runs database work in the background. The screen watches the database through LiveData, so the list and the all-time total update without a refresh. The screens use ViewBinding, which gives the code typed access to the layout and removes a class of crashes from mistyped view names.

## My part

From the Git history, my commits are:

- **Lab 0, 20 October.** Created the project and its configuration.
- **Lab 1, 20 October.** Designed the whole entry-screen layout. Turned on ViewBinding. Wrote the hint texts, the error messages for an empty description and a zero or invalid amount, and the save button label. Wrote the save logic in the main activity.
- **Lab 2 extension, 21 October.** Turned the status text red when an expense is marked essential. Made the "recurring" checkbox available only when a category other than the default, Food, is chosen, and cleared it again if the user returns to Food.
- **Lab 5, 24 October.** Repaired a merge in the detail-screen branch where the buttons and their listener code had been duplicated.
- I also merged the first two pull requests.

The rest of the app, including the database, the list and the detail screen, was written by the other nine contributors.

[NEEDS: One or two things you learned, and what the group did to keep ten people's work from colliding.]

## Status

Archived. It was submitted as coursework and is not being developed further.
