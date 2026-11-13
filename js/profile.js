// ScoreWise profile page, student search, and the updated Terms page.
// These pages are drawn here, so the main app.js does not need to change.
(function () {
  "use strict";
  var app = document.getElementById("app");
  if (!app) return;
  var A = window.ScoreWiseAuth, sb = A && A.client;
  var CONTACT_EMAIL = "ojodavidoluwadarasimi100@gmail.com";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function me() { return window.ScoreWiseUser || {}; }
  function initials(name) {
    var p = String(name || "?").trim().split(/\s+/);
    return ((p[0] || "?").charAt(0) + (p.length > 1 ? p[p.length - 1].charAt(0) : "")).toUpperCase();
  }
  function avatar(url, name, cls) {
    cls = cls || "";
    if (url) return '<img class="sw-avatar ' + cls + '" referrerpolicy="no-referrer" src="' + esc(url) + '" alt="">';
    return '<span class="sw-avatar sw-avatar-init ' + cls + '" aria-hidden="true">' + esc(initials(name)) + "</span>";
  }
  function route() { return (location.hash || "#/").replace(/^#\/?/, "").split("/")[0]; }
  function show(html, key) {
    app.innerHTML = '<div data-sw-page="' + key + '">' + html + "</div>";
    window.scrollTo(0, 0);
    if (window.SWFX) window.SWFX.enter();
  }
  function tabs(active) {
    return '<div class="sw-tabs" role="tablist"><a href="#/profile" role="tab" aria-selected="' + (active === "profile") + '">My profile</a><a href="#/people" role="tab" aria-selected="' + (active === "people") + '">Find students</a></div>';
  }

  // ---------- My profile ----------
  var pending = null; // new picture chosen but not saved yet ("" means removed)
  var flash = "";
  var editing = null; // null = decide on first draw, then true or false
  var PENCIL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  var adminFor = { id: "", yes: false };
  function checkAdmin(id, cb) {
    if (adminFor.id === id) return cb(adminFor.yes);
    sb.rpc("is_admin").then(function (r) { adminFor = { id: id, yes: !!(r && r.data === true) }; cb(adminFor.yes); }, function () { cb(false); });
  }
  function renderProfile() {
    var u = me();
    if (!sb || !u.id) {
      return show('<div class="section"><div class="section-head"><div class="eyebrow">Account</div><h1>Your profile</h1></div><div class="card"><p class="muted">Your profile is loading. If it does not appear in a moment, please log in again.</p></div></div>', "profile");
    }
    if (editing === null) editing = !u.school; // first visit with nothing filled in opens straight to editing
    var head = '<div class="section"><div class="section-head"><div class="eyebrow">Account</div><h1>Your profile</h1><p class="lead">' +
      (editing ? "Add your picture, name and school. Other students can find you by your name." : "This is how other students see you.") + '</p></div>' + tabs("profile");

    if (!editing) {
      show(head + '<div class="card sw-prof-card sw-view">' +
        '<button type="button" class="sw-edit" id="swEdit" aria-label="Edit profile" title="Edit profile">' + PENCIL + '</button>' +
        '<div class="sw-view-top">' + avatar(u.avatar, u.name, "sw-avatar-xl") + '<h2>' + esc(u.name || "Student") + '</h2><span class="sw-badge" id="swAdminTag" hidden>Admin</span></div>' +
        '<dl class="sw-facts"><div><dt>School</dt><dd>' + esc(u.school || "Not added yet") + '</dd></div>' +
        '<div><dt>Email address</dt><dd>' + esc(u.email) + '</dd><p class="muted sw-small">Only you can see your email address.</p></div>' +
        '<div><dt>Find me by name</dt><dd>' + (u.searchable !== false ? "Yes, other students can find me" : "No, I am hidden from search") + '</dd></div></dl>' +
        '<p class="sw-msg ok" id="swMsg" role="status">' + esc(flash) + '</p></div></div>', "profile");
      flash = "";
      checkAdmin(u.id, function (yes) { var t = document.getElementById("swAdminTag"); if (t) t.hidden = !yes; });
      document.getElementById("swEdit").addEventListener("click", function () { editing = true; pending = null; renderProfile(); });
      return;
    }

    var pic = pending !== null ? pending : u.avatar;
    show(head +
      '<div class="card sw-prof-card"><div class="sw-prof-top"><div id="swPic">' + avatar(pic, u.name, "sw-avatar-xl") + '</div>' +
      '<div class="sw-prof-actions"><label class="btn btn-soft sw-file">Change picture<input id="swFile" type="file" accept="image/*" hidden></label>' +
      '<button type="button" class="sw-link" id="swRemove">Remove picture</button></div></div>' +
      (u.provider === "google" ? '<p class="sw-note">You signed in with Google, so your Google name and picture were added for you. You can change them here.</p>' : "") +
      '<form id="swProfForm" novalidate>' +
      '<div class="field"><label for="swName">Full name</label><input id="swName" type="text" maxlength="60" autocomplete="name" value="' + esc(u.name) + '"></div>' +
      '<div class="field"><label for="swSchool">School</label><input id="swSchool" type="text" maxlength="80" placeholder="For example, University of Ibadan" value="' + esc(u.school) + '"></div>' +
      '<div class="field"><label for="swEmail">Email address</label><input id="swEmail" type="email" value="' + esc(u.email) + '" disabled><p class="muted sw-small">Only you can see your email address.</p></div>' +
      '<label class="sw-check"><input type="checkbox" id="swSearchable"' + (u.searchable !== false ? " checked" : "") + '><span>Let other students find me by name</span></label>' +
      '<p class="sw-msg" id="swMsg" role="status"></p>' +
      '<div class="sw-btns"><button class="btn btn-primary" id="swSave" type="submit">Save profile</button>' +
      (u.school ? '<button class="btn btn-soft" id="swCancel" type="button">Cancel</button>' : "") + '</div></form></div></div>', "profile");

    var file = document.getElementById("swFile"), picBox = document.getElementById("swPic"), msg = document.getElementById("swMsg");
    function setMsg(t, ok) { msg.textContent = t; msg.className = "sw-msg" + (ok ? " ok" : ""); }
    var cancel = document.getElementById("swCancel");
    if (cancel) cancel.addEventListener("click", function () { editing = false; pending = null; renderProfile(); });
    file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      if (!f) return;
      if (!/^image\//.test(f.type)) return setMsg("Please choose an image file.");
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var s = Math.min(im.width, im.height), cv = document.createElement("canvas");
          cv.width = cv.height = 192;
          cv.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 192, 192);
          pending = cv.toDataURL("image/jpeg", 0.82);
          picBox.innerHTML = avatar(pending, document.getElementById("swName").value, "sw-avatar-xl");
          setMsg("Picture ready. Tap Save profile to keep it.", true);
        };
        im.onerror = function () { setMsg("That picture could not be read. Try another one."); };
        im.src = fr.result;
      };
      fr.readAsDataURL(f);
    });
    document.getElementById("swRemove").addEventListener("click", function () {
      pending = "";
      picBox.innerHTML = avatar("", document.getElementById("swName").value, "sw-avatar-xl");
      setMsg("Picture removed. Tap Save profile to keep this.", true);
    });
    document.getElementById("swProfForm").addEventListener("submit", async function (e) {
      e.preventDefault();
      var name = document.getElementById("swName").value.trim(), school = document.getElementById("swSchool").value.trim();
      if (!name) return setMsg("Please enter your name.");
      var save = document.getElementById("swSave");
      save.disabled = true; save.textContent = "Saving...";
      var row = { id: u.id, full_name: name.slice(0, 60), school: school.slice(0, 80) || null, searchable: document.getElementById("swSearchable").checked };
      if (pending !== null) row.avatar_url = pending || null;
      try {
        var r = await sb.from("profiles").upsert(row);
        if (r.error) throw r.error;
        var cur = me();
        window.ScoreWiseUser = Object.assign({}, cur, { name: row.full_name, school: row.school || "", searchable: row.searchable, avatar: pending !== null ? pending : cur.avatar });
        pending = null; editing = false; flash = "Your profile has been saved.";
        renderProfile();
        return;
      } catch (err) {
        setMsg(err && err.message ? err.message : "Your profile could not be saved. Please try again.");
      }
      save.disabled = false; save.textContent = "Save profile";
    });
  }

  // ---------- Find students ----------
  var lastTerm = "";
  function personCard(p) {
    return '<button type="button" class="sw-person" data-id="' + esc(p.id) + '">' + avatar(p.avatar_url, p.full_name, "sw-avatar-md") +
      '<span class="sw-person-text"><b>' + esc(p.full_name || "Student") + (p.id === me().id ? " (You)" : "") + '</b><small>' + esc(p.school || "School not added") + "</small></span></button>";
  }
  function renderPeople() {
    show('<div class="section"><div class="section-head"><div class="eyebrow">Community</div><h1>Find students</h1><p class="lead">Type the full name of a student you know to see their details.</p></div>' +
      tabs("people") +
      '<div class="card sw-prof-card"><form id="swFind" class="sw-find" novalidate><input id="swQ" type="search" placeholder="Search by name" autocomplete="off" value="' + esc(lastTerm) + '" aria-label="Search students by name"><button class="btn btn-primary" type="submit">Search</button></form>' +
      '<div id="swDetail"></div><div id="swResults" class="sw-results" aria-live="polite"></div></div></div>', "people");
    var q = document.getElementById("swQ"), box = document.getElementById("swResults"), detail = document.getElementById("swDetail"), timer, people = {};
    function say(t) { box.innerHTML = '<p class="muted">' + esc(t) + "</p>"; }
    async function run() {
      var term = q.value.trim();
      lastTerm = term;
      detail.innerHTML = "";
      if (!sb) return say("Please log in to search.");
      if (term.length < 2) return say("Type at least two letters of the name.");
      say("Searching...");
      try {
        var safe = term.replace(/[%_\\,()]/g, " ");
        var r = await sb.from("profiles").select("id, full_name, school, avatar_url, created_at").ilike("full_name", "%" + safe + "%").or("searchable.eq.true,id.eq." + (me().id || "00000000-0000-0000-0000-000000000000")).order("full_name").limit(12);
        if (r.error) throw r.error;
        if (!r.data.length) return say("No student found with that name. Check the spelling and try again.");
        people = {};
        r.data.forEach(function (p) { people[p.id] = p; });
        box.innerHTML = r.data.map(personCard).join("");
      } catch (err) { say("The search did not work. Please try again."); }
    }
    q.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 400); });
    document.getElementById("swFind").addEventListener("submit", function (e) { e.preventDefault(); clearTimeout(timer); run(); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-id]");
      if (!b || !people[b.getAttribute("data-id")]) return;
      var p = people[b.getAttribute("data-id")], since = p.created_at ? new Date(p.created_at).toLocaleDateString([], { month: "long", year: "numeric" }) : "";
      detail.innerHTML = '<div class="sw-detail">' + avatar(p.avatar_url, p.full_name, "sw-avatar-xl") + '<h2>' + esc(p.full_name || "Student") + "</h2>" +
        '<dl><div><dt>School</dt><dd>' + esc(p.school || "Not added yet") + "</dd></div>" + (since ? "<div><dt>Member since</dt><dd>" + esc(since) + "</dd></div>" : "") + "</dl></div>";
      detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    if (lastTerm.length >= 2) run(); else say("Results will show here.");
  }

  // ---------- Terms and conditions ----------
  function renderTerms() {
    var row = function (h, p) { return "<h3>" + h + "</h3><p>" + p + "</p>"; };
    show('<div class="section"><div class="lesson"><div class="eyebrow">Legal</div><h1>Terms and conditions</h1><p class="muted">Last updated 11 November 2026.</p>' +
      row("1. About this site", "ScoreWise is a free study tool for students. By creating an account or using the site you agree to these terms. If you do not agree, please stop using the site.") +
      row("2. No link with JAMB or any school", "ScoreWise is independent. It is not run, approved or endorsed by the Joint Admissions and Matriculation Board, any university or any exam body. Names are used only to describe the exams students are preparing for.") +
      row("3. Study content only", "Lessons and questions are written for practice. They are not official past questions and they do not promise any score or admission result. Exam formats, subject combinations and syllabus topics can change, so always confirm them with the official JAMB website and your school.") +
      row("4. Accuracy", "We work hard to make the content correct, but mistakes can happen. Please check important facts with your textbook or teacher. We are not responsible for any loss that comes from relying on the site alone.") +
      row("5. Your account", "You can sign up with your email and password, or continue with Google. Give accurate details, keep your password private and do not share your account with anyone. You are responsible for what happens under your account. You can log out at any time from the menu.") +
      row("6. Your profile", "Your profile can include your name, school and picture. Other signed in students can find you by your name and see these details, unless you turn off the option to let other students find you in your profile. Your email address is never shown to other students. If you continue with Google, we use your Google name and picture to start your profile, and you can change them. To keep the site running, we record basic activity such as when you log in and when you start or finish a mock exam.") +
      row("7. Fair use", "Please use the site for your own learning. Do not copy the questions or lessons to sell them, do not try to break or overload the site, do not pretend to be another person, and do not use it for cheating in any real exam. Profile names, schools and pictures must be respectful. We may remove content or accounts that break these rules.") +
      row("8. Ownership", "The text, questions, design and logo of ScoreWise belong to its owner. You may use them for personal study. You may not republish them without permission.") +
      row("9. Changes", "We may update the site and these terms from time to time. Continuing to use the site after a change means you accept the new terms.") +
      row("10. Contact", "Questions about these terms can be sent to " + esc(CONTACT_EMAIL) + ".") +
      "</div></div>", "terms");
  }

  // ---------- Small fix on the About page ----------
  function patchAbout() {
    Array.prototype.forEach.call(app.querySelectorAll(".card h3"), function (h) {
      if (h.textContent.trim() !== "Your progress") return;
      var p = h.nextElementSibling;
      if (p && /do not need an account/i.test(p.textContent)) {
        p.textContent = "Your account keeps your profile and lets you sign in again at any time. Your results, topic progress and mistakes notebook are saved on your own device.";
      }
    });
  }

  // ---------- Keep the menu highlight right ----------
  function syncActive() {
    var r = route();
    if (r !== "profile" && r !== "people") return;
    Array.prototype.forEach.call(document.querySelectorAll("#navLinks a"), function (a) {
      if (a.getAttribute("data-nav") === "profile") a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function ensure() {
    var r = route();
    if (r === "profile" && !app.querySelector('[data-sw-page="profile"]')) renderProfile();
    else if (r === "people" && !app.querySelector('[data-sw-page="people"]')) renderPeople();
    else if (r === "terms" && !app.querySelector('[data-sw-page="terms"]')) renderTerms();
    else if (r === "about") patchAbout();
    syncActive();
  }
  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    Promise.resolve().then(function () { queued = false; ensure(); });
  }).observe(app, { childList: true });
  window.addEventListener("hashchange", function () { setTimeout(ensure, 0); });
  document.addEventListener("sw:profile", function () {
    var r = route();
    if ((r === "profile") && pending === null && !(document.activeElement && /INPUT/.test(document.activeElement.tagName))) renderProfile();
  });
  ensure();
})();
