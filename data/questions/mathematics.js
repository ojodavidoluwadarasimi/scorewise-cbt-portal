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
          steps: ["Sum α + β = " + S.num(sm) + " and product αβ = " + S.num(pr) + ".", "Use α² + β² = (α + β)² " + M + " 2αβ.", "Substitute: " + S.num(sm * sm) + " " + M + " 2(" + S.num(pr) + ") = " + S.num(ans) + "."],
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
          steps: ["Difference in parts: " + c + " " + M + " " + a + " = " + (c - a) + ".", "One part = " + S.comma(D) + " ÷ " + (c - a) + " = ₦" + S.comma(u) + ".", "Total parts = " + (a + b + c), "Total = " + (a + b + c) + " × " + S.comma(u) + " = ₦" + S.comma(T) + "."],
          trap: "The given amount is the difference between two shares, not one whole share. First find the value of one part."
        };
      } },
    { gen: function (R, S) {
        var P = R.pick([10000, 20000, 50000]), r = R.pick([5, 10, 20]), diff = P * r * r / 10000;
        return {
          q: "Find the difference between the compound interest and the simple interest on ₦" + S.comma(P) + " for 2 years at " + r + "% per annum.",
          correct: "₦" + S.comma(diff), wrong: S.distract("₦" + S.comma(diff), ["₦" + S.comma(P * r * 2 / 100), "₦" + S.comma(P * (Math.pow(1 + r / 100, 2) - 1)), "₦" + S.comma(P * r / 100)]),
          explanation: "Simple interest for 2 years is " + S.comma(P * r * 2 / 100) + ". Compound interest is " + S.comma(P) + "(1 + " + r + "/100)² " + M + " " + S.comma(P) + " = " + S.comma(P * (Math.pow(1 + r / 100, 2) - 1)) + ". The difference is ₦" + S.comma(diff) + ".",
          steps: ["Simple interest = " + S.comma(P) + " × " + r + " × 2 ÷ 100 = " + S.comma(P * r * 2 / 100) + ".", "Compound amount = " + S.comma(P) + " × (1 + " + r / 100 + ")² = " + S.comma(P * Math.pow(1 + r / 100, 2)) + ", so compound interest = " + S.comma(P * (Math.pow(1 + r / 100, 2) - 1)) + ".", "Difference = " + S.comma(P * (Math.pow(1 + r / 100, 2) - 1)) + " " + M + " " + S.comma(P * r * 2 / 100) + " = ₦" + S.comma(diff) + "."],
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
          explanation: "Combine: ln x(x + " + d + ") = ln " + A + ", so x(x + " + d + ") = " + A + " and x² + " + d + "x " + M + " " + A + " = 0, which factorises as (x " + M + " " + x0 + ")(x + " + (x0 + d) + ") = 0. We need x > 0, so x = " + x0 + ".",
          steps: ["Combine the logs: ln[x(x + " + d + ")] = ln " + A + ".", "Remove the logs: x² + " + d + "x = " + A + ".", "Factorise: (x " + M + " " + x0 + ")(x + " + (x0 + d) + ") = 0.", "Reject x = " + M + (x0 + d) + " since ln x needs x > 0. So x = " + x0 + "."],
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
          steps: ["Total outcomes = 6 × 6 = 36.", "List the pairs that add up to " + k + " and count them: " + ways + " pairs.", "Probability = " + ways + "/36 = " + right + "."],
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

  // Additional verified foundational practice items to complete the JAMB level pool.
  Q.indices.push({ q: 'If 3x + 5 = 20, find x.', options: ['5', '3', '10', '15'], answer: 0, explanation: 'Subtract five from both sides to obtain 3x = 15, then divide by three. The value of x is five.', level: "jamb" });
  Q.quadratics.push({ q: 'A trader buys an item for ₦800 and sells it for ₦1,000. Find the profit percentage.', options: ['25%', '20%', '15%', '10%'], answer: 0, explanation: 'Profit is ₦200. Divide by the cost price of ₦800 and multiply by 100 to obtain 25%.', level: "jamb" });
  Q.percentages.push({ q: 'The sum of the interior angles of a triangle is', options: ['180°', '90°', '270°', '360°'], answer: 0, explanation: 'The interior angles of every Euclidean triangle add up to 180 degrees.', level: "jamb" });
                  
  
  // ======================= NUMBER BASES =======================
  Q.bases = [
    { q: "Convert 1011₂ to a number in base ten.", options: ["11", "13", "9", "10"], answer: 0,
      explanation: "Write the place values 8, 4, 2, 1 under the digits. 1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 = 8 + 0 + 2 + 1 = 11.",
      steps: ["Place values from the right are 1, 2, 4, 8.", "Add the place values that have a digit 1: 8 + 2 + 1 = 11."], trap: "Read the place values from the right, starting at 1, not from the left." },
    { q: "Express 25 in base ten as a number in base two.", options: ["11001₂", "10011₂", "11010₂", "10101₂"], answer: 0,
      explanation: "Divide by 2 repeatedly: 25 gives remainder 1, 12 gives 0, 6 gives 0, 3 gives 1, 1 gives 1. Reading the remainders from the last to the first gives 11001.",
      steps: ["25 ÷ 2 = 12 remainder 1; 12 ÷ 2 = 6 remainder 0; 6 ÷ 2 = 3 remainder 0.", "3 ÷ 2 = 1 remainder 1; 1 ÷ 2 = 0 remainder 1.", "Read the remainders from the bottom up: 11001."], trap: "The remainders must be read from the last one to the first one, not in the order you found them." },
    { q: "Evaluate 34₅ + 23₅, giving the answer in base five.", options: ["112₅", "102₅", "121₅", "211₅"], answer: 0,
      explanation: "34₅ = 3 × 5 + 4 = 19 and 23₅ = 2 × 5 + 3 = 13. The sum is 32. Now 32 = 1 × 25 + 1 × 5 + 2, so the answer is 112₅.",
      steps: ["Change both numbers to base ten: 19 and 13.", "Add: 19 + 13 = 32.", "Change 32 back to base five: 112₅."], trap: "Do not add the digits as if they were in base ten. Convert, add, then convert back." },
    { q: "If 25 in base b equals 17 in base ten, find b.", options: ["6", "7", "5", "12"], answer: 0,
      explanation: "25 in base b means 2 × b + 5. So 2b + 5 = 17, giving 2b = 12 and b = 6. The digit 5 is allowed because 6 is greater than 5.",
      steps: ["Write 25 in base b as 2b + 5.", "Solve 2b + 5 = 17 to get b = 6."], trap: "A base must be larger than every digit used, so b = 5 cannot work when the digit 5 appears." },
    { q: "Evaluate 110₂ × 11₂, giving the answer in base two.", options: ["10010₂", "1110₂", "10100₂", "11010₂"], answer: 0,
      explanation: "110₂ = 6 and 11₂ = 3, so the product is 18. In base two, 18 = 16 + 2 = 10010₂.",
      steps: ["Convert: 110₂ = 6 and 11₂ = 3.", "Multiply: 6 × 3 = 18.", "Convert 18 to base two: 10010₂."], trap: "Converting to base ten first is safer than multiplying column by column with carries in base two." },
    { q: "Express 100₈ as a number in base two.", options: ["1000000₂", "100000₂", "10000000₂", "1001000₂"], answer: 0,
      explanation: "100₈ = 1 × 8² = 64. Since 64 = 2⁶, it is 1 followed by six zeros in base two: 1000000₂.",
      steps: ["100₈ = 8² = 64.", "64 = 2⁶, so write 1 followed by six zeros."], trap: "Count the zeros carefully. 2⁶ has six zeros, not five or seven." },
    { q: "Evaluate 1101₂ − 101₂, giving the answer in base two.", options: ["1000₂", "1010₂", "1001₂", "111₂"], answer: 0,
      explanation: "1101₂ = 13 and 101₂ = 5. The difference is 8, which is 1000₂.",
      steps: ["Convert: 1101₂ = 13 and 101₂ = 5.", "Subtract: 13 − 5 = 8.", "8 = 1000₂."], trap: "Borrowing in base two means borrowing 2, not 10." }
  ];

  // ======================= SETS =======================
  Q.sets = [
    { gen: function (R, S) {
        var U = R.pick([70, 80, 100]), A = R.int(25, 35), B = R.int(20, 30), both = R.int(5, 12), neither = U - (A + B - both);
        return {
          q: "In a class of " + U + " students, " + A + " study Economics, " + B + " study Government, and " + both + " study both. How many study neither subject?",
          correct: String(neither), wrong: S.distract(String(neither), [String(U - A - B), String(neither + both), String(neither + 3), String(neither + 5)]),
          explanation: "Students studying at least one subject = " + A + " + " + B + " " + M + " " + both + " = " + (A + B - both) + ". Neither = " + U + " " + M + " " + (A + B - both) + " = " + neither + ".",
          steps: ["Total studying at least one = n(E) + n(G) " + M + " n(E ∩ G) = " + (A + B - both) + ".", "Subtract from the universal set: " + U + " " + M + " " + (A + B - both) + " = " + neither + "."],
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
      steps: ["Elements common to A and B: 3 and 9.", "Remove them from A: {1, 5, 7}."], trap: "The element 6 is in B only, so it never appears in A minus B." }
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
      steps: ["Set 6 ÷ x = 9 ÷ 6.", "Cross multiply: 9x = 36, so x = 4."], trap: "This is a GP, so use ratios. Using a common difference would give x = 3." }
  ];

  // ======================= MATRICES AND DETERMINANTS =======================
  Q.matrices = [
    { q: "Find the determinant of the matrix [2 3; 1 4], where the rows are separated by a semicolon.", options: ["5", "11", "−5", "6"], answer: 0,
      explanation: "For [a b; c d] the determinant is ad − bc = 2 × 4 − 3 × 1 = 8 − 3 = 5.",
      steps: ["Multiply the main diagonal: 2 × 4 = 8.", "Multiply the other diagonal: 3 × 1 = 3.", "Subtract: 8 − 3 = 5."], trap: "Subtract the second diagonal from the first. Adding gives 11." },
    { q: "If A = [1 2; 3 4] and B = [0 1; 2 1], find A + B.", options: ["[1 3; 5 5]", "[1 2; 6 4]", "[0 3; 5 5]", "[1 3; 5 4]"], answer: 0,
      explanation: "Add the entries in the same position: 1 + 0 = 1, 2 + 1 = 3, 3 + 2 = 5 and 4 + 1 = 5.",
      steps: ["Top row: 1 + 0 and 2 + 1 give 1 and 3.", "Bottom row: 3 + 2 and 4 + 1 give 5 and 5."], trap: "Match each entry with the one in the same position in the other matrix." },
    { q: "Find 2 × [1 3; 0 4].", options: ["[2 6; 0 8]", "[2 3; 0 4]", "[2 6; 0 4]", "[1 6; 0 8]"], answer: 0,
      explanation: "Multiplying by 2 multiplies every entry by 2: [2 6; 0 8].",
      steps: ["Multiply each of the four entries by 2.", "2 × 1 = 2, 2 × 3 = 6, 2 × 0 = 0 and 2 × 4 = 8."], trap: "Every entry is multiplied, including the zero and the entries in the second row." },
    { q: "If the determinant of [x 2; 3 4] is 2, find x.", options: ["2", "1", "4", "−2"], answer: 0,
      explanation: "The determinant is 4x − 6. Setting 4x − 6 = 2 gives 4x = 8, so x = 2.",
      steps: ["Write 4x − 2 × 3 = 2.", "4x = 8, so x = 2."], trap: "The determinant uses ad − bc, so the term 2 × 3 is subtracted." },
    { q: "Find the inverse of the matrix [2 1; 1 1].", options: ["[1 −1; −1 2]", "[2 −1; −1 1]", "[1 1; 1 2]", "[−1 1; 1 −2]"], answer: 0,
      explanation: "The determinant is 2 × 1 − 1 × 1 = 1. Swap the diagonal entries, change the signs of the other two, and divide by 1: [1 −1; −1 2].",
      steps: ["Determinant = 2 − 1 = 1.", "Swap 2 and 1 on the main diagonal, change the signs of 1 and 1.", "Divide every entry by the determinant."], trap: "Swap the main diagonal entries, but only change the signs of the other diagonal." },
    { q: "Find the product [1 2; 0 1] × [3 0; 1 2].", options: ["[5 4; 1 2]", "[3 0; 0 2]", "[5 2; 1 4]", "[4 4; 2 1]"], answer: 0,
      explanation: "Row 1 with column 1: 1 × 3 + 2 × 1 = 5. Row 1 with column 2: 1 × 0 + 2 × 2 = 4. Row 2 with column 1: 0 × 3 + 1 × 1 = 1. Row 2 with column 2: 0 × 0 + 1 × 2 = 2.",
      steps: ["Multiply each row of the first matrix by each column of the second.", "The four results are 5, 4, 1 and 2."], trap: "Matrix multiplication is row by column, not entry by entry." },
    { q: "For what value of k is the matrix [k 4; 3 6] singular?", options: ["2", "4", "3", "1"], answer: 0,
      explanation: "A matrix is singular when its determinant is zero. 6k − 12 = 0 gives k = 2.",
      steps: ["Determinant = 6k − 4 × 3 = 6k − 12.", "Set it to zero: k = 2."], trap: "Singular means determinant zero, so the matrix has no inverse." }
  ];

   // ======================= TRIGONOMETRY =======================
  Q.trigonometry = [
    { q: "Find the value of sin 30°.", options: ["1/2", "√3/2", "1", "√3/3"], answer: 0,
      explanation: "In the 30°, 60°, 90° triangle with sides 1, √3 and 2, the side opposite 30° is 1 and the hypotenuse is 2. So sin 30° = 1/2.",
      steps: ["Sketch the 30°, 60°, 90° triangle with sides 1, √3, 2.", "sin 30° = opposite ÷ hypotenuse = 1/2."], trap: "sin 60° is √3/2. Do not swap the values for 30° and 60°." },
    { q: "Find the value of tan 45°.", options: ["1", "0", "√3", "1/2"], answer: 0,
      explanation: "At 45° the opposite side and the adjacent side are equal, so tan 45° = opposite ÷ adjacent = 1.",
      steps: ["Draw a right triangle with two equal legs.", "tan 45° = 1."], trap: "tan 0° is 0 and tan 60° is √3. Only 45° gives exactly 1." },
    { q: "A right angled triangle has a hypotenuse of 10 cm and an angle of 30°. Find the side opposite the 30° angle.", options: ["5 cm", "5√3 cm", "10 cm", "20 cm"], answer: 0,
      explanation: "opposite = hypotenuse × sin 30° = 10 × 1/2 = 5 cm.",
      steps: ["sin 30° = opposite ÷ 10.", "opposite = 10 × 1/2 = 5."], trap: "5√3 is the side opposite 60°, not 30°." },
    { q: "In a right angled triangle the hypotenuse is 5 and the side opposite θ is 3. Find sin θ.", options: ["3/5", "4/5", "3/4", "5/3"], answer: 0,
      explanation: "sin θ = opposite ÷ hypotenuse = 3/5. The other side is 4, since 3² + 4² = 5².",
      steps: ["Use sin θ = opposite ÷ hypotenuse.", "sin θ = 3/5."], trap: "4/5 is cos θ, and 3/4 is tan θ." },
    { q: "A tower is 20 m high. From a point on level ground 20 m from the foot of the tower, find the angle of elevation of the top.", options: ["45°", "30°", "60°", "90°"], answer: 0,
      explanation: "tan θ = height ÷ distance = 20 ÷ 20 = 1. Since tan 45° = 1, the angle is 45°.",
      steps: ["tan θ = 20 ÷ 20 = 1.", "θ = 45°."], trap: "Use tan because the height and the distance along the ground are the two legs." },
    { q: "Simplify sin²θ + cos²θ.", options: ["1", "0", "2", "tan²θ"], answer: 0,
      explanation: "This is the basic identity of trigonometry. For any angle θ, sin²θ + cos²θ = 1.",
      steps: ["Recall the identity for any angle θ.", "sin²θ + cos²θ = 1."], trap: "The identity holds for every angle, not only for special angles." },
    { q: "If 2 sin x = √3 and x is between 0° and 90°, find x.", options: ["60°", "30°", "45°", "90°"], answer: 0,
      explanation: "sin x = √3/2. The acute angle with this sine is 60°.",
      steps: ["Divide both sides by 2: sin x = √3/2.", "From the special angles, x = 60°."], trap: "sin 30° is 1/2. Match √3/2 with 60°." }
  ];

  // ======================= CALCULUS =======================
  Q.calculus = [
    { q: "Differentiate y = 3x⁴ with respect to x.", options: ["12x³", "12x⁴", "3x³", "4x³"], answer: 0,
      explanation: "Multiply by the power and reduce the power by 1: 4 × 3 = 12 and x⁴ becomes x³. So dy/dx = 12x³.",
      steps: ["Bring down the power 4 and multiply by 3.", "Reduce the power to 3."], trap: "Do not forget to multiply by the number in front of x." },
    { q: "Find dy/dx if y = x³ − 4x + 7.", options: ["3x² − 4", "3x² + 4", "x² − 4", "3x² − 4x"], answer: 0,
      explanation: "Differentiate term by term: x³ gives 3x², 4x gives 4, and the constant 7 gives 0. So dy/dx = 3x² − 4.",
      steps: ["x³ becomes 3x².", "−4x becomes −4.", "7 becomes 0."], trap: "The derivative of a constant is zero, and 4x becomes 4, not 4x." },
    { q: "Find the gradient of the curve y = x² at the point where x = 3.", options: ["6", "9", "3", "2"], answer: 0,
      explanation: "dy/dx = 2x. At x = 3 the gradient is 2 × 3 = 6.",
      steps: ["Differentiate: dy/dx = 2x.", "Substitute x = 3."], trap: "9 is the value of y at x = 3, not the gradient." },
    { q: "Find the value of x at the stationary point of y = x² − 6x + 5.", options: ["x = 3", "x = −3", "x = 6", "x = 2"], answer: 0,
      explanation: "A stationary point is where dy/dx = 0. dy/dx = 2x − 6 = 0, so x = 3.",
      steps: ["dy/dx = 2x − 6.", "Set it to zero and solve: x = 3."], trap: "Set the derivative to zero. Setting y to zero finds the roots, not the stationary point." },
    { q: "Evaluate the integral of 6x² with respect to x.", options: ["2x³ + K", "3x³ + K", "12x + K", "6x³ + K"], answer: 0,
      explanation: "Increase the power by 1 and divide by the new power: 6x³ ÷ 3 = 2x³. Add the constant K.",
      steps: ["x² becomes x³ ÷ 3.", "6 ÷ 3 = 2, so the result is 2x³ + K."], trap: "Always add the constant of integration K for an indefinite integral." },
    { q: "Evaluate the definite integral of 3x² with respect to x from x = 0 to x = 2.", options: ["8", "6", "12", "4"], answer: 0,
      explanation: "The integral of 3x² is x³. Then the value is 2³ − 0³ = 8.",
      steps: ["Integrate: 3x² gives x³.", "Substitute the limits: 8 − 0 = 8."], trap: "Substitute the upper limit first, then subtract the value at the lower limit." },
    { q: "Find the value of dy/dx at x = 2 if y = 5x² + 3x.", options: ["23", "13", "20", "43"], answer: 0,
      explanation: "dy/dx = 10x + 3. At x = 2 this is 20 + 3 = 23.",
      steps: ["Differentiate: 10x + 3.", "Substitute x = 2."], trap: "Do not drop the 3 that comes from differentiating 3x." }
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
          steps: ["Add all the numbers: " + sum + ".", "Divide by the number of items (" + arr.length + ").", "Result = " + S.num(mean, 2) + "."],
          trap: "Count all the items correctly for the denominator."
        };
      } },
    { q: "Find the median of the scores: 4, 9, 2, 7, 5, 8, 1.", options: ["5", "6", "7", "4"], answer: 0,
      explanation: "Arrange in order: 1, 2, 4, 5, 7, 8, 9. There are 7 numbers, so the median is the 4th term, which is 5.",
      steps: ["Order the data: 1, 2, 4, 5, 7, 8, 9.", "The middle position is (7 + 1) ÷ 2 = 4th.", "The 4th term is 5."], trap: "Always arrange the numbers in order before choosing the middle one." },
    { q: "Find the mode of the scores: 2, 3, 3, 5, 3, 7, 5.", options: ["3", "5", "2", "7"], answer: 0,
      explanation: "The mode is the value that occurs most often. 3 occurs three times, 5 occurs twice and the others once.",
      steps: ["Count how often each value appears.", "3 appears most, three times."], trap: "The mode is the most frequent value itself, not how many times it occurs." },
    { q: "Find the median of 3, 5, 7, 9, 11, 13.", options: ["8", "7", "9", "6"], answer: 0,
      explanation: "There are 6 numbers, so the median is the mean of the 3rd and 4th terms: (7 + 9) ÷ 2 = 8.",
      steps: ["Six values, so take the two middle ones: 7 and 9.", "Their mean is 8."], trap: "With an even number of values the median is the mean of the two middle values." },
    { q: "Find the range of the scores: 12, 5, 9, 20, 3.", options: ["17", "20", "15", "23"], answer: 0,
      explanation: "Range = highest − lowest = 20 − 3 = 17.",
      steps: ["Highest is 20 and lowest is 3.", "20 − 3 = 17."], trap: "The range is a difference, not the highest value." },
    { q: "The mean of 4 numbers is 10. When a fifth number 20 is added, find the new mean.", options: ["12", "15", "11", "13"], answer: 0,
      explanation: "The sum of the first four numbers is 4 × 10 = 40. With 20 added the sum is 60 for 5 numbers, so the mean is 60 ÷ 5 = 12.",
      steps: ["Sum of the four numbers = 40.", "New sum = 60 and new count = 5.", "New mean = 12."], trap: "Do not average 10 and 20. Use the totals and the new count." },
    { q: "The mean of 3, x, 9 and 5 is 6. Find x.", options: ["7", "6", "8", "5"], answer: 0,
      explanation: "The sum must be 4 × 6 = 24. So 3 + x + 9 + 5 = 24, which gives 17 + x = 24 and x = 7.",
      steps: ["Total = 4 × 6 = 24.", "x = 24 − 17 = 7."], trap: "Multiply the mean by the number of values to get the total first." }
  ];


  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["mathematics"] = Q;
})();
              
