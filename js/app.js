// ScoreWise front end: hash routing, pages, practice, mock exam and results.
(function () {
  var app = document.getElementById("app");
  var authReady = false;
  var t = SW.t;

  // Every picture used by the app. Change a file name here and nowhere else.
  var IMG = {
    hero: "assets/images/hero-students.jpg",
    desk: "assets/images/study-desk.jpg",
    exam: "assets/images/exam-screen.jpg",
    result: "assets/images/results-celebration.jpg",
    logo: "assets/images/logo-mark.png"
  };

  // A picture that shows a labelled placeholder when the file is missing.
  SW.imgFail = function (el) {
    var d = document.createElement("div");
    d.className = "img-ph";
    d.textContent = "Add image: " + (el.getAttribute("data-file") || el.alt);
    el.replaceWith(d);
  };
  function pic(src, alt, cls) {
    var file = src.split("/").pop();
    return '<img class="' + (cls || "photo") + '" src="' + src + '" alt="' + SW.esc(alt) + '" data-file="' + file + '" loading="lazy" onerror="SW.imgFail(this)">';
  }

  var typedTimer = null, examTimer = null, P = null, E = null, LAST = null;
  try { E = JSON.parse(localStorage.getItem("scorewise:exam-in-progress") || "null"); } catch (e) { E = null; }

  // ---------- View plumbing ----------
  function view(html, keepScroll) {
    app.innerHTML = html;
    if (!keepScroll) window.scrollTo(0, 0);
    var h = app.querySelector("h1, h2");
    if (h && !keepScroll) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    reveal();
  }
  function reveal() {
    var els = app.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }
  function typeHero() {
    var el = document.getElementById("typed");
    if (!el) return;
    var words = ["pass JAMB.", "own 100 level.", "score higher."], w = 0, c = 0, del = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = words[0]; return; }
    function tick() {
      var word = words[w];
      c += del ? -1 : 1;
      el.textContent = word.slice(0, c);
      var wait = del ? 45 : 85;
      if (!del && c === word.length) { del = true; wait = 1400; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
      typedTimer = setTimeout(tick, wait);
    }
    tick();
  }
  function confirmBox(title, text, ok, cb) {
    var d = document.getElementById("dlg");
    document.getElementById("dlgTitle").textContent = title;
    document.getElementById("dlgText").textContent = text;
    document.getElementById("dlgOk").textContent = ok;
    document.getElementById("dlgOk").onclick = function () { d.close(); cb(); };
    document.getElementById("dlgNo").onclick = function () { d.close(); };
    if (d.showModal) d.showModal(); else if (window.confirm(text)) cb();
  }
  function setNav(name) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  // ---------- Reusable pieces ----------
  function lessonHtml(blocks) {
    return blocks.map(function (b) {
      var k = Object.keys(b)[0], v = b[k];
      if (k === "h") return "<h3>" + t(v) + "</h3>";
      if (k === "p") return "<p>" + t(v) + "</p>";
      if (k === "ul") return "<ul>" + v.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul>";
      if (k === "ol") return "<ol>" + v.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ol>";
      if (k === "formula") return '<div class="formula">' + v.map(function (x) { return "<div>" + t(x) + "</div>"; }).join("") + "</div>";
      if (k === "tip") return '<div class="tip"><div class="label">Exam tip</div>' + t(v) + "</div>";
      if (k === "example") {
        var ex = '<div class="example"><div class="label">Worked example</div>';
        if (v.q) ex += "<p><b>" + t(v.q) + "</b></p>";
        ex += structuredHtml(v); // supports matrix/table on examples too
        if (v.steps) {
          if (Array.isArray(v.steps)) {
            ex += "<ol>" + v.steps.map(function (s) { return "<li>" + t(s) + "</li>"; }).join("") + "</ol>";
          } else {
            ex += "<p>" + t(v.steps) + "</p>";
          }
        }
        if (v.a) ex += "<p><b>Answer: " + t(v.a) + "</b></p>";
        if (v.answerMatrix) ex += structuredHtml({ matrix: v.answerMatrix });
        return ex + "</div>";
      }
      if (k === "table") return '<div class="table-wrap"><table><thead><tr>' + v.head.map(function (x) { return "<th>" + t(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        v.rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + t(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      return "";
    }).join("");
          }

  // Practice and exam logic: building question sets, timing, scoring and saving progress.
// Updated: session seeds, stronger variant rotation, matrix/table pass-through.
SW.engine = (function () {
  var PRESETS = {
    utme:  { label: "JAMB UTME style",   secondsPerQuestion: 40, note: "About 40 seconds a question, like the real UTME." },
    post:  { label: "Post UTME relaxed", secondsPerQuestion: 60, note: "A calmer pace. Many university screening tests are shorter, so confirm yours with your school." },
    drill: { label: "Quick drill",       secondsPerQuestion: 30, note: "Short and fast. Good for a daily warm up." }
  };

  // Options that must keep their order (I, II, III / "above" / "only")
  var FIXED_ORDER = /above|^(I|II|III)[ ,]|\bonly\b/i;

  // Simple seeded random helper so two sessions diverge even with the same code path
  function seededRandom(seed) {
    var x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  // Turn a question definition into one concrete question.
  // Supports: fixed question, variants[], or gen().
  // sessionSeed (optional) pushes different users/sessions toward different variants.
  function realise(def, key, sessionSeed) {
    var d;

    if (typeof def.gen === "function") {
      // Generators always produce a fresh concrete question
      d = def.gen(SW.rnd, SW);
    } else {
      var forms = [def].concat(def.variants || []);
      var idx = 0;

      if (forms.length > 1) {
        var last = SW.store.get("lastform", {});
        var tries = 0;

        do {
          if (sessionSeed != null) {
            // Mix store state + session seed so concurrent users diverge
            idx = Math.floor(seededRandom(sessionSeed + tries * 17 + (last[key] || 0)) * forms.length);
          } else {
            idx = Math.floor(Math.random() * forms.length);
          }
          tries++;
        } while (idx === last[key] && forms.length > 1 && tries < 8);

        last[key] = idx;
        SW.store.set("lastform", last);
      }

      d = forms[idx];
    }

    // Build options list
    var options = d.correct !== undefined
      ? [d.correct].concat(d.wrong || [])
      : (d.options ? d.options.slice() : []);

    var correctText = d.correct !== undefined
      ? d.correct
      : (d.options ? d.options[d.answer] : undefined);

    // Shuffle options unless order is meaningful
    var keep = options.some(function (o) {
      return FIXED_ORDER.test(String(o));
    });
    if (!keep && options.length > 1) {
      options = SW.shuffle(options);
    }

    var answerIndex = options.indexOf(correctText);
    if (answerIndex < 0) answerIndex = 0; // safety

    return {
      q: d.q,
      options: options,
      answer: answerIndex,
      explanation: d.explanation,
      steps: d.steps,
      trap: d.trap,
      passageId: d.passageId || def.passageId,
      level: def.level || d.level || "jamb",
      // Structured data for richer rendering (matrices, tables)
      matrix: d.matrix || def.matrix || null,
      table: d.table || def.table || null
    };
  }

  // levelFilter: "jamb" | "uni" | "post" | empty (everything)
  function wanted(def, levelFilter) {
    var lv = def.level || "jamb";
    if (levelFilter === "jamb") return lv === "jamb";
    if (levelFilter === "uni")  return lv === "uni";
    return true;
  }

  // Flatten one topic into exam items (each realised with optional sessionSeed)
  function items(subjectId, topic, onlyIndexes, levelFilter, sessionSeed) {
    var out = [];
    (topic.questions || []).forEach(function (def, i) {
      if (onlyIndexes && onlyIndexes.indexOf(i) === -1) return;
      if (!wanted(def, levelFilter)) return;

      var q = realise(def, subjectId + ":" + topic.id + ":" + i, sessionSeed);
      out.push({
        subject: subjectId,
        topic: topic.id,
        topicTitle: topic.title,
        index: i,
        q: q,
        level: q.level,
        passage: q.passageId && topic.passages ? topic.passages[q.passageId] : null
      });
    });
    return out;
  }

  // Fresh practice set for one topic. Unseen questions first; then cycle with new wording.
  function fresh(subjectId, topic, levelFilter, n) {
    var pool = [];
    (topic.questions || []).forEach(function (def, i) {
      if (wanted(def, levelFilter)) pool.push(i);
    });

    var size = Math.min(n || 10, pool.length);
    var skey = subjectId + ":" + topic.id + ":" + (levelFilter || "all");
    var seenAll = SW.store.get("seen", {});
    var seen = (seenAll[skey] || []).filter(function (i) {
      return pool.indexOf(i) !== -1;
    });

    var unseen = SW.shuffle(pool.filter(function (i) {
      return seen.indexOf(i) === -1;
    }));

    var pick;
    if (unseen.length >= size) {
      pick = unseen.slice(0, size);
      seen = seen.concat(pick);
    } else {
      var older = SW.shuffle(pool.filter(function (i) {
        return unseen.indexOf(i) === -1;
      }));
      pick = unseen.concat(older.slice(0, size - unseen.length));
      seen = pick.slice();
    }

    seenAll[skey] = seen;
    SW.store.set("seen", seenAll);

    // New session seed every practice set so variants/numbers shift
    var sessionSeed = Date.now() % 100000;
    return SW.shuffle(items(subjectId, topic, pick, levelFilter, sessionSeed));
  }

  function subjectPool(subjectId, levelFilter, sessionSeed) {
    var c = SW.content(subjectId);
    var out = [];
    if (!c) return out;
    c.topics.forEach(function (t) {
      out = out.concat(items(subjectId, t, null, levelFilter, sessionSeed));
    });
    return out;
  }

  // Build an exam paper. Each call gets a new sessionSeed so papers diverge.
  function buildExam(subjectIds, count, presetKey, levelFilter) {
    var preset = PRESETS[presetKey] || PRESETS.utme;
    var sessionSeed = Date.now() % 100000;
    var all = [];
    var perSubject = {};

    subjectIds.forEach(function (id) {
      var pool = subjectPool(id, levelFilter, sessionSeed);
      pool = SW.shuffle(pool);
      var take = Math.min(count, pool.length);
      perSubject[id] = pool.slice(0, take);
      all = all.concat(perSubject[id]);
    });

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

  function key(item) {
    return item.subject + ":" + item.topic + ":" + item.index;
  }

  function score(exam) {
    var result = { bySubject: {}, correct: 0, total: 0, answered: 0 };

    exam.subjects.forEach(function (id) {
      var list = exam.items[id] || [];
      var right = 0;
      var answered = 0;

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

      result.correct += right;
      result.total += list.length;
      result.answered += answered;
    });

    var marks = 0;
    exam.subjects.forEach(function (id) {
      marks += result.bySubject[id].marks;
    });
    result.marks = marks;
    result.outOf = exam.subjects.length * 100;
    return result;
  }

  // Progress
  function recordTopic(subjectId, topicId, correct, total) {
    var p = SW.store.get("progress", {});
    var k = subjectId + "/" + topicId;
    var old = p[k] || { best: 0, attempts: 0 };
    p[k] = {
      best: Math.max(old.best, correct),
      total: total,
      attempts: old.attempts + 1
    };
    SW.store.set("progress", p);
  }

  function topicProgress(subjectId, topicId) {
    return SW.store.get("progress", {})[subjectId + "/" + topicId] || null;
  }

  function subjectProgress(subjectId) {
    var c = SW.content(subjectId);
    if (!c) return { done: 0, total: 0 };
    var done = 0;
    var p = SW.store.get("progress", {});
    c.topics.forEach(function (t) {
      if (p[subjectId + "/" + t.id]) done++;
    });
    return { done: done, total: c.topics.length };
  }

  // Mistakes notebook
  function mistakeKey(subject, topic, index) {
    return subject + "|" + topic + "|" + index;
  }

  function noteResult(subject, topic, index, wasRight) {
    var m = SW.store.get("mistakes", {});
    var k = mistakeKey(subject, topic, index);
    if (wasRight) delete m[k];
    else m[k] = Date.now();
    SW.store.set("mistakes", m);
  }

  function mistakeItems() {
    var m = SW.store.get("mistakes", {});
    var out = [];
    Object.keys(m).forEach(function (k) {
      var parts = k.split("|");
      var topic = SW.topic(parts[0], parts[1]);
      if (!topic) return;
      var found = items(parts[0], topic, [Number(parts[2])]);
      if (found.length) out.push(found[0]);
    });
    return out;
  }

  function saveHistory(exam, result) {
    var h = SW.store.get("history", []);
    h.unshift({
      at: Date.now(),
      subjects: exam.subjects,
      marks: result.marks,
      outOf: result.outOf,
      correct: result.correct,
      total: result.total
    });
    SW.store.set("history", h.slice(0, 20));
  }

  return {
    PRESETS: PRESETS,
    realise: realise,
    items: items,
    fresh: fresh,
    subjectPool: subjectPool,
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
  function solutionHtml(it, chosen) {
    var q = it.q, right = chosen === q.answer, skipped = chosen === undefined || chosen === null;
    var verdict = skipped ? "You did not answer this one" : right ? "Correct" : "Not quite";
    var html = '<div class="solution ' + (right ? "is-right" : "is-wrong") + '"><div class="verdict">' + verdict + "</div>";
    html += "<p><b>Correct answer: " + SW.letters[q.answer] + ". " + t(q.options[q.answer]) + "</b></p>";
    if (!right && !skipped) html += "<p class=\"muted\">You chose " + SW.letters[chosen] + ". " + t(q.options[chosen]) + "</p>";
    if (q.steps) html += '<div class="label">Solution step by step</div><ol>' + q.steps.map(function (s) { return "<li>" + t(s) + "</li>"; }).join("") + "</ol>";
    html += '<div class="label">Why</div><p>' + t(q.explanation) + "</p>";
    if (q.trap) html += '<div class="watch"><b>Watch out:</b> ' + t(q.trap) + "</div>";
    return html + "</div>";
  }

  function questionBlock(it, opts) {
    // opts: chosen, locked, showRight
    var q = it.q, html = "";
    if (it.passage) html += '<div class="passage"><b>Passage</b>' + t(it.passage).replace(/\n+/g, "</p><p>") + "</div>";
    html += '<div class="q-text">' + t(q.q) + "</div>";
    html += structuredHtml(q); // only shows something when matrix/table exists
    html += '<div class="options" role="group" aria-label="Answer options">';
    q.options.forEach(function (o, i) {
      var cls = "option";
      if (opts.locked) { if (i === q.answer) cls += " right"; else if (i === opts.chosen) cls += " wrong"; }
      else if (i === opts.chosen) cls += " selected";
      html += '<button class="' + cls + '" data-opt="' + i + '"' + (opts.locked ? " disabled" : "") + '><span class="letter">' + SW.letters[i] + "</span><span>" + t(o) + "</span></button>";
    });
    return html + "</div>";
  }

  function pill(text, cls) { return '<span class="chip ' + (cls || "") + '">' + t(text) + "</span>"; }

  // ---------- Home ----------
  function home() {
    setNav("home");
    view(
      '<section class="hero"><div class="hero-grid"><div>' +
      '<div class="eyebrow">For JAMB and Postutme Students</div>' +
      '<h1>Study smart and <span class="typed" id="typed"></span><span class="caret"></span></h1>' +
      '<p class="lead">Choose your course, learn each topic in plain English, then practise questions that show you the full working. Sit mock computer based tests until the real one feels familiar.</p>' +
      '<div class="btn-row"><a class="btn btn-primary" href="#/courses">Pick my course</a><a class="btn btn-soft" href="#/exam">Try a mock exam</a></div>' +
      '<div class="hero-stats">' + pill("Instant corrections", "chip-good") + pill("Fast time tips") + pill("Works on your phone") + "</div>" +
      '</div><div class="hero-art">' + pic(IMG.hero, "Students holding books and smiling") + "</div></div></section>" +

      '<section class="section"><div class="section-head" data-reveal="up"><div class="eyebrow">Who it is for</div><h2>One place for every stage</h2></div><div class="grid grid-3">' +
      aud("JAMB", "UTME candidates", "Study the subjects for your course and practise at the real exam pace: about 40 seconds a question.", 0) +
      aud("PU", "Post UTME candidates", "Switch to a pace and format that suits your university screening test.", 120) +
    

      '<section class="section"><div class="section-head" data-reveal="up"><div class="eyebrow">How it works</div><h2>Three simple steps</h2></div><div class="steps">' +
      step("Pick your course", "We show the subjects JAMB asks for that course. Choose any optional ones.", 0) +
      step("Read a short topic", "Each topic has plain notes, formulas, worked examples and fast tips.", 120) +
      step("Solve and learn", "Answer questions and see the full solution, step by step, with the common trap to avoid.", 240) +
      "</div></section>" +

      '<section class="section"><div class="feature-split"><div class="photo-frame" data-reveal="left">' + pic(IMG.exam, "A student taking a computer based test") + '</div>' +
      '<div data-reveal="right"><div class="eyebrow">Exam practice</div><h2>Feel the real CBT before the real day</h2>' +
      '<p class="lead">A timer, a question palette, flags for hard questions and subject tabs, just like a computer based test. Your score is shown per subject and out of 400 for four subjects.</p>' +
      '<div class="btn-row"><a class="btn btn-primary" href="#/exam">Start a mock exam</a></div></div></div></section>' +

      '<section class="section"><div class="section-head" data-reveal="up"><div class="eyebrow">Made to help you pass</div><h2>Small habits that add marks</h2></div><div class="bento">' +
      bento("Corrections you can learn from", "Every question ends with the right answer, the working and the trap that catches many candidates.", 0) +
      bento("Mistakes notebook", "Questions you miss are saved so you can retry only those until you get them right.", 100) +
      bento("Time management tips", "Learn when to move on, how to flag a question and how to use the last ten minutes.", 200) +
      "</div></section>" +

      '<section class="section"><div class="card" data-reveal="zoom"><div class="feature-split"><div><h2>Start with one topic today</h2><p class="lead">Ten focused minutes a day beats a weekend of panic.</p><div class="btn-row"><a class="btn btn-primary" href="#/courses">Choose a course</a></div></div><div class="photo-frame">' + pic(IMG.desk, "A student studying at a desk") + "</div></div></div></section>"
    );
    clearTimeout(typedTimer); typeHero();
  }
  function aud(badge, title, text, d) { return '<div class="card audience-card" data-reveal="up" style="--d:' + d + 'ms"><span class="badge">' + badge + "</span><h3>" + title + "</h3><p class=\"muted\">" + text + "</p></div>"; }
  function step(title, text, d) { return '<div class="card step" data-reveal="up" style="--d:' + d + 'ms"><h3>' + title + "</h3><p class=\"muted\">" + text + "</p></div>"; }
  function bento(title, text, d) { return '<div class="card" data-reveal="zoom" style="--d:' + d + 'ms"><h3>' + title + "</h3><p class=\"muted\">" + text + "</p></div>"; }

  // ---------- Courses ----------
  function courses(query) {
    setNav("courses");
    var groups = {}, order = [];
    SW_COURSES.forEach(function (c) { if (!groups[c.group]) { groups[c.group] = []; order.push(c.group); } groups[c.group].push(c); });
    view(
      '<div class="section"><div class="section-head"><div class="eyebrow">Step 1</div><h1>Pick your course</h1><p class="lead">We will show the subjects you need for it.</p></div>' +
      '<label class="sr" for="cs" style="position:absolute;left:-999px">Search courses</label>' +
      '<input class="search" id="cs" type="search" placeholder="Search for a course, for example Law or Nursing" autocomplete="off">' +
      '<div id="clist"></div></div>'
    );
    var input = document.getElementById("cs");
    function paint() {
      var q = input.value.trim().toLowerCase(), html = "";
      order.forEach(function (g) {
        var list = groups[g].filter(function (c) { return !q || c.name.toLowerCase().indexOf(q) !== -1; });
        if (!list.length) return;
        html += '<div class="group-title">' + t(g) + '</div><div class="course-list">' +
          list.map(function (c) { return '<a class="course-btn" href="#/course/' + c.id + '">' + t(c.name) + "</a>"; }).join("") + "</div>";
      });
      document.getElementById("clist").innerHTML = html || '<p class="muted">No course matches that. Try another word.</p>';
    }
    input.addEventListener("input", paint); paint();
  }

  var picks = {}; // per course choices kept in memory
  function course(id) {
    setNav("courses");
    var c = SW.course(id);
    if (!c) return notFound();
    var chosen = picks[id] || (picks[id] = c.pick.map(function () { return []; }));
    function paint() {
      var subjects = ["english"].concat(c.fixed);
      chosen.forEach(function (arr) { subjects = subjects.concat(arr); });
      var seen = {}; subjects = subjects.filter(function (s) { if (seen[s]) return false; seen[s] = 1; return true; });
      var complete = chosen.every(function (arr, i) { return arr.length === c.pick[i].n; });
      var html = '<div class="section"><div class="page-head"><div><div class="eyebrow">' + t(c.group) + "</div><h1>" + t(c.name) + '</h1><p class="lead">Use of English is compulsory for everyone, then these subjects. Confirm your combination on the official JAMB website before you register.</p></div></div>';
      c.pick.forEach(function (p, i) {
        html += '<div class="pick-group"><b>Choose ' + p.n + " from these</b><div class=\"pick-options\">" +
          p.from.map(function (s) { return '<button class="pick-chip" data-g="' + i + '" data-s="' + s + '" aria-pressed="' + (chosen[i].indexOf(s) !== -1) + '">' + t(SW.subjectName(s)) + "</button>"; }).join("") + "</div></div>";
      });
      html += '<h2 style="margin-top:26px">Your subjects</h2>';
      if (!complete) html += '<p class="muted">Make your choices above to see your full combination.</p>';
      html += '<div class="grid grid-3">' + subjects.map(function (s) { return subjectCard(s); }).join("") + "</div>";
      var ready = subjects.filter(function (s) { return SW.content(s); });
      if (complete && ready.length) html += '<div class="btn-row" style="margin-top:22px"><a class="btn btn-primary" href="#/exam/' + ready.join(",") + '">Mock exam with my subjects</a></div>';
      html += "</div>";
      view(html, true);
    }
    paint();
    app.onclick = function (e) {
      var b = e.target.closest(".pick-chip"); if (!b) return;
      var g = Number(b.getAttribute("data-g")), s = b.getAttribute("data-s"), arr = chosen[g], at = arr.indexOf(s);
      if (at !== -1) arr.splice(at, 1);
      else { if (arr.length >= c.pick[g].n) arr.shift(); arr.push(s); }
      paint();
    };
  }

  function subjectCard(id) {
    var s = SW_SUBJECTS[id]; if (!s) return "";
    var live = !!SW.content(id);
    var cover = s.cover ? pic(s.cover, s.name + " cover", "photo") : '<div class="subject-placeholder">' + t(s.short) + "</div>";
    var prog = SW.engine.subjectProgress(id);
    var inner = '<div class="photo-frame" style="border-radius:0">' + cover + '</div><div class="body"><h3>' + t(s.name) + "</h3><p class=\"muted\">" + t(live ? s.blurb : "Notes and questions are coming soon.") + "</p>" +
      (live ? '<div class="meter" aria-hidden="true"><i style="width:' + (prog.total ? Math.round(prog.done / prog.total * 100) : 0) + '%"></i></div><p class="muted" style="margin:6px 0 0;font-size:.85rem">' + prog.done + " of " + prog.total + " topics practised</p>" : pill("Coming soon", "chip-soon")) + "</div>";
    return live ? '<a class="card card-link subject-card" href="#/subject/' + id + '">' + inner + "</a>" : '<div class="card subject-card soon">' + inner + "</div>";
  }

  // ---------- Subject and topic ----------
  function subject(id) {
    setNav("courses");
    var s = SW_SUBJECTS[id], c = SW.content(id);
    if (!s || !c) return notFound();
    var html = '<div class="section"><div class="page-head"><div><div class="eyebrow">Subject</div><h1>' + t(s.name) + '</h1><p class="lead">' + t(s.blurb) + '</p><div class="btn-row"><a class="btn btn-primary" href="#/practice/' + id + '/all/jamb">Mixed practice</a><a class="btn btn-soft" href="#/exam/' + id + '">Timed test</a></div></div></div>';
    if (s.tips) html += '<div class="fast" style="margin:22px 0"><div class="label">Fast tips for ' + t(s.short) + "</div><ul>" + s.tips.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul></div>";
    html += "<h2>Topics</h2><ol class=\"topic-list\">";
    c.topics.forEach(function (tp, i) {
      var p = SW.engine.topicProgress(id, tp.id);
      html += '<li class="card topic-item"><span class="num">' + (i + 1) + '</span><div class="grow"><h3>' + t(tp.title) + '</h3><p class="muted">' + t(tp.summary) + "</p>" +
        (p ? pill("Best " + p.best + " of " + p.total, "chip-good") : "") +
        '<div class="btn-row" style="margin-top:10px"><a class="btn btn-soft" href="#/topic/' + id + "/" + tp.id + '">Read topic</a><a class="btn btn-primary" href="#/practice/' + id + "/" + tp.id + '/jamb">Practise</a></div></div></li>';
    });
    view(html + "</ol></div>");
  }

  function topicPage(sid, tid) {
    setNav("courses");
    var tp = SW.topic(sid, tid);
    if (!tp) return notFound();
    var html = '<div class="section"><p><a href="#/subject/' + sid + '">Back to ' + t(SW.subjectName(sid)) + '</a></p><h1>' + t(tp.title) + '</h1><div class="lesson">' + lessonHtml(tp.lesson);
    if (tp.fastTips) html += '<div class="fast"><div class="label">Fast tips</div><ul>' + tp.fastTips.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul></div>";
    var hasUni = tp.questions.some(function (d) { return d.level === "uni"; });
    html += '</div><div class="btn-row" style="margin-top:26px"><a class="btn btn-primary" href="#/practice/' + sid + "/" + tid + '/jamb">Practise at JAMB level</a>' +
      (hasUni ? '<a class="btn btn-soft" href="#/practice/' + sid + "/" + tid + '/uni">University level</a>' : "") + '</div><p class="notice" style="margin-top:14px;max-width:760px">Questions are reworded and renumbered each time you practise, so memorising an answer will not help. Understand the method.</p></div>';
    view(html);
  }

  // ---------- Practice ----------
  function practice(sid, tid, level) {
    setNav("courses");
    level = level || "jamb";
    var list;
    if (sid === "mistakes") list = SW.shuffle(SW.engine.mistakeItems());
    else if (tid === "all") list = SW.shuffle(SW.engine.subjectPool(sid, level)).slice(0, 10);
    else { var tp = SW.topic(sid, tid); if (!tp) return notFound(); list = SW.engine.items(sid, tp, null, level); }
    if (!list.length) return view('<div class="section empty card"><h2>Nothing to practise here yet</h2><p class="muted">When you miss a question it is saved in your mistakes notebook.</p><a class="btn btn-primary" href="#/courses">Choose a course</a></div>');
    P = { sid: sid, tid: tid, level: level, list: list, i: 0, right: 0, chosen: null, locked: false };
    drawPractice();
  }
  function drawPractice() {
    var it = P.list[P.i], total = P.list.length;
    var html = '<div class="section q-wrap"><div class="q-top"><b>Question ' + (P.i + 1) + " of " + total + "</b>" + pill(it.level === "uni" ? "University level" : "JAMB level", it.level === "uni" ? "chip-warn" : "chip-good") + pill(it.topicTitle) + '</div><div class="progress"><i style="width:' + Math.round(P.i / total * 100) + '%"></i></div>' +
      questionBlock(it, { chosen: P.chosen, locked: P.locked });
    if (P.locked) html += solutionHtml(it, P.chosen) + '<div class="btn-row" style="margin-top:16px"><button class="btn btn-primary" id="nextQ">' + (P.i + 1 === total ? "See my result" : "Next question") + "</button></div>";
    view(html + "</div>", true);
    app.onclick = function (e) {
      var o = e.target.closest(".option");
      if (o && !P.locked) {
        P.chosen = Number(o.getAttribute("data-opt")); P.locked = true;
        var ok = P.chosen === it.q.answer; if (ok) P.right++;
        SW.engine.noteResult(it.subject, it.topic, it.index, ok);
        drawPractice();
        var sol = app.querySelector(".solution"); if (sol) sol.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if (e.target.id === "nextQ") {
        if (P.i + 1 === total) return practiceDone();
        P.i++; P.chosen = null; P.locked = false; drawPractice(); window.scrollTo(0, 0);
      }
    };
  }
  function practiceDone() {
    var total = P.list.length, pct = Math.round(P.right / total * 100);
    if (P.tid !== "all" && P.sid !== "mistakes") SW.engine.recordTopic(P.sid, P.tid, P.right, total);
    var msg = pct >= 80 ? "Strong work. Try a timed test next." : pct >= 50 ? "Good start. Read the corrections again, then retry." : "Do not worry. Read the topic again, then retry. Every mistake is a lesson.";
    var back = P.sid === "mistakes" ? "#/mistakes" : "#/subject/" + P.sid;
    view('<div class="section q-wrap"><div class="card score-card">' + pic(IMG.result, "A happy student with a good result", "photo") + '<div class="eyebrow">Practice complete</div><div class="score-big">' + P.right + " / " + total + '</div><p class="lead" style="margin:0 auto 18px">' + msg + '</p><div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="#/practice/' + P.sid + "/" + P.tid + "/" + P.level + '">Try again with new wording</a><a class="btn btn-soft" href="' + back + '">Back</a></div></div></div>');
    app.onclick = null;
  }

  // ---------- Mistakes ----------
  function mistakes() {
    setNav("mistakes");
    var n = SW.engine.mistakeItems().length;
    view('<div class="section"><h1>Mistakes notebook</h1><p class="lead">Questions you answered wrongly appear here. Answer one correctly and it leaves the list.</p>' +
      (n ? '<div class="card"><h3>' + n + " question" + (n === 1 ? "" : "s") + ' to fix</h3><div class="btn-row"><a class="btn btn-primary" href="#/practice/mistakes/all">Retry my mistakes</a></div></div>'
        : '<div class="card empty">' + pic(IMG.desk, "A student studying at a desk") + '<h3 style="margin-top:14px">Your notebook is empty</h3><p class="muted">Practise a topic and any questions you miss will be saved here.</p><a class="btn btn-primary" href="#/courses">Start practising</a></div>') + "</div>");
  }

  // ---------- Jamb Mock exam ----------
  function examSetup(csv) {
    setNav("exam");
    var avail = SW.available(), pre = csv ? csv.split(",") : ["english"];
    if (!avail.length) return view('<div class="section card empty"><h2>No questions loaded yet</h2><p class="muted">Add subject files in data/subjects to enable mock exams.</p></div>');
    var resumeHtml = E ? '<div class="notice resume-notice"><b>You have an unfinished examination.</b> Your answers and remaining time were saved on this device. <a href="#/exam/run">Resume examination</a></div>' : "";
    var html = resumeHtml + '<div class="section"><div class="section-head"><div class="eyebrow">Computer based test</div><h1>Set up your mock exam</h1><p class="lead">The real UTME has four subjects. Choose up to four.</p></div><div class="card"><div class="setup-grid">' +
      '<div class="field"><label>Subjects</label><div class="check-row" id="subs">' +
      avail.map(function (s) { return '<label><input type="checkbox" value="' + s + '"' + (pre.indexOf(s) !== -1 ? " checked" : "") + "> " + t(SW_SUBJECTS[s].name) + "</label>"; }).join("") + "</div></div>" +
      '<div class="field"><label for="preset">Format</label><select id="preset"><option value="utme">JAMB UTME simulation (180 questions)</option>' + Object.keys(SW.engine.PRESETS).filter(function(k){return k !== "utme";}).map(function (k) { return '<option value="' + k + '">' + t(SW.engine.PRESETS[k].label) + "</option>"; }).join("") + '</select><p class="notice" id="pnote" style="margin-top:8px"></p></div>' +
      '<div class="field"><label for="cname">Candidate name (optional)</label><input id="cname" maxlength="40" placeholder="Your name"></div>' +
      '<div class="field"><label for="level">Level</label><select id="level"><option value="jamb">JAMB UTME level</option><option value="post">Post UTME (JAMB and harder questions)</option><option value="uni">University, 100 and 200 level</option></select></div>' +
      '<div class="field"><label for="count">Questions per subject (custom practice)</label><select id="count"><option value="10">10</option><option value="20">20</option><option value="40">40 (UTME size)</option><option value="60">60 (English size)</option></select><p class="muted" style="font-size:.88rem;margin:6px 0 0">If a subject has fewer questions than you ask for, we use all it has.</p></div>' +
      '<button class="btn btn-primary btn-block" id="startExam">Start the exam</button></div></div></div>';
    view(html);
    var preset = document.getElementById("preset");
    function note() { document.getElementById("pnote").textContent = SW.clean(SW.engine.PRESETS[preset.value].note); }
    preset.addEventListener("change", note); note();
    document.getElementById("startExam").onclick = function () {
      var subs = Array.prototype.map.call(document.querySelectorAll("#subs input:checked"), function (x) { return x.value; });
      if (!subs.length || subs.length > 4) return confirmBox("Choose your subjects", "Pick between one and four subjects to start.", "OK", function () {});
      var isUtme = preset.value === "utme";
      if (isUtme) {
        if (!subs.includes("english") || subs.length !== 4) return confirmBox("UTME subject selection", "A JAMB-style simulation requires Use of English and exactly three other subjects.", "OK", function () {});
        var counts = {}; subs.forEach(function(id){ counts[id] = id === "english" ? 60 : 40; });
        E = SW.engine.buildExam(subs, counts, preset.value, "jamb");
      } else {
        E = SW.engine.buildExam(subs, Number(document.getElementById("count").value), preset.value, document.getElementById("level").value);
      }
      if (isUtme && E.total !== 180) return confirmBox("Question bank incomplete", "The selected question banks do not contain all 180 JAMB-style questions. Choose custom practice until the banks are expanded.", "OK", function () {});
      E.name = (document.getElementById("cname").value.trim() || "Practice Candidate").slice(0, 40);
      E.reg = String(SW.rnd.int(10000000, 99999999)) + "ABCDEFGHJKLMNPRSTUVWXYZ".charAt(SW.rnd.int(0, 22)) + "ABCDEFGHJKLMNPRSTUVWXYZ".charAt(SW.rnd.int(0, 22));
      E.cur = subs[0]; E.pos = {}; subs.forEach(function (s) { E.pos[s] = 0; });
      E.endsAt = Date.now() + E.seconds * 1000;
      E.startedAt = Date.now();
      try { localStorage.setItem("scorewise:exam-in-progress", JSON.stringify(E)); } catch (e) {}
      location.hash = "#/exam/run";
    };
  }

  function examRun() {
    setNav("exam");
    if (!E) { location.hash = "#/exam"; return; }
    drawExam();
    clearInterval(examTimer);
    examTimer = setInterval(function () {
      var left = Math.round((E.endsAt - Date.now()) / 1000), el = document.getElementById("timer");
      if (el) { el.textContent = SW.clock(left); el.classList.toggle("low", left <= 300); }
      if (left <= 0) finishExam(true);
    }, 1000);
    document.addEventListener("keydown", onExamKey);
  }
  function curItem() { return E.items[E.cur][E.pos[E.cur]]; }
  function persistExam() { try { localStorage.setItem("scorewise:exam-in-progress", JSON.stringify(E)); } catch (e) {} }
  function selectOpt(i) { E.answers[SW.engine.key(curItem())] = i; persistExam(); drawExam(); }
  function stepQ(d) {
    var np = E.pos[E.cur] + d;
    if (np < 0 || np >= E.items[E.cur].length) return;
    E.pos[E.cur] = np; persistExam(); drawExam();
  }
  function flagIt() { var k = SW.engine.key(curItem()); E.flags[k] = !E.flags[k]; persistExam(); drawExam(); }
  function askSubmit() {
    var sc = SW.engine.score(E), left = sc.total - sc.answered;
    confirmBox("Submit your exam?", left ? "You have " + left + " unanswered question" + (left === 1 ? "" : "s") + ". Wrong answers are not penalised in the UTME, so it is better to answer every one." : "You have answered every question.", "Submit", function () { finishExam(false); });
  }
  // Keyboard shortcuts like the real computer test: A to D answer, N next, P previous, F flag, S submit.
  function onExamKey(e) {
    if (!E || location.hash !== "#/exam/run" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.getElementById("dlg").open || document.getElementById("calc").open) return;
    if (e.target && /^(input|textarea|select)$/i.test(e.target.tagName)) return;
    var k = e.key.toLowerCase(), pos = "abcd".indexOf(k);
    if (k.length === 1 && pos !== -1) { e.preventDefault(); return selectOpt(pos); }
    if (k === "n" || k === "arrowright") { e.preventDefault(); return stepQ(1); }
    if (k === "p" || k === "arrowleft") { e.preventDefault(); return stepQ(-1); }
    if (k === "f") { e.preventDefault(); return flagIt(); }
    if (k === "s") { e.preventDefault(); return askSubmit(); }
  }
  function drawExam() {
    var list = E.items[E.cur], it = curItem(), k = SW.engine.key(it), left = Math.round((E.endsAt - Date.now()) / 1000);
    var html = '<div class="section exam cbt">' +
      '<button class="cbt-calculator" id="calcBtn" type="button" aria-label="Open calculator">▦ Calculator</button><div class="cbt-head"><div class="cbt-title"><img src="assets/images/logo-mark.png" alt="" width="34" height="34"><div><b>ScoreWise CBT Practice</b><small>Computer based test</small></div></div>' +
      '<div class="cbt-time"><span>Time left</span><b class="timer" id="timer">' + SW.clock(left) + "</b></div></div>" +
      '<div class="cbt-info"><div><span>Candidate</span><b>' + SW.esc(E.name) + "</b></div><div><span>Reg. No.</span><b>" + E.reg + "</b></div><div><span>Subject</span><b>" + t(SW_SUBJECTS[E.cur].name) + "</b></div><div><span>Question</span><b>" + (E.pos[E.cur] + 1) + " of " + list.length + "</b></div></div>" +
      '<div class="tabs" role="tablist">' + E.subjects.map(function (s) { return '<button class="tab" role="tab" data-tab="' + s + '" aria-selected="' + (s === E.cur) + '">' + t(SW_SUBJECTS[s].short) + "</button>"; }).join("") + "</div>" +
      '<div class="exam-body"><div class="exam-q">' + (E.flags[k] ? '<div class="q-top">' + pill("Flagged for review", "chip-warn") + "</div>" : "") +
      questionBlock(it, { chosen: E.answers[k], locked: false }) +
      '<div class="exam-controls"><button class="btn btn-soft" id="prev"' + (E.pos[E.cur] === 0 ? " disabled" : "") + '>Previous</button><button class="btn btn-soft" id="next"' + (E.pos[E.cur] === list.length - 1 ? " disabled" : "") + '>Next</button><button class="btn btn-soft" id="flag">' + (E.flags[k] ? "Remove flag" : "Flag") + '</button><button class="btn btn-accent" id="submit">Submit</button></div>' +
      '<p class="kbd-hint">Shortcuts: <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> answer, <kbd>N</kbd> next, <kbd>P</kbd> previous, <kbd>F</kbd> flag, <kbd>S</kbd> submit.</p></div>' +
      '<aside><div class="palette-title">Question palette</div><div class="palette">' +
      list.map(function (x, i) { var kk = SW.engine.key(x), c = "pal"; if (E.answers[kk] !== undefined) c += " answered"; if (E.flags[kk]) c += " flagged"; if (i === E.pos[E.cur]) c += " current"; return '<button class="' + c + '" data-go="' + i + '" aria-label="Go to question ' + (i + 1) + '">' + (i + 1) + "</button>"; }).join("") +
      '</div><div class="legend"><span><i style="background:var(--cbt)"></i>Answered</span><span><i style="background:var(--accent)"></i>Flagged</span><span><i></i>Not answered</span></div></aside></div></div>';
    view(html, true);
    app.onclick = function (e) {
      var tgt = e.target, o = tgt.closest(".option"), tab = tgt.closest(".tab"), go = tgt.closest(".pal");
      if (o) return selectOpt(Number(o.getAttribute("data-opt")));
      if (tab) { E.cur = tab.getAttribute("data-tab"); persistExam(); return drawExam(); }
      if (go) { E.pos[E.cur] = Number(go.getAttribute("data-go")); persistExam(); return drawExam(); }
      if (tgt.id === "prev") return stepQ(-1);
      if (tgt.id === "next") return stepQ(1);
      if (tgt.id === "flag") return flagIt();
      if (tgt.id === "calcBtn" || tgt.closest("#calcBtn")) return openCalc();
      if (tgt.id === "submit") return askSubmit();
    };
  }

  // ---------- On screen calculator (the real computer test provides one) ----------
  var calc = { cur: "0", prev: null, op: null, fresh: true };
  function calcShow() { document.getElementById("calcScreen").textContent = calc.cur; }
  function calcRun(a, b, op) {
    var r = op === "+" ? a + b : op === "\u2212" ? a - b : op === "\u00D7" ? a * b : b === 0 ? NaN : a / b;
    return isFinite(r) ? String(parseFloat(r.toPrecision(12))) : "Error";
  }
  function calcKey(k) {
    if (calc.cur === "Error" && k !== "C") return;
    if (/^[0-9]$/.test(k)) { calc.cur = calc.fresh || calc.cur === "0" ? k : calc.cur + k; calc.fresh = false; }
    else if (k === ".") { if (calc.fresh) { calc.cur = "0."; calc.fresh = false; } else if (calc.cur.indexOf(".") === -1) calc.cur += "."; }
    else if (k === "C") { calc = { cur: "0", prev: null, op: null, fresh: true }; }
    else if (k === "\u232B") { calc.cur = calc.cur.length > 1 ? calc.cur.slice(0, -1) : "0"; }
    else if (k === "\u00B1") { calc.cur = calc.cur.charAt(0) === "-" ? calc.cur.slice(1) : calc.cur === "0" ? "0" : "-" + calc.cur; }
    else if (k === "\u221A") { var v = Math.sqrt(parseFloat(calc.cur)); calc.cur = isFinite(v) ? String(parseFloat(v.toPrecision(12))) : "Error"; calc.fresh = true; }
    else if (k === "x\u00B2") { calc.cur = String(parseFloat(Math.pow(parseFloat(calc.cur), 2).toPrecision(12))); calc.fresh = true; }
    else if (k === "1/x") { calc.cur = calcRun(1, parseFloat(calc.cur), "\u00F7"); calc.fresh = true; }
    else if (k === "=" || "+\u2212\u00D7\u00F7".indexOf(k) !== -1) {
      if (calc.op && !calc.fresh) { calc.cur = calcRun(calc.prev, parseFloat(calc.cur), calc.op); }
      calc.prev = parseFloat(calc.cur); calc.fresh = true; calc.op = k === "=" ? null : k;
    }
    calcShow();
  }
  function openCalc() {
    var d = document.getElementById("calc"), pad = document.getElementById("calcPad");
    if (!pad.children.length) {
      ["C", "\u232B", "\u221A", "\u00F7", "7", "8", "9", "\u00D7", "4", "5", "6", "\u2212", "1", "2", "3", "+", "\u00B1", "0", ".", "=", "x\u00B2", "1/x"].forEach(function (k) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = k; b.setAttribute("data-k", k);
        b.className = "ckey" + (/[\u00F7\u00D7\u2212+=]/.test(k) ? " op" : "") + (k === "C" ? " clr" : "");
        pad.appendChild(b);
      });
      pad.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (b) calcKey(b.getAttribute("data-k")); });
      document.getElementById("calcClose").addEventListener("click", function () { d.close(); });
    }
    if (d.showModal && !d.open) d.showModal();
  }
  function finishExam() {
    clearInterval(examTimer);
    E.elapsedSeconds = Math.max(0, Math.round((Date.now() - E.startedAt) / 1000));
    var result = SW.engine.score(E);
    SW.engine.saveHistory(E, result);
    E.subjects.forEach(function (s) { E.items[s].forEach(function (it) { var answer = E.answers[SW.engine.key(it)]; if (answer !== undefined) SW.engine.noteResult(it.subject, it.topic, it.index, answer === it.q.answer); }); });
    LAST = { exam: E, result: result, filter: "all" };
    try { localStorage.removeItem("scorewise:exam-in-progress"); } catch (e) {}
    E = null;
    location.hash = "#/results";
  }

  function results() {
    setNav("exam");
    if (!LAST) return view('<div class="section card empty"><h2>No exam taken yet</h2><a class="btn btn-primary" href="#/exam">Start a mock exam</a></div>');
    var ex = LAST.exam, r = LAST.result, f = LAST.filter;
    var html = '<div class="section"><div class="card score-card">' + pic(IMG.result, "A happy student with a good result", "photo") + '<div class="eyebrow">Your result</div><div class="score-big">' + r.marks + '<span class="muted" style="font-size:.35em"> / ' + r.outOf + "</span></div><p class=\"muted\">" + r.correct + " correct, " + r.incorrect + " incorrect and " + r.unanswered + ' unanswered. Time spent: ' + SW.clock(ex.elapsedSeconds || 0) + '.</p><div class="result-stats"><div><b>' + r.correct + '</b><span>Correct</span></div><div><b>' + r.incorrect + '</b><span>Incorrect</span></div><div><b>' + r.unanswered + '</b><span>Unanswered</span></div><div><b>' + r.percentage + '%</b><span>Accuracy</span></div></div><div class="bars">' +
      ex.subjects.map(function (s) { var b = r.bySubject[s]; return '<div class="bar-row"><div class="label"><span>' + t(SW_SUBJECTS[s].name) + "</span><span>" + b.marks + "/100</span></div><div class=\"meter\"><i style=\"width:" + b.marks + '%"></i></div></div>'; }).join("") +
      '</div><div class="result-quote"><span>KEEP GOING</span><p>' + ["Progress comes from understanding every mistake.","Consistency turns practice into confidence.","One focused study session can change your result.","Your next attempt is an opportunity to improve."][Math.floor(Date.now()/86400000)%4] + '</p></div><div class="btn-row" style="justify-content:center;margin-top:20px"><a class="btn btn-primary" href="#/exam">Take another</a><a class="btn btn-soft" href="#/mistakes">My mistakes</a></div></div>' +
      '<h2 style="margin-top:34px">Correction page</h2><div class="filters">' +
      [["all", "All"], ["wrong", "Wrong"], ["skipped", "Unanswered"], ["flagged", "Flagged"], ["right", "Correct"]].map(function (x) { return '<button class="pick-chip" data-f="' + x[0] + '" aria-pressed="' + (f === x[0]) + '">' + x[1] + "</button>"; }).join("") + '</div><ul class="review-list">';
    var shown = 0;
    ex.subjects.forEach(function (s) {
      ex.items[s].forEach(function (it, i) {
        var kk = SW.engine.key(it), a = ex.answers[kk], isRight = a === it.q.answer, skipped = a === undefined;
        var ok = f === "all" || (f === "wrong" && !skipped && !isRight) || (f === "skipped" && skipped) || (f === "flagged" && ex.flags[kk]) || (f === "right" && isRight);
        if (!ok) return;
        shown++;
        html += '<li class="card card-flat"><div class="q-top">' + pill(SW_SUBJECTS[s].short + " " + (i + 1)) + (ex.flags[kk] ? pill("Flagged", "chip-warn") : "") + "</div>" + questionBlock(it, { chosen: a, locked: true }) + solutionHtml(it, a) + "</li>";
      });
    });
    if (!shown) html += '<li class="muted">Nothing to show for this filter.</li>';
    view(html + "</ul></div>", true);
    app.onclick = function (e) { var b = e.target.closest("[data-f]"); if (b) { LAST.filter = b.getAttribute("data-f"); results(); } };
  }

  // ---------- Tips and about ----------
  function tips() {
    setNav("tips");
    view('<div class="section"><div class="section-head"><div class="eyebrow">Exam strategy</div><h1>Fast tips that add marks</h1><p class="lead">Time and technique matter as much as knowledge.</p></div><div class="grid grid-2">' +
      SW_GENERAL_TIPS.map(function (x, i) { return '<div class="card" data-reveal="up" style="--d:' + (i % 2) * 100 + 'ms"><h3>' + t(x.title) + "</h3><p class=\"muted\">" + t(x.body) + "</p></div>"; }).join("") + "</div></div>");
  }
  var CONTACT_EMAIL = "ojodavidoluwadarasimi100@gmail.com"; // Put your support email here and it will show on the Terms page.
  function about() {
    setNav("");
    view('<div class="section"><div class="section-head"><div class="eyebrow">About ScoreWise</div><h1>Practise like it is the real computer test</h1><p class="lead">ScoreWise helps JAMB students learn a topic, then test themselves under exam conditions.</p></div>' +
      '<div class="grid grid-2">' +
      '<div class="card"><h3>What it does</h3><p class="muted">It gives you short, clear lessons for each subject, worked examples, fast tips, and tricky practice questions with full corrections. You can sit a timed mock exam with a question palette, flags and an on screen calculator.</p></div>' +
      '<div class="card"><h3>How questions work</h3><p class="muted">Many questions are reworded or rebuilt with new numbers every time you practise. That means you cannot memorise an answer. You have to understand the method, which is how you beat tricky questions on the day.</p></div>' +
      '<div class="card"><h3>Your progress</h3><p class="muted">Your results, topic progress and mistakes notebook are saved on your own device.</p></div>' +
      '<div class="card"><h3>What it is not</h3><p class="muted">ScoreWise is an independent study tool. It is not run or endorsed by JAMB or any university, and the practice questions are original, not official past questions.</p></div></div>' +
      '<div class="card founder" style="margin-top:28px"><img src="assets/images/profile.png" alt="Ojo David Oluwadarasimi" width="170" height="170"><div><div class="eyebrow">Built by</div><h3>Ojo David Oluwadarasimi</h3><p class="muted">I am the person behind ScoreWise. I am an aspiring software engineer, and I built this site so that students can practise for JAMB Exams on a screen that feels like the real computer based exam, with questions that make you think instead of memorise.</p></div></div>' +
      '<h2 style="margin-top:38px">How it works</h2><div class="steps">' +
      step("Pick your course", "We show the subjects for your course. Choose any optional ones.", 0) +
      step("Learn the topic", "Read the notes, study the worked examples and learn the fast tips.", 0) +
      step("Practise and review", "Answer questions, read every correction and retry your mistakes.", 0) +
      step("Sit a mock exam", "Use the computer test screen to practise your pace and timing.", 0) +
      '</div><div class="btn-row" style="margin-top:26px"><a class="btn btn-primary" href="#/courses">Pick my course</a><a class="btn btn-soft" href="#/terms">Terms and conditions</a></div></div>');
  }
  function terms() {
    setNav("");
    var row = function (h, p) { return "<h3>" + h + "</h3><p>" + p + "</p>"; };
    view('<div class="section"><div class="lesson"><div class="eyebrow">Legal</div><h1>Terms and conditions</h1><p class="muted">Last updated 7 November 2026.</p>' +
      row("1. About this site", "ScoreWise is a free study tool for students. By using it you agree to these terms. If you do not agree, please stop using the site.") +
      row("2. No link with JAMB or any school", "ScoreWise is independent. It is not run, approved or endorsed by the Joint Admissions and Matriculation Board, any university or any exam body. Names are used only to describe the exams students are preparing for.") +
      row("3. Study content only", "Lessons and questions are written for practice. They are not official past questions and they do not promise any score or admission result. Exam formats, subject combinations and syllabus topics can change, so always confirm them with the official JAMB website and your school.") +
      row("4. Accuracy", "We work hard to make the content correct, but mistakes can happen. Please check important facts with your textbook or teacher. We are not responsible for any loss that comes from relying on the site alone.") +
      row("5. Your data", "Your name for the mock exam, your results and your progress are stored only in your own browser, on your device. We do not collect or sell personal information. The site loads fonts from Google Fonts, which may record normal web requests as any website does.") +
      row("6. Fair use", "Please use the site for your own learning. Do not copy the questions or lessons to sell them, do not try to break or overload the site, and do not use it for cheating in any real exam.") +
      row("7. Ownership", "The text, questions, design and logo of ScoreWise belong to its owner. You may use them for personal study. You may not republish them without permission.") +
      row("8. Changes", "We may update the site and these terms from time to time. Continuing to use the site after a change means you accept the new terms.") +
      (CONTACT_EMAIL ? row("9. Contact", "Questions about these terms can be sent to " + SW.esc(CONTACT_EMAIL) + ".") : "") +
      "</div></div>");
  }
  function contact() {
    setNav("");
    view('<div class="section"><div class="lesson"><div class="eyebrow">Contact us</div><h1>We would like to hear from you</h1><p class="lead">Found a mistake in a question? Have an idea for a subject or a feature? Send a message and include the subject, the topic and the question so that it can be checked quickly.</p>' +
      '<div class="card"><h3>Email</h3><p><a href="mailto:' + SW.esc(CONTACT_EMAIL) + '?subject=ScoreWise%20message">' + SW.esc(CONTACT_EMAIL) + '</a></p><p class="muted">We read every message. Replies may take a few days.</p></div>' +
      '<p class="muted" style="margin-top:18px">ScoreWise is built and maintained by Ojo David Oluwadarasimi.</p></div></div>');
  }
  function notFound() { view('<div class="section empty card"><h2>We could not find that page</h2><a class="btn btn-primary" href="#/">Go home</a></div>'); }

  // ---------- Router ----------
  function route() {
    clearInterval(examTimer); clearTimeout(typedTimer); app.onclick = null; document.removeEventListener("keydown", onExamKey);
    var p = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var a = p[0] || "";
    if (a === "") return home();
    if (a === "courses") return courses();
    if (a === "course") return course(p[1]);
    if (a === "subject") return subject(p[1]);
    if (a === "topic") return topicPage(p[1], p[2]);
    if (a === "practice") return practice(p[1], p[2], p[3]);
    if (a === "mistakes") return mistakes();
    if (a === "exam") return p[1] === "run" ? examRun() : examSetup(p[1]);
    if (a === "results") return results();
    if (a === "tips") return tips();
    if (a === "about") return about();
    if (a === "terms") return terms();
    if (a === "contact") return contact();
    if (a === "study") { setNav("study"); return SW.pages.study(view); }
    notFound();
  }
  window.addEventListener("hashchange", function () {
  if (authReady) route();
});
  (function () {
    var btn = document.getElementById("themeToggle"), root = document.documentElement;
    function current() {
      var t = root.getAttribute("data-theme");
      if (t) return t;
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    function sync() { var d = current() === "dark"; btn.setAttribute("aria-checked", d ? "true" : "false"); btn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", d ? "#050d1f" : "#1a56db"); }
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.classList.add("theming");
      root.setAttribute("data-theme", next);
      SW.store.set("theme", next); sync();
      setTimeout(function () { root.classList.remove("theming"); }, 700);
    });
    sync();
  })();
  document.getElementById("navToggle").addEventListener("click", function () {
    var open = document.getElementById("navLinks").classList.toggle("open");
    this.setAttribute("aria-expanded", open); this.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.getElementById("navLinks").addEventListener("click", function () { this.classList.remove("open"); });
  // ---------- Authentication Gate ----------
  async function startApp() {
    var auth = window.ScoreWiseAuth;
    var loginVisible = false;
    var logoutBtn = document.getElementById("logoutBtn");

    if (!auth) {
      app.textContent = "Authentication could not load. Please refresh the page.";
      console.error("ScoreWise: Authentication module is unavailable.");
      return;
    }

    function showPortal() {
      loginVisible = false;
      document.querySelector(".site-header").style.display = "";
      document.querySelector(".site-footer").style.display = "";
    }

    function showLogin() {
      loginVisible = true;
      document.querySelector(".site-header").style.display = "none";
      document.querySelector(".site-footer").style.display = "none";
      auth.renderAuth(app);
    }

    function showSignedOut() {
      authReady = false;

      if (location.hash !== "#/") {
        location.hash = "#/";
      }

      if (!loginVisible) {
        showLogin();
      }
    }

    // Handle logout button clicks.
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async function () {
        if (logoutBtn.disabled) return;

        logoutBtn.disabled = true;

        try {
          await auth.signOut();
          showSignedOut();
        } catch (error) {
          console.error("ScoreWise logout failed:", error);

          alert(
            error && error.message
              ? "Logout failed: " + error.message
              : "Unable to log out. Please try again."
          );
        } finally {
          logoutBtn.disabled = false;
        }
      });
    }

    // React to Supabase authentication changes.
    auth.onAuthStateChange(function (event, session) {
      if (event === "SIGNED_OUT") {
        showSignedOut();
      }
    });

    // Handle successful registration and login.
    auth.onSuccess = async function () {
      authReady = true;
      showPortal();
      route();
    };

    // Check whether a valid session already exists.
    try {
      var session = await auth.getSession();

      if (session) {
        authReady = true;
        showPortal();
        route();
      } else {
        showLogin();
      }
    } catch (error) {
      console.error("ScoreWise authentication check failed:", error);
      showLogin();
    }
  }

  startApp();
})();
