// Practice and exam logic: building question sets, timing, scoring and saving progress.
// v3: smart paper builder. Spreads questions across topics, remembers what each student has already
// seen, rotates every wording before repeating one, keeps answer options fair, and refuses to repeat
// a question inside one paper. Every paper starts from a fresh random seed, so two students sitting
// the exam at the same moment get different papers.
SW.engine = (function () {
  var PRESETS = {
    utme:  { label: "JAMB UTME style",   secondsPerQuestion: 40, note: "About 40 seconds a question, like the real UTME." },
    post:  { label: "Post UTME relaxed", secondsPerQuestion: 60, note: "A calmer pace. Many university screening tests are shorter, so confirm yours with your school." },
    drill: { label: "Quick drill",       secondsPerQuestion: 30, note: "Short and fast. Good for a daily warm up." }
  };

  // Options that must keep their order (I, II, III / "above" / "only")
  var FIXED_ORDER = /above|^(I|II|III)[ ,]|\bonly\b/i;
  // "All of the above", "None of these", "Both A and B" always sit at the bottom, like a real paper.
  var PINNED_LAST = /^(all|none|both|neither)\b.*\b(above|these|them|options?)\b|^(both|neither)\b/i;

  // ---------- Randomness ----------
  // A seeded generator (mulberry32). Seeds come from real entropy, so papers never match by accident.
  function entropySeed() {
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        var a = new Uint32Array(1); window.crypto.getRandomValues(a); return a[0];
      }
    } catch (e) { /* fall through */ }
    return (Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0;
  }
  function makeRng(seed) {
    var s = seed >>> 0;
    function next() {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    next.int = function (n) { return Math.floor(next() * n); };
    next.shuffle = function (list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(next() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    };
    return next;
  }
  var rngNow = null; // the generator for the paper currently being built

  function shuffle(list) { return rngNow ? rngNow.shuffle(list) : SW.shuffle(list); }

  // ---------- Making one concrete question ----------
  // A definition may be:
  //   fixed:      { q, options:[right, wrong, wrong, wrong, ...], answer:0 }
  //   reworded:   the same plus  variants:[{ q, options, answer }]  and/or  stems:["another way to ask it"]
  //   generator:  { gen(R, S) } which builds new numbers each time
  // Extras: more than 4 options means a pool (the right one plus 3 sampled wrong ones),
  // and  image / matrix / table  pass straight through to the screen.

  // Take the next wording from a shuffled bag, so every wording is used before any repeats.
  function nextForm(key, count, rng) {
    if (count < 2) return 0;
    var bags = SW.store.get("bag", {});
    var bag = (bags[key] || []).filter(function (i) { return i < count; });
    if (!bag.length) {
      bag = (rng || SW.shuffle)([].concat(Array.apply(null, Array(count)).map(function (_, i) { return i; })));
      var last = bags[key + "#last"];
      if (bag.length > 1 && bag[bag.length - 1] === last) { var t = bag[0]; bag[0] = bag[bag.length - 1]; bag[bag.length - 1] = t; }
    }
    var idx = bag.pop();
    bags[key] = bag; bags[key + "#last"] = idx;
    SW.store.set("bag", bags);
    return idx;
  }

  // Catches a broken generator (NaN, undefined) without tripping on chemistry such as NaNO3.
  var BADTXT = /(^|[^A-Za-z])(NaN|undefined|Infinity)([^A-Za-z]|$)/;

  function okOptions(opts, answerText, text) {
    if (!opts || opts.length < 2 || answerText === undefined) return false;
    var seen = {};
    for (var i = 0; i < opts.length; i++) {
      var o = String(opts[i]);
      if (!o || BADTXT.test(o) || seen[o]) return false;
      seen[o] = 1;
    }
    return !BADTXT.test(String(text || ""));
  }

  // Generated numbers may carry an ASCII hyphen; show them with the true minus sign.
  function minusFix(v) {
    if (typeof v === "string") return v.replace(/-/g, "\u2212");
    if (Array.isArray(v)) return v.map(minusFix);
    if (v && typeof v === "object") { var o = {}; for (var k in v) o[k] = minusFix(v[k]); return o; }
    return v;
  }

  function realise(def, key, sessionSeed) {
    var d, tries = 0;
    var rng = rngNow || (sessionSeed != null ? makeRng(sessionSeed + hash(key)) : null);

    for (;;) {
      if (typeof def.gen === "function") {
        d = minusFix(def.gen(SW.rnd, SW));
      } else {
        var forms = [def].concat(def.variants || []);
        d = forms[nextForm(key, forms.length, rng ? rng.shuffle : null)];
        if (def.stems && def.stems.length && d === def) {
          var stems = [def.q].concat(def.stems);
          d = Object.assign({}, def, { q: stems[(rng ? rng.int(stems.length) : Math.floor(Math.random() * stems.length))] });
        }
      }

      var options = d.correct !== undefined ? [d.correct].concat(d.wrong || []) : (d.options ? d.options.slice() : []);
      var correctText = d.correct !== undefined ? d.correct : (d.options ? d.options[d.answer || 0] : undefined);

      // A pool of more than four options: keep the right one and sample three wrong ones.
      if (options.length > 4) {
        var wrongs = options.filter(function (o) { return o !== correctText; });
        options = [correctText].concat(shuffle(wrongs).slice(0, 3));
      }
      if (okOptions(options, correctText, d.q) || ++tries > 6) break;
    }

    // Order the options: shuffle, unless the order carries meaning, and pin "all of the above" last.
    var keep = options.some(function (o) { return FIXED_ORDER.test(String(o)); });
    var pinned = options.filter(function (o) { return PINNED_LAST.test(String(o)); });
    if (!keep && options.length > 1) {
      if (pinned.length) {
        var free = options.filter(function (o) { return pinned.indexOf(o) === -1; });
        options = shuffle(free).concat(pinned);
      } else {
        options = shuffle(options);
      }
    }

    var answerIndex = options.indexOf(correctText);
    if (answerIndex < 0) answerIndex = 0;

    return {
      q: d.q,
      options: options,
      answer: answerIndex,
      explanation: d.explanation,
      steps: d.steps,
      trap: d.trap,
      passageId: d.passageId || def.passageId,
      level: def.level || d.level || "jamb",
      diff: def.diff || d.diff || 0,
      // Rich content: pictures, matrices, tables
      image: d.image || def.image || null,
      imageAlt: d.imageAlt || def.imageAlt || "",
      matrix: d.matrix || def.matrix || null,
      diagram: d.diagram || def.diagram || null,
      table: d.table || def.table || null
    };
  }

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  // levelFilter: "jamb" | "uni" | "post" | empty (everything)
  function wanted(def, levelFilter) {
    var lv = def.level || "jamb";
    if (levelFilter === "jamb") return lv === "jamb";
    if (levelFilter === "uni")  return lv === "uni";
    return true;
  }

  function makeItem(subjectId, topic, i, q) {
    return {
      subject: subjectId,
      topic: topic.id,
      topicTitle: topic.title,
      index: i,
      q: q,
      level: q.level,
      passage: q.passageId && topic.passages ? topic.passages[q.passageId] : null
    };
  }

  // Flatten one topic into exam items
  function items(subjectId, topic, onlyIndexes, levelFilter, sessionSeed) {
    var out = [];
    (topic.questions || []).forEach(function (def, i) {
      if (onlyIndexes && onlyIndexes.indexOf(i) === -1) return;
      if (!wanted(def, levelFilter)) return;
      out.push(makeItem(subjectId, topic, i, realise(def, subjectId + ":" + topic.id + ":" + i, sessionSeed)));
    });
    return out;
  }

  // Fresh practice set for one topic. Unseen questions first; then cycle with new wording.
  function fresh(subjectId, topic, levelFilter, n) {
    var pool = [];
    (topic.questions || []).forEach(function (def, i) { if (wanted(def, levelFilter)) pool.push(i); });

    var size = Math.min(n || 10, pool.length);
    var skey = subjectId + ":" + topic.id + ":" + (levelFilter || "all");
    var seenAll = SW.store.get("seen", {});
    var seen = (seenAll[skey] || []).filter(function (i) { return pool.indexOf(i) !== -1; });
    var unseen = SW.shuffle(pool.filter(function (i) { return seen.indexOf(i) === -1; }));

    var pick;
    if (unseen.length >= size) { pick = unseen.slice(0, size); seen = seen.concat(pick); }
    else {
      var older = SW.shuffle(pool.filter(function (i) { return unseen.indexOf(i) === -1; }));
      pick = unseen.concat(older.slice(0, size - unseen.length));
      seen = pick.slice();
    }
    seenAll[skey] = seen; SW.store.set("seen", seenAll);

    return SW.shuffle(items(subjectId, topic, pick, levelFilter, entropySeed()));
  }

  function subjectPool(subjectId, levelFilter, sessionSeed) {
    var c = SW.content(subjectId), out = [];
    if (!c) return out;
    c.topics.forEach(function (t) { out = out.concat(items(subjectId, t, null, levelFilter, sessionSeed)); });
    return out;
  }

  // ---------- Paper builder ----------
  // How many questions each subject needs: a single number for everyone, or { subjectId: n }.
  function need(counts, id) {
    return typeof counts === "object" && counts !== null ? Number(counts[id]) || 0 : Number(counts) || 0;
  }

  // List the question definitions a subject could supply, without building them yet.
  function candidates(subjectId, levelFilter) {
    var c = SW.content(subjectId), out = [];
    if (!c) return out;
    c.topics.forEach(function (t) {
      (t.questions || []).forEach(function (def, i) {
        if (wanted(def, levelFilter)) out.push({ topic: t, i: i, def: def, key: subjectId + ":" + t.id + ":" + i });
      });
    });
    return out;
  }

  // Which subjects cannot supply what a paper needs. An empty list means the paper can be built.
  function shortfalls(subjectIds, counts, levelFilter) {
    var out = [];
    subjectIds.forEach(function (id) {
      var have = candidates(id, levelFilter).length, want = need(counts, id);
      if (have < want) out.push({ id: id, have: have, need: want });
    });
    return out;
  }

  function stemKey(q) { return String(q.q).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 90); }

  // Choose questions for one subject. Round robin across topics so the paper covers the syllabus,
  // unseen questions first, a mix of easy and hard where questions are tagged, no repeated stems.
  function pickForSubject(subjectId, want, levelFilter, rng) {
    var pool = candidates(subjectId, levelFilter);
    if (!pool.length || want <= 0) return [];

    var seenAll = SW.store.get("examSeen", {});
    var seen = {}; (seenAll[subjectId] || []).forEach(function (k) { seen[k] = 1; });
    var unseenCount = pool.filter(function (x) { return !seen[x.key]; }).length;
    if (unseenCount < Math.min(want, pool.length)) { seen = {}; seenAll[subjectId] = []; } // everything used: start a new cycle

    // Bucket by topic, unseen first, then a random order inside each part.
    var byTopic = {};
    rng.shuffle(pool).forEach(function (x) { (byTopic[x.topic.id] = byTopic[x.topic.id] || []).push(x); });
    var topicIds = rng.shuffle(Object.keys(byTopic));
    topicIds.forEach(function (tid) {
      var a = byTopic[tid].filter(function (x) { return !seen[x.key]; });
      var b = byTopic[tid].filter(function (x) { return seen[x.key]; });
      byTopic[tid] = a.concat(b);
    });

    var chosen = [], usedStems = {}, guard = 0, limit = pool.length * 2 + 20;
    while (chosen.length < want && guard++ < limit) {
      var progressed = false;
      for (var t = 0; t < topicIds.length && chosen.length < want; t++) {
        var list = byTopic[topicIds[t]];
        while (list.length) {
          var x = list.shift();
          var q = realise(x.def, x.key, null);
          var sk = stemKey(q);
          if (usedStems[sk]) continue;           // same question twice in one paper: skip
          usedStems[sk] = 1;
          chosen.push(makeItem(subjectId, x.topic, x.i, q));
          progressed = true;
          break;
        }
      }
      if (!progressed) break;
    }

    // Remember what this student has now seen.
    var mem = (seenAll[subjectId] || []).concat(chosen.map(function (it) { return subjectId + ":" + it.topic + ":" + it.index; }));
    seenAll[subjectId] = mem.slice(-2000);
    SW.store.set("examSeen", seenAll);

    return orderForPaper(rng.shuffle(chosen));
  }

  // Keep questions that share a passage together, in the order a reader needs them.
  function orderForPaper(list) {
    var groups = {}, order = [];
    list.forEach(function (it) {
      var g = it.q.passageId ? it.topic + "#" + it.q.passageId : "solo" + order.length;
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push(it);
    });
    var out = [];
    order.forEach(function (g) { out = out.concat(groups[g]); });
    return out;
  }

  // Build an exam paper. counts is a number or a map such as { english: 60, physics: 40 }.
  function buildExam(subjectIds, counts, presetKey, levelFilter) {
    var preset = PRESETS[presetKey] || PRESETS.utme;
    var sessionSeed = entropySeed();
    rngNow = makeRng(sessionSeed);
    var all = [], perSubject = {};
    try {
      subjectIds.forEach(function (id) {
        perSubject[id] = pickForSubject(id, need(counts, id), levelFilter, rngNow);
        all = all.concat(perSubject[id]);
      });
    } finally { rngNow = null; }

    return {
      subjects: subjectIds.slice(),
      preset: presetKey,
      sessionSeed: sessionSeed,
      items: perSubject,
      total: all.length,
      seconds: all.length * preset.secondsPerQuestion,
      answers: {},
      flags: {},
      startedAt: Date.now()
    };
  }

  function key(item) { return item.subject + ":" + item.topic + ":" + item.index; }

  function score(exam) {
    var result = { bySubject: {}, correct: 0, total: 0, answered: 0 };

    exam.subjects.forEach(function (id) {
      var list = exam.items[id] || [], right = 0, answered = 0;
      list.forEach(function (it) {
        var a = exam.answers[key(it)];
        if (a !== undefined) answered++;
        if (a === it.q.answer) right++;
      });
      result.bySubject[id] = {
        correct: right,
        total: list.length,
        answered: answered,
        marks: list.length ? Math.round((right / list.length) * 100) : 0
      };
      result.correct += right; result.total += list.length; result.answered += answered;
    });

    var marks = 0;
    exam.subjects.forEach(function (id) { marks += result.bySubject[id].marks; });
    result.marks = marks;
    result.outOf = exam.subjects.length * 100;
    result.unanswered = result.total - result.answered;
    result.incorrect = result.answered - result.correct;
    result.percentage = result.total ? Math.round((result.correct / result.total) * 100) : 0;
    return result;
  }

  // Progress
  function recordTopic(subjectId, topicId, correct, total) {
    var p = SW.store.get("progress", {});
    var k = subjectId + "/" + topicId;
    var old = p[k] || { best: 0, attempts: 0 };
    p[k] = { best: Math.max(old.best, correct), total: total, attempts: old.attempts + 1 };
    SW.store.set("progress", p);
  }
  function topicProgress(subjectId, topicId) { return SW.store.get("progress", {})[subjectId + "/" + topicId] || null; }
  function subjectProgress(subjectId) {
    var c = SW.content(subjectId);
    if (!c) return { done: 0, total: 0 };
    var done = 0, p = SW.store.get("progress", {});
    c.topics.forEach(function (t) { if (p[subjectId + "/" + t.id]) done++; });
    return { done: done, total: c.topics.length };
  }

  // Mistakes notebook
  function noteResult(subject, topic, index, wasRight) {
    var m = SW.store.get("mistakes", {}), k = subject + "|" + topic + "|" + index;
    if (wasRight) delete m[k]; else m[k] = Date.now();
    SW.store.set("mistakes", m);
  }
  function mistakeItems() {
    var m = SW.store.get("mistakes", {}), out = [];
    Object.keys(m).forEach(function (k) {
      var parts = k.split("|"), topic = SW.topic(parts[0], parts[1]);
      if (!topic) return;
      var found = items(parts[0], topic, [Number(parts[2])]);
      if (found.length) out.push(found[0]);
    });
    return out;
  }

  function saveHistory(exam, result) {
    var h = SW.store.get("history", []);
    h.unshift({ at: Date.now(), subjects: exam.subjects, marks: result.marks, outOf: result.outOf, correct: result.correct, total: result.total });
    SW.store.set("history", h.slice(0, 20));
  }

  return {
    PRESETS: PRESETS,
    realise: realise,
    items: items,
    fresh: fresh,
    subjectPool: subjectPool,
    shortfalls: shortfalls,
    buildExam: buildExam,
    key: key,
    score: score,
    recordTopic: recordTopic,
    topicProgress: topicProgress,
    subjectProgress: subjectProgress,
    noteResult: noteResult,
    mistakeItems: mistakeItems,
    saveHistory: saveHistory
  };
})();
