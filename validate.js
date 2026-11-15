// Validates a subject content file.
// Usage: node validate.js <subject-id> [<subject-id> ...]   (or no arguments to check every file)

const fs = require("fs");
const path = require("path");

global.window = global;
require("./js/util.js");   // gives generators SW.rnd, SW.num and friends

const dir = path.join(__dirname, "data", "subjects");
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const SAMPLE = process.argv.includes("--sample");
const ids = args.length
  ? args
  : fs.readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => f.replace(/\.js$/, ""));

const BLOCKS = ["h", "p", "ul", "ol", "formula", "example", "tip", "table", "eq", "diagram", "matrix", "ldiv", "rule"];
let totalErrors = 0;

function wordCount(text) {
  return String(text).split(/\s+/).filter(Boolean).length;
}

function lessonWords(lesson) {
  let words = 0;
  for (const block of lesson) {
    const key = Object.keys(block)[0];
    const value = block[key];
    if (typeof value === "string") words += wordCount(value);
    else if (Array.isArray(value)) words += wordCount(value.join(" "));
    else if (key === "example") words += wordCount(Object.values(value).join(" "));
    else if (key === "table") words += wordCount(value.head.join(" ") + " " + value.rows.map((r) => r.join(" ")).join(" "));
  }
  return words;
}

for (const id of ids) {
  const errors = [];
  const file = path.join(dir, id + ".js");
  if (!fs.existsSync(file)) {
    console.log(`${id}: FILE NOT FOUND (${file})`);
    totalErrors++;
    continue;
  }

  delete global.JAMB_CONTENT;
  delete global.JAMB_QUESTIONS;
  delete require.cache[require.resolve(file)];
  try {
    require(file);
  } catch (e) {
    console.log(`${id}: FILE DOES NOT LOAD: ${e.message}`);
    totalErrors++;
    continue;
  }

  const qfile = path.join(__dirname, "data", "questions", id + ".js");
  if (fs.existsSync(qfile)) {
    delete require.cache[require.resolve(qfile)];
    try { require(qfile); } catch (e) { console.log(`${id}: QUESTION FILE DOES NOT LOAD: ${e.message}`); totalErrors++; continue; }
  }
  const subject = global.JAMB_CONTENT && global.JAMB_CONTENT[id];
  if (subject && global.JAMB_QUESTIONS && global.JAMB_QUESTIONS[id]) {
    subject.topics.forEach((t) => { if (global.JAMB_QUESTIONS[id][t.id]) t.questions = global.JAMB_QUESTIONS[id]._replace ? global.JAMB_QUESTIONS[id][t.id] : (t.questions || []).concat(global.JAMB_QUESTIONS[id][t.id]); });
    Object.keys(global.JAMB_QUESTIONS[id]).forEach((k) => { if (k !== "_replace" && !subject.topics.some((t) => t.id === k)) errors.push(`questions file has unknown topic "${k}"`); });
  }
  if (!subject) {
    console.log(`${id}: window.JAMB_CONTENT["${id}"] is missing`);
    totalErrors++;
    continue;
  }
  if (!Array.isArray(subject.topics) || subject.topics.length < 5) errors.push("needs at least 5 topics");

  const seenTopics = new Set();
  const seenQuestions = new Set();
  let questionCount = 0;

  (subject.topics || []).forEach((topic, ti) => {
    const where = `topic ${ti + 1} (${topic.id})`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(topic.id || "")) errors.push(`${where}: id must be kebab-case`);
    if (seenTopics.has(topic.id)) errors.push(`${where}: duplicate id`);
    seenTopics.add(topic.id);
    if (!topic.title) errors.push(`${where}: missing title`);
    if (!topic.summary) errors.push(`${where}: missing summary`);

    if (!Array.isArray(topic.lesson) || topic.lesson.length === 0) {
      errors.push(`${where}: lesson is empty`);
    } else {
      let headings = 0, examples = 0, tips = 0;
      topic.lesson.forEach((block, bi) => {
        const keys = Object.keys(block);
        if (keys.length !== 1 || !BLOCKS.includes(keys[0])) {
          errors.push(`${where}: lesson block ${bi + 1} must have exactly one key from ${BLOCKS.join(", ")}`);
          return;
        }
        const key = keys[0], value = block[key];
        if (key === "h") headings++;
        if (key === "example") examples++;
        if (key === "tip") tips++;
        if (["h", "p", "tip"].includes(key) && (typeof value !== "string" || !value.trim())) errors.push(`${where}: block ${bi + 1} (${key}) must be a non-empty string`);
        if (["ul", "ol", "formula"].includes(key) && (!Array.isArray(value) || value.length === 0 || value.some((v) => typeof v !== "string" || !v.trim()))) errors.push(`${where}: block ${bi + 1} (${key}) must be a non-empty array of strings`);
        if (key === "example" && (!value || typeof value.q !== "string" || typeof value.a !== "string")) errors.push(`${where}: block ${bi + 1} (example) needs q and a strings`);
        if (key === "table" && (!value || !Array.isArray(value.head) || !Array.isArray(value.rows) || value.rows.some((r) => r.length !== value.head.length))) errors.push(`${where}: block ${bi + 1} (table) needs head and rows of equal width`);
      });
      if (headings < 2) errors.push(`${where}: needs at least 2 "h" sub-headings`);
      if (examples < 1) errors.push(`${where}: needs at least 1 worked example`);
      if (tips < 1) errors.push(`${where}: needs at least 1 tip`);
      const words = lessonWords(topic.lesson);
      if (words < 200 || words > 800) errors.push(`${where}: lesson is ${words} words (aim for 250 to 450, allowed 200 to 800)`);
    }

    // Style rules for the whole app: no hyphens, dashes or emojis in anything students read.
    const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
    const CHEM_LOCANT = /[A-Za-z]+-\d|\d-[A-Za-z]|\d,\d-/; // allow chemical names such as propan-1-ol
    function textOf(value) {
      if (typeof value === "string") return [value];
      if (Array.isArray(value)) return value.flatMap(textOf);
      if (value && typeof value === "object") return Object.values(value).flatMap(textOf);
      return [];
    }
    textOf(topic).forEach((s) => {
      if (EMOJI.test(s)) errors.push(`${where}: emoji found in "${s.slice(0, 40)}"`);
      if (/[–—]/.test(s)) errors.push(`${where}: dash character found in "${s.slice(0, 40)}"`);
      if (/-/.test(s) && !CHEM_LOCANT.test(s)) errors.push(`${where}: hyphen found in "${s.slice(0, 60)}"`);
    });

    if (!Array.isArray(topic.fastTips) || topic.fastTips.length < 2 || topic.fastTips.length > 4 || topic.fastTips.some((t) => typeof t !== "string" || t.length < 15)) {
      errors.push(`${where}: fastTips must be 2 to 4 strings of at least 15 characters`);
    }

    const defs = topic.questions;
    if (!Array.isArray(defs) || defs.length < 6 || defs.length > 16) errors.push(`${where}: needs 6 to 16 questions (has ${(defs || []).length})`);

    function checkForm(label, f, isBase) {
      const qw = `${where} ${label}`;
      let options = f.options, answer = f.answer;
      if (f.correct !== undefined) {
        if (!Array.isArray(f.wrong) || f.wrong.length !== 3) { errors.push(`${qw}: wrong must list exactly 3 options (has ${(f.wrong || []).length})`); return; }
        options = [f.correct].concat(f.wrong); answer = 0;
      }
      if (typeof f.q !== "string" || f.q.trim().length < 8) errors.push(`${qw}: bad question text`);
      if (isBase) { if (seenQuestions.has(f.q)) errors.push(`${qw}: duplicate question text`); seenQuestions.add(f.q); }
      if (!Array.isArray(options) || options.length !== 4) errors.push(`${qw}: needs exactly 4 options`);
      else {
        if (options.some((o) => typeof o !== "string" || !o.trim())) errors.push(`${qw}: options must be non-empty strings`);
        if (new Set(options.map((o) => String(o).trim().toLowerCase())).size !== 4) errors.push(`${qw}: options must be distinct (${options.join(" | ")})`);
      }
      if (!Number.isInteger(answer) || answer < 0 || answer > 3) errors.push(`${qw}: answer must be an integer from 0 to 3`);
      if (typeof f.explanation !== "string" || f.explanation.trim().length < 20) errors.push(`${qw}: explanation too short`);
      if (f.passageId && !(topic.passages && topic.passages[f.passageId])) errors.push(`${qw}: passageId "${f.passageId}" not found in passages`);
      if (f.steps !== undefined && (!Array.isArray(f.steps) || f.steps.length < 1 || f.steps.some((x) => !(typeof x === "string" ? x.trim() : (x && typeof x === "object"))))) errors.push(`${qw}: steps must be an array of at least 2 strings or step objects`);
      if (f.trap !== undefined && (typeof f.trap !== "string" || f.trap.length < 15)) errors.push(`${qw}: trap must be a string of at least 15 characters`);
      textOf(f).forEach((x) => {
        if (EMOJI.test(x)) errors.push(`${qw}: emoji found in "${x.slice(0, 40)}"`);
        if (/[–—]/.test(x)) errors.push(`${qw}: dash character found in "${x.slice(0, 40)}"`);
        if (/-/.test(x) && !CHEM_LOCANT.test(x)) errors.push(`${qw}: hyphen found in "${x.slice(0, 60)}"`);
      });
    }

    (defs || []).forEach((def, qi) => {
      questionCount++;
      const qw = `question ${qi + 1}`;
      if (def.level !== undefined && !["jamb", "uni"].includes(def.level)) errors.push(`${where} ${qw}: level must be "jamb" or "uni"`);
      if (typeof def.gen === "function") {
        let first = null;
        for (let k = 0; k < 150; k++) {
          let out;
          try { out = def.gen(SW.rnd, SW); out = JSON.parse(JSON.stringify(out).replace(/-/g, "\u2212")); } catch (e) { errors.push(`${where} ${qw} generator: threw ${e.message}`); break; }
          if (!first) first = out;
          checkForm(`${qw} generator`, out, false);
        }
        if (SAMPLE && first) console.log(`  sample ${where} ${qw}: ${first.q}  [${[first.correct, ...(first.wrong || [])].join(" | ")}]`);
      } else {
        checkForm(qw, def, true);
        (def.variants || []).forEach((v, vi) => {
          checkForm(`${qw} variant ${vi + 1}`, v, false);
          if (v.q === def.q) errors.push(`${where} ${qw} variant ${vi + 1}: same wording as the base question`);
        });
      }
    });

    // Report the spread of correct answer positions for the author's information.
    
  });

  const unique = [...new Set(errors)]; errors.length = 0; errors.push(...unique);
  if (errors.length) {
    totalErrors += errors.length;
    console.log(`${id}: ${errors.length} error(s)`);
    errors.forEach((e) => console.log("  - " + e));
  } else {
    console.log(`${id}: OK (${subject.topics.length} topics, ${questionCount} questions)`);
  }
}

process.exit(totalErrors ? 1 : 0);
