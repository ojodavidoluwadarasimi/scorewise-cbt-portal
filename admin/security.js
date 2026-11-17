// ScoreWise security: lightweight browser side detection and a graduated response, reporting to the
// Supabase functions in supabase/security_upgrade.sql, which hold the real, server side enforcement.
//
// Be honest about what this file can and cannot do: anything running in a visitor's own browser can
// be read, disabled or skipped by them. This file cannot block an attacker who ignores it. What it
// does is (1) nudge a careless real user with a warning, and (2) report a few signals that are
// genuinely hard to fake from inside a normal browser (navigator.webdriver, repeated failed sign ins)
// so the server side rate limiting in get_exam_content() and submit_attempt() can act on an account,
// which is the part that cannot be bypassed from the browser.
(function () {
  "use strict";
  var A = window.ScoreWiseAuth;
  if (!A || !A.client) return;
  var sb = A.client;

  function react(res) {
    if (!res) return;
    if (res.severity === "blocked") {
      if (window.ScoreWiseDB && window.ScoreWiseDB.lock) {
        window.ScoreWiseDB.lock("Account suspended", res.message || "This account has been temporarily suspended for unusual activity. Contact support if this is a mistake.", true);
      }
    } else if (res.message && window.ScoreWiseDB && window.ScoreWiseDB.banner) {
      window.ScoreWiseDB.banner(res.message, "sec-" + Date.now());
    }
  }

  function report(type, detail) {
    try {
      sb.rpc("log_security_event", { p_type: type, p_detail: detail ? String(detail).slice(0, 200) : null })
        .then(function (r) { if (r && !r.error && r.data) react(r.data); }, function () {});
    } catch (e) {}
  }

  // ---------- a real automation tool (Selenium, Playwright, Puppeteer) sets this flag by default ----------
  try { if (navigator.webdriver) report("automation_detected", "navigator.webdriver is true"); } catch (e) {}

  // ---------- many route changes in a few seconds is unusual for a person tapping through the app ----------
  var hits = [];
  window.addEventListener("hashchange", function () {
    var now = Date.now();
    hits.push(now);
    hits = hits.filter(function (t) { return now - t < 4000; });
    if (hits.length > 18) { report("rapid_navigation", hits.length + " route changes in 4 seconds"); hits = []; }
  });

  // ---------- repeated failed sign ins, reported even before there is a session to attach them to ----------
  // Self reported by the browser, so a script calling the Supabase API directly (not through this page)
  // will not trigger it. Real brute force protection against that comes from Supabase Auth itself, which
  // already rate limits sign in attempts, and can optionally require a CAPTCHA -- turn that on in the
  // Supabase dashboard under Authentication > Settings if you want it, it needs no code change here.
  var fails = 0;
  if (A && typeof A.signIn === "function") {
    var origSignIn = A.signIn;
    A.signIn = function () {
      var args = arguments;
      return origSignIn.apply(A, args).then(function (r) { fails = 0; return r; }, function (e) {
        fails++;
        if (fails >= 4) { report("login_failed", fails + " failed sign ins reported by this browser"); }
        throw e;
      });
    };
  }

  // ---------- soft deterrent only, not a security control: no copy or right click while an exam runs ----------
  function onExamRun() { return (location.hash || "").indexOf("#/exam/run") === 0; }
  document.addEventListener("contextmenu", function (e) { if (onExamRun()) e.preventDefault(); });
  document.addEventListener("copy", function (e) { if (onExamRun()) e.preventDefault(); });

  window.ScoreWiseSecurity = { report: report };
})();
