/* ScoreWise admin, part 2: question bank, curriculum and topics, study content. */
(function () {
  "use strict";
  var AD = window.AD, $ = AD.$, esc = AD.esc, I = AD.I, sb = AD.sb;
  var SIZE = 12;

  // ---------- built in content (the JavaScript files students already use), loaded only when needed ----------
  var loaded = {};
  function loadScript(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (res) { var s = document.createElement("script"); s.src = src; s.onload = function () { res(true); }; s.onerror = function () { res(false); }; document.head.appendChild(s); });
    return loaded[src];
  }
  AD.subjects = function () { return Object.keys(window.SW_SUBJECTS || {}); };
  AD.builtIn = async function (id) {
    await Promise.all([loadScript("/data/subjects/" + id + ".js"), loadScript("/data/questions/" + id + ".js")]);
    var c = (window.JAMB_CONTENT || {})[id] || null, qs = (window.JAMB_QUESTIONS || {})[id] || {};
    return { topics: c ? c.topics : [], qs: qs };
  };
  function staticList(t, qs) {   // every built in question definition of a topic, in the order the app uses
    var own = t.questions || [], extra = qs[t.id] || [];
    return qs._replace && qs[t.id] ? extra : own.concat(extra);
  }
  // Topics of a subject: built in plus the ones created in the admin, with admin renames applied.
  AD.topicsFor = async function (id) {
    var b = await AD.builtIn(id);
    var cfg = (await sb.from("topic_config").select("*").eq("subject", id).limit(500)).data || [];
    var by = {}; cfg.forEach(function (c) { by[c.topic_id] = c; });
    var out = b.topics.map(function (t, i) { var c = by[t.id] || {}; return { id: t.id, title: c.title || t.title, summary: c.summary || t.summary || "", enabled: c.enabled !== false, archived: !!c.archived, order: c.sort_order != null ? c.sort_order : i, custom: false, builtCount: staticList(t, b.qs).length, cfg: !!by[t.id] }; });
    cfg.filter(function (c) { return c.is_custom; }).forEach(function (c, i) { out.push({ id: c.topic_id, title: c.title || c.topic_id, summary: c.summary || "", enabled: c.enabled, archived: c.archived, order: c.sort_order != null ? c.sort_order : 1000 + i, custom: true, builtCount: 0, cfg: true }); });
    out.sort(function (a, b) { return a.order - b.order; });
    return out;
  };
  function subjectSelect(id, cur, all) { return '<select id="' + id + '">' + (all ? '<option value="">All subjects</option>' : "") + AD.subjects().map(function (s) { return '<option value="' + s + '"' + (s === cur ? " selected" : "") + ">" + esc(AD.subj(s)) + "</option>"; }).join("") + "</select>"; }
  function statusChip(s) { return '<span class="chip ' + (s === "published" ? "good" : s === "archived" ? "" : "warn") + '">' + esc(s) + "</span>"; }

  // image upload to the question-images bucket (only an administrator is allowed to write there)
  async function uploadImage(file) {
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) throw new Error("Use a PNG, JPG, WEBP or SVG image.");
    if (file.size > 2 * 1024 * 1024) throw new Error("The image must be smaller than 2 MB.");
    var ext = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/svg+xml": "svg" }[file.type];
    var path = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)) + "." + ext;
    var r = await sb.storage.from("question-images").upload(path, file, { contentType: file.type, upsert: false });
    if (r.error) throw new Error(r.error.message);
    return sb.storage.from("question-images").getPublicUrl(path).data.publicUrl;
  }

  // ============================================================
  // Question bank
  // ============================================================
  AD.views.questions = async function (view, args, stale) {
    var st = { src: "managed", subject: AD.subjects()[0] || "", topic: "", diff: "", status: "", q: "", page: 0 }, topics = [];
    view.innerHTML = AD.head("Question Bank", "Managed questions are stored in the database and appear in student practice at once. Built in questions come from the JavaScript files and are read only here.",
      '<button class="btn pri" id="qbNew" type="button">' + I("plus") + " Add question</button>") +
      '<div class="toolbar"><div class="seg" id="qbSrc"><button type="button" data-src="managed" class="on">Managed</button><button type="button" data-src="builtin">Built in (read only)</button></div></div>' +
      '<div class="toolbar"><div><label class="f" for="qbS">Subject</label>' + subjectSelect("qbS", st.subject) + '</div><div><label class="f" for="qbT">Topic</label><select id="qbT"></select></div>' +
      '<div><label class="f" for="qbD">Difficulty</label><select id="qbD"><option value="">Any</option><option>easy</option><option>medium</option><option>hard</option></select></div>' +
      '<div id="qbStW"><label class="f" for="qbSt">Status</label><select id="qbSt"><option value="">Any</option><option>published</option><option>draft</option><option>archived</option></select></div>' +
      '<div><label class="f" for="qbQ">Search</label><input type="search" id="qbQ" placeholder="Words in the question"></div></div><div id="qbList"></div>';
    async function fillTopics() {
      topics = await AD.topicsFor(st.subject);
      $("qbT").innerHTML = '<option value="">All topics</option>' + topics.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.title) + "</option>"; }).join("");
    }
    async function load() {
      var box = $("qbList"); box.innerHTML = '<div class="loading">Loading...</div>';
      $("qbStW").hidden = st.src !== "managed";
      try {
        if (st.src === "managed") {
          var q = sb.from("questions").select("*", { count: "exact" }).eq("subject", st.subject);
          if (st.topic) q = q.eq("topic_id", st.topic); if (st.diff) q = q.eq("difficulty", st.diff); if (st.status) q = q.eq("status", st.status);
          if (st.q) q = q.ilike("q", "%" + st.q.replace(/[%_]/g, " ") + "%");
          var r = await q.order("created_at", { ascending: false }).range(st.page * SIZE, st.page * SIZE + SIZE - 1);
          if (r.error) throw r.error; if (stale()) return;
          var title = {}; topics.forEach(function (t) { title[t.id] = t.title; });
          AD.state.qrows = r.data;
          box.innerHTML = AD.table([
            { h: "Question", f: function (x) { return '<div style="max-width:420px">' + AD.T(x.q.length > 160 ? x.q.slice(0, 160) + "..." : x.q) + "</div>"; } },
            { h: "Topic", f: function (x) { return esc(title[x.topic_id] || x.topic_id) + (x.subtopic ? '<br><span class="muted small">' + esc(x.subtopic) + "</span>" : ""); } },
            { h: "Level", f: function (x) { return esc(x.difficulty); } }, { h: "Status", f: function (x) { return statusChip(x.status); } },
            { h: "Updated", f: function (x) { return esc(AD.date(x.updated_at)); } },
            { h: "", f: function (x, i) { return '<button class="btn sm" data-ed="' + i + '" aria-label="Edit">' + I("edit") + '</button> <button class="btn sm" data-ar="' + i + '" aria-label="' + (x.status === "archived" ? "Restore" : "Archive") + '">' + I("archive") + '</button> <button class="btn sm bad" data-del="' + i + '" aria-label="Delete">' + I("trash") + "</button>"; } }
          ], r.data) + AD.pager(r.count || 0, st.page, SIZE);
        } else {
          var b = await AD.builtIn(st.subject); if (stale()) return;
          var rows = [];
          b.topics.forEach(function (t) {
            if (st.topic && t.id !== st.topic) return;
            staticList(t, b.qs).forEach(function (d, i) {
              if (st.diff && ["easy", "medium", "hard"][d.diff || 1] !== st.diff) return;
              var text = d.gen ? "Generated question (new numbers every time)" : (d.q || "");
              if (st.q && text.toLowerCase().indexOf(st.q.toLowerCase()) === -1) return;
              var ans = d.gen ? "" : (d.correct !== undefined ? d.correct : (d.options ? d.options[d.answer || 0] : ""));
              rows.push({ topic: t.title, q: text, a: ans, level: d.level || "jamb", n: i + 1 });
            });
          });
          var slice = rows.slice(st.page * SIZE, st.page * SIZE + SIZE);
          box.innerHTML = '<p class="muted small">Built in questions are edited in the code files. A generated question counts once here but gives many versions to students.</p>' + AD.table([
            { h: "#", f: function (x) { return x.n; } }, { h: "Topic", f: function (x) { return esc(x.topic); } }, { h: "Question", f: function (x) { return '<div style="max-width:440px">' + AD.T(x.q.length > 180 ? x.q.slice(0, 180) + "..." : x.q) + "</div>"; } },
            { h: "Correct answer", f: function (x) { return AD.T(x.a); } }, { h: "Level", f: function (x) { return esc(x.level); } }], slice) + AD.pager(rows.length, st.page, SIZE);
        }
      } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    $("qbS").addEventListener("change", async function () { st.subject = $("qbS").value; st.topic = ""; st.page = 0; await fillTopics(); load(); });
    $("qbT").addEventListener("change", function () { st.topic = $("qbT").value; st.page = 0; load(); });
    $("qbD").addEventListener("change", function () { st.diff = $("qbD").value; st.page = 0; load(); });
    $("qbSt").addEventListener("change", function () { st.status = $("qbSt").value; st.page = 0; load(); });
    $("qbQ").addEventListener("input", AD.debounce(function () { st.q = $("qbQ").value.trim(); st.page = 0; load(); }));
    $("qbSrc").addEventListener("click", function (e) { var b = e.target.closest("[data-src]"); if (!b) return; st.src = b.getAttribute("data-src"); st.page = 0; $("qbSrc").querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); }); load(); });
    $("qbNew").addEventListener("click", function () { questionEditor(null, st.subject, topics, load); });
    view.addEventListener("click", async function (e) {
      var p = e.target.closest("[data-pg]"); if (p && !p.disabled) { st.page = +p.getAttribute("data-pg"); load(); return; }
      var ed = e.target.closest("[data-ed]"), ar = e.target.closest("[data-ar]"), dl = e.target.closest("[data-del]");
      if (ed) questionEditor(AD.state.qrows[+ed.getAttribute("data-ed")], st.subject, topics, load);
      if (ar) { var x = AD.state.qrows[+ar.getAttribute("data-ar")], to = x.status === "archived" ? "draft" : "archived"; var r = await sb.from("questions").update({ status: to }).eq("id", x.id); AD.toast(r.error ? r.error.message : (to === "archived" ? "Question archived" : "Question restored as draft")); load(); }
      if (dl) { var y = AD.state.qrows[+dl.getAttribute("data-del")]; if (await AD.confirm("Delete this question?", "It disappears from practice. Past examination reports keep their own copy and are not changed. Archive it instead if you may want it back.", "Delete", true)) { var r2 = await sb.from("questions").delete().eq("id", y.id); AD.toast(r2.error ? r2.error.message : "Question deleted"); load(); } }
    });
    await fillTopics(); await load();
  };

  async function questionEditor(row, subject, topics, done) {
    var q = row || { subject: subject, topic_id: "", subtopic: "", q: "", options: ["", "", "", ""], answer: 0, explanation: "", difficulty: "medium", image_url: "", status: "draft" };
    var subs = (await sb.from("subtopics").select("name,topic_id").eq("subject", q.subject).limit(500)).data || [];
    var opts = (q.options || []).slice(); while (opts.length < 4) opts.push("");
    var d = AD.modal("<h3>" + (row ? "Edit question" : "Add question") + '</h3><div class="row2"><div><label class="f" for="eS">Subject</label>' + subjectSelect("eS", q.subject) + '</div><div><label class="f" for="eT">Topic</label><select id="eT"></select></div></div>' +
      '<div class="row2"><div><label class="f" for="eSub">Subtopic (optional)</label><input type="text" id="eSub" list="eSubL" maxlength="120" value="' + esc(q.subtopic || "") + '"><datalist id="eSubL"></datalist></div><div><label class="f" for="eD">Difficulty</label><select id="eD">' + ["easy", "medium", "hard"].map(function (x) { return "<option" + (x === q.difficulty ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select></div></div>" +
      '<label class="f" for="eQ">Question text</label><textarea id="eQ" maxlength="4000" placeholder="Write powers as x^2 or 2^(n+1). Use the minus sign, not a hyphen.">' + esc(q.q) + '</textarea><label class="f">Answer options (tick the correct one)</label><div id="eO"></div><button class="btn sm" id="eAdd" type="button" style="margin-top:8px">' + I("plus") + " Add option</button>" +
      '<label class="f" for="eE">Explanation or solution</label><textarea id="eE" maxlength="4000">' + esc(q.explanation || "") + '</textarea><div class="row2"><div><label class="f" for="eI">Image or diagram link</label><input type="text" id="eI" value="' + esc(q.image_url || "") + '" placeholder="https://... or upload below"></div><div><label class="f" for="eF">Upload image</label><input type="file" id="eF" accept="image/png,image/jpeg,image/webp,image/svg+xml"></div></div>' +
      '<label class="f" for="eP">Publication status</label><select id="eP">' + ["draft", "published", "archived"].map(function (x) { return "<option" + (x === q.status ? " selected" : "") + ">" + x + "</option>"; }).join("") + '</select><div class="card" style="margin-top:14px"><h3>Preview as students see it</h3><div id="eV" class="rich"></div></div><p class="msg" id="eM"></p><div class="acts"><button class="btn" data-close type="button">Cancel</button><button class="btn pri" id="eSave" type="button">' + (row ? "Save changes" : "Save question") + "</button></div>", { wide: true, sticky: true });
    var correct = Math.min(q.answer || 0, opts.length - 1);
    async function fillTopics(sid, cur) {
      var list = await AD.topicsFor(sid);
      d.$("#eT").innerHTML = '<option value="">Choose a topic</option>' + list.map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === cur ? " selected" : "") + ">" + esc(t.title) + (t.enabled ? "" : " (off)") + "</option>"; }).join("");
      var ss = (await sb.from("subtopics").select("name,topic_id").eq("subject", sid).limit(500)).data || [];
      d.$("#eSubL").innerHTML = ss.map(function (s) { return '<option value="' + esc(s.name) + '">'; }).join("");
    }
    function drawOpts() {
      d.$("#eO").innerHTML = opts.map(function (o, i) { return '<div class="opt"><input type="radio" name="eC" value="' + i + '"' + (i === correct ? " checked" : "") + ' aria-label="Option ' + "ABCDEF"[i] + ' is correct"><input type="text" data-o="' + i + '" value="' + esc(o) + '" placeholder="Option ' + "ABCDEF"[i] + '" maxlength="300">' + (opts.length > 2 ? '<button class="btn sm" data-rm="' + i + '" type="button" aria-label="Remove option">' + I("x") + "</button>" : "<span></span>") + "</div>"; }).join("");
      d.$("#eAdd").hidden = opts.length >= 6;
    }
    function sync() { d.$("#eO").querySelectorAll("[data-o]").forEach(function (el) { opts[+el.getAttribute("data-o")] = el.value; }); var c = d.$("#eO").querySelector("input[name=eC]:checked"); if (c) correct = +c.value; }
    function preview() {
      sync();
      var u = AD.safeUrl(d.$("#eI").value.trim());
      d.$("#eV").innerHTML = (u ? '<img src="' + esc(u) + '" alt="Question image">' : "") + '<div class="qt" style="font-weight:600">' + (AD.T(d.$("#eQ").value) || '<span class="muted">Question text appears here</span>') + '</div><ol style="list-style:upper-alpha;padding-left:30px;display:grid;gap:6px">' +
        opts.map(function (o, i) { return '<li style="padding:6px 10px;border-radius:9px;border:1px solid ' + (i === correct ? "var(--good)" : "var(--line)") + ";background:" + (i === correct ? "var(--good-soft)" : "transparent") + '">' + AD.T(o) + "</li>"; }).join("") + "</ol>" + (d.$("#eE").value ? '<div class="expl"><b>Explanation</b><br>' + AD.T(d.$("#eE").value) + "</div>" : "");
    }
    drawOpts(); await fillTopics(q.subject, q.topic_id); preview();
    d.el.addEventListener("input", preview);
    d.$("#eS").addEventListener("change", function () { fillTopics(d.$("#eS").value, ""); });
    d.$("#eAdd").addEventListener("click", function () { sync(); opts.push(""); drawOpts(); preview(); });
    d.$("#eO").addEventListener("click", function (e) { var b = e.target.closest("[data-rm]"); if (!b) return; sync(); var i = +b.getAttribute("data-rm"); opts.splice(i, 1); if (correct >= opts.length) correct = 0; else if (correct > i) correct--; drawOpts(); preview(); });
    d.$("#eO").addEventListener("change", preview);
    d.$("#eF").addEventListener("change", async function () {
      var f = d.$("#eF").files[0]; if (!f) return; d.$("#eM").textContent = "Uploading...";
      try { d.$("#eI").value = await uploadImage(f); d.$("#eM").textContent = ""; preview(); } catch (e) { d.$("#eM").textContent = e.message; }
    });
    d.$("#eSave").addEventListener("click", async function () {
      sync();
      var text = d.$("#eQ").value.trim(), topic = d.$("#eT").value, msg = d.$("#eM");
      var kept = [], newCorrect = 0;
      opts.forEach(function (o, i) { if (o.trim()) { if (i === correct) newCorrect = kept.length; kept.push(o.trim()); } });
      if (!d.$("#eS").value || !topic) { msg.textContent = "Choose a subject and a topic."; return; }
      if (text.length < 3) { msg.textContent = "Write the question text."; return; }
      if (kept.length < 2) { msg.textContent = "Add at least two answer options."; return; }
      if (new Set(kept).size !== kept.length) { msg.textContent = "Two options are the same."; return; }
      if (!opts[correct] || !opts[correct].trim()) { msg.textContent = "The correct answer cannot be an empty option."; return; }
      var u = d.$("#eI").value.trim(); if (u && !AD.safeUrl(u)) { msg.textContent = "The image link must start with https://"; return; }
      var data = { subject: d.$("#eS").value, topic_id: topic, subtopic: d.$("#eSub").value.trim() || null, q: text, options: kept, answer: newCorrect, explanation: d.$("#eE").value.trim() || null, difficulty: d.$("#eD").value, image_url: u || null, status: d.$("#eP").value };
      d.$("#eSave").disabled = true;
      var r;
      if (row) r = await sb.from("questions").update(data).eq("id", row.id);
      else { data.created_by = (await sb.auth.getUser()).data.user.id; r = await sb.from("questions").insert(data); }
      if (r.error) { msg.textContent = r.error.message; d.$("#eSave").disabled = false; return; }
      d.close(); AD.toast(row ? "Question updated" : "Question added"); done();
    });
  }

  // ============================================================
  // Curriculum and topics
  // ============================================================
  AD.views.curriculum = async function (view, args, stale) {
    var subject = AD.subjects()[0], min = 5;
    var cfgMin = (await sb.from("app_settings").select("value").eq("key", "exam").maybeSingle()).data;
    if (cfgMin && cfgMin.value && cfgMin.value.min_topic_questions) min = cfgMin.value.min_topic_questions;
    view.innerHTML = AD.head("Curriculum & Topics", "Subject, then topic, then subtopic. Switching a topic off hides it from students but never changes past exam reports.", '<button class="btn" id="cvAll" type="button">' + I("chart") + " Coverage of all subjects</button>") +
      '<div class="toolbar"><div><label class="f" for="cvS">Subject</label>' + subjectSelect("cvS", subject) + '</div><div class="fit" style="align-self:end"><button class="btn pri" id="cvNew" type="button">' + I("plus") + " Add topic</button></div></div>" +
      '<p class="muted small">Subjects are defined in the app code (data/subjects.js). A new subject needs its content files added to the site, so it cannot be created from here. A topic counts as having thin coverage below ' + min + ' questions.</p><div id="cvBox"></div>';
    var topics = [], counts = {};
    async function load() {
      var box = $("cvBox"); box.innerHTML = '<div class="loading">Loading...</div>';
      try {
        topics = await AD.topicsFor(subject); if (stale()) return;
        var qc = await AD.rpc("admin_question_counts"); counts = {}; qc.forEach(function (c) { if (c.subject === subject) counts[c.topic_id] = c; });
        var withQ = 0, none = 0, low = 0;
        topics.forEach(function (t) { var n = t.builtCount + ((counts[t.id] || {}).published || 0); t.total = n; if (n === 0) none++; else if (n < min) low++; if (n > 0) withQ++; });
        box.innerHTML = '<div class="grid g4" style="margin-bottom:14px"><div class="card kpi"><small>Topics</small><b>' + topics.length + '</b></div><div class="card kpi"><small>With questions</small><b>' + withQ + '</b></div><div class="card kpi"><small>Without questions</small><b style="color:var(--bad)">' + none + '</b></div><div class="card kpi"><small>Thin coverage</small><b style="color:var(--warn)">' + low + "</b></div></div>" +
          AD.table([
            { h: "Order", f: function (t, i) { return '<button class="btn sm" data-up="' + i + '"' + (i === 0 ? " disabled" : "") + ' aria-label="Move up">' + I("up") + '</button><button class="btn sm" data-dn="' + i + '"' + (i === topics.length - 1 ? " disabled" : "") + ' aria-label="Move down">' + I("dn") + "</button>"; } },
            { h: "Topic", f: function (t) { return "<b>" + esc(t.title) + "</b>" + (t.custom ? ' <span class="chip brand">new</span>' : "") + '<br><span class="muted small">' + esc(t.summary || t.id) + "</span>"; } },
            { h: "Built in", f: function (t) { return t.builtCount; } }, { h: "Managed", f: function (t) { var c = counts[t.id] || {}; return (c.published || 0) + ((c.draft || 0) ? ' <span class="muted small">+' + c.draft + " draft</span>" : ""); } },
            { h: "Coverage", f: function (t) { return t.total === 0 ? '<span class="chip bad">None</span>' : t.total < min ? '<span class="chip warn">Thin (' + t.total + ")</span>" : '<span class="chip good">' + t.total + " questions</span>"; } },
            { h: "Status", f: function (t) { return t.archived ? '<span class="chip">archived</span>' : t.enabled ? '<span class="chip good">on</span>' : '<span class="chip bad">off</span>'; } },
            { h: "", f: function (t, i) { return '<button class="btn sm" data-edit="' + i + '">' + I("edit") + ' Edit</button> <button class="btn sm" data-sub="' + i + '">Subtopics</button> <button class="btn sm" data-tog="' + i + '">' + (t.enabled && !t.archived ? "Turn off" : "Turn on") + '</button> <button class="btn sm" data-arc="' + i + '" aria-label="Archive topic">' + I("archive") + "</button>"; } }
          ], topics);
      } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    async function upsert(rows) { var r = await sb.from("topic_config").upsert(rows, { onConflict: "subject,topic_id" }); if (r.error) AD.toast(r.error.message); return !r.error; }
    $("cvS").addEventListener("change", function () { subject = $("cvS").value; load(); });
    $("cvNew").addEventListener("click", function () {
      var d = AD.modal('<h3>Add topic</h3><label class="f" for="nT">Topic name</label><input type="text" id="nT" maxlength="80"><label class="f" for="nS">Short description</label><textarea id="nS" maxlength="300"></textarea><p class="muted small">The topic shows to students straight away, with this description as its starting note. Add questions and study notes to it next.</p><p class="msg" id="nM"></p><div class="acts"><button class="btn" data-close type="button">Cancel</button><button class="btn pri" id="nOk" type="button">Add topic</button></div>');
      d.$("#nOk").addEventListener("click", async function () {
        var name = d.$("#nT").value.trim(); if (name.length < 2) { d.$("#nM").textContent = "Give the topic a name."; return; }
        var id = name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 24) || "topic"; var base = id, n = 2; while (topics.some(function (t) { return t.id === id; })) id = base + n++;
        if (await upsert([{ subject: subject, topic_id: id, title: name, summary: d.$("#nS").value.trim() || null, is_custom: true, enabled: true, sort_order: topics.length }])) { d.close(); AD.toast("Topic added"); load(); }
      });
    });
    view.addEventListener("click", async function (e) {
      var g = function (a) { var b = e.target.closest("[data-" + a + "]"); return b ? topics[+b.getAttribute("data-" + a)] : null; };
      var t;
      if ((t = g("tog"))) { if (t.enabled && !t.archived && !(await AD.confirm("Turn off " + t.title + "?", "Students will no longer see this topic. Past results are not affected.", "Turn off", true))) return; if (await upsert([{ subject: subject, topic_id: t.id, enabled: !(t.enabled && !t.archived), archived: false }])) load(); }
      else if ((t = g("arc"))) { if (await AD.confirm("Archive " + t.title + "?", "Archived topics are hidden from students. Past results are not affected.", "Archive", true)) if (await upsert([{ subject: subject, topic_id: t.id, archived: true }])) load(); }
      else if ((t = g("edit"))) {
        var d = AD.modal('<h3>Edit topic</h3><label class="f" for="tT">Name</label><input type="text" id="tT" maxlength="80" value="' + esc(t.title) + '"><label class="f" for="tS">Description</label><textarea id="tS" maxlength="300">' + esc(t.summary) + '</textarea><p class="msg" id="tM"></p><div class="acts"><button class="btn" data-close type="button">Cancel</button><button class="btn pri" id="tOk" type="button">Save</button></div>');
        d.$("#tOk").addEventListener("click", async function () { var nm = d.$("#tT").value.trim(); if (!nm) { d.$("#tM").textContent = "A name is required."; return; } if (await upsert([{ subject: subject, topic_id: t.id, title: nm, summary: d.$("#tS").value.trim() || null }])) { d.close(); AD.toast("Topic saved"); load(); } });
      }
      else if ((t = g("sub"))) subtopics(subject, t);
      else { var u = e.target.closest("[data-up]"), dn = e.target.closest("[data-dn]"); var i = u ? +u.getAttribute("data-up") : dn ? +dn.getAttribute("data-dn") : -1; if (i < 0) return; var j = u ? i - 1 : i + 1; var arr = topics.slice(); var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; if (await upsert(arr.map(function (x, k) { return { subject: subject, topic_id: x.id, sort_order: k }; }))) load(); }
    });
    $("cvAll").addEventListener("click", async function () {
      var d = AD.modal('<h3>Syllabus coverage</h3><div id="covBox" class="loading">Counting questions...</div><div class="acts"><button class="btn" data-close type="button">Close</button></div>', { wide: true });
      try {
        var qc = await AD.rpc("admin_question_counts"), rows = [];
        for (var k = 0; k < AD.subjects().length; k++) {
          var sid = AD.subjects()[k], ts = await AD.topicsFor(sid); if (!ts.length) continue;
          var m = {}; qc.forEach(function (c) { if (c.subject === sid) m[c.topic_id] = c.published; });
          var w = 0, none = 0, thin = 0; ts.forEach(function (t) { var n = t.builtCount + (m[t.id] || 0); if (n === 0) none++; else if (n < min) thin++; else w++; });
          rows.push({ s: sid, t: ts.length, ok: w, none: none, thin: thin });
        }
        d.$("#covBox").className = ""; d.$("#covBox").innerHTML = AD.table([{ h: "Subject", f: function (r) { return esc(AD.subj(r.s)); } }, { h: "Topics", f: function (r) { return r.t; } }, { h: "Good coverage", f: function (r) { return r.ok; } }, { h: "Thin", f: function (r) { return r.thin; } }, { h: "No questions", f: function (r) { return r.none ? '<b style="color:var(--bad)">' + r.none + "</b>" : 0; } }], rows) || '<div class="empty">No subjects have content files yet.</div>';
      } catch (e) { d.$("#covBox").innerHTML = AD.errBox(e); }
    });
    await load();
  };

  async function subtopics(subject, topic) {
    var d = AD.modal("<h3>Subtopics of " + esc(topic.title) + '</h3><div id="stL" class="loading">Loading...</div><div class="row2" style="margin-top:12px"><input type="text" id="stN" maxlength="120" placeholder="New subtopic name" aria-label="New subtopic name"><button class="btn pri" id="stA" type="button">' + I("plus") + ' Add</button></div><p class="msg" id="stM"></p><div class="acts"><button class="btn" data-close type="button">Close</button></div>');
    async function draw() {
      var r = await sb.from("subtopics").select("*").eq("subject", subject).eq("topic_id", topic.id).order("sort_order").order("name");
      d.$("#stL").className = ""; d.$("#stL").innerHTML = r.error ? AD.errBox(r.error) : (r.data.length ? r.data.map(function (s) { return '<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-top:1px solid var(--line)"><span>' + esc(s.name) + '</span><button class="btn sm bad" data-x="' + s.id + '" aria-label="Delete subtopic">' + I("trash") + "</button></div>"; }).join("") : '<div class="muted">No subtopics yet.</div>');
    }
    d.$("#stA").addEventListener("click", async function () { var n = d.$("#stN").value.trim(); if (!n) return; var r = await sb.from("subtopics").insert({ subject: subject, topic_id: topic.id, name: n }); d.$("#stM").textContent = r.error ? (r.error.code === "23505" ? "That subtopic already exists." : r.error.message) : ""; if (!r.error) { d.$("#stN").value = ""; draw(); } });
    d.el.addEventListener("click", async function (e) { var b = e.target.closest("[data-x]"); if (!b) return; var r = await sb.from("subtopics").delete().eq("id", b.getAttribute("data-x")); if (r.error) d.$("#stM").textContent = r.error.message; draw(); });
    draw();
  }

  // ============================================================
  // Study content
  // ============================================================
  var KINDS = { note: "Study note", explanation: "Topic explanation", resource: "Learning resource", tip: "Exam tip", guide: "Study guide", announcement: "Announcement" };
  function blocksHtml(body) {   // same rules as the student side: "# heading", "- bullet", "tip: text", "img: url | alt"
    var out = "", list = [], para = [];
    function fp() { if (para.length) { out += "<p>" + AD.T(para.join(" ")) + "</p>"; para = []; } }
    function fl() { if (list.length) { out += "<ul>" + list.map(function (x) { return "<li>" + AD.T(x) + "</li>"; }).join("") + "</ul>"; list = []; } }
    String(body || "").split(/\r?\n/).forEach(function (line) {
      var t = line.trim(); if (!t) { fp(); fl(); return; }
      if (/^#{1,3}\s+/.test(t)) { fp(); fl(); out += "<h4>" + AD.T(t.replace(/^#+\s+/, "")) + "</h4>"; return; }
      if (/^[-*]\s+/.test(t)) { fp(); list.push(t.replace(/^[-*]\s+/, "")); return; }
      if (/^img:/i.test(t)) { fp(); fl(); var im = t.replace(/^img:\s*/i, "").split("|"), u = AD.safeUrl(im[0].trim()); if (u) out += '<img src="' + esc(u) + '" alt="' + esc((im[1] || "Diagram").trim()) + '">'; return; }
      if (/^tip:/i.test(t)) { fp(); fl(); out += '<div class="tip">' + AD.T(t.replace(/^tip:\s*/i, "")) + "</div>"; return; }
      fl(); para.push(t);
    });
    fp(); fl(); return out || '<span class="muted">The preview appears here.</span>';
  }
  AD.views.study = async function (view, args, stale) {
    var st = { kind: "", status: "", subject: "", page: 0 };
    view.innerHTML = AD.head("Study Content", "Notes, tips and announcements. Published items appear in the lesson of their topic. Announcements show as a banner.", '<button class="btn pri" id="scNew" type="button">' + I("plus") + " New content</button>") +
      '<div class="toolbar"><div><label class="f" for="scK">Type</label><select id="scK"><option value="">All types</option>' + Object.keys(KINDS).map(function (k) { return '<option value="' + k + '">' + KINDS[k] + "</option>"; }).join("") + '</select></div><div><label class="f" for="scJ">Subject</label>' + subjectSelect("scJ", "", true) + '</div><div><label class="f" for="scSt">Status</label><select id="scSt"><option value="">Any</option><option>published</option><option>draft</option><option>archived</option></select></div></div><div id="scList"></div>';
    async function load() {
      var box = $("scList"); box.innerHTML = '<div class="loading">Loading...</div>';
      var q = sb.from("study_content").select("*", { count: "exact" }); if (st.kind) q = q.eq("kind", st.kind); if (st.status) q = q.eq("status", st.status); if (st.subject) q = q.eq("subject", st.subject);
      var r = await q.order("updated_at", { ascending: false }).range(st.page * SIZE, st.page * SIZE + SIZE - 1);
      if (r.error) { box.innerHTML = AD.errBox(r.error); return; } if (stale()) return;
      AD.state.sc = r.data;
      box.innerHTML = AD.table([
        { h: "Title", f: function (x) { return "<b>" + esc(x.title) + "</b>"; } }, { h: "Type", f: function (x) { return esc(KINDS[x.kind]); } },
        { h: "Where", f: function (x) { return x.subject ? esc(AD.subj(x.subject)) + (x.topic_id ? ": " + esc(x.topic_id) : "") : "Whole site"; } }, { h: "Status", f: function (x) { return statusChip(x.status); } }, { h: "Updated", f: function (x) { return esc(AD.date(x.updated_at)); } },
        { h: "", f: function (x, i) { return '<button class="btn sm" data-e="' + i + '">' + I("edit") + ' Edit</button> <button class="btn sm" data-p="' + i + '">' + (x.status === "published" ? "Unpublish" : "Publish") + '</button> <button class="btn sm" data-a="' + i + '" aria-label="Archive">' + I("archive") + '</button> <button class="btn sm bad" data-d="' + i + '" aria-label="Delete">' + I("trash") + "</button>"; } }
      ], r.data) + AD.pager(r.count || 0, st.page, SIZE);
    }
    $("scK").addEventListener("change", function () { st.kind = $("scK").value; st.page = 0; load(); });
    $("scJ").addEventListener("change", function () { st.subject = $("scJ").value; st.page = 0; load(); });
    $("scSt").addEventListener("change", function () { st.status = $("scSt").value; st.page = 0; load(); });
    $("scNew").addEventListener("click", function () { contentEditor(null, load); });
    view.addEventListener("click", async function (e) {
      var p = e.target.closest("[data-pg]"); if (p && !p.disabled) { st.page = +p.getAttribute("data-pg"); return load(); }
      var pick = function (a) { var b = e.target.closest("[data-" + a + "]"); return b ? AD.state.sc[+b.getAttribute("data-" + a)] : null; }, x;
      var upd = async function (id, patch, msg) { var r = await sb.from("study_content").update(patch).eq("id", id); AD.toast(r.error ? r.error.message : msg); load(); };
      if ((x = pick("e"))) contentEditor(x, load);
      else if ((x = pick("p"))) upd(x.id, { status: x.status === "published" ? "draft" : "published" }, x.status === "published" ? "Unpublished" : "Published");
      else if ((x = pick("a"))) upd(x.id, { status: "archived" }, "Archived");
      else if ((x = pick("d"))) { if (await AD.confirm("Delete this content?", "It is removed for good. Unpublish or archive it if you may need it again.", "Delete", true)) { var r = await sb.from("study_content").delete().eq("id", x.id); AD.toast(r.error ? r.error.message : "Deleted"); load(); } }
    });
    await load();
  };

  async function contentEditor(row, done) {
    var c = row || { kind: "note", subject: "", topic_id: "", title: "", body: "", status: "draft" };
    var d = AD.modal("<h3>" + (row ? "Edit content" : "New content") + '</h3><div class="row2"><div><label class="f" for="cK">Type</label><select id="cK">' + Object.keys(KINDS).map(function (k) { return '<option value="' + k + '"' + (k === c.kind ? " selected" : "") + ">" + KINDS[k] + "</option>"; }).join("") + '</select></div><div><label class="f" for="cSt">Status</label><select id="cSt">' + ["draft", "published", "archived"].map(function (x) { return "<option" + (x === c.status ? " selected" : "") + ">" + x + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="row2" id="cWhere"><div><label class="f" for="cS">Subject</label>' + subjectSelect("cS", c.subject || "", true) + '</div><div><label class="f" for="cT">Topic</label><select id="cT"><option value="">Not tied to a topic</option></select></div></div><label class="f" for="cTi">Title</label><input type="text" id="cTi" maxlength="160" value="' + esc(c.title) + '">' +
      '<label class="f" for="cB">Content</label><div class="toolbar" style="margin-bottom:6px"><button class="btn sm fit" data-ins="# " type="button">Heading</button><button class="btn sm fit" data-ins="- " type="button">Bullet</button><button class="btn sm fit" data-ins="tip: " type="button">Tip box</button><button class="btn sm fit" data-ins="x^2" type="button">Power</button><label class="btn sm fit" for="cF" style="margin:0">Upload image</label><input type="file" id="cF" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden></div>' +
      '<textarea id="cB" style="min-height:200px" placeholder="# A heading&#10;Write a paragraph. Leave a blank line between paragraphs.&#10;- a bullet&#10;tip: a short exam tip&#10;img: https://... | description of the picture">' + esc(c.body) + '</textarea><div class="card" style="margin-top:12px"><h3>Preview</h3><div class="rich" id="cV"></div></div><p class="msg" id="cM"></p><div class="acts"><button class="btn" data-close type="button">Cancel</button><button class="btn pri" id="cSave" type="button">Save</button></div>', { wide: true, sticky: true });
    async function topics() { var s = d.$("#cS").value; if (!s) { d.$("#cT").innerHTML = '<option value="">Not tied to a topic</option>'; return; } var l = await AD.topicsFor(s); d.$("#cT").innerHTML = '<option value="">Whole subject</option>' + l.map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === c.topic_id ? " selected" : "") + ">" + esc(t.title) + "</option>"; }).join(""); }
    function kind() { d.$("#cWhere").hidden = d.$("#cK").value === "announcement"; }
    function prev() { d.$("#cV").innerHTML = "<h4>" + AD.T(d.$("#cTi").value) + "</h4>" + blocksHtml(d.$("#cB").value); }
    await topics(); kind(); prev();
    d.$("#cS").addEventListener("change", function () { c.topic_id = ""; topics(); }); d.$("#cK").addEventListener("change", kind);
    d.$("#cB").addEventListener("input", prev); d.$("#cTi").addEventListener("input", prev);
    d.el.addEventListener("click", function (e) { var b = e.target.closest("[data-ins]"); if (!b) return; var ta = d.$("#cB"), pos = ta.selectionStart, v = ta.value, ins = b.getAttribute("data-ins"); var pre = pos && v.charAt(pos - 1) !== "\n" && ins.length > 1 ? "\n" : ""; ta.value = v.slice(0, pos) + pre + ins + v.slice(pos); ta.focus(); ta.selectionStart = ta.selectionEnd = pos + pre.length + ins.length; prev(); });
    d.$("#cF").addEventListener("change", async function () { var f = d.$("#cF").files[0]; if (!f) return; d.$("#cM").textContent = "Uploading..."; try { var u = await uploadImage(f); var ta = d.$("#cB"); ta.value += (ta.value && !/\n$/.test(ta.value) ? "\n" : "") + "img: " + u + " | Describe the picture\n"; d.$("#cM").textContent = ""; prev(); } catch (e) { d.$("#cM").textContent = e.message; } });
    d.$("#cSave").addEventListener("click", async function () {
      var ann = d.$("#cK").value === "announcement", title = d.$("#cTi").value.trim();
      if (!title) { d.$("#cM").textContent = "Give it a title."; return; }
      if (!ann && d.$("#cT").value && !d.$("#cS").value) { d.$("#cM").textContent = "Choose a subject."; return; }
      var data = { kind: d.$("#cK").value, status: d.$("#cSt").value, subject: ann ? null : d.$("#cS").value || null, topic_id: ann ? null : d.$("#cT").value || null, title: title, body: d.$("#cB").value };
      var r; if (row) r = await sb.from("study_content").update(data).eq("id", row.id); else { data.created_by = (await sb.auth.getUser()).data.user.id; r = await sb.from("study_content").insert(data); }
      if (r.error) { d.$("#cM").textContent = r.error.message; return; } d.close(); AD.toast("Saved"); done();
    });
  }
})();
