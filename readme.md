# ScoreWise (front end, no AI)

Open `index.html` in a browser, or open the folder in VS Code and use the Live Server extension.

## Folders
- `index.html` the single page app shell
- `css/style.css` all styling (light and dark mode follow the device)
- `js/util.js` helpers and the text cleaner (removes hyphens, dashes, emojis)
- `js/engine.js` practice, mock exam, scoring, progress, mistakes notebook
- `js/app.js` pages and routing
- `data/courses.js` 50 courses and their subject combinations (confirm with official JAMB)
- `data/subjects.js` subject names, covers and fast tips
- `data/subjects/<subject>.js` lessons and questions (English, Mathematics, Physics, Chemistry, Biology: 5 topics each)
- `assets/images/` logo files plus the photos listed in `IMAGES.md`
- `validate.js` run `node validate.js mathematics` to check a content file
- `CONTENT_GUIDE.md` how to write content files

## Images
Read `IMAGES.md`. Save each picture with the exact file name listed. Missing pictures show a dashed box with the name to add.

## Deploy
Drag the folder into Netlify. No build step.

## Update notes (November 2026)
- New blue neumorphic theme, new logo, light and dark mode toggle (saved on the device).
- JAMB style CBT exam screen: green header, candidate row, Time left, question palette, on screen calculator, keyboard shortcuts A to D, N, P, F, S.
- Questions can reword themselves: add `variants` or a `gen(R, SW)` generator in data/questions/<subject>.js. Add `level: "uni"` for university level questions.
- Questions in data/questions/<subject>.js are added to any questions inside data/subjects/<subject>.js.
- Run `node validate.js` (or `node validate.js mathematics --sample`) before publishing changes.
- About page includes the builder section. Terms and conditions are linked in the footer.
- New: Study help page (#/study). Upload or paste notes, get key terms, definitions and drafted questions, and search Wikipedia live. Google opens in a new tab (Google has no free search service for websites). Runs fully in the browser.
- New subjects: Economics and Government. New English topics: Longer passages and The Lekki Headmaster. Banks for all subjects are full replacements (`Q._replace = true`).
- Not built: AI tutor, which needs a server.

## Update notes (8 November 2026)
- Logo: your approved graduation cap image is used in the header, footer, favicon and exam screen (assets/images/logo-mark.png, favicon.png, apple-touch-icon.png).
- Powers are written with a caret in the data (2^(x + 1)) and are shown as real superscripts by SW.t in js/util.js.
- New Mathematics topic: Surds. New subjects: Geography, History, Literature in English (including The Lekki Headmaster), Commerce, Agricultural Science, Accounting. All have banners in assets/images.
- Study help now explains a topic on the page: it checks the ScoreWise lessons, then pulls a Wikipedia article and writes a short answer, key ideas, definitions, numbers to watch and drafted questions. Needs internet for the Wikipedia part.
- Mobile menu uses a hamburger icon. New Contact page (#/contact) linked in the footer.
- Not built: Christian and Islamic Religious Studies, French, Arabic, Yoruba, Igbo, Hausa, Computer Studies, Fine Art, Music, Insurance, Marketing, Office Practice and other subjects. These need their own verified syllabus content.

## Update notes (8 November 2026, refinement release)
- Added functional content banks for Christian Religious Studies, Islamic Studies, French and Fine Art, with five topic areas, revision lessons, practice questions and local subject banner illustrations for each.
- Subject bank now contains 17 active subjects. Run `node validate.js` to validate every subject and question bank.
- Added a dedicated JAMB UTME simulation preset: 60 Use of English questions plus 40 questions in each of three selected subjects, with a two hour timer. The selected subject banks must each contain the required number of JAMB level questions.
- The examination calculator is positioned at the top right of the CBT screen and opens in a compact anchored panel.
- Examination answers, current position, flags and end time are saved locally while an attempt is in progress. An unfinished attempt can be resumed after a page refresh on the same device and browser.
- Results now report correct, incorrect, unanswered, accuracy and elapsed time. Unanswered questions are not incorrectly added to the mistakes notebook.
- Updated responsive spacing, subject cards, navigation states, question layout, palette, controls, result summary and mobile CBT layout.
- This remains a static browser application. Scores, question banks and progress are client side and local to the browser; it is not a secure proctored examination service and does not use a server database.
