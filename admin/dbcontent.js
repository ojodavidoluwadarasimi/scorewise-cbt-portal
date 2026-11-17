// ScoreWise managed content. Pulls what the admin dashboard publishes (questions, topics, study notes,
// announcements, maintenance and suspension) from Supabase and merges it into the built in content.
// Built in questions are never removed. If Supabase is slow or down, the site simply uses the built in content.
(function () {
  "use strict";
  var A = window.ScoreWiseAuth, SW = window.SW;
  if (!A || !A.client || !SW) return;
  var sb = A.client, done = false;

  function ok(r) { return r && !r.error && Array.isArray(r.data) ? r.data : []; }

  // Study content is written as simple text: "# Heading", "- bullet", blank line between paragraphs.
  function blocks(title, body) {
    var out = [{ h: title }], list = null, para = [];
    function flushPara() { if (para.length) { out.push({ p: para.join(" ") }); para = []; } }
    function flushList() { if (list) { out.push({ ul: list }); list = null; } }
    String(body || "").split(/\r?\n/).forEach(function (line) {
      var t = line.trim();
      if (!t) { flushPara(); flushList(); return; }
      if (/^#{1,3}\s+/.test(t)) { flushPara(); flushList(); out.push({ h: t.replace(/^#+\s+/, "") }); return; }
      if (/^[-*]\s+/.test(t)) { flushPara(); (list = list || []).push(t.replace(/^[-*]\s+/, "")); return; }
      if (/^img:/i.test(t)) { flushPara(); flushList(); var im = t.replace(/^img:\s*/i, "").split("|"); if (/^(https:\/\/|assets\/|\/)/.test(im[0].trim())) out.push({ diagram: { src: im[0].trim(), alt: (im[1] || "Diagram").trim(), caption: (im[2] || "").trim() } }); return; }
      if (/^tip:/i.test(t)) { flushPara(); flushList(); out.push({ tip: t.replace(/^tip:\s*/i, "") }); return; }
      flushList(); para.push(t);
    });
    flushPara(); flushList();
    return out;
  }

  function apply(d) {
    var content = window.JAMB_CONTENT || {};
    // 1. Topic settings: custom topics, new names, switched off topics
    d.topics.forEach(function (tc) {
      var c = SW.content(tc.subject);
      if (!c) return;
      var t = null, i;
      for (i = 0; i < c.topics.length; i++) if (c.topics[i].id === tc.topic_id) t = c.topics[i];
      if (!t && tc.is_custom && tc.enabled && !tc.archived) {
        t = { id: tc.topic_id, title: tc.title || tc.topic_id, summary: tc.summary || "", lesson: [{ h: tc.title || tc.topic_id }, { p: tc.summary || "Notes for this topic are on the way." }], questions: [] };
        c.topics.push(t);
      }
      if (!t) return;
      if (tc.title) t.title = tc.title;
      if (tc.summary) t.summary = tc.summary;
      if (tc.sort_order != null) t._order = tc.sort_order;
      if (!tc.enabled || tc.archived) c.topics.splice(c.topics.indexOf(t), 1);
    });
    Object.keys(content).forEach(function (sid) {
      var c = content[sid];
      if (c && c.topics && c.topics.some(function (t) { return t._order != null; })) {
        c.topics = c.topics.map(function (t, i) { return { t: t, k: t._order != null ? t._order : i }; })
          .sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.t; });
      }
    });
    // 2. Published questions, added after the built in ones so existing question numbers stay the same
    d.questions.forEach(function (row) {
      var t = SW.topic(row.subject, row.topic_id);
      if (!t || !Array.isArray(row.options)) return;
      t.questions = t.questions || [];
      t.questions.push({ q: row.q, options: row.options.map(String), answer: row.answer, explanation: row.explanation || "", image: row.image_url || null,
        diff: row.difficulty === "hard" ? 2 : row.difficulty === "easy" ? 0 : 1, level: "jamb", _db: row.id });
    });
    // 3. Study content goes into the lesson of its topic
    d.study.forEach(function (s) {
      if (s.kind === "announcement") return;
      var t = s.subject && s.topic_id ? SW.topic(s.subject, s.topic_id) : null;
      if (t && Array.isArray(t.lesson)) t.lesson = t.lesson.concat(blocks(s.title, s.body));
    });
  }

  function banner(text, id) {
    try { if (sessionStorage.getItem("sw:ann:" + id)) return; } catch (e) {}
    var el = document.createElement("div");
    el.setAttribute("role", "status");
    el.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:60;max-width:560px;margin:0 auto;padding:12px 40px 12px 16px;border-radius:14px;background:var(--brand);color:var(--brand-ink);font:600 14px/1.45 var(--body);box-shadow:var(--shadow)";
    el.textContent = text;
    var x = document.createElement("button");
    x.type = "button"; x.textContent = "×"; x.setAttribute("aria-label", "Close");
    x.style.cssText = "position:absolute;right:8px;top:6px;border:0;background:none;color:inherit;font-size:22px;cursor:pointer";
    x.onclick = function () { el.remove(); try { sessionStorage.setItem("sw:ann:" + id, "1"); } catch (e) {} };
    el.appendChild(x); document.body.appendChild(el);
  }

  function lock(title, text, signOut) {
    var el = document.createElement("div");
    el.style.cssText = "position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:24px;background:var(--bg);color:var(--ink);text-align:center;font-family:var(--body)";
    var h = document.createElement("h2"), p = document.createElement("p");
    h.textContent = title; p.textContent = text; p.style.cssText = "max-width:420px;color:var(--muted)";
    var box = document.createElement("div"); box.appendChild(h); box.appendChild(p); el.appendChild(box);
    document.body.appendChild(el);
    if (signOut) { try { sb.auth.signOut(); } catch (e) {} }
  }

  async function load() {
    if (done) return; done = true;
    try {
      // Questions and study notes no longer come from a direct table read: get_exam_content() is a
      // database function that requires sign in, is rate limited, and refuses a blocked account.
      // See supabase/security_upgrade.sql.
      var res = await Promise.all([
        sb.from("topic_config").select("subject,topic_id,title,summary,enabled,archived,sort_order,is_custom").limit(1000),
        sb.rpc("get_exam_content"),
        sb.from("app_settings").select("key,value").eq("key", "maintenance")
      ]);
      var content = (res[1] && !res[1].error && res[1].data) || {};
      var d = { topics: ok(res[0]), questions: Array.isArray(content.questions) ? content.questions : [], study: Array.isArray(content.study) ? content.study : [] };
      apply(d);
      d.study.filter(function (s) { return s.kind === "announcement"; }).slice(0, 1).forEach(function (s) { banner(s.title + (s.body ? ". " + s.body : ""), s.id); });
      var m = ok(res[2])[0];
      if (m && m.value && m.value.on) lock("Back soon", m.value.message || "ScoreWise is being updated.", false);
      if ((location.hash || "").indexOf("#/exam/run") !== 0) window.dispatchEvent(new Event("hashchange"));
    } catch (e) { /* use built in content */ }
  }

  async function checkAccount(user) {
    try {
      var r = await sb.from("profiles").select("status,suspended_reason").eq("id", user.id).maybeSingle();
      if (r.data && r.data.status === "suspended") lock("Account suspended", "This account has been suspended. Please contact ScoreWise support.", true);
    } catch (e) {}
  }

  sb.auth.onAuthStateChange(function (ev, session) {
    if (!session || !session.user) return;
    setTimeout(function () { load(); checkAccount(session.user); }, 0);
  });
  A.getSession().then(function (s) { if (s && s.user) { load(); checkAccount(s.user); } }).catch(function () {});
  window.ScoreWiseDB = { apply: apply, blocks: blocks, banner: banner, lock: lock };
})();
