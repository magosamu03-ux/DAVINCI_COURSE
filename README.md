# DaVinci Resolve course

A 32-week course for DaVinci Resolve (free version), 192 days, shot on a Sony a6100. A static web app with no build step and no server.

## What is inside
- Full lessons: months 1 to 3, weeks 1-13 (days 1-78), and the sample week 31
- Fixed programme for all 32 weeks, checked for coverage against the official Blackmagic training material
- Interactive study tools: scopes, noise floor, compression and transfer time, node map, diagnostic cards, checklists
- Progress and notes saved in your browser, with backup and restore

## Files
| Path | Content |
|---|---|
| `index.html` | page shell |
| `css/style.css` | visual style |
| `PROGRAMMA.md`, `fonti/programma.py`, `fonti/indici.tsv` | the fixed programme, its generator and the index of official topics |
| `DISPENSA.md`, `CONTENT-MAP.md`, `STORICO.md` | handbook of what is written, index of concepts, work log |
| `js/plan.js` | week titles and goals (generated) |
| `js/week01.js`, `js/week01-extras.js`, `js/week31.js` | lessons of weeks 1 and 31 |
| `js/engine.js`, `js/week02.js`, `js/week03.js`, `js/week04.js` | lesson renderer and tools, lessons of weeks 2-4 |
| `js/month1.js` | month 1 map and weekly briefs |
| `js/lab.js` | month 1 tools |
| `js/week05.js` to `js/week08.js`, `js/month2.js` | month 2 lessons, map, diagnostic cards and day 6 checks |
| `js/week09.js` to `js/week13.js`, `js/month3.js` | month 3 lessons, map and diagnostic cards |
| `js/i18n.js`, `js/it.js` | language switch and generated Italian text |
| `js/pdfs.js` | names of the PDFs, which are kept outside the repository |
| `js/app.js`, `js/review.js`, `js/boot.js` | app logic |

## Reading the tags
**VERIFIED** means the passage was read in the named source. **UNVERIFIED** means no source was read for it yet.

## Rules
- Do not commit Blackmagic training books or other copyrighted PDFs to this repository.
- Do not commit personal footage or grades.

## Install and offline use

`manifest.webmanifest`, `sw.js` and `icons/` make the GitHub Pages site installable from the browser and usable offline. When a new script or style file is added, add it to the `FILES` list in `sw.js`.

## English / Italian switch

The button under the title switches between English and an Italian version that keeps the English technical terms. Months 1 to 3 (weeks 1–13) and their menus and tools are translated; the sample week 31 and the PDF tab are in English only. Quotations stay in the original language with a translation underneath.

- `js/i18n.js` swaps the text on the page; a piece without a translation stays in English.
- The Italian text is in `i18n/it_*.txt` (`number|text`, numbers refer to `i18n/index.json`), plus `i18n/extra.json`.
- After editing, run `python3 i18n/build.py` to rewrite `js/it.js`. When English text changes, the changed piece shows in English until it is translated again (`python3 i18n/extract.py OUTDIR FIRSTWEEK LASTWEEK` lists the pieces of those weeks that have no number yet).
