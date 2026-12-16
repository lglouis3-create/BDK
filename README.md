# BDK Quiz

A static practice site and Quizlet deck set for the 2026-2027 Basic Drug Knowledge (BDK) list ("BDK List Revised May 2026"), organized page by page like the PDF (pages 2-27).

## The site

- **Tabs:** **Today** (what to do now), **Practice** (build your own session), **Drugs** (the list and side-by-side compare), **Progress**. The site opens on Today. During a quiz no tab is highlighted; a session's end screen returns to the tab it was started from ("Back to Today" or "Back to Practice").
- **Today tab**
  - **Next-quiz banner** (APC IV Spring 2027 schedule, from the Drug and Calculations Quizzes sheet): your quiz date, the pages and calculation topic, predicted recall on quiz day; on the day before and the day of the quiz, **Cram** and **Last look**.
  - **Today's plan:** reviews due plus up to 20 new cards a day for the next quiz, starting 14 days before it (every unstudied quiz card in the last 2 days); before that the plan names the day new cards start. Its **Covers** chips turn reviews due and each page of the next quiz on or off. **Answer with** (one chooser) sets how Today's plan, Learn and Cram ask.
  - **Every question for the quiz**, a link to the quiz's PDF pages, and a **Practice** button.
- **Practice tab:** **1 What to study** (PDF pages, color-coded with the PDF's header colors, or My drug lists) · **2 What to practice**, grouped like the BDK table's columns: *BDK table columns* (Pharmacologic category, Generic ↔ brand name, Classification (Rx / OTC / schedule), Common indications), *Essential Knowledge column* (Key side effects + US boxed warnings, Other notes, One fact at a time), and *Infectious disease pages* (Organisms, shown only when such a page is chosen); quick picks: Quiz questions, Everything, Essential Knowledge, Whole table · **3 How** (mode and count).
- **Every question for a quiz** (quiz banner): "Seen X of N" over the quiz questions plus key side effects, boxed warnings and other notes, a per-page list, and a pass through every unseen question page by page and topic by topic ("Again" once a page is done). Today's plan, Cram and Learn from the banner use the same set.
- **Modes**
  - **Learn:** rounds of 7. A new card is answered right three times (multiple choice, then recall twice, spaced apart; a list answer is one checkbox per item, never one bundled choice, and the recall steps do not show how many are correct); a card you already know needs one recall; a miss starts it over later in the round.
  - **Test**, **Scroll** (all questions on one page), **Written**, **Flashcards**, and **Match** (6 pairs per board, a wrong pair adds 1 second, best times saved).
  - **Cram** (quiz today or tomorrow): no time limit; works through every card not yet known, pages taking turns; skips cards whose predicted recall on quiz day is already 90%+, asks you to guess each unfamiliar card first (the guess is not graded; trying before studying helps the answer stick), shows the answer, then tests it at growing gaps (2 right to finish; a miss comes back 3 cards later). Choose how it asks (on the quiz banner or in step 3; the same "Answer with" setting also applies to Today's plan and Learn): **Mixed** (multiple choice, then recall), **Multiple choice**, **Select ALL** (only list-answer questions, as checkboxes) or **Written** (typed; list answers stay checkboxes and long answers are self-checked). Ends with **Last look**: one page of the cards you missed plus the weakest remaining cards, to read right before the quiz.
  - List answers (ALL / Select ALL) use checkboxes. A wrong answer shows **what you picked**: the drug that answer belongs to, with a Compare link. Items that belonged but were left unchecked are named under **what you missed**, each drug with its own fact.
  - **One fact at a time** (Essential Knowledge column in Practice step 2): every side effect, boxed warning and other note on its own.
    - *Which drug?* (685): "On p27, which drug has the key side effect: Ototoxicity?"; a fact several drugs share is Select ALL. Facts listed for more than half of a page's drugs are skipped. A drug that lists the same effect in other words (e.g. "Nausea/vomiting" next to "Nausea", or "Bone marrow suppression" next to "Thrombocytopenia") is left out of the choices. When the PDF wording names the drug, the question shows "[this drug]" and the PDF wording appears after you answer.
    - *Pick the item* (987, side effects and boxed warnings only): "Which of these is a key side effect of cisplatin (Kemoplat)?"; wrong choices are other drugs' items, never this drug's own items or look-alikes. Always multiple choice; not used in Flashcards.
- **My drug lists:** in Practice step 1, switch from PDF pages to My drug lists. Paste a list from a slide or handout (one drug per line, brands in parentheses) and each line is matched to the BDK list: exact matches are checked, a brand that belongs to a different drug is flagged with both drugs offered and neither checked, and drugs not on the list are named. Study a list in any mode (a Select ALL or "which drug?" question counts only when every drug in its answer is on the list). **BDK page** lays the list out like the PDF (same columns and wording, a header bar per source section, merged cells, the legend for the abbreviations used) and prints on landscape paper or saves as a PDF. Lists are kept in this browser. Lists from course materials in `data/course-lists.json` (now: **OSCE Fall 2026**, from the APC III Week 11 OSCE Review slide "Possible Medications") are added to each student's lists once; a student can edit or delete them.
- **Tap a term:** in the Drugs tab, tap a pharmacologic category (in the table, or under a page in PDF pages), or open a row and tap an indication or key side effect, to see every drug on the list that shares it: what the whole group shares, what each drug has that the group does not, similar terms, and buttons to compare side by side, learn the group, or save it as a drug list. The page-number buttons scroll to that page in both views.
- **Compare** (Drugs tab, "Compare side by side"): up to 5 drugs side by side (whole class or one at a time); bold = differs, gray = shared; "only differences" toggle; learn them together. Mixed-up pairs from wrong answers and Match are listed here. Opening Compare from a question pauses your session; **Back to your questions** returns to the same screen.
- **Progress tab:** predicted recall on quiz day, due reviews, accuracy by question type, readiness by page, mixed-up drugs, trouble cards, daily activity, suggested next steps, export/import.
- **Memory model:** FSRS-4.5 (default parameters). Each card's memory strength is the number of days until predicted recall falls to 90%; a right answer raises it (more after a longer gap), a miss lowers it and brings the card back today; only the first answer of the day counts; reviews are moved up to the day before the quiz covering the card's page. Familiar = 2+ days, mastered = 7+ days.
- **Colors and definitions:** Category (teal) and Indications (pink) have their own color in every drug entry, question label, Compare row and List column; after you answer, the row the question asked about is highlighted. Medical terms in indications, side effects, boxed warnings and notes are underlined: tap one for a plain-language definition (written for this site, not quoted from a reference) and a MedlinePlus search link. The definitions are in `data/glossary.json`.
- **Drug list** (Drugs tab, "List"): pick a quiz (Week 1 … Final, or All pages) to show only its pages, and switch between **Table** and **PDF pages** (images of the PDF pages, `pages/p<n>.webp`; tap one to open it full size). On Today, **Read this quiz's PDF pages** opens the next quiz's pages. Search always looks at every page. Each page's table under its PDF header color with its footer legend; essential knowledge in sections (key side effects, boxed warnings, other notes; class-shared side effects grayed); Quizlet deck download.
- **Layout:** the Start bar belongs to Practice (steps 1-3) and names its mode; Next/Continue stays at the bottom of the screen after an answer; End is in the header and the score screen offers "Keep going"; on a phone each List row is a stacked block; List, Compare, term and drug-list pages use an iPad's width; controls are 40-44 px tall. Today's plan runs 50 cards per session.
- **Back:** a Back button (in place of the logo) returns to the previous screen; leaving a quiz for another tab pauses it, and a "Back to your …" bar returns to the same question. The phone's back gesture works the same way.
- **Updates:** when a new version is published, a card offers **Refresh**; the page reloads and comes back to the same screen and question (an answered question moves on to the next one, and nothing is recorded twice).
- **Themes:** Auto, Light, Dark, Blue. **Offline:** installable, works without a connection after the first visit. Progress stays in the browser.

## The decks

Each source page gets its own files: `BDK_p<page>_<Section>_Cards.txt`, `_SelectALL.txt`, `_EssentialKnowledge.txt`, and `_Organisms.txt` on Infectious Diseases pages. One card per line, `Question<TAB>Answer`, UTF-8, LF line endings. In Quizlet, import with **Tab** between term and definition and **New line** between cards.

## Rebuilding from the PDF

```sh
pip install pdfplumber
python3 tools/extract.py 2026-2027-Basic-Drug-Knowledge-List.pdf pages.json
python3 tools/extract.py 2025-2026-Basic-Drug-Knowledge-List.pdf pages_prior.json
python3 tools/build.py pages.json pages_prior.json out/
cp out/decks.json data/decks.json
cp out/BDK_2026-2027_Quizlet_Decks.zip downloads/
```

- `extract.py` reads each page's table and its footer legend, and records which drugs share a merged cell (from the drawn cell rectangles), so a merged notes cell becomes one card naming every drug in it.
- `render_pages.py` renders the PDF's pages 2-27 to `pages/p<n>.webp` for the PDF pages view in the Drugs tab (use an unmarked copy of the PDF).
- `norm.py` undoes text-extraction artifacts only (displaced subscripts such as "Alpha2", hyphens at line breaks, font ligatures).
- `build.py` writes the decks, runs the audit (every drug present, one tab per line, no duplicates or empty fields, ONLY/ALL matching item counts, Select ALL groups of 2+), and writes `build_report.md` with card counts, abbreviation sources, items flagged for review, and differences from the prior-year list.

## Tests and daily review

`tests/run-all.sh` serves the site locally and runs the browser tests (Playwright with Chromium): `data` (card content checks), `ui`, `refresh`, `cram` and `regression` (every question answered through the site). A scheduled Claude session follows `docs/daily-review.md` each morning, logs to `reviews/LOG.md`, and lists anything that needs a decision in `reviews/OPEN_QUESTIONS.md`. `tools/bump-version.sh` updates the version in `assets/app.js`, `version.json` and `sw.js` together.

## Running locally

```sh
python3 -m http.server
# open http://localhost:8000
```
