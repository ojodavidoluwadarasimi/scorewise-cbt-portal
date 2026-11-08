# Content guide for the JAMB prep app

You are writing the study content for ONE subject. The app is for Nigerian students preparing for the JAMB UTME (objective, multiple choice, 4 options A to D, one correct answer, no calculators assumed, no negative marking). Real-exam pace is about 40 seconds per question.

## Output file

Write one plain JavaScript file at `/home/claude/jamb-prep/data/subjects/<subject-id>.js` in exactly this shape:

```js
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["<subject-id>"] = {
  topics: [
    {
      id: "kebab-case-id",
      title: "Topic title",
      summary: "One sentence: what JAMB tests in this topic.",
      lesson: [ /* blocks, see below */ ],
      passages: { /* optional, only for comprehension: id -> passage text */ },
      questions: [ /* 6 questions, see below */ ]
    }
  ]
};
```

Use plain double-quoted JavaScript strings only (no backticks, no template strings, no HTML, no markdown). Use real Unicode for maths and science symbols (², ³, √, ½, π, °, Δ, →, ×, ÷, ≤, ≥, λ, ρ, θ, ⁻¹ and so on). Write fractions as a/b.

## Lesson blocks

`lesson` is an array. Each item is an object with exactly ONE of these keys:

- `{ "h": "Sub-heading" }`
- `{ "p": "A paragraph of plain text." }`
- `{ "ul": ["bullet", "bullet"] }`
- `{ "ol": ["step 1", "step 2"] }`
- `{ "formula": ["v = u + at", "s = ut + ½at²"] }`  key formulas or rules, one string per line
- `{ "example": { "q": "Worked example question", "steps": "Working shown step by step", "a": "Final answer" } }`  `steps` is optional
- `{ "tip": "A short exam tip: common trap, shortcut or how JAMB tends to test this." }`
- `{ "table": { "head": ["Col 1", "Col 2"], "rows": [["a", "b"], ["c", "d"]] } }`

Each lesson should read like a clear, friendly revision note for a 16 to 18 year old: roughly 250 to 450 words, with at least 2 sub-headings, key formulas or rules where they exist, at least one worked example (for calculation subjects at least two), and at least one exam tip. Explain ideas simply. Do not copy text from textbooks or websites; write it in your own words.

## Questions

Each topic has exactly 6 questions:

```js
{
  q: "Question text",
  options: ["A text", "B text", "C text", "D text"],
  answer: 2,            // index (0 to 3) of the correct option
  explanation: "1 to 3 sentences: why the answer is right, with the working for calculations.",
  passageId: "p1"       // optional, only when the question refers to a passage in this topic's `passages`
}
```

Rules:

- JAMB style: direct, objective, syllabus based. Mix recall (about 2), understanding and application (about 3) and calculation or analysis (about 1) in each topic. Do not repeat a question inside the subject.
- Exactly 4 distinct options. Distractors must be plausible (typical mistakes, near values, common misconceptions), never silly. Avoid "all of the above" and "none of the above".
- Vary which index is correct. The app shuffles options anyway.
- Calculations must work out by hand with clean numbers. State any constants needed inside the question (for example "take g = 10 m/s²").
- Every answer key MUST be correct. Check each one twice. For any numeric answer, verify with a quick Python or Node calculation before you write it.
- Only state facts you are sure of. If you are not sure about a fact, leave it out and choose a different question. Never invent statistics, names, dates or "past question" claims. Do not label anything as an official JAMB past question.
- No offensive or politically sensitive content. Use Nigerian names and settings where natural (for example Ade, Ngozi, Musa, Lagos, naira) but keep the science and language correct.

## Validate before you finish

Run: `node /home/claude/jamb-prep/validate.js <subject-id>`

It must print `OK` with no errors. Fix every error it lists.
