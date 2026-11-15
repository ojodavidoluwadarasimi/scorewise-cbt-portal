// Mathematics practice questions in JAMB style: application, common slips as wrong options,
// statement questions, and generators that build fresh numbers every time.
// level "uni" marks university (100 and 200 level) questions. Everything else is JAMB level.
(function () {
  var M = "−";                       // true minus sign (we never use hyphens)
  function comb(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  // Quadratic equation text: x² − (sum)x + (product) = 0
  function quad(sum, prod) {
    function term(v, suf) { if (v === 0) return ""; var a = Math.abs(v), body = (a === 1 && suf) ? suf : a + suf; return " " + (v < 0 ? M : "+") + " " + body; }
    return "x²" + term(-sum, "x") + term(prod, "") + " = 0";
  }
  // ---------- Helpers that build worked solution blocks (tables, equations) ----------
  // A step is plain text, or an object: { text, table, eq, matrix, diagram, note }. The page lays each one out properly.
  function st(text, blk) { var o = { text: text }; for (var k in blk) o[k] = blk[k]; return o; }
  function mtx(rows) { return "[" + rows.map(function (r) { return r.map(function (v) { return SW.num(v, 2); }).join(" "); }).join("; ") + "]"; }
  var DIG = "0123456789ABCDEF", BASEWORD = ["", "", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  function bsub(s, b) { return s + String(b).replace(/\d/g, function (c) { return "₀₁₂₃₄₅₆₇₈₉".charAt(+c); }); }
  function toBase(n, b) {
    var s = "", rows = [], q = n, i = 1;
    while (q > 0) { var r = q % b, nq = (q - r) / b; rows.push([String(i), q + " ÷ " + b, String(nq), r > 9 ? r + " (" + DIG.charAt(r) + ")" : String(r)]); s = DIG.charAt(r) + s; q = nq; i++; }
    return { s: s || "0", rows: rows };
  }
  function fromBase(s, b) { var v = 0; for (var i = 0; i < s.length; i++) v = v * b + DIG.indexOf(s.charAt(i)); return v; }
  // Repeated division table for base ten to another base.
  function divTable(n, b) {
    var o = toBase(n, b);
    return { table: { head: ["Step", "Division", "Quotient", "Remainder"], rows: o.rows, foot: "↑ Read the remainders from the bottom to the top: " + bsub(o.s, b) } };
  }
  // Place value table for another base to base ten.
  function placeTable(s, b) {
    var rows = [], tot = 0, p, d, pv;
    for (var i = 0; i < s.length; i++) { p = s.length - 1 - i; d = DIG.indexOf(s.charAt(i)); pv = Math.pow(b, p); tot += d * pv; rows.push([s.charAt(i), b + "^" + p + " = " + pv, d + " × " + pv + " = " + d * pv]); }
    rows.push(["Total", "", String(tot)]);
    return { table: { head: ["Digit", "Place value", "Digit × place value"], rows: rows } };
  }
  function expandBase(s, b) {
    var parts = [], tot = 0, p, d, pv;
    for (var i = 0; i < s.length; i++) { p = s.length - 1 - i; d = DIG.indexOf(s.charAt(i)); pv = Math.pow(b, p); tot += d * pv; parts.push(d + " × " + pv); }
    return bsub(s, b) + " = " + parts.join(" + ") + " = " + tot;
  }
  function freqTable(xs, fs, head) { return { head: head || ["Score (x)", "Frequency (f)"], rows: xs.map(function (x, i) { return [String(x), String(fs[i])]; }) }; }
  function ratio(n, d) { var g = SW.gcd(n, d); return (n / g) + " : " + (d / g); }
  function pct(v) { return v === 0 ? "no change" : v > 0 ? "an increase of " + SW.num(v, 2) + "%" : "a decrease of " + SW.num(-v, 2) + "%"; }

  var Q = {};

  // ======================= INDICES =======================
  Q.indices = [
    { gen: function (R, S) {
        var b = R.pick([2, 3, 5]), x = R.int(2, 4), c = R.int(1, 3), m = 2 * x - c, V = Math.pow(b, m);
        return {
          q: "If " + b + "^(2x " + M + " " + c + ") = " + S.comma(V) + ", find the value of x.",
          correct: "x = " + x,
          wrong: S.distract("x = " + x, ["x = " + S.frac(m - c, 2), "x = " + m, "x = " + (m + c), "x = " + (x + 1), "x = " + (x + 2)]),
          explanation: "Write " + S.comma(V) + " as " + b + S.sup(m) + ". Then the powers must match: 2x " + M + " " + c + " = " + m + ", so 2x = " + (m + c) + " and x = " + x + ".",
          steps: ["Express " + S.comma(V) + " as a power of " + b + ": " + S.comma(V) + " = " + b + S.sup(m) + ".", "Equate the indices: 2x " + M + " " + c + " = " + m + ".", "Add " + c + " to both sides: 2x = " + (m + c) + ", so x = " + x + "."],
          trap: "After equating the indices you must add " + c + " back, not subtract it. Check by putting your answer into 2x " + M + " " + c + "."
        };
      } },
    { q: "Evaluate 27^(" + M + "2/3).", options: ["1/9", "9", M + "9", "1/6"], answer: 0,
      explanation: "The negative index means reciprocal. The cube root of 27 is 3 and 3 squared is 9, so 27^(2/3) = 9 and the answer is 1/9.",
      steps: ["Take the root first: the cube root of 27 is 3.", "Apply the power 2: 3² = 9.", "The negative sign means reciprocal: 1/9."], trap: "A negative index does not make the answer negative. It turns the answer upside down.",
      variants: [
        { q: "What is the value of 1 ÷ 27^(2/3)?", options: ["1/9", "1/18", "9", "3"], answer: 0, explanation: "The cube root of 27 is 3, and 3² = 9. So 27^(2/3) = 9 and the required value is 1/9.", steps: ["Find 27^(1/3) = 3.", "Square it: 3² = 9.", "Divide 1 by 9 to get 1/9."] },
        { q: "Find the reciprocal of 27^(2/3).", options: ["1/9", "9", "1/6", M + "1/9"], answer: 0, explanation: "27^(2/3) = (cube root of 27)² = 3² = 9. The reciprocal of 9 is 1/9.", steps: ["Evaluate 27^(2/3) = 9.", "The reciprocal of 9 is 1/9."], trap: "Reciprocal means one divided by the number. It does not change the sign." }
      ] },
    { q: "Which of the following statements is correct for all non zero numbers a, m and n? I. a^m × a^n = a^(m + n); II. (a^m)^n = a^(m + n); III. a⁰ = 1.", options: ["I only", "I and III only", "II and III only", "I, II and III"], answer: 1,
      explanation: "Statement I and III are laws of indices. Statement II is false because (a^m)^n = a^(mn), the indices are multiplied, not added.", trap: "A power of a power multiplies the indices. Only a product of the same base adds them.",
      variants: [
        { q: "Which of these is true? I. a^(" + M + "n) = " + M + "a^n; II. a^(1/2) = √a for a ≥ 0; III. (ab)^n = a^n b^n.", options: ["I and II only", "II and III only", "I and III only", "III only"], answer: 1, explanation: "II and III are true. Statement I is false because a^(" + M + "n) = 1/a^n, which is a reciprocal and not a negative number." },
        { q: "Consider these statements. I. a^m ÷ a^n = a^(m " + M + " n); II. a^(m/n) is the nth root of a, raised to the power m; III. (a + b)² = a² + b². Which are correct?", options: ["I only", "I and II only", "II and III only", "I, II and III"], answer: 1, explanation: "I and II are correct laws. III is false because (a + b)² = a² + 2ab + b², so the middle term is missing." }
      ] },
    { gen: function (R, S) {
        var b = R.pick([2, 3]), k = R.int(2, 3), p = Math.pow(b, k), ans = b * (p - 1);
        return {
          q: "Simplify (" + b + "^(n + " + k + ") " + M + " " + b + "^n) ÷ " + b + "^(n " + M + " 1).",
          correct: String(ans), wrong: S.distract(String(ans), [String(p - 1), String(b * p), String(b * (p + 1)), String(p)]),
          explanation: "Take out " + b + "^n from the top: " + b + "^n(" + p + " " + M + " 1). The bottom " + b + "^(n " + M + " 1) is " + b + "^n ÷ " + b + ". So the answer is " + (p - 1) + " × " + b + " = " + ans + ".",
          steps: ["Write " + b + "^(n + " + k + ") as " + b + "^n × " + p + ".", "The top becomes " + b + "^n(" + p + " " + M + " 1) = " + (p - 1) + " × " + b + "^n.", "The bottom is " + b + "^n ÷ " + b + ". Dividing by it multiplies by " + b + ": " + (p - 1) + " × " + b + " = " + ans + "."],
          trap: "Dividing by " + b + "^(n " + M + " 1) is the same as multiplying by " + b + " and dividing by " + b + "^n. Candidates often forget the extra factor " + b + "."
        };
      } },
    { gen: function (R, S) {
        var s = R.pick([200, 300, 500, 800]), p = R.pick([2, 3, 4]), n = R.int(3, 5), h = p * n, ans = s * Math.pow(2, n);
        return {
          q: "A culture of bacteria doubles in number every " + p + " hours. If it begins with " + s + " bacteria, how many bacteria will there be after " + h + " hours?",
          correct: S.comma(ans), wrong: S.distract(S.comma(ans), [S.comma(s * 2 * n), S.comma(s * Math.pow(2, n + 1)), S.comma(s * Math.pow(2, n - 1)), S.comma(s * h), S.comma(s * (Math.pow(2, n) + n)), S.comma(s * (Math.pow(2, n) + 1))]),
          explanation: "In " + h + " hours there are " + h + " ÷ " + p + " = " + n + " doublings, so the number is " + s + " × 2" + S.sup(n) + " = " + S.comma(ans) + ".",
          steps: ["Number of doublings = " + h + " ÷ " + p + " = " + n + ".", "Each doubling multiplies by 2, so multiply " + s + " by 2" + S.sup(n) + ".", s + " × " + Math.pow(2, n) + " = " + S.comma(ans) + "."],
          trap: "Doubling " + n + " times is 2" + S.sup(n) + " = " + Math.pow(2, n) + ", not 2 × " + n + "."
        };
      } },
    { q: "Which of the following is NOT equal to 1/8?", options: ["4^(" + M + "3/2)", "16^(" + M + "3/4)", "(1/2)³", "8^(" + M + "1/3)"], answer: 3,
      explanation: "4^(" + M + "3/2) = 1/8 and 16^(" + M + "3/4) = 1/8 and (1/2)³ = 1/8. But 8^(" + M + "1/3) = 1/(cube root of 8) = 1/2.", trap: "In a NOT question, three options are equal and one is different. Test every option before you choose.",
      variants: [
        { q: "Three of the four expressions below have the same value. Pick the odd one out.", options: ["2^(" + M + "4)", "16^(" + M + "1)", "4^(" + M + "2)", "8^(" + M + "1)"], answer: 3, explanation: "2^(" + M + "4) = 1/16, 16^(" + M + "1) = 1/16 and 4^(" + M + "2) = 1/16. But 8^(" + M + "1) = 1/8, so it is the odd one out." },
        { q: "Which of these expressions is not equal to 1/9?", options: ["3^(" + M + "2)", "27^(" + M + "2/3)", "(1/3)²", "9^(" + M + "1/2)"], answer: 3, explanation: "3^(" + M + "2), 27^(" + M + "2/3) and (1/3)² each equal 1/9. But 9^(" + M + "1/2) = 1/√9 = 1/3." }
      ] },
    // University level
    { level: "uni", gen: function (R, S) {
        var p = R.int(0, 3), q = R.int(0, 3); while (q === p) q = R.int(0, 3);
        var lo = Math.min(p, q), hi = Math.max(p, q), Sx = Math.pow(2, p) + Math.pow(2, q), P = Math.pow(2, p + q);
        var right = "x = " + lo + " or x = " + hi;
        return {
          q: "Solve 4^x " + M + " " + Sx + "(2^x) + " + P + " = 0.",
          correct: right,
          wrong: S.distract(right, ["x = " + Math.pow(2, lo) + " or x = " + Math.pow(2, hi), "x = " + (lo + 1) + " or x = " + (hi + 1), "x = " + M + lo + " or x = " + M + hi, "x = " + (lo + hi) + " only"]),
          explanation: "Put y = 2^x. Then 4^x = y² and the equation becomes y² " + M + " " + Sx + "y + " + P + " = 0, which factorises as (y " + M + " " + Math.pow(2, p) + ")(y " + M + " " + Math.pow(2, q) + ") = 0. So 2^x = " + Math.pow(2, lo) + " or " + Math.pow(2, hi) + ", giving x = " + lo + " or x = " + hi + ".",
          steps: ["Let y = 2^x, so 4^x = (2^x)² = y².", "The equation becomes y² " + M + " " + Sx + "y + " + P + " = 0, which factorises as (y " + M + " " + Math.pow(2, p) + ")(y " + M + " " + Math.pow(2, q) + ") = 0.", "Solve y = " + Math.pow(2, lo) + " or y = " + Math.pow(2, hi) + ", then go back to x: 2^x = " + Math.pow(2, lo) + " gives x = " + lo + " and 2^x = " + Math.pow(2, hi) + " gives x = " + hi + "."],
          trap: "The values y = " + Math.pow(2, lo) + " and y = " + Math.pow(2, hi) + " are not the answers. You must convert them back to x."
        };
      } },
    { level: "uni", q: "If 2^x = 3^y = 6^z, where x, y and z are not zero, express z in terms of x and y.", options: ["xy/(x + y)", "(x + y)/(xy)", "x + y", "xy"], answer: 0,
      explanation: "Let each expression equal k. Then x = ln k / ln 2, y = ln k / ln 3 and z = ln k / ln 6 = ln k / (ln 2 + ln 3). Taking reciprocals, 1/z = 1/x + 1/y, so z = xy/(x + y).",
      steps: ["Let 2^x = 3^y = 6^z = k, and take logs of each: x ln 2 = y ln 3 = z ln 6 = ln k.", "Since ln 6 = ln 2 + ln 3, we get 1/z = (ln 2 + ln 3)/ln k = 1/x + 1/y.", "Combine the fractions: 1/z = (x + y)/(xy), so z = xy/(x + y)."],
      variants: [
        { q: "Given that 3^x = 5^y = 15^z with x, y and z not zero, which of these is correct?", options: ["1/z = 1/x + 1/y", "z = x + y", "1/z = x + y", "z = xy"], answer: 0, explanation: "Let each equal k. Then 1/x = ln 3/ln k, 1/y = ln 5/ln k and 1/z = ln 15/ln k = (ln 3 + ln 5)/ln k. So 1/z = 1/x + 1/y." }
      ] }
  ];

  // ======================= QUADRATIC EQUATIONS =======================
  Q.quadratics = [
    { gen: function (R, S) {
        var a, b; do { a = R.int(-6, 6); b = R.int(-6, 6); } while (a === 0 || b === 0 || a + b === 0);
        var sm = a + b, pr = a * b, ans = sm * sm - 2 * pr;
        return {
          q: "If α and β are the roots of " + quad(sm, pr) + ", find α² + β².",
          correct: String(ans).replace("-", M), wrong: S.distract(S.num(ans), [S.num(sm * sm + 2 * pr), S.num(sm * sm), S.num(sm * sm - pr), S.num(sm * sm + pr)]),
          explanation: "The sum of the roots is " + S.num(sm) + " and the product is " + S.num(pr) + ". Use α² + β² = (α + β)² " + M + " 2αβ = " + S.num(sm * sm) + " " + M + " 2(" + S.num(pr) + ") = " + S.num(ans) + ".",
          steps: [st("Write down the sum and the product of the roots.", { eq: ["α + β = " + S.num(sm), "αβ = " + S.num(pr)] }), st("Use α² + β² = (α + β)² − 2αβ and substitute.", { eq: ["α² + β² = (" + S.num(sm) + ")² − 2(" + S.num(pr) + ")", "= " + S.num(sm * sm) + " − (" + S.num(2 * pr) + ")", "= " + S.num(ans)] })],
          trap: "Do not square the roots separately and add. Use the sum and product so that you never need to solve the equation."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(1, 5), b = R.int(1, 5), k = R.int(1, 3), sm = a + b, pr = a * b, ns = sm + 2 * k, np = pr + k * sm + k * k, right = quad(ns, np);
        return {
          q: "The roots of " + quad(sm, pr) + " are α and β. Find the equation whose roots are (α + " + k + ") and (β + " + k + ").",
          correct: right, wrong: S.distract(right, [quad(ns, pr + k * sm), quad(ns, pr + k * k), quad(sm + k, np), quad(ns, pr + k)]),
          explanation: "New sum = (α + " + k + ") + (β + " + k + ") = " + sm + " + " + 2 * k + " = " + ns + ". New product = αβ + " + k + "(α + β) + " + k * k + " = " + pr + " + " + k * sm + " + " + k * k + " = " + np + ". The equation is " + right + ".",
          steps: ["Original sum = " + sm + " and original product = " + pr + ".", "New sum = " + sm + " + 2(" + k + ") = " + ns + ".", "New product = " + pr + " + " + k + "(" + sm + ") + " + k + "² = " + np + ".", "Form x² " + M + " (sum)x + (product) = 0 to get " + right + "."],
          trap: "When you expand (α + " + k + ")(β + " + k + ") there are four terms. Do not forget the " + k + "² at the end."
        };
      } },
    { gen: function (R, S) {
        var t = R.pick([[4, 1], [4, 2], [6, 1], [6, 3], [8, 1], [8, 2], [8, 4], [12, 3], [12, 4], [12, 9]]), b = t[0], c = t[1], k = b * b / (4 * c);
        return {
          q: "The equation kx² " + M + " " + b + "x + " + c + " = 0 has equal roots. Find the value of k.",
          correct: "k = " + k, wrong: S.distract("k = " + k, ["k = " + S.frac(b * b, 2 * c), "k = " + S.frac(b * b, c), "k = " + S.frac(b, 2 * c), "k = " + (k + 1)]),
          explanation: "Equal roots means the discriminant is zero: b² " + M + " 4ac = 0. Here (" + M + b + ")² " + M + " 4(k)(" + c + ") = 0, so " + b * b + " = " + 4 * c + "k and k = " + k + ".",
          steps: ["Equal roots need b² " + M + " 4ac = 0.", "Substitute a = k, b = " + M + b + " and c = " + c + ": " + b * b + " " + M + " " + 4 * c + "k = 0.", "So k = " + b * b + " ÷ " + 4 * c + " = " + k + "."],
          trap: "The coefficient of x² is k, so 4ac contains k. Candidates sometimes treat k as the constant term."
        };
      } },
    { gen: function (R, S) {
        var a = R.pick([2, 3, 4]), b = R.pick([3, 5, 7, 9]), c = R.pick([2, 4, 5, 6]);
        return {
          q: "If α and β are the roots of " + a + "x² " + M + " " + b + "x + " + c + " = 0, find 1/α + 1/β.",
          correct: S.frac(b, c), wrong: S.distract(S.frac(b, c), [S.frac(c, b), S.frac(b, a), S.frac(b, a * c), S.frac(a * b, c)]),
          explanation: "α + β = " + b + "/" + a + " and αβ = " + c + "/" + a + ". Then 1/α + 1/β = (α + β)/(αβ) = (" + b + "/" + a + ") ÷ (" + c + "/" + a + ") = " + S.frac(b, c) + ".",
          steps: ["Sum of roots = " + b + "/" + a + " and product of roots = " + c + "/" + a + ".", "Combine: 1/α + 1/β = (α + β)/(αβ).", "Divide: (" + b + "/" + a + ") ÷ (" + c + "/" + a + ") = " + S.frac(b, c) + "."],
          trap: "The " + a + " cancels. If your answer still has " + a + " in it, check your division of the two fractions."
        };
      } },
    { gen: function (R, S) {
        var b = R.pick([4, 6, 8, 10]), N = b * b / 4;
        return {
          q: "The equation x² + " + b + "x + k = 0 has no real roots. Which of these gives the range of k?",
          correct: "k > " + N, wrong: S.distract("k > " + N, ["k < " + N, "k ≥ " + N, "k > " + 2 * N, "k < " + 2 * N]),
          explanation: "No real roots means the discriminant is negative: " + b + "² " + M + " 4k < 0, so " + b * b + " < 4k and k > " + N + ".",
          steps: ["No real roots needs b² " + M + " 4ac < 0.", "Substitute: " + b * b + " " + M + " 4k < 0.", "So 4k > " + b * b + " and k > " + N + "."],
          trap: "When k = " + N + " the roots are equal and real, so k ≥ " + N + " is wrong. The inequality must be strict."
        };
      } },
    { gen: function (R, S) {
        var w = R.int(4, 12), d = R.int(2, 6), A = w * (w + d);
        return {
          q: "The length of a rectangular plot is " + d + " m more than its width. If the area of the plot is " + A + " m², find its width.",
          correct: w + " m", wrong: S.distract(w + " m", [(w + d) + " m", (w + 1) + " m", (w - 1) + " m", (w + 2) + " m"]),
          explanation: "Let the width be w. Then w(w + " + d + ") = " + A + ", so w² + " + d + "w " + M + " " + A + " = 0. Factorising gives (w " + M + " " + w + ")(w + " + (w + d) + ") = 0. Width cannot be negative, so w = " + w + " m.",
          steps: ["Let the width be w, so the length is w + " + d + ".", "Area: w(w + " + d + ") = " + A + ", which gives w² + " + d + "w " + M + " " + A + " = 0.", "Factorise: (w " + M + " " + w + ")(w + " + (w + d) + ") = 0.", "Reject the negative root. The width is " + w + " m."],
          trap: "The other solution, " + (w + d) + ", is the length of the plot, not the width. Read what the question asks for."
        };
      } },
    { gen: function (R, S) {
        var r1, r2; do { r1 = R.int(-7, 7); r2 = R.int(-7, 7); } while (r1 === 0 || r2 === 0 || r1 === r2 || r1 === -r2 || r1 + r2 === 0);
        var B = -(r1 + r2), C = r1 * r2, lo = Math.min(r1, r2), hi = Math.max(r1, r2), eqn = quad(-B, C), right = "x = " + S.num(lo) + " or x = " + S.num(hi);
        var pairs = [], c = Math.abs(C), d, u, v;
        for (d = 1; d <= c; d++) { if (c % d === 0 && d <= c / d) { u = d; v = c / d; if (C < 0) { pairs.push([-u, v]); if (u !== v) pairs.push([u, -v]); } else { pairs.push([u, v]); pairs.push([-u, -v]); } } }
        var rows = pairs.map(function (p) { return [S.num(p[0]) + " and " + S.num(p[1]), S.num(p[0] * p[1]), S.num(p[0] + p[1])]; });
        var f1 = -r1, f2 = -r2;
        return {
          q: "Solve the equation " + eqn + ".",
          correct: right, wrong: S.distract(right, ["x = " + S.num(-lo) + " or x = " + S.num(-hi), "x = " + S.num(lo) + " or x = " + S.num(-hi), "x = " + S.num(-lo) + " or x = " + S.num(hi), "x = " + S.num(B) + " or x = " + S.num(C)]),
          explanation: "Find two numbers that multiply to give " + S.num(C) + " and add to give " + S.num(B) + ". They are " + S.num(f1) + " and " + S.num(f2) + ". So (x " + (f1 < 0 ? M : "+") + " " + Math.abs(f1) + ")(x " + (f2 < 0 ? M : "+") + " " + Math.abs(f2) + ") = 0 and x = " + S.num(r1) + " or x = " + S.num(r2) + ".",
          steps: [st("Find two numbers with product " + S.num(C) + " and sum " + S.num(B) + ".", { table: { head: ["Pair of numbers", "Product", "Sum"], rows: rows, compact: true, foot: "The pair " + S.num(f1) + " and " + S.num(f2) + " has sum " + S.num(B) + "." } }), { eq: ["(x " + (f1 < 0 ? M : "+") + " " + Math.abs(f1) + ")(x " + (f2 < 0 ? M : "+") + " " + Math.abs(f2) + ") = 0", "x " + (f1 < 0 ? M : "+") + " " + Math.abs(f1) + " = 0 or x " + (f2 < 0 ? M : "+") + " " + Math.abs(f2) + " = 0", "x = " + S.num(r1) + " or x = " + S.num(r2)] }],
          trap: "The signs inside the brackets are the opposite of the signs of the roots. If the bracket is (x " + (f1 < 0 ? M : "+") + " " + Math.abs(f1) + "), the root is " + S.num(r1) + "."
        };
      } },
    { gen: function (R, S) {
        var a = R.pick([2, 3]), r1, r2; do { r1 = R.int(-4, 4); r2 = R.int(-4, 4); } while (r1 === 0 || r2 === 0 || r1 === r2 || r1 === -r2);
        var B = -a * (r1 + r2), C = a * r1 * r2, D = B * B - 4 * a * C, rt = Math.sqrt(D), lo = Math.min(r1, r2), hi = Math.max(r1, r2);
        function term(v, suf) { if (v === 0) return ""; var ab = Math.abs(v), body = (ab === 1 && suf) ? suf : ab + suf; return " " + (v < 0 ? M : "+") + " " + body; }
        var eqn = a + "x²" + term(B, "x") + term(C, "") + " = 0", right = "x = " + S.num(lo) + " or x = " + S.num(hi);
        var bq = B < 0 ? "(" + M + "(" + S.num(B) + "))" : "(" + M + S.num(B).replace(M, "") + ")";
        return {
          q: "Use the quadratic formula to solve " + eqn + ".",
          correct: right, wrong: S.distract(right, ["x = " + S.num(-lo) + " or x = " + S.num(-hi), "x = " + S.num(lo * a) + " or x = " + S.num(hi * a), "x = " + S.num(lo) + " or x = " + S.num(-hi), "x = " + S.num((-B + rt) / 2) + " or x = " + S.num((-B - rt) / 2)]),
          explanation: "With a = " + a + ", b = " + S.num(B) + " and c = " + S.num(C) + ", the discriminant is b² − 4ac = " + D + " and its square root is " + rt + ". Then x = (" + S.num(-B) + " ± " + rt + ")/" + (2 * a) + ", which gives x = " + S.num(lo) + " or x = " + S.num(hi) + ".",
          steps: [st("Write down a, b and c from the equation.", { eq: ["a = " + a, "b = " + S.num(B), "c = " + S.num(C)] }), st("Find the discriminant.", { eq: ["b² − 4ac = (" + S.num(B) + ")² − 4(" + a + ")(" + S.num(C) + ")", "= " + (B * B) + " − (" + S.num(4 * a * C) + ")", "= " + D, "√" + D + " = " + rt] }), st("Substitute into the formula.", { eq: ["x = (−b ± √(b² − 4ac))/2a", "= (" + S.num(-B) + " ± " + rt + ")/" + (2 * a), "x = " + S.num(lo) + " or x = " + S.num(hi)] })],
          trap: "In the formula the first term is −b. If b is " + S.num(B) + ", then −b is " + S.num(-B) + ". Take care with this sign."
        };
      } },
    { level: "uni", gen: function (R, S) {
        var a, b; do { a = R.int(-5, 5); b = R.int(-5, 5); } while (a === 0 || b === 0 || a + b === 0);
        var sm = a + b, pr = a * b, ans = sm * sm * sm - 3 * pr * sm;
        return {
          q: "If α and β are the roots of " + quad(sm, pr) + ", find α³ + β³.",
          correct: S.num(ans), wrong: S.distract(S.num(ans), [S.num(sm * sm * sm - pr * sm), S.num(sm * sm * sm + 3 * pr * sm), S.num(sm * sm * sm - 3 * pr), S.num(sm * sm * sm)]),
          explanation: "Use α³ + β³ = (α + β)³ " + M + " 3αβ(α + β). With sum " + S.num(sm) + " and product " + S.num(pr) + ": " + S.num(sm * sm * sm) + " " + M + " 3(" + S.num(pr) + ")(" + S.num(sm) + ") = " + S.num(ans) + ".",
          steps: ["Sum = " + S.num(sm) + " and product = " + S.num(pr) + ".", "Expand (α + β)³ = α³ + β³ + 3αβ(α + β), so α³ + β³ = (α + β)³ " + M + " 3αβ(α + β).", "Substitute to get " + S.num(ans) + "."]
        };
      } },
    { level: "uni", q: "For what range of values of m is mx² + 2x + 1 positive for every real value of x?", options: ["m > 1", "m ≥ 1", "0 < m < 1", "m > 0"], answer: 0,
      explanation: "The graph must open upward, so m > 0, and it must never touch the x axis, so the discriminant is negative: 4 " + M + " 4m < 0, which gives m > 1. Both conditions hold when m > 1.",
      trap: "Both conditions are needed. m > 0 alone is not enough, and m = 1 gives a graph that touches the axis.",
      variants: [
        { q: "The expression mx² + 4x + 2 is positive for every real x. Find the range of m.", options: ["m > 2", "m ≥ 2", "m > 0", "0 < m < 2"], answer: 0, explanation: "We need m > 0 and a negative discriminant: 16 " + M + " 8m < 0, so m > 2. Together the condition is m > 2." },
        { q: "Find the values of k for which kx² + 6x + 9 > 0 for all real x.", options: ["k > 1", "k ≥ 1", "k > 0", "k < 1"], answer: 0, explanation: "Need k > 0 and 36 " + M + " 36k < 0, which gives k > 1. So k > 1 satisfies both." }
      ] }
  ];

  // ======================= PERCENTAGES AND RATIO =======================
  Q.percentages = [
    { gen: function (R, S) {
        var t = R.pick([[20, 20], [10, 10], [25, 20], [50, 20], [20, 25], [50, 50], [30, 10]]), a = t[0], b = t[1];
        var net = Math.round(((1 + a / 100) * (1 - b / 100) - 1) * 10000) / 100, right = pct(net);
        return {
          q: "The price of an article is first increased by " + a + "% and then reduced by " + b + "%. What is the net change in the price?",
          correct: right, wrong: S.distract(right, [pct(a - b), pct(b - a), pct(a + b), pct(-(a * b) / 100), pct(net + 10), pct(net - 5), pct(net + 5)]),
          explanation: "Take the price as 100. After a " + a + "% increase it is " + (100 + a) + ". A " + b + "% reduction of " + (100 + a) + " leaves " + S.num((100 + a) * (1 - b / 100), 2) + ". Compared with 100, that is " + right + ".",
          steps: ["Start with 100. After the increase: 100 × " + (1 + a / 100) + " = " + (100 + a) + ".", "After the reduction: " + (100 + a) + " × " + (1 - b / 100) + " = " + S.num((100 + a) * (1 - b / 100), 2) + ".", "Compare with 100: the net change is " + right + "."],
          trap: "The second percentage is taken on the new price, not on the original. So the two changes do not simply cancel or subtract."
        };
      } },
    { gen: function (R, S) {
        var B = R.pick([4000, 6000, 8000, 12000, 20000]), p = R.pick([20, 25, 50]), N = B * (1 + p / 100);
        return {
          q: "After a " + p + "% increase, the price of a pair of shoes became ₦" + S.comma(N) + ". What was the price before the increase?",
          correct: "₦" + S.comma(B), wrong: S.distract("₦" + S.comma(B), ["₦" + S.comma(N * (1 - p / 100)), "₦" + S.comma(N * (1 + p / 100)), "₦" + S.comma(N - p), "₦" + S.comma(N - 2 * p)]),
          explanation: "The new price is " + (100 + p) + "% of the old price. So old price = " + S.comma(N) + " ÷ " + (1 + p / 100) + " = ₦" + S.comma(B) + ".",
          steps: ["After a " + p + "% increase, the new price is " + (100 + p) + "% of the old price.", "So 1." + String(p).padStart(2, "0").replace(/^0+(?=\d)/, "") + " × old price = " + S.comma(N) + ".", "Old price = " + S.comma(N) + " ÷ " + (1 + p / 100) + " = ₦" + S.comma(B) + "."],
          trap: "Do not take " + p + "% off the new price. The " + p + "% was calculated on the old price, which is smaller."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 7), b = R.int(2, 7), c = R.int(2, 7), d = R.int(2, 7), right = ratio(a * c, b * d);
        return {
          q: "If A : B = " + a + " : " + b + " and B : C = " + c + " : " + d + ", find A : C in its simplest form.",
          correct: right, wrong: S.distract(right, [ratio(a, d), ratio(a * c, b + d), ratio(a + c, b + d), ratio(a * d, b * c), ratio(a * c + 1, b * d), ratio(a * c, b * d + 1), ratio(a * c + 2, b * d + 1)]),
          explanation: "A/B = " + a + "/" + b + " and B/C = " + c + "/" + d + ". Multiply: A/C = (" + a + " × " + c + ")/(" + b + " × " + d + ") = " + a * c + "/" + b * d + ", which is " + right + " in simplest form.",
          steps: ["Write A/B = " + a + "/" + b + " and B/C = " + c + "/" + d + ".", "B cancels when you multiply: A/C = " + a * c + "/" + b * d + ".", "Simplify to " + right + "."],
          trap: "You must link the ratios through B. Taking only the first number of the first ratio and the last number of the second ratio is a common slip."
        };
      } },
    { gen: function (R, S) {
        var r = R.pick([[2, 3, 5], [1, 3, 4], [3, 4, 6], [2, 5, 7], [3, 5, 8]]), u = R.pick([200, 300, 400, 500]), a = r[0], b = r[1], c = r[2], D = u * (c - a), T = u * (a + b + c);
        return {
          q: "An amount of money is shared among three people in the ratio " + a + " : " + b + " : " + c + ". The difference between the largest and the smallest share is ₦" + S.comma(D) + ". Find the total amount shared.",
          correct: "₦" + S.comma(T), wrong: S.distract("₦" + S.comma(T), ["₦" + S.comma(u * c), "₦" + S.comma(u * (2 * a + b)), "₦" + S.comma(u * (a + b + c + 1)), "₦" + S.comma(D)]),
          explanation: "The largest and smallest shares differ by " + c + " " + M + " " + a + " = " + (c - a) + " parts. So one part is " + S.comma(D) + " ÷ " + (c - a) + " = ₦" + S.comma(u) + ". The total has " + a + " + " + b + " + " + c + " = " + (a + b + c) + " parts, so the total is ₦" + S.comma(T) + ".",
          steps: ["Difference in parts: " + c + " " + M + " " + a + " = " + (c - a) + ".", "One part = " + S.comma(D) + " ÷ " + (c - a) + " = ₦" + S.comma(u) + ".", st("Multiply each ratio number by the value of one part.", { table: { head: ["Person", "Ratio parts", "Share"], rows: [["First", String(a), "₦" + S.comma(u * a)], ["Second", String(b), "₦" + S.comma(u * b)], ["Third", String(c), "₦" + S.comma(u * c)], ["Total", String(a + b + c), "₦" + S.comma(T)]] } })],
          trap: "The given amount is the difference between two shares, not one whole share. First find the value of one part."
        };
      } },
    { gen: function (R, S) {
        var P = R.pick([10000, 20000, 50000]), r = R.pick([5, 10, 20]), diff = P * r * r / 10000;
        return {
          q: "Find the difference between the compound interest and the simple interest on ₦" + S.comma(P) + " for 2 years at " + r + "% per annum.",
          correct: "₦" + S.comma(diff), wrong: S.distract("₦" + S.comma(diff), ["₦" + S.comma(P * r * 2 / 100), "₦" + S.comma(P * (Math.pow(1 + r / 100, 2) - 1)), "₦" + S.comma(P * r / 100)]),
          explanation: "Simple interest for 2 years is " + S.comma(P * r * 2 / 100) + ". Compound interest is " + S.comma(P) + "(1 + " + r + "/100)² " + M + " " + S.comma(P) + " = " + S.comma(P * (Math.pow(1 + r / 100, 2) - 1)) + ". The difference is ₦" + S.comma(diff) + ".",
          steps: ["Simple interest = " + S.comma(P) + " × " + r + " × 2 ÷ 100 = " + S.comma(P * r * 2 / 100) + ".", st("Work out the compound interest year by year.", { table: { head: ["Year", "Amount at start (₦)", "Interest (₦)", "Amount at end (₦)"], rows: [["1", S.comma(P), S.comma(P * r / 100), S.comma(P * (1 + r / 100))], ["2", S.comma(P * (1 + r / 100)), S.comma(P * (1 + r / 100) * r / 100), S.comma(P * Math.pow(1 + r / 100, 2))], ["Total", "", S.comma(P * (Math.pow(1 + r / 100, 2) - 1)), ""]] } }), "Difference = " + S.comma(P * (Math.pow(1 + r / 100, 2) - 1)) + " " + M + " " + S.comma(P * r * 2 / 100) + " = ₦" + S.comma(diff) + "."],
          trap: "Shortcut: for 2 years the difference is P(r/100)². Use it to check your long working."
        };
      } },
    { gen: function (R, S) {
        var t = R.pick([[40, 60], [30, 60], [20, 30], [60, 90], [45, 90]]), u = t[0], v = t[1], ans = 2 * u * v / (u + v);
        return {
          q: "A motorist drives from Lagos to Ibadan at " + u + " km/h and returns along the same road at " + v + " km/h. What is the average speed for the whole journey?",
          correct: S.num(ans, 2) + " km/h", wrong: S.distract(S.num(ans, 2) + " km/h", [S.num((u + v) / 2, 2) + " km/h", S.num(u * v / (u + v), 2) + " km/h", (u + v) + " km/h", S.num(ans + 2, 2) + " km/h"]),
          explanation: "Let the one way distance be d. Total distance = 2d. Total time = d/" + u + " + d/" + v + ". Average speed = 2d ÷ (d/" + u + " + d/" + v + ") = 2 × " + u + " × " + v + " ÷ (" + u + " + " + v + ") = " + S.num(ans, 2) + " km/h.",
          steps: ["Take the one way distance as d, so the total distance is 2d.", "Total time = d/" + u + " + d/" + v + ".", "Average speed = total distance ÷ total time = 2uv/(u + v) = " + S.num(ans, 2) + " km/h."],
          trap: "The average of " + u + " and " + v + " is " + (u + v) / 2 + ", but that is wrong. More time is spent at the slower speed, so the true average is lower."
        };
      } },
    { level: "uni", q: "A population grows at 10% per annum. Given log 2 = 0.3010 and log 1.1 = 0.0414, after how many whole years will the population first be more than double its present size?", options: ["7", "8", "10", "20"], answer: 1,
      explanation: "We need 1.1ⁿ > 2. Taking logs: n log 1.1 > log 2, so n > 0.3010/0.0414 = 7.27. The smallest whole number bigger than 7.27 is 8.", trap: "Do not round 7.27 down. After 7 years the population is still a little under double.",
      variants: [
        { q: "A sum grows at 5% per annum compound. Given log 2 = 0.3010 and log 1.05 = 0.0212, after how many whole years will it first be more than doubled?", options: ["14", "15", "20", "40"], answer: 1, explanation: "We need 1.05ⁿ > 2, so n > 0.3010/0.0212 = 14.2. The smallest whole number above 14.2 is 15." },
        { q: "The value of a plot of land rises by 8% every year. Given log 2 = 0.3010 and log 1.08 = 0.0334, after how many whole years will its value first exceed twice its present value?", options: ["9", "10", "12", "25"], answer: 1, explanation: "We need 1.08ⁿ > 2, so n > 0.3010/0.0334 = 9.01. The first whole number above 9.01 is 10." }
      ] },
    { level: "uni", gen: function (R, S) {
        var t = R.pick([[20, 60, 30], [10, 50, 30], [20, 50, 40], [10, 40, 20], [30, 80, 40]]), c1 = t[0], c2 = t[1], m = t[2], right = ratio(c2 - m, m - c1);
        return {
          q: "In what ratio, first : second, must a " + c1 + "% acid solution and a " + c2 + "% acid solution be mixed to obtain a " + m + "% acid solution?",
          correct: right, wrong: S.distract(right, [ratio(m - c1, c2 - m), ratio(c2, c1), ratio(m, c2 - c1), "1 : 2", "2 : 3", "3 : 1"]),
          explanation: "Use the alligation rule. The first solution is below the target and the second is above, so the parts are inversely related to the distances from the target. First : second = (" + c2 + " " + M + " " + m + ") : (" + m + " " + M + " " + c1 + ") = " + (c2 - m) + " : " + (m - c1) + " = " + right + ".",
          steps: ["Distance of the second solution from the target: " + c2 + " " + M + " " + m + " = " + (c2 - m) + ".", "Distance of the first solution from the target: " + m + " " + M + " " + c1 + " = " + (m - c1) + ".", "The ratio first : second is the second distance to the first distance: " + (c2 - m) + " : " + (m - c1) + " = " + right + "."],
          trap: "The ratio is crossed. The solution closer to the target is needed in the larger amount, so the farther distance goes with the nearer solution."
        };
      } }
  ];

  // ======================= LOGARITHMS =======================
  Q.logarithms = [
    { gen: function (R, S) {
        var p = R.int(2, 4), q = R.int(2, 4), N = Math.pow(2, p) * Math.pow(3, q), right = p + "a + " + q + "b";
        return {
          q: "Given that log₁₀ 2 = a and log₁₀ 3 = b, express log₁₀ " + N + " in terms of a and b.",
          correct: right, wrong: S.distract(right, [q + "a + " + p + "b", "(" + (p + q) + ")(a + b)", (p * q) + "ab", "a" + S.sup(p) + " + b" + S.sup(q)]),
          explanation: "Write " + N + " = 2" + S.sup(p) + " × 3" + S.sup(q) + ". Then log " + N + " = " + p + " log 2 + " + q + " log 3 = " + right + ".",
          steps: ["Factorise " + N + " into primes: " + N + " = 2" + S.sup(p) + " × 3" + S.sup(q) + ".", "Log of a product is a sum: log " + N + " = log 2" + S.sup(p) + " + log 3" + S.sup(q) + ".", "Bring the powers down: " + p + " log 2 + " + q + " log 3 = " + right + "."],
          trap: "The power comes down as a multiplier. Make sure the power of 2 multiplies a, and the power of 3 multiplies b."
        };
      } },
    { gen: function (R, S) {
        var t = R.pick([[4, 2, 3], [4, 3, 2], [8, 4, 5], [8, 6, 4]]), x0 = t[0], d = t[1], k = t[2], other = d - x0, right = "x = " + x0;
        return {
          q: "Solve log" + S.sub(2) + " x + log" + S.sub(2) + " (x " + M + " " + d + ") = " + k + ".",
          correct: right, wrong: S.distract(right, ["x = " + S.num(other), "x = " + x0 + " or x = " + S.num(other), "x = " + Math.pow(2, k), "x = " + (x0 + d)]),
          explanation: "Combine the logs: log" + S.sub(2) + " x(x " + M + " " + d + ") = " + k + ", so x(x " + M + " " + d + ") = 2" + S.sup(k) + " = " + Math.pow(2, k) + ". This gives x² " + M + " " + d + "x " + M + " " + Math.pow(2, k) + " = 0, so (x " + M + " " + x0 + ")(x + " + (x0 - d) + ") = 0. The root x = " + S.num(other) + " is rejected because the log of a negative number does not exist. So x = " + x0 + ".",
          steps: ["Add the logs by multiplying: log" + S.sub(2) + " [x(x " + M + " " + d + ")] = " + k + ".", "Change to index form: x(x " + M + " " + d + ") = 2" + S.sup(k) + " = " + Math.pow(2, k) + ".", "Solve x² " + M + " " + d + "x " + M + " " + Math.pow(2, k) + " = 0 to get x = " + x0 + " or x = " + S.num(other) + ".", "Reject x = " + S.num(other) + " because log x must have x > 0. The answer is x = " + x0 + "."],
          trap: "Always test your roots in the original equation. A logarithm is only defined for positive numbers, so negative roots must be rejected."
        };
      } },
    { gen: function (R, S) {
        var b = R.pick([2, 3]), p = R.pick([2, 3, 4]), q = R.pick([1, 2, 3, 5]); while (q === p) q = R.pick([1, 2, 3, 5]);
        var B = Math.pow(b, p), A = Math.pow(b, q), right = S.frac(q, p);
        return {
          q: "Evaluate log" + S.sub(B) + " " + A + ".",
          correct: right, wrong: S.distract(right, [S.frac(p, q), S.num(q - p), String(p * q), S.frac(q + 1, p)]),
          explanation: "Write both numbers as powers of " + b + ": " + B + " = " + b + S.sup(p) + " and " + A + " = " + b + S.sup(q) + ". Then log" + S.sub(B) + " " + A + " = (log" + S.sub(b) + " " + b + S.sup(q) + ") ÷ (log" + S.sub(b) + " " + b + S.sup(p) + ") = " + q + "/" + p + " = " + right + ".",
          steps: ["Write the base: " + B + " = " + b + S.sup(p) + ".", "Write the number: " + A + " = " + b + S.sup(q) + ".", "Change base to " + b + ": the answer is " + q + " ÷ " + p + " = " + right + "."],
          trap: "The power of the number goes on top and the power of the base goes at the bottom. Reversing them gives the reciprocal."
        };
      } },
    { gen: function (R, S) {
        var t = R.pick([["12", 2, 1, 0, 0], ["45", 0, 2, 1, 0], ["1.5", -1, 1, 0, 0], ["0.3", 0, 1, 0, -1], ["0.06", 1, 1, 0, -2], ["0.4", 2, 0, 0, -1], ["75", 0, 1, 2, 0], ["0.15", 0, 1, 1, -2]]);
        var v = Math.round((t[1] * 0.3010 + t[2] * 0.4771 + t[3] * 0.6990 + t[4]) * 10000) / 10000;
        var right = S.num(v, 4);
        return {
          q: "Given that log 2 = 0.3010, log 3 = 0.4771 and log 5 = 0.6990, find log " + t[0] + ".",
          correct: right, wrong: S.distract(right, [S.num(v + 1, 4), S.num(v - 1, 4), S.num(-v, 4), S.num(v + 2, 4)]),
          explanation: "Break " + t[0] + " into factors of 2, 3, 5 and 10, then add or subtract the given logs. Remember log 10 = 1. The result is " + right + ".",
          steps: ["Write " + t[0] + " using 2, 3, 5 and 10 only.", "Replace each factor with its log and add. Division means subtract, and log 10 = 1.", "The value is " + right + "."],
          trap: "For a number below 1, the log is negative. A value that is off by exactly 1 usually means log 10 was added instead of subtracted, or the other way round."
        };
      } },
     { q: "Which of the following statements is correct? I. log(a + b) = log a + log b; II. log(ab) = log a + log b; III. log(aⁿ) = n log a.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 1,
      explanation: "II and III are laws of logarithms. I is false: log a + log b equals log(ab), not log(a + b). There is no law for the log of a sum.", trap: "A log of a sum cannot be split. Only a product, a quotient or a power can be simplified.",
      variants: [
        { q: "Which of these is true? I. log(a ÷ b) = log a ÷ log b; II. log a " + M + " log b = log(a/b); III. log₁₀ 10 = 1.", options: ["I and III only", "II and III only", "II only", "I, II and III"], answer: 1, explanation: "II and III are correct. I is false because the log of a quotient is a difference of logs, log a " + M + " log b, not a quotient of logs." },
        { q: "Consider: I. log(a/b) = log a " + M + " log b; II. log a × log b = log(a + b); III. log 1 = 0. Which are correct?", options: ["I and II only", "I and III only", "II and III only", "I only"], answer: 1, explanation: "I and III are correct. II is false because there is no law connecting a product of logs with the log of a sum." }
      ] },
    { gen: function (R, S) {
        var L = { 2: 0.3010, 3: 0.4771, 5: 0.6990 }, t = R.pick([[2, 3], [2, 5], [3, 2], [3, 5], [5, 2], [5, 3]]), b = t[0], N = t[1];
        var v = L[N] / L[b], right = S.num(v, 2);
        return {
          q: "Given that log 2 = 0.3010, log 3 = 0.4771 and log 5 = 0.6990, solve " + b + "^x = " + N + ", correct to 2 decimal places.",
          correct: right, wrong: S.distract(right, [S.num(L[b] / L[N], 2), S.num(L[N] - L[b], 2), S.num(N / b, 2), S.num(L[N] * L[b], 2)]),
          explanation: "Take logs of both sides: x log " + b + " = log " + N + ", so x = log " + N + " ÷ log " + b + " = " + L[N] + " ÷ " + L[b] + " = " + right + ".",
          steps: ["Take logs of both sides: log(" + b + "^x) = log " + N + ".", "Bring the power down: x log " + b + " = log " + N + ".", "Divide: x = " + L[N] + " ÷ " + L[b] + " = " + right + "."],
          trap: "Divide the log of the answer side by the log of the base. Turning the fraction upside down is the most common slip."
        };
      } },
    { level: "uni", gen: function (R, S) {
        var x0 = R.int(2, 5), d = R.int(1, 3), A = x0 * (x0 + d), right = "x = " + x0;
        return {
          q: "Solve ln x + ln (x + " + d + ") = ln " + A + ".",
          correct: right, wrong: S.distract(right, ["x = " + M + (x0 + d), "x = " + x0 + " or x = " + M + (x0 + d), "x = " + (x0 + d), "x = " + A]),
          explanation: "Combine: ln x(x + " + d + ") = ln " + A + ", so x(x + " + d + ") = " + A + " and x² + " + (d === 1 ? "" : d) + "x " + M + " " + A + " = 0, which factorises as (x " + M + " " + x0 + ")(x + " + (x0 + d) + ") = 0. We need x > 0, so x = " + x0 + ".",
          steps: ["Combine the logs: ln[x(x + " + d + ")] = ln " + A + ".", "Remove the logs: x² + " + (d === 1 ? "" : d) + "x = " + A + ".", "Factorise: (x " + M + " " + x0 + ")(x + " + (x0 + d) + ") = 0.", "Reject x = " + M + (x0 + d) + " since ln x needs x > 0. So x = " + x0 + "."],
          trap: "The second root makes ln x undefined. Always check the domain."
        };
      } },
    { level: "uni", q: "If log_a b = p, log_b c = q and log_c a = r, find the value of pqr.", options: ["1", "0", "p + q + r", "abc"], answer: 0,
      explanation: "Change each log to natural logs: p = ln b/ln a, q = ln c/ln b and r = ln a/ln c. When multiplied, everything cancels, so pqr = 1.",
      variants: [
        { q: "Simplify log_x y × log_y z × log_z x.", options: ["1", "xyz", "0", "log_x z"], answer: 0, explanation: "Each log is a ratio of natural logs: (ln y/ln x)(ln z/ln y)(ln x/ln z) = 1." },
        { q: "Evaluate log₂ 3 × log₃ 5 × log₅ 8.", options: ["3", "8", "2", "15"], answer: 0, explanation: "The chain cancels: (ln 3/ln 2)(ln 5/ln 3)(ln 8/ln 5) = ln 8/ln 2 = log₂ 8 = 3." }
      ] }
  ];

   // ======================= PROBABILITY =======================
  Q.probability = [
    { gen: function (R, S) {
        var r = R.int(2, 5), b = R.int(2, 5), g = R.int(2, 5), n = r + b + g, same = r * (r - 1) + b * (b - 1) + g * (g - 1), den = n * (n - 1), right = S.frac(same, den);
        return {
          q: "A bag holds " + r + " red, " + b + " blue and " + g + " green balls. Two balls are drawn one after the other without replacement. Find the probability that both balls have the same colour.",
          correct: right, wrong: S.distract(right, [S.frac(r * r + b * b + g * g, n * n), S.frac(den - same, den), S.frac(r * (r - 1), den), S.frac(same, n * n)]),
          explanation: "P(both red) = " + r + "/" + n + " × " + (r - 1) + "/" + (n - 1) + ", P(both blue) = " + b + "/" + n + " × " + (b - 1) + "/" + (n - 1) + " and P(both green) = " + g + "/" + n + " × " + (g - 1) + "/" + (n - 1) + ". Adding gives " + same + "/" + den + " = " + right + ".",
          steps: ["Work out each colour separately, using one fewer ball for the second draw.", "Red: " + r * (r - 1) + "/" + den + ", blue: " + b * (b - 1) + "/" + den + ", green: " + g * (g - 1) + "/" + den + ".", "Add the three cases: " + same + "/" + den + " = " + right + "."],
          trap: "Without replacement, the second fraction has one fewer ball on top and on the bottom. Using the full number again gives the 'with replacement' answer."
        };
      } },
    { gen: function (R, S) {
        var n = R.pick([3, 4, 5]), T = Math.pow(2, n), right = S.frac(T - 1, T);
        return {
          q: "A fair coin is tossed " + n + " times. Find the probability of getting at least one head.",
          correct: right, wrong: S.distract(right, [S.frac(n, T), S.frac(1, T), S.frac(T - 2, T), S.frac(1, 2)]),
          explanation: "It is easier to find the opposite. The only way to get no head is all tails, with probability (1/2)" + S.sup(n) + " = 1/" + T + ". So P(at least one head) = 1 " + M + " 1/" + T + " = " + right + ".",
          steps: ["'At least one head' is the opposite of 'no heads'.", "P(all tails) = (1/2)" + S.sup(n) + " = 1/" + T + ".", "P(at least one head) = 1 " + M + " 1/" + T + " = " + right + "."],
          trap: "'At least one' almost always means: find the opposite and subtract from 1."
        };
      } },
    { gen: function (R, S) {
        var N = R.pick([60, 80]), P = R.int(22, 32), C = R.int(16, 26), B = R.int(4, 9), nei = N - (P + C - B), right = S.frac(nei, N);
        return {
          q: "In a school of " + N + " students, " + P + " offer Physics, " + C + " offer Chemistry and " + B + " offer both subjects. A student is chosen at random. What is the probability that the student offers neither subject?",
          correct: right, wrong: S.distract(right, [S.frac(N - P - C, N), S.frac(P + C - B, N), S.frac(nei + B, N), S.frac(B, N)]),
          explanation: "Students who offer at least one subject = " + P + " + " + C + " " + M + " " + B + " = " + (P + C - B) + ". So " + N + " " + M + " " + (P + C - B) + " = " + nei + " offer neither, and the probability is " + nei + "/" + N + " = " + right + ".",
          steps: ["Those in both subjects were counted twice, so at least one subject = " + P + " + " + C + " " + M + " " + B + " = " + (P + C - B) + ".", "Neither subject = " + N + " " + M + " " + (P + C - B) + " = " + nei + ".", "Probability = " + nei + "/" + N + " = " + right + "."],
          trap: "Subtract the overlap once. Students who offer both subjects are counted in both " + P + " and " + C + "."
        };
      } },
    { gen: function (R, S) {
        var a = R.pick([0.2, 0.3, 0.4]), b = R.pick([0.5, 0.6, 0.7]), u = a + b - a * b, right = S.num(u, 2);
        return {
          q: "A and B are independent events with P(A) = " + a + " and P(B) = " + b + ". Find the probability that A or B (or both) happens.",
          correct: right, wrong: S.distract(right, [S.num(a + b, 2), S.num(a * b, 2), S.num(1 - a * b, 2), S.num(Math.abs(a - b), 2)]),
          explanation: "For independent events, P(A and B) = " + a + " × " + b + " = " + S.num(a * b, 2) + ". Then P(A or B) = P(A) + P(B) " + M + " P(A and B) = " + a + " + " + b + " " + M + " " + S.num(a * b, 2) + " = " + right + ".",
          steps: ["Independent events: P(A and B) = " + a + " × " + b + " = " + S.num(a * b, 2) + ".", "Use P(A or B) = P(A) + P(B) " + M + " P(A and B).", "= " + a + " + " + b + " " + M + " " + S.num(a * b, 2) + " = " + right + "."],
          trap: "Adding the two probabilities double counts the case when both happen. That simple sum is only right for events that cannot happen together."
        };
      } },
    { gen: function (R, S) {
        var m = R.int(3, 5), w = R.int(3, 5), n = m + w, tot = comb(n, 3), good = comb(w, 2) * m, atLeast = good + comb(w, 3), right = S.frac(good, tot);
        return {
          q: "A committee of 3 is to be chosen at random from " + m + " men and " + w + " women. Find the probability that the committee has exactly 2 women.",
          correct: right, wrong: S.distract(right, [S.frac(atLeast, tot), S.frac(comb(w, 2), tot), S.frac(good, comb(n, 2)), S.frac(good * 3, tot + good)]),
          explanation: "Total committees = C(" + n + ", 3) = " + tot + ". Committees with exactly 2 women and 1 man = C(" + w + ", 2) × C(" + m + ", 1) = " + comb(w, 2) + " × " + m + " = " + good + ". The probability is " + good + "/" + tot + " = " + right + ".",
          steps: ["Total ways to choose 3 people from " + n + ": " + tot + ".", "Choose 2 women from " + w + " in " + comb(w, 2) + " ways and 1 man from " + m + " in " + m + " ways: " + good + ".", "Probability = " + good + "/" + tot + " = " + right + "."],
          trap: "'Exactly 2' is not the same as 'at least 2'. The three women case is a different committee and must not be added."
        };
      } },

  { gen: function (R, S) {
        var k = R.pick([4, 5, 6, 8, 9, 10]), ways = Math.min(k - 1, 13 - k), right = S.frac(ways, 36);
        return {
          q: "Two fair dice are thrown together. What is the probability that the sum of the two scores is " + k + "?",
          correct: right, wrong: S.distract(right, [S.frac(ways, 12), S.frac(1, k), S.frac(ways + 1, 36), S.frac(k - 1, 36), S.frac(ways, 18)]),
          explanation: "There are 6 × 6 = 36 equally likely outcomes. The number of ways to get a sum of " + k + " is " + ways + ". So the probability is " + ways + "/36 = " + right + ".",
          steps: [st("Total outcomes = 6 × 6 = 36. The table shows the sum for every pair of scores.", { table: { head: ["1st die / 2nd die", "1", "2", "3", "4", "5", "6"], compact: true, rows: [1, 2, 3, 4, 5, 6].map(function (i) { return [String(i)].concat([1, 2, 3, 4, 5, 6].map(function (j) { return String(i + j); })); }) } }), "List the pairs that add up to " + k + " and count them: " + ways + " pairs.", "Probability = " + ways + "/36 = " + right + "."],
          trap: "(2, 3) and (3, 2) are two different outcomes. Count both."
        };
      } },
    { level: "uni", gen: function (R, S) {
        var n = R.pick([5, 6, 7, 8]), r = R.int(2, n - 2), T = Math.pow(2, n), right = S.frac(comb(n, r), T);
        return {
          q: "A fair coin is tossed " + n + " times. Find the probability of getting exactly " + r + " heads.",
          correct: right, wrong: S.distract(right, [S.frac(1, T), S.frac(r, n), S.frac(comb(n, r), 2 * T), S.frac(comb(n, r) * r, T)]),
          explanation: "The number of ways to choose which " + r + " tosses are heads is C(" + n + ", " + r + ") = " + comb(n, r) + ". Each particular sequence has probability (1/2)" + S.sup(n) + " = 1/" + T + ". So the probability is " + comb(n, r) + "/" + T + " = " + right + ".",
          steps: ["Count the sequences with exactly " + r + " heads: C(" + n + ", " + r + ") = " + comb(n, r) + ".", "Each sequence has probability (1/2)" + S.sup(n) + " = 1/" + T + ".", "Multiply: " + comb(n, r) + "/" + T + " = " + right + "."]
        };
      } },
    { level: "uni", gen: function (R, S) {
        var s = R.pick([60, 70, 80]), da = R.pick([2, 3]), db = R.pick([4, 5, 6]), tot = s * da + (100 - s) * db, right = S.frac(s * da, tot);
        return {
          q: "Machine A makes " + s + "% of the items in a factory and " + da + "% of its items are defective. Machine B makes the rest and " + db + "% of its items are defective. An item chosen at random is found to be defective. What is the probability that it came from machine A?",
          correct: right, wrong: S.distract(right, [S.frac(s, 100), S.frac(da, da + db), S.frac((100 - s) * db, tot), S.frac(s * da, 10000)]),
          explanation: "Use Bayes' rule. P(defective and from A) = " + s + "% × " + da + "% and P(defective and from B) = " + (100 - s) + "% × " + db + "%. In units of 1/10000 these are " + s * da + " and " + (100 - s) * db + ". So P(A given defective) = " + s * da + "/" + tot + " = " + right + ".",
          steps: ["Defective from A: " + s + " × " + da + " = " + s * da + " (in units of 1/10000).", "Defective from B: " + (100 - s) + " × " + db + " = " + (100 - s) * db + ".", "P(from A, given defective) = " + s * da + "/(" + s * da + " + " + (100 - s) * db + ") = " + right + "."],
          trap: "The answer is not " + s + "%. That is the chance before we know the item is defective. Being defective changes the probability."
        };
      } }
  ];

  // ======================= SURDS =======================
  Q.surds = [
    { gen: function (R, S) {
        var k = R.int(2, 6), m = R.pick([2, 3, 5, 6, 7]), N = k * k * m, right = k + "√" + m;
        return {
          q: "Simplify √" + N + " fully.", correct: right, wrong: S.distract(right, [m + "√" + k, (k * k) + "√" + m, k + "√" + (m + 1), (k + m) + "√" + 2, (k * m) + "√" + k]),
          explanation: N + " = " + (k * k) + " × " + m + ", and " + (k * k) + " is a perfect square. So √" + N + " = √" + (k * k) + " × √" + m + " = " + right + ".",
          steps: ["Find the biggest perfect square that divides " + N + ": it is " + (k * k) + ".", "Write " + N + " = " + (k * k) + " × " + m + ".", "Take the root of " + (k * k) + " out: " + right + "."],
          trap: "Use the largest square factor. A smaller square leaves a surd that can still be simplified."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(4, 8), b = R.pick([2, 3, 5, 7, 11]), v = a * a - b;
        return {
          q: "Simplify (" + a + " + √" + b + ")(" + a + " − √" + b + ").", correct: String(v), wrong: S.distract(String(v), [String(a * a + b), S.num(a - b), a * a + " − √" + b, String(Math.abs(a * a - 2 * b) + 1), String(a * a)]),
          explanation: "This is a difference of two squares: (a + √b)(a − √b) = a² − b = " + (a * a) + " − " + b + " = " + v + ".",
          steps: ["Recognise (x + y)(x − y) = x² − y².", "Here x = " + a + " and y = √" + b + ", so y² = " + b + ".", "Result: " + (a * a) + " − " + b + " = " + v + "."],
          trap: "The surd disappears completely. If your answer still has a root, you expanded it wrongly."
        };
      } },
    { gen: function (R, S) {
        var p = R.pick([[7, 3], [5, 2], [6, 2], [10, 6], [11, 2], [13, 3]]), a = p[0], b = p[1], d = a - b, right = "(√" + a + " + √" + b + ")/" + d;
        return {
          q: "Rationalise the denominator of 1/(√" + a + " − √" + b + ").", correct: right, wrong: S.distract(right, ["(√" + a + " − √" + b + ")/" + d, "(√" + a + " + √" + b + ")/" + (a + b), "√" + a + " + √" + b, "(√" + a + " + √" + b + ")/" + (d + 1)]),
          explanation: "Multiply top and bottom by the conjugate (√" + a + " + √" + b + "). The bottom becomes " + a + " − " + b + " = " + d + " and the top becomes √" + a + " + √" + b + ". So the result is " + right + ".",
          steps: ["The conjugate of √" + a + " − √" + b + " is √" + a + " + √" + b + ".", "Bottom: (√" + a + " − √" + b + ")(√" + a + " + √" + b + ") = " + a + " − " + b + " = " + d + ".", "Top: 1 × (√" + a + " + √" + b + ")."],
          trap: "Change the sign between the two terms to build the conjugate. Multiply top and bottom by the same thing."
        };
      } },
    { gen: function (R, S) {
        var p = R.pick([[5, 3], [7, 2], [3, 2], [5, 2], [7, 3]]), a = p[0], b = p[1], right = (a + b) + " + 2√" + (a * b);
        return {
          q: "Expand (√" + a + " + √" + b + ")².", correct: right, wrong: S.distract(right, [(a + b) + " + √" + (a * b), String(a + b), (a + b) + " + 2√" + (a + b), String(a * b), (a + b + 1) + " + 2√" + (a * b)]),
          explanation: "Use (x + y)² = x² + 2xy + y². Then " + a + " + 2√" + (a * b) + " + " + b + " = " + right + ". The cross term √" + a + " × √" + b + " is √" + (a * b) + ".",
          steps: ["Square the first: (√" + a + ")² = " + a + ".", "Square the second: (√" + b + ")² = " + b + ".", "Middle term: 2 × √" + a + " × √" + b + " = 2√" + (a * b) + "."],
          trap: "The middle term does not vanish. (√a + √b)² is not a + b."
        };
      } },
    { q: "Simplify √50 + √18 − √8.", options: ["6√2", "√60", "5√2", "6√8"], answer: 0,
      explanation: "√50 = 5√2, √18 = 3√2 and √8 = 2√2. So 5√2 + 3√2 − 2√2 = 6√2.", trap: "Simplify every surd first. Then the roots match and can be added.",
      variants: [
        { q: "Express √75 + √27 − √12 in the form a√3.", options: ["6√3", "√90", "5√3", "4√3"], answer: 0, explanation: "√75 = 5√3, √27 = 3√3 and √12 = 2√3. So 5√3 + 3√3 − 2√3 = 6√3." },
        { q: "Find the value of √45 + √20 in the form a√5.", options: ["5√5", "√65", "6√5", "4√5"], answer: 0, explanation: "√45 = 3√5 and √20 = 2√5. Added together they give 5√5." }
      ] },
    { q: "Which of the following is a surd? I. √12; II. √16; III. √(1/4).", options: ["I only", "I and II only", "II and III only", "I, II and III"], answer: 0,
      explanation: "A surd is a root that cannot be written as an exact fraction. √12 is a surd. √16 = 4 and √(1/4) = 1/2 are both rational.", trap: "A root sign does not always make a surd. Check whether the number under it is a perfect square.",
      variants: [
        { q: "Which of these numbers is irrational? I. √49; II. √18; III. √(9/25).", options: ["II only", "I and II only", "II and III only", "I, II and III"], answer: 0, explanation: "√49 = 7 and √(9/25) = 3/5 are rational. Only √18 = 3√2 is irrational." }
      ] },
    { q: "Simplify 6/√3.", options: ["2√3", "6√3", "3√2", "2/√3"], answer: 0,
      explanation: "Multiply top and bottom by √3: 6√3/3 = 2√3.", trap: "After rationalising, simplify the fraction. 6√3/3 is not the final form.",
      variants: [
        { q: "Rationalise 10/√5.", options: ["2√5", "10√5", "5√2", "2/√5"], answer: 0, explanation: "10/√5 × √5/√5 = 10√5/5 = 2√5." },
        { q: "Express 12/√6 without a surd in the denominator.", options: ["2√6", "12√6", "6√2", "2/√6"], answer: 0, explanation: "Multiply top and bottom by √6 to get 12√6/6. Dividing 12 by 6 leaves 2√6." }
      ] },
    { level: "uni", q: "Solve √(2x + 3) = x for real x.", options: ["x = 3", "x = 3 or x = −1", "x = −1", "x = 1"], answer: 0,
      explanation: "Square both sides: 2x + 3 = x², so x² − 2x − 3 = 0 and (x − 3)(x + 1) = 0. Check: x = 3 gives √9 = 3, which works. x = −1 gives √1 = 1, which is not −1. So only x = 3.", trap: "Squaring can create false roots. Always test each root in the original equation.",
      variants: [{ q: "Find the real solution of √(x + 6) = x.", options: ["x = 3", "x = 3 or x = −2", "x = −2", "x = 6"], answer: 0, explanation: "Squaring: x + 6 = x², so (x − 3)(x + 2) = 0. Testing x = −2 gives √4 = 2, not −2. So x = 3." }] },
    { level: "uni", q: "Which of these equals √(7 + 4√3)?", options: ["2 + √3", "√7 + 2√3", "4 + √3", "7 + √3"], answer: 0,
      explanation: "Square 2 + √3: 4 + 4√3 + 3 = 7 + 4√3. So the square root is 2 + √3.", trap: "Try an expression of the form (a + √b) and square it to match.",
      variants: [{ q: "Simplify √(8 + 2√15).", options: ["√5 + √3", "√8 + √15", "4 + √15", "√5 − √3"], answer: 0, explanation: "Square √5 + √3: 5 + 2√15 + 3 = 8 + 2√15, so the root is √5 + √3." }] }
  ];

  // ======================= NUMBER BASES =======================
  Q.bases = [
    { q: "Convert 1011₂ to a number in base ten.", options: ["11", "13", "9", "10"], answer: 0,
      explanation: "Write the place values 8, 4, 2, 1 under the digits. 1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 = 8 + 0 + 2 + 1 = 11.",
      steps: [st("Write each digit with its place value. The places are powers of 2, starting from 2^0 = 1 on the right.", placeTable("1011", 2)), "Add the products that are not zero: 8 + 2 + 1 = 11."], trap: "Read the place values from the right, starting at 1, not from the left." },
    { q: "Express 25 in base ten as a number in base two.", options: ["11001₂", "10011₂", "11010₂", "10101₂"], answer: 0,
      explanation: "Divide by 2 repeatedly: 25 gives remainder 1, 12 gives 0, 6 gives 0, 3 gives 1, 1 gives 1. Reading the remainders from the last to the first gives 11001.",
      steps: [st("Divide by 2 again and again until the quotient is 0. Write down each remainder.", divTable(25, 2)), "Read the remainders from the bottom to the top: 11001₂."], trap: "The remainders must be read from the last one to the first one, not in the order you found them." },
    { q: "Evaluate 34₅ + 23₅, giving the answer in base five.", options: ["112₅", "102₅", "121₅", "211₅"], answer: 0,
      explanation: "34₅ = 3 × 5 + 4 = 19 and 23₅ = 2 × 5 + 3 = 13. The sum is 32. Now 32 = 1 × 25 + 1 × 5 + 2, so the answer is 112₅.",
      steps: [st("Change both numbers to base ten.", { eq: [expandBase("34", 5), expandBase("23", 5)] }), "Add in base ten: 19 + 13 = 32.", st("Change 32 back to base five by repeated division.", divTable(32, 5))], trap: "Do not add the digits as if they were in base ten. Convert, add, then convert back." },
    { q: "If 25 in base b equals 17 in base ten, find b.", options: ["6", "7", "5", "12"], answer: 0,
      explanation: "25 in base b means 2 × b + 5. So 2b + 5 = 17, giving 2b = 12 and b = 6. The digit 5 is allowed because 6 is greater than 5.",
      steps: ["Write 25 in base b as 2 × b + 5, then form an equation.", { eq: ["2b + 5 = 17", "2b = 17 − 5", "2b = 12", "b = 6"] }], trap: "A base must be larger than every digit used, so b = 5 cannot work when the digit 5 appears." },
    { q: "Evaluate 110₂ × 11₂, giving the answer in base two.", options: ["10010₂", "1110₂", "10100₂", "11010₂"], answer: 0,
      explanation: "110₂ = 6 and 11₂ = 3, so the product is 18. In base two, 18 = 16 + 2 = 10010₂.",
      steps: [st("Change both numbers to base ten.", { eq: [expandBase("110", 2), expandBase("11", 2)] }), "Multiply in base ten: 6 × 3 = 18.", st("Change 18 to base two by repeated division.", divTable(18, 2))], trap: "Converting to base ten first is safer than multiplying column by column with carries in base two." },
    { q: "Express 100₈ as a number in base two.", options: ["1000000₂", "100000₂", "10000000₂", "1001000₂"], answer: 0,
      explanation: "100₈ = 1 × 8² = 64. Since 64 = 2⁶, it is 1 followed by six zeros in base two: 1000000₂.",
      steps: [st("Change 100₈ to base ten.", { eq: [expandBase("100", 8)] }), st("Change 64 to base two by repeated division.", divTable(64, 2))], trap: "Count the zeros carefully. 2⁶ has six zeros, not five or seven." },
    { q: "Evaluate 1101₂ − 101₂, giving the answer in base two.", options: ["1000₂", "1010₂", "1001₂", "111₂"], answer: 0,
      explanation: "1101₂ = 13 and 101₂ = 5. The difference is 8, which is 1000₂.",
      steps: [st("Change both numbers to base ten.", { eq: [expandBase("1101", 2), expandBase("101", 2)] }), "Subtract in base ten: 13 − 5 = 8.", st("Change 8 back to base two.", divTable(8, 2))], trap: "Borrowing in base two means borrowing 2, not 10." },
    { gen: function (R, S) {
        var b, n, o, rev; do { b = R.pick([2, 3, 4, 5, 6, 7, 8]); n = R.int(20, 140); o = toBase(n, b); rev = o.s.split("").reverse().join(""); } while (rev === o.s);
        var ans = bsub(o.s, b);
        return {
          q: "Express " + n + " in base ten as a number in base " + BASEWORD[b] + ".",
          correct: ans, wrong: S.distract(ans, [bsub(rev, b), bsub(toBase(n + 1, b).s, b), bsub(toBase(n - 1, b).s, b), bsub(toBase(n + b, b).s, b), bsub(toBase(n, b + 1).s, b)]),
          explanation: "Divide " + n + " by " + b + " again and again, writing down each remainder, until the quotient is 0. Reading the remainders from the last to the first gives " + o.s + ", so the answer is " + ans + ".",
          steps: [st("Divide " + n + " by " + b + " repeatedly and record each remainder.", divTable(n, b)), "Read the remainders from the bottom to the top: " + ans + "."],
          trap: "Read the remainders upward. Reading them in the order you found them gives " + bsub(rev, b) + ", which is a different number."
        };
      } },
    { gen: function (R, S) {
        var b = R.pick([2, 3, 4, 5, 6, 7, 8]), len = R.int(3, 4), s = String(R.int(1, b - 1)), i;
        for (i = 1; i < len; i++) s += String(R.int(0, b - 1));
        var v = fromBase(s, b), rev = s.split("").reverse().join(""), vr = fromBase(rev, b);
        return {
          q: "Convert " + bsub(s, b) + " to a number in base ten.",
          correct: String(v), wrong: S.distract(String(v), [String(vr), String(v + b), String(v - 1), String(v + 1), String(parseInt(s, 10) % 100 + b)]),
          explanation: "Multiply each digit by its place value and add: " + expandBase(s, b) + ".",
          steps: [st("Write each digit with its place value, which is a power of " + b + ".", placeTable(s, b)), "The total is " + v + ", so " + bsub(s, b) + " = " + v + " in base ten."],
          trap: "The place values go up by a factor of " + b + " as you move left, starting from 1 on the right."
        };
      } },
    { gen: function (R, S) {
        var b = R.pick([2, 3, 5, 8]), x = R.int(9, 40), y = R.int(7, 30), xs = toBase(x, b).s, ys = toBase(y, b).s, o = toBase(x + y, b), ans = bsub(o.s, b);
        return {
          q: "Evaluate " + bsub(xs, b) + " + " + bsub(ys, b) + ", giving the answer in base " + BASEWORD[b] + ".",
          correct: ans, wrong: S.distract(ans, [bsub(toBase(x + y + 1, b).s, b), bsub(toBase(x + y - 1, b).s, b), bsub(toBase(x + y + b, b).s, b), bsub(toBase(x + y, 10).s, b), bsub(toBase(Math.abs(x - y), b).s, b)]),
          explanation: bsub(xs, b) + " = " + x + " and " + bsub(ys, b) + " = " + y + " in base ten. The sum is " + (x + y) + ", and " + (x + y) + " in base " + BASEWORD[b] + " is " + ans + ".",
          steps: [st("Change both numbers to base ten.", { eq: [expandBase(xs, b), expandBase(ys, b)] }), "Add in base ten: " + x + " + " + y + " = " + (x + y) + ".", st("Change " + (x + y) + " back to base " + BASEWORD[b] + " by repeated division.", divTable(x + y, b))],
          trap: "Adding the digits as if they were in base ten gives a wrong answer. Convert, add, then convert back."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(20, 90), m = R.pick([5, 6, 7, 8, 9, 11]), r = n % m;
        return {
          q: "Find the value of " + n + " mod " + m + ".",
          correct: String(r), wrong: S.distract(String(r), [String(Math.floor(n / m)), String(m - r), String(r + 1), String(n - m)]),
          explanation: "Divide " + n + " by " + m + ". " + n + " = " + m + " × " + Math.floor(n / m) + " + " + r + ". The remainder is " + r + ", so " + n + " ≡ " + r + " (mod " + m + ").",
          steps: [{ eq: [n + " ÷ " + m + " = " + Math.floor(n / m) + " remainder " + r, n + " ≡ " + r + " (mod " + m + ")"] }, "In modular arithmetic only the remainder matters."],
          trap: "The answer is the remainder, not the quotient."
        };
      } },
    { gen: function (R, S) {
        var m = R.pick([5, 6, 7, 8, 9]), a = R.int(m, 3 * m), b = R.int(m, 3 * m), r = (a + b) % m;
        return {
          q: "Evaluate " + a + " + " + b + " (mod " + m + ").",
          correct: String(r), wrong: S.distract(String(r), [String((a * b) % m), String(a + b), String((a + b) % m + 1), String(Math.abs(a - b) % m)]),
          explanation: a + " + " + b + " = " + (a + b) + ". Divide " + (a + b) + " by " + m + ": " + (a + b) + " = " + m + " × " + Math.floor((a + b) / m) + " + " + r + ". So the answer is " + r + ".",
          steps: [{ eq: [a + " + " + b + " = " + (a + b), (a + b) + " ÷ " + m + " leaves remainder " + r, "Answer = " + r] }, "Add first, then reduce to the remainder."],
          trap: "After adding, divide by " + m + " and keep only the remainder."
        };
      } },
    { gen: function (R, S) {
        var m = R.pick([5, 7, 8, 9]), a = R.int(2, 9), b = R.int(2, 9), r = (a * b) % m;
        return {
          q: "Evaluate " + a + " × " + b + " (mod " + m + ").",
          correct: String(r), wrong: S.distract(String(r), [String((a + b) % m), String(a * b), String(Math.floor(a * b / m)), String((a * b) % m + 1)]),
          explanation: a + " × " + b + " = " + (a * b) + ". Dividing " + (a * b) + " by " + m + " leaves remainder " + r + ", so the answer is " + r + ".",
          steps: [{ eq: [a + " × " + b + " = " + (a * b), (a * b) + " = " + m + " × " + Math.floor(a * b / m) + " + " + r, "Answer = " + r] }, "Multiply first, then take the remainder."],
          trap: "Reduce the product by " + m + ". The product itself is not the final answer."
        };
      } },
    { gen: function (R, S) {
        var m = R.pick([5, 7, 9, 11]), x = R.int(1, m - 1), a = R.int(1, m - 1), b = (x + a) % m;
        return {
          q: "Solve x + " + a + " ≡ " + b + " (mod " + m + "), where 0 ≤ x < " + m + ".",
          correct: String(x), wrong: S.distract(String(x), [String((b + a) % m), String(Math.abs(b - a)), String((x + 1) % m), String(m - x)]),
          explanation: "Subtract " + a + " from both sides, adding " + m + " if needed: x ≡ " + b + " " + M + " " + a + " ≡ " + x + " (mod " + m + ").",
          steps: [{ eq: ["x + " + a + " ≡ " + b + " (mod " + m + ")", "x ≡ " + b + " " + M + " " + a + " (mod " + m + ")", "x = " + x] }, "If the subtraction is negative, add " + m + " to bring the answer into the range 0 to " + (m - 1) + "."],
          trap: "The answer must lie from 0 to " + (m - 1) + ". Add the modulus when a result is negative."
        };
      } },
    { gen: function (R, S) {
        var d = [R.int(0, 1), R.int(0, 1), 1], v = d[0] / 2 + d[1] / 4 + d[2] / 8, s = "0." + d.join("");
        return {
          q: "Convert " + s + "₂ to a decimal number in base ten.",
          correct: tidy(v), wrong: S.distract(tidy(v), [tidy(d[0] * 2 + d[1] * 4 + d[2] * 8), tidy(parseInt(d.join(""), 2)), tidy(v + 0.5), tidy(v / 2)]),
          explanation: "The places after the point are worth 1/2, 1/4 and 1/8. So " + s + "₂ = " + d[0] + "/2 + " + d[1] + "/4 + " + d[2] + "/8 = " + tidy(v) + ".",
          steps: [st("Write the place values after the binary point.", { table: { head: ["Digit", "Place value", "Digit × place value"], rows: [[String(d[0]), "1/2 = 0.5", tidy(d[0] / 2)], [String(d[1]), "1/4 = 0.25", tidy(d[1] / 4)], [String(d[2]), "1/8 = 0.125", tidy(d[2] / 8)], ["Total", "", tidy(v)]] } })],
          trap: "After the point the places are halves, quarters and eighths. They are not 2, 4 and 8."
        };
      } }
  ];

  // ======================= SETS =======================
  Q.sets = [
    { gen: function (R, S) {
        var U = R.pick([70, 80, 100]), A = R.int(25, 35), B = R.int(20, 30), both = R.int(5, 12), neither = U - (A + B - both);
        return {
          diagram: { type: "venn2", labels: ["Economics", "Government"], onlyA: String(A - both), both: String(both), onlyB: String(B - both), outside: "?", universe: "U = " + U },
          q: "In a class of " + U + " students, " + A + " study Economics, " + B + " study Government, and " + both + " study both. How many study neither subject?",
          correct: String(neither), wrong: S.distract(String(neither), [String(U - A - B), String(neither + both), String(neither + 3), String(neither + 5)]),
          explanation: "Students studying at least one subject = " + A + " + " + B + " " + M + " " + both + " = " + (A + B - both) + ". Neither = " + U + " " + M + " " + (A + B - both) + " = " + neither + ".",
          steps: [st("Fill in the overlap first, then the parts that belong to one subject only.", { table: { head: ["Region", "Working", "Number"], rows: [["Economics only", A + " − " + both, String(A - both)], ["Both subjects", "given", String(both)], ["Government only", B + " − " + both, String(B - both)], ["At least one subject", (A - both) + " + " + both + " + " + (B - both), String(A + B - both)], ["Neither subject", U + " − " + (A + B - both), String(neither)]] } }), "The numbers in all four regions add up to " + U + "."],
          trap: "Subtract the overlap once. Adding A and B directly counts the students taking both subjects twice."
        };
      } },
    { q: "If P = {prime numbers less than 10} and Q = {even numbers less than 10}, find P ∩ Q.", options: ["{2}", "{2, 3, 5, 7}", "{4, 6, 8}", "{ }"], answer: 0,
      explanation: "P = {2, 3, 5, 7} and Q = {2, 4, 6, 8}. The only element in both sets is 2.",
      steps: ["List P: {2, 3, 5, 7}.", "List Q: {2, 4, 6, 8}.", "Common elements: {2}."], trap: "1 is not a prime number, so it does not belong in P." },
    { q: "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find A ∪ B.", options: ["{1, 2, 3, 4, 5, 6}", "{3, 4}", "{1, 2, 5, 6}", "{1, 2, 3, 4, 5}"], answer: 0,
      explanation: "The union contains every element that is in A or in B, written once each: {1, 2, 3, 4, 5, 6}.",
      steps: ["Write all elements of A.", "Add the elements of B that are not already listed: 5 and 6."], trap: "Do not write 3 and 4 twice. Each element appears once in a set." },
    { q: "How many subsets does a set with 4 elements have?", options: ["16", "8", "4", "15"], answer: 0,
      explanation: "A set with n elements has 2ⁿ subsets. For n = 4 this is 2⁴ = 16, which includes the empty set and the set itself.",
      steps: ["Use the formula 2ⁿ.", "2⁴ = 16."], trap: "15 is the number of proper subsets, which leaves out the set itself. Read the question to see which one is asked." },
    { q: "How many proper subsets does a set with 3 elements have?", options: ["7", "8", "6", "3"], answer: 0,
      explanation: "A set with 3 elements has 2³ = 8 subsets. A proper subset excludes the set itself, so there are 8 − 1 = 7.",
      steps: ["Total subsets = 2³ = 8.", "Remove the set itself: 8 − 1 = 7."], trap: "The empty set counts as a proper subset. Only the full set is removed." },
    { q: "In a group of 50 people, 30 like football and 25 like basketball. Everyone likes at least one of the two games. How many like both?", options: ["5", "55", "20", "10"], answer: 0,
      explanation: "n(F ∪ B) = n(F) + n(B) − n(F ∩ B). So 50 = 30 + 25 − n(F ∩ B), which gives n(F ∩ B) = 55 − 50 = 5.",
      steps: ["Write 50 = 30 + 25 − both.", "both = 55 − 50 = 5."], trap: "30 + 25 is more than 50, and the extra 5 is exactly the people counted twice." },
    { q: "If A = {1, 3, 5, 7, 9} and B = {3, 6, 9}, find the elements that are in A but not in B.", options: ["{1, 5, 7}", "{3, 9}", "{6}", "{1, 3, 5, 6, 7, 9}"], answer: 0,
      explanation: "Remove from A the elements that also belong to B (3 and 9). What is left is {1, 5, 7}.",
      steps: ["Elements common to A and B: 3 and 9.", "Remove them from A: {1, 5, 7}."], trap: "The element 6 is in B only, so it never appears in A − B." },
    { gen: function (R, S) {
        var t = R.int(1, 3), ab = t + R.int(1, 3), ac = t + R.int(1, 3), bc = t + R.int(1, 3), a = ab + ac + R.int(3, 6), b = ab + bc + R.int(3, 6), c = ac + bc + R.int(3, 6), U = a + b + c + 5;
        var u = a + b + c - ab - ac - bc + t;
        return {
          q: "In a survey n(A) = " + a + ", n(B) = " + b + ", n(C) = " + c + ", n(A ∩ B) = " + ab + ", n(A ∩ C) = " + ac + ", n(B ∩ C) = " + bc + " and n(A ∩ B ∩ C) = " + t + ". Find n(A ∪ B ∪ C).",
          correct: String(u), wrong: S.distract(String(u), [String(a + b + c - ab - ac - bc), String(a + b + c), String(u + t), String(a + b + c - ab - ac - bc - t)]),
          explanation: "n(A ∪ B ∪ C) = n(A) + n(B) + n(C) " + M + " n(A ∩ B) " + M + " n(A ∩ C) " + M + " n(B ∩ C) + n(A ∩ B ∩ C) = " + (a + b + c) + " " + M + " " + (ab + ac + bc) + " + " + t + " = " + u + ".",
          steps: [st("Add the single sets, subtract the pairs, then add back the triple overlap.", { table: { head: ["Step", "Working", "Running total"], rows: [["Add the three sets", a + " + " + b + " + " + c, String(a + b + c)], ["Subtract the pairs", ab + " + " + ac + " + " + bc, String(a + b + c - ab - ac - bc)], ["Add the triple overlap", "+ " + t, String(u)]] } })],
          trap: "The triple overlap is taken away too many times and must be added back once."
        };
      } }
  ];
  
  // ======================= PROGRESSIONS (AP AND GP) =======================
  Q.progressions = [
    { q: "The first term of an AP is 3 and the common difference is 4. Find the 10th term.", options: ["39", "43", "36", "47"], answer: 0,
      explanation: "Tn = a + (n − 1)d = 3 + 9 × 4 = 39.",
      steps: ["Use Tn = a + (n − 1)d.", "T10 = 3 + 9 × 4 = 39."], trap: "Use n − 1 = 9, not 10. The first term has no common difference added." },
    { q: "Find the sum of the first 10 terms of the AP 2, 5, 8, ...", options: ["155", "148", "175", "310"], answer: 0,
      explanation: "a = 2 and d = 3. Sn = (n/2)(2a + (n − 1)d) = 5 × (4 + 27) = 5 × 31 = 155.",
      steps: ["a = 2, d = 3, n = 10.", "S10 = 5 × (2 × 2 + 9 × 3) = 5 × 31 = 155."], trap: "Remember the n ÷ 2 in front. 310 is what you get if you forget to halve." },
    { q: "Find the 5th term of the GP 2, 6, 18, ...", options: ["162", "486", "54", "324"], answer: 0,
      explanation: "a = 2 and r = 3. Tn = arⁿ⁻¹, so T5 = 2 × 3⁴ = 2 × 81 = 162.",
      steps: ["r = 6 ÷ 2 = 3.", "T5 = 2 × 3⁴ = 162."], trap: "The power is n − 1 = 4, not 5. Using 3⁵ gives 486." },
    { q: "Find the sum to infinity of the GP 8, 4, 2, ...", options: ["16", "12", "32", "15"], answer: 0,
      explanation: "a = 8 and r = 1/2, which is between −1 and 1, so the sum exists. S∞ = a ÷ (1 − r) = 8 ÷ (1/2) = 16.",
      steps: ["r = 4 ÷ 8 = 1/2.", "S∞ = 8 ÷ (1 − 1/2) = 16."], trap: "The sum to infinity exists only when r lies between −1 and 1." },
    { q: "Find the sum of the first 5 terms of the GP 3, 6, 12, ...", options: ["93", "189", "45", "186"], answer: 0,
      explanation: "a = 3 and r = 2. Sn = a(rⁿ − 1) ÷ (r − 1) = 3 × (32 − 1) ÷ 1 = 93.",
      steps: ["Use Sn = a(rⁿ − 1) ÷ (r − 1).", "S5 = 3 × (2⁵ − 1) ÷ 1 = 93."], trap: "Use r⁵ = 32 for five terms. 189 comes from using six terms." },
    { q: "The 3rd term of an AP is 8 and the 7th term is 20. Find the first term.", options: ["2", "5", "3", "11"], answer: 0,
      explanation: "Four steps take the 3rd term to the 7th term, so 4d = 20 − 8 = 12 and d = 3. Then a + 2d = 8 gives a = 8 − 6 = 2.",
      steps: ["4d = 20 − 8, so d = 3.", "a = 8 − 2 × 3 = 2."], trap: "From the 3rd term to the 7th term is 4 steps, not 7 − 3 + 1 = 5." },
    { q: "If x, 6 and 9 are consecutive terms of a GP, find x.", options: ["4", "3", "2", "5"], answer: 0,
      explanation: "In a GP the ratio is constant, so 6 ÷ x = 9 ÷ 6 = 3/2. Then x = 6 × 2/3 = 4.",
      steps: ["Set 6 ÷ x = 9 ÷ 6.", "Cross multiply: 9x = 36, so x = 4."], trap: "This is a GP, so use ratios. Using a common difference would give x = 3." },
    { gen: function (R, S) {
        var a = R.int(2, 9), d = R.int(2, 7), n = R.int(9, 20), tn = a + (n - 1) * d;
        return {
          q: "Find the " + n + "th term of the AP " + a + ", " + (a + d) + ", " + (a + 2 * d) + ", ...",
          correct: String(tn), wrong: S.distract(String(tn), [String(a + n * d), String(tn + d), String(tn - d), String(n * d), String(a + (n - 2) * d)]),
          explanation: "The first term is " + a + " and the common difference is " + d + ". Tn = a + (n − 1)d, so T" + n + " = " + a + " + " + (n - 1) + " × " + d + " = " + tn + ".",
          steps: [st("Write the first terms to see the pattern.", { table: { head: ["Term", "Working", "Value"], rows: [["T1", "a", String(a)], ["T2", "a + d", String(a + d)], ["T3", "a + 2d", String(a + 2 * d)], ["Tn", "a + (n − 1)d", ""]], compact: true } }), { eq: ["T" + n + " = " + a + " + (" + n + " − 1) × " + d, "= " + a + " + " + (n - 1) * d, "= " + tn] }],
          trap: "The number of times d is added is n − 1, not n. The first term has no d added to it."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(1, 5), r = R.pick([2, 3]), n = R.int(4, 6), sn = a * (Math.pow(r, n) - 1) / (r - 1);
        return {
          q: "Find the sum of the first " + n + " terms of the GP " + a + ", " + (a * r) + ", " + (a * r * r) + ", ...",
          correct: String(sn), wrong: S.distract(String(sn), [String(a * (Math.pow(r, n + 1) - 1) / (r - 1)), String(a * Math.pow(r, n - 1)), String(a * Math.pow(r, n)), String(sn + a)]),
          explanation: "The first term is " + a + " and the common ratio is " + r + ". Sn = a(rⁿ − 1)/(r − 1) = " + a + "(" + Math.pow(r, n) + " − 1)/" + (r - 1) + " = " + sn + ".",
          steps: [st("Find a and r, then use the sum formula.", { eq: ["a = " + a, "r = " + (a * r) + "/" + a + " = " + r] }), { eq: ["S" + n + " = " + a + "(" + r + "^" + n + " − 1)/(" + r + " − 1)", "= " + a + "(" + Math.pow(r, n) + " − 1)/" + (r - 1), "= " + sn] }],
          trap: "Use rⁿ with n equal to the number of terms. Using n − 1 here gives the wrong power."
        };
      } }
  ];

  
  // ======================= MATRICES AND DETERMINANTS =======================
  // Matrices are written as [a b; c d]. Rows are separated by semicolons. The page draws them as real matrices.
  Q.matrices = [
    { q: "Find the determinant of the matrix A = [2 3; 1 4].", options: ["5", "11", "−5", "6"], answer: 0,
      explanation: "For a 2 by 2 matrix [a b; c d] the determinant is ad − bc = 2 × 4 − 3 × 1 = 8 − 3 = 5.",
      steps: [st("Write the determinant with straight bars and use ad − bc.", { eq: ["bar[2 3; 1 4] = (2 × 4) − (3 × 1)", "= 8 − 3", "= 5"] })], trap: "Subtract the second diagonal from the first. Adding gives 11." },
    { q: "If A = [1 2; 3 4] and B = [0 1; 2 1], find A + B.", options: ["[1 3; 5 5]", "[1 2; 6 4]", "[0 3; 5 5]", "[1 3; 5 4]"], answer: 0,
      explanation: "Add the entries in the same position: 1 + 0 = 1, 2 + 1 = 3, 3 + 2 = 5 and 4 + 1 = 5.",
      steps: [st("Add the entries that sit in the same position.", { eq: ["A + B = [1 2; 3 4] + [0 1; 2 1]", "= [1 + 0, 2 + 1; 3 + 2, 4 + 1]", "= [1 3; 5 5]"] })], trap: "Match each entry with the one in the same position in the other matrix." },
    { q: "Find 2 × [1 3; 0 4].", options: ["[2 6; 0 8]", "[2 3; 0 4]", "[2 6; 0 4]", "[1 6; 0 8]"], answer: 0,
      explanation: "Multiplying by 2 multiplies every entry by 2: [2 6; 0 8].",
      steps: [st("Multiply each of the four entries by 2.", { eq: ["2 × [1 3; 0 4] = [2 × 1, 2 × 3; 2 × 0, 2 × 4]", "= [2 6; 0 8]"] })], trap: "Every entry is multiplied, including the zero and the entries in the second row." },
    { q: "If the determinant of [x 2; 3 4] is 2, find x.", options: ["2", "1", "4", "−2"], answer: 0,
      explanation: "The determinant is 4x − 6. Setting 4x − 6 = 2 gives 4x = 8, so x = 2.",
      steps: [{ eq: ["bar[x 2; 3 4] = 4x − (2 × 3)", "4x − 6 = 2", "4x = 8", "x = 2"] }], trap: "The determinant uses ad − bc, so the term 2 × 3 is subtracted." },
    { q: "Find the inverse of the matrix [2 1; 1 1].", options: ["[1 −1; −1 2]", "[2 −1; −1 1]", "[1 1; 1 2]", "[−1 1; 1 −2]"], answer: 0,
      explanation: "The determinant is 2 × 1 − 1 × 1 = 1. Swap the diagonal entries, change the signs of the other two, and divide by 1: [1 −1; −1 2].",
      steps: [st("Find the determinant.", { eq: ["bar[2 1; 1 1] = (2 × 1) − (1 × 1) = 1"] }), "Swap the two entries on the main diagonal and change the signs of the other two entries.", st("Divide every entry by the determinant, which is 1.", { eq: ["Inverse = 1/1 × [1 −1; −1 2]", "= [1 −1; −1 2]"] })], trap: "Swap the main diagonal entries, but only change the signs of the other diagonal." },
    { q: "Find the product [1 2; 0 1] × [3 0; 1 2].", options: ["[5 4; 1 2]", "[3 0; 0 2]", "[5 2; 1 4]", "[4 4; 2 1]"], answer: 0,
      explanation: "Row 1 with column 1: 1 × 3 + 2 × 1 = 5. Row 1 with column 2: 1 × 0 + 2 × 2 = 4. Row 2 with column 1: 0 × 3 + 1 × 1 = 1. Row 2 with column 2: 0 × 0 + 1 × 2 = 2.",
      steps: [st("Multiply each row of the first matrix by each column of the second matrix.", { table: { head: ["Entry", "Row × column", "Working", "Result"], rows: [["Row 1, column 1", "[1 2] × [3; 1]", "1 × 3 + 2 × 1", "5"], ["Row 1, column 2", "[1 2] × [0; 2]", "1 × 0 + 2 × 2", "4"], ["Row 2, column 1", "[0 1] × [3; 1]", "0 × 3 + 1 × 1", "1"], ["Row 2, column 2", "[0 1] × [0; 2]", "0 × 0 + 1 × 2", "2"]] } }), st("Place the four results in the same positions.", { eq: ["Product = [5 4; 1 2]"] })], trap: "Matrix multiplication is row by column, not entry by entry." },
    { q: "For what value of k is the matrix [k 4; 3 6] singular?", options: ["2", "4", "3", "1"], answer: 0,
      explanation: "A matrix is singular when its determinant is zero. 6k − 12 = 0 gives k = 2.",
      steps: [{ eq: ["bar[k 4; 3 6] = 6k − (4 × 3)", "6k − 12 = 0", "6k = 12", "k = 2"] }], trap: "Singular means determinant zero, so the matrix has no inverse." },
    { q: "If A = [5 3; 4 6] and B = [2 1; 3 2], find A − B.", options: ["[3 2; 1 4]", "[7 4; 7 8]", "[3 2; 1 8]", "[−3 −2; −1 −4]"], answer: 0,
      explanation: "Subtract the entries in the same position: 5 − 2 = 3, 3 − 1 = 2, 4 − 3 = 1 and 6 − 2 = 4.",
      steps: [st("Subtract each entry of B from the entry of A in the same position.", { eq: ["A − B = [5 3; 4 6] − [2 1; 3 2]", "= [5 − 2, 3 − 1; 4 − 3, 6 − 2]", "= [3 2; 1 4]"] })], trap: "The order matters. B − A would give the answer with every sign reversed." },
    { gen: function (R, S) {
        var a = R.int(1, 9), b = R.int(1, 9), c = R.int(1, 9), d = R.int(1, 9), det = a * d - b * c;
        return {
          q: "Find the determinant of the matrix [" + a + " " + b + "; " + c + " " + d + "].",
          correct: S.num(det), wrong: S.distract(S.num(det), [S.num(a * d + b * c), S.num(b * c - a * d), S.num(a * b - c * d), S.num(a * c - b * d), S.num(a * d)]),
          explanation: "The determinant of [a b; c d] is ad − bc = " + a + " × " + d + " − " + b + " × " + c + " = " + (a * d) + " − " + (b * c) + " = " + S.num(det) + ".",
          steps: [st("Write the determinant with straight bars and use ad − bc.", { eq: ["bar[" + a + " " + b + "; " + c + " " + d + "] = (" + a + " × " + d + ") − (" + b + " × " + c + ")", "= " + (a * d) + " − " + (b * c), "= " + S.num(det)] })],
          trap: "Multiply down the main diagonal first, then subtract the product of the other diagonal. Reversing the order changes the sign."
        };
      } },
    { gen: function (R, S) {
        var a, b, c, d, det, tries = 0;
        do { a = R.int(-3, 5); b = R.int(-4, 4); c = R.int(-4, 4); d = R.int(-3, 5); det = a * d - b * c; tries++; } while ((b === 0 || c === 0 || a === d || (det !== 1 && det !== -1 && det !== 2)) && tries < 4000);
        function inv(x, y, z, w, dt) { var rows = [[w, -y], [-z, x]]; return dt === 1 ? mtx(rows) : dt === -1 ? mtx(rows.map(function (r) { return r.map(function (v) { return -v; }); })) : S.frac(1, dt) + " " + mtx(rows); }
        var right = inv(a, b, c, d, det), sc = det === 1 || det === -1 ? "" : "1/2 ";
        return {
          q: "Find the inverse of the matrix [" + a + " " + b + "; " + c + " " + d + "].",
          correct: right,
          wrong: S.distract(right, [sc + mtx([[a, -b], [-c, d]]), sc + mtx([[d, b], [c, a]]), mtx([[d, -b], [-c, a]]), sc + mtx([[a, b], [c, d]]), sc + mtx([[-d, b], [c, -a]])]),
          explanation: "The determinant is " + a + " × " + d + " − " + b + " × " + c + " = " + det + ". Swap " + a + " and " + d + ", change the signs of " + b + " and " + c + ", then divide every entry by " + det + ".",
          steps: [st("Find the determinant.", { eq: ["bar[" + a + " " + b + "; " + c + " " + d + "] = (" + a + " × " + d + ") − (" + b + " × " + c + ")", "= " + det] }), "Swap the entries on the main diagonal and change the signs of the other two entries.", st("Divide every entry by the determinant.", { eq: ["Inverse = 1/" + det + " × " + mtx([[d, -b], [-c, a]]), "= " + right] })],
          trap: "Swap the entries on the main diagonal, but only change the signs of the other diagonal. Do not forget to divide by the determinant."
        };
      } },
    { gen: function (R, S) {
        var A, B, P, Q2, tries = 0;
        do { A = [[R.int(0, 4), R.int(0, 4)], [R.int(0, 4), R.int(0, 4)]]; B = [[R.int(0, 4), R.int(0, 4)], [R.int(0, 4), R.int(0, 4)]]; P = prod(A, B); Q2 = prod(B, A); tries++; } while ((mtx(P) === mtx(Q2) || mtx(P) === mtx(entrywise(A, B))) && tries < 500);
        function prod(X, Y) { return [[X[0][0] * Y[0][0] + X[0][1] * Y[1][0], X[0][0] * Y[0][1] + X[0][1] * Y[1][1]], [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[1][0] * Y[0][1] + X[1][1] * Y[1][1]]]; }
        function entrywise(X, Y) { return [[X[0][0] * Y[0][0], X[0][1] * Y[0][1]], [X[1][0] * Y[1][0], X[1][1] * Y[1][1]]]; }
        function sum(X, Y) { return [[X[0][0] + Y[0][0], X[0][1] + Y[0][1]], [X[1][0] + Y[1][0], X[1][1] + Y[1][1]]]; }
        return {
          q: "Find the product AB, where A = " + mtx(A) + " and B = " + mtx(B) + ".",
          correct: mtx(P), wrong: S.distract(mtx(P), [mtx(Q2), mtx(entrywise(A, B)), mtx(sum(A, B)), mtx([[P[0][0], P[1][0]], [P[0][1], P[1][1]]])]),
          explanation: "Multiply each row of A by each column of B and add the products. The product is " + mtx(P) + ".",
          steps: [st("Multiply each row of A by each column of B.", { table: { head: ["Entry", "Working", "Result"], rows: [["Row 1, column 1", A[0][0] + " × " + B[0][0] + " + " + A[0][1] + " × " + B[1][0], String(P[0][0])], ["Row 1, column 2", A[0][0] + " × " + B[0][1] + " + " + A[0][1] + " × " + B[1][1], String(P[0][1])], ["Row 2, column 1", A[1][0] + " × " + B[0][0] + " + " + A[1][1] + " × " + B[1][0], String(P[1][0])], ["Row 2, column 2", A[1][0] + " × " + B[0][1] + " + " + A[1][1] + " × " + B[1][1], String(P[1][1])]] } }), st("Place the four results in position.", { eq: ["AB = " + mtx(P)] })],
          trap: "The order matters. BA is " + mtx(Q2) + ", which is a different matrix from AB."
        };
      } },
    { gen: function (R, S) {
        var p = R.int(2, 5), n = R.int(2, 5), k0 = R.int(2, 6), m = k0 * p, k = k0 * n;
        return {
          q: "For what value of k is the matrix [k " + m + "; " + n + " " + p + "] singular?",
          correct: String(k), wrong: S.distract(String(k), [String(m * n), String(k0), String(m + n), String(k + 1), String(k * p)]),
          explanation: "A matrix is singular when its determinant is zero. " + p + "k − " + (m * n) + " = 0 gives k = " + k + ".",
          steps: [{ eq: ["bar[k " + m + "; " + n + " " + p + "] = " + p + "k − (" + m + " × " + n + ")", p + "k − " + (m * n) + " = 0", p + "k = " + (m * n), "k = " + k] }],
          trap: "Singular means the determinant is zero. Set ad − bc equal to 0 and solve for k."
        };
      } }
  ];

   // ======================= TRIGONOMETRY =======================
  Q.trigonometry = [
    { q: "Find the value of sin 30°.", options: ["1/2", "√3/2", "1", "√3/3"], answer: 0,
      explanation: "In the 30°, 60°, 90° triangle with sides 1, √3 and 2, the side opposite 30° is 1 and the hypotenuse is 2. So sin 30° = 1/2.",
      steps: [st("Use the exact values of the special angles.", { table: { head: ["Angle", "sin", "cos", "tan"], rows: [["30°", "1/2", "√3/2", "√3/3"], ["45°", "√2/2", "√2/2", "1"], ["60°", "√3/2", "1/2", "√3"]] } }), "From the table, sin 30° = 1/2."], trap: "sin 60° is √3/2. Do not swap the values for 30° and 60°." },
    { q: "Find the value of tan 45°.", options: ["1", "0", "√3", "1/2"], answer: 0,
      explanation: "At 45° the opposite side and the adjacent side are equal, so tan 45° = opposite ÷ adjacent = 1.",
      steps: ["Draw a right triangle with two equal legs.", "tan 45° = 1."], trap: "tan 0° is 0 and tan 60° is √3. Only 45° gives exactly 1." },
    { diagram: { type: "rtri", angle: "30°", hyp: "10 cm", opp: "?" }, q: "A right angled triangle has a hypotenuse of 10 cm and an angle of 30°. Find the side opposite the 30° angle.", options: ["5 cm", "5√3 cm", "10 cm", "20 cm"], answer: 0,
      explanation: "opposite = hypotenuse × sin 30° = 10 × 1/2 = 5 cm.",
      steps: [{ eq: ["sin 30° = opposite/10", "opposite = 10 × sin 30°", "= 10 × 1/2", "= 5 cm"] }, "The diagram shows which side is opposite the angle."], trap: "5√3 is the side opposite 60°, not 30°." },
    { diagram: { type: "rtri", angle: "θ", hyp: "5", opp: "3" }, q: "In a right angled triangle the hypotenuse is 5 and the side opposite θ is 3. Find sin θ.", options: ["3/5", "4/5", "3/4", "5/3"], answer: 0,
      explanation: "sin θ = opposite ÷ hypotenuse = 3/5. The other side is 4, since 3² + 4² = 5².",
      steps: ["Use sin θ = opposite ÷ hypotenuse.", "sin θ = 3/5."], trap: "4/5 is cos θ, and 3/4 is tan θ." },
    { diagram: { type: "rtri", angle: "θ", opp: "20 m", adj: "20 m" }, q: "A tower is 20 m high. From a point on level ground 20 m from the foot of the tower, find the angle of elevation of the top.", options: ["45°", "30°", "60°", "90°"], answer: 0,
      explanation: "tan θ = height ÷ distance = 20 ÷ 20 = 1. Since tan 45° = 1, the angle is 45°.",
      steps: [{ eq: ["tan θ = opposite/adjacent", "= 20/20", "= 1", "θ = 45°"] }, "The height and the distance along the ground are the two legs of the triangle."], trap: "Use tan because the height and the distance along the ground are the two legs." },
    { q: "Simplify sin²θ + cos²θ.", options: ["1", "0", "2", "tan²θ"], answer: 0,
      explanation: "This is the basic identity of trigonometry. For any angle θ, sin²θ + cos²θ = 1.",
      steps: ["Recall the identity for any angle θ.", "sin²θ + cos²θ = 1."], trap: "The identity holds for every angle, not only for special angles." },
    { q: "If 2 sin x = √3 and x is between 0° and 90°, find x.", options: ["60°", "30°", "45°", "90°"], answer: 0,
      explanation: "sin x = √3/2. The acute angle with this sine is 60°.",
      steps: ["Divide both sides by 2: sin x = √3/2.", "From the special angles, x = 60°."], trap: "sin 30° is 1/2. Match √3/2 with 60°." },
    { gen: function (R, S) {
        var a = R.pick([4, 6, 8, 10, 12]), b = R.pick([6, 10, 14, 20]), C = R.pick([30, 150]), A = a * b / 4;
        return {
          q: "Find the area of triangle ABC in which AB = " + a + " cm, AC = " + b + " cm and angle A = " + C + "°. (sin " + C + "° = 1/2)",
          correct: tidy(A) + " cm²", wrong: S.distract(tidy(A) + " cm²", [tidy(a * b / 2) + " cm²", tidy(a * b) + " cm²", tidy(A / 2) + " cm²", tidy(a * b * Math.sqrt(3) / 4) + " cm²"]),
          explanation: "Area = ½ × AB × AC × sin A = ½ × " + a + " × " + b + " × 1/2 = " + tidy(A) + " cm².",
          steps: [{ eq: ["Area = ½ab sin C", "= ½ × " + a + " × " + b + " × 1/2", "= " + tidy(A) + " cm²"] }, "Use the angle that lies between the two given sides."],
          trap: "The angle must be between the two sides used. The answer is ½ab sin C, not ab sin C."
        };
      } },
    { gen: function (R, S) {
        var th = R.pick([30, 45, 60, 75, 110, 135, 160, 200, 225, 250, 290, 310, 340]), back = th >= 180 ? th - 180 : th + 180;
        function b3(v) { return (v < 10 ? "00" : v < 100 ? "0" : "") + v + "°"; }
        return {
          q: "The bearing of B from A is " + b3(th) + ". Find the bearing of A from B.",
          correct: b3(back), wrong: S.distract(b3(back), [b3(360 - th), b3(th), b3((th + 90) % 360), b3((back + 10) % 360)]),
          explanation: "A back bearing differs from the forward bearing by 180°. " + (th >= 180 ? th + "° " + M + " 180° = " + back + "°" : th + "° + 180° = " + back + "°") + ". Written with three figures it is " + b3(back) + ".",
          steps: [{ eq: [th >= 180 ? "Bearing is 180° or more, so subtract 180°" : "Bearing is less than 180°, so add 180°", (th >= 180 ? th + "° " + M + " 180°" : th + "° + 180°") + " = " + back + "°"] }, "Write bearings with three figures, for example 045° or 060°."],
          trap: "Add 180° when the bearing is less than 180° and subtract 180° when it is more."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(3, 12), b = 2 * a;
        return {
          q: "In triangle ABC, angle A = 30°, angle B = 90° and BC = " + a + " cm. Find AC.",
          correct: b + " cm", wrong: S.distract(b + " cm", [a + " cm", (a * 2 + 1) + " cm", tidy(a * Math.sqrt(3)) + " cm", (a / 2) + " cm"]),
          explanation: "Use the sine rule: AC/sin 90° = BC/sin 30°. So AC = " + a + " × 1 ÷ (1/2) = " + b + " cm.",
          steps: [{ eq: ["AC/sin B = BC/sin A", "AC/sin 90° = " + a + "/sin 30°", "AC = " + a + " × 1 ÷ 0.5", "AC = " + b + " cm"] }, "Match each side with the sine of the angle opposite to it."],
          trap: "Each side is paired with the angle opposite to it. BC is opposite angle A."
        };
      } },
    { gen: function (R, S) {
        var t = R.pick([[60, 3, 8, 7], [60, 5, 8, 7], [60, 7, 15, 13], [120, 3, 5, 7], [120, 7, 8, 13]]), A = t[0], b = t[1], c = t[2], a = t[3];
        return {
          q: "In triangle ABC, b = " + b + " cm, c = " + c + " cm and angle A = " + A + "°. Find a. (cos " + A + "° = " + (A === 60 ? "1/2" : M + "1/2") + ")",
          correct: a + " cm", wrong: S.distract(a + " cm", [(b + c) + " cm", (c - b) + " cm", tidy(Math.sqrt(b * b + c * c)) + " cm", (a + 1) + " cm"]),
          explanation: "Use the cosine rule: a² = b² + c² " + M + " 2bc cos A = " + (b * b) + " + " + (c * c) + " " + M + " 2(" + b + ")(" + c + ")(" + (A === 60 ? "1/2" : M + "1/2") + ") = " + (a * a) + ". So a = " + a + " cm.",
          steps: [{ eq: ["a² = b² + c² " + M + " 2bc cos A", "= " + (b * b) + " + " + (c * c) + " " + M + " 2 × " + b + " × " + c + " × (" + (A === 60 ? "1/2" : M + "1/2") + ")", "= " + (a * a), "a = " + a + " cm"] }, "The side a is opposite angle A."],
          trap: "Keep the sign of cos A. For 120° it is negative, so the last term is added."
        };
      } },
    { gen: function (R, S) {
        var it = R.pick([["sin 150°", "1/2"], ["cos 120°", M + "1/2"], ["tan 135°", M + "1"], ["sin 210°", M + "1/2"], ["cos 300°", "1/2"], ["tan 225°", "1"], ["sin 240°", M + "√3/2"], ["cos 135°", M + "√2/2"], ["tan 120°", M + "√3"], ["sin 300°", M + "√3/2"]]);
        var pool = ["1/2", M + "1/2", "1", M + "1", "√3/2", M + "√3/2", "√2/2", M + "√2/2", "√3", M + "√3"];
        return {
          q: "Find the value of " + it[0] + ".",
          correct: it[1], wrong: S.distract(it[1], pool.slice().sort(function () { return Math.random() - 0.5; })),
          explanation: "Find the acute reference angle and use the sign of the quadrant. " + it[0] + " = " + it[1] + ".",
          steps: [st("Use the quadrant signs (All, Sin, Tan, Cos).", { table: { head: ["Quadrant", "Angle range", "Positive ratios"], rows: [["1st", "0° to 90°", "sin, cos, tan"], ["2nd", "90° to 180°", "sin"], ["3rd", "180° to 270°", "tan"], ["4th", "270° to 360°", "cos"]] } }), "Take the acute angle from the horizontal axis, read its value, then apply the sign."],
          trap: "The size comes from the acute reference angle but the sign depends on the quadrant."
        };
      } },
    { q: "What is the maximum value of y = 3 sin x?",
      options: ["3", "1", "6", "0"], answer: 0,
      explanation: "The value of sin x lies between " + M + "1 and 1. So 3 sin x lies between " + M + "3 and 3, and the maximum is 3.",
      steps: [st("Compare the graphs of sine and cosine.", { table: { head: ["Function", "Maximum", "Minimum", "Period"], rows: [["sin x", "1", M + "1", "360°"], ["3 sin x", "3", M + "3", "360°"], ["cos 2x", "1", M + "1", "180°"]] } })],
      trap: "The number in front of sin changes the height, called the amplitude. The number inside changes the period." }
  ];

  // ======================= CALCULUS =======================
  Q.calculus = [
    { q: "Differentiate y = 3x⁴ with respect to x.", options: ["12x³", "12x⁴", "3x³", "4x³"], answer: 0,
      explanation: "Multiply by the power and reduce the power by 1: 4 × 3 = 12 and x⁴ becomes x³. So dy/dx = 12x³.",
      steps: [{ eq: ["y = 3x⁴", "dy/dx = 4 × 3x³", "dy/dx = 12x³"] }, "Multiply the power by the number in front, then reduce the power by 1."], trap: "Do not forget to multiply by the number in front of x." },
    { q: "Find dy/dx if y = x³ − 4x + 7.", options: ["3x² − 4", "3x² + 4", "x² − 4", "3x² − 4x"], answer: 0,
      explanation: "Differentiate term by term: x³ gives 3x², 4x gives 4, and the constant 7 gives 0. So dy/dx = 3x² − 4.",
      steps: [st("Differentiate each term on its own.", { table: { head: ["Term", "Rule", "Derivative"], rows: [["x³", "3 × x²", "3x²"], ["−4x", "−4 × 1", "−4"], ["7", "constant", "0"]] } }), { eq: ["dy/dx = 3x² − 4"] }], trap: "The derivative of a constant is zero, and 4x becomes 4, not 4x." },
    { q: "Find the gradient of the curve y = x² at the point where x = 3.", options: ["6", "9", "3", "2"], answer: 0,
      explanation: "dy/dx = 2x. At x = 3 the gradient is 2 × 3 = 6.",
      steps: [{ eq: ["dy/dx = 2x", "At x = 3, dy/dx = 2 × 3", "= 6"] }, "The gradient at the point is the value of dy/dx there."], trap: "9 is the value of y at x = 3, not the gradient." },
    { q: "Find the value of x at the stationary point of y = x² − 6x + 5.", options: ["x = 3", "x = −3", "x = 6", "x = 2"], answer: 0,
      explanation: "A stationary point is where dy/dx = 0. dy/dx = 2x − 6 = 0, so x = 3.",
      steps: [{ eq: ["dy/dx = 2x − 6", "2x − 6 = 0", "2x = 6", "x = 3"] }, "A stationary point is where the gradient is zero."], trap: "Set the derivative to zero. Setting y to zero finds the roots, not the stationary point." },
    { q: "Evaluate the integral of 6x² with respect to x.", options: ["2x³ + K", "3x³ + K", "12x + K", "6x³ + K"], answer: 0,
      explanation: "Increase the power by 1 and divide by the new power: 6x³ ÷ 3 = 2x³. Add the constant K.",
      steps: ["x² becomes x³ ÷ 3.", "6 ÷ 3 = 2, so the result is 2x³ + K."], trap: "Always add the constant of integration K for an indefinite integral." },
    { q: "Evaluate the definite integral of 3x² with respect to x from x = 0 to x = 2.", options: ["8", "6", "12", "4"], answer: 0,
      explanation: "The integral of 3x² is x³. Then the value is 2³ − 0³ = 8.",
      steps: [{ eq: ["Integral of 3x² = x³", "Value = 2³ − 0³", "= 8 − 0", "= 8"] }, "Substitute the upper limit first, then subtract the value at the lower limit."], trap: "Substitute the upper limit first, then subtract the value at the lower limit." },
    { q: "Find the value of dy/dx at x = 2 if y = 5x² + 3x.", options: ["23", "13", "20", "43"], answer: 0,
      explanation: "dy/dx = 10x + 3. At x = 2 this is 20 + 3 = 23.",
      steps: [{ eq: ["dy/dx = 10x + 3", "At x = 2, dy/dx = 10(2) + 3", "= 23"] }, "Differentiate first, then substitute the value of x."], trap: "Do not drop the 3 that comes from differentiating 3x." },
    { gen: function (R, S) {
        var n = R.int(2, 5), k = R.int(2, 5), a = k * (n + 1), ans = k + "x^(" + (n + 1) + ") + c";
        return {
          q: "Evaluate the integral of " + a + "x^(" + n + ") with respect to x.",
          correct: ans, wrong: S.distract(ans, [a + "x^(" + (n + 1) + ") + c", a * n + "x^(" + (n - 1) + ") + c", k + "x^(" + n + ") + c", k + "x^(" + (n + 1) + ")"]),
          explanation: "Add 1 to the power and divide by the new power: " + a + "x^(" + (n + 1) + ")/" + (n + 1) + " = " + k + "x^(" + (n + 1) + "). Add the constant c.",
          steps: [{ eq: ["Integral of " + a + "x^(" + n + ")", "= " + a + "x^(" + (n + 1) + ")/" + (n + 1) + " + c", "= " + ans] }, "Integration reverses differentiation: raise the power by 1 and divide by it."],
          trap: "Do not forget the constant c in an indefinite integral."
        };
      } },
    { gen: function (R, S) {
        var k = R.pick([3, 6]), A = Math.pow(k, 3) / 3;
        return {
          q: "Find the area under the curve y = x² between x = 0 and x = " + k + ".",
          correct: String(A), wrong: S.distract(String(A), [String(k * k), String(k * k * k), String(A * 2), String(2 * k)]),
          explanation: "Area = the integral of x² from 0 to " + k + " = [x³/3] = " + k + "³/3 " + M + " 0 = " + (k * k * k) + "/3 = " + A + ".",
          steps: [{ eq: ["Area = integral of x² from 0 to " + k, "= [x³/3] from 0 to " + k, "= " + (k * k * k) + "/3 " + M + " 0", "= " + A + " square units"] }, "Integrate first, then substitute the upper limit and subtract the lower limit."],
          trap: "Divide by the new power 3 after integrating. Substituting x = " + k + " in x³ alone is not enough."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 6), th = R.pick([2, 3, 4, 5]), ans = a * th + " cos " + a * th + "x";
        var right = th + " cos " + th + "x";
        return {
          q: "Differentiate y = sin " + th + "x with respect to x.",
          correct: right, wrong: S.distract(right, [M + th + " cos " + th + "x", "cos " + th + "x", th + " sin " + th + "x", M + th + " sin " + th + "x"]),
          explanation: "The derivative of sin ax is a cos ax. So dy/dx = " + th + " cos " + th + "x.",
          steps: [{ eq: ["y = sin " + th + "x", "dy/dx = " + th + " cos " + th + "x"] }, "Multiply by the number in front of x."],
          trap: "The derivative of sin is cos, and the number in front of x multiplies the result."
        };
      } },
    { gen: function (R, S) {
        var b = R.pick([4, 6, 8, 10, 12]), xm = b / 2, ym = b * b / 4;
        return {
          q: "Find the maximum value of y = " + b + "x " + M + " x².",
          correct: String(ym), wrong: S.distract(String(ym), [String(xm), String(b), String(ym * 2), String(b * b)]),
          explanation: "dy/dx = " + b + " " + M + " 2x = 0, so x = " + xm + ". Then y = " + b + "(" + xm + ") " + M + " " + xm + "² = " + (b * xm) + " " + M + " " + (xm * xm) + " = " + ym + ". The coefficient of x² is negative, so this is a maximum.",
          steps: [st("Differentiate and set the gradient to zero.", { eq: ["dy/dx = " + b + " " + M + " 2x", b + " " + M + " 2x = 0", "x = " + xm] }), st("Find the value of y there.", { eq: ["y = " + b + "(" + xm + ") " + M + " (" + xm + ")²", "= " + (b * xm) + " " + M + " " + (xm * xm), "= " + ym] })],
          trap: "The question asks for the maximum value of y, not the value of x where it occurs."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 7), ans = 2 * a;
        return {
          q: "Evaluate the limit of (x² " + M + " " + (a * a) + ")/(x " + M + " " + a + ") as x tends to " + a + ".",
          correct: String(ans), wrong: S.distract(String(ans), ["0", String(a), String(a * a), String(ans + 1)]),
          explanation: "Factorise the top: x² " + M + " " + (a * a) + " = (x " + M + " " + a + ")(x + " + a + "). Cancel (x " + M + " " + a + ") to get x + " + a + ". When x = " + a + " this is " + ans + ".",
          steps: [{ eq: ["(x² " + M + " " + (a * a) + ")/(x " + M + " " + a + ") = (x " + M + " " + a + ")(x + " + a + ")/(x " + M + " " + a + ")", "= x + " + a, "At x = " + a + ": " + ans] }, "Substituting x = " + a + " at once gives 0/0. Factorise and cancel first."],
          trap: "A limit of 0/0 does not mean zero. Factorise, cancel, then substitute."
        };
      } },
    { gen: function (R, S) {
        var r = R.int(2, 6), rate = R.int(2, 5), ans = 2 * 22 / 7 * r * rate;
        return {
          q: "The radius of a circle is increasing at " + rate + " cm per second. Find the rate of increase of the circumference when the radius is " + r + " cm. (Take π = 22/7; the circumference C = 2πr)",
          correct: tidy(2 * 22 / 7 * rate) + " cm per second", wrong: S.distract(tidy(2 * 22 / 7 * rate) + " cm per second", [tidy(ans) + " cm per second", rate + " cm per second", tidy(22 / 7 * rate) + " cm per second", tidy(2 * 22 / 7 * r) + " cm per second"]),
          explanation: "dC/dt = (dC/dr) × (dr/dt) = 2π × " + rate + " = " + tidy(2 * 22 / 7 * rate) + " cm per second. The radius value does not affect the answer here.",
          steps: [{ eq: ["C = 2πr", "dC/dr = 2π", "dC/dt = 2π × " + rate + " = " + tidy(2 * 22 / 7 * rate)] }, "Chain rule: rate of C = (change of C with r) × (rate of r)."],
          trap: "For the circumference the rate does not depend on r. It would for the area."
        };
      } }
  ];

  // ======================= STATISTICS =======================
  Q.statistics = [
    { gen: function (R, S) {
        var arr = [R.int(2, 6), R.int(7, 10), R.int(11, 15), R.int(16, 20), R.int(21, 25)];
        var sum = arr.reduce(function (a, b) { return a + b; }, 0), mean = sum / arr.length;
        return {
          q: "Find the mean of the numbers: " + arr.join(", ") + ".",
          correct: S.num(mean, 2), wrong: S.distract(S.num(mean, 2), [S.num(mean + 2, 2), S.num(mean - 1, 2), S.num(sum, 2), S.num(mean * 2, 2)]),
          explanation: "Sum = " + sum + ". Number of items = " + arr.length + ". Mean = sum ÷ count = " + sum + " ÷ " + arr.length + " = " + S.num(mean, 2) + ".",
          steps: [st("Add all the numbers.", { eq: ["Sum = " + arr.join(" + "), "= " + sum] }), st("Divide the sum by the number of items.", { eq: ["Mean = Sum/Count", "= " + sum + "/" + arr.length, "= " + S.num(mean, 2)] })],
          trap: "Count all the items correctly for the denominator."
        };
      } },
    { q: "Find the median of the scores: 4, 9, 2, 7, 5, 8, 1.", options: ["5", "6", "7", "4"], answer: 0,
      explanation: "Arrange in order: 1, 2, 4, 5, 7, 8, 9. There are 7 numbers, so the median is the 4th term, which is 5.",
      steps: [st("Arrange the scores in order, smallest first.", { table: { head: ["Position", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th"], rows: [["Score", "1", "2", "4", "5", "7", "8", "9"]], compact: true } }), { eq: ["Middle position = (7 + 1)/2 = 4th", "Median = 5"] }], trap: "Always arrange the numbers in order before choosing the middle one." },
    { q: "Find the mode of the scores: 2, 3, 3, 5, 3, 7, 5.", options: ["3", "5", "2", "7"], answer: 0,
      explanation: "The mode is the value that occurs most often. 3 occurs three times, 5 occurs twice and the others once.",
      steps: [st("Count how often each score appears.", { table: { head: ["Score", "Frequency"], rows: [["2", "1"], ["3", "3"], ["5", "2"], ["7", "1"]], compact: true } }), "The highest frequency is 3, and it belongs to the score 3. So the mode is 3."], trap: "The mode is the most frequent value itself, not how many times it occurs." },
    { q: "Find the median of 3, 5, 7, 9, 11, 13.", options: ["8", "7", "9", "6"], answer: 0,
      explanation: "There are 6 numbers, so the median is the mean of the 3rd and 4th terms: (7 + 9) ÷ 2 = 8.",
      steps: ["There are six values, so there are two middle values: the 3rd is 7 and the 4th is 9.", { eq: ["Median = (7 + 9)/2", "= 16/2", "= 8"] }], trap: "With an even number of values the median is the mean of the two middle values." },
    { q: "Find the range of the scores: 12, 5, 9, 20, 3.", options: ["17", "20", "15", "23"], answer: 0,
      explanation: "Range = highest − lowest = 20 − 3 = 17.",
      steps: ["The highest score is 20 and the lowest score is 3.", { eq: ["Range = highest − lowest", "= 20 − 3", "= 17"] }], trap: "The range is a difference, not the highest value." },
    { q: "The mean of 4 numbers is 10. When a fifth number 20 is added, find the new mean.", options: ["12", "15", "11", "13"], answer: 0,
      explanation: "The sum of the first four numbers is 4 × 10 = 40. With 20 added the sum is 60 for 5 numbers, so the mean is 60 ÷ 5 = 12.",
      steps: [{ eq: ["Old total = 4 × 10 = 40", "New total = 40 + 20 = 60", "New mean = 60/5 = 12"] }], trap: "Do not average 10 and 20. Use the totals and the new count." },
    { q: "The mean of 3, x, 9 and 5 is 6. Find x.", options: ["7", "6", "8", "5"], answer: 0,
      explanation: "The sum must be 4 × 6 = 24. So 3 + x + 9 + 5 = 24, which gives 17 + x = 24 and x = 7.",
      steps: [{ eq: ["Total = 4 × 6 = 24", "3 + x + 9 + 5 = 24", "17 + x = 24", "x = 7"] }], trap: "Multiply the mean by the number of values to get the total first." },
    { gen: function (R, S) {
        var xs, fs, nv = R.int(4, 5), st0 = R.int(1, 6), step = R.pick([1, 1, 2]), t = 0, sf, sfx;
        do { xs = []; fs = []; sf = 0; sfx = 0; for (var i = 0; i < nv; i++) { xs.push(st0 + i * step); var f = R.int(2, 9); fs.push(f); sf += f; sfx += f * xs[i]; } t++; } while (sfx % sf !== 0 && t < 600);
        var mean = sfx / sf, plain = xs.reduce(function (a, b) { return a + b; }, 0) / nv;
        return {
          q: "The table shows the scores of a group of students in a test. Find the mean score.",
          table: freqTable(xs, fs),
          correct: S.num(mean, 2), wrong: S.distract(S.num(mean, 2), [S.num(plain, 2), S.num(sfx / nv, 2), S.num(sfx, 2), S.num(mean + 1, 2), S.num(sf / nv, 2)]),
          explanation: "Multiply each score by its frequency, add the results to get Σfx = " + sfx + ", and divide by the total frequency Σf = " + sf + ". The mean is " + sfx + " ÷ " + sf + " = " + S.num(mean, 2) + ".",
          steps: [st("Add a column for fx and total the f column and the fx column.", { table: { head: ["Score (x)", "Frequency (f)", "fx"], rows: xs.map(function (x, i) { return [String(x), String(fs[i]), String(x * fs[i])]; }).concat([["Total", String(sf), String(sfx)]]) } }), st("Use the mean formula for a frequency table.", { eq: ["Mean = Σfx/Σf", "= " + sfx + "/" + sf, "= " + S.num(mean, 2)] })],
          trap: "Divide by the total frequency Σf, not by the number of different scores in the table."
        };
      } },
    { gen: function (R, S) {
        var xs, fs, nv = R.int(4, 5), st0 = R.int(1, 6), sf, i, t = 0;
        do { xs = []; fs = []; sf = 0; for (i = 0; i < nv; i++) { xs.push(st0 + i); fs.push(R.int(2, 9)); sf += fs[i]; } t++; } while (sf % 2 === 0 && t < 300);
        var cf = [], run = 0, pos = (sf + 1) / 2, med = xs[0], modeX = xs[0], mf = 0;
        for (i = 0; i < nv; i++) { run += fs[i]; cf.push(run); if (fs[i] > mf) { mf = fs[i]; modeX = xs[i]; } }
        for (i = 0; i < nv; i++) { if (cf[i] >= pos) { med = xs[i]; break; } }
        return {
          q: "The table shows the scores of " + sf + " students in a quiz. Find the median score.",
          table: freqTable(xs, fs),
          correct: String(med), wrong: S.distract(String(med), [String(modeX), String(xs[Math.floor(nv / 2)]), String(med + 1), String(med - 1), String(pos)]),
          explanation: "The total frequency is " + sf + ", so the median is the " + pos + "th score. The cumulative frequency first reaches " + pos + " or more at the score " + med + ".",
          steps: [st("Add a column for the cumulative frequency (cf).", { table: { head: ["Score (x)", "Frequency (f)", "Cumulative frequency (cf)"], rows: xs.map(function (x, i) { return [String(x), String(fs[i]), String(cf[i])]; }) } }), { eq: ["Total frequency = " + sf, "Median position = (" + sf + " + 1)/2 = " + pos + "th"] }, "Find the first row whose cumulative frequency is " + pos + " or more. It is the row for the score " + med + ", so the median is " + med + "."],
          trap: "The median is a score, not the position. The position is only used to find the score."
        };
      } },
    { gen: function (R, S) {
        var w = 5, lo = R.pick([1, 6, 11]), nc = 4, cls = [], mids = [], fs = [], sf = 0, sfx = 0, i;
        for (i = 0; i < nc; i++) { var a = lo + i * w, b = a + w - 1; cls.push(a + " to " + b); mids.push((a + b) / 2); var f = R.int(2, 9); fs.push(f); sf += f; sfx += f * mids[i]; }
        var mean = sfx / sf, lowMean = fs.reduce(function (s0, f0, k) { return s0 + f0 * (lo + k * w); }, 0) / sf;
        return {
          q: "The table shows the marks of a group of students. Estimate the mean mark.",
          table: { head: ["Marks", "Frequency (f)"], rows: cls.map(function (c, k) { return [c, String(fs[k])]; }) },
          correct: S.num(mean, 1), wrong: S.distract(S.num(mean, 1), [S.num(lowMean, 1), S.num(mean + w, 1), S.num(mean - 1, 1), S.num(sfx / nc, 1), S.num(mean + 1, 1)]),
          explanation: "For grouped data use the midpoint of each class as x. Then Σfx = " + sfx + " and Σf = " + sf + ", so the estimated mean is " + sfx + " ÷ " + sf + " = " + S.num(mean, 1) + ".",
          steps: [st("Find the midpoint x of each class, then work out fx.", { table: { head: ["Marks", "Frequency (f)", "Midpoint (x)", "fx"], rows: cls.map(function (c, k) { return [c, String(fs[k]), String(mids[k]), String(fs[k] * mids[k])]; }).concat([["Total", String(sf), "", String(sfx)]]) } }), { eq: ["Mean = Σfx/Σf", "= " + sfx + "/" + sf, "= " + S.num(mean, 1)] }],
          trap: "Use the midpoint of each class, not the lower limit, because the real scores lie anywhere inside the class."
        };
      } },
    { gen: function (R, S) {
        var w = 10, lo = 1, nc = 4, cls = [], fs = [], cf = [], run = 0, i, k = R.int(1, 3);
        for (i = 0; i < nc; i++) { cls.push((lo + i * w) + " to " + (lo + (i + 1) * w - 1)); fs.push(R.int(3, 12)); run += fs[i]; cf.push(run); }
        var upper = lo + (k + 1) * w - 1, ans = cf[k];
        return {
          q: "The table shows the marks of " + run + " students in an examination. How many students scored " + upper + " marks or less?",
          table: { head: ["Marks", "Frequency (f)"], rows: cls.map(function (c, j) { return [c, String(fs[j])]; }) },
          correct: String(ans), wrong: S.distract(String(ans), [String(fs[k]), String(run - ans), String(cf[k - 1] !== undefined ? cf[k - 1] : fs[0] + 1), String(ans + 1), String(run)]),
          explanation: "Add the frequencies of every class up to and including " + cls[k] + ". The cumulative frequency is " + cf.slice(0, k + 1).map(function (x, j) { return fs[j]; }).join(" + ") + " = " + ans + ".",
          steps: [st("Add a cumulative frequency column. Each entry adds the new frequency to the total so far.", { table: { head: ["Marks", "Frequency (f)", "Cumulative frequency"], rows: cls.map(function (c, j) { return [c, String(fs[j]), String(cf[j])]; }) } }), "The row for " + cls[k] + " ends at " + upper + " marks, and its cumulative frequency is " + ans + ". So " + ans + " students scored " + upper + " marks or less."],
          trap: "Cumulative means everything up to that class. The frequency of one class on its own is not enough."
        };
      } },
    { gen: function (R, S) {
        var m = R.int(5, 12), d = [], i, sum, tries = 0;
        do { d = []; sum = 0; for (i = 0; i < 4; i++) { d.push(R.int(-4, 4)); sum += d[i]; } d.push(-sum); tries++; } while ((Math.abs(d[4]) > 5 || d.every(function (v) { return v === 0; })) && tries < 500);
        var xs = d.map(function (v) { return m + v; }), n = 5, sq = d.reduce(function (s0, v) { return s0 + v * v; }, 0), vr = sq / n, tot = m * n;
        return {
          q: "Find the variance of the numbers " + xs.join(", ") + ".",
          correct: S.num(vr, 2), wrong: S.distract(S.num(vr, 2), [S.num(Math.sqrt(vr), 2), S.num(sq / (n - 1), 2), S.num(sq, 2), S.num(vr + 1, 2), S.num(vr * 2, 2)]),
          explanation: "The mean is " + tot + " ÷ " + n + " = " + m + ". The squared deviations add up to " + sq + ". The variance is " + sq + " ÷ " + n + " = " + S.num(vr, 2) + ".",
          steps: [st("Find the mean, then find each deviation d = x − mean.", { eq: ["Mean = " + tot + "/" + n + " = " + m] }), st("Square each deviation and add.", { table: { head: ["x", "d = x − " + m, "d²"], rows: xs.map(function (x, j) { return [String(x), S.num(d[j]), String(d[j] * d[j])]; }).concat([["Total", "0", String(sq)]]) } }), { eq: ["Variance = Σd²/n", "= " + sq + "/" + n, "= " + S.num(vr, 2)] }],
          trap: "Divide by the number of items. The square root is the standard deviation, which is a different measure."
        };
      } },
    { q: "Find the standard deviation of the numbers 2, 4, 4, 4, 5, 5, 7, 9.", options: ["2", "4", "√5", "3"], answer: 0,
      explanation: "The mean is 40 ÷ 8 = 5. The squared deviations add up to 32, so the variance is 32 ÷ 8 = 4 and the standard deviation is the square root of 4, which is 2.",
      steps: [st("The mean is 40/8 = 5. Work out each deviation and its square.", { table: { head: ["x", "d = x − 5", "d²"], rows: [["2", "−3", "9"], ["4", "−1", "1"], ["4", "−1", "1"], ["4", "−1", "1"], ["5", "0", "0"], ["5", "0", "0"], ["7", "2", "4"], ["9", "4", "16"], ["Total", "0", "32"]] } }), { eq: ["Variance = Σd²/n = 32/8 = 4", "Standard deviation = √4 = 2"] }], trap: "The standard deviation is the square root of the variance. Stopping at 4 gives the variance only." },
    { gen: function (R, S) {
        var fs = [R.int(2, 6), R.int(4, 9), R.int(5, 12), R.int(3, 8)], cls = ["1 to 10", "11 to 20", "21 to 30", "31 to 40"], cf = [], t = 0;
        fs.forEach(function (f) { t += f; cf.push(t); });
        var half = t / 2, idx = 0; while (cf[idx] < half) idx++;
        return {
          table: { head: ["Class", "Frequency", "Cumulative frequency"], rows: cls.map(function (c, i) { return [c, String(fs[i]), String(cf[i])]; }) },
          q: "The table shows the marks of " + t + " students. In which class does the median lie?",
          correct: cls[idx], wrong: S.distract(cls[idx], cls),
          explanation: "The median is the " + (t / 2) + "th value, using " + t + " ÷ 2. The cumulative frequencies are " + cf.join(", ") + ". The first one that reaches " + (t / 2) + " is " + cf[idx] + ", so the median lies in the class " + cls[idx] + ".",
          steps: [{ eq: ["Total = " + t, "Median position = " + t + "/2 = " + (t / 2)] }, st("Find the first class whose cumulative frequency reaches " + (t / 2) + ".", { table: { head: ["Class", "Cumulative frequency", "Reaches " + (t / 2) + "?"], rows: cls.map(function (c, i) { return [c, String(cf[i]), cf[i] >= half ? "Yes" : "No"]; }) } })],
          trap: "The median class is the class where the cumulative frequency first reaches half of the total, not the class with the highest frequency."
        };
      } },
    { gen: function (R, S) {
        var n = R.pick([8, 12, 16, 20, 40]), k = R.pick([1, 3]), pos = k * n / 4;
        return {
          q: "From an ogive (cumulative frequency curve) of " + n + " students, the " + (k === 1 ? "lower" : "upper") + " quartile is read at which cumulative frequency?",
          correct: String(pos), wrong: S.distract(String(pos), [String(n / 2), String(n / 4 + n / 2 + 1), String(n), String(pos + 2)]),
          explanation: "The " + (k === 1 ? "lower quartile Q₁" : "upper quartile Q₃") + " is at " + k + "/4 of the total. So read the curve at " + k + "/4 × " + n + " = " + pos + ".",
          steps: [st("Match each measure with its position on the ogive.", { table: { head: ["Measure", "Position", "Value"], rows: [["Q₁", "N/4", String(n / 4)], ["Median", "N/2", String(n / 2)], ["Q₃", "3N/4", String(3 * n / 4)]] } })],
          trap: "Quartiles are read from the vertical axis, then across to the curve and down to the horizontal axis."
        };
      } }
  ];

  // ===================== Syllabus expansion: new topics =====================
  function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
  function lin(m, c) {
    if (m === 0) return "y = " + SW.num(c);
    var mt = m === 1 ? "x" : m === -1 ? M + "x" : SW.num(m) + "x";
    return "y = " + mt + (c === 0 ? "" : " " + (c < 0 ? M : "+") + " " + Math.abs(c));
  }
  function pt(x, y) { return "(" + SW.num(x) + ", " + SW.num(y) + ")"; }
  function poly(cs) {
    var deg = cs.length - 1, out = "";
    cs.forEach(function (c, i) {
      var p = deg - i; if (c === 0) return;
      var a = Math.abs(c), body = (a === 1 && p > 0) ? "" : String(a);
      var v = p === 0 ? "" : p === 1 ? "x" : p === 2 ? "x²" : "x³";
      out += (out === "" ? (c < 0 ? M : "") : " " + (c < 0 ? M : "+") + " ") + body + v;
    });
    return out || "0";
  }
  function tidy(v) { return String(+v.toFixed(4)); }

  // ---------- Binary operations ----------
  Q["binaryops"] = [
    { gen: function (R, S) {
        var a = R.int(2, 9);
        return {
          q: "A binary operation * is defined on the real numbers by x * y = x + y " + M + " " + a + ". Find the identity element.",
          correct: String(a), wrong: S.distract(String(a), [M + a, "0", "1", String(2 * a)]),
          explanation: "The identity element e satisfies x * e = x. So x + e " + M + " " + a + " = x, which gives e = " + a + ".",
          steps: [{ eq: ["x * e = x", "x + e " + M + " " + a + " = x", "e = " + a] }, "Cancel x from both sides to find e."],
          trap: "Do not choose 0 automatically. The identity depends on the rule that defines the operation."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 6), b = R.int(1, 9), inv = 2 * a - b;
        return {
          q: "The operation * on the real numbers is defined by x * y = x + y " + M + " " + a + ". The identity element is " + a + ". Find the inverse of " + b + ".",
          correct: S.num(inv), wrong: S.distract(S.num(inv), [S.num(-b), S.num(a - b), S.num(b), S.num(a + b), S.num(2 * a + b)]),
          explanation: "The inverse x' satisfies " + b + " * x' = " + a + ". So " + b + " + x' " + M + " " + a + " = " + a + ", and x' = " + S.num(inv) + ".",
          steps: [{ eq: [b + " * x' = " + a, b + " + x' " + M + " " + a + " = " + a, "x' = " + a + " + " + a + " " + M + " " + b, "x' = " + S.num(inv)] }, "The inverse combines with the element to give the identity."],
          trap: "The inverse is the element that gives the identity, not zero."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 5), b = R.int(2, 5), m = R.int(2, 7), n = R.int(2, 7);
        while (m === n) n = R.int(2, 7);
        var ans = a * m + b * n;
        return {
          q: "The operation * is defined by x * y = " + a + "x + " + b + "y. Evaluate " + m + " * " + n + ".",
          correct: String(ans), wrong: S.distract(String(ans), [String(a * n + b * m), String(m + n), String(a * m * b * n), String(ans + a), String(ans - b)]),
          explanation: "Replace x with " + m + " and y with " + n + ": " + a + "(" + m + ") + " + b + "(" + n + ") = " + (a * m) + " + " + (b * n) + " = " + ans + ".",
          steps: [{ eq: [m + " * " + n + " = " + a + "(" + m + ") + " + b + "(" + n + ")", "= " + (a * m) + " + " + (b * n), "= " + ans] }, "The first number goes in the place of x and the second goes in the place of y."],
          trap: "Order matters. The result of " + n + " * " + m + " is not the same, because this operation is not commutative."
        };
      } },
    { q: "The operation * is defined on the real numbers by x * y = x + y + xy. Which statement is true?",
      options: ["It is commutative and associative", "It is commutative but not associative", "It is associative but not commutative", "It is neither commutative nor associative"], answer: 0,
      explanation: "x * y = x + y + xy equals y * x, so it is commutative. It also equals (1 + x)(1 + y) " + M + " 1, and products are associative, so the operation is associative.",
      steps: [st("Test commutativity by swapping x and y.", { eq: ["y * x = y + x + yx", "= x + y + xy", "= x * y"] }), st("Rewrite the rule to test associativity.", { eq: ["x * y = (1 + x)(1 + y) " + M + " 1", "(x * y) * z = (1 + x)(1 + y)(1 + z) " + M + " 1", "x * (y * z) = (1 + x)(1 + y)(1 + z) " + M + " 1"] })],
      trap: "Showing one example is not a proof. Compare both sides in general before you decide." },
    { q: "The operation * is defined on the real numbers by x * y = x² + y². Which statement is true?",
      options: ["It is commutative but not associative", "It is commutative and associative", "It is associative but not commutative", "It is neither commutative nor associative"], answer: 0,
      explanation: "x² + y² = y² + x², so it is commutative. But (x * y) * z = (x² + y²)² + z², while x * (y * z) = x² + (y² + z²)². These are different, so it is not associative.",
      steps: [st("Check commutativity.", { eq: ["x * y = x² + y²", "y * x = y² + x² = x * y"] }), st("Check associativity with the numbers 1, 1 and 2.", { eq: ["(1 * 1) * 2 = 2 * 2 = 8", "1 * (1 * 2) = 1 * 5 = 26"] })],
      trap: "An operation can be commutative and still fail to be associative." },
    { q: "Which of these sets is closed under multiplication?",
      options: ["{" + M + "1, 0, 1}", "{0, 1, 2}", "{1, 2, 3}", "{" + M + "1, 1, 2}"], answer: 0,
      explanation: "Every product of two members of {" + M + "1, 0, 1} is " + M + "1, 0 or 1. In the other sets, 2 × 2 = 4 is not a member, so they are not closed.",
      steps: [st("Multiply every pair from the first set.", { table: { head: ["×", M + "1", "0", "1"], rows: [[M + "1", "1", "0", M + "1"], ["0", "0", "0", "0"], ["1", M + "1", "0", "1"]] } }), "Every answer in the table is in the set, so the set is closed."],
      trap: "Closed means every result stays inside the set. One result outside the set is enough to break closure." },
    { table: { head: ["*", "1", "2", "3", "4"], rows: [["1", "1", "2", "3", "4"], ["2", "2", "4", "1", "3"], ["3", "3", "1", "4", "2"], ["4", "4", "3", "2", "1"]] },
      q: "The table shows multiplication modulo 5 on the set {1, 2, 3, 4}. Find the inverse of 3.",
      options: ["2", "1", "3", "4"], answer: 0,
      explanation: "The identity is 1. The row for 3 and the column for 2 give 1, so 3 * 2 = 1. The inverse of 3 is 2.",
      steps: [st("Find the identity. The row of 1 repeats the top row, so the identity is 1.", { note: "Row 1: 1, 2, 3, 4" }), "Look along the row of 3 for the entry 1. It is under the column 2. So the inverse of 3 is 2."],
      trap: "The inverse is the element that gives the identity 1 here, not 0." },
    { gen: function (R, S) {
        var a = R.int(2, 6), x = R.int(2, 9), y = R.int(2, 9), v = x + y + a * x * y;
        return {
          q: "The operation * is defined by x * y = x + y + " + a + "xy. Evaluate " + x + " * " + y + ".",
          correct: String(v), wrong: S.distract(String(v), [String(x + y + a), String(x + y + x * y), String(a * x * y), String(v + a), String(v - a)]),
          explanation: "Substitute: " + x + " + " + y + " + " + a + " × " + x + " × " + y + " = " + (x + y) + " + " + (a * x * y) + " = " + v + ".",
          steps: [{ eq: [x + " * " + y + " = " + x + " + " + y + " + " + a + "(" + x + ")(" + y + ")", "= " + (x + y) + " + " + (a * x * y), "= " + v] }, "Multiply first, then add."],
          trap: "In " + a + "xy, multiply " + a + " by x and then by y. Do not add them."
        };
      } }
  ];

  // ---------- Coordinate geometry ----------
  Q["coordinates"] = [
    { gen: function (R, S) {
        var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), x1 = R.int(-4, 3), y1 = R.int(-4, 3), x2 = x1 + t[0], y2 = y1 + t[1];
        return {
          q: "Find the distance between the points " + pt(x1, y1) + " and " + pt(x2, y2) + ".",
          correct: String(t[2]), wrong: S.distract(String(t[2]), [String(t[0] + t[1]), String(t[2] * t[2]), String(t[1] - t[0]), String(t[2] + 1), String(t[2] - 1)]),
          explanation: "Distance = √((x₂ " + M + " x₁)² + (y₂ " + M + " y₁)²) = √(" + t[0] + "² + " + t[1] + "²) = √" + (t[0] * t[0] + t[1] * t[1]) + " = " + t[2] + ".",
          steps: [{ eq: ["Differences: " + (x2 - x1) + " and " + (y2 - y1), "d² = " + t[0] + "² + " + t[1] + "²", "d² = " + (t[0] * t[0]) + " + " + (t[1] * t[1]) + " = " + (t[0] * t[0] + t[1] * t[1]), "d = " + t[2]] }, "Find the difference in x and in y, square both, add, then take the square root."],
          trap: "Add the squares of the differences before taking the root. Do not add the differences themselves."
        };
      } },
    { gen: function (R, S) {
        var x1 = R.int(-6, 4) * 2, y1 = R.int(-5, 5) * 2, x2 = R.int(-4, 6) * 2, y2 = R.int(-5, 5) * 2;
        var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        return {
          q: "Find the midpoint of the line joining " + pt(x1, y1) + " and " + pt(x2, y2) + ".",
          correct: pt(mx, my), wrong: S.distract(pt(mx, my), [pt(x1 + x2, y1 + y2), pt(my, mx), pt(mx, y1 + y2), pt((x2 - x1) / 2, (y2 - y1) / 2), pt(mx + 1, my)]),
          explanation: "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2) = ((" + x1 + " + " + x2 + ")/2, (" + y1 + " + " + y2 + ")/2) = " + pt(mx, my) + ".",
          steps: [{ eq: ["x = (" + SW.num(x1) + " + " + SW.num(x2) + ")/2 = " + SW.num(mx), "y = (" + SW.num(y1) + " + " + SW.num(y2) + ")/2 = " + SW.num(my)] }, "The midpoint is the average of the x values and the average of the y values."],
          trap: "Add the coordinates and then halve. Subtracting gives half the length, not the middle point."
        };
      } },
    { gen: function (R, S) {
        var m = R.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]), dx = R.int(1, 4), x1 = R.int(-3, 3), y1 = R.int(-4, 4), x2 = x1 + dx, y2 = y1 + m * dx;
        return {
          q: "Find the gradient of the line joining " + pt(x1, y1) + " and " + pt(x2, y2) + ".",
          correct: String(SW.num(m)), wrong: S.distract(SW.num(m), [SW.num(-m), SW.frac(1, m), SW.frac(-1, m), SW.num(m + 1), SW.num(m * dx)]),
          explanation: "Gradient = (y₂ " + M + " y₁)/(x₂ " + M + " x₁) = (" + SW.num(y2) + " " + M + " " + SW.num(y1) + ")/(" + SW.num(x2) + " " + M + " " + SW.num(x1) + ") = " + SW.num(y2 - y1) + "/" + dx + " = " + SW.num(m) + ".",
          steps: [{ eq: ["m = (y₂ " + M + " y₁)/(x₂ " + M + " x₁)", "= (" + SW.num(y2) + " " + M + " (" + SW.num(y1) + "))/(" + SW.num(x2) + " " + M + " (" + SW.num(x1) + "))", "= " + SW.num(y2 - y1) + "/" + dx, "= " + SW.num(m)] }, "Subtract the y values and the x values in the same order."],
          trap: "Use the same order for the top and the bottom. Mixing the order changes the sign."
        };
      } },
    { gen: function (R, S) {
        var m = R.pick([-3, -2, -1, 1, 2, 3, 4]), x1 = R.int(-3, 4), y1 = R.int(-5, 5), c = y1 - m * x1;
        return {
          q: "Find the equation of the line through " + pt(x1, y1) + " with gradient " + SW.num(m) + ".",
          correct: lin(m, c), wrong: S.distract(lin(m, c), [lin(m, -c), lin(m, y1 + m * x1), lin(-m, c), lin(m, y1), lin(m, c + 1), lin(m, c - 1), lin(m + 1, c), lin(m, c + 2)]),
          explanation: "Use y " + M + " y₁ = m(x " + M + " x₁). So y " + M + " (" + SW.num(y1) + ") = " + SW.num(m) + "(x " + M + " (" + SW.num(x1) + ")). Simplify to get " + lin(m, c) + ".",
          steps: [{ eq: ["y " + M + " y₁ = m(x " + M + " x₁)", "y " + M + " (" + SW.num(y1) + ") = " + SW.num(m) + "(x " + M + " (" + SW.num(x1) + "))", lin(m, c)] }, "Substitute the point and the gradient, then make y the subject."],
          trap: "Check by substituting the point into your answer. The point must satisfy the equation."
        };
      } },
    { gen: function (R, S) {
        var m = R.int(2, 5), n = R.pick([2, 3, 4]), k = m * n;
        return {
          q: "The lines y = " + m + "x + 1 and " + n + "y = kx + 5 are parallel. Find k.",
          correct: String(k), wrong: S.distract(String(k), [String(m), String(n), String(m + n), String(k + n), String(Math.round(m / n * 100) / 100)]),
          explanation: "Parallel lines have equal gradients. The first line has gradient " + m + ". The second line is y = (k/" + n + ")x + 5/" + n + ", so k/" + n + " = " + m + " and k = " + k + ".",
          steps: [{ eq: ["Gradient of the first line = " + m, n + "y = kx + 5, so y = (k/" + n + ")x + 5/" + n, "k/" + n + " = " + m, "k = " + k] }, "Make y the subject of the second equation to read its gradient."],
          trap: "The gradient of " + n + "y = kx + 5 is k divided by " + n + ", not k itself."
        };
      } },
    { gen: function (R, S) {
        var p = R.pick([1, 2, 3, 4, 5]), q = R.pick([2, 3, 4, 5, 7]);
        while (SW.gcd(p, q) !== 1) q = R.pick([2, 3, 4, 5, 7]);
        var right = SW.frac(-q, p);
        return {
          q: "The gradient of a line is " + SW.frac(p, q) + ". Find the gradient of a line perpendicular to it.",
          correct: right, wrong: S.distract(right, [SW.frac(q, p), SW.frac(p, q), SW.frac(-p, q), SW.num(-p * q), SW.num(p * q)]),
          explanation: "For perpendicular lines the product of the gradients is " + M + "1. So the new gradient is " + M + "1 ÷ (" + SW.frac(p, q) + ") = " + right + ".",
          steps: [{ eq: ["m₁ × m₂ = " + M + "1", SW.frac(p, q) + " × m₂ = " + M + "1", "m₂ = " + right] }, "Turn the fraction upside down and change its sign."],
          trap: "Flip the fraction and change the sign. Doing only one of these is a common slip."
        };
      } },
    { gen: function (R, S) {
        var m = R.pick([2, 3, 4, -2, -3]), k = R.int(1, 6), c = -m * k;
        return {
          q: "At what point does the line " + lin(m, c) + " cross the x axis?",
          correct: pt(k, 0), wrong: S.distract(pt(k, 0), [pt(0, c), pt(-k, 0), pt(0, k), pt(c, 0), pt(k + 1, 0)]),
          explanation: "On the x axis y = 0. So 0 = " + SW.num(m) + "x " + (c < 0 ? M : "+") + " " + Math.abs(c) + ", which gives x = " + k + ". The point is " + pt(k, 0) + ".",
          steps: [{ eq: ["Put y = 0", "0 = " + SW.num(m) + "x " + (c < 0 ? M : "+") + " " + Math.abs(c), SW.num(m) + "x = " + SW.num(-c), "x = " + k] }, "Cuts the x axis where y is zero. Cuts the y axis where x is zero."],
          trap: "The number c in y = mx + c is where the line meets the y axis, not the x axis."
        };
      } },
    { gen: function (R, S) {
        var x1 = R.int(-3, 2), y1 = R.int(-4, 4), m = R.pick([1, 2, 3, -1, -2]), x2 = x1 + R.int(1, 3), y2 = y1 + m * (x2 - x1), c = y1 - m * x1;
        return {
          q: "Find the equation of the line through " + pt(x1, y1) + " and " + pt(x2, y2) + ".",
          correct: lin(m, c), wrong: S.distract(lin(m, c), [lin(-m, c), lin(m, -c), lin(m, c + 1), lin(m + 1, c), lin(m, c + 2), lin(m + 2, c - 1)]),
          explanation: "The gradient is (" + SW.num(y2) + " " + M + " " + SW.num(y1) + ")/(" + SW.num(x2) + " " + M + " " + SW.num(x1) + ") = " + SW.num(m) + ". Using the point " + pt(x1, y1) + ", the equation is " + lin(m, c) + ".",
          steps: [st("Find the gradient first.", { eq: ["m = (" + SW.num(y2) + " " + M + " " + SW.num(y1) + ")/(" + SW.num(x2) + " " + M + " " + SW.num(x1) + ") = " + SW.num(m)] }), { eq: ["y " + M + " " + SW.num(y1) + " = " + SW.num(m) + "(x " + M + " " + SW.num(x1) + ")", lin(m, c)] }],
          trap: "Find the gradient from the two points before you write the equation."
        };
      } }
  ];

  // ---------- Inequalities ----------
  Q["inequalities"] = [
    { gen: function (R, S) {
        var a = R.int(2, 5), b = R.int(1, 9), x0 = R.int(-3, 6), c = a * x0 + b, sym = R.pick(["<", ">", "≤", "≥"]);
        var flip = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
        return {
          q: "Solve " + a + "x + " + b + " " + sym + " " + c + ".",
          correct: "x " + sym + " " + SW.num(x0), wrong: S.distract("x " + sym + " " + SW.num(x0), ["x " + flip[sym] + " " + SW.num(x0), "x " + sym + " " + SW.num(-x0), "x " + flip[sym] + " " + SW.num(-x0), "x " + sym + " " + SW.num(c - b)]),
          explanation: "Subtract " + b + " from both sides: " + a + "x " + sym + " " + (c - b) + ". Divide by " + a + ", which is positive, so the sign stays: x " + sym + " " + SW.num(x0) + ".",
          steps: [{ eq: [a + "x + " + b + " " + sym + " " + c, a + "x " + sym + " " + (c - b), "x " + sym + " " + SW.num(x0)] }, "Dividing by a positive number keeps the sign the same way round."],
          trap: "Reverse the inequality sign only when you multiply or divide by a negative number."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 5), b = R.int(1, 9), x0 = R.int(-3, 6), c = b - a * x0, sym = R.pick(["<", ">"]), flipped = sym === "<" ? ">" : "<";
        return {
          q: "Solve " + b + " " + M + " " + a + "x " + sym + " " + SW.num(c) + ".",
          correct: "x " + flipped + " " + SW.num(x0), wrong: S.distract("x " + flipped + " " + SW.num(x0), ["x " + sym + " " + SW.num(x0), "x " + sym + " " + SW.num(-x0), "x " + flipped + " " + SW.num(-x0), "x " + flipped + " " + SW.num(c)]),
          explanation: "Subtract " + b + ": " + M + a + "x " + sym + " " + SW.num(c - b) + ". Now divide by " + M + a + ". Dividing by a negative number reverses the sign, so x " + flipped + " " + SW.num(x0) + ".",
          steps: [{ eq: [b + " " + M + " " + a + "x " + sym + " " + SW.num(c), M + a + "x " + sym + " " + SW.num(c - b), "x " + flipped + " " + SW.num(x0)] }, "The sign is reversed at the last step because the divisor is negative."],
          trap: "Dividing by " + M + a + " reverses the inequality sign. Forgetting this gives the opposite region."
        };
      } },
    { gen: function (R, S) {
        var p = R.int(-4, 1), q = p + R.int(2, 6), eq = quad(p + q, p * p * 0 + p * q).replace("= 0", "< 0");
        return {
          q: "Solve " + eq + ".",
          correct: SW.num(p) + " < x < " + SW.num(q), wrong: S.distract(SW.num(p) + " < x < " + SW.num(q), ["x < " + SW.num(p) + " or x > " + SW.num(q), SW.num(-q) + " < x < " + SW.num(-p), "x < " + SW.num(q), "x > " + SW.num(p)]),
          explanation: "Factorise: (x " + (p < 0 ? "+ " + (-p) : M + " " + p) + ")(x " + (q < 0 ? "+ " + (-q) : M + " " + q) + ") < 0. The product is negative between the roots, so " + SW.num(p) + " < x < " + SW.num(q) + ".",
          steps: [st("Factorise and find the two roots.", { eq: ["(x " + M + " (" + SW.num(p) + "))(x " + M + " (" + SW.num(q) + ")) < 0", "Roots: x = " + SW.num(p) + " and x = " + SW.num(q)] }), st("Test the sign of each factor in the three regions.", { table: { head: ["Region", "x " + M + " (" + SW.num(p) + ")", "x " + M + " (" + SW.num(q) + ")", "Product"], rows: [["x < " + SW.num(p), M, M, "+"], [SW.num(p) + " < x < " + SW.num(q), "+", M, M], ["x > " + SW.num(q), "+", "+", "+"]] } })],
          trap: "A product less than zero is negative, so the answer lies between the roots."
        };
      } },
    { gen: function (R, S) {
        var p = R.int(-4, 1), q = p + R.int(2, 6), eq = quad(p + q, p * q).replace("= 0", "> 0");
        return {
          q: "Solve " + eq + ".",
          correct: "x < " + SW.num(p) + " or x > " + SW.num(q), wrong: S.distract("x < " + SW.num(p) + " or x > " + SW.num(q), [SW.num(p) + " < x < " + SW.num(q), "x > " + SW.num(q), "x < " + SW.num(p), "x < " + SW.num(-q) + " or x > " + SW.num(-p)]),
          explanation: "The roots are " + SW.num(p) + " and " + SW.num(q) + ". The product is positive outside the roots, so x < " + SW.num(p) + " or x > " + SW.num(q) + ".",
          steps: [st("Find the roots and sketch the sign pattern.", { eq: ["Roots: x = " + SW.num(p) + " and x = " + SW.num(q)] }), st("Positive means outside the roots.", { table: { head: ["Region", "Sign of the expression"], rows: [["x < " + SW.num(p), "+"], [SW.num(p) + " < x < " + SW.num(q), M], ["x > " + SW.num(q), "+"]] } })],
          trap: "Greater than zero gives two separate regions, joined with the word or."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(1, 5), b = R.int(1, 6), n = a + b;
        return {
          q: "How many integers satisfy " + M + a + " < x ≤ " + b + "?",
          correct: String(n), wrong: S.distract(String(n), [String(n - 1), String(n + 1), String(b), String(a)]),
          explanation: "The integers are " + SW.num(-a + 1) + " up to " + b + ", because " + M + a + " itself is not included but " + b + " is. Counting gives " + b + " + " + a + " = " + n + ".",
          steps: [{ eq: ["Smallest integer: " + SW.num(-a + 1), "Largest integer: " + b, "Count = " + b + " " + M + " (" + SW.num(-a + 1) + ") + 1 = " + n] }, "Check whether each end point is included."],
          trap: "Count only the end that is included. A strict sign < leaves the end value out."
        };
      } },
    { q: "Find the values of x that satisfy both 2x " + M + " 3 > 5 and x + 1 ≤ 7.",
      options: ["4 < x ≤ 6", "x > 4 or x ≤ 6", "x ≥ 6", "x ≤ 4"], answer: 0,
      explanation: "From 2x " + M + " 3 > 5 we get 2x > 8, so x > 4. From x + 1 ≤ 7 we get x ≤ 6. Both must hold, so 4 < x ≤ 6.",
      steps: [st("Solve each inequality on its own.", { table: { head: ["Inequality", "Working", "Solution"], rows: [["2x " + M + " 3 > 5", "2x > 8", "x > 4"], ["x + 1 ≤ 7", "x ≤ 6", "x ≤ 6"]] } }), "Both conditions must be true together, so combine them: 4 < x ≤ 6."],
      trap: "The word both means the overlap of the two solutions, not either one." },
    { q: "Solve 3(x " + M + " 2) ≥ 2x + 1.",
      options: ["x ≥ 7", "x ≤ 7", "x ≥ 5", "x ≥ " + M + "7"], answer: 0,
      explanation: "Expand: 3x " + M + " 6 ≥ 2x + 1. Subtract 2x: x " + M + " 6 ≥ 1. Add 6: x ≥ 7.",
      steps: [{ eq: ["3(x " + M + " 2) ≥ 2x + 1", "3x " + M + " 6 ≥ 2x + 1", "x ≥ 7"] }, "Expand the bracket first, then collect the x terms on one side."],
      trap: "Multiply every term inside the bracket by 3, including the " + M + "2." }
  ];

  // ---------- Mensuration ----------
  Q["mensuration"] = [
    { gen: function (R, S) {
        var d = R.pick([[7, 90, 38.5], [7, 180, 77], [14, 90, 154], [14, 180, 308], [21, 60, 231], [21, 120, 462], [14, 45, 77], [21, 90, 346.5]]), r = d[0], th = d[1], A = d[2];
        return {
          q: "Find the area of a sector of angle " + th + "° in a circle of radius " + r + " cm. (Take π = 22/7)",
          correct: tidy(A) + " cm²", wrong: S.distract(tidy(A) + " cm²", [tidy(A * 2) + " cm²", tidy(A / 2) + " cm²", tidy(22 / 7 * r * r) + " cm²", tidy(th / 360 * 2 * 22 / 7 * r) + " cm²", tidy(A + r) + " cm²"]),
          explanation: "Area of a sector = (θ/360) × πr² = (" + th + "/360) × (22/7) × " + r + "² = " + tidy(A) + " cm².",
          steps: [{ eq: ["Area = (θ/360) × πr²", "= (" + th + "/360) × (22/7) × " + r + "²", "= " + tidy(A)] }, "A sector is a fraction of the whole circle. The fraction is the angle over 360."],
          trap: "The area of a sector uses πr², not 2πr. The formula 2πr is for the circumference."
        };
      } },
    { gen: function (R, S) {
        var d = R.pick([[7, 90, 11], [7, 180, 22], [14, 90, 22], [14, 180, 44], [21, 60, 22], [21, 120, 44], [21, 90, 33], [14, 45, 11]]), r = d[0], th = d[1], L = d[2];
        return {
          q: "Find the length of an arc that subtends " + th + "° at the centre of a circle of radius " + r + " cm. (Take π = 22/7)",
          correct: L + " cm", wrong: S.distract(L + " cm", [(L * 2) + " cm", tidy(L / 2) + " cm", tidy(th / 360 * 22 / 7 * r * r) + " cm", (L + r) + " cm"]),
          explanation: "Arc length = (θ/360) × 2πr = (" + th + "/360) × 2 × (22/7) × " + r + " = " + L + " cm.",
          steps: [{ eq: ["Arc = (θ/360) × 2πr", "= (" + th + "/360) × 2 × (22/7) × " + r, "= " + L + " cm"] }, "An arc is a fraction of the circumference."],
          trap: "Arc length is part of 2πr. Using πr² gives an area, not a length."
        };
      } },
    { gen: function (R, S) {
        var r = R.pick([7, 14]), h = R.int(2, 10), V = 22 / 7 * r * r * h;
        return {
          q: "A cylinder has radius " + r + " cm and height " + h + " cm. Find its volume. (Take π = 22/7)",
          correct: S.comma(V) + " cm³", wrong: S.distract(S.comma(V) + " cm³", [S.comma(V / h * 2) + " cm³", S.comma(2 * 22 / 7 * r * h) + " cm³", S.comma(V * 3) + " cm³", S.comma(V / 3) + " cm³"]),
          explanation: "Volume = πr²h = (22/7) × " + r + "² × " + h + " = " + S.comma(V) + " cm³.",
          steps: [{ eq: ["V = πr²h", "= (22/7) × " + r + " × " + r + " × " + h, "= " + S.comma(V) + " cm³"] }, "Area of the circular base times the height."],
          trap: "Square the radius, not the height. Use r² and then multiply by h."
        };
      } },
    { gen: function (R, S) {
        var r = R.pick([7, 14, 21]), A = 4 * 22 / 7 * r * r;
        return {
          q: "Find the surface area of a sphere of radius " + r + " cm. (Take π = 22/7)",
          correct: S.comma(A) + " cm²", wrong: S.distract(S.comma(A) + " cm²", [S.comma(A / 4) + " cm²", S.comma(A / 2) + " cm²", S.comma(4 / 3 * 22 / 7 * r * r * r) + " cm²", S.comma(2 * 22 / 7 * r * r) + " cm²"]),
          explanation: "Surface area = 4πr² = 4 × (22/7) × " + r + "² = " + S.comma(A) + " cm².",
          steps: [{ eq: ["A = 4πr²", "= 4 × (22/7) × " + r + "²", "= " + S.comma(A) + " cm²"] }, "Surface area is measured in square units."],
          trap: "The volume of a sphere uses r³ and 4/3. The surface area uses r² and 4."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(3, 12), b = a + R.int(2, 8), h = R.int(2, 10); if ((a + b) * h % 2) h++;
        var A = (a + b) * h / 2;
        return {
          q: "A trapezium has parallel sides of " + a + " cm and " + b + " cm, and the distance between them is " + h + " cm. Find its area.",
          correct: A + " cm²", wrong: S.distract(A + " cm²", [(a * b * h / 2) + " cm²", ((a + b) * h) + " cm²", (A / 2) + " cm²", (A + h) + " cm²"]),
          explanation: "Area = ½(a + b)h = ½(" + a + " + " + b + ") × " + h + " = " + A + " cm².",
          steps: [{ eq: ["A = ½(a + b)h", "= ½(" + a + " + " + b + ") × " + h, "= " + A + " cm²"] }, "Add the two parallel sides, then multiply by the height and halve."],
          trap: "Use the perpendicular height, not the slanting side."
        };
      } },
    { q: "A shape is a rectangle 20 cm long and 14 cm wide with a semicircle on one of the 14 cm sides, outside the rectangle. Find the perimeter. (Take π = 22/7)",
      options: ["76 cm", "98 cm", "54 cm", "65 cm"], answer: 0,
      explanation: "The two lengths are 20 cm each and the side opposite the semicircle is 14 cm, which gives 54 cm. The semicircle has diameter 14 cm, so its arc is (22/7) × 14 ÷ 2 = 22 cm. The total is 54 + 22 = 76 cm.",
      steps: [st("Add the straight sides and the curved side separately.", { table: { head: ["Part", "Working", "Length"], rows: [["Two lengths", "20 + 20", "40 cm"], ["Opposite width", "given", "14 cm"], ["Semicircle arc", "(22/7) × 14 ÷ 2", "22 cm"], ["Perimeter", "", "76 cm"]] } }), "The side where the semicircle sits is not part of the outside edge."],
      trap: "The side that joins the semicircle is inside the shape, so it is not counted in the perimeter." },
    { gen: function (R, S) {
        var l = R.int(3, 9), w = R.int(2, 7), h = R.int(2, 8), A = 2 * (l * w + l * h + w * h);
        return {
          q: "Find the total surface area of a cuboid " + l + " cm long, " + w + " cm wide and " + h + " cm high.",
          correct: A + " cm²", wrong: S.distract(A + " cm²", [(l * w * h) + " cm²", (A / 2) + " cm²", (2 * (l + w + h)) + " cm²", (A + l * w) + " cm²"]),
          explanation: "Total surface area = 2(lw + lh + wh) = 2(" + (l * w) + " + " + (l * h) + " + " + (w * h) + ") = " + A + " cm².",
          steps: [st("Work out the area of each pair of faces.", { table: { head: ["Faces", "Area of one", "Two faces"], rows: [["Top and bottom", l + " × " + w + " = " + (l * w), String(2 * l * w)], ["Front and back", l + " × " + h + " = " + (l * h), String(2 * l * h)], ["Two sides", w + " × " + h + " = " + (w * h), String(2 * w * h)], ["Total", "", String(A)]] } })],
          trap: "A cuboid has six faces in three equal pairs. Count each pair twice."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(1, 7) * 10, b = a + R.int(1, 4) * 10, diff = b - a, D = 110 * diff;
        return {
          q: "Two towns are on the same longitude. One is at latitude " + a + "°N and the other at latitude " + b + "°N. Find the distance between them. (Take the radius of the earth as 6300 km and π = 22/7)",
          correct: S.comma(D) + " km", wrong: S.distract(S.comma(D) + " km", [S.comma(110 * (a + b)) + " km", S.comma(D * 2) + " km", S.comma(D / 2) + " km", S.comma(110 * b) + " km"]),
          explanation: "The latitudes differ by " + diff + "°. Distance = (θ/360) × 2πR = (" + diff + "/360) × 2 × (22/7) × 6300 = " + S.comma(D) + " km.",
          steps: [{ eq: ["θ = " + b + "° " + M + " " + a + "° = " + diff + "°", "Distance = (θ/360) × 2πR", "= (" + diff + "/360) × 39,600", "= " + S.comma(D) + " km"] }, "Along a line of longitude the distance is an arc of a great circle."],
          trap: "Both towns are in the north, so subtract the latitudes. Add them only when they are on opposite sides of the equator."
        };
      } }
  ];

  // ---------- Permutation and combination ----------
  Q["permutations"] = [
    { gen: function (R, S) {
        var w = R.pick(["LEVEL", "BANANA", "SUCCESS", "PEPPER", "DADDY", "ASSESS", "OTTO"]), cnt = {}, n = w.length, d = 1, parts = [];
        w.split("").forEach(function (c) { cnt[c] = (cnt[c] || 0) + 1; });
        Object.keys(cnt).forEach(function (c) { if (cnt[c] > 1) { d *= fact(cnt[c]); parts.push(cnt[c] + "!"); } });
        var ans = fact(n) / d;
        return {
          q: "In how many ways can the letters of the word " + w + " be arranged?",
          correct: String(ans), wrong: S.distract(String(ans), [String(fact(n)), String(fact(n) / 2), String(fact(n - 1)), String(ans * 2), String(ans / 2)]),
          explanation: "The word has " + n + " letters with repeats. The number of arrangements is " + n + "! ÷ (" + parts.join(" × ") + ") = " + fact(n) + " ÷ " + d + " = " + ans + ".",
          steps: [{ eq: ["Number of letters = " + n, "Repeated letters: " + parts.join(", "), "Arrangements = " + n + "!/(" + parts.join(" × ") + ")", "= " + fact(n) + "/" + d, "= " + ans] }, "Divide by the factorial of each repeated letter."],
          trap: "Repeated letters look the same, so swapping them gives no new arrangement. Divide to remove those copies."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(4, 8), ans = fact(n - 1);
        return {
          q: "In how many ways can " + n + " people sit round a circular table?",
          correct: String(ans), wrong: S.distract(String(ans), [String(fact(n)), String(fact(n) / 2), String(fact(n - 2)), String(ans * 2)]),
          explanation: "For a circular arrangement fix one person and arrange the others. The answer is (" + n + " " + M + " 1)! = " + (n - 1) + "! = " + ans + ".",
          steps: [{ eq: ["Circular arrangements = (n " + M + " 1)!", "= (" + n + " " + M + " 1)!", "= " + (n - 1) + "!", "= " + ans] }, "Rotating everyone one place gives the same seating, so one seat is fixed."],
          trap: "Around a circle there is no first seat, so use (n − 1)! and not n!."
        };
      } },
    { gen: function (R, S) {
        var m = R.int(4, 7), w = R.int(3, 6), a = R.int(2, 3), b = R.int(1, 2), ans = comb(m, a) * comb(w, b);
        return {
          q: "A committee of " + (a + b) + " is to be chosen from " + m + " men and " + w + " women. In how many ways can it be chosen with " + a + " men and " + b + " " + (b === 1 ? "woman" : "women") + "?",
          correct: String(ans), wrong: S.distract(String(ans), [String(comb(m + w, a + b)), String(comb(m, a) + comb(w, b)), String(comb(m, b) * comb(w, a)), String(ans * 2)]),
          explanation: "Choose the men in " + m + "C" + a + " = " + comb(m, a) + " ways and the women in " + w + "C" + b + " = " + comb(w, b) + " ways. Multiply: " + comb(m, a) + " × " + comb(w, b) + " = " + ans + ".",
          steps: [st("Choose the men and the women separately.", { table: { head: ["Group", "Choice", "Ways"], rows: [["Men", m + "C" + a, String(comb(m, a))], ["Women", w + "C" + b, String(comb(w, b))], ["Total", "multiply", String(ans)]] } })],
          trap: "Use multiplication when both choices must be made. Addition is for either one choice or the other."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(4, 7), ans = 2 * fact(n - 1);
        return {
          q: "In how many ways can " + n + " people stand in a row if two particular people must stand next to each other?",
          correct: String(ans), wrong: S.distract(String(ans), [String(fact(n)), String(fact(n - 1)), String(fact(n - 2) * 2), String(fact(n) / 2)]),
          explanation: "Treat the two people as one block. There are " + (n - 1) + " units to arrange in " + (n - 1) + "! = " + fact(n - 1) + " ways. The pair can swap places in 2 ways. Total = 2 × " + fact(n - 1) + " = " + ans + ".",
          steps: [{ eq: ["Block of 2 and " + (n - 2) + " others = " + (n - 1) + " units", "Arrangements of units = " + (n - 1) + "! = " + fact(n - 1), "Order inside the block = 2", "Total = 2 × " + fact(n - 1) + " = " + ans] }, "Tie the pair together as one object, then remember it can turn round."],
          trap: "After you tie the pair together, multiply by 2 for the two orders inside the pair."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(5, 9), r = R.int(2, 3), ans = fact(n) / fact(n - r);
        return {
          q: "How many " + r + " digit numbers can be made from " + n + " different digits if no digit is repeated?",
          correct: String(ans), wrong: S.distract(String(ans), [String(Math.pow(n, r)), String(comb(n, r)), String(fact(n)), String(ans + n)]),
          explanation: "Order matters, so use " + n + "P" + r + " = " + n + "!/(" + n + " " + M + " " + r + ")! = " + ans + ".",
          steps: [{ eq: [n + "P" + r + " = " + n + "!/(" + n + " " + M + " " + r + ")!", "= " + fact(n) + "/" + fact(n - r), "= " + ans] }, "The number of choices drops by one each time because digits cannot repeat."],
          trap: "If repeats were allowed the answer would be " + n + " to the power " + r + ". Read the question for the word repeated."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(5, 12), P = n * (n - 1);
        return {
          q: "If " + n + "P2 is written as nP2 = " + P + ", find n.",
          correct: String(n), wrong: S.distract(String(n), [String(n - 1), String(n + 1), String(P / 2), String(n + 2)]),
          explanation: "nP2 = n(n " + M + " 1) = " + P + ". Test " + n + ": " + n + " × " + (n - 1) + " = " + P + ", so n = " + n + ".",
          steps: [{ eq: ["nP2 = n(n " + M + " 1)", "n(n " + M + " 1) = " + P, "n = " + n + " because " + n + " × " + (n - 1) + " = " + P] }, "Two consecutive numbers multiply to the given product."],
          trap: "nP2 means n × (n − 1). It is not n × 2."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(6, 12), r = R.int(2, 4), c = comb(n, r);
        return {
          q: "Evaluate " + n + "C" + r + ".",
          correct: String(c), wrong: S.distract(String(c), [String(fact(n) / fact(n - r)), String(fact(n)), String(comb(n, r + 1)), String(n * r)]),
          explanation: n + "C" + r + " = " + n + "!/(" + r + "!(" + n + " " + M + " " + r + ")!) = " + (fact(n) / fact(n - r)) + "/" + fact(r) + " = " + c + ".",
          steps: [{ eq: [n + "C" + r + " = " + n + "!/(" + r + "! × " + (n - r) + "!)", "= (" + fact(n) / fact(n - r) + ")/" + fact(r), "= " + c] }, "Cancel the factorial of (n − r) before you multiply."],
          trap: "A combination divides by r! as well. Without it you have counted order, which is a permutation."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(5, 10), d = n * (n - 3) / 2;
        return {
          q: "How many diagonals does a polygon with " + n + " sides have?",
          correct: String(d), wrong: S.distract(String(d), [String(comb(n, 2)), String(n * (n - 1)), String(n * (n - 3)), String(d + n)]),
          explanation: "Join every pair of corners: " + n + "C2 = " + comb(n, 2) + " lines. Remove the " + n + " sides: " + comb(n, 2) + " " + M + " " + n + " = " + d + " diagonals.",
          steps: [{ eq: ["All lines = " + n + "C2 = " + comb(n, 2), "Sides = " + n, "Diagonals = " + comb(n, 2) + " " + M + " " + n + " = " + d] }, "Choose two corners, then take away the sides."],
          trap: "The sides of the polygon are also lines between two corners, so subtract them."
        };
      } }
  ];

  // ---------- Polynomials ----------
  Q["polynomials"] = [
    { gen: function (R, S) {
        var k = R.int(1, 3), a = R.int(-3, 3), b = R.int(-4, 4), c = R.int(-5, 5), f = k * k * k + a * k * k + b * k + c;
        return {
          q: "Find the remainder when " + poly([1, a, b, c]) + " is divided by (x " + M + " " + k + ").",
          correct: SW.num(f), wrong: S.distract(SW.num(f), [SW.num(-k * k * k + a * k * k - b * k + c), SW.num(c), SW.num(f + k), SW.num(f - k), SW.num(1 + a + b + c)]),
          explanation: "By the remainder theorem, the remainder is f(" + k + "). So f(" + k + ") = " + k + "³ + " + SW.num(a) + "(" + k + ")² + " + SW.num(b) + "(" + k + ") + " + SW.num(c) + " = " + SW.num(f) + ".",
          steps: [{ eq: ["Divisor x " + M + " " + k + " gives x = " + k, "f(" + k + ") = " + k * k * k + " + " + SW.num(a * k * k) + " + " + SW.num(b * k) + " + " + SW.num(c), "= " + SW.num(f)] }, "Substitute the value that makes the divisor zero."],
          trap: "For (x − " + k + ") substitute x = " + k + ", not x = " + M + k + "."
        };
      } },
    { gen: function (R, S) {
        var k = R.int(1, 3), a = R.int(-3, 3), b = R.int(-4, 4), p = -(k * k * k + a * k * k + b * k);
        return {
          q: "(x " + M + " " + k + ") is a factor of x³ " + (a < 0 ? M : "+") + " " + Math.abs(a) + "x² " + (b < 0 ? M : "+") + " " + Math.abs(b) + "x + p. Find p.",
          correct: SW.num(p), wrong: S.distract(SW.num(p), [SW.num(-p), SW.num(p + k), SW.num(p - k), SW.num(k * k * k + a * k * k + b * k + 1)]),
          explanation: "If (x " + M + " " + k + ") is a factor then f(" + k + ") = 0. So " + (k * k * k) + " + " + SW.num(a * k * k) + " + " + SW.num(b * k) + " + p = 0, giving p = " + SW.num(p) + ".",
          steps: [{ eq: ["f(" + k + ") = 0", k * k * k + " + " + SW.num(a * k * k) + " + " + SW.num(b * k) + " + p = 0", "p = " + SW.num(p)] }, "A factor means the remainder is zero."],
          trap: "A factor leaves no remainder. Set f(" + k + ") equal to zero, not to p."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(1, 4), b = R.int(-3, 3), c = R.int(-4, 4), r = poly([1, a + b, a * b + c, a * c]);
        return {
          q: "Expand (x + " + a + ")(x² " + (b < 0 ? M : "+") + " " + Math.abs(b) + "x " + (c < 0 ? M : "+") + " " + Math.abs(c) + ").",
          correct: r, wrong: S.distract(r, [poly([1, a + b, a * b + c, -a * c]), poly([1, a + b, c, a * c]), poly([1, b, c, a * c]), poly([1, a + b, a * b - c, a * c]), poly([1, a + b, a * b + c, a * c + 1]), poly([1, a + b + 1, a * b + c, a * c]), poly([1, a - b, a * b + c, a * c]), poly([1, a + b, a * b + c + 1, a * c])]),
          explanation: "Multiply each term in the second bracket by x and by " + a + ". Then collect like terms to get " + r + ".",
          steps: [st("Multiply the bracket by x and by " + a + ".", { table: { head: ["Term", "× x", "× " + a], rows: [["x²", "x³", a + "x²"], [poly([b, 0]), poly([b, 0, 0]).replace(/^(\S+)$/, "$1"), poly([a * b, 0])], [SW.num(c), poly([c, 0]), SW.num(a * c)]] } }), { eq: ["Collect like terms:", r] }],
          trap: "Every term in the second bracket must be multiplied by both parts of the first bracket."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 5), b = R.int(1, 7), c = R.int(2, 6);
        var right = "x = (" + c + "y " + M + " " + b + ")/" + a;
        return {
          q: "Make x the subject of the formula y = (" + a + "x + " + b + ")/" + c + ".",
          correct: right, wrong: S.distract(right, ["x = (" + c + "y + " + b + ")/" + a, "x = (y " + M + " " + b + ")/" + (a * c), "x = " + c + "y " + M + " " + b + "/" + a, "x = (" + c + "y " + M + " " + b + ")/" + c]),
          explanation: "Multiply both sides by " + c + ": " + c + "y = " + a + "x + " + b + ". Subtract " + b + ": " + c + "y " + M + " " + b + " = " + a + "x. Divide by " + a + ": " + right + ".",
          steps: [{ eq: ["y = (" + a + "x + " + b + ")/" + c, c + "y = " + a + "x + " + b, c + "y " + M + " " + b + " = " + a + "x", right] }, "Undo the operations in the opposite order: divide, then add, then multiply."],
          trap: "Subtract " + b + " from the whole of " + c + "y, then divide the whole result by " + a + "."
        };
      } },
    { gen: function (R, S) {
        var r = R.pick([[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4], [1, 2, 5], [1, 3, 5]]), s = r[0] + r[1] + r[2], pp = r[0] * r[1] + r[0] * r[2] + r[1] * r[2], qq = r[0] * r[1] * r[2];
        return {
          q: "The roots of x³ " + M + " " + s + "x² + " + pp + "x " + M + " " + qq + " = 0 are three positive whole numbers. Find the largest root.",
          correct: String(r[2]), wrong: S.distract(String(r[2]), [String(r[1]), String(s), String(qq), String(r[2] + 1)]),
          explanation: "Test the factors of " + qq + ". The roots are " + r[0] + ", " + r[1] + " and " + r[2] + ". Check: they add to " + s + " and multiply to " + qq + ". The largest is " + r[2] + ".",
          steps: [st("Test small whole numbers using the factor theorem.", { table: { head: ["x", "f(x)"], rows: r.map(function (x) { return [String(x), "0"]; }) } }), { eq: ["Sum of roots = " + s, "Product of roots = " + qq] }],
          trap: "The roots are factors of the last number. Test those first."
        };
      } },
    { gen: function (R, S) {
        var x1 = R.int(-3, 1), x2 = x1 + R.int(2, 4), k = R.int(-2, 3), b = 1 - (x1 + x2), c = k + x1 * x2;
        var right = pt(x1, x1 + k) + " and " + pt(x2, x2 + k);
        return {
          q: "Solve the simultaneous equations y = x + " + SW.num(k) + " and y = " + poly([1, b, c]) + ".",
          correct: right, wrong: S.distract(right, [pt(-x1, -x1 + k) + " and " + pt(-x2, -x2 + k), pt(x1, x2) + " and " + pt(x2, x1), pt(x1, x1 - k) + " and " + pt(x2, x2 - k), pt(x1 + k, x1) + " and " + pt(x2 + k, x2)]),
          explanation: "Substitute y = x + " + SW.num(k) + " into the quadratic: " + poly([1, b - 1, c - k]) + " = 0, which factorises to (x " + (x1 < 0 ? "+ " + (-x1) : M + " " + x1) + ")(x " + (x2 < 0 ? "+ " + (-x2) : M + " " + x2) + ") = 0. So x = " + SW.num(x1) + " or " + SW.num(x2) + ", and y = x + " + SW.num(k) + ".",
          steps: [st("Replace y in the quadratic with the linear expression.", { eq: ["x + " + SW.num(k) + " = " + poly([1, b, c]), poly([1, b - 1, c - k]) + " = 0", "x = " + SW.num(x1) + " or x = " + SW.num(x2)] }), st("Find each y from the linear equation.", { table: { head: ["x", "y = x + " + SW.num(k)], rows: [[SW.num(x1), SW.num(x1 + k)], [SW.num(x2), SW.num(x2 + k)]] } })],
          trap: "Use the linear equation to find y. It is much easier than putting x into the quadratic."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 6), b = R.int(2, 7);
        while (b === a) b = R.int(2, 7);
        var right = "(" + a + "x " + M + " " + b + ")(" + a + "x + " + b + ")";
        return {
          q: "Factorise completely " + (a * a) + "x² " + M + " " + (b * b) + ".",
          correct: right, wrong: S.distract(right, ["(" + a + "x " + M + " " + b + ")²", "(" + (a * a) + "x " + M + " " + b + ")(x + " + b + ")", "(" + a + "x + " + b + ")²", "(" + a + "x " + M + " " + (b * b) + ")(" + a + "x + 1)"]),
          explanation: "This is a difference of two squares: (" + a + "x)² " + M + " " + b + "². Use A² " + M + " B² = (A " + M + " B)(A + B) to get " + right + ".",
          steps: [{ eq: [(a * a) + "x² " + M + " " + (b * b) + " = (" + a + "x)² " + M + " (" + b + ")²", right] }, "Write both terms as perfect squares, then use the difference of two squares."],
          trap: "A difference of two squares has no middle term and gives two different brackets, one with − and one with +."
        };
      } },
    { q: "What is the greatest number of real roots that a cubic equation can have?",
      options: ["3", "2", "1", "4"], answer: 0,
      explanation: "A polynomial of degree n has at most n real roots. A cubic has degree 3, so it has at most 3 real roots.",
      steps: [st("Compare the degree with the number of roots.", { table: { head: ["Degree", "Type", "Most real roots"], rows: [["1", "Linear", "1"], ["2", "Quadratic", "2"], ["3", "Cubic", "3"]] } }), "A cubic can also have only 1 real root, but never more than 3."],
      trap: "The degree is the highest power of x. It tells you the most roots there can be." }
  ];

  // ---------- Variation ----------
  Q["variation"] = [
    { gen: function (R, S) {
        var k = R.int(2, 9), x1 = R.int(2, 6), x2 = x1 + R.int(2, 6), y1 = k * x1, y2 = k * x2;
        return {
          q: "y varies directly as x. When x = " + x1 + ", y = " + y1 + ". Find y when x = " + x2 + ".",
          correct: String(y2), wrong: S.distract(String(y2), [String(y1 + x2 - x1), String(y1 * x2), String(Math.round(y1 / x2 * 100) / 100), String(y2 + k)]),
          explanation: "Write y = kx. From " + y1 + " = k(" + x1 + ") we get k = " + k + ". So y = " + k + "(" + x2 + ") = " + y2 + ".",
          steps: [st("Find the constant k, then use it.", { table: { head: ["Step", "Working", "Result"], rows: [["Write the law", "y = kx", ""], ["Find k", y1 + " = k × " + x1, "k = " + k], ["Use k", "y = " + k + " × " + x2, String(y2)]] } })],
          trap: "In direct variation y divided by x stays the same. Do not add the same amount to both."
        };
      } },
    { gen: function (R, S) {
        var x1 = R.pick([2, 3, 4, 6]), y1 = R.int(3, 8), k = x1 * y1, x2 = R.pick([1, 2, 3, 4, 6, 8, 12].filter(function (v) { return k % v === 0 && v !== x1; })), y2 = k / x2;
        return {
          q: "y varies inversely as x. When x = " + x1 + ", y = " + y1 + ". Find y when x = " + x2 + ".",
          correct: tidy(y2), wrong: S.distract(tidy(y2), [tidy(y1 * x2 / x1), tidy(y1 + x1 - x2), tidy(k * x2), tidy(y1 * x1 / (x2 + 1))]),
          explanation: "Write y = k/x. From " + y1 + " = k/" + x1 + " we get k = " + k + ". So y = " + k + "/" + x2 + " = " + tidy(y2) + ".",
          steps: [st("Find k from xy = k.", { table: { head: ["Step", "Working", "Result"], rows: [["Write the law", "y = k/x", ""], ["Find k", "k = " + x1 + " × " + y1, "k = " + k], ["Use k", "y = " + k + "/" + x2, tidy(y2)]] } })],
          trap: "In inverse variation the product xy stays the same. When x gets bigger, y gets smaller."
        };
      } },
    { gen: function (R, S) {
        var k = R.int(2, 5), x1 = R.int(1, 3), z1 = R.int(2, 4), y1 = k * x1 * z1, x2 = R.int(2, 5), z2 = R.int(2, 5), y2 = k * x2 * z2;
        return {
          q: "y varies jointly as x and z. When x = " + x1 + " and z = " + z1 + ", y = " + y1 + ". Find y when x = " + x2 + " and z = " + z2 + ".",
          correct: String(y2), wrong: S.distract(String(y2), [String(y1 * (x2 + z2) / (x1 + z1)), String(k * (x2 + z2)), String(y1 + x2 * z2), String(y2 + k)]),
          explanation: "Write y = kxz. Then " + y1 + " = k(" + x1 + ")(" + z1 + "), so k = " + k + ". Therefore y = " + k + "(" + x2 + ")(" + z2 + ") = " + y2 + ".",
          steps: [{ eq: ["y = kxz", y1 + " = k × " + x1 + " × " + z1, "k = " + k, "y = " + k + " × " + x2 + " × " + z2 + " = " + y2] }, "Joint variation means y varies as the product of the two variables."],
          trap: "Joint variation multiplies the variables. It does not add them."
        };
      } },
    { gen: function (R, S) {
        var p = R.int(2, 9), m = R.int(2, 5), x1 = R.int(1, 4), x2 = x1 + R.int(1, 4), x3 = x2 + R.int(1, 3), y1 = p + m * x1, y2 = p + m * x2, y3 = p + m * x3;
        return {
          q: "y is partly constant and partly varies as x. When x = " + x1 + ", y = " + y1 + " and when x = " + x2 + ", y = " + y2 + ". Find y when x = " + x3 + ".",
          correct: String(y3), wrong: S.distract(String(y3), [String(y3 + p), String(y3 - p), String(m * x3), String(y2 + x3)]),
          explanation: "Write y = a + bx. Subtract the two equations: " + (y2 - y1) + " = b(" + (x2 - x1) + "), so b = " + m + ". Then a = " + y1 + " " + M + " " + m + "(" + x1 + ") = " + p + ". So y = " + p + " + " + m + "(" + x3 + ") = " + y3 + ".",
          steps: [{ eq: ["y = a + bx", "a + " + x1 + "b = " + y1, "a + " + x2 + "b = " + y2, "b = " + m + " and a = " + p, "y = " + p + " + " + m + "(" + x3 + ") = " + y3] }, "Two pieces of data give two equations for the two unknowns a and b."],
          trap: "Partial variation has a fixed part a as well as a varying part bx."
        };
      } },
    { gen: function (R, S) {
        var p = R.pick([10, 20, 30, 50]), up = Math.round((Math.pow(1 + p / 100, 2) - 1) * 10000) / 100;
        return {
          q: "y varies as the square of x. If x is increased by " + p + "%, find the percentage increase in y.",
          correct: tidy(up) + "%", wrong: S.distract(tidy(up) + "%", [p + "%", (2 * p) + "%", tidy(p * p / 100) + "%", tidy(up + 10) + "%"]),
          explanation: "Take x as 100 and y as 100k. The new x is " + (100 + p) + ", which is " + (1 + p / 100) + " times the old one. The new y is (" + (1 + p / 100) + ")² = " + tidy(Math.pow(1 + p / 100, 2)) + " times the old one. The increase is " + tidy(up) + "%.",
          steps: [{ eq: ["New x = " + (1 + p / 100) + "x", "New y = k(" + (1 + p / 100) + "x)² = " + tidy(Math.pow(1 + p / 100, 2)) + " × old y", "Increase = " + tidy(up) + "%"] }, "Square the multiplying factor, not the percentage."],
          trap: "Square the factor " + (1 + p / 100) + ", then subtract 1. Doubling the percentage is not correct."
        };
      } },
    { gen: function (R, S) {
        var k = R.pick([36, 72, 100, 144, 200]), x1 = R.pick([1, 2, 3, 4, 6]), y1 = k / (x1 * x1), x2 = R.pick([2, 3, 4, 6, 8].filter(function (v) { return v !== x1 && (k / (v * v)) === Math.round(k / (v * v) * 100) / 100; }));
        var y2 = k / (x2 * x2);
        return {
          q: "y varies inversely as the square of x. When x = " + x1 + ", y = " + tidy(y1) + ". Find y when x = " + x2 + ".",
          correct: tidy(y2), wrong: S.distract(tidy(y2), [tidy(k / x2), tidy(y1 * x2 / x1), tidy(y1 * x1 * x1 / x2), tidy(y2 * 2)]),
          explanation: "Write y = k/x². Then k = y x² = " + tidy(y1) + " × " + (x1 * x1) + " = " + k + ". So y = " + k + "/" + (x2 * x2) + " = " + tidy(y2) + ".",
          steps: [{ eq: ["y = k/x²", "k = " + tidy(y1) + " × " + x1 + "² = " + k, "y = " + k + "/" + x2 + "² = " + tidy(y2)] }, "Square x before you divide."],
          trap: "The variable is squared in the denominator, so square x before dividing."
        };
      } },
    { gen: function (R, S) {
        var k = R.int(2, 5), y1 = R.pick([2, 3, 4, 6]), x1 = y1 * R.int(1, 3), z1 = k * x1 / y1, y2 = y1 * R.pick([2, 3]), x2 = y2 * R.int(2, 4), z2 = k * x2 / y2;
        return {
          q: "z varies directly as x and inversely as y. When x = " + x1 + " and y = " + y1 + ", z = " + tidy(z1) + ". Find z when x = " + x2 + " and y = " + y2 + ".",
          correct: tidy(z2), wrong: S.distract(tidy(z2), [tidy(k * x2 * y2), tidy(z1 * x2 / y2 * y1 / x1 * 2), tidy(z1 * x2 * y2 / (x1 * y1)), tidy(z2 + k)]),
          explanation: "Write z = kx/y. From " + tidy(z1) + " = k(" + x1 + ")/" + y1 + " we get k = " + k + ". Then z = " + k + "(" + x2 + ")/" + y2 + " = " + tidy(z2) + ".",
          steps: [{ eq: ["z = kx/y", "k = zy/x = (" + tidy(z1) + " × " + y1 + ")/" + x1 + " = " + k, "z = " + k + " × " + x2 + "/" + y2 + " = " + tidy(z2)] }, "Put the direct variable on top and the inverse variable on the bottom."],
          trap: "The variable that varies inversely goes in the denominator."
        };
      } },
    { q: "Which equation shows that p varies inversely as q?",
      options: ["p = k/q", "p = kq", "p = k + q", "p = kq²"], answer: 0,
      explanation: "Inverse variation means p is proportional to 1/q, so p = k/q where k is a constant.",
      steps: [st("Match each type of variation with its equation.", { table: { head: ["Type", "Equation"], rows: [["Direct", "p = kq"], ["Inverse", "p = k/q"], ["Joint", "p = kqr"], ["Partial", "p = a + bq"]] } }), "The only one with q in the denominator is p = k/q."],
      trap: "Inverse means q is in the denominator. A larger q gives a smaller p." }
  ];

  // ---------- Fractions, decimals, approximations ----------
  Q["fractions"] = [
    { gen: function (R, S) {
        var n = R.int(1000, 9949), k = R.int(1, 4), v = n / Math.pow(10, k), sf = R.pick([2, 3]), ans = v.toPrecision(sf), txt = v.toFixed(k);
        return {
          q: "Express " + txt + " correct to " + sf + " significant figures.",
          correct: ans, wrong: S.distract(ans, [v.toFixed(sf), v.toPrecision(sf + 1), String(Math.floor(v * Math.pow(10, sf - Math.ceil(Math.log10(v)))) / Math.pow(10, sf - Math.ceil(Math.log10(v)))), v.toFixed(sf - 1)]),
          explanation: "Count significant figures from the first non zero digit. Keep " + sf + " of them and round using the next digit. The answer is " + ans + ".",
          steps: [st("Mark the first " + sf + " significant figures and look at the next digit.", { note: "Number: " + txt }), "If the next digit is 5 or more, round up. Otherwise leave the last kept digit as it is."],
          trap: "Significant figures count from the first non zero digit. They are not the same as decimal places."
        };
      } },
    { gen: function (R, S) {
        var n = R.int(10000, 99999), v = n / 10000, dp = R.pick([1, 2, 3]), ans = v.toFixed(dp);
        return {
          q: "Correct " + v.toFixed(4) + " to " + dp + " decimal " + (dp === 1 ? "place" : "places") + ".",
          correct: ans, wrong: S.distract(ans, [v.toPrecision(dp), v.toFixed(dp + 1), String(Math.floor(v * Math.pow(10, dp)) / Math.pow(10, dp)), v.toFixed(dp - 1 < 0 ? 0 : dp - 1)]),
          explanation: "Keep " + dp + " digit" + (dp === 1 ? "" : "s") + " after the decimal point and round using the next digit. The answer is " + ans + ".",
          steps: [st("Look at the digit after the last digit you keep.", { note: "Number: " + v.toFixed(4) }), "Round up when that digit is 5 or more."],
          trap: "Decimal places are counted after the point. Do not count the whole number part."
        };
      } },
    { gen: function (R, S) {
        var T = R.pick([20, 25, 40, 50, 80, 200]), e = R.pick([1, 2, 4, 5]), p = e / T * 100;
        if (p !== Math.round(p * 100) / 100) { T = 50; e = 2; p = 4; }
        var meas = T + e;
        return {
          q: "The true length of a rod is " + T + " cm. It is measured as " + meas + " cm. Find the percentage error.",
          correct: tidy(e / T * 100) + "%", wrong: S.distract(tidy(e / T * 100) + "%", [tidy(e / meas * 100) + "%", e + "%", tidy(e * 100) + "%", tidy(meas / T * 100) + "%"]),
          explanation: "Error = " + meas + " " + M + " " + T + " = " + e + " cm. Percentage error = (error ÷ true value) × 100 = (" + e + "/" + T + ") × 100 = " + tidy(e / T * 100) + "%.",
          steps: [{ eq: ["Error = " + meas + " " + M + " " + T + " = " + e, "Percentage error = (error/true value) × 100", "= (" + e + "/" + T + ") × 100", "= " + tidy(e / T * 100) + "%"] }, "Divide by the true value, not by the measured value."],
          trap: "The percentage error is based on the true value, not the measured one."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(1, 5), b = R.pick([2, 3, 4, 5, 6, 8]), c = R.int(1, 5), d = R.pick([2, 3, 4, 5, 6, 8]);
        while (d === b) d = R.pick([2, 3, 4, 5, 6, 8]);
        var n = a * d + c * b, dd = b * d, right = SW.frac(n, dd);
        return {
          q: "Evaluate " + a + "/" + b + " + " + c + "/" + d + ".",
          correct: right, wrong: S.distract(right, [SW.frac(a + c, b + d), SW.frac(a * c, b * d), SW.frac(a * d - c * b, dd), SW.frac(n, b + d)]),
          explanation: "Use a common denominator of " + dd + ". " + a + "/" + b + " = " + (a * d) + "/" + dd + " and " + c + "/" + d + " = " + (c * b) + "/" + dd + ". Add: " + n + "/" + dd + " = " + right + ".",
          steps: [st("Write both fractions over the common denominator.", { table: { head: ["Fraction", "Multiply top and bottom by", "Equivalent fraction"], rows: [[a + "/" + b, String(d), (a * d) + "/" + dd], [c + "/" + d, String(b), (c * b) + "/" + dd]] } }), { eq: [(a * d) + "/" + dd + " + " + (c * b) + "/" + dd + " = " + n + "/" + dd, "= " + right] }],
          trap: "Do not add the tops and the bottoms separately. Find a common denominator first."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 9) / 10, b = R.int(2, 9) / 100 * 5, ans = Math.round(a * b * 10000) / 10000;
        return {
          q: "Evaluate " + tidy(a) + " × " + tidy(b) + ".",
          correct: tidy(ans), wrong: S.distract(tidy(ans), [tidy(ans * 10), tidy(ans / 10), tidy(a + b), tidy(ans * 100)]),
          explanation: "Multiply the digits as whole numbers, then place the decimal point so that the answer has as many decimal places as both numbers together. The answer is " + tidy(ans) + ".",
          steps: [{ eq: [tidy(a * 10) + " × " + tidy(b * 100) + " = " + (a * 10 * b * 100), "Decimal places: 1 + 2 = 3", "Answer = " + tidy(ans)] }, "Count the decimal places in both numbers and give the answer the same total."],
          trap: "The decimal point moves by the total number of decimal places in both numbers."
        };
      } },
    { gen: function (R, S) {
        var N = R.pick([400, 800, 1200, 2000, 4000]), v = N * 0.075, tot = N + v;
        return {
          q: "An item costs ₦" + S.comma(N) + " before tax. Value added tax (VAT) is 7.5%. Find the total price including VAT.",
          correct: "₦" + S.comma(tot), wrong: S.distract("₦" + S.comma(tot), ["₦" + S.comma(v), "₦" + S.comma(N - v), "₦" + S.comma(N + N * 0.75), "₦" + S.comma(N + N * 0.0075)]),
          explanation: "VAT = 7.5% of " + S.comma(N) + " = 0.075 × " + S.comma(N) + " = ₦" + S.comma(v) + ". The total is " + S.comma(N) + " + " + S.comma(v) + " = ₦" + S.comma(tot) + ".",
          steps: [st("Work out the VAT and add it to the price.", { table: { head: ["Item", "Working", "Amount (₦)"], rows: [["Price before tax", "", S.comma(N)], ["VAT", "7.5% of " + S.comma(N), S.comma(v)], ["Total price", "", S.comma(tot)]] } })],
          trap: "The question asks for the total price, so add the VAT to the original price."
        };
      } },
    { gen: function (R, S) {
        var C = R.pick([400, 500, 800, 1000, 2000]), g = R.pick([10, 20, 25, 30, 40]), Sp = C * (1 + g / 100);
        return {
          q: "A trader buys an article for ₦" + S.comma(C) + " and sells it for ₦" + S.comma(Sp) + ". Find the profit percent.",
          correct: g + "%", wrong: S.distract(g + "%", [tidy((Sp - C) / Sp * 100) + "%", (g * 2) + "%", tidy(Sp / C * 100) + "%", (g + 5) + "%"]),
          explanation: "Profit = " + S.comma(Sp) + " " + M + " " + S.comma(C) + " = ₦" + S.comma(Sp - C) + ". Profit percent = (profit ÷ cost price) × 100 = (" + S.comma(Sp - C) + "/" + S.comma(C) + ") × 100 = " + g + "%.",
          steps: [{ eq: ["Profit = " + S.comma(Sp) + " " + M + " " + S.comma(C) + " = " + S.comma(Sp - C), "Profit percent = (profit/cost price) × 100", "= (" + S.comma(Sp - C) + "/" + S.comma(C) + ") × 100", "= " + g + "%"] }, "Profit percent is always taken on the cost price."],
          trap: "Divide the profit by the cost price. Dividing by the selling price gives a smaller wrong answer."
        };
      } },
    { gen: function (R, S) {
        var d = R.int(21, 99), e = R.int(2, 6), mant = (d / 10).toFixed(1), neg = R.pick([true, false]);
        var val = neg ? d / 10 * Math.pow(10, -e) : d / 10 * Math.pow(10, e);
        var dec = neg ? "0." + "0".repeat(e - 1) + String(d) : String(d * Math.pow(10, e - 1));
        var right = mant + " × 10^(" + (neg ? M : "") + e + ")";
        return {
          q: "Express " + dec + " in standard form.",
          correct: right, wrong: S.distract(right, [mant + " × 10^(" + (neg ? "" : M) + e + ")", String(d) + " × 10^(" + (neg ? M : "") + e + ")", mant + " × 10^(" + (neg ? M : "") + (e + 1) + ")", mant + " × 10^(" + (neg ? M : "") + (e - 1) + ")"]),
          explanation: "Standard form is A × 10^n with 1 ≤ A < 10. Move the decimal point to sit after the first non zero digit. This gives " + right + ".",
          steps: [{ eq: ["Number = " + dec, "First non zero digit gives A = " + mant, "The point moves " + e + " places " + (neg ? "to the right, so n = " + M + e : "to the left, so n = " + e), "Answer: " + right] }, "A small number has a negative power and a large number has a positive power."],
          trap: "The first number A must be between 1 and 10. The power shows how far the point moved."
        };
      } }
  ];

  // ---------- Euclidean geometry ----------
  Q["euclidean"] = [
    { gen: function (R, S) {
        var n = R.pick([5, 6, 8, 9, 10, 12]), ang = (n - 2) * 180 / n;
        return {
          q: "Find the size of each interior angle of a regular polygon with " + n + " sides.",
          correct: ang + "°", wrong: S.distract(ang + "°", [(360 / n) + "°", ((n - 2) * 180) + "°", (180 - ang + 10) + "°", (ang + 10) + "°"]),
          explanation: "Sum of interior angles = (n " + M + " 2) × 180° = " + ((n - 2) * 180) + "°. Each angle = " + ((n - 2) * 180) + "°/" + n + " = " + ang + "°.",
          steps: [{ eq: ["Sum = (n " + M + " 2) × 180° = " + ((n - 2) * 180) + "°", "Each angle = " + ((n - 2) * 180) + "°/" + n, "= " + ang + "°"] }, "Check: each interior angle and its exterior angle add to 180°."],
          trap: "The exterior angle is 360°/n. Do not give it as the interior angle."
        };
      } },
    { gen: function (R, S) {
        var e = R.pick([30, 36, 40, 45, 60, 72]), n = 360 / e;
        return {
          q: "Each exterior angle of a regular polygon is " + e + "°. How many sides has the polygon?",
          correct: String(n), wrong: S.distract(String(n), [String(n + 1), String(n - 1), String(180 - e), String((180 - e) / 10)]),
          explanation: "The exterior angles of any polygon add up to 360°. So the number of sides = 360°/" + e + "° = " + n + ".",
          steps: [{ eq: ["Sum of exterior angles = 360°", "Number of sides = 360°/" + e + "°", "= " + n] }, "This works for any regular polygon."],
          trap: "Use 360° for the exterior angles. The 180° rule is for a straight line."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(60, 120), c = 180 - a;
        return {
          q: "ABCD is a cyclic quadrilateral. Angle ABC = " + a + "°. Find angle ADC.",
          correct: c + "°", wrong: S.distract(c + "°", [(360 - a) + "°", a + "°", (90 - a % 90) + "°", (c + 10) + "°"]),
          explanation: "Opposite angles of a cyclic quadrilateral add up to 180°. So angle ADC = 180° " + M + " " + a + "° = " + c + "°.",
          steps: [{ eq: ["ABC + ADC = 180°", a + "° + ADC = 180°", "ADC = " + c + "°"] }, "Angles ABC and ADC are opposite corners of the quadrilateral."],
          trap: "Opposite angles add to 180°. Angles next to each other do not."
        };
      } },
    { gen: function (R, S) {
        var x = R.int(20, 70), c = 2 * x;
        return {
          q: "An arc subtends an angle of " + x + "° at the circumference of a circle. What angle does the same arc subtend at the centre?",
          correct: c + "°", wrong: S.distract(c + "°", [x + "°", (x / 2) + "°", (180 - x) + "°", (c + 10) + "°"]),
          explanation: "The angle at the centre is twice the angle at the circumference on the same arc. So the angle at the centre is 2 × " + x + "° = " + c + "°.",
          steps: [{ eq: ["Angle at centre = 2 × angle at circumference", "= 2 × " + x + "°", "= " + c + "°"] }, "Both angles must stand on the same arc."],
          trap: "The angle at the centre is the larger one. Double the circumference angle, do not halve it."
        };
      } },
    { gen: function (R, S) {
        var a = R.pick([2, 3, 4, 6]), b = R.pick([6, 8, 9, 12]), c = R.pick([3, 4, 6]);
        while ((a * b) % c !== 0) c = R.pick([2, 3, 4, 6]);
        var x = a * b / c;
        return {
          q: "Two chords AB and CD of a circle meet at E inside the circle. AE = " + a + " cm, EB = " + b + " cm and CE = " + c + " cm. Find ED.",
          correct: x + " cm", wrong: S.distract(x + " cm", [(a + b - c) + " cm", tidy(c * b / a) + " cm", (a * b) + " cm", (x + 1) + " cm"]),
          explanation: "For intersecting chords, AE × EB = CE × ED. So " + a + " × " + b + " = " + c + " × ED and ED = " + (a * b) + "/" + c + " = " + x + " cm.",
          steps: [{ eq: ["AE × EB = CE × ED", a + " × " + b + " = " + c + " × ED", "ED = " + (a * b) + "/" + c, "ED = " + x + " cm"] }, "Multiply the two parts of one chord and equate that to the product of the two parts of the other."],
          trap: "Multiply the two parts of the same chord together. Do not add them."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(40, 140), c = 180 - a;
        return {
          q: "Two parallel lines are cut by a transversal. One interior angle on one side of the transversal is " + a + "°. Find the other interior angle on the same side.",
          correct: c + "°", wrong: S.distract(c + "°", [a + "°", (360 - a) + "°", (90 - a % 90 + 5) + "°", (c + 10) + "°"]),
          explanation: "Interior angles on the same side of a transversal between parallel lines add up to 180°. So the other angle is 180° " + M + " " + a + "° = " + c + "°.",
          steps: [{ eq: ["Interior angles on the same side add to 180°", a + "° + x = 180°", "x = " + c + "°"] }, "Alternate angles are equal. Interior angles on the same side add to 180°."],
          trap: "Do not mix up alternate angles, which are equal, with interior angles on the same side, which add to 180°."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(30, 80), b = R.int(30, 70), e = a + b;
        return {
          q: "In triangle PQR, angle P = " + a + "° and angle Q = " + b + "°. The side QR is extended to S. Find the exterior angle PRS.",
          correct: e + "°", wrong: S.distract(e + "°", [(180 - e) + "°", (180 - a) + "°", (180 - b) + "°", (e + 10) + "°"]),
          explanation: "An exterior angle of a triangle equals the sum of the two opposite interior angles. So PRS = " + a + "° + " + b + "° = " + e + "°.",
          steps: [{ eq: ["Exterior angle = sum of the two opposite interior angles", "PRS = " + a + "° + " + b + "°", "= " + e + "°"] }, "Check: the interior angle R is " + (180 - e) + "° and " + (180 - e) + "° + " + e + "° = 180°."],
          trap: "The two interior angles used are the ones that are not next to the exterior angle."
        };
      } },
    { q: "An angle of 45° can be constructed by:",
      options: ["Bisecting a right angle", "Bisecting an angle of 60°", "Adding 30° to 60°", "Doubling an angle of 30°"], answer: 0,
      explanation: "A right angle is 90°. Bisecting it gives 45°. Bisecting 60° gives 30°, adding 30° to 60° gives 90°, and doubling 30° gives 60°.",
      steps: [st("Check what each method gives.", { table: { head: ["Method", "Result"], rows: [["Bisect a right angle", "45°"], ["Bisect 60°", "30°"], ["Add 30° to 60°", "90°"], ["Double 30°", "60°"]] } }), "Only bisecting a right angle gives 45°."],
      trap: "To bisect means to cut an angle into two equal parts, so the angle is halved." }
  ];

  // ---------- Loci ----------
  Q["loci"] = [
    { q: "What is the locus of points that are a fixed distance from a fixed point?",
      options: ["A circle", "A straight line", "A parabola", "A pair of parallel lines"], answer: 0,
      explanation: "All points at the same distance from a fixed point lie on a circle. The fixed point is the centre and the fixed distance is the radius.",
      steps: [st("Match each rule to its locus.", { table: { head: ["Rule", "Locus"], rows: [["Fixed distance from a point", "Circle"], ["Equidistant from two points", "Perpendicular bisector"], ["Equidistant from two lines that cross", "Angle bisectors"], ["Fixed distance from a line", "Two parallel lines"]] } })],
      trap: "A locus is a path. It is the set of all points that obey the rule." },
    { q: "What is the locus of points equidistant from two fixed points A and B?",
      options: ["The perpendicular bisector of AB", "The line AB", "A circle with centre A", "The angle bisector at A"], answer: 0,
      explanation: "Points that are the same distance from A and from B lie on the line that cuts AB in half at right angles. This is the perpendicular bisector of AB.",
      steps: [{ eq: ["Distance to A = distance to B", "Locus = perpendicular bisector of AB"] }, "The midpoint of AB is one point on this locus."],
      trap: "The locus is not the line AB. It crosses AB at its midpoint at right angles." },
    { q: "What is the locus of points equidistant from two lines that cross each other?",
      options: ["The two angle bisectors", "A circle", "One straight line only", "The perpendicular bisector"], answer: 0,
      explanation: "Two crossing lines form two pairs of angles. The points equidistant from the two lines lie on the bisectors of these angles, so the locus is a pair of lines.",
      steps: [st("Bisect each pair of vertically opposite angles.", { note: "Two lines cross at a point, so two bisectors are formed." }), "The two bisectors are at right angles to each other."],
      trap: "Remember there are two bisectors, one for each pair of opposite angles." },
    { q: "What is the locus of points equidistant from two parallel lines?",
      options: ["A parallel line halfway between them", "A circle", "A perpendicular line", "A line crossing both"], answer: 0,
      explanation: "Every point on the line halfway between two parallel lines is the same distance from both. This line is parallel to both.",
      steps: [{ eq: ["Distance between the lines = d", "Locus is parallel to both, at distance d/2 from each"] }, "Draw the middle line parallel to the two given lines."],
      trap: "The middle line is parallel to the given lines, not perpendicular to them." },
    { q: "What is the locus of points that are 3 cm from a fixed straight line?",
      options: ["Two lines parallel to the line, one on each side", "One line parallel to it", "A circle of radius 3 cm", "A perpendicular line"], answer: 0,
      explanation: "Points 3 cm from the line can be on either side of it. This gives two parallel lines, each 3 cm from the given line.",
      steps: [st("Mark points 3 cm away on each side.", { note: "Join the points on each side with a line parallel to the original." }), "The locus is a pair of parallel lines."],
      trap: "Do not forget the second line on the other side." },
    { q: "A and B are two points 6 cm apart. How many points are 4 cm from A and 5 cm from B?",
      options: ["2", "1", "0", "4"], answer: 0,
      explanation: "The points 4 cm from A lie on a circle of radius 4 cm about A. The points 5 cm from B lie on a circle of radius 5 cm about B. Since 4 + 5 = 9 is more than 6 and 5 " + M + " 4 = 1 is less than 6, the circles cut at 2 points.",
      steps: [st("Compare the radii with the distance between the centres.", { table: { head: ["Test", "Value", "Result"], rows: [["Sum of radii", "4 + 5 = 9", "More than 6"], ["Difference of radii", "5 " + M + " 4 = 1", "Less than 6"], ["Conclusion", "", "The circles cross at 2 points"]] } })],
      trap: "Two circles can meet at 0, 1 or 2 points. Compare the distance between the centres with the radii." },
    { gen: function (R, S) {
        var r = R.pick([7, 14, 21]), L = 2 * 22 / 7 * r;
        return {
          q: "A point moves so that it is always " + r + " cm from a fixed point O. Find the length of its path for one full turn. (Take π = 22/7)",
          correct: L + " cm", wrong: S.distract(L + " cm", [(L / 2) + " cm", (L * 2) + " cm", S.comma(22 / 7 * r * r) + " cm", (r * 2) + " cm"]),
          explanation: "The path is a circle of radius " + r + " cm. Its length is the circumference 2πr = 2 × (22/7) × " + r + " = " + L + " cm.",
          steps: [{ eq: ["Locus = circle of radius " + r + " cm", "Circumference = 2πr", "= 2 × (22/7) × " + r, "= " + L + " cm"] }, "The length of a path is a circumference, not an area."],
          trap: "A length is measured with 2πr. The formula πr² gives an area."
        };
      } },
    { q: "A and B are fixed points and P moves so that angle APB = 90° always. What is the locus of P?",
      options: ["A circle with AB as diameter", "The perpendicular bisector of AB", "A straight line parallel to AB", "A circle with centre A"], answer: 0,
      explanation: "The angle in a semicircle is 90°. So every point P that makes a right angle with A and B lies on the circle whose diameter is AB.",
      steps: [{ eq: ["Angle in a semicircle = 90°", "So P lies on the circle with diameter AB"] }, "A and B themselves are the ends of the diameter."],
      trap: "A right angle at P points to a semicircle. AB is the diameter, not a radius." }
  ];

  // ---------- Representation of data ----------
  Q["datarep"] = [
    { gen: function (R, S) {
        var T = R.pick([36, 40, 45, 60, 72, 90, 120]), f = R.int(2, 20), tries = 0;
        while ((360 * f) % T !== 0 && tries++ < 200) f = R.int(2, 20);
        if ((360 * f) % T !== 0) { T = 40; f = 5; }
        var ang = 360 * f / T;
        return {
          q: "In a survey of " + T + " students, " + f + " chose football. What angle represents football on a pie chart?",
          correct: ang + "°", wrong: S.distract(ang + "°", [tidy(f / T * 100) + "°", (360 - ang) + "°", tidy(T / f) + "°", (ang * 2) + "°"]),
          explanation: "Angle = (frequency ÷ total) × 360° = (" + f + "/" + T + ") × 360° = " + ang + "°.",
          steps: [{ eq: ["Angle = (f/total) × 360°", "= (" + f + "/" + T + ") × 360°", "= " + ang + "°"] }, "The whole circle stands for the whole group, and 360° is the full circle."],
          trap: "Multiply by 360°, not by 100. Multiplying by 100 gives a percentage."
        };
      } },
    { gen: function (R, S) {
        var a = R.pick([30, 36, 45, 60, 72, 90]), f = R.int(4, 20), T = 360 * f / a;
        return {
          q: "On a pie chart, a sector of " + a + "° represents " + f + " students. How many students are represented altogether?",
          correct: String(T), wrong: S.distract(String(T), [String(T / 2), String(f * a), String(360 / a), String(T + f)]),
          explanation: "The whole circle is 360°. Total = (360°/" + a + "°) × " + f + " = " + (360 / a) + " × " + f + " = " + T + ".",
          steps: [{ eq: [a + "° stands for " + f + " students", "360°/" + a + "° = " + tidy(360 / a), "Total = " + tidy(360 / a) + " × " + f + " = " + T] }, "Find how many sectors of this size fit into the full circle."],
          trap: "Compare the sector with the full 360°. Do not compare it with 100."
        };
      } },
    { gen: function (R, S) {
        var xs = [1, 2, 3, 4, 5], fs = [R.int(1, 6), R.int(2, 8), R.int(3, 9), R.int(2, 7), R.int(1, 5)], T = fs.reduce(function (a, b) { return a + b; }, 0), k = R.int(3, 4), atLeast = 0;
        xs.forEach(function (x, i) { if (x >= k) atLeast += fs[i]; });
        return {
          table: freqTable(xs, fs),
          q: "The table shows the scores of students in a test. How many students scored at least " + k + "?",
          correct: String(atLeast), wrong: S.distract(String(atLeast), [String(T), String(T - atLeast), String(fs[k - 1]), String(atLeast + 1)]),
          explanation: "At least " + k + " means " + k + " or more. Add the frequencies for those scores: " + xs.map(function (x, i) { return x >= k ? fs[i] : null; }).filter(function (v) { return v !== null; }).join(" + ") + " = " + atLeast + ".",
          steps: [st("Pick out the rows with a score of " + k + " or more.", { table: { head: ["Score (x)", "Frequency (f)", "Counted?"], rows: xs.map(function (x, i) { return [String(x), String(fs[i]), x >= k ? "Yes" : "No"]; }) } }), "Add the frequencies of the rows marked Yes."],
          trap: "At least " + k + " includes " + k + " itself and everything above it."
        };
      } },
    { gen: function (R, S) {
        var fs = [R.int(2, 6), R.int(5, 12), R.int(4, 10), R.int(1, 5)], mx = Math.max.apply(null, fs), idx = fs.indexOf(mx), cls = ["1 to 10", "11 to 20", "21 to 30", "31 to 40"];
        if (fs.filter(function (v) { return v === mx; }).length > 1) { fs[idx] += 2; mx = fs[idx]; }
        return {
          table: { head: ["Class", "Frequency"], rows: cls.map(function (c, i) { return [c, String(fs[i])]; }) },
          q: "The table shows a grouped frequency distribution. Find the modal class.",
          correct: cls[idx], wrong: S.distract(cls[idx], cls),
          explanation: "The modal class is the class with the highest frequency. The highest frequency is " + mx + ", so the modal class is " + cls[idx] + ".",
          steps: [st("Find the largest frequency in the table.", { table: { head: ["Class", "Frequency"], rows: cls.map(function (c, i) { return [c, String(fs[i])]; }) } }), "The class opposite the largest frequency is the modal class."],
          trap: "The modal class is the class name, not the frequency."
        };
      } },
    { gen: function (R, S) {
        var xs = [1, 2, 3, 4], fs = [R.int(2, 8), R.int(4, 10), R.int(3, 9), R.int(1, 6)], T = fs.reduce(function (a, b) { return a + b; }, 0), i = R.int(0, 3);
        var right = tidy(fs[i] / T * 100) + "%";
        return {
          table: freqTable(xs, fs),
          q: "The table shows the number of children in each family. What percentage of the families have " + xs[i] + " children? Give your answer to the nearest whole number if needed.",
          correct: String(Math.round(fs[i] / T * 100)) + "%", wrong: S.distract(String(Math.round(fs[i] / T * 100)) + "%", [String(fs[i]) + "%", String(Math.round(fs[i] / T * 360)) + "%", String(Math.round((T - fs[i]) / T * 100)) + "%", String(Math.round(fs[i] / T * 100) + 5) + "%"]),
          explanation: "The total number of families is " + T + ". Percentage = (" + fs[i] + "/" + T + ") × 100 = " + tidy(fs[i] / T * 100) + "%, which is about " + Math.round(fs[i] / T * 100) + "%.",
          steps: [st("Find the total frequency first.", { eq: ["Total = " + fs.join(" + ") + " = " + T] }), { eq: ["Percentage = (" + fs[i] + "/" + T + ") × 100", "= " + tidy(fs[i] / T * 100) + "%"] }],
          trap: "Divide by the total frequency, not by the largest frequency."
        };
      } },
    { q: "In a histogram where all the classes have equal width, what does the height of each bar represent?",
      options: ["The frequency of the class", "The width of the class", "The mean of the class", "The class boundary"], answer: 0,
      explanation: "When class widths are equal, the height of a bar is proportional to the frequency of that class, so taller bars mean more items.",
      steps: [st("Compare the main chart types.", { table: { head: ["Chart", "What is shown"], rows: [["Bar chart", "Height shows the frequency of each category, with gaps between bars"], ["Histogram", "Bars touch and the height shows frequency for equal class widths"], ["Pie chart", "Each sector angle shows the share of the total"]] } })],
      trap: "A histogram has no gaps between bars. A bar chart has gaps." },
    { gen: function (R, S) {
        var parts = R.pick([[90, 120, 150], [60, 100, 200], [72, 108, 180], [45, 135, 180]]), n = parts.length, T = R.pick([36, 72, 144]), ts = parts.map(function (a) { return a / 360 * T; }), i = R.int(0, 2);
        return {
          q: "A pie chart has three sectors of " + parts.join("°, ") + "°. The chart represents " + T + " people. How many people does the " + parts[i] + "° sector represent?",
          correct: tidy(ts[i]), wrong: S.distract(tidy(ts[i]), [tidy(parts[i] / 100 * T), tidy(T / parts[i]), tidy(ts[i] * 2), tidy(ts[i] + 2)]),
          explanation: "Number = (angle ÷ 360°) × total = (" + parts[i] + "/360) × " + T + " = " + tidy(ts[i]) + ".",
          steps: [{ eq: ["Number = (angle/360°) × total", "= (" + parts[i] + "/360) × " + T, "= " + tidy(ts[i])] }, "A sector is a fraction of the whole circle."],
          trap: "Divide the angle by 360°, not by 100."
        };
      } }
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["mathematics"] = Q;
})();
  
  
  
 
