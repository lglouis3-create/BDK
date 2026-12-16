# Daily review log

Newest entries at the bottom. One entry per run.

## 2026-10-27 — setup
- Test suite added (`tests/run-all.sh`: data, ui, refresh, cram, regression): all passed.
- Found and fixed while building it: two "which drug?" questions became identical once drug names were hidden (fentanyl/oxycodone CYP3A4 warning, now one Select ALL question); a duplicated potassium chloride "pick the item" question.
- Added: "new version" card with refresh that keeps your place; Back button and "Back to your …" bar.

## 2026-10-28 — clean PDF page images
- Louis supplied an unmarked copy of the PDF. Its text is identical to the copy the decks were built from (pdftotext diff: 0 lines), so no card changed.
- Pages 2, 3 and 4 of the old images carried highlighting; they are re-rendered from the unmarked copy (pages 5-27 were already pixel-identical). Added `tools/render_pages.py`.
- Tests: all passed.

## 2026-10-28 — Select ALL format (approved by Louis)
- Learn no longer offers a list answer as one bundled choice: every list is one checkbox per item; Learn's recall steps hide the number correct.
- Feedback names each item that belonged but was left unchecked ("What you missed"), each drug with its own fact.
- Reason: bundled ("complex", Type K) choices can be answered by recognizing one item (Haladyna, Downing & Rodriguez 2002; Couch, Hubbard & Brassil 2018).
- Tests: all passed (new Learn checks in tests/ui.js).

## 2026-11-01 — offline copy and saved progress (approved by Louis)
- `sw.js` deleted every cache not named for the current version. Cache Storage is shared by all of lglouis3-create.github.io, so a BDK update deleted the Medicinal-chemistry drill's offline copy. Cleanup now deletes only `bdk-*` caches.
- The saved copy is now also used when the network answers slower than 3.5 s.
- When the browser refuses to save (storage full, blocked, private window), `store` keeps the value for the visit and shows one notice pointing to Export progress; the site asks the browser to keep its storage (not in Firefox, which would show a popup).
- New `tests/offline.js` (4 checks fail on the previous code). Tests: all passed (data, ui, refresh, cram, offline, regression). Commit `c78e78d`, version v16.

## 2026-11-01 — Home Screen card (approved by Louis)
- Study (until "Not now") and Progress show a Home Screen card. On iPhone and iPad in Safari it gives the steps Export progress → Add to Home Screen → Import progress in the new copy, because a Home Screen copy keeps its own storage, separate from Safari's (WebKit bug 181849), and Safari deletes a site's saved data after 7 days without use unless it is on the Home Screen (webkit.org/tracking-prevention). Other browsers with an install prompt get an Install BDK button. Version v17.
- Tests: data, ui, refresh, cram, offline and home passed; new `tests/home.js` (19 checks).
- Open: `regression` failed once in 4 runs today ("right answer graded wrong" on the pick-the-item question "Which of these is a key side effect of penicillin V potassium (PO), …?"; two cards share that text, answers "Diarrhea" and "Hypersensitivity reactions"). It passed on re-runs of both v17 and v16. Cause not found; check whether a choice list can contain the other card's answer.

## 2026-11-01 — answer history (approved by Louis)
- Every answer is now also kept in an answer history (`bdk2:log`: time, card code, right or wrong, mode), for fitting the memory model to Louis's own answers when BDK moves to FSRS-7 with the kit. Scheduling is unchanged. Export carries it, Import merges it, Reset clears it; if the browser refuses to save it, the oldest half is dropped so progress keeps saving. Version v18.
- Tests: all passed (data, ui, refresh, cram, offline, home, history, regression); new `tests/history.js` (12 checks).

## 2026-11-02 — daily review (Monday: code and performance)
- Tests: all passed (data, ui, refresh, cram, offline, home, history, regression). Regression re-run: passed again.
- Open item from 2026-11-01 (regression failed once on the penicillin V potassium "pick the item" question): checked every pair of "pick the item" cards that share a question text. No card's wrong choices ever contain the other card's answer, so the choices are fair and the cause is not in the site code. 1 failure in about 6 later runs, none reproduced; most likely timing in the test. Left as is; watch for a repeat.
- No site file changed, so no version bump. No new questions for Louis.

## 2026-11-05 — My drug lists (requested by Louis)
- Study step 1 can use a drug list instead of PDF pages; lists are made by pasting a slide's list or searching, and each pasted line is matched to the BDK list.
- Checked against Louis's "Possible medications" slide: 18 of 19 lines match exactly; "Methylphenidate (Focalin XR, Focalin)" is flagged because on the BDK list Focalin is dexmethylphenidate (p19), and both drugs are offered unchecked.
- "BDK page" prints the list in the PDF's layout and wording; "See above" (opioid boxed warnings) gets the p25 list added and labeled.
- Fixed while testing: topic counts in Study counted the selected pages instead of the list; the UI color check depended on which question came up first.
- Tests: all passed (new tests/lists.js).

## 2026-11-05 — course list "OSCE Fall 2026" (requested by Louis)
- Louis asked for a list labeled "OSCE Fall 2026". The PDF he mentioned did not arrive in the session; Drive holds `APC-III-Week-11-OSCE-Prep_2026.pdf` (Dr. Lahoud, October 26, 2026), whose "Possible Medications" slide has the same 19 lines as the screenshot sent earlier the same day.
- `data/course-lists.json` holds the list (21 drugs); the app adds course lists to each student's lists once. Methylphenidate and dexmethylphenidate are both included because the slide writes "Methylphenidate (Focalin XR, Focalin)" and on the BDK list Focalin is dexmethylphenidate (p19); Louis can remove either.
- Tests: all passed.

## 2026-11-19 — Today's plan follows "Answer with" (requested by Louis)
- Louis: Today's plan kept showing typed questions with no multiple-choice-only option. Cause: the plan starts a Learn session, and Learn's recall steps chose typed or self-check answers; the "Answer with" setting applied to Cram only.
- The setting now applies to Today's plan, Learn and Cram, shows every day on the quiz banner, and shows in Study step 3 for Learn. Multiple choice: no typed or self-check questions; Select ALL: only list answers.
- Today's plan has "Covers" chips: reviews due and each page of the next quiz can be turned off.
- Tests: all passed (new tests/plan.js).

## 2026-11-29 — every question for the final (requested by Louis)
- Review for the cumulative final (11/30): Cram covered at most 180 cards (90 min), the banner counted all 3,510 questions, and nothing led through every question.
- Added "Every question for <quiz>" on the quiz banner: Seen X of N, a per-page list, and a pass through every unseen question page by page, topic by topic. The set is the quiz questions plus key side effects, boxed warnings and other notes (1,796 for the final). Today's plan, Cram and Learn from the banner use the same set; a "Quiz prep" preset selects it in Study.
- Cram has no time limit (Louis): it holds every card not yet known, and pages take turns.
- The daily review task is disabled since 2026-11-09 (its prompt since 2026-11-03: prepare pull requests only, never publish); left as is.
- Tests: all passed (new tests/cover.js).

## 2026-11-30 — List: page numbers scroll; tap a term (requested by Louis)
- Bug: the List tab's page-number chips were #links; the fragment change fired the Back handling and sent the student to Study. They are now buttons that scroll to the page, and Back ignores a fragment change that is not its own.
- New: tap a category (table, or under a page in PDF pages), or an indication or key side effect in an opened row, to see every drug sharing it, with shared and own items split, similar terms, compare, learn and save-as-list.
- Tests: all passed (new tests/terms.js). A usability audit is running; its fixes follow separately.

## 2026-11-30 — usability pass (requested by Louis)
- Audit: 5 lenses (Study, answering, List/Compare, Progress/navigation, accessibility/speed) at 390x844 and 1000x750, each finding re-checked by a second agent; 39 findings, all reproduced.
- Fixed: Start bar covered the banner (now only over steps 1-3, and it names its mode); Today's plan opened a 1,796-card round on the final's day (now 50 per session, "Start next 50", from Study, Progress and the Learn end screen); Next/Continue pinned to the bottom after an answer; essential knowledge closed in feedback; End in the header plus "Keep going (N left)"; phone List rows stacked; wide layout on iPad for List, Compare, term and drug-list pages; search matches every word and ignores hyphens; Compare chips stay in place; the update card no longer covers Start, Next or the glossary; starting a session asks before ending a paused one; sessions open at the top; Back to the List keeps the search and open rows; touch targets 40-44 px.
- An independent review of the changes found 15 defects (among them: sessions opening scrolled down, Progress ignoring the 50-card limit, one-letter search words matching everything); all fixed before publishing.
- Not done from the audit (for later): Progress page length and Export placement, an in-app PDF page viewer, two-column answer feedback on iPad, tooltips on touch, sticky page-number row.
- Tests: all passed.

## 2026-12-13 — APC IV quiz schedule (requested by Louis)
- Louis asked to remove the APC III quiz dates and load the APC IV dates. Source: "Drug and Calculations Quizzes PHAR 4237 – APC IV Spring 2027" sheet (Quiz/Exam Content table) in his Drive.
- `QUIZZES` now holds Quizzes 1-7 (Mon 1/4 to Mon 3/1), cumulative Quizzes 8 (3/15, pages of Quizzes 1-4) and 9 (3/22, pages of Quizzes 5-7), and the final (4/5, all pages), each with its calculation chapters. No lab-week quizzes, so the lab-day picker no longer shows. Saved progress is unchanged.
- Tests moved to the new dates: `QUIZ_DAY` is 2027-01-03 (day before Quiz 1), the cram and plan tests use Quiz 1's pages (2-5), `FINAL_EVE` is 2027-04-04.
- Tests: NOT RUN. This cloud session cannot download Playwright's browser (downloads are turned off here). Checked instead: `node --check assets/app.js`; a script confirming every date is a Monday in order, every page exists in `data/decks.json`, Quiz 8 and 9 pages equal the union of Quizzes 1-4 and 5-7, and Quizzes 1-7 cover all 26 pages. Run `tests/run-all.sh` in a session that has Chromium.

## 2026-12-16 — fresh publish (requested by Louis)
- The GitHub Pages publish of the APC IV schedule (commit e273ea8) timed out on 12/13 and then sat queued through two restarts. Louis chose a fresh publish: the stuck run was cancelled and this commit starts a new one.
- Also updated `CLAUDE.md` rule 4 to name the APC IV quiz sheet as the source of `QUIZZES`.

## 2026-12-16 — dates on every quiz chip (requested by Louis)
- Louis: the weekly quiz buttons showed pages but no date (only Weeks 11, 12 and Final showed one). Each quiz chip in Study step 1 and in the List tab now shows its date, then its pages for weekly quizzes (e.g. "Mon, 1/4 · p2,3,4,5"); cumulative chips keep the date only.
- Tests: NOT RUN (no Chromium download in this session); `node --check` passed. No test reads the chip text.

## 2026-12-16 — navigation restructure (on branch `nav-restructure`, waiting for Louis)
- Audit at phone width (390 px), before: the Study screen held the quiz dashboard and the session builder together, 95 controls over 4,674 px. It had three "Learn" starts, two "PDF pages" buttons and two "Answer with" choosers. List and Compare were separate tabs.
- After: four tabs, **Today** (next quiz, Cram/Last look on quiz eve, Today's plan, one Answer-with chooser, every question, PDF pages link, Practice button), **Practice** (steps 1-3 only), **Drugs** (List and Compare behind one switch; term and list pages stay in this tab), **Progress**. The site opens on Today. A session's end screen returns to the tab it was started from.
- Today's plan said "All done" when no new cards were due yet (new cards start 14 days before a quiz); it now says "Nothing due today" and names the day new cards start.
- Code: screens are declared once in `VIEWS` (tab, wide layout, how to redraw), in place of the `showScreen` switch, the `go` map, the `WIDE` set and 15 `setNav` calls. Duplicate `.trailbar`/`.scrollhead` CSS rules merged into one each.
- New `tests/nav.js` (14 checks). Tests that expected the builder on the first screen now open Practice (`open(..., { screen })` in `tests/lib.js`).
- Independent review (a reviewer agent that did not write the change, diff `main...3781e49`): no blocking bugs. Fixed: the four tabs overflowed by 2 px at 375 px width (tab padding 7 → 5 px); Back after a reload opened Practice (now Today); end-screen labels could name the wrong tab (Last look from Today, starts from Progress or list pages, refresh mid-session); Cram with no cards left went to Practice; the highlighted tab now carries `aria-current="page"`; the List/Compare switch buttons are `type="button"`; a Progress tip and the README still named the old Compare/List tabs. Not covered by the review: screen readers, print, iPad width.
- Behaviour change, intended: Today no longer has one-tap "Learn these pages", "Practice test (25)" and "Match" for the quiz pages (Today's plan and Every question cover the quiz pages; a test or Match on them is Practice → quiz chip → mode).
- Preview: `tools/build_preview.py` builds `/BDK/preview-nav/` with progress under `bdk2-navpreview:*` (`/preview/` and `bdk2-preview:*` are reserved for the kit migration, at the kit session's request).
- Practice step 2 regrouped after Louis's screenshot (two "One fact at a time" buttons; unclear "BDK quiz questions" and "Safety only"). Chips now sit under the PDF's column headings (p2 header row): *BDK table columns* (Pharmacologic category, Generic ↔ brand name, Classification (Rx / OTC / schedule), Common indications) and *Essential Knowledge column* (Key side effects + US boxed warnings, Other notes, One fact at a time); Organisms appear only when an infectious disease page is chosen. Quick picks: Quiz questions, Everything, Essential Knowledge (was "Safety only", same topics), Whole table (was "Quiz prep", same topics). The "One fact at a time" preset was removed (the chip does the same). Topic ids and saved settings are unchanged; no card changed.
- Practice step 2 wording: the Essential Knowledge note no longer says Other notes asks for "a drug's whole list" (most drugs have one note); it says the difference is direction (drug → its line vs. one item → its drug).
- Accessibility fixes from the 2026-12-16 design check: text below 12 px raised to 12 px; card and control borders now at least 3:1 against their background in all three themes (lowest measured: light 3.37, blue 3.54, dark 3.44), separator lines kept lighter as `--divider`; `.backbtn` base rule uses the text colour it already rendered in (13.15:1).
- Louis asked to split "Key side effects + US boxed warnings": now two buttons, Key side effects (`kse`) and US boxed warnings (`bw`). Saved settings holding the old `safety` id open with both selected. No card changed.
- Second independent review (diff `706766e..fde425c`): no bug in the split or the migration. Fixed: a hidden Organisms-only choice now says "Pick at least one topic"; the Whole table hint says organisms on the infectious disease pages are not included; a match-list edge colour.

## 2026-12-16 — navigation restructure published (approved by Louis)
- Louis: "Yes and please update and publish the new site." `nav-restructure` merged into `main`, version bumped, `/BDK/preview-nav/` removed (its `bdk2-navpreview:*` progress stays only in browsers that used the preview). `tools/build_preview.py` kept for later previews.
- Tests: all passed before publishing.
