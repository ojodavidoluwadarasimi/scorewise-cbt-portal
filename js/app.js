// ScoreWise front end: hash routing, pages, practice, mock exam and results.
(function () {
  var app = document.getElementById("app");
  var authReady = false;
  // Pictures inside questions (diagrams, circuits, graphs). Add  image: "assets/questions/name.png"  to any question.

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

  // ---------- Paystack mock-exam payment settings ----------
  // Fill this in after creating your Paystack account (Settings -> API Keys & Webhooks).
  // This is your PUBLIC key (starts with pk_test_ or pk_live_) — public by design, since
  // Paystack's own checkout widget needs it in the browser. Your Secret Key never goes here,
  // it stays only in the server/.env file on Render.
  var PAYSTACK_PUBLIC_KEY = "pk_live_7452c5f7cdbcc74a947221bcd5b02f05efebd269";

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
  // ---------- Mathematics presentation ----------
  // One text formatter for the whole app. It removes stray HTML (br, nbsp and other tags), keeps
  // every character safe, and in Mathematics turns plain text into real maths layout:
  //   [1 2; 3 4]          matrix (rows split by semicolons; cells split by spaces or commas)
  //   bar[1 2; 3 4]       determinant (straight bars)
  //   3/4, x/2, (a + b)/c stacked fractions
  //   x^2, 2^(n + 1)      superscripts
  //   log_a, T10, Sn      subscripts
  var MATHMODE = false;
  var UNIT_TOP = /^(m|km|cm|mm|g|kg|N|J|W|V|mol|L|l|ml|dm)$/, UNIT_BOT = /^(s|h|hr|min|m|cm|kg|mol|L|l|g|dm|day|year)$/;
  var ENT = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", minus: "−", times: "×", divide: "÷", deg: "°", le: "≤", ge: "≥", ne: "≠", plusmn: "±", radic: "√", pi: "π", infin: "∞" };
  var TAGS = /<\/?(?:p|div|span|b|i|u|em|strong|small|font|center|ul|ol|li|table|thead|tbody|tr|td|th|hr|br)\b[^>]*>/gi;

  function stripMarkup(s) {
    s = String(s == null ? "" : s);
    s = s.replace(/<sup>([\s\S]*?)<\/sup>/gi, "^($1)");
    s = s.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(?:p|div|li|tr)>/gi, "\n");
    s = s.replace(TAGS, "");
    s = s.replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(+n); });
    s = s.replace(/&([a-zA-Z]+);/g, function (m, n) { return ENT.hasOwnProperty(n) ? ENT[n] : m; });
    s = s.replace(/ /g, " ");
    return s;
  }

  // Old style matrices drawn with big bracket characters (top row, then bottom row) become [a b; c d].
  function legacyMatrices(s) {
    if (s.indexOf("⎛") === -1) return s;
    var tops = s.match(/⎛[^⎞]*⎞/g) || [], bots = s.match(/⎝[^⎠]*⎠/g) || [];
    if (!tops.length || tops.length !== bots.length) return s.replace(/[⎛⎞⎝⎠⎜⎟]/g, " ");
    var i = 0;
    s = s.replace(/⎛([^⎞]*)⎞/g, function (m, a) { var b = bots[i++].slice(1, -1); return "[" + a.trim().replace(/\s{2,}/g, " ") + "; " + b.trim().replace(/\s{2,}/g, " ") + "]"; });
    s = s.replace(/\s*\/?\s*⎝[^⎠]*⎠/g, "");
    return s;
  }

  var GREEK = "Α-ω";
  var FRTOK = "(?:\\([^()]*\\)|\\u221A?[A-Za-z0-9\\u00B2\\u00B3\\u2070-\\u2079\\u207B\\u2080-\\u2089" + GREEK + ".]+)";
  var FRRE = new RegExp("(" + FRTOK + ")\\/(" + FRTOK + ")", "g");
  function fracify(s) {
    return s.replace(FRRE, function (m, n, d) {
      var cn = n.replace(/^\(|\)$/g, ""), cd = d.replace(/^\(|\)$/g, "");
      if (/^[A-Za-z]+$/.test(cn) && /^[A-Za-z]+$/.test(cd) && UNIT_TOP.test(cn) && UNIT_BOT.test(cd)) return m;
      if (/^\d{4}$/.test(cn) && /^\d{2,4}$/.test(cd)) return m;
      return '<span class="frac"><span class="fn">' + cn + '</span><span class="fd">' + cd + "</span></span>";
    });
  }

  function inline(raw, math) {
    var s = SW.esc(SW.clean(raw));
    if (math) s = fracify(s);
    s = s.replace(/\^\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, "<sup>$1</sup>");
    s = s.replace(/\^(−?[A-Za-z0-9.]+)/g, "<sup>$1</sup>");
    if (math) {
      s = s.replace(/\b(log|ln)_([A-Za-z0-9]+)/g, "$1<sub>$2</sub>");
      s = s.replace(/\b([TS])(\d+|n|∞)(?![A-Za-z0-9])/g, "$1<sub>$2</sub>");
    }
    return s;
  }

  function mxSplit(body) {
    return body.split(";").map(function (r) { return r.trim(); }).filter(Boolean).map(function (r) {
      return (r.indexOf(",") !== -1 ? r.split(",") : r.split(/\s+/)).map(function (c) { return c.trim(); }).filter(function (c) { return c !== ""; });
    });
  }
  function matrixCells(rows) {
    var cols = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 1);
    return { cols: cols, html: rows.map(function (r) { var o = ""; for (var i = 0; i < cols; i++) o += '<span class="mx-c">' + (r[i] !== undefined ? inline(String(r[i]), true) : "") + "</span>"; return o; }).join("") };
  }
  function matrixHtml(rows, bars) {
    var m = matrixCells(rows);
    return '<span class="mx' + (bars ? " mx-bars" : "") + '" style="--cols:' + m.cols + '">' + m.html + "</span>";
  }

  function rich(text, opts) {
    var math = MATHMODE || (opts && opts.math), s = legacyMatrices(stripMarkup(text)), holds = [];
    s = s.replace(/[ \t]{2,}/g, " ");
    if (math || /\[[^\[\];]+;/.test(s)) {
      s = s.replace(/(bar)?\[([^\[\];]+(?:;[^\[\];]*)+)\]/g, function (m, bar, body) {
        holds.push(matrixHtml(mxSplit(SW.clean(body)), !!bar));
        return "\u0001" + (holds.length - 1) + "\u0002";
      });
    }
    var out = inline(s, math).replace(/\n+/g, "<br>");
    return out.replace(/\u0001(\d+)\u0002/g, function (m, i) { return holds[+i]; });
  }
  var t = rich;
  SW.t = rich;
  (function () {
    var st = document.createElement("style");
    st.textContent = ".q-figure{margin:14px 0;text-align:center}.q-figure img{max-width:100%;max-height:320px;height:auto;border-radius:12px;background:#fff}";
    document.head.appendChild(st);
  })();

  // ----- Blocks: tables, equations, matrices, long division, diagrams -----
  function tableHtml(tb) {
    var head = tb.headers || tb.head || [], rows = tb.rows || [];
    var h = '<div class="table-wrap math-table"><table' + (tb.compact ? ' class="compact"' : "") + ">" + (tb.caption ? "<caption>" + t(tb.caption) + "</caption>" : "");
    if (head.length) h += "<thead><tr>" + head.map(function (x) { return "<th>" + t(String(x)) + "</th>"; }).join("") + "</tr></thead>";
    h += "<tbody>" + rows.map(function (r) {
      var total = /^(total|sum)\b/i.test(String(r[0]));
      return "<tr" + (total ? ' class="total"' : "") + ">" + r.map(function (c) { return "<td>" + t(String(c)) + "</td>"; }).join("") + "</tr>";
    }).join("") + "</tbody></table></div>";
    if (tb.foot) h += '<div class="tbl-foot">' + t(tb.foot) + "</div>";
    return h;
  }

  function matrixBlock(m) {
    function one(d) { return matrixHtml(d.map(function (r) { return r.map(String); })); }
    var h = '<div class="matrix-wrap">';
    if (Array.isArray(m)) {
      if (m.length && Array.isArray(m[0]) && Array.isArray(m[0][0])) m.forEach(function (d) { h += '<div class="matrix-block">' + one(d) + "</div>"; });
      else if (m.length && m[0] && m[0].data) m.forEach(function (x) { h += '<div class="matrix-block"><span class="matrix-label">' + t(x.label || "") + "</span>" + one(x.data) + "</div>"; });
      else h += '<div class="matrix-block">' + one(m) + "</div>";
    } else {
      Object.keys(m).forEach(function (name) { h += '<div class="matrix-block"><span class="matrix-label">' + t(name) + "</span>" + one(m[name]) + "</div>"; });
    }
    return h + "</div>";
  }

  // Equation lines aligned on the equals sign.
  function eqHtml(lines) {
    var h = '<div class="eq-wrap"><div class="eq">';
    lines.forEach(function (ln) {
      ln = String(ln);
      var at = ln.indexOf(" = "), lead = /^= /.test(ln);
      if (lead) h += '<span class="eq-l"></span><span class="eq-e">=</span><span class="eq-r">' + t(ln.slice(2)) + "</span>";
      else if (at > 0) h += '<span class="eq-l">' + t(ln.slice(0, at)) + '</span><span class="eq-e">=</span><span class="eq-r">' + t(ln.slice(at + 3)) + "</span>";
      else h += '<span class="eq-full">' + t(ln) + "</span>";
    });
    return h + "</div></div>";
  }

  // Long division laid out in columns. lines is a list of plain text rows, already padded by the author.
  function ldivHtml(d) {
    var lines = d.lines || [];
    return '<div class="ldiv-wrap"><pre class="ldiv" aria-label="Long division working">' + lines.map(function (l) { return SW.esc(l); }).join("\n") + "</pre></div>";
  }

  function svgText(x, y, s, cls, anchor) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || "dg-t") + '" text-anchor="' + (anchor || "middle") + '">' + SW.esc(SW.clean(s)) + "</text>"; }
  // Region labels in a diagram: short values stay large, longer text is wrapped onto lines that fit the region.
  function regionText(x, y, s, maxc, anchor) {
    s = SW.clean(String(s == null ? "" : s));
    if (s.length <= 4) return svgText(x, y, s, "dg-n", anchor);
    var parts = s.split("\n"), lines = [];
    parts.forEach(function (part) {
      var cur = "";
      part.split(" ").forEach(function (w) { if (cur && (cur + " " + w).length > maxc) { lines.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; });
      lines.push(cur);
    });
    var y0 = y - (lines.length - 1) * 8, out = '<text x="' + x + '" y="' + y0 + '" class="dg-s" text-anchor="' + (anchor || "middle") + '">';
    lines.forEach(function (ln, i) { out += '<tspan x="' + x + '" dy="' + (i ? 16 : 0) + '">' + SW.esc(ln) + "</tspan>"; });
    return out + "</text>";
  }
  function diagramHtml(d) {
    if (!d) return "";
    var s = "";
    if (d.type === "venn2") {
      var L = d.labels || ["A", "B"];
      s = '<svg viewBox="0 0 340 200" class="dg" role="img" aria-label="Venn diagram"><rect x="4" y="4" width="332" height="192" rx="10" class="dg-box"/>' +
        '<circle cx="130" cy="104" r="68" class="dg-c1"/><circle cx="210" cy="104" r="68" class="dg-c2"/>' +
        svgText(24, 24, d.universe || "U", "dg-t dg-b", "start") + svgText(100, 34, L[0], "dg-t dg-b") + svgText(240, 34, L[1], "dg-t dg-b") +
        regionText(96, 108, d.onlyA, 9) + regionText(170, 108, d.both, 6) + regionText(244, 108, d.onlyB, 9) +
        regionText(312, 182, d.outside, 12, "end") + "</svg>";
    } else if (d.type === "rtri") {
      s = '<svg viewBox="0 0 380 200" class="dg" role="img" aria-label="Right angled triangle"><polygon points="40,160 230,160 230,50" class="dg-tri"/>' +
        '<polyline points="216,160 216,146 230,146" class="dg-ra"/>' +
        '<path d="M 76 160 A 36 36 0 0 0 70 140" class="dg-arc"/>' +
        svgText(98, 150, d.angle || "θ", "dg-t dg-b", "start") +
        (d.hyp ? svgText(120, 92, d.hyp, "dg-t", "end") : "") +
        (d.opp ? svgText(244, 112, d.opp, "dg-t", "start") : "") +
        (d.adj ? svgText(135, 184, d.adj, "dg-t") : "") + "</svg>";
    } else if (d.src) {
      s = '<img class="dg-img" src="' + SW.esc(d.src) + '" alt="' + SW.esc(d.alt || "Diagram") + '" loading="lazy">';
    } else if (d.svg) {
      s = d.svg;
    }
    return s ? '<figure class="dg-wrap">' + s + (d.caption ? "<figcaption>" + t(d.caption) + "</figcaption>" : "") + "</figure>" : "";
  }

  // The rich parts that can sit on a question, an example or a step.
  function blocksHtml(b) {
    if (!b) return "";
    var h = "";
    if (b.diagram) h += diagramHtml(b.diagram);
    if (b.matrices) h += matrixBlock(b.matrices);
    if (b.matrix) h += matrixBlock(b.matrix);
    if (b.table) h += tableHtml(b.table);
    if (b.conversionTable) {
      var ct = b.conversionTable;
      h += tableHtml({ head: ct.headers, rows: ct.rows, foot: ct.foot || (b.readingDirection ? "↑ " + b.readingDirection : "") });
    }
    if (b.eq) h += eqHtml(b.eq);
    if (b.ldiv) h += ldivHtml(b.ldiv);
    return h;
  }
  function structuredHtml(q) { return q ? blocksHtml(q) : ""; }

  function stepInner(s) {
    if (typeof s === "string") return t(s);
    var h = "";
    if (s.calc !== undefined) {
      h += (s.text ? '<div class="st-text">' + t(s.text) + "</div>" : "") + '<div class="st-calc">' + t(String(s.calc)) + (s.result !== undefined ? ' <span class="st-res">= ' + t(String(s.result)) + "</span>" : "") + "</div>";
    } else if (s.text) {
      h += '<div class="st-text">' + t(s.text) + "</div>";
    }
    return h + blocksHtml(s) + (s.note ? '<div class="st-note">' + t(s.note) + "</div>" : "");
  }
  function stepsHtml(steps) {
    if (!steps) return "";
    if (!Array.isArray(steps)) return "<p>" + t(steps) + "</p>";
    return '<ol class="steps-list">' + steps.map(function (s) { return "<li>" + stepInner(s) + "</li>"; }).join("") + "</ol>";
  }

  function lessonHtml(blocks) {
    return blocks.map(function (b) {
      var k = Object.keys(b)[0], v = b[k];
      if (k === "h") return "<h3>" + t(v) + "</h3>";
      if (k === "p") return "<p>" + t(v) + "</p>";
      if (k === "ul") return "<ul>" + v.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul>";
      if (k === "ol") return "<ol>" + v.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ol>";
      if (k === "formula") return '<div class="formula">' + v.map(function (x) { return "<div>" + t(x, { math: true }) + "</div>"; }).join("") + "</div>";
      if (k === "tip") return '<div class="tip"><div class="label">Exam tip</div>' + t(v) + "</div>";
      if (k === "rule") return '<div class="rule"><div class="label">' + t(v.title || "Rule") + "</div>" + t(v.text) + "</div>";
      if (k === "eq") return eqHtml(v);
      if (k === "diagram") return diagramHtml(v);
      if (k === "matrix") return matrixBlock(v);
      if (k === "ldiv") return ldivHtml(v);
      if (k === "example") {
        var ex = '<div class="example"><div class="label">Worked example</div>';
        if (v.q) ex += '<div class="ex-q">' + t(v.q) + "</div>";
        ex += blocksHtml({ diagram: v.diagram, matrices: v.matrices, matrix: v.matrix, table: v.table, conversionTable: v.conversionTable, readingDirection: v.readingDirection });
        if (v.steps) ex += stepsHtml(v.steps);
        if (v.eq) ex += eqHtml(v.eq);
        if (v.a) ex += '<div class="ex-a"><span>Answer</span> ' + t(v.a) + "</div>";
        if (v.answerMatrix) ex += matrixBlock(v.answerMatrix);
        return ex + "</div>";
      }
      if (k === "table") return tableHtml(v);
      return "";
    }).join("");
  }

  function solutionHtml(it, chosen) {
    MATHMODE = it.subject === "mathematics";
    var q = it.q, right = chosen === q.answer, skipped = chosen === undefined || chosen === null;
    var verdict = skipped ? "You did not answer this one" : right ? "Correct" : "Not quite";
    var html = '<div class="solution ' + (right ? "is-right" : "is-wrong") + '"><div class="verdict">' + verdict + "</div>";
    html += '<p class="sol-ans"><b>Correct answer: ' + SW.letters[q.answer] + ". </b>" + t(q.options[q.answer]) + "</p>";
    if (!right && !skipped) html += '<p class="muted">You chose ' + SW.letters[chosen] + ". " + t(q.options[chosen]) + "</p>";
    if (q.steps) html += '<div class="label">Solution step by step</div>' + stepsHtml(q.steps);
    html += '<div class="label">Why</div><p>' + t(q.explanation) + "</p>";
    if (q.trap) html += '<div class="watch"><b>Watch out:</b> ' + t(q.trap) + "</div>";
    return html + "</div>";
  }

  function questionBlock(it, opts) {
    MATHMODE = it.subject === "mathematics";
    var q = it.q, html = "";
    if (it.passage) html += '<div class="passage"><b>Passage</b>' + t(it.passage).replace(/<br>+/g, "</p><p>") + "</div>";
    html += '<div class="q-text">' + t(q.q) + "</div>";
    if (q.image) html += '<figure class="q-figure"><img src="' + SW.esc(q.image) + '" alt="' + SW.esc(q.imageAlt || "Diagram for the question") + '" loading="lazy"></figure>';
    html += structuredHtml(q);
    html += '<div class="options" role="group" aria-label="Answer options">';
    q.options.forEach(function (o, i) {
      var cls = "option";
      if (opts.locked) { if (i === q.answer) cls += " right"; else if (i === opts.chosen) cls += " wrong"; }
      else if (i === opts.chosen) cls += " selected";
      html += '<button class="' + cls + '" data-opt="' + i + '"' + (opts.locked ? " disabled" : "") + '><span class="letter">' + SW.letters[i] + '</span><span class="opt-text">' + t(o) + "</span></button>";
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
    MATHMODE = sid === "mathematics";
    var html = '<div class="section"><p><a href="#/subject/' + sid + '">Back to ' + t(SW.subjectName(sid)) + '</a></p><h1>' + t(tp.title) + '</h1><div class="lesson">' + lessonHtml(tp.lesson);
    if (tp.fastTips) html += '<div class="fast"><div class="label">Fast tips</div><ul>' + tp.fastTips.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul></div>";
    var hasUni = (tp.questions || []).some(function (d) { return d.level === "uni"; });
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
  // The mock exam is a paid feature (see supabase/admin_upgrade.sql's plans/payments/subscriptions
  // tables and server/server.js's Paystack webhook). examSetup() now checks access first and shows
  // the paywall card when there is none; examSetupInner() is the original setup screen.
  function examAccessUser() { return window.ScoreWiseUser || {}; }
  function checkExamAccess(cb) {
    var A = window.ScoreWiseAuth, sb = A && A.client, u = examAccessUser();
    if (!sb || !u.id) return cb({ ok: false });
    sb.from("subscriptions").select("expires_at").eq("user_id", u.id).eq("status", "active")
      .gt("expires_at", new Date().toISOString()).order("expires_at", { ascending: false }).limit(1)
      .then(function (r) {
        if (r.error) return cb({ ok: false, error: true });
        var row = r.data && r.data[0];
        cb({ ok: !!row, expiresAt: row ? row.expires_at : null });
      }, function () { cb({ ok: false, error: true }); });
  }
  function examSetup(csv) {
    setNav("exam");
    var u = examAccessUser();
    if (!u.id) return examSetupInner(csv); // not signed in; the rest of the app already requires login before this route is reachable
    view('<div class="section card empty"><h2>Checking your mock exam access...</h2></div>');
    checkExamAccess(function (r) {
      var stillHere = (location.hash || "#/").replace(/^#\/?/, "").split("/")[0] === "exam";
      if (!stillHere) return; // the person navigated away while this was loading
      if (r.ok) return examSetupInner(csv);
      renderExamPaywall(csv);
    });
  }
  function renderExamPaywall(csv) {
    var A = window.ScoreWiseAuth, sb = A && A.client, u = examAccessUser();
    var livePrice = 500, liveDays = 7;
    var html = '<div class="section"><div class="section-head"><div class="eyebrow">Computer based test</div><h1>Unlock mock exams</h1><p class="lead">Practise full timed JAMB CBT questions and get an instant subject-by-subject breakdown.</p></div>' +
      '<div class="card"><div style="text-align:center;margin-bottom:18px"><span style="font-size:30px;font-weight:800" id="swPwPrice">&#8358;500</span> <span class="muted">/ 7 days</span></div>' +
      '<ul class="muted" style="text-align:left;margin:0 0 18px;padding-left:20px;line-height:1.7">' +
      '<li>Unlimited JAMB-style mock exams for 7 days</li>' +
      '<li>Instant correction with subject tabs and a weak-topic breakdown</li>' +
      '<li>Email receipt sent to your account email</li></ul>' +
      '<label style="display:flex;gap:10px;align-items:flex-start;background:var(--g-field,#f8fafc);border:1px solid var(--g-border,#cbd5e1);border-radius:10px;padding:12px;margin-bottom:16px;cursor:pointer">' +
      '<input type="checkbox" id="swAutoDebit" style="margin-top:3px">' +
      '<span><b>Auto-renew weekly</b><br><span class="muted" style="font-size:.85rem">Automatically pay again every 7 days by card. Turn this off anytime from your Profile page.</span></span></label>' +
      '<div class="field"><label for="swRefInput">Have a referral code? (optional)</label><input id="swRefInput" maxlength="12" placeholder="e.g. AB12CD" style="text-transform:uppercase"></div>' +
      '<button class="btn btn-primary btn-block" id="swPayBtn">Pay &#8358;500 to unlock</button>' +
      '<p class="muted sw-small" id="swPwNote" style="margin-top:10px">Supports Card and Bank Transfer.</p>' +
      '</div></div>';
    view(html);

    if (sb) {
      sb.from("plans").select("price_ngn, days").eq("code", "weekly").single().then(function (r) {
        var p = r && r.data;
        if (!p) return;
        livePrice = p.price_ngn; liveDays = p.days;
        var el = document.getElementById("swPwPrice"), btn = document.getElementById("swPayBtn");
        if (el) el.innerHTML = "&#8358;" + Number(livePrice).toLocaleString();
        if (btn) btn.textContent = "Pay ₦" + Number(livePrice).toLocaleString() + " to unlock";
      }, function () {});
    }

    var auto = document.getElementById("swAutoDebit"), note = document.getElementById("swPwNote");
    auto.addEventListener("change", function () {
      note.innerHTML = auto.checked ? "Auto-renewal requires a <b>Card</b> payment. Bank transfer cannot be auto-renewed." : "Supports Card and Bank Transfer.";
    });

    document.getElementById("swPayBtn").addEventListener("click", function () {
      var btn = this;
      if (typeof PaystackPop === "undefined") {
        return confirmBox("Payment is still loading", "The payment window could not open. Please check your connection and try again in a moment.", "OK", function () {});
      }
      btn.disabled = true; btn.textContent = "Opening payment...";
      var ref = "SW_MOCK_" + String(u.id).slice(0, 8) + "_" + Date.now();
      var refCode = document.getElementById("swRefInput").value.trim().toUpperCase();
      var handler = PaystackPop.setup({
        key: PAYSTACK_PUBLIC_KEY,
        email: u.email,
        amount: Math.round(livePrice * 100), // Paystack takes kobo, not naira
        currency: "NGN",
        ref: ref,
        channels: auto.checked ? ["card"] : ["card", "bank_transfer", "bank", "ussd"],
        metadata: {
          userId: u.id,
          autoDebit: auto.checked,
          referralCode: refCode || undefined,
          custom_fields: [{ display_name: "Plan", variable_name: "plan", value: "ScoreWise " + liveDays + "-Day Mock Exam Pass" }]
        },
        callback: function () {
          // Paystack's own callback fires as soon as the popup finishes; the real unlock only
          // happens once the server's webhook confirms the payment, so we just re-check access.
          btn.textContent = "Verifying payment...";
          setTimeout(function () { examSetup(csv); }, 3500);
        },
        onClose: function () { btn.disabled = false; btn.textContent = "Pay to unlock"; }
      });
      handler.openIframe();
    });
  }
  function examSetupInner(csv) {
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
        var short = SW.engine.shortfalls(subs, counts, "jamb");
        if (short.length) return confirmBox("Question bank incomplete", short.map(function (x) { return SW_SUBJECTS[x.id].name + " has " + x.have + " of the " + x.need + " questions needed"; }).join(". ") + ". Choose other subjects or use custom practice until these are expanded.", "OK", function () {});
        E = SW.engine.buildExam(subs, counts, preset.value, "jamb");
      } else {
        E = SW.engine.buildExam(subs, Number(document.getElementById("count").value), preset.value, document.getElementById("level").value);
      }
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
    LAST = { exam: E, result: result, filter: "all", subjectFilter: "all" };
    try { localStorage.removeItem("scorewise:exam-in-progress"); } catch (e) {}
    E = null;
    location.hash = "#/results";
  }

  function results() {
    setNav("exam");
    if (!LAST) return view('<div class="section card empty"><h2>No exam taken yet</h2><a class="btn btn-primary" href="#/exam">Start a mock exam</a></div>');
    var ex = LAST.exam, r = LAST.result, f = LAST.filter, sub = LAST.subjectFilter || "all";

    function matches(s, kk, a, isRight, skipped) {
      return f === "all" || (f === "wrong" && !skipped && !isRight) || (f === "skipped" && skipped) || (f === "flagged" && ex.flags[kk]) || (f === "right" && isRight);
    }
    function countFor(s) {
      var n = 0;
      ex.items[s].forEach(function (it) {
        var kk = SW.engine.key(it), a = ex.answers[kk];
        if (matches(s, kk, a, a === it.q.answer, a === undefined)) n++;
      });
      return n;
    }

    var html = '<div class="section"><div class="card score-card">' + pic(IMG.result, "A happy student with a good result", "photo") + '<div class="eyebrow">Your result</div><div class="score-big">' + r.marks + '<span class="muted" style="font-size:.35em"> / ' + r.outOf + "</span></div><p class=\"muted\">" + r.correct + " correct, " + r.incorrect + " incorrect and " + r.unanswered + ' unanswered. Time spent: ' + SW.clock(ex.elapsedSeconds || 0) + '.</p><div class="result-stats"><div><b>' + r.correct + '</b><span>Correct</span></div><div><b>' + r.incorrect + '</b><span>Incorrect</span></div><div><b>' + r.unanswered + '</b><span>Unanswered</span></div><div><b>' + r.percentage + '%</b><span>Accuracy</span></div></div><div class="bars">' +
      ex.subjects.map(function (s) { var b = r.bySubject[s]; return '<div class="bar-row"><div class="label"><span>' + t(SW_SUBJECTS[s].name) + "</span><span>" + b.marks + "/100</span></div><div class=\"meter\"><i style=\"width:" + b.marks + '%"></i></div></div>'; }).join("") +
      '</div><div class="result-quote"><span>KEEP GOING</span><p>' + ["Progress comes from understanding every mistake.","Consistency turns practice into confidence.","One focused study session can change your result.","Your next attempt is an opportunity to improve."][Math.floor(Date.now()/86400000)%4] + '</p></div><div class="btn-row" style="justify-content:center;margin-top:20px"><a class="btn btn-primary" href="#/exam">Take another</a><a class="btn btn-soft" href="#/mistakes">My mistakes</a></div></div>' +
      '<h2 style="margin-top:34px">Correction page</h2><div class="filters">' +
      [["all", "All"], ["wrong", "Wrong"], ["skipped", "Unanswered"], ["flagged", "Flagged"], ["right", "Correct"]].map(function (x) { return '<button class="pick-chip" data-f="' + x[0] + '" aria-pressed="' + (f === x[0]) + '">' + x[1] + "</button>"; }).join("") + '</div>' +
      '<div class="filters subject-tabs" role="tablist" aria-label="Subject">' +
      [["all", "All subjects"]].concat(ex.subjects.map(function (s) { return [s, SW_SUBJECTS[s].short]; }))
        .map(function (x) { return '<button class="pick-chip" data-sub="' + x[0] + '" aria-pressed="' + (sub === x[0]) + '">' + x[1] + ' <span class="chip-count">' + (x[0] === "all" ? ex.subjects.reduce(function (n, s2) { return n + countFor(s2); }, 0) : countFor(x[0])) + '</span></button>'; }).join("") +
      '</div><ul class="review-list">';
    var shown = 0;
    ex.subjects.forEach(function (s) {
      if (sub !== "all" && sub !== s) return;
      ex.items[s].forEach(function (it, i) {
        var kk = SW.engine.key(it), a = ex.answers[kk], isRight = a === it.q.answer, skipped = a === undefined;
        if (!matches(s, kk, a, isRight, skipped)) return;
        shown++;
        html += '<li class="card card-flat"><div class="q-top">' + pill(SW_SUBJECTS[s].short + " " + (i + 1)) + (ex.flags[kk] ? pill("Flagged", "chip-warn") : "") + "</div>" + questionBlock(it, { chosen: a, locked: true }) + solutionHtml(it, a) + "</li>";
      });
    });
    if (!shown) html += '<li class="muted">Nothing to show for this filter.</li>';
    view(html + "</ul></div>", true);
    app.onclick = function (e) {
      var b = e.target.closest("[data-f]");
      if (b) { LAST.filter = b.getAttribute("data-f"); results(); return; }
      var sb = e.target.closest("[data-sub]");
      if (sb) { LAST.subjectFilter = sb.getAttribute("data-sub"); results(); }
    };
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
    MATHMODE = false; clearInterval(examTimer); clearTimeout(typedTimer); app.onclick = null; document.removeEventListener("keydown", onExamKey);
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
    if (a === "debug") {
      var rows = Object.keys(SW_SUBJECTS).map(function (id) {
        var c = SW.content(id), qs = (window.JAMB_QUESTIONS || {})[id], ids = c ? c.topics.map(function (x) { return x.id; }) : [];
        var keys = qs ? Object.keys(qs).filter(function (k) { return k !== "_replace"; }) : [];
        var lost = keys.filter(function (k) { return ids.indexOf(k) === -1; });
        var have = c ? SW.engine.shortfalls([id], 0, "jamb").length : 0;
        var n = c ? c.topics.reduce(function (sum, x) { return sum + (x.questions || []).filter(function (d) { return (d.level || "jamb") === "jamb"; }).length; }, 0) : 0;
        return "<tr><td>" + id + "</td><td>" + (c ? ids.length : "no subject file") + "</td><td>" + (qs ? keys.length : "no question file") + "</td><td>" + n + "</td><td>" + (lost.length ? lost.join(", ") : "none") + "</td></tr>";
      }).join("");
      return view('<div class="section"><h1>Data check</h1><p class="muted">Subject, topics in subject file, topics in question file, JAMB level questions, question topics that match no subject topic.</p><div class="table-wrap"><table><thead><tr><th>Subject</th><th>Topics</th><th>Q topics</th><th>JAMB Qs</th><th>Unmatched</th></tr></thead><tbody>' + rows + "</tbody></table></div></div>");
    }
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
      } else if (event === "SIGNED_IN" && session && !authReady) {
        // A session can also appear here instead of through the login form's own onSuccess call,
        // for example when the user clicks the email confirmation link in another tab, or completes
        // OTP verification while a second tab with this same screen is open.
        authReady = true;
        showPortal();
        route();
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
