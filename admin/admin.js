/* ScoreWise admin, part 1: core, theme, shell, overview, analytics, students, exam results.
   Everything the dashboard shows comes from Supabase. Only an account listed in the admins table gets any data:
   the database refuses everyone else, whatever this page does. */
(function () {
  "use strict";
  var SUPABASE_URL = "https://cpwlavvgxuozqwlsrljb.supabase.co";
  var SUPABASE_KEY = "sb_publishable_1JwwxWbsR6dpmvIVBfUSRA_2mME_VAW";
  var ADMIN_USERNAME = "ojo david oluwadarasimi";
  var ADMIN_EMAIL = "ojodavidoluwadarasimi100@gmail.com";

  var $ = function (id) { return document.getElementById(id); };
  var AD = window.AD = { views: {}, state: {} };
  AD.$ = $;
  AD.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "sw-admin-auth" } });
  var sb = AD.sb;

  // ---------- helpers ----------
  var esc = AD.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  AD.T = function (s) { return window.SW && SW.t ? SW.t(s) : esc(s); };           // question text: escaped, superscripts, no hyphens
  AD.naira = function (n) { return "₦" + Number(n || 0).toLocaleString("en-NG"); };
  AD.date = function (t, withTime) {
    if (!t) return "";
    var d = new Date(t); if (isNaN(d)) return "";
    var o = { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" };
    if (withTime) { o.hour = "2-digit"; o.minute = "2-digit"; }
    return d.toLocaleString("en-NG", o);
  };
  AD.ago = function (t) {
    var s = Math.max(0, Math.round((Date.now() - new Date(t).getTime()) / 1000));
    if (s < 10) return "just now"; if (s < 60) return s + " seconds ago";
    var m = Math.round(s / 60); if (m < 60) return m + (m === 1 ? " minute ago" : " minutes ago");
    var h = Math.round(m / 60); if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
    var d = Math.round(h / 24); return d + (d === 1 ? " day ago" : " days ago");
  };
  AD.dur = function (sec) { if (sec == null) return "Not recorded"; var m = Math.floor(sec / 60), s = sec % 60; return m + " min " + (s < 10 ? "0" : "") + s + " s"; };
  AD.subj = function (id) { return (window.SW_SUBJECTS && SW_SUBJECTS[id] && SW_SUBJECTS[id].name) || id || ""; };
  AD.safeUrl = function (u) {
    u = String(u || "");
    if (/^https:\/\//i.test(u)) return u;
    if (/^\/?assets\//.test(u)) return u.charAt(0) === "/" ? u : "/" + u;
    return "";
  };
  AD.toast = function (msg) {
    var el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); el.textContent = msg;
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 3200);
  };
  AD.rpc = async function (name, args) {
    var r = await sb.rpc(name, args || {});
    if (r.error) throw new Error(r.error.message || "Request failed");
    return r.data;
  };
  AD.errBox = function (e) { return '<div class="err" role="alert">' + esc(e && e.message ? e.message : "Something went wrong.") + " Check that supabase/admin_upgrade.sql has been run.</div>"; };

  // Lucide style icons
  var IC = {
    dash: '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 14l4-4 4 3 5-6"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    repeat: '<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    shield: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    menu: '<path d="M3 12h18"/><path d="M3 6h18"/><path d="M3 18h18"/>',
    panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', trash: '<path d="M3 6h18"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    down: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    back: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>', left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>',
    up: '<path d="M18 15l-6-6-6 6"/>', dn: '<path d="M6 9l6 6 6-6"/>', ok: '<path d="M20 6L9 17l-5-5"/>'
  };
  var I = AD.I = function (n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || "") + "</svg>"; };

  // ---------- modal, confirm, pager, table, charts ----------
  AD.modal = function (html, opt) {
    opt = opt || {};
    var m = document.createElement("div"); m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="dlg' + (opt.wide ? " wide" : "") + '">' + html + "</div>";
    $("layer").appendChild(m);
    function close() { m.remove(); document.removeEventListener("keydown", key); }
    function key(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", key);
    m.addEventListener("mousedown", function (e) { if (e.target === m && !opt.sticky) close(); });
    m.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", close); });
    var f = m.querySelector("input,select,textarea,button.pri"); if (f) f.focus();
    return { el: m, close: close, $: function (s) { return m.querySelector(s); } };
  };
  AD.confirm = function (title, text, label, danger, needReason) {
    return new Promise(function (res) {
      var d = AD.modal("<h3>" + esc(title) + '</h3><p class="muted">' + esc(text) + "</p>" +
        (needReason ? '<label class="f" for="cfR">Reason (saved in the audit log)</label><input type="text" id="cfR" maxlength="160">' : "") +
        '<p class="msg" id="cfM"></p><div class="acts"><button class="btn" data-close type="button">Cancel</button><button class="btn ' + (danger ? "bad" : "pri") + '" id="cfOk" type="button">' + esc(label || "Confirm") + "</button></div>", { sticky: true });
      var done = false;
      d.$("[data-close]").addEventListener("click", function () { if (!done) { done = true; res(null); } });
      d.$("#cfOk").addEventListener("click", function () {
        var v = needReason ? d.$("#cfR").value.trim() : true;
        if (needReason && !v) { d.$("#cfM").textContent = "Please give a reason."; return; }
        done = true; d.close(); res(v);
      });
    });
  };
  AD.pager = function (total, page, size) {
    var pages = Math.max(1, Math.ceil(total / size));
    return '<div class="pager no-print"><span class="muted small">' + total + " result" + (total === 1 ? "" : "s") + ", page " + (page + 1) + " of " + pages +
      '</span><span><button class="btn sm" data-pg="' + (page - 1) + '"' + (page <= 0 ? " disabled" : "") + ">" + I("left") + ' Previous</button> <button class="btn sm" data-pg="' + (page + 1) + '"' + (page + 1 >= pages ? " disabled" : "") + ">Next " + I("right") + "</button></span></div>";
  };
  // cols: [{h, f(row) -> html, l?}]
  AD.table = function (cols, rows, rowAttr) {
    if (!rows.length) return '<div class="empty">Nothing to show yet.</div>';
    return '<div class="tbl-wrap"><table class="t stack"><thead><tr>' + cols.map(function (c) { return "<th>" + esc(c.h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r, i) { return "<tr" + (rowAttr ? " " + rowAttr(r, i) : "") + ">" + cols.map(function (c) { return '<td data-l="' + esc(c.h) + '">' + c.f(r, i) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  };
  AD.bars = function (rows, kind) {   // rows: [{label, v, text}], v 0..100
    if (!rows.length) return '<div class="empty">No data in this period.</div>';
    return '<div class="bars">' + rows.map(function (r) {
      return '<div class="bar ' + (kind || "") + '"><span title="' + esc(r.label) + '">' + esc(r.label) + "</span><i><u style=\"width:" + Math.max(2, Math.min(100, r.v)) + '%"></u></i><span>' + esc(r.text != null ? r.text : r.v + "%") + "</span></div>";
    }).join("") + "</div>";
  };
  AD.line = function (series, title) {   // series: [{d:'YYYY-MM-DD', n}]
    if (!series || !series.length) return '<div class="empty">No data in this period.</div>';
    var map = {}; series.forEach(function (p) { map[p.d] = p.n; });
    var first = new Date(series[0].d + "T00:00:00Z"), last = new Date(series[series.length - 1].d + "T00:00:00Z");
    var pts = [], d = new Date(first), guard = 0;
    while (d <= last && guard++ < 130) { var k = d.toISOString().slice(0, 10); pts.push({ d: k, n: map[k] || 0 }); d.setUTCDate(d.getUTCDate() + 1); }
    var W = 600, H = 170, L = 30, B = 22, T = 10, max = Math.max.apply(null, pts.map(function (p) { return p.n; })) || 1;
    var x = function (i) { return L + (pts.length === 1 ? (W - L) / 2 : (i * (W - L - 8)) / (pts.length - 1)); }, y = function (v) { return T + (H - T - B) * (1 - v / max); };
    var path = pts.map(function (p, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p.n).toFixed(1); }).join(" ");
    var area = path + " L" + x(pts.length - 1).toFixed(1) + " " + (H - B) + " L" + x(0).toFixed(1) + " " + (H - B) + " Z";
    var total = pts.reduce(function (s, p) { return s + p.n; }, 0);
    return '<div class="chart"><svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(title) + ", " + total + ' in total"><line class="ax" x1="' + L + '" x2="' + W + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/><line class="ax" x1="' + L + '" x2="' + W + '" y1="' + y(max).toFixed(1) + '" y2="' + y(max).toFixed(1) + '" stroke-dasharray="3 4"/>' +
      '<text x="0" y="' + (y(max) + 4).toFixed(1) + '">' + max + '</text><text x="0" y="' + (H - B + 3) + '">0</text><path d="' + area + '" fill="var(--brand)" opacity=".12"/><path d="' + path + '" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-linejoin="round"/>' +
      pts.map(function (p, i) { return pts.length <= 45 ? '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.n).toFixed(1) + '" r="2.6" fill="var(--brand)"><title>' + p.d + ": " + p.n + "</title></circle>" : ""; }).join("") +
      '<text x="' + L + '" y="' + (H - 6) + '">' + pts[0].d.slice(5) + '</text><text x="' + W + '" y="' + (H - 6) + '" text-anchor="end">' + pts[pts.length - 1].d.slice(5) + "</text></svg></div>";
  };
  AD.csv = function (name, head, rows) {
    var q = function (v) { v = v == null ? "" : String(v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };   // also blocks spreadsheet formula injection
    var txt = [head].concat(rows).map(function (r) { return r.map(q).join(","); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + txt], { type: "text/csv;charset=utf-8" })); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  AD.debounce = function (fn, ms) { var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms || 300); }; };

  // ---------- theme: light, dark, system (same key and attribute as the student site) ----------
  var THEMES = [["light", "Light", "sun"], ["dark", "Dark", "moon"], ["system", "System", "monitor"]];
  function themePref() { try { var t = JSON.parse(localStorage.getItem("scorewise:theme")); return t === "light" || t === "dark" ? t : "system"; } catch (e) { return "system"; } }
  AD.setTheme = function (t) {
    var root = document.documentElement;
    root.classList.add("theming");
    if (t === "system") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", t);
    try { localStorage.setItem("scorewise:theme", JSON.stringify(t)); } catch (e) {}
    setTimeout(function () { root.classList.remove("theming"); }, 450);
    drawTheme();
  };
  function drawTheme() {
    var p = themePref();
    $("themeBtn").innerHTML = I(p === "dark" ? "moon" : p === "light" ? "sun" : "monitor");
    $("themeMenu").innerHTML = THEMES.map(function (t) { return '<button type="button" data-theme="' + t[0] + '" class="' + (p === t[0] ? "on" : "") + '" aria-pressed="' + (p === t[0]) + '">' + I(t[2]) + t[1] + (p === t[0] ? " " + I("ok") : "") + "</button>"; }).join("");
  }

  // ---------- shell: navigation ----------
  var NAV = [
    ["MAIN", [["overview", "Overview", "dash"], ["students", "Students", "users"], ["results", "Exam Results", "check"], ["analytics", "Analytics", "chart"]]],
    ["ACADEMIC MANAGEMENT", [["questions", "Question Bank", "book"], ["curriculum", "Curriculum & Topics", "layers"], ["study", "Study Content", "file"]]],
    ["BUSINESS MANAGEMENT", [["payments", "Payments", "card"], ["subscriptions", "Subscriptions", "repeat"]]],
    ["SYSTEM", [["logs", "Activity Logs", "activity"], ["security", "Security", "shield"], ["settings", "Settings", "cog"]]]
  ];
  function drawNav(cur) {
    $("nav").innerHTML = NAV.map(function (g) {
      return "<h6>" + esc(g[0]) + "</h6>" + g[1].map(function (n) { return '<a href="#/' + n[0] + '" class="' + (cur === n[0] ? "on" : "") + '"' + (cur === n[0] ? ' aria-current="page"' : "") + ' title="' + esc(n[1]) + '">' + I(n[2]) + "<span>" + esc(n[1]) + "</span></a>"; }).join("");
    }).join("");
  }
  function drawer(on) { $("shell").classList.toggle("drawer", on); $("scrim").classList.toggle("on", on); }
  function closeMenus() { ["themeMenu", "bellMenu", "meMenu"].forEach(function (id) { $(id).hidden = true; }); }

  // ---------- router ----------
  var token = 0, pollTimer = null;
  AD.poll = function (fn, ms) { clearInterval(pollTimer); if (fn) pollTimer = setInterval(function () { if (!document.hidden) fn(); }, ms); };
  AD.go = function (h) { location.hash = h; };
  async function route() {
    var parts = (location.hash.replace(/^#\/?/, "") || "overview").split("/");
    var name = parts[0], v = AD.views[name];
    if (!v) { name = "overview"; v = AD.views.overview; parts = ["overview"]; }
    var my = ++token;
    AD.poll(null);
    drawNav(name); drawer(false);
    var old = $("view"), view = old.cloneNode(false);      // a fresh element drops the previous page's click handlers
    old.parentNode.replaceChild(view, old);
    view.innerHTML = '<div class="loading">Loading...</div>';
    try { await v(view, parts.slice(1), function () { return my !== token; }); }
    catch (e) { if (my === token) view.innerHTML = AD.errBox(e); }
    window.scrollTo(0, 0);
  }
  AD.head = function (title, sub, actions) { return "<header><h2>" + esc(title) + "</h2>" + (actions || "") + (sub ? "<p>" + esc(sub) + "</p>" : "") + "</header>"; };
  AD.range = function (cur) {
    return '<div class="seg" role="group" aria-label="Date range">' + [[1, "Today"], [7, "7 days"], [30, "30 days"], [90, "90 days"], [0, "All time"]].map(function (r) { return '<button type="button" data-days="' + r[0] + '" class="' + (cur === r[0] ? "on" : "") + '">' + r[1] + "</button>"; }).join("") + "</div>";
  };

  // ============================================================
  // Overview and analytics
  // ============================================================
  AD.state.days = 30;
  function liveStatus(ok, n) { $("live").classList.toggle("off", !ok); $("liveTxt").textContent = ok ? "LIVE" + (n != null ? " · " + n + " online" : "") : "OFFLINE"; }
  function kpi(label, v, sub, icon, hot) { return '<div class="card kpi' + (hot ? " hot" : "") + '"><small>' + I(icon) + esc(label) + "</small><b>" + esc(v) + "</b><span>" + esc(sub) + "</span></div>"; }
  var rangeLabel = function (d) { return d === 1 ? "today (last 24 hours)" : d ? "last " + d + " days" : "all time"; };

  function chartsHtml(o, full) {
    var comp = o.starts ? Math.min(100, Math.round(100 * o.completed / o.starts)) : null;
    return '<div class="grid g2" style="margin-top:14px"><div class="card"><h3>Examination activity</h3>' + AD.line(o.attempt_series, "Exams submitted") + '</div><div class="card"><h3>Student registrations</h3>' + AD.line(o.signup_series, "New students") + "</div></div>" +
      '<div class="grid g3" style="margin-top:14px"><div class="card"><h3>Subject performance</h3><p class="muted small" style="margin:-6px 0 10px">Share of questions answered correctly</p>' +
      AD.bars((o.subject_perf || []).map(function (s) { return { label: AD.subj(s.subject), v: s.avg, text: s.avg + "%" }; }), "") + '</div><div class="card"><h3>Most attempted subjects</h3>' +
      (function () { var m = Math.max.apply(null, (o.subject_attempts || []).map(function (s) { return s.n; }).concat([1])); return AD.bars((o.subject_attempts || []).slice(0, 8).map(function (s) { return { label: AD.subj(s.subject), v: 100 * s.n / m, text: String(s.n) }; })); })() +
      '</div><div class="card"><h3>Completion and average</h3><div class="kv" style="grid-template-columns:1fr 1fr"><div><small>Exams started</small><b>' + o.starts + "</b></div><div><small>Exams submitted</small><b>" + o.completed + "</b></div><div><small>Completion rate</small><b>" + (comp == null ? "No data" : comp + "%") + "</b></div><div><small>Average score</small><b>" + o.avg_percentage + "%</b></div></div>" +
      (full ? '<p class="muted small" style="margin-top:12px">Completion rate compares exams started with exams submitted in the same period.</p>' : "") + "</div></div>";
  }
  function recentHtml(o) {
    return '<div class="grid g2" style="margin-top:14px"><div class="card"><h3>Recent examination submissions</h3>' + AD.table([
      { h: "Student", f: function (r) { return esc(r.student_name || "Student"); } },
      { h: "Subjects", f: function (r) { return esc((r.subjects || []).map(AD.subj).join(", ")); } },
      { h: "Score", f: function (r) { return r.marks + "/" + r.out_of + ' <span class="muted">(' + r.percentage + "%)</span>"; } },
      { h: "When", f: function (r) { return esc(AD.ago(r.submitted_at)); } }
    ], o.recent_attempts || [], function (r) { return 'class="click" data-go="#/results/' + r.id + '"'; }) + '</div><div class="card"><h3>Recent platform activity</h3>' + eventsHtml(o.recent_events || []) + "</div></div>";
  }
  var LABEL = { signup: "New account", login: "Logged in", exam_start: "Started exam", exam_finish: "Finished exam" };
  function eventsHtml(ev) {
    return ev.length ? ev.slice(0, 12).map(function (e) {
      return '<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line)"><span class="chip ' + (e.type === "exam_finish" ? "brand" : e.type === "signup" ? "warn" : e.type === "exam_start" ? "good" : "") + '" style="min-width:96px;text-align:center">' + esc(LABEL[e.type] || e.type) + '</span><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(e.name || "Student") + (e.detail ? ' <span class="muted">' + esc(e.detail) + "</span>" : "") + '</span><span class="muted small">' + esc(AD.ago(e.created_at)) + "</span></div>";
    }).join("") : '<div class="empty">Activity will appear here as students use the site.</div>';
  }

  AD.views.overview = async function (view, args, stale) {
    async function load(first) {
      var o = await AD.rpc("admin_overview", { p_days: AD.state.days });
      if (stale()) return;
      liveStatus(true, o.active_now); AD.state.ov = o;
      var inExam = (o.online || []).filter(function (p) { return p.status === "exam"; });
      view.innerHTML = AD.head("Overview", "Figures for " + rangeLabel(AD.state.days) + ". Live numbers refresh every 20 seconds.", AD.range(AD.state.days)) +
        '<div class="grid g4">' + kpi("Registered students", o.students, "accounts in total", "users") + kpi("Completed examinations", o.completed, rangeLabel(AD.state.days), "check") +
        kpi("Active now", o.active_now, o.in_exam_now + " taking an exam", "activity", true) + kpi("Average score", o.avg_percentage + "%", rangeLabel(AD.state.days), "chart") +
        kpi("Examination attempts", o.attempts, rangeLabel(AD.state.days), "file") + kpi("Active subscriptions", o.active_subs, "running right now", "repeat") +
        kpi("Verified payments", o.verified_payments, AD.naira(o.revenue) + " received", "card") + kpi("Registered today", o.students_today, "new students", "user") + "</div>" +
        '<div class="card" style="margin-top:14px"><h3>Live now</h3>' + ((o.online || []).length ? '<div style="display:flex;flex-wrap:wrap;gap:8px">' + o.online.map(function (p) { return '<span class="chip ' + (p.status === "exam" ? "good" : "") + '">' + esc(p.name || "Student") + (p.status === "exam" ? " · in exam" : "") + "</span>"; }).join("") + "</div>" : '<div class="muted">Nobody is on the site right now.</div>') +
        (inExam.length ? '<p class="muted small" style="margin:10px 0 0">' + inExam.length + " student" + (inExam.length === 1 ? " is" : "s are") + " taking an examination.</p>" : "") + "</div>" +
        chartsHtml(o, false) + recentHtml(o);
    }
    view.addEventListener("click", function (e) {
      var b = e.target.closest("[data-days]"); if (b) { AD.state.days = +b.getAttribute("data-days"); view.innerHTML = '<div class="loading">Loading...</div>'; load().catch(function (x) { view.innerHTML = AD.errBox(x); }); }
      var g = e.target.closest("[data-go]"); if (g) AD.go(g.getAttribute("data-go"));
    });
    await load(true);
    AD.poll(function () { load().catch(function () { liveStatus(false); }); }, 20000);
  };

  AD.views.analytics = async function (view, args, stale) {
    async function load() {
      var o = await AD.rpc("admin_overview", { p_days: AD.state.days });
      if (stale()) return;
      view.innerHTML = AD.head("Analytics", "Performance and growth for " + rangeLabel(AD.state.days) + ".", AD.range(AD.state.days)) +
        '<div class="grid g4">' + kpi("Attempts", o.attempts, rangeLabel(AD.state.days), "file") + kpi("Average score", o.avg_percentage + "%", "across all attempts", "chart") + kpi("Exams started", o.starts, "recorded starts", "activity") + kpi("Submitted", o.completed, "finished exams", "check") + "</div>" + chartsHtml(o, true);
    }
    view.addEventListener("click", function (e) { var b = e.target.closest("[data-days]"); if (b) { AD.state.days = +b.getAttribute("data-days"); load().catch(function (x) { view.innerHTML = AD.errBox(x); }); } });
    await load();
  };

  // ============================================================
  // Students
  // ============================================================
  var SIZE = 15;
  AD.views.students = async function (view, args, stale) {
    if (args[0]) return studentProfile(view, args[0], stale);
    var st = { q: "", status: "", page: 0 };
    view.innerHTML = AD.head("Students", "Search and manage every registered student.", '<button class="btn" id="stCsv" type="button">' + I("down") + " Export CSV</button>") +
      '<div class="toolbar"><div><label class="f" for="stQ">Search name or email</label><input type="search" id="stQ" placeholder="Search"></div><div><label class="f" for="stS">Status</label><select id="stS"><option value="">All students</option><option value="active">Active</option><option value="suspended">Suspended</option><option value="subscribed">With active subscription</option></select></div></div><div id="stList"></div>';
    async function load() {
      var box = $("stList"); box.innerHTML = '<div class="loading">Loading...</div>';
      try {
        var r = await AD.rpc("admin_students", { p_search: st.q, p_status: st.status, p_limit: SIZE, p_offset: st.page * SIZE });
        if (stale()) return; AD.state.stRows = r.rows;
        box.innerHTML = AD.table([
          { h: "Student", f: function (s) { return "<b>" + esc(s.full_name || "No name") + '</b><br><span class="muted small">' + esc(s.email) + "</span>"; } },
          { h: "Registered", f: function (s) { return esc(AD.date(s.created_at)); } },
          { h: "Last login", f: function (s) { return esc(s.last_login ? AD.ago(s.last_login) : "Never"); } },
          { h: "Status", f: function (s) { return '<span class="chip ' + (s.status === "active" ? "good" : "bad") + '">' + esc(s.status) + "</span>"; } },
          { h: "Exams", f: function (s) { return s.completed + "/" + s.attempts; } },
          { h: "Average", f: function (s) { return s.avg_percentage == null ? "None" : s.avg_percentage + "%"; } },
          { h: "Subscription", f: function (s) { return s.plan ? '<span class="chip brand">' + esc(s.plan) + '</span><br><span class="muted small">to ' + esc(AD.date(s.sub_expires)) + "</span>" : '<span class="muted">None</span>'; } },
          { h: "", f: function (s) { return '<button class="btn sm" data-go="#/students/' + s.id + '">' + I("eye") + " View</button>"; } }
        ], r.rows) + AD.pager(r.total, st.page, SIZE);
      } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    $("stQ").addEventListener("input", AD.debounce(function () { st.q = $("stQ").value.trim(); st.page = 0; load(); }));
    $("stS").addEventListener("change", function () { st.status = $("stS").value; st.page = 0; load(); });
    view.addEventListener("click", function (e) {
      var g = e.target.closest("[data-go]"); if (g) AD.go(g.getAttribute("data-go"));
      var p = e.target.closest("[data-pg]"); if (p && !p.disabled) { st.page = +p.getAttribute("data-pg"); load(); }
    });
    $("stCsv").addEventListener("click", async function () {
      try {
        var all = [], off = 0, r;
        do { r = await AD.rpc("admin_students", { p_search: st.q, p_status: st.status, p_limit: 100, p_offset: off }); all = all.concat(r.rows); off += 100; } while (off < r.total && off < 5000);
        AD.csv("scorewise-students.csv", ["Name", "Email", "Registered", "Last login", "Status", "Attempts", "Completed", "Average %", "Plan", "Plan expires"],
          all.map(function (s) { return [s.full_name, s.email, s.created_at, s.last_login, s.status, s.attempts, s.completed, s.avg_percentage, s.plan, s.sub_expires]; }));
      } catch (e) { AD.toast(e.message); }
    });
    await load();
  };

  async function studentProfile(view, id, stale) {
    async function load() {
      var d = await AD.rpc("admin_student_profile", { p_id: id });
      if (stale()) return;
      if (!d.profile) { view.innerHTML = AD.head("Student not found") + '<a class="btn" href="#/students">' + I("back") + " Back to students</a>"; return; }
      var p = d.profile, s = d.stats, susp = p.status === "suspended";
      var act = d.subscriptions.filter(function (x) { return x.status === "active" && new Date(x.expires_at) > new Date(); })[0];
      var secChip = p.security_blocked ? ' <span class="chip bad">Blocked by security system</span>'
        : (p.security_restricted_until && new Date(p.security_restricted_until) > new Date()) ? ' <span class="chip warn">Security restricted</span>'
        : (p.security_warnings > 0) ? ' <span class="chip warn">' + p.security_warnings + " security warning" + (p.security_warnings === 1 ? "" : "s") + "</span>" : "";
      view.innerHTML = '<a class="btn sm" href="#/students">' + I("back") + " All students</a><div style=\"height:12px\"></div>" +
        AD.head(p.full_name || "Student", p.email, '<span class="chip ' + (susp ? "bad" : "good") + '">' + esc(p.status) + "</span>" + secChip + '<button class="btn" id="spGrant" type="button">' + I("repeat") + " Grant access</button>" +
          (susp ? '<button class="btn" id="spReact" type="button">Reactivate account</button>' : '<button class="btn bad" id="spSusp" type="button">Suspend account</button>')) +
        '<div class="grid g4"><div class="card kpi"><small>Exams taken</small><b>' + s.attempts + "</b></div><div class=\"card kpi\"><small>Average score</small><b>" + s.avg + '%</b></div><div class="card kpi"><small>Best score</small><b>' + s.best + '%</b></div><div class="card kpi"><small>Subscription</small><b style="font-size:1.2rem">' + (act ? esc(act.plan_code) : "None") + "</b><span>" + (act ? "until " + esc(AD.date(act.expires_at)) : "not active") + "</span></div></div>" +
        '<div class="card" style="margin-top:14px"><h3>Account</h3><div class="kv"><div><small>Registered</small><b>' + esc(AD.date(p.created_at, true)) + "</b></div><div><small>Last login</small><b>" + esc(AD.date(p.last_login, true)) + "</b></div><div><small>Last sign in</small><b>" + esc(AD.date(p.last_sign_in, true)) + "</b></div><div><small>Sign in method</small><b>" + esc(p.provider || "email") + "</b></div><div><small>School</small><b>" + esc(p.school || "Not given") + "</b></div>" + (susp ? "<div><small>Suspension reason</small><b>" + esc(p.suspended_reason || "") + "</b></div>" : "") + "</div></div>" +
        '<div class="card" style="margin-top:14px"><h3>Examination history</h3>' + AD.table([
          { h: "Date", f: function (a) { return esc(AD.date(a.submitted_at, true)); } }, { h: "Subjects", f: function (a) { return esc((a.subjects || []).map(AD.subj).join(", ")); } },
          { h: "Score", f: function (a) { return a.marks + "/" + a.out_of + " (" + a.percentage + "%)"; } }, { h: "Right", f: function (a) { return a.correct + " / " + (a.correct + a.incorrect + a.unanswered); } }, { h: "Time", f: function (a) { return esc(AD.dur(a.duration_seconds)); } },
          { h: "", f: function (a) { return '<button class="btn sm" data-go="#/results/' + a.id + '">View details</button>'; } }], d.attempts) + "</div>" +
        '<div class="grid g2" style="margin-top:14px"><div class="card"><h3>Subject performance</h3>' + AD.bars(d.subject_perf.map(function (x) { var v = Math.round(100 * x.correct / x.total); return { label: AD.subj(x.subject), v: v, text: v + "% (" + x.correct + "/" + x.total + ")" }; })) +
        '</div><div class="card"><h3>Topic performance, weakest first</h3>' + AD.bars(d.topic_perf.slice(0, 12).map(function (x) { var v = Math.round(100 * x.correct / x.total); return { label: AD.subj(x.subject) + ": " + x.topic, v: v, text: v + "%" }; }), "bad") + "</div></div>" +
        '<div class="grid g2" style="margin-top:14px"><div class="card"><h3>Subscriptions</h3>' + AD.table([{ h: "Plan", f: function (x) { return esc(x.plan_code); } }, { h: "Status", f: function (x) { return esc(x.status); } }, { h: "Expires", f: function (x) { return esc(AD.date(x.expires_at)); } }, { h: "Note", f: function (x) { return esc(x.note || ""); } }], d.subscriptions) +
        '</div><div class="card"><h3>Payments</h3>' + AD.table([{ h: "Reference", f: function (x) { return esc(x.reference); } }, { h: "Amount", f: function (x) { return AD.naira(x.amount_ngn); } }, { h: "Status", f: function (x) { return esc(x.status) + (x.verified ? "" : " (not verified)"); } }, { h: "Date", f: function (x) { return esc(AD.date(x.created_at)); } }], d.payments) + "</div></div>" +
        '<div class="card" style="margin-top:14px"><h3>Recent activity</h3>' + eventsHtml(d.activity.map(function (e) { return { name: "", type: e.type, detail: e.detail, created_at: e.created_at }; })) + "</div>";
      view.onclick = function (e) {
        var g = e.target.closest("[data-go]"); if (g) AD.go(g.getAttribute("data-go"));
      };
      var sus = $("spSusp"), rea = $("spReact");
      if (sus) sus.onclick = async function () { var r = await AD.confirm("Suspend this account?", "The student will be signed out and cannot save new results. You can reactivate it at any time.", "Suspend", true, true); if (r) { try { await AD.rpc("admin_set_status", { p_user: id, p_status: "suspended", p_reason: r }); AD.toast("Account suspended"); load(); } catch (e) { AD.toast(e.message); } } };
      if (rea) rea.onclick = async function () { var r = await AD.confirm("Reactivate this account?", "The student will be able to use ScoreWise normally again.", "Reactivate", false, true); if (r) { try { await AD.rpc("admin_set_status", { p_user: id, p_status: "active", p_reason: r }); AD.toast("Account reactivated"); load(); } catch (e) { AD.toast(e.message); } } };
      $("spGrant").onclick = function () { AD.grantDialog(id, p.full_name || p.email, load); };
    }
    await load();
  }

  // ============================================================
  // Exam results and the question by question report
  // ============================================================
  AD.views.results = async function (view, args, stale) {
    if (args[0]) return report(view, args[0], stale);
    var f = { q: "", subject: "", type: "", from: "", to: "", min: "", max: "", status: "", page: 0 };
    var subs = Object.keys(window.SW_SUBJECTS || {});
    view.innerHTML = AD.head("Exam Results", "Every submitted examination. Open one to see exactly what the student answered.", '<button class="btn" id="rsCsv" type="button">' + I("down") + " Export CSV</button>") +
      '<div class="card" style="margin-bottom:14px"><div class="toolbar" style="margin:0"><div><label class="f" for="rQ">Student</label><input type="search" id="rQ" placeholder="Name or email"></div>' +
      '<div><label class="f" for="rS">Subject</label><select id="rS"><option value="">All subjects</option>' + subs.map(function (s) { return '<option value="' + s + '">' + esc(AD.subj(s)) + "</option>"; }).join("") + "</select></div>" +
      '<div><label class="f" for="rT">Examination type</label><select id="rT"><option value="">All types</option><option value="utme">JAMB UTME style</option><option value="post">Post UTME relaxed</option><option value="drill">Quick drill</option><option value="mock">Other</option></select></div>' +
      '<div><label class="f" for="rF">From</label><input type="date" id="rF"></div><div><label class="f" for="rTo">To</label><input type="date" id="rTo"></div>' +
      '<div><label class="f" for="rMin">Score % from</label><input type="number" id="rMin" min="0" max="100"></div><div><label class="f" for="rMax">Score % to</label><input type="number" id="rMax" min="0" max="100"></div>' +
      '<div><label class="f" for="rSt">Completion</label><select id="rSt"><option value="">Any</option><option value="completed">Completed</option></select></div></div></div><div id="rsList"></div>';
    function args2() {
      return { p_search: f.q, p_subject: f.subject, p_type: f.type, p_from: f.from ? new Date(f.from + "T00:00:00+01:00").toISOString() : null, p_to: f.to ? new Date(new Date(f.to + "T00:00:00+01:00").getTime() + 86400000).toISOString() : null,
        p_min: f.min === "" ? null : +f.min, p_max: f.max === "" ? null : +f.max, p_status: f.status, p_user: null };
    }
    var cols = [
      { h: "Student", f: function (a) { return "<b>" + esc(a.student_name || "Student") + '</b><br><span class="muted small">' + esc(a.email || "") + "</span>"; } },
      { h: "Type", f: function (a) { return esc({ utme: "JAMB UTME", post: "Post UTME", drill: "Drill" }[a.exam_type] || a.exam_type); } },
      { h: "Date", f: function (a) { return esc(AD.date(a.submitted_at, true)); } },
      { h: "Subjects", f: function (a) { return esc((a.subjects || []).map(AD.subj).join(", ")); } },
      { h: "Score", f: function (a) { return "<b>" + a.marks + "</b>/" + a.out_of + ' <span class="muted">(' + a.percentage + "%)</span>"; } },
      { h: "Right", f: function (a) { return '<span style="color:var(--good)">' + a.correct + '</span> / <span style="color:var(--bad)">' + a.incorrect + '</span> / <span class="muted">' + a.unanswered + "</span>"; } },
      { h: "Status", f: function (a) { return '<span class="chip good">' + esc(a.status) + "</span>"; } },
      { h: "Time", f: function (a) { return esc(AD.dur(a.duration_seconds)); } },
      { h: "", f: function (a) { return '<button class="btn sm pri" data-go="#/results/' + a.id + '">Check Student Results</button>'; } }
    ];
    async function load() {
      var box = $("rsList"); box.innerHTML = '<div class="loading">Loading...</div>';
      try {
        var a = args2(); a.p_limit = SIZE; a.p_offset = f.page * SIZE;
        var r = await AD.rpc("admin_attempts", a); if (stale()) return;
        box.innerHTML = '<p class="muted small" style="margin:0 0 8px">Right / wrong / unanswered shown in the Right column.</p>' + AD.table(cols, r.rows) + AD.pager(r.total, f.page, SIZE);
      } catch (e) { box.innerHTML = AD.errBox(e); }
    }
    var map = { rQ: "q", rS: "subject", rT: "type", rF: "from", rTo: "to", rMin: "min", rMax: "max", rSt: "status" };
    Object.keys(map).forEach(function (id) { $(id).addEventListener(id === "rQ" ? "input" : "change", AD.debounce(function () { f[map[id]] = $(id).value.trim(); f.page = 0; load(); }, 300)); });
    view.addEventListener("click", function (e) {
      var g = e.target.closest("[data-go]"); if (g) AD.go(g.getAttribute("data-go"));
      var p = e.target.closest("[data-pg]"); if (p && !p.disabled) { f.page = +p.getAttribute("data-pg"); load(); }
    });
    $("rsCsv").addEventListener("click", async function () {
      try {
        var all = [], off = 0, r; do { var a = args2(); a.p_limit = 100; a.p_offset = off; r = await AD.rpc("admin_attempts", a); all = all.concat(r.rows); off += 100; } while (off < r.total && off < 5000);
        AD.csv("scorewise-results.csv", ["Student", "Email", "Type", "Date", "Subjects", "Score", "Out of", "Percent", "Correct", "Incorrect", "Unanswered", "Minutes"],
          all.map(function (a) { return [a.student_name, a.email, a.exam_type, a.submitted_at, (a.subjects || []).map(AD.subj).join("; "), a.marks, a.out_of, a.percentage, a.correct, a.incorrect, a.unanswered, a.duration_seconds == null ? "" : Math.round(a.duration_seconds / 60)]; }));
      } catch (e) { AD.toast(e.message); }
    });
    await load();
  };

  // Rich parts of a question. Student supplied data is never inserted as HTML: text is escaped,
  // pictures are limited to https or this site's assets, and inline SVG is shown through <img> so scripts cannot run.
  function richHtml(a) {
    var x = a.extra || {}, out = "", u;
    if ((u = AD.safeUrl(a.image))) out += '<img src="' + esc(u) + '" alt="' + esc(x.imageAlt || "Question image") + '" loading="lazy">';
    var dg = x.diagram;
    if (dg && typeof dg === "object") {
      if (dg.src && (u = AD.safeUrl(dg.src))) out += '<img src="' + esc(u) + '" alt="' + esc(dg.alt || "Diagram") + '" loading="lazy">' + (dg.caption ? '<div class="muted small">' + AD.T(dg.caption) + "</div>" : "");
      else if (dg.svg) out += '<img src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(String(dg.svg)) + '" alt="Diagram">';
      else if (dg.type) out += '<div class="muted small">Diagram shown to the student: ' + esc(dg.type) + "</div>";
    }
    if (x.table && x.table.head) out += '<div class="tbl-wrap" style="margin:8px 0"><table class="t"><thead><tr>' + x.table.head.map(function (h) { return "<th>" + AD.T(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + (x.table.rows || []).map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + AD.T(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    if (x.matrix && Array.isArray(x.matrix)) out += '<div class="small muted">Matrix: ' + esc(JSON.stringify(x.matrix)) + "</div>";
    if (x.passage) out += '<div class="expl"><b>Passage</b><br>' + AD.T(typeof x.passage === "string" ? x.passage : x.passage.text || "") + "</div>";
    return out;
  }
  AD.richHtml = richHtml;

  function qCard(a, n) {
    var cls = a.selected_index == null ? "skip" : a.is_correct ? "right" : "wrong";
    var tag = a.selected_index == null ? '<span class="chip warn">Unanswered</span>' : a.is_correct ? '<span class="chip good">Correct</span>' : '<span class="chip bad">Incorrect</span>';
    var letters = "ABCDEF";
    return '<article class="q ' + cls + '" id="q' + n + '"><div class="meta"><b>Question ' + n + "</b>" + tag + '<span class="chip">' + esc(AD.subj(a.subject)) + "</span>" + (a.topic ? '<span class="chip">' + esc((a.extra && a.extra.topicTitle) || a.topic) + "</span>" : "") +
      '<span class="muted">Time spent: ' + (a.time_spent == null ? "Not recorded" : a.time_spent + " s") + "</span></div>" + richHtml(a) + '<div class="qt">' + AD.T(a.question_text) + "</div><ol>" +
      (a.options || []).map(function (o, i) { var c = i === a.correct_index ? "ok" : i === a.selected_index ? "no" : ""; return '<li class="' + c + '">' + AD.T(o) + (i === a.correct_index ? ' <b class="chip good">Correct answer</b>' : "") + (i === a.selected_index ? ' <b class="chip ' + (a.is_correct ? "good" : "bad") + '">Student chose ' + letters[i] + "</b>" : "") + "</li>"; }).join("") + "</ol>" +
      (a.explanation ? '<div class="expl"><b>Explanation</b><br>' + AD.T(a.explanation) + "</div>" : "") + "</article>";
  }

  async function report(view, id, stale) {
    var d = await AD.rpc("admin_attempt_detail", { p_id: id });
    if (stale()) return;
    if (!d || !d.id) { view.innerHTML = AD.head("Report not found") + '<a class="btn" href="#/results">' + I("back") + " Back</a>"; return; }
    var ans = d.answers || [], fl = { show: "all", subject: "", topic: "" };
    var topics = {}; ans.forEach(function (a) { if (a.topic) topics[a.subject + "|" + a.topic] = (AD.subj(a.subject)) + ": " + ((a.extra && a.extra.topicTitle) || a.topic); });
    var bs = d.by_subject || {};
    var subjectRows = (d.subjects || []).map(function (s) { var b = bs[s] || {}; var tot = ans.filter(function (a) { return a.subject === s; }); var c = tot.filter(function (a) { return a.is_correct; }).length; return { s: s, c: c, t: tot.length, m: tot.length ? Math.round(100 * c / tot.length) : 0 }; });
    view.innerHTML = '<div class="no-print"><a class="btn sm" href="#/results">' + I("back") + " All results</a>" + (d.user_id ? ' <a class="btn sm" href="#/students/' + d.user_id + '">' + I("user") + " Student profile</a>" : "") + '</div><div style="height:12px"></div>' +
      AD.head("Examination report", (d.student_name || "Student") + " · " + AD.date(d.submitted_at, true), '<span class="no-print"><button class="btn" id="rpCsv" type="button">' + I("down") + ' CSV</button> <button class="btn pri" id="rpPdf" type="button">' + I("print") + " Download PDF</button></span>") +
      '<div class="card"><h3>Summary</h3><div class="kv"><div><small>Student</small><b>' + esc(d.student_name || "Student") + "</b></div><div><small>Email</small><b>" + esc(d.email || "") + "</b></div><div><small>Examination ID</small><b style=\"font-size:.78rem\">" + esc(d.id) + "</b></div><div><small>Date</small><b>" + esc(AD.date(d.submitted_at)) + "</b></div>" +
      "<div><small>Start time</small><b>" + esc(d.started_at ? AD.date(d.started_at, true) : "Not recorded") + "</b></div><div><small>Submission time</small><b>" + esc(AD.date(d.submitted_at, true)) + "</b></div><div><small>Duration</small><b>" + esc(AD.dur(d.duration_seconds)) + "</b></div><div><small>Type</small><b>" + esc(d.exam_type) + "</b></div>" +
      "<div><small>Total score</small><b>" + d.marks + "</b></div><div><small>Maximum score</small><b>" + d.out_of + "</b></div><div><small>Percentage</small><b>" + d.percentage + "%</b></div><div><small>Questions</small><b>" + d.total_questions + "</b></div>" +
      '<div><small>Correct</small><b style="color:var(--good)">' + d.correct + '</b></div><div><small>Incorrect</small><b style="color:var(--bad)">' + d.incorrect + "</b></div><div><small>Unanswered</small><b>" + d.unanswered + "</b></div></div></div>" +
      '<div class="card" style="margin-top:14px"><h3>Subject breakdown</h3>' + AD.table([{ h: "Subject", f: function (r) { return esc(AD.subj(r.s)); } }, { h: "Correct", f: function (r) { return r.c + " of " + r.t; } }, { h: "Score", f: function (r) { return r.m + "/100"; } }], subjectRows) + "</div>" +
      '<div class="card no-print" style="margin-top:14px"><h3>Question review</h3><div class="toolbar"><div><label class="f" for="qfS">Show</label><select id="qfS"><option value="all">All questions</option><option value="right">Correct</option><option value="wrong">Incorrect</option><option value="skip">Unanswered</option></select></div>' +
      '<div><label class="f" for="qfJ">Subject</label><select id="qfJ"><option value="">All subjects</option>' + (d.subjects || []).map(function (s) { return '<option value="' + esc(s) + '">' + esc(AD.subj(s)) + "</option>"; }).join("") + "</select></div>" +
      '<div><label class="f" for="qfT">Topic</label><select id="qfT"><option value="">All topics</option>' + Object.keys(topics).map(function (k) { return '<option value="' + esc(k) + '">' + esc(topics[k]) + "</option>"; }).join("") + '</select></div></div><div class="palette" id="pal" aria-label="Question navigator"></div></div>' +
      '<div style="margin-top:14px" id="qList"></div>';
    function status(a) { return a.selected_index == null ? "skip" : a.is_correct ? "right" : "wrong"; }
    function visible(print) {
      return ans.map(function (a, i) { return { a: a, n: i + 1 }; }).filter(function (x) {
        if (!print) { if (fl.show !== "all" && status(x.a) !== fl.show) return false; if (fl.subject && x.a.subject !== fl.subject) return false; if (fl.topic && x.a.subject + "|" + x.a.topic !== fl.topic) return false; }
        return true;
      });
    }
    function draw() {
      var v = visible(false);
      $("pal").innerHTML = ans.map(function (a, i) { var on = v.some(function (x) { return x.n === i + 1; }); return '<button type="button" class="' + status(a) + '" data-n="' + (i + 1) + '" style="' + (on ? "" : "opacity:.28") + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + "</button>"; }).join("");
      $("qList").innerHTML = v.length ? v.map(function (x) { return qCard(x.a, x.n); }).join("") : '<div class="empty">No questions match this filter.</div>';
    }
    draw();
    ["qfS", "qfJ", "qfT"].forEach(function (k) { $(k).addEventListener("change", function () { fl.show = $("qfS").value; fl.subject = $("qfJ").value; fl.topic = $("qfT").value; draw(); }); });
    $("pal").addEventListener("click", function (e) { var b = e.target.closest("[data-n]"); if (!b) return; var el = $("q" + b.getAttribute("data-n")); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); else AD.toast("That question is hidden by the filter."); });
    $("rpPdf").addEventListener("click", function () {      // print every question, then restore the filtered view
      var keep = $("qList").innerHTML;
      $("qList").innerHTML = ans.map(function (a, i) { return qCard(a, i + 1); }).join("");
      var t = document.title; document.title = "ScoreWise report " + (d.student_name || "") + " " + AD.date(d.submitted_at);
      setTimeout(function () { window.print(); document.title = t; $("qList").innerHTML = keep; }, 60);
    });
    $("rpCsv").addEventListener("click", function () {
      AD.csv("scorewise-report-" + d.id.slice(0, 8) + ".csv", ["No", "Subject", "Topic", "Question", "Student answer", "Correct answer", "Result", "Explanation"],
        ans.map(function (a, i) { var L = function (k) { return k == null ? "" : "ABCDEF"[k] + ". " + (a.options || [])[k]; }; return [i + 1, AD.subj(a.subject), a.topic, a.question_text, a.selected_index == null ? "Unanswered" : L(a.selected_index), L(a.correct_index), a.selected_index == null ? "Unanswered" : a.is_correct ? "Correct" : "Incorrect", a.explanation]; }));
    });
  }

  // ---------- grant access dialog (used from student profile and subscriptions) ----------
  AD.grantDialog = async function (userId, who, done) {
    var plans = (await sb.from("plans").select("code,name,price_ngn,days").eq("active", true).order("price_ngn")).data || [];
    var d = AD.modal("<h3>Grant access</h3><p class=\"muted\">For " + esc(who) + ". This is recorded in the audit log under your name. It does not create a payment.</p><label class=\"f\" for=\"gP\">Plan</label><select id=\"gP\">" +
      plans.map(function (p) { return '<option value="' + esc(p.code) + '">' + esc(p.name) + " (" + AD.naira(p.price_ngn) + ", " + p.days + (p.days === 1 ? " day" : " days") + ")</option>"; }).join("") +
      '</select><label class="f" for="gR">Reason</label><input type="text" id="gR" maxlength="160" placeholder="For example: paid by bank transfer, ref 1234"><p class="msg" id="gM"></p><div class="acts"><button class="btn" data-close type="button">Cancel</button><button class="btn pri" id="gOk" type="button">Grant access</button></div>');
    d.$("#gOk").addEventListener("click", async function () {
      var why = d.$("#gR").value.trim(); if (!why) { d.$("#gM").textContent = "A reason is required."; return; }
      try { await AD.rpc("admin_grant_subscription", { p_user: userId, p_plan: d.$("#gP").value, p_note: why }); d.close(); AD.toast("Access granted"); if (done) done(); } catch (e) { d.$("#gM").textContent = e.message; }
    });
  };

  // ============================================================
  // Boot, login, header
  // ============================================================
  function show(name) { $("loginView").hidden = name !== "login"; $("shell").hidden = name !== "dash"; }
  async function isAdmin() { var r = await sb.rpc("is_admin"); return !r.error && r.data === true; }

  function boot() {
    show("dash");
    $("drawerBtn").innerHTML = I("menu"); $("miniBtn").innerHTML = I("panel"); $("bellBtn").innerHTML = I("bell"); $("meBtn").innerHTML = I("user");
    drawTheme();
    $("meMenu").innerHTML = '<div class="it"><div><b>Ojo David Oluwadarasimi</b><br><span class="muted small">Administrator</span></div></div><hr><button type="button" data-go="#/settings">' + I("cog") + ' Settings</button><button type="button" id="outBtn">' + I("out") + " Log out</button>";
    if (localStorage.getItem("sw-admin-mini") === "1") $("shell").classList.add("mini");
    window.addEventListener("hashchange", route);
    route();
    bell();
    setInterval(function () { if (!document.hidden) bell(); }, 90000);
  }
  async function bell() {
    try {
      var o = await AD.rpc("admin_overview", { p_days: 1 });
      liveStatus(true, o.active_now);
      var seen = +(localStorage.getItem("sw-admin-seen") || 0);
      var ev = (o.recent_events || []).filter(function (e) { return new Date(e.created_at).getTime() > seen && (e.type === "signup" || e.type === "exam_finish"); });
      var old = $("bellBtn").querySelector(".badge-n"); if (old) old.remove();
      if (ev.length) { var b = document.createElement("span"); b.className = "badge-n"; b.textContent = ev.length > 9 ? "9+" : ev.length; $("bellBtn").appendChild(b); }
      $("bellMenu").innerHTML = '<div class="it"><b>Notifications</b></div>' + ((o.recent_events || []).slice(0, 6).map(function (e) { return '<div class="it small">' + esc((LABEL[e.type] || e.type) + ": " + (e.name || "Student") + (e.detail ? " " + e.detail : "")) + ' <span class="muted">' + esc(AD.ago(e.created_at)) + "</span></div>"; }).join("") || '<div class="it muted small">Nothing new.</div>');
    } catch (e) { liveStatus(false); }
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var tb = t.closest("button[data-theme]"); if (tb) { AD.setTheme(tb.getAttribute("data-theme")); closeMenus(); return; }
    var g = t.closest(".menu [data-go]"); if (g) { AD.go(g.getAttribute("data-go")); closeMenus(); return; }
    var map = { themeBtn: "themeMenu", bellBtn: "bellMenu", meBtn: "meMenu" };
    var hit = Object.keys(map).filter(function (k) { return t.closest("#" + k); })[0];
    if (hit) { var m = $(map[hit]), was = m.hidden; closeMenus(); m.hidden = !was; if (hit === "bellBtn" && was) { try { localStorage.setItem("sw-admin-seen", String(Date.now())); } catch (x) {} var bd = $("bellBtn").querySelector(".badge-n"); if (bd) bd.remove(); } return; }
    if (!t.closest(".menu")) closeMenus();
    if (t.closest("#drawerBtn")) drawer(true);
    if (t.closest("#scrim")) drawer(false);
    if (t.closest("#miniBtn")) { var mini = $("shell").classList.toggle("mini"); try { localStorage.setItem("sw-admin-mini", mini ? "1" : "0"); } catch (x) {} }
    if (t.closest("#outBtn")) AD.logout();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeMenus(); drawer(false); } });
  AD.logout = function () {
    AD.poll(null);
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("sw-admin-auth") === 0) localStorage.removeItem(k); }); } catch (e) {}
    sb.auth.signOut({ scope: "local" }).catch(function () {});
    location.reload();
  };

  $("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var msg = $("loginMsg"), btn = $("loginBtn");
    var user = $("u").value.trim().replace(/\s+/g, " ").toLowerCase(), pass = $("p").value, bad = "The username or password is not correct.";
    msg.textContent = "";
    if (!user || !pass) { msg.textContent = bad; return; }
    btn.disabled = true; btn.textContent = "Signing in...";
    try {
      if (user !== ADMIN_USERNAME) throw new Error(bad);
      var r = await sb.auth.signInWithPassword({ email: ADMIN_EMAIL, password: pass });
      if (r.error) throw new Error(bad);
      if (!(await isAdmin())) { await sb.auth.signOut(); throw new Error(bad); }
      $("p").value = ""; boot();
    } catch (err) { msg.textContent = err.message === bad ? bad : "Could not sign in right now. Please try again."; }
    btn.disabled = false; btn.textContent = "Sign in";
  });

  AD.start = async function () {
    try {
      var s = await sb.auth.getSession();
      if (s.data && s.data.session && (await isAdmin())) return boot();
      if (s.data && s.data.session) await sb.auth.signOut();
    } catch (e) {}
    show("login");
  };
})();
