// ScoreWise account sync: keeps the user's profile up to date (including Google details),
// shows the welcome pop up, and reports activity for the admin dashboard.
(function () {
  "use strict";
  var A = window.ScoreWiseAuth;
  if (!A || !A.client) return;
  var sb = A.client, app = document.getElementById("app");
  var user = null, hb = null, examOn = false;
  window.ScoreWiseUser = { name: "", school: "", avatar: "", email: "", provider: "" };

  // ---------- Remember that the person just signed in, so we can welcome them ----------
  function mark() { try { sessionStorage.setItem("sw:welcome", String(Date.now())); } catch (e) {} }
  function clear() { try { sessionStorage.removeItem("sw:welcome"); } catch (e) {} }
  ["signIn", "signUp", "signInWithGoogle", "verifyOtp"].forEach(function (m) {
    var orig = A[m];
    if (typeof orig !== "function") return;
    A[m] = async function () {
      mark();
      try {
        var r = await orig.apply(A, arguments);
        if (m === "signUp" && !(r && r.session)) clear();
        return r;
      } catch (e) { clear(); throw e; }
    };
  });

  // ---------- Welcome pop up that words itself differently each time ----------
  var MSG = {
    signup: [
      "Welcome to ScoreWise, {n}. Your account is ready, so let us start building your score.",
      "Great to have you here, {n}. Pick a subject and let us get started.",
      "You are in, {n}. Your preparation starts now, one topic at a time.",
      "Hello {n}, and welcome. Everything you need to practise is ready for you.",
      "Welcome aboard, {n}. Take a mock exam when you are ready and see where you stand."
    ],
    login: [
      "Welcome back, {n}. Ready to pick up where you stopped?",
      "Good to see you again, {n}. Let us make today count.",
      "Hello again, {n}. Your next practice session is waiting.",
      "You are back, {n}. A little practice every day adds up fast.",
      "Nice to have you back, {n}. Which subject are we beating today?",
      "{g}, {n}. Let us get some practice done."
    ]
  };
  function greet() { var h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; }
  function pick(kind, name) {
    var list = MSG[kind], key = "sw:wmsg:" + kind, last = -1, i;
    try { last = parseInt(localStorage.getItem(key), 10); } catch (e) {}
    do { i = Math.floor(Math.random() * list.length); } while (list.length > 1 && i === last);
    try { localStorage.setItem(key, String(i)); } catch (e) {}
    return list[i].replace("{n}", name).replace("{g}", greet());
  }
  function popup(text) {
    var old = document.querySelector(".sw-welcome");
    if (old) old.remove();
    var el = document.createElement("div");
    el.className = "sw-welcome";
    el.setAttribute("role", "status");
    el.innerHTML = '<img src="assets/images/logo-mark.png" alt=""><p></p><button type="button" aria-label="Close">×</button><i></i>';
    el.querySelector("p").textContent = text;
    document.body.appendChild(el);
    function close() { el.classList.add("out"); setTimeout(function () { el.remove(); }, 450); }
    el.querySelector("button").addEventListener("click", close);
    setTimeout(close, 5600);
  }
  function maybeWelcome(u) {
    var t = 0;
    try { t = parseInt(sessionStorage.getItem("sw:welcome"), 10); } catch (e) {}
    if (!t) return;
    clear();
    if (Date.now() - t > 600000) return;
    var created = new Date(u.created_at).getTime(), last = new Date(u.last_sign_in_at || u.created_at).getTime();
    var isNew = Math.abs(last - created) < 30000;
    var first = (window.ScoreWiseUser.name || "there").split(" ")[0];
    popup(pick(isNew ? "signup" : "login", first));
    logEvent(isNew ? "signup" : "login");
  }

  // ---------- Profile sync (also copies Google name and picture) ----------
  async function syncProfile(u) {
    var meta = u.user_metadata || {};
    var gName = (meta.full_name || meta.name || (u.email || "").split("@")[0] || "").slice(0, 60);
    var gPic = meta.avatar_url || meta.picture || "";
    var p = { id: u.id, full_name: gName, school: "", avatar_url: gPic };
    try {
      var r = await sb.from("profiles").select("*").eq("id", u.id).maybeSingle();
      if (r.error) throw r.error;
      if (!r.data) {
        await sb.from("profiles").upsert({ id: u.id, full_name: gName, avatar_url: gPic || null });
      } else {
        p = r.data;
        var upd = { last_login: new Date().toISOString() };
        if (!p.avatar_url && gPic) { upd.avatar_url = gPic; p.avatar_url = gPic; }
        if (!p.full_name && gName) { upd.full_name = gName; p.full_name = gName; }
        await sb.from("profiles").update(upd).eq("id", u.id);
      }
    } catch (e) { /* the profiles table may not exist yet; fall back to the sign in details */ }
    window.ScoreWiseUser = {
      id: u.id,
      name: p.full_name || gName || "Student",
      school: p.school || "",
      avatar: p.avatar_url || gPic || "",
      email: u.email || "",
      provider: (u.app_metadata && u.app_metadata.provider) || "email",
      searchable: p.searchable !== false
    };
    document.dispatchEvent(new CustomEvent("sw:profile"));
  }

  // ---------- Activity for the admin dashboard ----------
  function logEvent(type, detail) {
    if (!user) return;
    try {
      sb.from("events").insert({ user_id: user.id, name: window.ScoreWiseUser.name || null, type: type, detail: detail || null }).then(function () {}, function () {});
    } catch (e) {}
  }
  function status() { return location.hash.indexOf("#/exam/run") === 0 ? "exam" : "browsing"; }
  function beat() {
    if (!user) return;
    try {
      sb.from("presence").upsert({ user_id: user.id, name: window.ScoreWiseUser.name || null, status: status(), last_seen: new Date().toISOString() }).then(function () {}, function () {});
    } catch (e) {}
  }
  function startBeat() {
    if (hb) return;
    beat();
    hb = setInterval(beat, 25000);
  }
  function stopBeat() { clearInterval(hb); hb = null; }

  window.addEventListener("hashchange", function () {
    if (location.hash.indexOf("#/exam/run") === 0) {
      if (!examOn) { examOn = true; logEvent("exam_start"); }
    } else if (location.hash !== "#/results") examOn = false;
    beat();
  });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) beat(); });
  if (app) {
    new MutationObserver(function () {
      if (!examOn) return;
      var card = app.querySelector(".score-card .score-big");
      if (!card) return;
      examOn = false;
      var span = card.querySelector("span");
      logEvent("exam_finish", card.childNodes[0].textContent.trim() + (span ? " " + span.textContent.trim() : ""));
    }).observe(app, { childList: true, subtree: true });
  }

  // ---------- Follow the signed in user ----------
  async function onUser(u) {
    if (user && user.id === u.id) { maybeWelcome(u); return; }
    user = u;
    await syncProfile(u);
    maybeWelcome(u);
    startBeat();
  }
  function onOut() { user = null; stopBeat(); }

  sb.auth.onAuthStateChange(function (ev, session) {
    setTimeout(function () { if (session && session.user) onUser(session.user); else onOut(); }, 0);
  });
  A.getSession().then(function (s) { if (s && s.user) onUser(s.user); }).catch(function () {});
})();
