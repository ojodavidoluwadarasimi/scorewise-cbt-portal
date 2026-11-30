/* ScoreWise admin, part 3: payments, subscriptions, activity logs, settings. Then it starts the dashboard. */
(function () {
  "use strict";
  var AD = window.AD, $ = AD.$, esc = AD.esc, I = AD.I, sb = AD.sb;
  var SIZE = 15;
  function paged(view, st, load) { view.addEventListener("click", function (e) { var p = e.target.closest("[data-pg]"); if (p && !p.disabled) { st.page = +p.getAttribute("data-pg"); load(); } }); }
  function kpi(l, v, s, ic) { return '<div class="card kpi"><small>' + I(ic) + esc(l) + "</small><b>" + esc(v) + "</b><span>" + esc(s) + "</span></div>"; }
  var SCHIP = { success: "good", pending: "warn", failed: "bad", active: "good", expired: "", revoked: "bad" };
  function chip(s) { return '<span class="chip ' + (SCHIP[s] || "") + '">' + esc(s) + "</span>"; }

  // ---------- Payments ----------
  AD.views.payments = async function (view, args, stale) {
    var st = { q: "", status: "", page: 0 };
    var o = await AD.rpc("admin_overview", { p_days: 0 }); if (stale()) return;
    view.innerHTML = AD.head("Payments", "Payments are confirmed by the payment backend, never by the browser.", '<button class="btn" id="pyCsv" type="button">' + I("down") + " Export CSV</button>") +
      '<div class="card" style="margin-bottom:14px"><b>Payments are collected through Paystack.</b> <span class="muted">Records appear here only after Paystack\'s webhook confirms a payment with your payment server. Nothing on this page, and no administrator, can create or edit a payment. Keep your Paystack secret key on the server (your Render service), never in website files.</span></div>' +
      '<div class="grid g4">' + kpi("Total revenue", AD.naira(o.revenue), "verified payments only", "card") + kpi("Received today", AD.naira(o.revenue_today), "", "card") + kpi("Received this month", AD.naira(o.revenue_month), "", "card") + kpi("Verified payments", o.verified_payments, "successful transactions", "check") + "</div>" +
      '<div class="grid g3" style="margin-top:14px">' + kpi("Successful", o.verified_payments, "verified", "check") + kpi("Failed", o.pay_failed, "", "x") + kpi("Pending", o.pay_pending, "waiting for confirmation", "activity") + "</div>" +
      '<div class="toolbar" style="margin-top:18px"><div><label class="f" for="pyQ">Search</label><input type="search" id="pyQ" placeholder="Name, email or reference"></div><div><label class="f" for="pyS">Status</label><select id="pyS"><option value="">Any</option><option>success</option><option>pending</option><option>failed</option></select></div></div><div id="pyList"></div>';
    var cols = [{ h: "Student", f: function (p) { return "<b>" + esc(p.full_name || "Student") + '</b><br><span class="muted small">' + esc(p.email || "") + "</span>"; } }, { h: "Reference", f: function (p) { return esc(p.reference); } }, { h: "Provider", f: function (p) { return esc(p.provider); } },
      { h: "Amount", f: function (p) { return AD.naira(p.amount_ngn); } }, { h: "Status", f: function (p) { return chip(p.status) + (p.status === "success" && !p.verified ? ' <span class="chip warn">not verified</span>' : ""); } }, { h: "Plan", f: function (p) { return esc(p.plan_code || ""); } }, { h: "Date", f: function (p) { return esc(AD.date(p.created_at, true)); } }];
    async function load() {
      var box = $("pyList"); box.innerHTML = '<div class="loading">Loading...</div>';
      try { var r = await AD.rpc("admin_payments", { p_search: st.q, p_status: st.status, p_limit: SIZE, p_offset: st.page * SIZE }); if (stale()) return; box.innerHTML = AD.table(cols, r.rows) + AD.pager(r.total, st.page, SIZE); } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    $("pyQ").addEventListener("input", AD.debounce(function () { st.q = $("pyQ").value.trim(); st.page = 0; load(); })); $("pyS").addEventListener("change", function () { st.status = $("pyS").value; st.page = 0; load(); }); paged(view, st, load);
    $("pyCsv").addEventListener("click", async function () { try { var all = [], off = 0, r; do { r = await AD.rpc("admin_payments", { p_search: st.q, p_status: st.status, p_limit: 100, p_offset: off }); all = all.concat(r.rows); off += 100; } while (off < r.total && off < 5000); AD.csv("scorewise-payments.csv", ["Student", "Email", "Reference", "Provider", "Amount NGN", "Status", "Verified", "Plan", "Date"], all.map(function (p) { return [p.full_name, p.email, p.reference, p.provider, p.amount_ngn, p.status, p.verified, p.plan_code, p.created_at]; })); } catch (e) { AD.toast(e.message); } });
    await load();
  };

  // ---------- Subscriptions ----------
  AD.views.subscriptions = async function (view, args, stale) {
    var st = { q: "", status: "", plan: "", page: 0 }, rows = [];
    var plans = (await sb.from("plans").select("code,name,price_ngn,days")).data || []; if (stale()) return;
    view.innerHTML = AD.head("Subscriptions", "Plans: " + plans.map(function (p) { return p.name + " " + AD.naira(p.price_ngn); }).join(", ") + ". A paid plan is activated by a verified payment. Manual changes are logged.", '<button class="btn pri" id="sbNew" type="button">' + I("plus") + " Grant access</button>") +
      '<div class="toolbar"><div><label class="f" for="sbQ">Search</label><input type="search" id="sbQ" placeholder="Name or email"></div><div><label class="f" for="sbP">Plan</label><select id="sbP"><option value="">All plans</option>' + plans.map(function (p) { return '<option value="' + esc(p.code) + '">' + esc(p.name) + "</option>"; }).join("") + '</select></div><div><label class="f" for="sbS">Status</label><select id="sbS"><option value="">Any</option><option>active</option><option>expired</option><option>pending</option><option>revoked</option></select></div></div><div id="sbList"></div>';
    async function load() {
      var box = $("sbList"); box.innerHTML = '<div class="loading">Loading...</div>';
      try {
        var r = await AD.rpc("admin_subscriptions", { p_search: st.q, p_status: st.status, p_plan: st.plan, p_limit: SIZE, p_offset: st.page * SIZE }); if (stale()) return; rows = r.rows;
        box.innerHTML = AD.table([{ h: "Student", f: function (s) { return '<a href="#/students/' + s.user_id + '"><b>' + esc(s.full_name || "Student") + '</b></a><br><span class="muted small">' + esc(s.email) + "</span>"; } }, { h: "Plan", f: function (s) { return esc(s.plan_code); } }, { h: "Status", f: function (s) { return chip(s.status); } },
          { h: "Activated", f: function (s) { return esc(AD.date(s.starts_at)); } }, { h: "Expires", f: function (s) { return esc(AD.date(s.expires_at)); } }, { h: "Source", f: function (s) { return s.payment_id ? "Payment" : s.manual ? '<span class="chip brand">Manual</span>' : "None"; } }, { h: "Note", f: function (s) { return '<span class="small">' + esc(s.note || "") + "</span>"; } },
          { h: "", f: function (s, i) { return s.status === "active" || s.status === "pending" ? '<button class="btn sm bad" data-rv="' + i + '">Revoke</button>' : ""; } }], r.rows) + AD.pager(r.total, st.page, SIZE);
      } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    $("sbQ").addEventListener("input", AD.debounce(function () { st.q = $("sbQ").value.trim(); st.page = 0; load(); })); $("sbP").addEventListener("change", function () { st.plan = $("sbP").value; st.page = 0; load(); }); $("sbS").addEventListener("change", function () { st.status = $("sbS").value; st.page = 0; load(); }); paged(view, st, load);
    view.addEventListener("click", async function (e) { var b = e.target.closest("[data-rv]"); if (!b) return; var s = rows[+b.getAttribute("data-rv")]; var why = await AD.confirm("Revoke this access?", "The student loses access to the " + s.plan_code + " plan now.", "Revoke", true, true); if (why) { try { await AD.rpc("admin_revoke_subscription", { p_id: s.id, p_reason: why }); AD.toast("Access revoked"); load(); } catch (x) { AD.toast(x.message); } } });
    $("sbNew").addEventListener("click", function () {
      var d = AD.modal('<h3>Grant access</h3><label class="f" for="pkQ">Find the student</label><input type="search" id="pkQ" placeholder="Name or email"><div id="pkL" class="muted small" style="margin-top:8px">Type at least two letters.</div><div class="acts"><button class="btn" data-close type="button">Cancel</button></div>');
      d.$("#pkQ").addEventListener("input", AD.debounce(async function () {
        var q = d.$("#pkQ").value.trim(); if (q.length < 2) return;
        try { var r = await AD.rpc("admin_students", { p_search: q, p_status: "", p_limit: 6, p_offset: 0 }); d.$("#pkL").innerHTML = r.rows.length ? r.rows.map(function (s) { return '<button class="btn" style="width:100%;justify-content:space-between;margin-top:6px" data-u="' + s.id + '" data-n="' + esc(s.full_name || s.email) + '" type="button"><b>' + esc(s.full_name || "No name") + '</b><span class="muted small">' + esc(s.email) + "</span></button>"; }).join("") : "No student found."; } catch (e) { d.$("#pkL").textContent = e.message; }
      }));
      d.el.addEventListener("click", function (e) { var b = e.target.closest("[data-u]"); if (!b) return; d.close(); AD.grantDialog(b.getAttribute("data-u"), b.getAttribute("data-n"), load); });
    });
    await load();
  };

  // ---------- Activity logs ----------
  var KIND = { signup: "Student registered", login: "Student logged in", exam_start: "Exam started", exam_finish: "Exam submitted", suspend_account: "Account suspended", reactivate_account: "Account reactivated", grant_subscription: "Access granted", revoke_subscription: "Access revoked", insert: "Created", update: "Edited", delete: "Deleted" };
  AD.views.logs = async function (view, args, stale) {
    var st = { q: "", kind: "", page: 0 };
    view.innerHTML = AD.head("Activity Logs", "Student activity and every administrator action. Passwords, tokens and payment secrets are never recorded.", '<button class="btn" id="lgCsv" type="button">' + I("down") + " Export CSV</button>") +
      '<div class="toolbar"><div><label class="f" for="lgQ">Search</label><input type="search" id="lgQ" placeholder="Name or description"></div><div><label class="f" for="lgK">Event</label><select id="lgK"><option value="">All events</option>' + Object.keys(KIND).map(function (k) { return '<option value="' + k + '">' + KIND[k] + "</option>"; }).join("") + '</select></div></div><div id="lgList"></div>';
    var cols = [{ h: "When", f: function (l) { return esc(AD.date(l.created_at, true)); } }, { h: "Event", f: function (l) { return '<span class="chip ' + (/^(e)/.test(l.id) ? "" : "brand") + '">' + esc(KIND[l.kind] || l.kind) + "</span>"; } }, { h: "Who", f: function (l) { return esc(l.who); } }, { h: "Description", f: function (l) { return esc(l.detail); } }, { h: "Record", f: function (l) { return '<span class="muted small">' + esc(l.target || "") + "</span>"; } }];
    async function load() {
      var box = $("lgList"); box.innerHTML = '<div class="loading">Loading...</div>';
      try { var r = await AD.rpc("admin_activity", { p_search: st.q, p_kind: st.kind, p_limit: 25, p_offset: st.page * 25 }); if (stale()) return; box.innerHTML = AD.table(cols, r.rows) + AD.pager(r.total, st.page, 25); } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    $("lgQ").addEventListener("input", AD.debounce(function () { st.q = $("lgQ").value.trim(); st.page = 0; load(); })); $("lgK").addEventListener("change", function () { st.kind = $("lgK").value; st.page = 0; load(); }); paged(view, st, load);
    $("lgCsv").addEventListener("click", async function () { try { var all = [], off = 0, r; do { r = await AD.rpc("admin_activity", { p_search: st.q, p_kind: st.kind, p_limit: 100, p_offset: off }); all = all.concat(r.rows); off += 100; } while (off < r.total && off < 5000); AD.csv("scorewise-activity.csv", ["When", "Event", "Who", "Description", "Record"], all.map(function (l) { return [l.created_at, KIND[l.kind] || l.kind, l.who, l.detail, l.target]; })); } catch (e) { AD.toast(e.message); } });
    await load();
  };

  // ---------- Settings ----------
  AD.views.settings = async function (view, args, stale) {
    var set = {}; ((await sb.from("app_settings").select("key,value")).data || []).forEach(function (r) { set[r.key] = r.value; }); if (stale()) return;
    var mt = set.maintenance || { on: false, message: "" }, ex = set.exam || { min_topic_questions: 5 };
    var user = (await sb.auth.getUser()).data.user || {};
    var theme = "system"; try { var t = JSON.parse(localStorage.getItem("scorewise:theme")); if (t === "light" || t === "dark") theme = t; } catch (e) {}
    view.innerHTML = AD.head("Settings", "Account, platform, security and data.") +
      '<div class="grid g2"><div class="card"><h3>Administrator account</h3><div class="kv" style="margin-bottom:12px"><div><small>Name</small><b>Ojo David Oluwadarasimi</b></div><div><small>Role</small><b>Owner, full access</b></div><div><small>Sign in email</small><b>' + esc(user.email || "") + "</b></div></div>" +
      '<label class="f" for="sP1">New password</label><input type="password" id="sP1" autocomplete="new-password" minlength="8"><label class="f" for="sP2">Repeat new password</label><input type="password" id="sP2" autocomplete="new-password"><p class="msg" id="sPM"></p><button class="btn pri" id="sPw" type="button">Change password</button> <button class="btn" id="sOthers" type="button">Sign out other devices</button></div>' +
      '<div class="card"><h3>Appearance</h3><p class="muted small" style="margin-top:-6px">Shared with the student site on this device.</p><div class="seg" id="sTh">' + ["light", "dark", "system"].map(function (x) { return '<button type="button" data-theme="' + x + '" class="' + (theme === x ? "on" : "") + '">' + x[0].toUpperCase() + x.slice(1) + "</button>"; }).join("") + "</div></div>" +
      '<div class="card"><h3>Platform</h3><label class="f" style="display:flex;gap:10px;align-items:center;margin-top:0"><input type="checkbox" id="sMt" ' + (mt.on ? "checked" : "") + ' style="width:auto;min-height:0"> Maintenance mode (students see a notice and cannot use the site)</label><label class="f" for="sMm">Maintenance message</label><input type="text" id="sMm" maxlength="200" value="' + esc(mt.message || "") + '">' +
      '<label class="f" for="sMq">Minimum questions per topic before coverage counts as good</label><input type="number" id="sMq" min="1" max="200" value="' + esc(ex.min_topic_questions) + '"><p class="msg" id="sSM"></p><button class="btn pri" id="sSave" type="button">Save platform settings</button></div>' +
      '<div class="card"><h3>Security</h3><ul style="margin:0;padding-left:20px" class="muted"><li>Only accounts listed in the admins table can read admin data. The database checks this on every request.</li><li>To add or remove an administrator, edit the admins table in Supabase. There is a single owner role today.</li><li>Suspending, revoking, deleting and maintenance changes ask for confirmation and are written to the audit log.</li><li>Examination records cannot be edited or deleted from the browser.</li></ul><p style="margin-top:12px"><a class="btn sm" href="#/logs">' + I("activity") + " Open audit log</a></p></div></div>" +
      '<div class="card" style="margin-top:14px"><h3>Data management</h3><p class="muted small" style="margin-top:-6px">Export records as CSV. Open the matching page, then use its Export CSV button for filtered data.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="#/students">' + I("down") + ' Students</a><a class="btn" href="#/results">' + I("down") + ' Exam results</a><a class="btn" href="#/payments">' + I("down") + ' Payments</a><a class="btn" href="#/logs">' + I("down") + " Activity</a></div>" +
      '<h4 style="margin-top:16px">Database backup</h4><p class="muted small">Supabase keeps automatic daily backups on paid plans. On the free plan, take your own backup regularly: in Supabase, open Project Settings, then Database, then Backups, or run <code>pg_dump</code> with the connection string from Database settings. Keep the file somewhere private. This dashboard cannot make a full backup by itself.</p></div>';
    $("sTh").addEventListener("click", function (e) { var b = e.target.closest("button[data-theme]"); if (b) { $("sTh").querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); }); } });
    $("sPw").addEventListener("click", async function () {
      var a = $("sP1").value, b = $("sP2").value, m = $("sPM"); m.className = "msg"; m.textContent = "";
      if (a.length < 8) { m.textContent = "Use at least 8 characters."; return; } if (a !== b) { m.textContent = "The two passwords do not match."; return; }
      var r = await sb.auth.updateUser({ password: a }); if (r.error) { m.textContent = r.error.message; return; }
      m.className = "msg ok"; m.textContent = "Password changed."; $("sP1").value = $("sP2").value = "";
    });
    $("sOthers").addEventListener("click", async function () { if (!(await AD.confirm("Sign out other devices?", "Every other signed in browser for this admin account will be signed out.", "Sign out others", true))) return; var r = await sb.auth.signOut({ scope: "others" }); AD.toast(r.error ? r.error.message : "Other devices signed out"); });
    $("sSave").addEventListener("click", async function () {
      var on = $("sMt").checked, m = $("sSM"); m.className = "msg"; m.textContent = "";
      if (on !== !!mt.on && !(await AD.confirm(on ? "Turn on maintenance mode?" : "Turn off maintenance mode?", on ? "Students will see the notice and cannot use ScoreWise until you turn it off." : "Students can use ScoreWise again.", "Confirm", on))) return;
      var q = parseInt($("sMq").value, 10); if (!(q >= 1 && q <= 200)) { m.textContent = "Enter a number from 1 to 200."; return; }
      var r1 = await sb.from("app_settings").upsert({ key: "maintenance", value: { on: on, message: $("sMm").value.trim() || "ScoreWise is being updated. Please come back shortly." } });
      var r2 = await sb.from("app_settings").upsert({ key: "exam", value: { min_topic_questions: q } });
      if (r1.error || r2.error) { m.textContent = (r1.error || r2.error).message; return; }
      mt.on = on; m.className = "msg ok"; m.textContent = "Saved.";
    });
  };
  
  // ---------- Security ----------
  var SEVCHIP = { info: "", warning: "warn", restricted: "warn", blocked: "bad" };
  AD.views.security = async function (view, args, stale) {
    var st = { q: "", severity: "", page: 0 };
    var o = await AD.rpc("admin_security_overview");
    if (stale()) return;
    view.innerHTML = AD.head("Security", "Automatic monitoring of the question bank, study notes and student accounts. The real enforcement happens in the database, not in the browser.") +
      '<div class="grid g4">' +
        kpi("Blocked accounts", o.blocked, "suspended automatically", "x") +
        kpi("Restricted right now", o.restricted, "slowed down, being watched", "activity") +
        kpi("Warnings today", o.warnings_today, "", "bell") +
        kpi("Events today", o.events_today, "all signals recorded", "file") +
      "</div>" +
      '<div class="card" style="margin-top:14px"><h3>Events, last 7 days</h3>' +
        (o.by_type && o.by_type.length ? AD.bars((function () {
          var m = Math.max.apply(null, o.by_type.map(function (x) { return x.n; }).concat([1]));
          return o.by_type.map(function (x) { return { label: x.type, v: Math.round(100 * x.n / m), text: String(x.n) }; });
        })()) : '<div class="empty">No security events recorded in this period.</div>') + "</div>" +
      '<div class="card" style="margin-top:14px"><h3>Flagged and blocked accounts</h3><p class="muted small" style="margin-top:-6px;margin-bottom:10px">Reactivate a blocked account from its student profile page; that also clears these flags and lets them straight back in.</p><div id="secFlag"><div class="loading">Loading...</div></div></div>' +
      '<div class="card" style="margin-top:14px"><h3>Recent security events</h3>' +
        '<div class="toolbar" style="margin-bottom:10px"><div><label class="f" for="seQ">Search</label><input type="search" id="seQ" placeholder="Name, email or event"></div>' +
        '<div><label class="f" for="seS">Severity</label><select id="seS"><option value="">Any</option><option value="info">Info</option><option value="warning">Warning</option><option value="restricted">Restricted</option><option value="blocked">Blocked</option></select></div></div>' +
        '<div id="seList"></div></div>';

    (async function () {
      try {
        var f = await AD.rpc("admin_flagged_accounts", { p_limit: 20, p_offset: 0 });
        if (stale()) return;
        $("secFlag").innerHTML = f.rows.length ? AD.table([
          { h: "Student", f: function (a) { return '<a href="#/students/' + a.user_id + '"><b>' + esc(a.full_name || "Student") + '</b></a><br><span class="muted small">' + esc(a.email) + "</span>"; } },
          { h: "Status", f: function (a) { return a.blocked ? '<span class="chip bad">Blocked</span>' : (a.restricted_until && new Date(a.restricted_until) > new Date()) ? '<span class="chip warn">Restricted</span>' : '<span class="chip">Warned</span>'; } },
          { h: "Warnings", f: function (a) { return String(a.warning_count); } },
          { h: "Restrictions", f: function (a) { return String(a.restrict_count); } },
          { h: "Reason", f: function (a) { return esc(a.blocked_reason || ""); } },
          { h: "Last activity", f: function (a) { return esc(AD.ago(a.last_event_at || a.updated_at)); } }
        ], f.rows) : '<div class="empty">No account has been flagged.</div>';
      } catch (e) { $("secFlag").innerHTML = AD.errBox(e); }
    })();

    async function load() {
      var box = $("seList"); box.innerHTML = '<div class="loading">Loading...</div>';
      try {
        var r = await AD.rpc("admin_security_events", { p_search: st.q, p_severity: st.severity, p_limit: 25, p_offset: st.page * 25 });
        if (stale()) return;
        box.innerHTML = AD.table([
          { h: "When", f: function (e) { return esc(AD.date(e.created_at, true)); } },
          { h: "Severity", f: function (e) { return '<span class="chip ' + (SEVCHIP[e.severity] || "") + '">' + esc(e.severity) + "</span>"; } },
          { h: "Event", f: function (e) { return esc(e.event_type); } },
          { h: "Who", f: function (e) { return esc(e.who); } },
          { h: "Detail", f: function (e) { return esc(e.detail || ""); } }
        ], r.rows) + AD.pager(r.total, st.page, 25);
      } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    $("seQ").addEventListener("input", AD.debounce(function () { st.q = $("seQ").value.trim(); st.page = 0; load(); }));
    $("seS").addEventListener("change", function () { st.severity = $("seS").value; st.page = 0; load(); });
    paged(view, st, load);
    await load();
  };

  AD.start();
})();
            
