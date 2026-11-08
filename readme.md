# ScoreWise

ScoreWise is a computer based test (CBT) practice portal for students preparing for JAMB UTME, Post UTME and 100 and 200 level university exams. It combines short lessons, tricky JAMB style questions with full corrections, and a mock exam that looks and behaves like the real CBT.

Live site: https://scorewise-cbt-portal.netlify.app/

> ScoreWise is an independent study tool. It is not run or endorsed by JAMB or any university. Questions are original practice questions, not official past questions. Always confirm exam details on the official JAMB website.

## Features

- **JAMB style CBT exam screen:** green header, candidate details, a clear "Time left" clock, question palette, flagging, subject tabs and an on screen calculator.
- **Keyboard shortcuts:** A to D to answer, N and P to move, F to flag, S to submit.
- **Questions that reword themselves:** many questions have several wordings, and calculation questions generate fresh numbers every time, so a repeated question looks new.
- **Tricky by design:** statement questions (I, II, III), "which is NOT" questions, and wrong options built from common slips. Every answer shows the working and the trap.
- **Levels:** JAMB level and University level practice, plus Post UTME pacing.
- **Lessons:** short topic notes with worked examples and fast tips.
- **Study help:** paste or upload notes to get key terms, definitions and drafted practice questions, or type any topic to get an explanation written on the page (ScoreWise lessons first, then Wikipedia).
- **Progress tools:** mistakes notebook, results per subject and out of 400, and topic progress, all stored in the browser.
- **Design:** responsive layout for phones and laptops, light and dark mode with a smooth switch, a hamburger menu on mobile, and proper superscripts for powers.

## Subjects

English (including longer passages and The Lekki Headmaster), Mathematics (including Surds), Physics, Chemistry, Biology, Economics, Government, Geography, History, Literature in English, Commerce, Agricultural Science and Accounting.

## Tech

Plain HTML, CSS and JavaScript. There is no framework and no build step. The site is a single page app that uses hash routing (for example `#/courses`) and keeps progress in `localStorage`. It deploys as static files, for example on Netlify.

## Project structure

```
index.html            Page shell, header, footer, dialogs, script tags
css/style.css         Design tokens, light and dark themes, CBT skin, calculator
js/util.js            Text cleaning, superscripts, storage, helpers for generated questions
js/engine.js          Question engine, exam builder, scoring, progress
js/app.js             Pages and router
js/study.js           Study help: upload, explain, research
data/courses.js       Courses and the subjects each one needs
data/subjects.js      Subject names, banners, exam sizes and tips
data/subjects/*.js    Lessons for each subject
data/questions/*.js   Question banks for each subject
assets/images/        Logo, banners and photos
validate.js           Checks all content (run before publishing)
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Add or edit questions

Question banks live in `data/questions/<subject>.js`, grouped by topic id. A question can be written in three ways.

Static:

```js
{ q: "Evaluate 27^(−2/3).", options: ["1/9", "9", "−9", "1/6"], answer: 0,
  explanation: "…", steps: ["…"], trap: "…" }
```

With reworded versions:

```js
{ q: "…", options: [...], answer: 0, explanation: "…",
  variants: [ { q: "…", options: [...], answer: 0, explanation: "…" } ] }
```

Generated with fresh numbers:

```js
{ gen: function (R, S) { /* return { q, correct, wrong: [3 options], explanation, steps, trap } */ } }
```

Add `level: "uni"` for university level questions. Write powers with a caret, such as `2^(x + 1)`, and the site shows them as superscripts. Set `Q._replace = true` in a bank file to replace the old questions inside `data/subjects/<subject>.js`.

Always run the checker after changing content:

```
node validate.js              # all subjects
node validate.js mathematics --sample
```

It checks option counts, duplicate options, answer keys, style rules and samples every generator.

## Deploy

Push to GitHub and connect the repository to Netlify. No build command is needed. Set the publish directory to the project root.

## Roadmap

- More JAMB subjects (religious studies, French, languages, computer studies, fine art and others), each with checked syllabus content.
- A small backend for uploaded slides, live research and an AI tutor.
- Past question style packs once verified sources are available.

## Author

Built by Ojo David Oluwadarasimi.
