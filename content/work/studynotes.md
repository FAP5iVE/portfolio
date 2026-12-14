---
title: StudyNotes
summary: A small Android notes app in Kotlin with a local database, written alone as a class project.
kind: software
status: archived
year: 2026
stack: [Kotlin, Android, Room, LiveData]
repo: https://github.com/FAP5iVE/StudyNotes
draft: true
---
## What it is

StudyNotes keeps short notes on an Android phone. A note has a title, a body, a category (Study, Work or Personal) and an "important" flag. Marking a note important turns the status text red. A "remind me" option is available only for categories other than Study. Notes appear in a list, newest first, and tapping one opens a detail screen that can send a reply back to the list. The app can also receive text shared from another app and put it in the body of a new note.

It was an individual class project in Kotlin, written on 19 and 20 October 2026. [NEEDS: The course name.]

## How it is built

Notes are stored in a Room database, the Android library for local SQLite storage. A data-access object holds the queries, which are insert, delete, list all, and list by category. A ViewModel exposes the list through LiveData so the screen updates when a note is saved. The main activity logs each step of its lifecycle and saves and restores its state across a screen rotation. The whole app is about 340 lines of Kotlin.

## What it does not do

It has no edit or delete in the interface yet, although the database layer supports delete. Ticking "remind me" only writes a line to the debug log; the choice is not saved with the note and no reminder is set. [NEEDS: Confirm both, or tell me if a later version fixed them.]

## Status

Archived.
