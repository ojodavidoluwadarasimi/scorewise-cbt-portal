// Practice and exam logic: building question sets, timing, scoring and saving progress.
SW.engine = (function () {
  var PRESETS = {
    utme: { label: "JAMB UTME style", secondsPerQuestion: 40, note: "About 40 seconds a question, like the real UTME." },
    post: { label: "Post UTME relaxed", secondsPerQuestion: 60, note: "A calmer pace. Many university screening tests are shorter, so confirm yours with your school." },
    drill: { label: "Quick drill", secondsPerQuestion: 30, note: "Short and fast. Good for a daily warm up." }
  };

  // Turn a question definition into one concrete question. A definition can be a fixed question,
  // a fixed question with reworded variants, or a generator that builds fresh numbers every time.
  var FIXED_ORDER = /above|^(I|II|III)[ ,]|\bonly\b/;
  function realise(def, key) {
    var d;
    if (typeof def.gen === "function") {
      d = def.gen(SW.rnd, SW);
    } else {
      var forms = [def].concat(def.variants || []), idx = 0;
      if (forms.length > 1) {
        var last = SW.store.get("lastform", {});
        do { idx = Math.floor(Math.random() * forms.length); } while (idx === last[key] && forms.length > 1);
        last[key] = idx; SW.store.set("lastform", last);
      }
      d = forms[idx];
    }
    var options = d.correct !== undefined ? [d.correct].concat(d.wrong) : d.options.slice();
    var correctText = d.correct !== undefined ? d.correct : d.options[d.answer];
    var keep = options.some(function (o) { return FIXED_ORDER.test(String(o)); });
    if (!keep) options = SW.shuffle(options);
    return {
      q: d.q, options: options, answer: options.indexOf(correctText), explanation: d.explanation,
      steps: d.steps, trap: d.trap, passageId: d.passageId || def.passageId, level: def.level || "jamb"
    };
  }

  // levelFilter: "jamb" (JAMB level only), "uni" (university level only), "post" or empty (everything).
  function wanted(def, levelFilter) {
    var lv = def.level || "jamb";
    if (levelFilter === "jamb") return lv === "jamb";
    if (levelFilter === "uni") return lv === "uni";
    return true;
  }

  // Flatten one topic's questions into exam items, each with a freshly worded question.
  function items(subjectId, topic, onlyIndexes, levelFilter) {
    var out = [];
    (topic.questions || []).forEach(function (def, i) {
      if (onlyIndexes && onlyIndexes.indexOf(i) === -1) return;
      if (!wanted(def, levelFilter)) return;
      var q = realise(def, subjectId + ":" + topic.id + ":" + i);
      out.push({ subject: subjectId, topic: topic.id, topicTitle: topic.title, index: i, q: q, level: q.level, passage: q.passageId && topic.passages ? topic.passages[q.passageId] : null });
    });
    return out;
  }

  // A fresh practice set for one topic. Questions you have not seen yet come first, so "try again"
  // gives new questions. When the topic runs out, the cycle restarts and the wording changes again.
  function fresh(subjectId, topic, levelFilter, n) {
    var pool = [];
    (topic.questions || []).forEach(function (def, i) { if (wanted(def, levelFilter)) pool.push(i); });
    var size = Math.min(n || 10, pool.length), skey = subjectId + ":" + topic.id + ":" + (levelFilter || "all");
    var seenAll = SW.store.get("seen", {}), seen = (seenAll[skey] || []).filter(function (i) { return pool.indexOf(i) !== -1; });
    var unseen = SW.shuffle(pool.filter(function (i) { return seen.indexOf(i) === -1; }));
    var pick;
    if (unseen.length >= size) { pick = unseen.slice(0, size); seen = seen.concat(pick); }
    else {
      var older = SW.shuffle(pool.filter(function (i) { return unseen.indexOf(i) === -1; }));
      pick = unseen.concat(older.slice(0, size - unseen.length));
      seen = pick.slice();
    }
    seenAll[skey] = seen; SW.store.set("seen", seenAll);
    return SW.shuffle(items(subjectId, topic, pick, levelFilter));
  }

  function subjectPool(subjectId, levelFilter) {
    var c = SW.content(subjectId), out = [];
    if (!c) return out;
    c.topics.forEach(function (t) { out = out.concat(items(subjectId, t, null, levelFilter)); });
    return out;
  }

  // Build an exam: for each chosen subject take `count` questions spread across topics.
  function buildExam(subjectIds, count, presetKey, levelFilter) {
    var preset = PRESETS[presetKey] || PRESETS.utme;
    var all = [], perSubject = {};
    subjectIds.forEach(function (id) {
      var pool = SW.shuffle(subjectPool(id, levelFilter));
      var take = Math.min(count, pool.length);
      perSubject[id] = pool.slice(0, take);
      all = all.concat(perSubject[id]);
    });
    return {
      subjects: subjectIds.slice(),
      preset: presetKey,
      items: perSubject,
      total: all.length,
      seconds: all.length * preset.secondsPerQuestion,
      answers: {},   // key "subject:index" -> chosen option
      flags: {},
      startedAt: Date.now()
    };
  }

  function key(item) { return item.subject + ":" + item.topic + ":" + item.index; }

  function score(exam) {
    var result = { bySubject: {}, correct: 0, total: 0, answered: 0 };
    exam.subjects.forEach(function (id) {
      var list = exam.items[id], right = 0, answered = 0;
      list.forEach(function (it) {
        var a = exam.answers[key(it)];
        if (a !== undefined) answered++;
        if (a === it.q.answer) right++;
      });
      result.bySubject[id] = { correct: right, total: list.length, answered: answered, marks: list.length ? Math.round((right / list.length) * 100) : 0 };
      result.correct += right; result.total += list.length; result.answered += answered;
    });
    var marks = 0;
    exam.subjects.forEach(function (id) { marks += result.bySubject[id].marks; });
    result.marks = marks;
    result.outOf = exam.subjects.length * 100;
    return result;
  }

  // Progress: best score per topic.
  function recordTopic(subjectId, topicId, correct, total) {
    var p = SW.store.get("progress", {});
    var k = subjectId + "/" + topicId;
    var old = p[k] || { best: 0, attempts: 0 };
    p[k] = { best: Math.max(old.best, correct), total: total, attempts: old.attempts + 1 };
    SW.store.set("progress", p);
  }
  function topicProgress(subjectId, topicId) {
    return SW.store.get("progress", {})[subjectId + "/" + topicId] || null;
  }
  function subjectProgress(subjectId) {
    var c = SW.content(subjectId); if (!c) return { done: 0, total: 0 };
    var done = 0, p = SW.store.get("progress", {});
    c.topics.forEach(function (t) { if (p[subjectId + "/" + t.id]) done++; });
    return { done: done, total: c.topics.length };
  }

  // Mistakes notebook: remembers questions answered wrongly, forgets them once answered correctly.
  function mistakeKey(subject, topic, index) { return subject + "|" + topic + "|" + index; }
  function noteResult(subject, topic, index, wasRight) {
    var m = SW.store.get("mistakes", {});
    var k = mistakeKey(subject, topic, index);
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
    PRESETS: PRESETS, realise: realise, items: items, fresh: fresh, subjectPool: subjectPool, buildExam: buildExam, key: key, score: score,
    recordTopic: recordTopic, topicProgress: topicProgress, subjectProgress: subjectProgress,
    noteResult: noteResult, mistakeItems: mistakeItems, saveHistory: saveHistory
  };
})();
