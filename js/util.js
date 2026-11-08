// Small helpers shared by the whole app: text cleaning, safe storage, shuffling, timers.
var SW = window.SW || {};
window.SW = SW;

// Output cleaner. ScoreWise shows no hyphens, dashes or emojis. This keeps content and any future
// AI text consistent with that rule. Real minus signs are kept as the true minus character.
SW.clean = function (text) {
  var s = String(text == null ? "" : text);
  s = s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, "");
  s = s.replace(/[–—‒―]/g, " ");                 // en and em dashes
  s = s.replace(/(\d)\s+-\s+(\d)/g, "$1 − $2");                  // 5 - 3 becomes a true minus
  s = s.replace(/(^|[\s(=,])-(?=[\d.a-zA-Z(])/g, "$1−");         // negative numbers and terms
  s = s.replace(/(\d|\))-(?=[a-zA-Z(])/g, "$1−");                // 3-x style
  s = s.replace(/([A-Za-z]{2,})-([A-Za-z]{2,})/g, "$1 $2");           // well-known becomes well known
  s = s.replace(/(\w)\s-\s(\w)/g, "$1 − $2");
  return s;
};

SW.esc = function (text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
};

// Clean then escape: use this for every piece of text that reaches the page.
SW.t = function (text) {
  var s = SW.esc(SW.clean(text));
  // Powers written with a caret are shown as true superscripts: 2^(x + 1) and x^2 become 2<sup>x + 1</sup> and x<sup>2</sup>.
  s = s.replace(/\^\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, "<sup>$1</sup>");
  s = s.replace(/\^(\u2212?[A-Za-z0-9.]+)/g, "<sup>$1</sup>");
  return s;
};

// Storage that never throws. Falls back to memory when the browser blocks storage.
SW.store = (function () {
  var memory = {};
  return {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem("scorewise:" + key);
        if (raw !== null) return JSON.parse(raw);
      } catch (e) { /* storage blocked */ }
      return key in memory ? memory[key] : fallback;
    },
    set: function (key, value) {
      memory[key] = value;
      try { window.localStorage.setItem("scorewise:" + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };
})();

SW.shuffle = function (list) {
  var a = list.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
};

SW.clock = function (seconds) {
  seconds = Math.max(0, Math.round(seconds));
  var h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60), s = seconds % 60;
  var mm = (m < 10 ? "0" : "") + m, ss = (s < 10 ? "0" : "") + s;
  return h ? h + ":" + mm + ":" + ss : mm + ":" + ss;
};

SW.letters = ["A", "B", "C", "D"];

// Lookups into the data files.
SW.content = function (subjectId) {
  var all = window.JAMB_CONTENT || {};
  var c = all[subjectId] || null;
  if (c && !c._merged) {
    var qs = (window.JAMB_QUESTIONS || {})[subjectId] || {};
    c.topics.forEach(function (t) { if (qs[t.id]) t.questions = qs._replace ? qs[t.id] : (t.questions || []).concat(qs[t.id]); });
    c._merged = true;
  }
  return c;
};
SW.available = function () {
  return Object.keys(SW_SUBJECTS).filter(function (id) { return !!SW.content(id); });
};
SW.topic = function (subjectId, topicId) {
  var c = SW.content(subjectId);
  if (!c) return null;
  for (var i = 0; i < c.topics.length; i++) if (c.topics[i].id === topicId) return c.topics[i];
  return null;
};
SW.course = function (id) {
  for (var i = 0; i < SW_COURSES.length; i++) if (SW_COURSES[i].id === id) return SW_COURSES[i];
  return null;
};
SW.subjectName = function (id) { return SW_SUBJECTS[id] ? SW_SUBJECTS[id].name : id; };

// ---------- Helpers for questions that reword themselves ----------
SW.rnd = {
  int: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; }
};
// Number to text with a true minus sign and at most dp decimals.
SW.num = function (x, dp) {
  var f = Math.pow(10, dp == null ? 3 : dp), s = String(Math.round(x * f) / f);
  return s.replace("-", "−");
};
SW.comma = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
SW.gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; };
// Fraction text in lowest terms, for example frac(6, 8) gives 3/4.
SW.frac = function (n, d) {
  var g = SW.gcd(n, d); n /= g; d /= g;
  if (d < 0) { n = -n; d = -d; }
  return d === 1 ? SW.num(n) : SW.num(n) + "/" + d;
};
// Subscript digits, for example sub(27) gives ₂₇.
SW.sub = function (n) { return String(n).replace(/\d/g, function (c) { return "₀₁₂₃₄₅₆₇₈₉".charAt(+c); }); };
// Superscript digits and minus.
SW.sup = function (n) { return String(n).replace(/-/g, "⁻").replace(/\d/g, function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(+c); }); };
// Choose three different wrong options from candidate texts, never equal to the correct one.
SW.distract = function (correct, list) {
  var out = [];
  list.forEach(function (x) { x = String(x); if (x !== String(correct) && out.indexOf(x) === -1) out.push(x); });
  // Pad with number variations if the lists produced fewer than three different wrong options.
  var m = String(correct).match(/^([^0-9\u2212\-]*)(\u2212|-)?(\d[\d,]*\.?\d*)(.*)$/);
  if (out.length < 3 && m) {
    var raw = parseFloat(m[3].replace(/,/g, "")) * (m[2] ? -1 : 1), dp = (m[3].split(".")[1] || "").length;
    [raw * 2, raw / 2, raw + 1, raw - 1, raw * 10, raw / 10, raw + 2, raw * 3, raw + raw / 4, raw - raw / 4].forEach(function (v) {
      if (out.length >= 3 || !isFinite(v)) return;
      var f = Math.pow(10, Math.max(dp, 2)), txt = String(Math.round(Math.abs(v) * f) / f);
      if (m[3].indexOf(",") !== -1) txt = txt.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      var x = m[1] + (v < 0 ? "\u2212" : "") + txt + m[4];
      if (x !== String(correct) && out.indexOf(x) === -1) out.push(x);
    });
  }
  return out.slice(0, 3);
};
