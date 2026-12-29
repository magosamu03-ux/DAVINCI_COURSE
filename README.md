# DaVinci Resolve course

A six-month course for DaVinci Resolve (free version), 156 days, shot on a Sony a6100. A static web app with no build step and no server.

## What is inside
- Full lessons: month 1 (weeks 1-4, days 1-24), weeks 5-6 (days 25-36) and week 20
- Locked plan for month 1 (weeks 1-4) and titles for all 26 weeks
- Interactive study tools: scopes, noise floor, compression and transfer time, node map, diagnostic cards, checklists
- Progress and notes saved in your browser, with backup and restore

## Files
| Path | Content |
|---|---|
| `index.html` | page shell |
| `css/style.css` | visual style |
| `js/plan.js` | the 26-week plan |
| `js/week01.js`, `js/week01-extras.js`, `js/week20.js` | lessons of weeks 1 and 20 |
| `js/engine.js`, `js/week02.js`, `js/week03.js`, `js/week04.js` | lesson renderer and tools, lessons of weeks 2-4 |
| `js/month1.js` | month 1 map and weekly briefs |
| `js/lab.js` | month 1 tools |
| `js/week05.js`, `js/week06.js`, `js/month2.js` | month 2 lessons and map (weeks 5-6 so far) |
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

The button under the title switches between English and an Italian version that keeps the English technical terms. Month 1 and its menus and tools are translated; later months and the PDFs are in English only. Quotations stay in the original language with a translation underneath.

- `js/i18n.js` swaps the text on the page; a piece without a translation stays in English.
- The Italian text is in `i18n/it_*.txt` (`number|text`, numbers refer to `i18n/index.json`), plus `i18n/extra.json`.
- After editing, run `python3 i18n/build.py` to rewrite `js/it.js`. When English text changes, the changed piece shows in English until it is translated again (`i18n/extract.py` lists all pieces).
