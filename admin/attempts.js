// ScoreWise: saves every finished exam (each question exactly as the student saw it, and the answer chosen)
// to Supabase, so the admin can review it later. It wraps SW.engine.saveHistory, so the exam code is untouched.
// If the network fails, the attempt waits in this browser and is sent on the next visit.
(function () {
  "use strict";
  var A = window.ScoreWiseAuth, SW = window.SW;
  if (!A || !A.client || !SW || !SW.engine || typeof SW.engine.saveHistory !== "function") return;
  var QKEY = "scorewise:attempt-queue";

  function readQ() { try { return JSON.parse(localStorage.getItem(QKEY) || "[]"); } catch (e) { return []; } }
  function writeQ(q) { try { localStorage.setItem(QKEY, JSON.stringify(q.slice(-5))); } catch (e) {} }

  function plain(v) { return v == null ? null : JSON.parse(JSON.stringify(v)); }

  function build(exam, result) {
    var answers = [], pos = 0;
    exam.subjects.forEach(function (sid) {
      (exam.items[sid] || []).forEach(function (it) {
        var q = it.q, sel = exam.answers[SW.engine.key(it)];
        pos++;
        var extra = { matrix: plain(q.matrix), diagram: plain(q.diagram), table: plain(q.table), steps: plain(q.steps), trap: q.trap || null, imageAlt: q.imageAlt || null,
          passage: it.passage || null, topicTitle: it.topicTitle || null };
        Object.keys(extra).forEach(function (k) { if (extra[k] == null || extra[k] === "") delete extra[k]; });
        answers.push({
          subject: sid, topic: it.topic, qkey: SW.engine.key(it), question_text: String(q.q == null ? "" : q.q),
          options: (q.options || []).map(String), correct_index: q.answer, selected_index: sel === undefined ? null : sel,
          explanation: q.explanation == null ? null : String(q.explanation), image: q.image || null, extra: Object.keys(extra).length ? extra : null,
          time_spent: null
        });
      });
    });
    return {
      exam_type: exam.preset || "mock", subjects: exam.subjects.slice(), duration_seconds: exam.elapsedSeconds || null,
      started_at: exam.startedAt ? new Date(exam.startedAt).toISOString() : null,
      marks: result.marks, out_of: result.outOf, by_subject: plain(result.bySubject), answers: answers,
      student_name: (window.ScoreWiseUser && window.ScoreWiseUser.name) || null
    };
  }

  async function send(payload) {
    var r = await A.client.rpc("submit_attempt", { p: payload });
    if (r.error) throw r.error;
    return r.data;
  }

  async function flush() {
    var q = readQ();
    if (!q.length) return;
    var left = [];
    for (var i = 0; i < q.length; i++) {
      try { await send(q[i]); } catch (e) {
        var m = String((e && e.message) || "");
        if (m.indexOf("suspended") === -1 && m.indexOf("bad answers") === -1) left.push(q[i]);   // keep only retryable failures
      }
    }
    writeQ(left);
  }

  var orig = SW.engine.saveHistory;
  SW.engine.saveHistory = function (exam, result) {
    orig.apply(SW.engine, arguments);
    try {
      var payload = build(exam, result);
      send(payload).catch(function () { var q = readQ(); q.push(payload); writeQ(q); });
    } catch (e) { /* never block the results screen */ }
  };

  A.client.auth.onAuthStateChange(function (ev, session) { if (session) setTimeout(flush, 1500); });
  window.ScoreWiseAttempts = { build: build, flush: flush };
})();
