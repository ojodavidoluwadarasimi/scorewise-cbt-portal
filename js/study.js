// Study help: upload notes, get key points and drafted practice questions, and research topics on Wikipedia.
// Everything runs in the browser. Nothing you upload is sent anywhere. Wikipedia lookups only send the search words.
(function () {
  var t = SW.t, esc = SW.esc;
  var STOP = "a about above after again all also am an and any are as at be because been before being below between both but by can could did do does doing down during each few for from further had has have having he her here hers him his how i if in into is it its just me more most my no nor not now of off on once only or other our out over own same she should so some such than that the their them then there these they this those through to too under until up very was we were what when where which while who whom why will with would you your".split(" ");
  var stop = {}; STOP.forEach(function (w) { stop[w] = 1; });
  var state = { text: "", name: "", qs: [], done: {} };

  function sentences(text) {
    return text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 25 && s.length < 320; });
  }
  function words(s) { return (s.toLowerCase().match(/[a-z][a-z']+/g) || []).filter(function (w) { return w.length > 3 && !stop[w]; }); }
  function analyse(text) {
    var ss = sentences(text), freq = {};
    words(text).forEach(function (w) { freq[w] = (freq[w] || 0) + 1; });
    var terms = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).filter(function (w) { return freq[w] > 1 || ss.length < 12; }).slice(0, 14);
    var scored = ss.map(function (s, i) { var sc = 0; words(s).forEach(function (w) { sc += freq[w] || 0; }); return { s: s, i: i, sc: sc / Math.sqrt(words(s).length + 1) }; });
    var key = scored.slice().sort(function (a, b) { return b.sc - a.sc; }).slice(0, 8).sort(function (a, b) { return a.i - b.i; }).map(function (x) { return x.s; });
    var defs = ss.filter(function (s) { return /\b(is|are) (a|an|the)\b|refers to|is defined as|means|is known as|is called/i.test(s) && s.length < 220; }).slice(0, 8);
    var nums = ss.filter(function (s) { return /\d/.test(s) && /[=%]|\b\d+(\.\d+)?\b/.test(s); }).slice(0, 6);
    return { sentences: ss, terms: terms, key: key, defs: defs, nums: nums };
  }
  function pickOthers(terms, not, n) {
    var out = [], pool = SW.shuffle(terms.filter(function (x) { return x !== not; }));
    for (var i = 0; i < pool.length && out.length < n; i++) out.push(pool[i]);
    return out;
  }
  function draft(a) {
    var qs = [], used = {};
    // Fill the gap questions from definition and key sentences.
    a.defs.concat(a.key).forEach(function (s) {
      if (qs.length >= 8 || used[s]) return;
      var cand = a.terms.filter(function (w) { return new RegExp("\\b" + w + "\\b", "i").test(s); });
      if (!cand.length) return;
      var term = cand[0]; used[s] = 1;
      var others = pickOthers(a.terms, term, 3);
      if (others.length < 3) return;
      var blank = s.replace(new RegExp("\\b" + term + "\\b", "i"), "________");
      qs.push({ kind: "Fill the gap", q: "Complete the sentence from your notes: " + blank, correct: term, wrong: others, why: "Your notes say: " + s });
    });
    // Number trap questions: the options change only the number, the way tricky questions do.
    a.nums.forEach(function (s) {
      if (qs.length >= 12) return;
      var m = s.match(/\b\d+(\.\d+)?\b/);
      if (!m) return;
      var n = parseFloat(m[0]), opts = [n * 2, n + 10, Math.max(1, Math.round(n / 2)), n + 1, n * 10].filter(function (x, i, arr) { return x !== n && arr.indexOf(x) === i; }).slice(0, 3);
      if (opts.length < 3) return;
      var blank = s.replace(m[0], "____");
      qs.push({ kind: "Number trap", q: "Which number completes this statement from your notes? " + blank, correct: String(n), wrong: opts.map(String), why: "Your notes say: " + s });
    });
    return qs.map(function (x) { var o = SW.shuffle([x.correct].concat(x.wrong)); x.options = o; x.answer = o.indexOf(x.correct); return x; });
  }

  function render(view) {
    var h = '<div class="section"><div class="section-head"><div class="eyebrow">Study help</div><h1>Upload your notes. Learn them properly.</h1>' +
      '<p class="lead">Add the text of a slide, handout or topic. ScoreWise pulls out the key points and definitions, drafts practice questions with the traps JAMB likes, and explains any topic you type in.</p></div>' +
      '<div class="grid grid-2">' +
      '<div class="card"><h3>1. Add your notes</h3><p class="muted">Choose a text file (.txt, .md, .csv, .html) or paste the text. For a PDF or PowerPoint, copy the text from it and paste it here. Your notes stay on your device.</p>' +
      '<p><input type="file" id="stFile" accept=".txt,.md,.csv,.html,.htm,text/plain"></p>' +
      '<label for="stText" class="muted">Or paste text here</label><textarea id="stText" rows="9" style="width:100%;margin-top:6px;padding:12px;border:0;border-radius:14px;background:var(--surface-2);box-shadow:var(--shadow-inset);color:var(--ink);font:inherit"></textarea>' +
      '<div class="btn-row" style="margin-top:12px"><button class="btn btn-primary" id="stGo" type="button">Explain and draft questions</button></div></div>' +
      '<div class="card"><h3>2. Explain a topic</h3><p class="muted">Type any topic. ScoreWise gathers information on it and writes an explanation here: a short answer, key ideas, definitions, numbers to watch and practice questions. It checks the ScoreWise lessons first.</p>' +
      '<form id="stForm" style="display:flex;gap:8px;flex-wrap:wrap"><input id="stQ" type="search" placeholder="For example: elasticity of demand" style="flex:1;min-width:180px;padding:12px;border:0;border-radius:14px;background:var(--surface-2);box-shadow:var(--shadow-inset);color:var(--ink);font:inherit"><button class="btn btn-primary" type="submit">Explain</button></form>' +
      '<div id="stRes" aria-live="polite" style="margin-top:14px"></div></div></div>' +
      '<div id="stOut"></div></div>';
    view(h);
    var file = document.getElementById("stFile"), txt = document.getElementById("stText");
    file.addEventListener("change", function () {
      var f = file.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () { var s = String(r.result || ""); if (/\.html?$/i.test(f.name)) s = s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " "); txt.value = s; state.name = f.name; };
      r.readAsText(f);
    });
    document.getElementById("stGo").addEventListener("click", function () {
      var s = txt.value.trim(), out = document.getElementById("stOut");
      if (s.length < 200) { out.innerHTML = '<div class="card" style="margin-top:20px"><p>Please add a little more text, at least a few sentences, so there is something to work with.</p></div>'; return; }
      state.text = s; state.done = {};
      var a = analyse(s); state.qs = draft(a);
      showNotes(a, out);
    });
    document.getElementById("stForm").addEventListener("submit", function (e) { e.preventDefault(); research(document.getElementById("stQ").value, document.getElementById("stRes")); });
  }

  var uid = 0;
  // Builds the full explanation inside "out": short answer, key ideas, definitions, numbers to watch, and drafted questions.
  function present(a, out, meta) {
    meta = meta || {};
    var pre = "q" + (++uid) + "_";
    out._qs = draft(a); out._done = {};
    var li = function (arr) { return arr.length ? "<ul>" + arr.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul>" : '<p class="muted">Nothing found. Try a longer text.</p>'; };
    var html = '<div class="card" style="margin-top:18px">' + (meta.title ? '<div class="eyebrow">' + t(meta.eyebrow || "Explanation") + "</div><h2>" + t(meta.title) + "</h2>" : "<h2>What your notes say</h2>");
    if (meta.intro) html += '<div class="callout"><b>In short.</b> ' + t(meta.intro) + "</div>";
    if (meta.own) html += meta.own;
    if (a.terms.length) html += "<h3>Key terms</h3><p>" + a.terms.map(function (w) { return '<button type="button" class="chip" data-term="' + esc(w) + '">' + t(w) + "</button> "; }).join("") + '</p><p class="muted">Tap a term to get an explanation of it.</p>';
    if (a.defs.length) html += "<h3>Definitions to learn by heart</h3>" + li(a.defs);
    html += "<h3>Key ideas</h3>" + li(a.key);
    if (a.nums.length) html += "<h3>Numbers and facts to watch</h3><p class=\"muted\">Tricky questions often change only the number. Know these exactly.</p>" + li(a.nums);
    html += '<div id="' + pre + 'term" aria-live="polite"></div>';
    if (meta.source) html += '<p class="muted" style="margin-top:12px;font-size:.85rem">' + meta.source + "</p>";
    html += "</div>";
    html += '<div class="card" style="margin-top:18px"><h2>Practice questions drafted from this</h2><p class="muted">Built automatically from the text above, so check them against your textbook. They test whether you remember the exact word or number.</p>' +
      (out._qs.length ? out._qs.map(function (q, i) { return '<div class="card" style="margin-top:14px"><div class="eyebrow">' + q.kind + " " + (i + 1) + "</div><p><b>" + t(q.q) + '</b></p><div class="options">' + q.options.map(function (o, j) { return '<button type="button" class="option" data-q="' + i + '" data-o="' + j + '"><span class="letter">' + SW.letters[j] + "</span><span>" + t(o) + "</span></button>"; }).join("") + '</div><div id="' + pre + 'fb' + i + '" aria-live="polite"></div></div>'; }).join("") : '<p class="muted">Not enough text to draft questions. Paste more material with clear definitions or numbers.</p>') + "</div>";
    out.innerHTML = html;
    out.onclick = function (e) {
      var el = e.target.closest("[data-term]");
      if (el) return research(el.getAttribute("data-term"), document.getElementById(pre + "term"));
      var b = e.target.closest("[data-q]"); if (!b) return;
      var i = +b.getAttribute("data-q"), j = +b.getAttribute("data-o"), q = out._qs[i];
      if (out._done[i]) return; out._done[i] = 1;
      [].forEach.call(out.querySelectorAll('[data-q="' + i + '"]'), function (x) { var k = +x.getAttribute("data-o"); if (k === q.answer) x.classList.add("right"); else if (k === j) x.classList.add("wrong"); });
      document.getElementById(pre + "fb" + i).innerHTML = '<p><b>' + (j === q.answer ? "Correct." : "Not quite. The answer is " + SW.letters[q.answer] + ".") + "</b> " + t(q.why) + "</p>";
    };
  }
  function showNotes(a, out) { present(a, out, {}); }

  // Looks through ScoreWise's own lessons for the term.
  function ownNotes(term) {
    var q = term.toLowerCase(), best = null, bestScore = 0;
    SW.available().forEach(function (sid) {
      SW.content(sid).topics.forEach(function (tp) {
        var score = 0, hay = (tp.title + " " + (tp.summary || "")).toLowerCase();
        if (hay.indexOf(q) > -1) score += 5;
        var body = JSON.stringify(tp.lesson || []).toLowerCase();
        if (body.indexOf(q) > -1) score += 2;
        if (score > bestScore) { bestScore = score; best = { sid: sid, tp: tp }; }
      });
    });
    if (!best || bestScore < 2) return "";
    var tp = best.tp, ex = null;
    (tp.lesson || []).forEach(function (b) { if (!ex && b.example) ex = b.example; });
    var h = '<div class="callout"><b>From the ScoreWise lesson: ' + t(tp.title) + " (" + t(SW.subjectName(best.sid)) + ").</b> " + t(tp.summary || "") + "</div>";
    if (ex) h += "<h3>A worked example</h3><p><b>" + t(ex.q) + "</b></p><p>" + t(ex.steps) + "</p><p><b>Answer: " + t(ex.a) + "</b></p>";
    if (tp.fastTips && tp.fastTips.length) h += "<h3>Fast tips</h3><ul>" + tp.fastTips.slice(0, 3).map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul>";
    h += '<p><a href="#/topic/' + best.sid + "/" + tp.id + '">Open the full lesson and practice</a></p>';
    return h;
  }
  function cleanExtract(x) {
    return String(x || "").replace(/\{\\displaystyle[^}]*(\}[^{}]*)*\}/g, " ").replace(/\{[^}]*\}/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/==+[^=\n]+==+/g, " ").replace(/\n+/g, " ").replace(/\s{2,}/g, " ").trim();
  }

  function research(term, box) {
    term = String(term || "").trim();
    if (!term) return;
    var own = ownNotes(term);
    box.innerHTML = '<p class="muted">Gathering an explanation of ' + t(term) + "...</p>";
    var url = "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&gsrsearch=" + encodeURIComponent(term) + "&prop=extracts|pageprops&ppprop=disambiguation&explaintext=1&exchars=3500&exlimit=4";
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      var pages = d.query ? Object.keys(d.query.pages).map(function (k) { return d.query.pages[k]; }) : [];
      pages = pages.filter(function (p) { return !(p.pageprops && "disambiguation" in p.pageprops) && p.extract && p.extract.length > 200; }).sort(function (a, b) { return a.index - b.index; });
      if (!pages.length) {
        if (own) { present({ terms: [], key: [], defs: [], nums: [], sentences: [] }, box, { title: term, eyebrow: "From ScoreWise", own: own }); return; }
        box.innerHTML = "<p>We found nothing clear on " + t(term) + ". Try a more specific phrase, for example " + t(term + " in mathematics") + ".</p>"; return;
      }
      var p = pages[0], text = cleanExtract(p.extract), a = analyse(text), ss = a.sentences;
      var intro = ss.slice(0, 2).join(" ");
      present(a, box, { title: p.title, eyebrow: "Explanation", intro: intro, own: own, source: "Explained from the Wikipedia article “" + t(p.title) + "” (Creative Commons Attribution ShareAlike). Check anything important against your textbook." });
    }).catch(function () {
      if (own) present({ terms: [], key: [], defs: [], nums: [], sentences: [] }, box, { title: term, eyebrow: "From ScoreWise", own: own });
      else box.innerHTML = "<p>We could not load an explanation right now. Check your internet connection and try again.</p>";
    });
  }

  SW.pages = SW.pages || {};
  SW.pages.study = render;
})();
