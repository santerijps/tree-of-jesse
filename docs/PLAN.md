# Tree of Jesse — Website Plan

A static, bilingual (English / Finnish) website that walks visitors through the Orthodox
Nativity Fast with the daily **Tree of Jesse** readings: one passage of salvation history per day,
each with its own symbol, ending with the Nativity of Christ.

Status: **planning** — open questions are listed in section 12.

### Decisions so far
- English text: **World English Bible** (with deuterocanon).
- Finnish text: **Raamattu 1933/38**, with **Biblia 1776** for Tobit, Baruch and Daniel 3:24–90
  (clearly labelled). KR92 is not pursued.
- Scope: **40 fast days + 12 days of Christmas** (15.11.–5.1.).
- People in the symbols: **stylised icon figures** (flat, icon-like, with halos).
- Calendar: **new calendar only**.
- Each day gets a **commentary** on typology and symbolism (see 4.2).
- SVG licence: **CC BY-SA 4.0**.
- Theological and Finnish review: **a priest or deacon** checks all written content before launch.
- Address: **https://santerijps.github.io/tree-of-jesse/** (Astro `base: '/tree-of-jesse/'`).
- Extras (progress tracking, printable ornaments, children's version): **later**.
- Missing symbols: **C7 = palace**, **C9 = three gifts**.
- Package manager and script runner: **Bun**; Astro and Playwright run on Node.

### Bible text sources (milestone 2)
- English: **World English Bible Updated** (eBible.org `engwebu`, public domain, uses "the LORD").
  Daniel 3:1–88 comes from its Greek Daniel, which has Septuagint numbering.
- Finnish: **Pyhä Raamattu 1933/38** and **Biblia 1776** from getBible.net (`pyharaamattu1933`,
  `finnish1776`), both listed as public domain by CrossWire. The 1933/38 file also contains
  deuterocanonical books of unknown origin; they are **not** used.
- Lookup uses English (NRSVA) numbering; Finnish pages show the original Finnish numbering.
- **Known gaps in Finnish** (shown on the page as "not yet available"): Baruch 3:36–38 (Day 34)
  and Tobit 12:15 (Day 26). Both the getBible file and CrossWire's FinBiblia module have these
  defects, and their original source (finbible.fi) is gone. The verses can be typed into
  `scripts/manual-verses.json` from a printed or scanned Biblia 1776.
  Biblia 1776's Tobit follows a different textual tradition, so its verse numbers differ slightly.

---

## 1. Goals

1. On landing, the visitor immediately sees **one clear call to action: "Today's reading"**.
2. Every day of the fast can be reached in one or two clicks, through several navigation views.
3. Outside the fast: a warm message, a countdown to the next fast, and full access to all readings.
4. Reverent, festive, "ancient" look (manuscript / Byzantine) that is still a fast, modern, usable site.
5. WCAG 2.2 level A and AA.
6. English and Finnish, with equal quality.
7. Pure static output, hosted on GitHub Pages, no server, no tracking.

---

## 2. The reading plan (source: Antiochian Archdiocese, "Advent Reading for the Jesse Tree")

The PDF has **40 days of the fast + 12 days of Christmas**. Day 1 is 15 November, day 40 is
24 December (15–30 Nov = 16 days, 1–24 Dec = 24 days). Christmas day 1 is 25 December, Christmas
day 12 is 5 January (the eve of Theophany). Dates are fixed every year (new calendar), so a day
number always maps to the same date.

| Day | Date | Title | Symbol | Reading |
|---|---|---|---|---|
| 1 | 15.11. | The Creation of the World | sun | Genesis 1:1–2:4 |
| 2 | 16.11. | Creation of Man | two people | Genesis 2:4–25 |
| 3 | 17.11. | Expulsion from Paradise | fruit | Genesis 3:1–24 |
| 4 | 18.11. | Noah | rainbow | Genesis 6:9–22; 7; 8 |
| 5 | 19.11. | Abraham | constellation of stars | Genesis 12:1–7; 15:1–6; 17:1–9 |
| 6 | 20.11. | Sacrifice of Isaac | altar | Genesis 22:1–18 |
| 7 | 21.11. | Jacob's Ladder | ladder | Genesis 28:10–17 |
| 8 | 22.11. | Joseph and his Brothers | coat of many colours | Genesis 37:3–35 |
| 9 | 23.11. | Joseph's Elevation | cow | Genesis 41; 42; 43; 45:1–16 |
| 10 | 24.11. | Israel's Blessing for Judah | lion | Genesis 49:1–2, 8–12 |
| 11 | 25.11. | Infant Moses | basket | Exodus 1:8–22; 2:1–10 |
| 12 | 26.11. | Moses and the Burning Bush | burning bush | Exodus 3:1–20 |
| 13 | 27.11. | Plagues | frog | Exodus 6:29–7:6; 7:14–8:15; 11:1; 12:1–13, 28–32 ⚠ |
| 14 | 28.11. | Israel Passes Through the Red Sea | parted sea | Exodus 13:20–22; 14; 15:1–19 |
| 15 | 29.11. | Water in the Wilderness | staff | Exodus 15:20–16:1; 17:1–7 |
| 16 | 30.11. | The Commandments | stone tablets | Exodus 24:12–18 |
| 17 | 1.12. | Ruth | sheaf of wheat | Ruth 1–4 |
| 18 | 2.12. | Birth of Samuel | horn | 1 Samuel 1:1–2:10 |
| 19 | 3.12. | Samuel and Eli | lamp | 1 Samuel 3:1–20 |
| 20 | 4.12. | David the Anointed King | sheep | 1 Samuel 16:1–13 |
| 21 | 5.12. | David and Goliath | sling | 1 Samuel 17:1–11, 32–54 |
| 22 | 6.12. | David the Psalmist | footstool | Psalm 110 (LXX 109) ⚠ |
| 23 | 7.12. | King Solomon | crown | 1 Kings 1:32–40; 2:1–4, 10, 12; 3:5–14 |
| 24 | 8.12. | Elijah the Prophet | burning rock (altar) | 1 Kings 18–19; 2 Kings 2:1–14 |
| 25 | 9.12. | Jonah the Prophet | whale | Jonah 1:1–4:11 |
| 26 | 10.12. | Tobias | fish | Tobit 6:1–9:6; 11:2–19; 12:6, 11–22 ⚠ deuterocanonical |
| 27 | 11.12. | Emmanuel | scroll | Isaiah 7:10–16; 8:1–4, 8–10 |
| 28 | 12.12. | Rejoicing Foretold | throne | Isaiah 9:6–7; 11:1–10 |
| 29 | 13.12. | Visits of Kings Foretold | kings with camels | Isaiah 60:1–7 |
| 30 | 14.12. | Daniel | stone smashing a statue | Daniel 2:31–36, 44–45 |
| 31 | 15.12. | The Three Holy Youths | flames | Daniel 3:1–88 (LXX numbering) ⚠ deuterocanonical part |
| 32 | 16.12. | God's Dwelling | Ark / Temple | Exodus 40; 1 Kings 8 |
| 33 | 17.12. | Prayer of Habakkuk | mountain with a cave | Habakkuk 3:2–19 |
| 34 | 18.12. | Wisdom, Word and Power of God | open book | Baruch 3:36–4:4 ⚠ deuterocanonical |
| 35 | 19.12. | Birth and Star Foretold | star | Micah 5:1–4 (LXX/Heb. numbering; Eng. 5:2–5) ⚠ |
| 36 | 20.12. | Zechariah | censer | Luke 1:5–25 |
| 37 | 21.12. | The Annunciation | angel | Luke 1:24–38 |
| 38 | 22.12. | The Visitation | Mary | Luke 1:39–56 |
| 39 | 23.12. | Joseph the Betrothed | Joseph | Matthew 1 |
| 40 | 24.12. | Journey to Bethlehem | manger | Luke 2:1–5 ⚠ (PDF says "Luke 1:1-5", a typo) |
| C1 | 25.12. | The Nativity | infant Jesus | Luke 2:6–7 |
| C2 | 26.12. | Light of the World | radiant light | John 1:1–5, 10–14 |
| C3 | 27.12. | The Angels' Announcement | angel with trumpet | Luke 2:8–14 |
| C4 | 28.12. | The Shepherds Prepare | standing shepherd | Luke 2:15 |
| C5 | 29.12. | The Shepherds Visit | kneeling shepherd | Luke 2:16–20 |
| C6 | 30.12. | Star of Bethlehem | star | Matthew 2:1–2 |
| C7 | 31.12. | The Wise Men Visit Herod | *(none given — propose: palace)* | Matthew 2:3–7 |
| C8 | 1.1. | The Naming of Jesus | banner | Luke 2:20–21; Genesis 17:1–14 |
| C9 | 2.1. | Visit of the Wise Men | *(none given — propose: three gifts)* | Matthew 2:9–12 |
| C10 | 3.1. | Flight into Egypt | sword | Matthew 2:13–23 |
| C11 | 4.1. | Song of Zechariah | dove | Luke 1:57–64, 67–80 |
| C12 | 5.1. | John the Baptist | sandal | Luke 3:1–22 |

⚠ = needs a decision or a fix before data entry:

- **Day 13**: the PDF line is garbled ("6:29- 7:6; 14- 8:15"). Read as 7:14–8:15 above.
- **Day 40**: "Luke 1:1-5" must be Luke 2:1–5 (the census and the journey).
- **Days 22, 35**: Psalm and Micah verse numbering differ between Hebrew/Protestant and
  Septuagint/Orthodox traditions. Show both where they differ, e.g. "Psalm 110 (109)".
- **Days 26, 31, 34**: Tobit, the Greek additions to Daniel 3 (Prayer of Azariah and Song of the
  Three Youths, verses 24–90), and Baruch are not in Protestant Bibles. The chosen translations
  must include them (see section 5).
- Some readings are long (Days 9, 17, 24, 25, 26, 31, 32). The page shows the full text, with the
  passage split into its parts and a "jump to section" list for long readings.

The Christian-era days (C1–C12) are optional; see question 3.

---

## 3. Site map and URLs

Language prefix on every page, so each language is a separate, shareable, indexable URL.

```
/                         → language picker; auto-redirects to /en/ or /fi/ by browser language
/en/                      → Home: today's CTA (or countdown), short intro, the Tree
/en/day/1/ … /en/day/40/  → Reading pages for the fast
/en/christmas/1/ … /12/   → Reading pages for the 12 days (if in scope)
/en/calendar/             → Calendar view (Nov / Dec [/ Jan] month grids)
/en/readings/             → List view grouped by era
/en/nativity-fast/        → About the Nativity Fast
/en/tree-of-jesse/        → About the Tree of Jesse
/en/about/                → Sources, translations, image credits, licences, accessibility statement

/fi/                      → Etusivu
/fi/paiva/1/ … /fi/paiva/40/
/fi/joulu/1/ … /fi/joulu/12/
/fi/kalenteri/
/fi/lukukappaleet/
/fi/joulupaasto/
/fi/iisain-puu/
/fi/tietoa/
```

Each page has `<link rel="alternate" hreflang>` to its twin, and the language switcher goes to the
**same** page in the other language, not to the home page.

---

## 4. Pages and views

### 4.1 Home
- **During the fast (15.11.–25.12., or –5.1.)**: large heading with the day ("Day 21 of the
  Nativity Fast · 5 December"), today's symbol, the title, and one primary button
  **"Read today's passage →"**. Underneath: "days until the Nativity" and a slim progress bar.
- **Outside the season**: a calm message (e.g. "The Nativity Fast begins on 15 November"),
  a countdown in **days** (static, no ticking seconds; avoids auto-updating content issues under
  WCAG 2.2.2 and suits the tone), and an invitation to read any day now.
- Below either state: the **Tree** (4.4) and short links to the two "About" pages.
- "Today" is computed in the visitor's browser, in their local time zone. Without JavaScript, the
  page still works: it shows the Tree and the calendar link instead of the "today" button.

### 4.2 Reading page (the main view)
- Breadcrumb / day label: "Day 21 · Saturday 5 December".
- The symbol (large SVG in a gilded medallion), title, and the reference(s).
- The Bible text: headings for each part of a multi-part reading, verse numbers as small
  superscripts (hideable), an illuminated drop cap on the first letter.
- **Commentary** (after the text, in its own section with a heading, about 150–300 words):
  - *The story in brief*: a few sentences placing the passage in salvation history.
  - *Typology*: how the passage prefigures Christ, the Theotokos or the Church, as the Church
    Fathers and the hymns of the season read it. Examples: Jacob's ladder and the burning bush as
    types of the Theotokos, Isaac carrying the wood as a type of the Cross, Jonah as a type of
    the Resurrection, the three youths unburnt in the furnace like the Virgin unconsumed by the
    divine fire.
  - *The symbol*: why this ornament was chosen and what it points to.
  - Where possible, a short line from the Nativity Fast hymnography or a Father, cited. Only
    public-domain or very short quotations.
  - Written in English and Finnish by me, then checked by a priest or deacon. The text is stored
    in Markdown files per day and language (`src/content/commentary/{en,fi}/day-01.md`), so the
    reviewer can comment on plain text.
- **Previous / next** day buttons (large targets), and "Back to the Tree" / "Calendar".
- Keyboard: ← / → go to previous/next day (only when focus is not in a form field; documented on
  the page and via `aria-keyshortcuts`).
- Translation name and copyright line under the text.
- Print stylesheet: a reading prints cleanly on one or two A4 pages (families often read at the
  table).

### 4.3 Calendar view
Month grids (November, December, optionally January) with weekdays starting on Monday in Finnish
and per locale in English. Each fast day shows its number and symbol. Today is outlined; past days
are shown as "read" (filled). Built as a real `<table>` with proper header cells, each day a link
with a full accessible name ("Day 21, 5 December: David and Goliath").

### 4.4 The Tree (the signature view)
An illustrated vine growing from the root of Jesse (Isaiah 11:1) with the 40 (+12) symbols as
ornaments on its branches, from Creation at the root to the Nativity at the top. Past days are
lit in gold, today glows softly, future days are shown as outlines.

Accessibility: the tree drawing is decorative; the ornaments are an ordered list of links laid out
over it with CSS. Screen readers and keyboard users get a logical "Day 1 … Day 40" list, tab order
follows the days, and each target is at least 44×44 px (beyond the 24×24 AA minimum). On narrow
screens the tree becomes a vertical vine with one ornament per row.

### 4.5 List view ("All readings")
Grouped by stage of salvation history, which also teaches the structure:
1. Creation and the Fall (1–3) · 2. Noah and the Patriarchs (4–10) · 3. Moses and the Exodus
(11–16) · 4. Judges and Kings (17–23) · 5. The Prophets (24–35) · 6. The Gospel (36–40) ·
7. The Twelve Days of Christmas (C1–C12).

### 4.6 About the Nativity Fast / About the Tree of Jesse
Original text written for the site in both languages, based on the ortodoksisto.fi booklet
(paraphrased and credited with a link, not copied). Proposed contents:

**Nativity Fast**: 40 days from 15.11. to 24.12.; also called St Philip's Fast (Filipovka), since
his feast is 14.11.; lighter than Great Lent (fish, wine and oil on most days; Wednesdays and
Fridays strict); the forefeast 20.–24.12. and the strict Christmas Eve; violet as the liturgical
colour; "Christ is born, glorify Him!" first sung at the Entry of the Theotokos (21.11.); the
Sundays of the Forefathers and of the Fathers; feasts along the way (St Catherine 25.11.,
St Andrew 30.11., St Barbara 4.12., St Nicholas 6.12., St Lucia 13.12., St Ignatius 20.12.);
fasting of body and spirit (prayer and almsgiving), with moderation and in community;
the Karelian names *syyspyhälasku* and *rastavanpyhä*; a short note on the history and the link
to Theophany.

**Tree of Jesse**: Isaiah 11:1 ("a shoot from the stump of Jesse"); Jesse as David's father; the
icon type (from the 11th century) showing Christ's forebears and the prophets, with the Theotokos
and Christ at the top; also known as "The Theotokos foretold by the prophets"; the icon of the
Sunday of the Fathers and the genealogy of Matthew 1:1–17; the prophets holding symbols (Jacob's
ladder, Moses' burning bush, Solomon's temple), which is where the ornaments come from; the Tree
as a family Advent practice: read, talk, hang the symbol; the longer Orthodox 40-day form.

A public-domain image of a historical Tree of Jesse (manuscript or icon from Wikimedia Commons)
illustrates this page, with credit.

### 4.7 About / credits
Reading plan source, Bible translations and their licences, the booklet used for the "About"
texts, image credits, licence of the site's own SVGs and code, and an **accessibility statement**
(expected under the EU Web Accessibility Directive culture even for private sites, and good
practice).

---

## 5. Bible text sourcing

Constraints: the text must be legal to republish, must include **Tobit, Baruch and the Greek
Daniel 3**, and should feel right to Orthodox readers.

### English — options
| Option | Licence | Deuterocanon | Notes |
|---|---|---|---|
| **World English Bible (WEB) with Deuterocanon** | Public domain | Yes, incl. Greek Daniel | Modern, readable; machine-readable files from eBible.org. **Recommended.** |
| Brenton's Septuagint (1851) + KJV NT | Public domain | Yes (OT from the Septuagint, as Orthodox use) | Most "Orthodox" OT, but archaic English and dated verse layout. |
| KJV with Apocrypha | Public domain (outside UK) | Yes (Song of the Three as a separate book) | Familiar, archaic. |
| Orthodox Study Bible (NKJV/SAAS) | Copyrighted | Yes | Needs written permission from Thomas Nelson. Not realistic. |

### Finnish — options
| Option | Licence | Deuterocanon | Notes |
|---|---|---|---|
| **Raamattu 1933/38** | Generally treated as free to use (published 1938; to be confirmed) | **No** | Familiar, dignified language. Needs another source for Tobit, Baruch and Daniel 3:24–90. |
| Biblia 1776 | Public domain | Yes | Very archaic; hard for children. Could fill the deuterocanonical gaps. |
| Kirkkoraamattu 1992 (+ deuterocanonical books) | © Kirkkohallitus / Suomen Pipliaseura | Yes | The text Finnish Orthodox parishes actually read. Republishing needs permission. |
| Link out instead of embedding | — | — | e.g. to raamattu.fi; no licence issue, but the visitor leaves the site. |

**Recommended**: WEB (English); Raamattu 1933/38 for Finnish, with the three deuterocanonical
readings from Biblia 1776 (clearly labelled), **and** ask Suomen Pipliaseura for permission to use
KR92. If permission comes later, the data swap is a single script run.

### How the text gets into the site
A one-off Node script (`scripts/build-passages.mjs`) reads the chosen translations from
machine-readable files (USFM / OSIS / JSON), cuts out the verse ranges from the reading table, and
writes one JSON file per day and language into `src/data/passages/`. These generated files are
committed, so the site build needs no network access and every text change is reviewable in a
diff. A test checks that every reference resolves to a non-empty passage.

---

## 6. Visual design

**Concept: "an illuminated manuscript by candlelight."** Warm vellum, deep ink, gold leaf, the
violet of the fast, Byzantine ornament — but with modern spacing, sizes and interaction.

- **Palette** (to be checked for contrast; gold is never used for body text):
  vellum `#F6EEDC`, ink `#2B1D14`, Byzantine violet `#4B2A5C`, cinnabar `#9E2B25`,
  lapis `#1F3F73`, gold leaf `#B8892B` (decorative; a darker gold `#7A5A12` for text-sized use).
- **Dark mode** ("candlelit"): near-black lapis `#121A2B` background, vellum text, gold accents.
  Follows `prefers-color-scheme`, with a manual toggle.
- **Type** (self-hosted, OFL licensed, full Finnish support, no Google requests → no GDPR issue):
  - Body: *EB Garamond* or *Cardo* — classical book face, large (≈ 1.25 rem), line length ≤ 70ch.
  - Headings: *Cinzel* (Roman inscriptional capitals) sparingly, or *Alegreya SC*.
  - Drop caps: hand-drawn SVG initials, or a decorative font with a text fallback.
- **Ornament**: SVG border bands (Byzantine interlace, vine scrolls), gold rules between sections,
  a subtle paper texture as a CSS background (tiny, tiled). Ornament is `aria-hidden` and never
  carries meaning.
- **Motion**: almost none. A soft glow on today's ornament and a gentle fade between states, both
  removed under `prefers-reduced-motion`.
- **Layout**: single column for reading, generous margins like a codex page; mobile-first; works
  at 320 px width and 400 % zoom.

## 7. The SVG symbols (52 icons, hand-made)

One consistent visual language so the set reads as a family:
- 128 × 128 viewBox, each symbol inside a round gilded medallion (shared `<symbol>` frame).
- Limited palette (the colours above), 2–3 colours per icon, flat fills with a fine ink outline
  (like enamel / cloisonné), no gradients except an optional gold sheen.
- Simplified, symbolic, recognisable at 40 px (calendar) and beautiful at 240 px (reading page).
- Two states: full colour (past/today) and outline-only (future), driven by CSS on the same SVG.
- Every icon file has a `<title>`; on pages the icon is decorative when the title text sits next
  to it, otherwise it gets a localised `aria-label`.
- Delivered as individual files in `src/assets/symbols/` plus an SVG sprite for the tree/calendar.
- Licence: CC BY-SA 4.0 (or CC0 — question 7), so parishes can print them as ornaments.
- Bonus (later): a printable A4 sheet of all ornaments for families to colour and hang.

Sensitive symbols (Mary, Joseph, the angel, the infant Christ, the shepherds): see question 4.

## 8. Accessibility (WCAG 2.2 A + AA) — how it is met

- Semantic HTML: landmarks, one `h1` per page, logical headings, `lang="en"` / `lang="fi"` on
  `<html>` and on any passage in the other language.
- Skip link; visible, high-contrast focus ring (2.4.7, 2.4.11 *Focus Not Obscured* — no sticky
  header covering focused content); focus order follows reading order.
- Colour contrast ≥ 4.5:1 for text, ≥ 3:1 for UI and focus indicators, in both themes. "Read / today
  / future" never shown by colour alone (also shape/outline + text).
- Target size ≥ 24 × 24 px (2.5.8); main controls 44 × 44 px.
- Reflow at 320 px, text spacing overrides, 200 % text resize without loss.
- No time limits; the countdown is static text, updated at most once per page load.
- Consistent navigation and a consistent "About / help" location on all pages (3.2.3, 3.2.6).
- Language switcher has proper names ("Suomeksi" with `lang="fi"`, "In English" with `lang="en"`).
- No drag-only interactions (2.5.7). The only shortcuts are ← / → (not character keys, so 2.1.4
  Character Key Shortcuts does not apply), ignored while focus is in a form field.
- Verse numbers are real text marked up so screen readers can skip or read them.
- Automated checks in CI: axe-core (via Playwright) on every page in both languages and both themes,
  HTML validation, link checking. Manual check with NVDA + Firefox and VoiceOver on iOS before launch.
- Accessibility statement page with contact for feedback.

## 9. Internationalisation

- All UI strings in `src/i18n/en.json` and `src/i18n/fi.json`; per-day titles and symbol names in
  the day data file.
- Dates formatted with `Intl.DateTimeFormat` (`5 December` / `5. joulukuuta`), weekdays per locale.
- Book names and reference style per language: "1 Samuel 17:1–11" vs "1. Sam. 17:1–11",
  "Genesis" vs "1. Mooseksen kirja".
- Root `/` picks the language from `navigator.languages` (fi → `/fi/`, else `/en/`), remembers a
  manual choice in `localStorage`, and has visible links for no-JS users.
- Finnish texts written natively, not machine-translated; **you review them** (question 8).

## 10. Technology

- **Astro** (static output). Reasons: generates plain HTML per page (fast, accessible, no JS
  needed to read), built-in i18n routing, typed content collections (the reading table is
  validated at build time), inline SVG components, very little client JS (only "today" logic,
  theme toggle, language memory, keyboard shortcuts — a few kB, vanilla).
  *Alternative*: Eleventy — equally good, slightly more manual for i18n. Plain hand-written HTML
  is possible but 100+ pages make it error-prone.
- No CSS framework; hand-written CSS with custom properties (design tokens), cascade layers.
- **GitHub Actions** workflow: install → build → test (axe, links, data) → deploy to GitHub Pages.
- Astro `base` set to `/tree-of-jesse/` for a project page, or `/` with a custom domain
  (question 9).
- Repository layout:

```
.github/workflows/deploy.yml
docs/PLAN.md
public/fonts/  public/favicon.svg
scripts/build-passages.mjs
src/
  assets/symbols/*.svg          ← 52 hand-made symbols
  assets/ornament/*.svg         ← borders, initials, the tree
  components/                   ← DayCard, Tree, Calendar, Passage, LangSwitch, Countdown …
  data/days.json                ← the reading table (dates, titles, refs, symbols; en+fi)
  data/passages/{en,fi}/day-01.json …
  i18n/en.json  i18n/fi.json
  layouts/Base.astro
  pages/[lang]/…                ← all routes generated per language
  styles/tokens.css  base.css  print.css
tests/                          ← axe + data integrity tests (Playwright / Vitest)
README.md  LICENSE  LICENSE-content
```

## 11. Build order (milestones)

1. **Foundation** — Astro project, i18n routing, base layout, tokens, fonts, deploy pipeline to
   GitHub Pages (empty but live), axe in CI.
2. **Data** — `days.json` with all references in both languages; passage script; passages
   generated and checked.
3. **Reading page** — the core experience, prev/next, print style.
4. **Symbols** — the 52 SVGs (in batches of ~10 for your review).
5. **Navigation views** — the Tree, the calendar, the list.
6. **Home logic** — today's CTA, out-of-season state, countdown, language redirect.
7. **Content** — the 52 daily commentaries (in batches for the priest/deacon's review), About the
   Fast, About the Tree, credits, accessibility statement (EN + FI).
8. **Polish and audit** — dark mode, motion, manual screen-reader tests, Lighthouse, content
   review, launch.

## 12. Open questions

All planning questions are answered (see "Decisions so far" at the top).

Still to confirm during the build:
- The Raamattu 1933/38 licence status, confirmed before its text is committed.
- The reviewer gets the commentary in batches (e.g. one stage of salvation history at a time).

## 13. Later (not in the first release)
- "Mark as read" progress saved in the browser.
- A printable A4 ornament sheet for colouring.
- A simpler "read aloud for children" version of each day.
