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
  Q.number_bases = [
    { gen: function (R, S) {
        var base1 = R.pick([2, 5]), base2 = R.pick([7, 8]), val = R.int(15, 45);
        var s1 = val.toString(base1), s2 = val.toString(base2);
        return {
          q: "Convert " + s1 + S.sub(base1) + " to base " + base2 + ".",
          correct: s2 + S.sub(base2),
          wrong: S.distract(s2 + S.sub(base2), [String(Number(s2) + 1) + S.sub(base2), String(Math.max(0, Number(s2) - 2)) + S.sub(base2), String(s2).split("").reverse().join("") + S.sub(base2), String(Number(s2) + 10) + S.sub(base2)]),
          explanation: "First convert " + s1 + " base " + base1 + " to base 10: " + val + ". Then divide successively by " + base2 + " to get " + s2 + " base " + base2 + ".",
          steps: ["Convert to base 10 by expanding powers of " + base1 + ".", "Divide the base 10 value (" + val + ") successively by " + base2 + " noting the remainders.", "Read the remainders bottom-up to yield " + s2 + " base " + base2 + "."],
          trap: "Always convert to base 10 as an intermediate step before moving to another non-decimal base."
        };
      } },
    { q: "Evaluate 1011₂ + 1101₂ in base 2.", options: ["11000₂", "10010₂", "11100₂", "10110₂"], answer: 0,
      explanation: "Adding column by column in base 2: 1+1=10 (write 0, carry 1), 1+0+0+carry=10 (write 0, carry 1), 0+1+1+carry=11 (write 1, carry 1), 1+1+carry=11. Result is 11000₂.",
      steps: ["Align the binary numbers vertically.", "Add each column from right to left, remembering that 1 + 1 = 10₂ and 1 + 1 + 1 = 11₂.", "Result is 11000₂."], trap: "Do not treat binary addition like base 10. Remember that a sum of 2 results in a carry of 1 into the next column." },
    { gen: function (R, S) {
        var x = R.int(2, 5), ans = 2 * x + 3;
        return {
          q: "If 23" + S.sub(x) + " = " + ans + S.sub(10) + ", find the value of base x.",
          correct: "x = " + x, wrong: S.distract("x = " + x, ["x = " + (x + 1), "x = " + (x - 1), "x = " + (x + 2), "x = 6"]),
          explanation: "Expand 23 in base " + x + " in powers of x: 2(x) + 3(1) = " + ans + ". Solving gives 2x = " + (ans - 3) + ", so x = " + x + ".",
          steps: ["Expand digits: 2 × x¹ + 3 × x⁰ = " + ans + ".", "Simplify: 2x + 3 = " + ans + ".", "Isolate x to get x = " + x + "."],
          trap: "The subscript indicates the base. The digit must always be strictly less than the base (here x > 3)."
        };
      } }
  ];

  // ======================= SETS =======================
  Q.sets = [
    { gen: function (R, S) {
        var U = R.pick([50, 60, 100]), A = R.int(25, 35), B = R.int(20, 30), both = R.int(5, 12), neither = U - (A + B - both);
        return {
          q: "In a class of " + U + " students, " + A + " study Economics, " + B + " study Government, and " + both + " study both. How many study neither subject?",
          correct: String(neither), wrong: S.distract(String(neither), [String(U - A - B), String(neither + both), String(neither - 3), String(neither + 5)]),
          explanation: "Using the principle of inclusion-exclusion, students studying at least one subject = " + A + " + " + B + " " + M + " " + both + " = " + (A + B - both) + ". Neither = " + U + " " + M + " " + (A + B - both) + " = " + neither + ".",
          steps: ["Total studying at least one = n(E) + n(G) − n(E ∩ G) = " + (A + B - both) + ".", "Subtract from universal set U: " + U + " − " + (A + B - both) + " = " + neither + "."],
          trap: "Do not forget to subtract the intersection (both) once. Adding A and B directly double-counts students taking both."
        };
      } },
    { q: "If P = {prime numbers less than 10} and Q = {even numbers less than 10}, find P ∩ Q.", options: ["{2}", "{2, 3, 5, 7}", "{4, 6, 8}", "{}"], answer: 0,
      explanation: "P = {2, 3, 5, 7} and Q = {2, 4, 6, 8}. Their intersection (elements in both sets) is {2}.",
      steps: ["List elements of P: {2, 3, 5, 7}.", "List elements of Q: {2, 4, 6, 8}.", "Find common elements: {2}."], trap: "1 is not a prime number. Do not include 1 in set P." }
  ];

  // ======================= PROGRESSIONS (AP & GP) =======================
  Q.progressions = [
    { gen: function (R, S) {
        var a = R.int(2, 9), d = R.int(2, 5), n = R.int(10, 20), term = a + (n - 1) * d, sum = (n / 2) * (2 * a + (n - 1) * d);
        return {
          q: "Find the sum of the first " + n + " terms of the AP: " + a + ", " + (a + d) + ", " + (a + 2 * d) + ", ...",
          correct: String(sum), wrong: S.distract(String(sum), [String(sum + d * 10), String(term * n), String(sum - 20), String(sum + 50)]),
          explanation: "First term a = " + a + ", common difference d = " + d + ", number of terms n = " + n + ". Use Sn = (n/2)[2a + (n - 1)d] to get " + sum + ".",
          steps: ["Identify a = " + a + ", d = " + d + ", n = " + n + ".", "Apply sum formula S_n = (n/2)[2a + (n - 1)d].", "Calculate: (" + n + "/2)[2(" + a + ") + (" + (n - 1) + ")(" + d + ")] = " + sum + "."],
          trap: "Check whether the question asks for the nth term or the sum of n terms."
        };
      } },
    { gen: function (R, S) {
        var a = R.int(2, 4), r = R.int(2, 3), n = 5, term = a * Math.pow(r, n - 1);
        return {
          q: "The 1st term of a Geometric Progression is " + a + " and the 3rd term is " + (a * r * r) + ". Find the 5th term.",
          correct: String(term), wrong: S.distract(String(term), [String(term * 2), String(term + 6), String(a * r * 4), String(term / 2)]),
          explanation: "ar² = " + (a * r * r) + " and a = " + a + ", so r² = " + (r * r) + " giving r = " + r + ". The 5th term is ar⁴ = " + a + " × " + Math.pow(r, 4) + " = " + term + ".",
          steps: ["Use ar² = " + (a * r * r) + " to find r = " + r + ".", "Calculate 5th term T₅ = ar⁴.", "Result: " + a + " × " + Math.pow(r, 4) + " = " + term + "."],
          trap: "In a GP, powers increase by n-1. The 5th term is ar⁴, not ar⁵."
        };
      } }
  ];

  // ======================= MATRICES & DETERMINANTS =======================
  Q.matrices = [
    { gen: function (R, S) {
        var a = R.int(1, 5), b = R.int(1, 4), c = R.int(2, 6), d = R.int(1, 5), det = a * d - b * c;
        return {
          q: "Find the determinant of the matrix A = [(" + a + ", " + b + "), (" + c + ", " + d + ")].",
          correct: String(det).replace("-", M), wrong: S.distract(String(det), [String(a * d + b * c), String(a * c - b * d), String(a + d - b - c), String(-det)]),
          explanation: "Determinant of [a b; c d] is ad − bc = (" + a + " × " + d + ") " + M + " (" + b + " × " + c + ") = " + det + ".",
          steps: ["Multiply main diagonal: " + a + " × " + d + " = " + (a * d) + ".", "Multiply off diagonal: " + b + " × " + c + " = " + (b * c) + ".", "Subtract: " + (a * d) + " − " + (b * c) + " = " + det + "."],
          trap: "Always subtract ad minus bc. Reversing the order changes the sign."
        };
      } },
    { q: "If M = [(2, 3), (1, 4)] and N = [(1, 0), (2, 5)], find M + N.",
      options: ["[(3, 3), (3, 9)]", "[(2, 0), (2, 20)]", "[(3, 4), (3, 9)]", "[(1, 3), (1, 1)]"], answer: 0,
      explanation: "Add corresponding elements: 2+1=3, 3+0=3, 1+2=3, 4+5=9. Result is [(3, 3), (3, 9)].",
      steps: ["Add row 1 column 1: 2 + 1 = 3.", "Add corresponding elements for remaining positions."], trap: "Matrices can only be added when they have the exact same dimensions." }
  ];

  // ======================= TRIGONOMETRY =======================
  Q.trigonometry = [
    { q: "From a point P on level ground, the angle of elevation of the top of a vertical tower 30 m high is 30°. Find the distance of P from the base of the tower.",
      options: ["30√3 m", "10√3 m", "15 m", "60 m"], answer: 0,
      explanation: "tan 30° = opposite / adjacent = 30 / x. Therefore x = 30 / (1/√3) = 30√3 m.",
      steps: ["Sketch right-angled triangle with height 30 and angle 30°.", "Use tan(30°) = 30 / x.", "Solve for x = 30 / tan(30°) = 30√3."], trap: "Remember that tan 30° = 1/√3, so x becomes 30 multiplied by √3, not divided." },
    { q: "In triangle ABC, a = 7 cm, b = 8 cm and c = 9 cm. Find cos A using the cosine rule.",
      options: ["2/3", "1/2", "3/4", "1/3"], answer: 0,
      explanation: "Cosine rule: a² = b² + c² − 2bc cos A. 7² = 8² + 9² − 2(8)(9) cos A => 49 = 64 + 81 − 144 cos A => 144 cos A = 96 => cos A = 96/144 = 2/3.",
      steps: ["Substitute side lengths into a² = b² + c² − 2bc cos A.", "Simplify numerical values: 49 = 145 − 144 cos A.", "Isolate cos A = 96 / 144 = 2/3."], trap: "Be careful with order of operations when rearranging the cosine rule formula." }
  ];

  // ======================= CALCULUS =======================
  Q.calculus = [
    { gen: function (R, S) {
        var a = R.int(2, 5), n = R.int(3, 4), c = R.int(1, 10);
        return {
          q: "Find the derivative of y = " + a + "x" + S.sup(n) + " + " + c + "x with respect to x.",
          correct: (a * n) + "x" + S.sup(n - 1) + " + " + c,
          wrong: S.distract((a * n) + "x" + S.sup(n - 1) + " + " + c, [a + "x" + S.sup(n - 1) + " + " + c, (a * n) + "x" + S.sup(n) + " + " + c, (a * n) + "x" + S.sup(n - 1), a + "x" + S.sup(n)]),
          explanation: "Use the power rule d/dx(xⁿ) = n xⁿ⁻¹. So d/dx(" + a + "x" + S.sup(n) + ") = " + (a * n) + "x" + S.sup(n - 1) + " and d/dx(" + c + "x) = " + c + ".",
          steps: ["Multiply coefficient by power: " + a + " × " + n + " = " + (a * n) + ".", "Reduce power by 1 to get " + (n - 1) + ".", "Derivative of " + c + "x is " + c + "."],
          trap: "Do not forget to reduce the exponent by 1 when differentiating."
        };
      } },
    { q: "Evaluate ∫ (3x² + 4x − 5) dx.", options: ["x³ + 2x² − 5x + K", "3x³ + 4x² − 5x + K", "x³ + 4x² − 5x + K", "6x + 4 + K"], answer: 0,
      explanation: "Integrate term by term: ∫3x² dx = x³, ∫4x dx = 2x², ∫-5 dx = -5x. Add constant of integration K.",
      steps: ["Increase power by 1 and divide by new power for each term.", "3x³/3 + 4x²/2 − 5x + K = x³ + 2x² − 5x + K."], trap: "Always include the constant of integration (+ K) for indefinite integrals." }
  ];

  // ======================= STATISTICS =======================
  Q.statistics = [
    { gen: function (R, S) {
        var arr = [R.int(2, 6), R.int(7, 10), R.int(11, 15), R.int(16, 20), R.int(21, 25)];
        var sum = arr.reduce(function(a, b){return a+b;}, 0), mean = sum / arr.length;
        return {
          q: "Find the mean of the numbers: " + arr.join(", ") + ".",
          correct: S.num(mean, 2), wrong: S.distract(S.num(mean, 2), [S.num(mean + 2, 2), S.num(mean - 1, 2), S.num(sum, 2), S.num(mean * 2, 2)]),
          explanation: "Sum = " + sum + ". Number of items = " + arr.length + ". Mean = sum ÷ count = " + sum + " ÷ " + arr.length + " = " + S.num(mean, 2) + ".",
          steps: ["Add all numbers together: " + sum + ".", "Divide by total count (" + arr.length + ").", "Result = " + S.num(mean, 2) + "."],
          trap: "Make sure you count all items correctly in the denominator."
        };
      } },
    { q: "Find the median of the set of scores: 4, 9, 2, 7, 5, 8, 1.", options: ["5", "6", "7", "4"], answer: 0,
      explanation: "First arrange in ascending order: 1, 2, 4, 5, 7, 8, 9. Since there are 7 numbers, the median is the 4th term, which is 5.",
      steps: ["Order the dataset: 1, 2, 4, 5, 7, 8, 9.", "Locate the middle value (n+1)/2 = 4th position.", "The 4th term is 5."], trap: "Always sort numbers in numerical order before finding the median." }
  ];
  
  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["mathematics"] = Q;
})();
          
