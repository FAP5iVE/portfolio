# Design system

What the site looks like, why, and where to change it. Every rule here is enforced by a test or a build check where that is possible.

## The one idea

Your name, set so its longest line fills the column at every screen width, in a condensed 900-weight face. Everything else is quiet. The only other memorable thing is the red line across the top, which is your handle sent as a serial signal (see `DECISIONS.md`, D15).

## Colour

| Token | Day | Night | Use |
| --- | --- | --- | --- |
| `--ground` | #ffffff | #0d2b22 | Page |
| `--ink` | #111111 | #eef1e7 | Text, thick rules |
| `--muted` | #555555 | #a9bbb0 | Secondary text |
| `--accent` | #e5261b | #e2b24a | The line, the hero block, selection |
| `--accent-ink` | #ffffff | #0d2b22 | Text on the accent |
| `--rule-soft` | #d9d9d9 | #2c4a3f | Thin row dividers |

One accent per theme. Day red is used for blocks and the line, not small text. Night is the colours of a printed circuit board: green mask, white silkscreen, gold pads. Contrast for the text pairs and the accent is checked by `test/units.test.js`.

Change a colour in `assets/css/tokens.css`, `light-dark(day, night)`. Both themes use the same rules; only these values differ.

## Type

| Role | Face | Where |
| --- | --- | --- |
| Name | Archivo, width 75, weight 900, capitals | Home hero only |
| Interface and headings | Archivo, weight 400 to 800 | Everything except long reading |
| Reading | Source Serif 4 | Case studies, posts, About, Hire, CV body |
| Code | Martian Mono | Code blocks only |

Reading text is 19 px on a 65-character line, line height 1.68. Headings are sentence case, tight, weight 800. Capitals appear only in the name.

## Layout

One column, 1280 px maximum, gutters from 16 to 48 px. Thick 6 px rules mark where a section starts; thin rules separate rows. Rows lead with the year and carry no numbers. Status is the word plus a square: solid when live, hollow when not yet. Left-aligned throughout.

Home: header, name, line, then identity sentence and portrait block side by side with a three-row datasheet under the sentence, then Work, Writing.

## Motion

The line draws once on load. Nothing else moves by itself. Reduced motion shows the line already drawn. A test checks both.

## What is not here

No gradients, glass, shadows, cards, icons, emoji, stock images, scroll animation, skill bars, or numbering on content that is not a sequence. The build fails on a banned word; reviewing everything else is your reading.

## Browser floor

Chrome and Android WebView 80, Safari 14, Firefox 78. `light-dark()` and nesting are rewritten by lightningcss for those. Two details degrade without breaking: `color-mix()` hover tints and the `text-wrap: balance` hint are skipped by older browsers.
