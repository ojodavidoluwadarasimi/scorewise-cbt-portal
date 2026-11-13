// Physics questions in JAMB style. Generators build fresh numbers, variants reword, statements test understanding.
// _replace drops the old simple questions in data/subjects/physics.js.
(function () {
  var M = "−";
  var Q = { _replace: true };
  function N(x, dp) { return SW.num(x, dp == null ? 2 : dp); }

  // ======================= MOTION =======================
  Q.motion = [
    { gen: function (R, S) { var a = R.pick([2, 4, 5]), t = R.pick([4, 6, 10]), s = a * t * t / 2;
        return { q: "A car starts from rest and accelerates uniformly at " + a + " m/s² for " + t + " s. How far does it travel?", correct: s + " m",
          wrong: S.distract(s + " m", [a * t * t + " m", a * t + " m", a * t / 2 + " m", (s + a) + " m"]),
          explanation: "Starting from rest, u = 0, so s = ½at² = ½ × " + a + " × " + t + "² = " + s + " m.",
          steps: ["u = 0, so the formula is s = ½at².", "Substitute: ½ × " + a + " × " + (t * t) + ".", "s = " + s + " m."],
          trap: "Do not forget the half. Without it you get at² = " + a * t * t + " m, which is double the true distance." }; } },
    { gen: function (R, S) { var u = R.pick([10, 20, 30]), a = R.pick([2, 4, 5]), d = u * u / (2 * a);
        return { q: "A car moving at " + u + " m/s brakes with a uniform deceleration of " + a + " m/s². Find the distance it travels before stopping.", correct: N(d) + " m",
          wrong: S.distract(N(d) + " m", [N(u * u / a) + " m", N(u / a) + " m", N(u * u / (4 * a)) + " m", N(u * a) + " m"]),
          explanation: "Use v² = u² + 2as with v = 0 and acceleration " + M + a + ". Then 0 = " + u * u + " " + M + " " + 2 * a + "s, so s = " + u * u + "/" + 2 * a + " = " + N(d) + " m.",
          steps: ["Final speed v = 0 and a = " + M + a + " m/s².", "0 = " + u * u + " " + M + " " + 2 * a + "s.", "s = " + N(d) + " m."],
          trap: "The 2 in 2as is easy to drop. Check the units: speed squared divided by acceleration gives metres." }; } },
    { gen: function (R, S) { var u = R.pick([5, 10, 15]), a = R.pick([2, 3, 4]), t = R.pick([3, 5, 6]), v = u + a * t;
        return { q: "A cyclist moving at " + u + " m/s speeds up uniformly at " + a + " m/s² for " + t + " s. Find the final speed.", correct: v + " m/s",
          wrong: S.distract(v + " m/s", [a * t + " m/s", (u + a + t) + " m/s", (u * t + a) + " m/s", ((u + a) * t) + " m/s", N(u + a * t / 2) + " m/s"]),
          explanation: "Use v = u + at = " + u + " + " + a + " × " + t + " = " + v + " m/s.",
          steps: ["Write v = u + at.", "The gain in speed is at = " + a + " × " + t + " = " + a * t + " m/s.", "Add the starting speed: " + u + " + " + a * t + " = " + v + " m/s."],
          trap: "The acceleration only gives the gain in speed. The cyclist was already moving at " + u + " m/s, so add it." }; } },
    { gen: function (R, S) { var v = R.pick([10, 20]), t1 = R.pick([4, 6, 10]), t2 = R.pick([10, 20]), d = v * t1 / 2 + v * t2;
        return { q: "A train starts from rest and reaches " + v + " m/s in " + t1 + " s with uniform acceleration. It then moves at this constant speed for another " + t2 + " s. Find the total distance covered.", correct: d + " m",
          wrong: S.distract(d + " m", [v * (t1 + t2) + " m", v * t2 + " m", N(v * (t1 + t2) / 2) + " m", v * t1 + " m"]),
          explanation: "Draw the velocity time graph. The first part is a triangle with area ½ × " + t1 + " × " + v + " = " + v * t1 / 2 + " m. The second part is a rectangle with area " + t2 + " × " + v + " = " + v * t2 + " m. Total = " + d + " m.",
          steps: ["Distance while speeding up = average speed × time = " + v / 2 + " × " + t1 + " = " + v * t1 / 2 + " m.", "Distance at constant speed = " + v + " × " + t2 + " = " + v * t2 + " m.", "Add them: " + d + " m."],
          trap: "The speed was not " + v + " m/s during the whole journey. The first part has an average speed of only " + v / 2 + " m/s." }; } },
    { q: "Which of these statements about a body moving with constant velocity is correct? I. Its acceleration is zero. II. The resultant force on it is zero. III. Its speed must be zero.", options: ["I and II only", "II and III only", "I only", "I, II and III"], answer: 0,
      explanation: "Constant velocity means no acceleration, and by Newton’s second law no resultant force. The speed need not be zero.", trap: "A body can be moving fast and still have zero acceleration. Do not confuse speed with acceleration.",
      variants: [{ q: "A body moves in a straight line at a steady 20 m/s. Which of the following are true? I. The resultant force on it is zero. II. Its velocity is changing. III. Its acceleration is zero.", options: ["I and III only", "II and III only", "I and II only", "I, II and III"], answer: 0,
        explanation: "A steady speed in a straight line means the velocity is not changing, so the acceleration is zero and the resultant force is zero. Statement II is false." }] },
    { q: "A body moves with a velocity time graph that is a horizontal line above the time axis. The distance travelled is found from", options: ["the area under the line", "the gradient of the line", "the intercept on the axis", "the length of the line"], answer: 0,
      explanation: "On a velocity time graph the area under the graph gives the distance, and the gradient gives acceleration.", trap: "Gradient and area answer different questions. Gradient is acceleration.",
      variants: [{ q: "The gradient of a velocity time graph at any point gives", options: ["the acceleration at that point", "the distance travelled", "the average speed", "the displacement"], answer: 0, explanation: "Gradient is change in velocity divided by change in time, which is acceleration." },
        { q: "To find the distance covered from a velocity time graph, a student should calculate", options: ["the area between the graph and the time axis", "the slope of the graph", "the highest velocity reached", "the total time taken"], answer: 0, explanation: "Area under a velocity time graph is velocity multiplied by time, which is distance." }] },
    { gen: function (R, S) { var t = R.pick([2, 3, 4, 5]), h = 5 * t * t;
        return { q: "A stone is dropped from rest from a cliff and takes " + t + " s to reach the ground. Taking g = 10 m/s², find the height of the cliff.", correct: h + " m",
          wrong: S.distract(h + " m", [10 * t * t + " m", 5 * t + " m", 5 * (t + 1) * (t + 1) + " m", 5 * (t - 1) * (t - 1) + " m"]),
          explanation: "The stone starts from rest, so h = ½gt² = ½ × 10 × " + t * t + " = " + h + " m.",
          steps: ["u = 0, so h = ½gt².", "t² = " + t * t + ".", "h = 5 × " + t * t + " = " + h + " m."],
          trap: "Square the time before multiplying. If you use gt² you forget the half and your answer is double." }; } },
    { q: "Which of the following is a vector quantity?", options: ["Displacement", "Distance", "Speed", "Mass"], answer: 0,
      explanation: "A vector has magnitude and direction. Displacement is the distance in a given direction. Distance, speed and mass are scalars.", trap: "Speed is a scalar but velocity is a vector. The word to look for is direction.",
      variants: [{ q: "Which of these quantities is a scalar?", options: ["Speed", "Velocity", "Acceleration", "Force"], answer: 0, explanation: "Speed has only magnitude. Velocity, acceleration and force have direction too, so they are vectors." },
        { q: "A runner completes one full lap of a 400 m track and returns to the starting point. His displacement is", options: ["zero", "400 m", "200 m", "800 m"], answer: 0, explanation: "Displacement is the straight line distance from start to finish with direction. He ended where he started, so it is zero.", trap: "Distance covered is 400 m, but displacement is zero." }] },
    { q: "A ball is thrown horizontally from the top of a tall building at the same instant as an identical ball is dropped from the same height. Ignoring air resistance, which statement is correct?", options: ["Both balls reach the ground at the same time", "The thrown ball reaches the ground first", "The dropped ball reaches the ground first", "The thrown ball takes twice as long"], answer: 0,
      explanation: "The vertical motion of both balls is the same: they start with zero vertical speed and accelerate downward at g. The horizontal motion does not affect the time of fall.", trap: "Horizontal and vertical motions are independent. Only the vertical motion decides the time of fall.",
      variants: [{ q: "Two stones are released from the same height. One is simply dropped and the other is projected horizontally at 15 m/s. If air resistance is ignored, they", options: ["hit the ground together", "hit the ground at different times, with the projected stone first", "hit the ground at different times, with the dropped stone first", "never reach the ground together"], answer: 0, explanation: "Both have zero initial vertical speed and the same vertical acceleration, so they take the same time to fall." }] },
    { level: "uni", gen: function (R, S) { var u = R.pick([10, 20, 30, 40]), T = u / 5;
        return { q: "A ball is thrown vertically upward with a speed of " + u + " m/s. Taking g = 10 m/s² and ignoring air resistance, find the total time it spends in the air before returning to the thrower’s hand.", correct: N(T) + " s",
          wrong: S.distract(N(T) + " s", [N(u / 10) + " s", N(u / 20) + " s", N(u / 2) + " s", N(u / 4) + " s"]),
          explanation: "Time to reach the top: v = u " + M + " gt with v = 0 gives t = u/g = " + N(u / 10) + " s. The return takes the same time, so the total is 2u/g = " + N(T) + " s.",
          steps: ["At the top the speed is zero: 0 = " + u + " " + M + " 10t, so t = " + N(u / 10) + " s.", "The fall back takes equal time.", "Total time = 2 × " + N(u / 10) + " = " + N(T) + " s."],
          trap: "The time to the top is only half of the answer. The question asks for the whole flight." }; } },
    { level: "uni", gen: function (R, S) { var a = R.pick([2, 3, 4]), b = R.pick([1, 2, 5]), T = R.pick([2, 3, 4]), v = 2 * a * T + b;
        return { q: "The displacement of a particle is given by s = " + a + "t² + " + b + "t, where s is in metres and t is in seconds. Find its velocity at t = " + T + " s.", correct: v + " m/s",
          wrong: S.distract(v + " m/s", [(a * T * T + b * T) + " m/s", 2 * a * T + " m/s", (a * T + b) + " m/s", (2 * a + b) + " m/s"]),
          explanation: "Velocity is the rate of change of displacement, v = ds/dt = " + 2 * a + "t + " + b + ". At t = " + T + ": v = " + 2 * a * T + " + " + b + " = " + v + " m/s.",
          steps: ["Differentiate s with respect to t: v = " + 2 * a + "t + " + b + ".", "Substitute t = " + T + ".", "v = " + v + " m/s."],
          trap: "Putting t = " + T + " into s gives the position, not the velocity." }; } }
  ];

  // ======================= FORCES =======================
  Q.forces = [
    { gen: function (R, S) { var t = R.pick([[2, 3, 10, 4], [3, 1, 8, 6], [4, 4, 6, 3], [2, 2, 12, 6], [5, 3, 16, 10]]), m1 = t[0], m2 = t[1], v1 = t[2], v = t[3];
        return { q: "A trolley of mass " + m1 + " kg moving at " + v1 + " m/s collides with a stationary trolley of mass " + m2 + " kg and they stick together. Find their common speed.", correct: v + " m/s",
          wrong: S.distract(v + " m/s", [v1 + " m/s", N(v1 / 2) + " m/s", N(v1 / 3) + " m/s", N(m1 * v1 / m2) + " m/s", N(v1 * (m1 + m2) / m1) + " m/s"]),
          explanation: "Momentum is conserved: " + m1 + " × " + v1 + " = (" + m1 + " + " + m2 + ")v, so v = " + m1 * v1 + "/" + (m1 + m2) + " = " + v + " m/s.",
          steps: ["Momentum before = " + m1 + " × " + v1 + " = " + m1 * v1 + ".", "After the collision the mass is " + (m1 + m2) + " kg.", "v = " + m1 * v1 + " ÷ " + (m1 + m2) + " = " + v + " m/s."],
          trap: "After sticking together the mass is the sum of both trolleys, not just the first." }; } },
    { q: "A person stands in a lift that accelerates upward. The reading on a weighing scale in the lift is", options: ["greater than the person’s weight", "less than the person’s weight", "equal to the person’s weight", "zero"], answer: 0,
      explanation: "The scale must provide the weight plus the extra force that gives the upward acceleration, so R = m(g + a), which is greater than mg.", trap: "Weight does not change. The scale reading changes.",
      variants: [{ q: "A man standing on a weighing scale in a lift notices that the reading is smaller than his normal weight. The lift must be", options: ["accelerating downward", "accelerating upward", "moving upward at constant speed", "at rest"], answer: 0, explanation: "Reading = m(g " + M + " a) when the lift accelerates downward, which is less than mg. At constant speed or at rest the reading equals his weight." }] },
    { q: "Which of these is an example of Newton’s third law? I. A rocket moves forward as gas goes backward. II. A book rests on a table. III. A swimmer pushes water backward and moves forward.", options: ["I and III only", "I and II only", "II only", "I, II and III"], answer: 0,
      explanation: "I and III show action and reaction pairs on different bodies. II is balanced forces on one body, not an action reaction pair.", trap: "An action and its reaction act on different bodies. Two forces on the same body that cancel are not a third law pair." },
    { gen: function (R, S) { var t = R.pick([[20, 4, 4, 4], [30, 10, 5, 4], [18, 6, 4, 3], [25, 5, 5, 4], [14, 4, 2, 5]]), F = t[0], f = t[1], m = t[2], a = t[3];
        return { q: "A force of " + F + " N pushes a box of mass " + m + " kg along a rough floor. The friction on the box is " + f + " N. Find the acceleration of the box.", correct: a + " m/s²",
          wrong: S.distract(a + " m/s²", [N(F / m) + " m/s²", N((F + f) / m) + " m/s²", (F - f) * m + " m/s²", N(f / m) + " m/s²"]),
          explanation: "The resultant force is " + F + " " + M + " " + f + " = " + (F - f) + " N. Then a = F/m = " + (F - f) + "/" + m + " = " + a + " m/s².",
          steps: ["Resultant force = pushing force " + M + " friction = " + (F - f) + " N.", "Use a = resultant force ÷ mass.", "a = " + (F - f) + " ÷ " + m + " = " + a + " m/s²."],
          trap: "Newton’s second law uses the resultant force. Dividing the pushing force alone by the mass ignores friction." }; } },
    { gen: function (R, S) { var m = R.pick([30, 60, 90, 120]), W = m * 5 / 3;
        return { q: "A body of mass " + m + " kg on Earth is taken to the Moon, where the acceleration due to gravity is one sixth of that on Earth. If g on Earth is 10 m/s², find the weight of the body on the Moon.", correct: N(W) + " N",
          wrong: S.distract(N(W) + " N", [m * 10 + " N", N(m / 6) + " N", m + " N", m * 60 + " N"]),
          explanation: "Mass does not change, so it stays " + m + " kg. Gravity on the Moon is 10/6 m/s², so the weight is " + m + " × 10/6 = " + N(W) + " N.",
          steps: ["The mass stays " + m + " kg everywhere.", "g on the Moon = 10 ÷ 6.", "Weight = mg = " + m + " × 10/6 = " + N(W) + " N."],
          trap: "Mass is not weight. Only the weight changes when gravity changes." }; } },
    { q: "Which of the following statements about friction are correct? I. It acts along the surfaces in contact. II. It opposes motion or the tendency to move. III. It acts only when the body is already moving.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0,
      explanation: "Friction acts along the contact surface and opposes motion or the tendency to move. A book at rest on a slope has friction acting even though it is not moving, so III is false.", trap: "Static friction exists before motion begins. Do not assume friction needs movement.",
      variants: [{ q: "Which of these statements about friction is NOT true?", options: ["It is always harmful", "It opposes relative motion between surfaces", "It produces heat", "It depends on the nature of the surfaces"], answer: 0, explanation: "Friction is often useful: it lets us walk, grip and brake. The other statements are true." }] },
    { gen: function (R, S) { var t = R.pick([[0.5, 10, 6, 8], [2, 5, 3, 16], [0.4, 20, 10, 12], [1, 8, 4, 12], [0.25, 12, 4, 4]]), m = t[0], u = t[1], v = t[2], J = t[3];
        return { q: "A ball of mass " + m + " kg hits a wall at " + u + " m/s and rebounds along the same line at " + v + " m/s. Find the change in momentum of the ball.", correct: J + " kg m/s",
          wrong: S.distract(J + " kg m/s", [N(m * (u - v)) + " kg m/s", N(m * u) + " kg m/s", N(m * v) + " kg m/s", N(2 * J) + " kg m/s", N(J / 2) + " kg m/s"]),
          explanation: "The ball reverses direction, so take the rebound velocity as negative. Change in momentum = m(v " + M + " u) = " + m + " × (" + M + v + " " + M + " " + u + ") = " + M + J + " kg m/s. The size of the change is " + J + " kg m/s.",
          steps: ["Take the initial direction as positive: initial velocity +" + u + ", final velocity " + M + v + ".", "Change in velocity has size " + u + " + " + v + " = " + (u + v) + " m/s.", "Change in momentum = " + m + " × " + (u + v) + " = " + J + " kg m/s."],
          trap: "A rebound reverses the direction, so the two speeds add. Subtracting them is the classic slip." }; } },
    { q: "Which of the following is NOT explained by Newton’s first law of motion?", options: ["A rocket rises as hot gases rush out downward", "A passenger lurches forward when a moving bus brakes suddenly", "A coin on a card drops into a glass when the card is flicked away", "A rolling ball on a very smooth floor keeps moving for a long time"], answer: 0,
      explanation: "A rocket rising as gas is expelled is an example of Newton’s third law, action and reaction. The other three show inertia, which is the first law.", trap: "In NOT questions, find which three share the idea and which one differs.",
      variants: [{ q: "Newton’s first law does NOT account for which of these observations?", options: ["A gun recoils backward when a bullet is fired", "Passengers are thrown backward when a car accelerates suddenly", "A tablecloth is pulled quickly and the plates stay in place", "Dust flies off a carpet when it is beaten"], answer: 0, explanation: "The recoil of a gun comes from action and reaction (the third law) or conservation of momentum. The other three are inertia." }] },
    { gen: function (R, S) { var m = R.pick([800, 1000, 1200]), v = R.pick([10, 20]), t = R.pick([5, 10]), F = m * v / t;
        return { q: "A car of mass " + S.comma(m) + " kg accelerates uniformly from rest to " + v + " m/s in " + t + " s. Find the average resultant force on it.", correct: S.comma(F) + " N",
          wrong: S.distract(S.comma(F) + " N", [S.comma(m * v) + " N", S.comma(m * v * t) + " N", S.comma(m * t / v) + " N", S.comma(F * 2) + " N", S.comma(m * v / (2 * t)) + " N"]),
          explanation: "Force = rate of change of momentum = m(v " + M + " u)/t = " + S.comma(m) + " × " + v + " ÷ " + t + " = " + S.comma(F) + " N.",
          steps: ["Change in velocity = " + v + " " + M + " 0 = " + v + " m/s.", "Acceleration = " + v + " ÷ " + t + " = " + N(v / t) + " m/s².", "F = ma = " + S.comma(m) + " × " + N(v / t) + " = " + S.comma(F) + " N."],
          trap: "Divide by the time. The product mv is momentum, not force." }; } },
    { level: "uni", gen: function (R, S) { var t = R.pick([[3, 2, 25, 10], [4, 6, 50, 30], [2, 3, 10, 6], [5, 5, 30, 15], [1, 4, 20, 16]]), m1 = t[0], m2 = t[1], F = t[2], T = t[3], a = F / (m1 + m2);
        return { q: "Two blocks of masses " + m1 + " kg and " + m2 + " kg are joined by a light string on a smooth horizontal table. A horizontal force of " + F + " N pulls the " + m1 + " kg block, so that the string pulls the " + m2 + " kg block. Find the tension in the string.", correct: T + " N",
          wrong: S.distract(T + " N", [N(a) + " N", F + " N", N(m1 * F / (m1 + m2)) + " N", N(F * m2 / m1) + " N", N(F / 2) + " N"]),
          explanation: "Treat both blocks together: a = F/(m1 + m2) = " + F + "/" + (m1 + m2) + " = " + N(a) + " m/s². The tension alone accelerates the " + m2 + " kg block, so T = m2 × a = " + m2 + " × " + N(a) + " = " + T + " N.",
          steps: ["Common acceleration = " + F + " ÷ " + (m1 + m2) + " = " + N(a) + " m/s².", "Only the string pulls the " + m2 + " kg block.", "T = " + m2 + " × " + N(a) + " = " + T + " N."],
          trap: "The tension is not the whole applied force. Part of the force accelerates the first block." }; } },
    { level: "uni", gen: function (R, S) { var t = R.pick([[2, 10, 5, 40], [1, 6, 3, 12], [4, 5, 10, 10], [3, 8, 6, 32], [0.5, 12, 4, 18]]), m = t[0], v = t[1], r = t[2], F = t[3];
        return { q: "A stone of mass " + m + " kg is whirled in a horizontal circle of radius " + r + " m at a constant speed of " + v + " m/s. Find the tension in the string that provides the centripetal force.", correct: F + " N",
          wrong: S.distract(F + " N", [N(m * v / r) + " N", N(m * v * v) + " N", N(m * v * v * r) + " N", N(m * v * r) + " N", N(F / 2) + " N"]),
          explanation: "Centripetal force F = mv²/r = " + m + " × " + v * v + " ÷ " + r + " = " + F + " N.",
          steps: ["Square the speed: " + v + "² = " + v * v + ".", "Multiply by the mass: " + m + " × " + v * v + " = " + m * v * v + ".", "Divide by the radius: " + m * v * v + " ÷ " + r + " = " + F + " N."],
          trap: "The radius goes at the bottom and the speed is squared. Check by units: kg × m²/s² ÷ m gives newtons." }; } }
  ];
  // ======================= ENERGY =======================
  Q.energy = [
    { gen: function (R, S) { var m = R.pick([20, 30, 50]), h = R.pick([2, 3, 4]), t = R.pick([5, 10]), P = m * 10 * h / t;
        return { q: "A boy of mass " + m + " kg climbs a height of " + h + " m in " + t + " s. Taking g = 10 m/s², find his power.", correct: P + " W",
          wrong: S.distract(P + " W", [m * h / t + " W", m * 10 * h + " W", SW.num(m * 10 * t / h, 1) + " W", P * 2 + " W"]),
          explanation: "Power = work done ÷ time = mgh/t = " + m + " × 10 × " + h + " ÷ " + t + " = " + P + " W.",
          steps: ["Work = mgh = " + m * 10 * h + " J.", "Power = work ÷ time = " + m * 10 * h + " ÷ " + t + ".", "P = " + P + " W."], trap: "Remember g. Power is energy per second, so divide by the time." }; } },
    { gen: function (R, S) { var m = R.pick([2, 4, 10]), v = R.pick([3, 5, 10]), E = m * v * v / 2;
        return { q: "Find the kinetic energy of a body of mass " + m + " kg moving at " + v + " m/s.", correct: E + " J",
          wrong: S.distract(E + " J", [m * v * v + " J", m * v + " J", N(m * v / 2) + " J", N(E / 2) + " J"]),
          explanation: "KE = ½mv² = ½ × " + m + " × " + v * v + " = " + E + " J.", steps: ["Square the speed first: " + v + "² = " + v * v + ".", "Multiply by the mass and halve: " + E + " J."], trap: "Only the speed is squared, not the mass or the whole product." }; } },
    { q: "A ball is thrown vertically upward. At the highest point", options: ["kinetic energy is zero and potential energy is maximum", "both energies are zero", "kinetic energy is maximum", "potential energy is zero"], answer: 0,
      explanation: "At the top the ball is momentarily at rest, so KE = 0. All the energy is stored as potential energy.", trap: "Acceleration is not zero at the top. Gravity still acts.",
      variants: [{ q: "A stone falls freely from rest. As it falls toward the ground, its", options: ["potential energy decreases while kinetic energy increases", "potential energy and kinetic energy both increase", "potential energy increases while kinetic energy decreases", "total energy increases"], answer: 0, explanation: "Potential energy is changed into kinetic energy. If air resistance is ignored the total stays constant." }] },
    { gen: function (R, S) { var h = R.pick([5, 20, 45, 80]), v = Math.sqrt(20 * h);
        return { q: "A stone is released from rest at a height of " + h + " m above the ground. Ignoring air resistance and taking g = 10 m/s², find the speed with which it hits the ground.", correct: N(v) + " m/s",
          wrong: S.distract(N(v) + " m/s", [N(20 * h) + " m/s", N(10 * h) + " m/s", N(Math.sqrt(10 * h)) + " m/s", N(v * 2) + " m/s", N(v / 2) + " m/s"]),
          explanation: "Potential energy lost equals kinetic energy gained: mgh = ½mv², so v² = 2gh = 2 × 10 × " + h + " = " + 20 * h + ". Then v = √" + 20 * h + " = " + N(v) + " m/s.",
          steps: ["Equate mgh with ½mv². The mass cancels.", "v² = 2gh = " + 20 * h + ".", "Take the square root: v = " + N(v) + " m/s."],
          trap: "The answer needs a square root. The value 2gh is v squared, not v." }; } },
    { gen: function (R, S) { var t = R.pick([[500, 400], [800, 600], [200, 150], [1000, 250], [600, 540], [400, 300]]), ein = t[0], eout = t[1], e = eout / ein * 100;
        return { q: "A machine takes in " + ein + " J of energy and gives out " + eout + " J of useful work. What is its efficiency?", correct: N(e) + "%",
          wrong: S.distract(N(e) + "%", [N(100 - e) + "%", N(100 * ein / eout) + "%", N(e / 2) + "%", N(100 * (ein - eout) / eout) + "%"]),
          explanation: "Efficiency = useful output ÷ total input × 100 = " + eout + "/" + ein + " × 100 = " + N(e) + "%.",
          steps: ["Useful energy out = " + eout + " J and energy in = " + ein + " J.", "Efficiency = " + eout + " ÷ " + ein + " × 100.", "= " + N(e) + "%."],
          trap: "Efficiency can never be more than 100%. If your answer is above 100, you divided the wrong way round." }; } },
    { q: "Which of the following is NOT a form of mechanical energy?", options: ["Chemical energy in a battery", "Kinetic energy of a moving car", "Gravitational potential energy of a raised box", "Elastic potential energy in a stretched spring"], answer: 0,
      explanation: "Mechanical energy is the sum of kinetic energy and potential energy, including gravitational and elastic. Chemical energy is a different form.", trap: "Elastic potential energy counts as mechanical. Chemical, heat and light do not.",
      variants: [{ q: "Three of these are forms of mechanical energy. Which one is not?", options: ["Heat energy", "Kinetic energy", "Elastic potential energy", "Gravitational potential energy"], answer: 0, explanation: "Heat is thermal energy. The other three are kinetic or potential energy, which together make mechanical energy." }] },
    { gen: function (R, S) { var m = R.pick([10, 20, 40]), h = R.pick([1, 2, 3]), L = R.pick([5, 8, 10]), W = m * 10 * h;
        return { q: "A box of mass " + m + " kg is pushed up a smooth slope that is " + L + " m long and rises through a vertical height of " + h + " m. Taking g = 10 m/s², find the work done against gravity.", correct: S.comma(W) + " J",
          wrong: S.distract(S.comma(W) + " J", [S.comma(m * 10 * L) + " J", S.comma(m * h) + " J", S.comma(m * L) + " J", S.comma(m * 10 * (L + h)) + " J"]),
          explanation: "Work done against gravity depends only on the vertical height: W = mgh = " + m + " × 10 × " + h + " = " + S.comma(W) + " J.",
          steps: ["Use the vertical height " + h + " m, not the slope length.", "W = mgh = " + m + " × 10 × " + h + ".", "W = " + S.comma(W) + " J."],
          trap: "The length of the slope is a distractor. Gravity does work only over the vertical rise." }; } },
    { gen: function (R, S) { var k = R.pick([100, 200, 400, 800]), x = R.pick([5, 10, 20]), E = k * (x / 100) * (x / 100) / 2;
        return { q: "A spring of force constant " + k + " N/m is stretched by " + x + " cm. How much elastic potential energy is stored in it?", correct: N(E, 4) + " J",
          wrong: S.distract(N(E, 4) + " J", [N(k * x * x / 2, 4) + " J", N(k * x / 100, 4) + " J", N(k * (x / 100) * (x / 100), 4) + " J", N(k * x / 2, 4) + " J"]),
          explanation: "First change " + x + " cm to " + x / 100 + " m. Then E = ½kx² = ½ × " + k + " × " + N(x / 100, 4) + "² = " + N(E, 4) + " J.",
          steps: ["Convert the extension: " + x + " cm = " + N(x / 100, 4) + " m.", "Square it: " + N((x / 100) * (x / 100), 4) + ".", "E = ½ × " + k + " × " + N((x / 100) * (x / 100), 4) + " = " + N(E, 4) + " J."],
          trap: "Always convert centimetres to metres before squaring. Using centimetres gives an answer 10 000 times too big." }; } },
    { q: "Which of these statements about power are correct? I. Its unit is the watt. II. It is the rate of doing work. III. One kilowatt equals 100 watts.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0,
      explanation: "Power is the rate of doing work and is measured in watts. One kilowatt is 1 000 watts, so III is false.", trap: "Kilo means one thousand. The unit prefix is a favourite place for JAMB to hide a wrong statement.",
      variants: [{ q: "Consider these statements. I. A joule per second is one watt. II. Power equals work done divided by time taken. III. One kilowatt hour is a unit of power. Which are correct?", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "I and II are correct. A kilowatt hour is a unit of energy, not power, so III is false." }] },
    { level: "uni", gen: function (R, S) { var P = R.pick([20000, 30000, 40000, 60000]), F = R.pick([500, 1000, 2000]), v = P / F;
        return { q: "A car engine delivers a steady power of " + S.comma(P) + " W. The total resistance to the motion of the car is " + S.comma(F) + " N. What is the greatest steady speed the car can reach?", correct: v + " m/s",
          wrong: S.distract(v + " m/s", [N(F / P, 4) + " m/s", N(v / 2) + " m/s", N(2 * v) + " m/s", S.comma(P * F) + " m/s", N(P / (F + 1000), 2) + " m/s"]),
          explanation: "At the greatest steady speed the driving force equals the resistance, so F = " + S.comma(F) + " N. Power = force × velocity, so v = P/F = " + S.comma(P) + "/" + S.comma(F) + " = " + v + " m/s.",
          steps: ["At steady speed the forces balance: driving force = " + S.comma(F) + " N.", "Use P = Fv.", "v = " + S.comma(P) + " ÷ " + S.comma(F) + " = " + v + " m/s."],
          trap: "Speed stops increasing when the driving force falls to the resistance. Do not look for acceleration." }; } },
    { level: "uni", gen: function (R, S) { var t = R.pick([[2, 3, 10, 60], [3, 1, 8, 24], [4, 4, 6, 36], [2, 2, 12, 72], [5, 3, 16, 240]]), m1 = t[0], m2 = t[1], v1 = t[2], L = t[3], ke = m1 * v1 * v1 / 2;
        return { q: "A trolley of mass " + m1 + " kg moving at " + v1 + " m/s hits a stationary trolley of mass " + m2 + " kg and they move off together. How much kinetic energy is lost in the collision?", correct: L + " J",
          wrong: S.distract(L + " J", [ke + " J", ke - L + " J", N(ke / 2) + " J", N(L / 2) + " J", N(2 * L) + " J"]),
          explanation: "Momentum is conserved, so the common speed is v = " + m1 * v1 + "/" + (m1 + m2) + " = " + N(m1 * v1 / (m1 + m2)) + " m/s. Kinetic energy before = ½ × " + m1 + " × " + v1 * v1 + " = " + ke + " J. After = ½ × " + (m1 + m2) + " × " + N(Math.pow(m1 * v1 / (m1 + m2), 2)) + " = " + (ke - L) + " J. The loss is " + L + " J.",
          steps: ["Find the common speed from conservation of momentum: " + N(m1 * v1 / (m1 + m2)) + " m/s.", "KE before = " + ke + " J and KE after = " + (ke - L) + " J.", "Loss = " + ke + " " + M + " " + (ke - L) + " = " + L + " J."],
          trap: "Momentum is conserved in this collision but kinetic energy is not. The missing energy becomes heat and sound." }; } }
  ];

   // ======================= HEAT =======================
  Q.heat = [
    { gen: function (R, S) { var m = R.pick([0.5, 2]), dT = R.pick([20, 40]), Q2 = m * 4200 * dT;
        return { q: "How much heat is needed to raise the temperature of " + m + " kg of water by " + dT + " °C? Specific heat capacity of water = 4200 J/kg°C.", correct: S.comma(Q2) + " J",
          wrong: S.distract(S.comma(Q2) + " J", [S.comma(4200 * dT) + " J", S.comma(m * 4200) + " J", S.comma(m * dT) + " J", S.comma(Q2 * 2) + " J"]),
          explanation: "Q = mcΔT = " + m + " × 4200 × " + dT + " = " + S.comma(Q2) + " J.", steps: ["Write Q = mcΔT.", "Substitute m = " + m + ", c = 4200, ΔT = " + dT + ".", "Q = " + S.comma(Q2) + " J."], trap: "A common slip is to leave out the mass." }; } },
    { q: "When a liquid boils at its boiling point, the heat supplied", options: ["changes its state without raising the temperature", "raises its temperature steadily", "is lost completely", "lowers its pressure"], answer: 0,
      explanation: "During a change of state the energy goes into breaking bonds between particles, so temperature stays constant. This is latent heat.",
      variants: [{ q: "Ice at 0 °C is heated and begins to melt. While it is melting, the temperature of the ice and water mixture", options: ["stays at 0 °C", "rises steadily", "falls below 0 °C", "rises and then falls"], answer: 0, explanation: "The heat supplied is latent heat. It breaks bonds between particles instead of raising the temperature." }] },
    { gen: function (R, S) { var m = R.pick([0.1, 0.2, 0.5]), Qm = m * 336000;
        return { q: "How much heat is needed to melt " + m + " kg of ice at 0 °C? Specific latent heat of fusion of ice = 336 000 J/kg.", correct: S.comma(Qm) + " J",
          wrong: S.distract(S.comma(Qm) + " J", [S.comma(Qm * 10) + " J", S.comma(Qm / 10) + " J", S.comma(Qm * 2) + " J", S.comma(Qm / 2) + " J"]),
          explanation: "Q = mL = " + m + " × 336 000 = " + S.comma(Qm) + " J. There is no temperature change, so no ΔT is used.", steps: ["Use Q = mL for a change of state.", "Substitute: " + m + " × 336 000.", "Q = " + S.comma(Qm) + " J."], trap: "Do not multiply by a temperature change. Melting happens at a constant temperature." }; } },
    { gen: function (R, S) { var t = R.pick([[1, 80, 1, 20], [2, 90, 1, 30], [3, 60, 1, 20], [1, 70, 3, 30], [2, 80, 2, 40]]), m1 = t[0], T1 = t[1], m2 = t[2], T2 = t[3], Tf = (m1 * T1 + m2 * T2) / (m1 + m2);
        return { q: "" + m1 + " kg of water at " + T1 + " °C is mixed with " + m2 + " kg of water at " + T2 + " °C. Ignoring heat losses, find the final temperature of the mixture.", correct: N(Tf) + " °C",
          wrong: S.distract(N(Tf) + " °C", [N((T1 + T2) / 2) + " °C", N(T1 - T2) + " °C", N((m2 * T1 + m1 * T2) / (m1 + m2)) + " °C", N((m1 * T1 + m2 * T2) / 2) + " °C", N((m1 * T1 + m2 * T2)) + " °C"]),
          explanation: "Heat lost by the hot water equals heat gained by the cold water: " + m1 + "(" + T1 + " " + M + " T) = " + m2 + "(T " + M + " " + T2 + "). So T = (" + m1 * T1 + " + " + m2 * T2 + ")/" + (m1 + m2) + " = " + N(Tf) + " °C.",
          steps: ["Heat lost = heat gained, and the specific heat capacity cancels.", m1 + "(" + T1 + " " + M + " T) = " + m2 + "(T " + M + " " + T2 + ").", "T = " + (m1 * T1 + m2 * T2) + " ÷ " + (m1 + m2) + " = " + N(Tf) + " °C."],
          trap: "The mixture is not at the simple average unless the masses are equal. The larger mass pulls the final temperature toward its own." }; } },
    { gen: function (R, S) { var L = R.pick([2, 5, 10]), dT = R.pick([50, 100]), dL = 0.02 * L * dT;
        return { q: "A metal rod " + L + " m long is heated through " + dT + " °C. If its linear expansivity is 2.0 × 10" + S.sup(-5) + " per °C, find the increase in length in millimetres.", correct: N(dL) + " mm",
          wrong: S.distract(N(dL) + " mm", [N(dL * 10) + " mm", N(dL / 10) + " mm", N(dL * 2) + " mm", N(dL / 2) + " mm", N(dL * 1000) + " mm"]),
          explanation: "ΔL = αLΔT = 2.0 × 10" + S.sup(-5) + " × " + L + " × " + dT + " = " + N(dL / 1000, 4) + " m = " + N(dL) + " mm.",
          steps: ["Use ΔL = αLΔT.", "Multiply: 2.0 × 10" + S.sup(-5) + " × " + L + " × " + dT + " = " + N(dL / 1000, 4) + " m.", "Convert to millimetres by multiplying by 1000: " + N(dL) + " mm."],
          trap: "The answer comes out in metres first. The question asks for millimetres, so multiply by 1000." }; } },
    { q: "Which of these statements about evaporation are correct? I. It happens at any temperature. II. A larger surface area makes it faster. III. It happens only at the boiling point.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0,
      explanation: "Evaporation takes place at all temperatures from the surface of a liquid, and a larger surface and a moving draught increase the rate. Only boiling takes place at one fixed temperature, so III is false.", trap: "Boiling and evaporation are different. Boiling is throughout the liquid at the boiling point.",
      variants: [{ q: "Which of these does NOT increase the rate of evaporation of water from a wet cloth?", options: ["Folding the cloth so that its surface area is smaller", "Hanging it in a warm place", "Hanging it in a breeze", "Spreading it out flat"], answer: 0, explanation: "A smaller exposed surface slows evaporation. Warmth, a breeze and a larger surface all speed it up." }] },
    { gen: function (R, S) { var C = R.pick([M + "23", "0", "27", "37", "127"]), c = C === "0" ? 0 : (C.charAt(0) === M ? -23 : Number(C)), K = c + 273;
        return { q: "Convert " + (c < 0 ? M + Math.abs(c) : c) + " °C to the kelvin scale.", correct: K + " K",
          wrong: S.distract(K + " K", [N(c - 273) + " K", N(273 - c) + " K", N(c * 1.8 + 32) + " K", (K + 100) + " K", (K - 10) + " K"]),
          explanation: "T(K) = t(°C) + 273, so " + (c < 0 ? M + Math.abs(c) : c) + " + 273 = " + K + " K.", steps: ["Use the relation T = t + 273.", "Substitute t = " + (c < 0 ? M + Math.abs(c) : c) + ".", "T = " + K + " K."], trap: "Kelvin is never negative on this scale. If you got a negative answer, you subtracted instead of adding." }; } },
    { q: "A metal spoon feels colder to the touch than a wooden spoon in the same room because", options: ["metal conducts heat away from the hand faster", "metal is at a lower temperature than wood", "wood is a better conductor than metal", "metal has a higher specific heat capacity than wood"], answer: 0,
      explanation: "Both spoons are at room temperature. Metal is a good conductor, so it removes heat from the hand quickly, and our skin senses the fast heat loss as cold.", trap: "Feeling cold is not the same as being cold. It is about how fast heat leaves your skin.",
      variants: [{ q: "On a cool morning bare feet feel colder on a tiled floor than on a wooden floor in the same room. This is because the tiles", options: ["conduct heat from the feet faster than wood does", "are at a lower temperature than the wood", "are better insulators than the wood", "radiate more heat to the feet"], answer: 0, explanation: "The floors are at the same temperature. Tiles are better conductors, so heat leaves the feet faster." }] },
    { gen: function (R, S) { var t = R.pick([[27, 127, 4, 3, [300, 600, 900]], [127, 227, 5, 4, [400, 800]], [27, 327, 2, 1, [200, 300, 500]]]), T1 = t[0], T2 = t[1], V1 = R.pick(t[4]), V2 = V1 * t[2] / t[3];
        return { q: "A fixed mass of gas has a volume of " + V1 + " cm³ at " + T1 + " °C. It is heated at constant pressure to " + T2 + " °C. Find its new volume.", correct: V2 + " cm³",
          wrong: S.distract(V2 + " cm³", [N(V1 * T2 / T1, 1) + " cm³", N(V1 * (T1 + 273) / (T2 + 273), 1) + " cm³", N(V1 + T2 - T1, 1) + " cm³", N(V1 * 2) + " cm³", N(V2 + 50, 1) + " cm³"]),
          explanation: "Charles’ law needs kelvin. T1 = " + (T1 + 273) + " K and T2 = " + (T2 + 273) + " K. V2 = V1 × T2/T1 = " + V1 + " × " + (T2 + 273) + "/" + (T1 + 273) + " = " + V2 + " cm³.",
          steps: ["Change to kelvin: " + (T1 + 273) + " K and " + (T2 + 273) + " K.", "Use V1/T1 = V2/T2 at constant pressure.", "V2 = " + V1 + " × " + (T2 + 273) + " ÷ " + (T1 + 273) + " = " + V2 + " cm³."],
          trap: "Gas law questions always use kelvin. The ratio of Celsius temperatures gives a wrong answer." }; } },
    { level: "uni", gen: function (R, S) { var P = R.pick([2100, 4200]), m = R.pick([1, 2, 5]), dT = R.pick([10, 20, 50]), t = m * 4200 * dT / P;
        return { q: "An electric heater of power " + S.comma(P) + " W is used to raise the temperature of " + m + " kg of water by " + dT + " °C. Assuming all the energy goes into the water (c = 4200 J/kg°C), how long does it take?", correct: S.comma(t) + " s",
          wrong: S.distract(S.comma(t) + " s", [S.comma(t * 2) + " s", N(t / 2) + " s", S.comma(m * 4200 * dT) + " s", N(P / (m * dT), 1) + " s", S.comma(t + 60) + " s"]),
          explanation: "Energy needed = mcΔT = " + m + " × 4200 × " + dT + " = " + S.comma(m * 4200 * dT) + " J. Power is energy per second, so time = energy ÷ power = " + S.comma(m * 4200 * dT) + "/" + S.comma(P) + " = " + S.comma(t) + " s.",
          steps: ["Heat needed Q = mcΔT = " + S.comma(m * 4200 * dT) + " J.", "Electrical energy = Pt, so t = Q/P.", "t = " + S.comma(m * 4200 * dT) + " ÷ " + S.comma(P) + " = " + S.comma(t) + " s."],
          trap: "The energy in joules is not the time. You must divide by the power in watts." }; } }
  ];

  // ======================= ELECTRICITY =======================
  Q.electricity = [
    { gen: function (R, S) { var t = R.pick([[6, 3, 2], [12, 4, 3], [10, 15, 6], [20, 5, 4], [6, 12, 4]]), r = R.pick([2, 4, 6]), tot = t[2] + r;
        return { q: "Two resistors of " + t[0] + " Ω and " + t[1] + " Ω are connected in parallel, and this pair is connected in series with a " + r + " Ω resistor. Find the total resistance.", correct: tot + " Ω",
          wrong: S.distract(tot + " Ω", [(t[0] + t[1] + r) + " Ω", t[2] + " Ω", (t[0] + t[1]) + " Ω", N(t[0] * t[1] / (t[0] + t[1] + r)) + " Ω"]),
          explanation: "The parallel pair gives (" + t[0] + " × " + t[1] + ")/(" + t[0] + " + " + t[1] + ") = " + t[2] + " Ω. Adding the series resistor: " + t[2] + " + " + r + " = " + tot + " Ω.",
          steps: ["Parallel part: product over sum = " + t[0] * t[1] + "/" + (t[0] + t[1]) + " = " + t[2] + " Ω.", "Series part: add " + r + " Ω.", "Total = " + tot + " Ω."],
          trap: "Parallel resistors give a total smaller than the smallest one. Check that your parallel result passes this test." }; } },
    { q: "In a circuit, adding another resistor in parallel with existing ones will", options: ["decrease the total resistance", "increase the total resistance", "not change the resistance", "double the resistance"], answer: 0,
      explanation: "A parallel path gives current an extra route, so total resistance falls.", trap: "Series increases total resistance. Parallel decreases it.",
      variants: [{ q: "A third bulb is connected in series with two bulbs already glowing in a circuit. The total resistance of the circuit", options: ["increases", "decreases", "stays the same", "becomes zero"], answer: 0, explanation: "Resistances in series add up, so the total resistance increases and the current falls." }] },
    { gen: function (R, S) { var P = R.pick([40, 60, 100, 200]), h = R.pick([5, 10]), c = P * h / 20;
        return { q: "A " + P + " W electric lamp is used for " + h + " hours. If electricity costs ₦50 per kWh, what is the cost of using the lamp?", correct: "₦" + N(c),
          wrong: S.distract("₦" + N(c), ["₦" + N(c * 10), "₦" + N(c * 100), "₦" + N(c * 2), "₦" + N(c / 2)]),
          explanation: "Energy = " + P / 1000 + " kW × " + h + " h = " + N(P * h / 1000, 3) + " kWh. Cost = " + N(P * h / 1000, 3) + " × 50 = ₦" + N(c) + ".",
          steps: ["Change watts to kilowatts: " + P + " W = " + P / 1000 + " kW.", "Energy used = " + P / 1000 + " × " + h + " = " + N(P * h / 1000, 3) + " kWh.", "Cost = " + N(P * h / 1000, 3) + " × 50 = ₦" + N(c) + "."],
          trap: "Change watts to kilowatts first. Skipping this makes the answer 1 000 times too large." }; } },
    { gen: function (R, S) { var t = R.pick([[12, 4, 2, 2], [24, 10, 2, 2], [12, 3, 3, 2], [30, 6, 4, 3], [20, 8, 2, 2]]), V = t[0], r1 = t[1], r2 = t[2], I = t[3];
        return { q: "A " + V + " V battery of negligible internal resistance is connected to a " + r1 + " Ω resistor and a " + r2 + " Ω resistor in series. Find the current in the circuit.", correct: I + " A",
          wrong: S.distract(I + " A", [N(V / r1) + " A", N(V / r2) + " A", N(V / (r1 * r2)) + " A", N(V * (r1 + r2)) + " A", N(V / (r1 + r2) + 1) + " A"]),
          explanation: "In series the resistances add: " + r1 + " + " + r2 + " = " + (r1 + r2) + " Ω. Then I = V/R = " + V + "/" + (r1 + r2) + " = " + I + " A.",
          steps: ["Total resistance = " + r1 + " + " + r2 + " = " + (r1 + r2) + " Ω.", "Use I = V/R.", "I = " + V + " ÷ " + (r1 + r2) + " = " + I + " A."],
          trap: "The same current flows through both resistors. Use the total resistance, not one resistor." }; } },
    { gen: function (R, S) { var t = R.pick([[12, 4, 2, 2], [24, 10, 2, 2], [12, 3, 3, 2], [30, 6, 4, 3], [20, 8, 2, 2]]), V = t[0], r1 = t[1], r2 = t[2], I = t[3], V2 = I * r2;
        return { q: "A " + V + " V supply is connected across a " + r1 + " Ω resistor and a " + r2 + " Ω resistor in series. What is the potential difference across the " + r2 + " Ω resistor?", correct: V2 + " V",
          wrong: S.distract(V2 + " V", [I * r1 + " V", V + " V", N(V / 2) + " V", N(V * r2 / r1) + " V", N(V2 + 1) + " V"]),
          explanation: "Current = " + V + "/" + (r1 + r2) + " = " + I + " A. Voltage across the " + r2 + " Ω resistor = I × R = " + I + " × " + r2 + " = " + V2 + " V.",
          steps: ["Total resistance = " + (r1 + r2) + " Ω, so I = " + I + " A.", "Use V = IR for the " + r2 + " Ω resistor.", "V = " + I + " × " + r2 + " = " + V2 + " V."],
          trap: "The supply voltage is shared between the resistors. The largest resistor takes the largest share." }; } },
    { gen: function (R, S) { var t = R.pick([[12, 5, 2, 1], [6, 2, 2, 1], [9, 4, 1.5, 2], [12, 3, 2, 3], [24, 10, 2, 2]]), E = t[0], Rx = t[1], I = t[2], r = t[3];
        return { q: "A cell of e.m.f. " + E + " V sends a current of " + I + " A through an external resistor of " + Rx + " Ω. Find the internal resistance of the cell.", correct: N(r) + " Ω",
          wrong: S.distract(N(r) + " Ω", [N(E / I) + " Ω", N(E / I + Rx) + " Ω", N(E - I * Rx) + " Ω", N(E / (I * Rx)) + " Ω", N(r + 2) + " Ω"]),
          explanation: "E = I(R + r), so R + r = E/I = " + E + "/" + I + " = " + N(E / I) + " Ω. Then r = " + N(E / I) + " " + M + " " + Rx + " = " + N(r) + " Ω.",
          steps: ["Use E = I(R + r).", "Total resistance R + r = " + E + " ÷ " + I + " = " + N(E / I) + " Ω.", "r = " + N(E / I) + " " + M + " " + Rx + " = " + N(r) + " Ω."],
          trap: "E divided by I gives the total resistance, not the internal resistance. You still have to remove the external resistor." }; } },
    { q: "Which of these statements about electrical meters are correct? I. An ammeter is connected in series. II. A voltmeter is connected in parallel. III. An ammeter should have a very high resistance.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0,
      explanation: "An ammeter goes in series and should have a very low resistance so that it does not change the current. A voltmeter goes in parallel. III is false.", trap: "Ammeter: low resistance and series. Voltmeter: high resistance and parallel.",
      variants: [{ q: "In measuring the current through and the voltage across a lamp, which connections are correct? I. Ammeter in series with the lamp. II. Voltmeter in parallel with the lamp. III. Voltmeter in series with the lamp.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "The ammeter must carry the lamp’s current, so it is in series. The voltmeter measures the voltage across the lamp, so it is in parallel." }] },
    { q: "Which of the following is NOT equal to one volt?", options: ["1 C/J", "1 J/C", "1 W/A", "1 A Ω"], answer: 0,
      explanation: "A volt is a joule per coulomb, which is also a watt per ampere and an ampere times an ohm (from V = IR). A coulomb per joule is the inverse of a volt.", trap: "Check each option from the definitions: V = W/Q, V = P/I, V = IR.",
      variants: [{ q: "Which of these is NOT a correct unit equivalent to the ohm?", options: ["1 A/V", "1 V/A", "1 W/A²", "1 J/(A² s)"], answer: 0, explanation: "An ohm is volt per ampere, which is also W/A² and J/(A² s). An ampere per volt is the siemens, the unit of conductance, which is the inverse." }] },
    { gen: function (R, S) { var t = R.pick([[12, 6, 24], [24, 8, 72], [20, 5, 80], [30, 10, 90], [6, 12, 3]]), V = t[0], r = t[1], P = t[2];
        return { q: "A heating element of resistance " + r + " Ω is connected to a " + V + " V supply. What power does it dissipate?", correct: P + " W",
          wrong: S.distract(P + " W", [N(V / r) + " W", V * r + " W", V * V * r + " W", N(V * V / (2 * r)) + " W", N(V * V / r + 10) + " W"]),
          explanation: "Power P = V²/R = " + V * V + "/" + r + " = " + P + " W.", steps: ["Use P = V²/R because V and R are given.", "V² = " + V * V + ".", "P = " + V * V + " ÷ " + r + " = " + P + " W."],
          trap: "V divided by R is the current, not the power. Square the voltage first." }; } },
    { level: "uni", gen: function (R, S) { var t = R.pick([[10, 20, 15, 30], [5, 15, 6, 18], [20, 10, 40, 20], [4, 8, 9, 18]]), P = t[0], Qx = t[1], Rx = t[2], X = t[3];
        return { q: "A Wheatstone bridge is balanced when the arms P, Q, R and S have resistances " + P + " Ω, " + Qx + " Ω, " + Rx + " Ω and S, taken in the order P and Q in one branch and R and S in the other. Find S.", correct: X + " Ω",
          wrong: S.distract(X + " Ω", [N(Rx * P / Qx) + " Ω", N(P * Qx / Rx) + " Ω", (P + Qx + Rx) + " Ω", N(Rx * Qx / P + 5) + " Ω"]),
          explanation: "At balance P/Q = R/S, so S = RQ/P = " + Rx + " × " + Qx + "/" + P + " = " + X + " Ω.", steps: ["Balance condition: P/Q = R/S.", "Rearrange: S = RQ/P.", "S = " + Rx + " × " + Qx + " ÷ " + P + " = " + X + " Ω."],
          trap: "S goes with R, and Q goes with P. Mixing the pairs gives the reciprocal answer." }; } },
    { level: "uni", gen: function (R, S) { var t = R.pick([[1.6, 10, 1], [3.2, 10, 2], [0.8, 20, 1], [1.6, 20, 2], [0.4, 40, 1], [3.2, 5, 1]]), I = t[0], tm = t[1], c = t[2], f = function (n) { return n + ".0 × 10" + S.sup(20); };
        return { q: "A steady current of " + I + " A flows in a wire for " + tm + " s. How many electrons pass a point in the wire? (Charge of an electron = 1.6 × 10" + S.sup(-19) + " C)", correct: c + ".0 × 10" + S.sup(20),
          wrong: S.distract(c + ".0 × 10" + S.sup(20), [c + ".0 × 10" + S.sup(19), c + ".0 × 10" + S.sup(21), c + ".0 × 10" + S.sup(18), (c * 2) + ".0 × 10" + S.sup(20)]),
          explanation: "Charge Q = It = " + I + " × " + tm + " = " + N(I * tm) + " C. Number of electrons n = Q/e = " + N(I * tm) + " ÷ (1.6 × 10" + S.sup(-19) + ") = " + c + ".0 × 10" + S.sup(20) + ".",
          steps: ["Charge passed Q = It = " + N(I * tm) + " C.", "Each electron carries 1.6 × 10" + S.sup(-19) + " C.", "n = " + N(I * tm) + " ÷ (1.6 × 10" + S.sup(-19) + ") = " + c + ".0 × 10" + S.sup(20) + "."],
          trap: "Watch the power of ten. Dividing by 10" + S.sup(-19) + " raises the exponent, it does not lower it." }; } }
  ];
// ======================= BATCH A: MEASUREMENTS, VECTORS, PROJECTILES, CIRCULAR MOTION =======================
  function ps(q, a, b, d, e, expl, trap, vs, level) {
    var o = { q: q, options: [a, b, d, e], answer: 0, explanation: expl };
    if (trap) o.trap = trap;
    if (level) o.level = level;
    if (vs) o.variants = vs.map(function (v) { return { q: v[0], options: [v[1], v[2], v[3], v[4]], answer: 0, explanation: v[5] }; });
    return o;
  }

  Q.units = [
    ps("Which of the following is a derived SI unit?", "Newton", "Kilogram", "Ampere", "Kelvin",
      "The newton is defined from the kilogram, metre and second (N = kg m/s²), so it is derived. The other three are base units.", "Base units are the seven that are defined on their own. Anything built from them is derived.",
      [["Which of these is NOT a base SI unit?", "Joule", "Metre", "Second", "Ampere", "The joule is derived (J = kg m²/s²). The metre, second and ampere are base units."]]),
    ps("The dimensions of pressure are", "M L⁻¹ T⁻²", "M L T⁻²", "M L² T⁻²", "M L⁻² T⁻²",
      "Pressure = force ÷ area. Force is M L T⁻² and area is L², so pressure is M L T⁻² ÷ L² = M L⁻¹ T⁻².", "Divide the dimensions of force by those of area. The length power drops from 1 to −1.",
      [["The dimensions of energy are", "M L² T⁻²", "M L T⁻²", "M L⁻¹ T⁻²", "M L² T⁻³", "Energy = force × distance = M L T⁻² × L = M L² T⁻²."]]),
    ps("A student wants to check the formula s = ut + ½at². This is dimensionally correct because", "every term has the dimension of length", "the half has no unit", "u and a have the same dimensions", "the equation contains time",
      "ut has dimensions (L T⁻¹)(T) = L and at² has (L T⁻²)(T²) = L. Every term is a length, so the equation is homogeneous.", "A formula is homogeneous only when every term has the same dimensions.",
      [["Which of these equations is dimensionally wrong?", "v = u + at²", "v = u + at", "s = ut", "v² = u² + 2as", "In v = u + at², the term at² has dimension L, while v and u have L T⁻¹, so the terms do not match."]]),
    { gen: function (R, S) { var main = R.pick([2.1, 2.4, 3.2, 3.7, 4.5]), div = R.pick([3, 5, 6, 8]), ze = R.pick([0.02, 0.03]), ans = main + div * 0.01 - ze;
        return { q: "A vernier caliper has a least count of 0.01 cm. The main scale reads " + N(main) + " cm and vernier division number " + div + " coincides with a main scale mark. If the zero error is +" + N(ze) + " cm, what is the true length?", correct: N(ans) + " cm",
          wrong: S.distract(N(ans) + " cm", [N(main + div * 0.01 + ze) + " cm", N(main + div * 0.01) + " cm", N(main + div * 0.1 - ze) + " cm", N(main + ze) + " cm"]),
          explanation: "Reading = " + N(main) + " + " + div + " × 0.01 = " + N(main + div * 0.01) + " cm. A positive zero error is subtracted: " + N(main + div * 0.01) + " " + M + " " + N(ze) + " = " + N(ans) + " cm.",
          steps: ["Observed reading = main scale + division × least count = " + N(main + div * 0.01) + " cm.", "The zero error is positive, so subtract it.", "True length = " + N(ans) + " cm."],
          trap: "A positive zero error means the instrument reads too high, so it is subtracted. A negative zero error is added." }; } },
    { gen: function (R, S) { var sl = R.pick([4.5, 5.0, 5.5, 6.0]), th = R.pick([12, 24, 28, 35, 43]), ans = sl + th * 0.01;
        return { q: "A micrometer screw gauge reads " + N(sl) + " mm on the sleeve and " + th + " on the thimble scale. If each thimble division is 0.01 mm and there is no zero error, find the diameter of the wire.", correct: N(ans) + " mm",
          wrong: S.distract(N(ans) + " mm", [N(sl + th * 0.1) + " mm", N(sl + th) + " mm", N(th * 0.01 + sl - 0.5) + " mm", N(sl * 10 + th * 0.01) + " mm"]),
          explanation: "Diameter = sleeve reading + thimble reading × 0.01 = " + N(sl) + " + " + th + " × 0.01 = " + N(ans) + " mm.",
          steps: ["Sleeve reading = " + N(sl) + " mm.", "Thimble reading = " + th + " × 0.01 = " + N(th * 0.01) + " mm.", "Add: " + N(ans) + " mm."],
          trap: "Each thimble division is a hundredth of a millimetre. Do not add the division count directly." }; } },
    { gen: function (R, S) { var kmh = R.pick([36, 54, 72, 90, 108]), ms = kmh / 3.6;
        return { q: "Convert a speed of " + kmh + " km/h to m/s.", correct: ms + " m/s",
          wrong: S.distract(ms + " m/s", [kmh * 3.6 + " m/s", N(kmh / 36) + " m/s", N(kmh * 10 / 36 * 2) + " m/s", kmh + " m/s"]),
          explanation: "1 km/h = 1000 m ÷ 3600 s = 1/3.6 m/s. So " + kmh + " ÷ 3.6 = " + ms + " m/s.", steps: ["Change km to m: multiply by 1000.", "Change hours to seconds: divide by 3600.", kmh + " × 1000 ÷ 3600 = " + ms + " m/s."],
          trap: "Divide by 3.6 to go from km/h to m/s. Multiply by 3.6 to go the other way." }; } },
    { gen: function (R, S) { var L = R.pick([20, 25, 40, 50, 80]), e = R.pick([0.2, 0.4, 0.5, 1]), p = e / L * 100;
        return { q: "A length is measured as " + L + " cm with an error of " + N(e) + " cm. Find the percentage error.", correct: N(p) + "%",
          wrong: S.distract(N(p) + "%", [N(e / L) + "%", N(L / e) + "%", N(e * 100) + "%", N(p * 2) + "%"]),
          explanation: "Percentage error = (error ÷ measured value) × 100 = (" + N(e) + " ÷ " + L + ") × 100 = " + N(p) + "%.", steps: ["Divide the error by the measured value: " + N(e) + " ÷ " + L + " = " + N(e / L) + ".", "Multiply by 100 to get " + N(p) + "%."],
          trap: "Divide by the measured value, not the other way round." }; } },
    ps("The most suitable instrument for measuring the diameter of a thin copper wire accurately is the", "micrometer screw gauge", "metre rule", "vernier caliper", "measuring cylinder",
      "A micrometer reads to 0.01 mm, which is best for a very thin wire. A metre rule is too coarse and a vernier caliper is less precise for such small widths.", "Choose the instrument whose least count suits the size of the object.",
      [["Which instrument is best for measuring the depth of a small hole to the nearest 0.01 cm?", "Vernier caliper", "Metre rule", "Measuring cylinder", "Stopwatch", "A vernier caliper has a depth probe and reads to 0.01 cm."]]),
    ps("The time of an event is measured as 0.000045 s. In standard form this is", "4.5 × 10⁻⁵ s", "4.5 × 10⁻⁴ s", "45 × 10⁻⁶ s", "4.5 × 10⁵ s",
      "Move the decimal point five places to the right to get 4.5, so the power of ten is −5: 4.5 × 10⁻⁵ s.", "Count the places carefully. Small numbers have negative powers.",
      [["The mass 3 600 000 g written in standard form is", "3.6 × 10⁶ g", "3.6 × 10⁵ g", "36 × 10⁵ g", "3.6 × 10⁷ g", "Move the point six places to the left: 3.6 × 10⁶ g."]]),
    { gen: function (R, S) { var d = R.pick([1.0, 2.7, 7.8, 11.3, 0.8]), k = d * 1000;
        return { q: "A metal has a density of " + N(d) + " g/cm³. Express this in kg/m³.", correct: S.comma(k) + " kg/m³",
          wrong: S.distract(S.comma(k) + " kg/m³", [S.comma(d) + " kg/m³", S.comma(d * 100) + " kg/m³", S.comma(d * 1000000) + " kg/m³", S.comma(d / 1000) + " kg/m³"]),
          explanation: "1 g/cm³ = 1000 kg/m³ (since 1 g = 10⁻³ kg and 1 cm³ = 10⁻⁶ m³). So " + N(d) + " g/cm³ = " + S.comma(k) + " kg/m³.", steps: ["1 g = 0.001 kg.", "1 cm³ = 0.000001 m³.", "Ratio gives a factor of 1000, so " + N(d) + " × 1000 = " + S.comma(k) + " kg/m³."],
          trap: "Cubic units need cubic conversions. Do not use a factor of 100." }; } },
    ps("The unit of the spring constant k in the equation F = ke is", "N/m", "N m", "kg m", "N/m²",
      "k = F ÷ e, so the unit is newton per metre, which is also kg s⁻².", "Rearrange the formula and divide the units. Do not use area.",
      [["The unit of power written in base units is", "kg m² s⁻³", "kg m² s⁻²", "kg m s⁻²", "kg m s⁻³", "Power = energy ÷ time = kg m² s⁻² ÷ s = kg m² s⁻³."]]),
    ps("A student takes five readings of the period of a pendulum: 2.01 s, 2.03 s, 1.99 s, 2.02 s and 2.00 s. The mean period is", "2.01 s", "2.02 s", "2.00 s", "10.05 s",
      "Mean = (2.01 + 2.03 + 1.99 + 2.02 + 2.00) ÷ 5 = 10.05 ÷ 5 = 2.01 s.", "Divide the total by the number of readings. 10.05 s is the sum, not the mean.", null, "uni")
  ];
Q.vectors = [
    ps("Which of these physical quantities has both magnitude and direction?", "Momentum", "Energy", "Speed", "Power",
      "Momentum has size and direction, so it is a vector. Energy, speed and power have size only.", "Energy and work are scalars even though force and displacement are vectors.",
      [["Which of these is a scalar quantity?", "Work", "Force", "Velocity", "Acceleration", "Work is force × distance moved in the direction of the force, and it has no direction of its own, so it is a scalar."]]),
    { gen: function (R, S) { var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), a = t[0], b = t[1], r = t[2];
        return { q: "Two forces of " + a + " N and " + b + " N act at right angles to each other on a body. Find the magnitude of the resultant force.", correct: r + " N",
          wrong: S.distract(r + " N", [(a + b) + " N", (b - a) + " N", N(Math.sqrt(a * b)) + " N", (a * a + b * b) + " N"]),
          explanation: "For perpendicular vectors, R = √(a² + b²) = √(" + a * a + " + " + b * b + ") = √" + (a * a + b * b) + " = " + r + " N.", steps: ["The forces are at right angles, so use Pythagoras.", "R² = " + a + "² + " + b + "² = " + (a * a + b * b) + ".", "R = " + r + " N."],
          trap: "Perpendicular forces do not simply add. Adding gives " + (a + b) + " N, which is the largest the resultant could ever be." }; } },
    { gen: function (R, S) { var F = R.pick([20, 40, 60, 100]), v = F / 2, h = F * Math.sqrt(3) / 2;
        return { q: "A force of " + F + " N acts at 30° above the horizontal. Find its vertical component.", correct: v + " N",
          wrong: S.distract(v + " N", [N(h) + " N", F + " N", N(F * 0.6) + " N", N(F * Math.sqrt(2) / 2) + " N"]),
          explanation: "The vertical component is F sin θ = " + F + " × sin 30° = " + F + " × 0.5 = " + v + " N.", steps: ["The vertical component uses sine: F sin θ.", "sin 30° = 0.5.", F + " × 0.5 = " + v + " N."],
          trap: "Sine goes with the component opposite the angle. Using cosine would give the horizontal component, " + N(h) + " N." }; } },
    { gen: function (R, S) { var a = R.pick([8, 10, 12, 15]), b = R.pick([3, 4, 5, 6]), mx = a + b, mn = a - b;
        return { q: "The resultant of two forces of " + a + " N and " + b + " N cannot be", correct: (mx + 5) + " N",
          wrong: S.distract((mx + 5) + " N", [mx + " N", mn + " N", N((mx + mn) / 2) + " N", (mn + 2) + " N"]),
          explanation: "The resultant is largest when the forces act in the same direction (" + mx + " N) and smallest when they act in opposite directions (" + mn + " N). Any value between " + mn + " N and " + mx + " N is possible, but " + (mx + 5) + " N is outside that range.", steps: ["Largest resultant = " + a + " + " + b + " = " + mx + " N.", "Smallest resultant = " + a + " " + M + " " + b + " = " + mn + " N.", (mx + 5) + " N is bigger than the largest."],
          trap: "The resultant of two forces always lies between their difference and their sum." }; } },
    { gen: function (R, S) { var a = R.pick([20, 25, 30, 40]), b = R.pick([10, 15, 20]), same = a - b, opp = a + b;
        return { q: "Car A travels at " + a + " m/s and car B travels at " + b + " m/s in the same direction along a straight road. Find the velocity of A relative to B.", correct: same + " m/s",
          wrong: S.distract(same + " m/s", [opp + " m/s", a + " m/s", b + " m/s", N(a * b) + " m/s"]),
          explanation: "For motion in the same direction, relative velocity = " + a + " " + M + " " + b + " = " + same + " m/s.", steps: ["Both move the same way, so subtract.", a + " " + M + " " + b + " = " + same + " m/s."],
          trap: "Add the speeds only when the cars move towards each other. Here they move the same way." }; } },
    { gen: function (R, S) { var v = R.pick([3, 4, 6, 8]), u = v === 3 ? 4 : (v === 4 ? 3 : (v === 6 ? 8 : 6)), r = Math.sqrt(v * v + u * u), W = R.pick([120, 200, 240]), t = W / v;
        return { q: "A boat heads straight across a river of width " + W + " m at " + v + " m/s in still water. The river flows at " + u + " m/s. How long does the boat take to cross?", correct: N(t) + " s",
          wrong: S.distract(N(t) + " s", [N(W / r) + " s", N(W / u) + " s", N(W / (v + u)) + " s", N(W * v) + " s"]),
          explanation: "The current carries the boat downstream but does not change its speed across the river. Time = width ÷ speed across = " + W + " ÷ " + v + " = " + N(t) + " s.", steps: ["Only the velocity across the river decides the crossing time.", "Speed across = " + v + " m/s.", "t = " + W + " ÷ " + v + " = " + N(t) + " s."],
          trap: "The resultant speed of " + N(r) + " m/s is along a slanted path, which is longer than the width. Use the component across the river." }; } },
    ps("Two forces of 10 N each act on a body at an angle of 120° to each other. The resultant is", "10 N", "20 N", "0 N", "14.1 N",
      "At 120°, the resultant of two equal forces F equals F. The triangle formed is equilateral, so the third side is also 10 N.", "At 0° the resultant is 20 N, at 90° it is 14.1 N and at 180° it is zero. At 120° it is 10 N.",
      [["Two equal forces of 6 N act at 120° to each other. The magnitude of their resultant is", "6 N", "12 N", "0 N", "8.5 N", "For two equal forces at 120°, the resultant has the same magnitude as each, so it is 6 N."]], "uni"),
    ps("A man walks 4 km due east and then 3 km due north. His displacement from the starting point is", "5 km", "7 km", "1 km", "12 km",
      "The two legs are at right angles, so displacement = √(4² + 3²) = 5 km. The distance covered is 7 km.", "Distance is the length of the path (7 km). Displacement is the straight line from start to finish.",
      [["A boy walks 6 km east and then 8 km north. The magnitude of his displacement is", "10 km", "14 km", "2 km", "48 km", "Displacement = √(6² + 8²) = 10 km."]]),
    ps("Two equal forces act at right angles to each other. The resultant makes an angle with each force of", "45°", "30°", "60°", "90°",
      "The resultant of two equal perpendicular forces lies along the diagonal of a square, so it makes 45° with each force.", "tan θ = 1 gives θ = 45°.", null),
    ps("The triangle law of vector addition states that when two vectors are represented in size and direction by two sides of a triangle taken in order, the resultant is represented by", "the third side taken in the opposite order", "the third side taken in the same order", "the longest side only", "the sum of the lengths of the two sides",
      "Place the vectors head to tail. The resultant goes from the tail of the first to the head of the second, which is the third side in the opposite order.", "Head to tail is the key. The resultant joins the start to the end.", null),
    { gen: function (R, S) { var a = R.pick([200, 250, 300]), w = R.pick([30, 40, 50]), g = a + w, h = a - w;
        return { q: "An aircraft flies due east at " + a + " km/h in still air. A wind blows from the west at " + w + " km/h. Find the ground speed of the aircraft.", correct: g + " km/h",
          wrong: S.distract(g + " km/h", [h + " km/h", a + " km/h", N(Math.sqrt(a * a + w * w)) + " km/h", w + " km/h"]),
          explanation: "A wind from the west blows towards the east, which is the same way the aircraft flies. The speeds add: " + a + " + " + w + " = " + g + " km/h.", steps: ["A wind from the west blows to the east.", "It helps the aircraft, so add: " + a + " + " + w + " = " + g + " km/h."],
          trap: "A wind named from a direction blows from that direction. A west wind blows towards the east." }; } },
    ps("Which of these quantities is conserved in a collision in a closed system but is NOT a scalar?", "Linear momentum", "Kinetic energy", "Mass", "Total energy",
      "Linear momentum is a vector and is conserved in a closed system. Kinetic energy, mass and total energy are scalars.", "Check for direction. Only momentum has one among these four.", null, "uni")
  ];
Q.projectiles = [
    { gen: function (R, S) { var h = R.pick([20, 45, 80]), v = R.pick([5, 10, 20]), t = Math.sqrt(h / 5), x = v * t;
        return { q: "A stone is thrown horizontally at " + v + " m/s from the top of a cliff " + h + " m high. Taking g = 10 m/s², find the horizontal distance from the foot of the cliff to where it lands.", correct: x + " m",
          wrong: S.distract(x + " m", [h + " m", (v * h) + " m", N(v * t * 2) + " m", N(v * t / 2) + " m", N(Math.sqrt(2 * h * v)) + " m"]),
          explanation: "Fall time: h = ½gt² gives t = √(2h/g) = √(" + 2 * h + "/10) = " + t + " s. Horizontal distance = v × t = " + v + " × " + t + " = " + x + " m.", steps: ["Find the time of fall: t = √(2h ÷ g) = " + t + " s.", "The horizontal speed stays " + v + " m/s.", "x = " + v + " × " + t + " = " + x + " m."],
          trap: "The time comes from the vertical motion, and the distance from the horizontal motion. Keep them separate." }; } },
    ps("For a given speed of projection, the horizontal range of a projectile is greatest when the angle of projection is", "45°", "30°", "60°", "90°",
      "The range R = u² sin 2θ ÷ g is largest when sin 2θ = 1, that is 2θ = 90°, so θ = 45°.", "At 90° the object goes straight up and has no range.",
      [["A footballer wants the longest possible kick for a given speed on level ground. The best angle of kick is", "45°", "30°", "60°", "75°", "Maximum range occurs at 45° when air resistance is ignored."]]),
    { gen: function (R, S) { var u = R.pick([10, 20, 30, 40]), r = u * u / 10;
        return { q: "A ball is kicked at " + u + " m/s at 45° to level ground. Taking g = 10 m/s² and ignoring air resistance, find its horizontal range.", correct: r + " m",
          wrong: S.distract(r + " m", [N(r / 2) + " m", N(r * 2) + " m", u + " m", N(u * u / 20) + " m", N(u / 10) + " m"]),
          explanation: "R = u² sin 2θ ÷ g = " + u * u + " × sin 90° ÷ 10 = " + u * u + " ÷ 10 = " + r + " m.", steps: ["sin 2θ = sin 90° = 1.", "R = u² ÷ g = " + u * u + " ÷ 10.", "R = " + r + " m."],
          trap: "At 45° the factor sin 2θ is 1, so range is simply u²/g." }; } },
    { gen: function (R, S) { var u = R.pick([20, 40]), H = u * u / 80;
        return { q: "A projectile is launched at " + u + " m/s at 30° to the horizontal. Taking g = 10 m/s², find the maximum height reached.", correct: H + " m",
          wrong: S.distract(H + " m", [N(H * 2) + " m", N(H * 4) + " m", N(u * u / 20) + " m", N(H / 2) + " m", N(u / 2) + " m"]),
          explanation: "The vertical speed is u sin 30° = " + u / 2 + " m/s. At the top v = 0, so H = (u sin θ)² ÷ 2g = " + u * u / 4 + " ÷ 20 = " + H + " m.", steps: ["Vertical component = " + u + " × 0.5 = " + u / 2 + " m/s.", "Use v² = u² " + M + " 2gH with v = 0.", "H = " + u * u / 4 + " ÷ 20 = " + H + " m."],
          trap: "Use only the vertical component of the launch speed, not the full speed." }; } },
    { gen: function (R, S) { var u = R.pick([20, 40, 50]), T = u / 10;
        return { q: "A ball is thrown at " + u + " m/s at 30° above the horizontal from level ground. Find its time of flight. Take g = 10 m/s².", correct: T + " s",
          wrong: S.distract(T + " s", [N(T / 2) + " s", N(T * 2) + " s", N(u / 20) + " s", N(T * 1.73) + " s", N(u / 5) + " s"]),
          explanation: "T = 2u sin θ ÷ g = 2 × " + u + " × 0.5 ÷ 10 = " + T + " s.", steps: ["Vertical component = " + u / 2 + " m/s.", "Time up = " + u / 20 + " s.", "Total time = twice that = " + T + " s."],
          trap: "The time to the top is only half of the total flight time on level ground." }; } },
    ps("At the highest point of its path, a projectile launched at an angle to the horizontal has", "horizontal velocity only", "zero velocity", "vertical velocity only", "zero acceleration",
      "At the top the vertical component is zero, but the horizontal component u cos θ remains. The acceleration is still g downward.", "Velocity is not zero at the top. The horizontal part never changes if air resistance is ignored.",
      [["The velocity of a projectile at the top of its flight is directed", "horizontally", "vertically upward", "vertically downward", "at 45° to the horizontal", "The vertical component is zero at the top, so the velocity is along the horizontal."]]),
    ps("A projectile has the same range when launched at 30° and at", "60°", "45°", "75°", "90°",
      "Ranges are equal for complementary angles, since sin 2θ is the same for θ and 90° − θ. The complement of 30° is 60°.", "Complementary means adding up to 90°.",
      [["A projectile fired at 20° has the same range as another fired at the same speed at", "70°", "40°", "60°", "80°", "Complementary angles give equal ranges: 90° − 20° = 70°."]]),
    ps("Ignoring air resistance, the horizontal component of a projectile’s velocity", "stays constant throughout the flight", "increases steadily", "decreases steadily", "is zero at the start",
      "No horizontal force acts, so there is no horizontal acceleration. The horizontal speed stays constant.", "Gravity acts only downward. It does not slow the horizontal motion.", null),
    { gen: function (R, S) { var Rg = R.pick([10, 40, 90, 160]), u = Math.sqrt(10 * Rg);
        return { q: "A ball thrown at 45° to level ground lands " + Rg + " m away. Find its speed of projection. Take g = 10 m/s².", correct: N(u) + " m/s",
          wrong: S.distract(N(u) + " m/s", [N(u * u) + " m/s", N(u / 2) + " m/s", N(u * 2) + " m/s", N(Rg / 10) + " m/s"]),
          explanation: "R = u²/g at 45°, so u² = gR = 10 × " + Rg + " = " + 10 * Rg + ". Then u = √" + 10 * Rg + " = " + N(u) + " m/s.", steps: ["At 45° the range is R = u² ÷ g.", "u² = " + 10 * Rg + ".", "u = " + N(u) + " m/s."],
          trap: "Take the square root at the end. " + N(u * u) + " is u², not u." }; } },
    { gen: function (R, S) { var v = R.pick([2, 3, 4]), tr = R.pick([20, 25, 30]), r = v + tr;
        return { q: "A passenger walks at " + v + " m/s along the aisle of a train towards the front. The train moves at " + tr + " m/s relative to the ground. Find the passenger’s speed relative to the ground.", correct: r + " m/s",
          wrong: S.distract(r + " m/s", [(tr - v) + " m/s", tr + " m/s", v + " m/s", N(Math.sqrt(tr * tr + v * v)) + " m/s"]),
          explanation: "The passenger moves the same way as the train, so the speeds add: " + tr + " + " + v + " = " + r + " m/s.", steps: ["Both velocities point forward.", "Add them: " + tr + " + " + v + " = " + r + " m/s."],
          trap: "If the passenger walked towards the back, the speeds would subtract." }; } },
    ps("A body is projected vertically upward from the top of a tower. A second body is projected horizontally from the same place at the same speed. Which statement is correct?", "Their accelerations are equal", "The first has a larger acceleration", "The second has a larger acceleration", "Neither has an acceleration",
      "Both are projectiles moving freely under gravity. Each has an acceleration of g downward, whatever the direction of launch.", "Launch direction affects the path but not the acceleration.", null, "uni"),
    ps("The time taken by a projectile to reach its greatest height compared with the total time of flight over level ground is", "half", "equal", "double", "one quarter",
      "The motion up and the motion down are symmetric on level ground, so the time to the top is half the total flight time.", "Symmetry of the path is what gives you half.", null)
  ];

  
  Q.circular = [
    { gen: function (R, S) { var w = R.pick([2, 5, 10]), r = R.pick([0.5, 2, 4]), v = w * r;
        return { q: "A particle moves in a circle of radius " + r + " m with an angular velocity of " + w + " rad/s. Find its linear speed.", correct: v + " m/s",
          wrong: S.distract(v + " m/s", [N(w / r) + " m/s", N(w * r * r) + " m/s", N(w + r) + " m/s", N(r / w) + " m/s"]),
          explanation: "Linear speed v = ωr = " + w + " × " + r + " = " + v + " m/s.", steps: ["Use v = ωr.", w + " × " + r + " = " + v + " m/s."], trap: "Speed along the circle equals angular velocity multiplied by the radius." }; } },
    { gen: function (R, S) { var n = R.pick([[60, "2π"], [120, "4π"], [300, "10π"], [600, "20π"]]), rpm = n[0], w = n[1];
        return { q: "A wheel rotates at " + rpm + " revolutions per minute. Express its angular velocity in rad/s.", correct: w + " rad/s",
          wrong: S.distract(w + " rad/s", [(rpm / 60) * 2 + "π² rad/s", rpm / 60 + " rad/s", rpm + "π rad/s", (rpm / 30) * 3 + "π rad/s", "π/" + rpm + " rad/s"]),
          explanation: "One revolution is 2π radians and one minute is 60 s. So ω = " + rpm + " × 2π ÷ 60 = " + w + " rad/s.", steps: ["Convert revolutions per minute to per second: " + rpm + " ÷ 60 = " + rpm / 60 + " rev/s.", "Multiply by 2π: " + rpm / 60 + " × 2π = " + w + " rad/s."],
          trap: "Multiply by 2π and divide by 60. Forgetting the 2π leaves revolutions per second, not radians." }; } },
    { gen: function (R, S) { var t = R.pick([[0.5, 4, 2, 4], [2, 6, 3, 24], [1, 10, 5, 20], [3, 4, 6, 8], [0.2, 10, 4, 5]]), m = t[0], v = t[1], r = t[2], F = t[3];
        return { q: "A stone of mass " + m + " kg is whirled in a horizontal circle of radius " + r + " m at a constant speed of " + v + " m/s. Find the tension in the string.", correct: F + " N",
          wrong: S.distract(F + " N", [N(m * v * r) + " N", N(m * v / r) + " N", N(m * v * v) + " N", N(F * 2) + " N", N(m * v) + " N"]),
          explanation: "The tension provides the centripetal force: F = mv²/r = " + m + " × " + v * v + " ÷ " + r + " = " + F + " N.", steps: ["Use F = mv² ÷ r.", "v² = " + v * v + ".", "F = " + m + " × " + v * v + " ÷ " + r + " = " + F + " N."],
          trap: "Square the speed before multiplying. Only v is squared, not m or r." }; } },
    { gen: function (R, S) { var f = R.pick([2, 4, 5, 10]), T = 1 / f;
        return { q: "A body completes " + f + " revolutions every second in a circle. Find its period.", correct: N(T) + " s",
          wrong: S.distract(N(T) + " s", [f + " s", N(2 * Math.PI / f) + " s", N(f / 2) + " s", N(T * 10) + " s"]),
          explanation: "Period = 1 ÷ frequency = 1 ÷ " + f + " = " + N(T) + " s.", steps: ["Frequency f = " + f + " Hz.", "T = 1/f = " + N(T) + " s."], trap: "Period is the time for one revolution, so it is the inverse of frequency." }; } },
    { gen: function (R, S) { var v = R.pick([10, 20]), r = R.pick([5, 10, 20, 50]), a = v * v / r;
        return { q: "A car moves at " + v + " m/s round a circular bend of radius " + r + " m. Find its centripetal acceleration.", correct: a + " m/s²",
          wrong: S.distract(a + " m/s²", [N(v / r) + " m/s²", N(v * r) + " m/s²", N(v * v * r) + " m/s²", N(a * 2) + " m/s²", N(a / 2) + " m/s²"]),
          explanation: "a = v²/r = " + v * v + " ÷ " + r + " = " + a + " m/s².", steps: ["Square the speed: " + v + "² = " + v * v + ".", "Divide by the radius: " + v * v + " ÷ " + r + " = " + a + " m/s²."], trap: "The speed is squared. v/r gives a different quantity." }; } },
    ps("A body moves in a circle at constant speed. The direction of its acceleration is", "towards the centre of the circle", "along the tangent", "away from the centre", "zero, because the speed is constant",
      "The velocity changes direction all the time, so there is an acceleration. It points to the centre. It is called the centripetal acceleration.", "Constant speed does not mean zero acceleration. Acceleration is a change in velocity, and velocity includes direction.",
      [["The force that keeps a stone moving in a circle on the end of a string acts", "towards the centre", "along the direction of motion", "away from the centre", "at 45° to the radius", "The tension in the string pulls the stone to the centre. This is the centripetal force."]]),
    { gen: function (R, S) { var mu = 0.5, r = R.pick([20, 45, 80]), v = Math.sqrt(mu * 10 * r);
        return { q: "A car goes round a flat circular bend of radius " + r + " m. The coefficient of friction between the tyres and the road is 0.5. Find the greatest speed at which it can go round without skidding. Take g = 10 m/s².", correct: N(v) + " m/s",
          wrong: S.distract(N(v) + " m/s", [N(v * v) + " m/s", N(v / 2) + " m/s", N(Math.sqrt(10 * r)) + " m/s", N(v * 2) + " m/s"]),
          explanation: "Friction supplies the centripetal force: μmg = mv²/r, so v = √(μgr) = √(0.5 × 10 × " + r + ") = √" + 5 * r + " = " + N(v) + " m/s.", steps: ["Set friction equal to centripetal force: μmg = mv²/r.", "The mass cancels: v² = μgr = 5 × " + r + " = " + 5 * r + ".", "v = " + N(v) + " m/s."],
          trap: "The mass cancels, so the safe speed does not depend on the car’s mass." }; } },
    ps("A satellite moves round the Earth in a circular orbit. The force that provides the centripetal force is", "the gravitational attraction of the Earth", "the thrust of its engines", "the weight of the satellite’s fuel", "the Earth’s magnetic field",
      "Gravity pulls the satellite towards the centre of the Earth, which is the centripetal force needed for the circular motion.", "Centripetal force is not a separate force. Something real must supply it, and here it is gravity.", null),
    ps("A stone whirled in a horizontal circle on a string is suddenly released when the string breaks. The stone will", "move off along the tangent to the circle", "continue in the circle", "move radially outward", "fall vertically at once",
      "Once the centripetal force vanishes, the stone moves in a straight line in the direction it had at that instant, which is along the tangent. It then falls under gravity.", "Newton’s first law: without a resultant force, a body moves in a straight line.", null),
    { gen: function (R, S) { var m = R.pick([0.5, 1, 2]), r = R.pick([1, 2, 4]), v = 4, T = m * 10 + m * v * v / r;
        return { q: "A stone of mass " + m + " kg is whirled in a vertical circle of radius " + r + " m. At the lowest point its speed is " + v + " m/s. Find the tension in the string at that point. Take g = 10 m/s².", correct: N(T) + " N",
          wrong: S.distract(N(T) + " N", [N(m * v * v / r) + " N", N(m * 10) + " N", N(m * v * v / r - m * 10) + " N", N(T + m * 10) + " N"]),
          explanation: "At the bottom the tension must support the weight and supply the centripetal force: T = mg + mv²/r = " + m * 10 + " + " + N(m * v * v / r) + " = " + N(T) + " N.", steps: ["Weight mg = " + m * 10 + " N.", "Centripetal force mv²/r = " + N(m * v * v / r) + " N.", "At the bottom, T " + M + " mg = mv²/r, so T = " + N(T) + " N."],
          trap: "At the bottom the tension is bigger than the centripetal force, because it must also cancel the weight. At the top the tension is smaller." }; } },
    { gen: function (R, S) { var w = R.pick([20, 30, 40]), t = R.pick([4, 5, 10]), a = w / t;
        return { q: "A flywheel starts from rest and reaches an angular velocity of " + w + " rad/s in " + t + " s with uniform angular acceleration. Find the angular acceleration.", correct: N(a) + " rad/s²",
          wrong: S.distract(N(a) + " rad/s²", [N(w * t) + " rad/s²", N(w + t) + " rad/s²", N(t / w) + " rad/s²", N(a * 2) + " rad/s²"]),
          explanation: "α = (ω₂ " + M + " ω₁) ÷ t = (" + w + " " + M + " 0) ÷ " + t + " = " + N(a) + " rad/s².", steps: ["Change in angular velocity = " + w + " rad/s.", "α = " + w + " ÷ " + t + " = " + N(a) + " rad/s²."], trap: "Angular acceleration is the change in angular velocity per second, so divide by time." }; } },
    ps("One complete revolution corresponds to an angle of", "2π radians", "π radians", "360 radians", "π/2 radians",
      "A full circle is 360° and 360° = 2π radians.", "Do not mix up degrees and radians. 360 is the number of degrees.", null)
  ];

   // ======================= BATCH B: S.H.M., EQUILIBRIUM, FRICTION, GRAVITATION, ELASTICITY, MACHINES =======================
  function sci(S, x, unit) {
    var e = Math.floor(Math.log10(Math.abs(x))), m = Math.round(x / Math.pow(10, e) * 100) / 100;
    if (m >= 10) { m = m / 10; e += 1; }
    return (e === 0 ? String(m) : m + " × 10" + S.sup(e)) + (unit ? " " + unit : "");
  }

  Q.shm = [
    { gen: function (R, S) { var l = R.pick([0.4, 0.9, 1.6, 2.5]), c = 2 * Math.sqrt(l / 10), cs = N(c);
        return { q: "A simple pendulum of length " + l + " m oscillates with a small amplitude. Taking g = 10 m/s², find its period.", correct: cs + "π s",
          wrong: S.distract(cs + "π s", [N(2 * Math.sqrt(l * 10)) + "π s", N(Math.sqrt(l / 10)) + "π s", N(l / 5) + "π s", N(4 * Math.sqrt(l / 10)) + "π s", N(c / 2) + "π s"]),
          explanation: "T = 2π√(l/g) = 2π√(" + l + " ÷ 10) = 2π × " + N(Math.sqrt(l / 10)) + " = " + cs + "π s.", steps: ["Use T = 2π√(l ÷ g).", "l ÷ g = " + l + " ÷ 10 = " + N(l / 10) + ", whose square root is " + N(Math.sqrt(l / 10)) + ".", "T = 2π × " + N(Math.sqrt(l / 10)) + " = " + cs + "π s."],
          trap: "The mass of the bob does not appear in the formula. Take the square root of l/g, not of l alone." }; } },
    { gen: function (R, S) { var T = R.pick([0.1, 0.2, 0.25, 0.5, 0.04]), f = 1 / T;
        return { q: "A body in S.H.M. completes one oscillation in " + T + " s. Find its frequency.", correct: N(f) + " Hz",
          wrong: S.distract(N(f) + " Hz", [N(T) + " Hz", N(2 * Math.PI * f) + " Hz", N(f / 2) + " Hz", N(f * 2) + " Hz"]),
          explanation: "f = 1 ÷ T = 1 ÷ " + T + " = " + N(f) + " Hz.", steps: ["Frequency is the inverse of the period.", "f = 1 ÷ " + T + " = " + N(f) + " Hz."], trap: "Frequency and period are inverses of each other. Do not multiply them by 2π unless you want ω." }; } },
    { gen: function (R, S) { var t = R.pick([[0.5, 200], [2, 200], [1, 100], [4, 100], [0.4, 40]]), m = t[0], k = t[1], c = 2 * Math.sqrt(m / k), cs = N(c);
        return { q: "A mass of " + m + " kg is attached to a spring of force constant " + k + " N/m and set oscillating vertically. Find its period.", correct: cs + "π s",
          wrong: S.distract(cs + "π s", [N(2 * Math.sqrt(k / m)) + "π s", N(Math.sqrt(m / k)) + "π s", N(2 * m / k) + "π s", N(c * 2) + "π s", N(c / 2) + "π s"]),
          explanation: "T = 2π√(m/k) = 2π√(" + m + " ÷ " + k + ") = 2π × " + N(Math.sqrt(m / k)) + " = " + cs + "π s.", steps: ["Use T = 2π√(m ÷ k).", "m ÷ k = " + N(m / k) + ", whose square root is " + N(Math.sqrt(m / k)) + ".", "T = 2π × " + N(Math.sqrt(m / k)) + " = " + cs + "π s."],
          trap: "A stiffer spring has a shorter period, so k is in the denominator under the root." }; } },
    { gen: function (R, S) { var w = R.pick([2, 5, 10]), A = R.pick([0.02, 0.05, 0.1]), v = w * A;
        return { q: "A particle in S.H.M. has an amplitude of " + A + " m and an angular frequency of " + w + " rad/s. Find its maximum speed.", correct: N(v) + " m/s",
          wrong: S.distract(N(v) + " m/s", [N(w * w * A) + " m/s", N(w / A) + " m/s", N(A / w) + " m/s", N(w + A) + " m/s"]),
          explanation: "The maximum speed is v = ωA = " + w + " × " + A + " = " + N(v) + " m/s. It occurs at the mean position.", steps: ["Maximum speed = ωA.", w + " × " + A + " = " + N(v) + " m/s."], trap: "ω² goes with maximum acceleration. Maximum speed uses ω only." }; } },
    { gen: function (R, S) { var w = R.pick([2, 5, 10]), A = R.pick([0.02, 0.05, 0.1]), a = w * w * A;
        return { q: "A particle in S.H.M. has an amplitude of " + A + " m and an angular frequency of " + w + " rad/s. Find its maximum acceleration.", correct: N(a) + " m/s²",
          wrong: S.distract(N(a) + " m/s²", [N(w * A) + " m/s²", N(w * w / A) + " m/s²", N(w * A * A) + " m/s²", N(2 * w * A) + " m/s²"]),
          explanation: "Maximum acceleration = ω²A = " + w * w + " × " + A + " = " + N(a) + " m/s². It occurs at the ends of the swing.", steps: ["Maximum acceleration = ω²A.", "ω² = " + w * w + ".", w * w + " × " + A + " = " + N(a) + " m/s²."], trap: "Square the angular frequency. Using ωA gives the maximum speed instead." }; } },
    ps("At the mean position of a body in S.H.M.,", "the kinetic energy is greatest and the acceleration is zero", "the potential energy is greatest and the speed is zero", "both the speed and the acceleration are zero", "the acceleration is greatest",
      "At the centre the displacement is zero, so the acceleration is zero. The speed is greatest there, so the kinetic energy is greatest.", "At the ends it is the other way round: speed zero and acceleration greatest.",
      [["At the extreme position of a pendulum swing,", "the speed is zero and the acceleration is greatest", "the speed is greatest and the acceleration is zero", "the kinetic energy is greatest", "the acceleration is zero", "At each end the bob stops for an instant, so the speed is zero. The restoring force, and so the acceleration, is greatest."]]),
    { gen: function (R, S) { var k = R.pick([100, 200, 400]), A = R.pick([0.1, 0.2]), E = k * A * A / 2;
        return { q: "A mass on a spring of force constant " + k + " N/m oscillates with an amplitude of " + A + " m. Find the total energy of the oscillation.", correct: N(E) + " J",
          wrong: S.distract(N(E) + " J", [N(k * A * A) + " J", N(k * A / 2) + " J", N(k * A) + " J", N(E / 2) + " J", N(E * 2 * A) + " J"]),
          explanation: "The total energy is E = ½kA² = ½ × " + k + " × " + N(A * A) + " = " + N(E) + " J.", steps: ["Use E = ½kA².", "A² = " + N(A * A) + ".", "E = ½ × " + k + " × " + N(A * A) + " = " + N(E) + " J."], trap: "Square the amplitude. Do not use the extension at some other point." }; } },
    ps("A pendulum has a period of 2 s. If its length is increased to four times the original value, the new period is", "4 s", "8 s", "1 s", "2 s",
      "T is proportional to √l. With l multiplied by 4, T is multiplied by √4 = 2. The new period is 4 s.", "The period depends on the square root of the length, not on the length itself.",
      [["The length of a simple pendulum is reduced to one quarter of its original value. The period becomes", "half of the original", "one quarter of the original", "double the original", "unchanged", "T is proportional to √l, so a quarter of the length gives half the period."]]),
    ps("A mass on a spring is taken from the Earth to the Moon. Compared with its period on Earth, its period on the Moon is", "the same", "longer", "shorter", "zero",
      "The spring period T = 2π√(m/k) does not contain g, so it is the same. A pendulum would take longer on the Moon.", "Only a pendulum depends on g. A spring and mass does not.", null),
    ps("Which of these conditions defines simple harmonic motion?", "The acceleration is proportional to the displacement and directed towards a fixed point", "The speed is constant", "The force is constant in size", "The body moves in a straight line",
      "In S.H.M. a = −ω²x. The acceleration is proportional to the displacement from the equilibrium point and is directed towards it.", "A constant speed or constant force is not S.H.M.", null),
    ps("A body vibrates with a displacement given by x = 0.05 sin 10t, where x is in metres and t is in seconds. Its period is", "0.2π s", "2π s", "10π s", "5π s",
      "Comparing with x = A sin ωt gives ω = 10 rad/s. The period is T = 2π ÷ ω = 2π ÷ 10 = 0.2π s.", "The number multiplying t is ω, not the frequency.", null, "uni"),
    ps("A child on a swing is pushed at regular intervals so that the amplitude grows larger and larger. This is an example of", "resonance", "damping", "diffraction", "interference",
      "The pushes repeat at the same frequency as the natural frequency of the swing, so energy builds up and the amplitude grows. This is resonance.", "Damping would make the amplitude fall.", null)
  ];

   Q.equilibrium = [
    { gen: function (R, S) { var F = R.pick([20, 50, 80, 100]), d = R.pick([0.5, 2, 3]), m = F * d;
        return { q: "A force of " + F + " N acts at right angles to a spanner at a distance of " + d + " m from the nut. Find the moment of the force about the nut.", correct: N(m) + " N m",
          wrong: S.distract(N(m) + " N m", [N(F / d) + " N m", N(F * d * 2) + " N m", N(F * d / 2) + " N m", N(F * d * 10) + " N m"]),
          explanation: "Moment = force × perpendicular distance = " + F + " × " + d + " = " + N(m) + " N m.", steps: ["Use moment = F × d.", F + " × " + d + " = " + N(m) + " N m."], trap: "A moment is a product of force and distance, not a quotient." }; } },
    { gen: function (R, S) { var t = R.pick([[300, 2, 1.5, 400], [200, 3, 2, 300], [400, 1, 2, 200], [600, 1, 3, 200], [450, 2, 3, 300]]), W1 = t[0], d1 = t[1], d2 = t[2], W2 = t[3];
        return { q: "A uniform seesaw is balanced at its centre. A boy of weight " + W1 + " N sits " + d1 + " m from the pivot. What weight must a second boy have to balance the seesaw if he sits " + d2 + " m from the pivot on the opposite side?", correct: W2 + " N",
          wrong: S.distract(W2 + " N", [N(W1 * d2 / d1) + " N", N(W1 + W2) + " N", W1 + " N", N(W1 * d1 * d2) + " N", N(W1 / 2) + " N"]),
          explanation: "Clockwise moment = anticlockwise moment: " + W1 + " × " + d1 + " = W × " + d2 + ", so W = " + W1 * d1 + " ÷ " + d2 + " = " + W2 + " N.", steps: ["Moment of the first boy = " + W1 + " × " + d1 + " = " + W1 * d1 + " N m.", "Set W × " + d2 + " equal to " + W1 * d1 + ".", "W = " + W2 + " N."],
          trap: "The heavier person must sit closer to the pivot. Check that your answer makes sense in that way." }; } },
    { gen: function (R, S) { var W = R.pick([60, 100, 120, 200]);
        return { q: "A weight of " + W + " N is hung from the middle of a light string whose two halves each make an angle of 30° with the horizontal. Find the tension in each half.", correct: W + " N",
          wrong: S.distract(W + " N", [W / 2 + " N", W * 2 + " N", N(W * Math.sqrt(3) / 2) + " N", N(W / Math.sqrt(3)) + " N"]),
          explanation: "The upward components of the two tensions support the weight: 2T sin 30° = " + W + ". Since sin 30° = 0.5, T = " + W + " N.", steps: ["Vertical balance: 2T sin 30° = " + W + ".", "sin 30° = 0.5, so 2T × 0.5 = T.", "T = " + W + " N."], trap: "Each string carries more than half the weight when it is slanted, because only a component of the tension acts upward." }; } },
    { gen: function (R, S) { var F = R.pick([10, 25, 40]), d = R.pick([0.2, 0.4, 0.5]), m = F * d;
        return { q: "A couple consists of two parallel forces of " + F + " N each, acting in opposite directions " + d + " m apart. Find the moment of the couple.", correct: N(m) + " N m",
          wrong: S.distract(N(m) + " N m", [N(2 * m) + " N m", N(F / d) + " N m", N(F + d) + " N m", "0 N m"]),
          explanation: "The moment of a couple = one force × perpendicular distance between the forces = " + F + " × " + d + " = " + N(m) + " N m.", steps: ["Use one of the forces, not the sum of both.", F + " × " + d + " = " + N(m) + " N m."], trap: "Do not double the force. The two forces together give a turning effect equal to one force times the distance between them." }; } },
    { gen: function (R, S) { var W = R.pick([40, 80, 120, 200]);
        return { q: "A uniform beam weighing " + W + " N rests horizontally on two supports, one at each end. Find the reaction at each support.", correct: W / 2 + " N",
          wrong: S.distract(W / 2 + " N", [W + " N", W * 2 + " N", W / 4 + " N", W * 3 / 2 + " N"]),
          explanation: "The weight acts at the centre, so the supports share it equally. Each reaction is " + W + " ÷ 2 = " + W / 2 + " N.", steps: ["Sum of reactions = weight = " + W + " N.", "By symmetry the reactions are equal.", "Each is " + W / 2 + " N."], trap: "The two reactions together equal the weight. Each one alone is half." }; } },
    ps("A rigid body is in equilibrium when", "the resultant force and the resultant moment on it are both zero", "only the resultant force is zero", "only the resultant moment is zero", "its speed is constant",
      "Both conditions are needed. Zero resultant force stops it accelerating, and zero resultant moment stops it turning.", "A couple has zero resultant force but still turns a body, so zero force alone is not enough.",
      [["Which pair of conditions must be satisfied for a body to stay in equilibrium?", "The forces balance and the moments balance", "The forces balance only", "The moments balance only", "No force acts on it at all", "Zero resultant force and zero resultant moment are both required."]]),
    ps("A cone rests on its side on a horizontal table. Its equilibrium is", "neutral", "stable", "unstable", "not an equilibrium",
      "When the cone rolls, its centre of gravity stays at the same height, so the equilibrium is neutral.", "A cone on its base is stable and a cone balanced on its tip is unstable.",
      [["A cone balanced on its tip is in", "unstable equilibrium", "stable equilibrium", "neutral equilibrium", "no equilibrium", "A slight push lowers its centre of gravity and it topples, so the equilibrium is unstable."]]),
    ps("A body is in stable equilibrium if, when tilted slightly, its centre of gravity", "rises and the body returns to its position", "falls and the body topples", "stays at the same height", "moves out of the body",
      "A rise in the centre of gravity means the weight produces a moment that returns the body to its original position.", "Rise means stable. Fall means unstable. Level means neutral.", null),
    ps("The moment of a force about a point on its line of action is", "zero", "equal to the force", "equal to the distance", "infinite",
      "The perpendicular distance from the point to the line of action is zero, so the moment is zero.", "This is why we take moments about the point where an unknown force acts.", null),
    { gen: function (R, S) { var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), a = t[0], b = t[1], r = t[2];
        return { q: "Two forces of " + a + " N and " + b + " N act at a point at right angles to each other. What is the magnitude of the equilibrant?", correct: r + " N",
          wrong: S.distract(r + " N", [(a + b) + " N", (b - a) + " N", "0 N", N(a * b) + " N"]),
          explanation: "The equilibrant has the same size as the resultant and points the opposite way. Resultant = √(" + a * a + " + " + b * b + ") = " + r + " N.", steps: ["Find the resultant by Pythagoras: √(" + a * a + " + " + b * b + ") = " + r + " N.", "The equilibrant is equal in size and opposite in direction: " + r + " N."], trap: "The equilibrant balances the resultant. It is not the difference of the forces." }; } },
    { gen: function (R, S) { var t = R.pick([[60, 40, 80, 30], [40, 30, 60, 20], [50, 40, 100, 20], [30, 40, 60, 20]]), m1 = t[0], d1 = t[1], m2 = t[2], d2 = t[3];
        return { q: "A uniform metre rule is pivoted at its 50 cm mark. A mass of " + m1 + " g hangs " + d1 + " cm from the pivot on one side. A mass of " + m2 + " g is hung on the other side to balance it. How far from the pivot must it be hung?", correct: d2 + " cm",
          wrong: S.distract(d2 + " cm", [N(m2 * d1 / m1) + " cm", N(d1 + d2) + " cm", d1 + " cm", N(m1 * d1 * m2) + " cm"]),
          explanation: "Moments balance: " + m1 + " × " + d1 + " = " + m2 + " × d, so d = " + m1 * d1 + " ÷ " + m2 + " = " + d2 + " cm.", steps: ["Moment on the first side = " + m1 + " × " + d1 + " = " + m1 * d1 + ".", "Set " + m2 + " × d equal to " + m1 * d1 + ".", "d = " + d2 + " cm."], trap: "The ruler is uniform and pivoted at its centre, so its own weight has no moment. The heavier mass goes nearer the pivot." }; } },
    ps("Lami’s theorem applies to three forces that are in equilibrium and act at a point. It states that each force is proportional to", "the sine of the angle between the other two forces", "the cosine of the angle between the other two forces", "the tangent of the angle between the other two forces", "the square of the angle between the other two forces",
      "Lami’s theorem: F₁ ÷ sin α = F₂ ÷ sin β = F₃ ÷ sin γ, where each angle lies between the other two forces.", "The angle used is the one opposite the force, that is between the other two.", null, "uni")
  ];
  Q.friction = [
    { gen: function (R, S) { var m = R.pick([5, 10, 20, 40]), mu = R.pick([0.2, 0.3, 0.4, 0.5]), F = mu * m * 10;
        return { q: "A block of mass " + m + " kg rests on a horizontal surface. The coefficient of limiting friction is " + mu + ". Find the limiting friction. Take g = 10 m/s².", correct: N(F) + " N",
          wrong: S.distract(N(F) + " N", [N(m * 10) + " N", N(mu * m) + " N", N(F * 10) + " N", N(m * 10 / mu) + " N"]),
          explanation: "R = mg = " + m + " × 10 = " + m * 10 + " N. F = μR = " + mu + " × " + m * 10 + " = " + N(F) + " N.", steps: ["The normal reaction R = mg = " + m * 10 + " N.", "F = μR = " + mu + " × " + m * 10 + " = " + N(F) + " N."], trap: "Friction uses the normal reaction R, which here equals the weight in newtons, not the mass in kilograms." }; } },
    { gen: function (R, S) { var t = R.pick([[30, 10, 0.3], [20, 5, 0.4], [60, 20, 0.3], [80, 20, 0.4], [50, 25, 0.2]]), F = t[0], m = t[1], mu = t[2];
        return { q: "A horizontal force of " + F + " N is just enough to make a block of mass " + m + " kg start sliding on a floor. Find the coefficient of limiting friction. Take g = 10 m/s².", correct: N(mu),
          wrong: S.distract(N(mu), [N(F * m / 10), N(F / m), N(mu * 10), N(m / F), N(1 - mu)]),
          explanation: "μ = F ÷ R = " + F + " ÷ (" + m + " × 10) = " + F + " ÷ " + m * 10 + " = " + N(mu) + ".", steps: ["R = mg = " + m * 10 + " N.", "μ = F ÷ R = " + F + " ÷ " + m * 10 + " = " + N(mu) + "."], trap: "Divide by the weight in newtons, not by the mass. The coefficient has no unit." }; } },
    ps("The coefficient of limiting friction between two surfaces is greater than the coefficient of dynamic friction. This means that", "more force is needed to start a body sliding than to keep it sliding", "less force is needed to start a body sliding than to keep it sliding", "friction is zero once the body moves", "the two forces are always equal",
      "Limiting (static) friction is larger than kinetic friction, so starting a motion is harder than keeping it going.", "That is why a heavy box is hardest to move at the very start.", null),
    ps("Which of these methods would INCREASE friction?", "Spreading sand on a wet road", "Oiling the axle of a wheel", "Fitting ball bearings", "Polishing the surface",
      "Sand makes the road surface rougher, so friction rises. Oil, ball bearings and polishing all reduce friction.", "Read the word INCREASE carefully. Three options reduce friction.",
      [["Which of the following is a way of reducing friction?", "Using ball bearings", "Sprinkling sand on the floor", "Making the surfaces rougher", "Adding weight to the block", "Ball bearings replace sliding by rolling, which gives much less friction."]]),
    { gen: function (R, S) { var t = R.pick([[1, 2, 0.5], [2, 5, 0.4], [3, 5, 0.6], [3, 4, 0.75], [6, 10, 0.6]]), h = t[0], b = t[1], mu = t[2];
        return { q: "A block just begins to slide down a plank when the plank is raised until its height is " + h + " m over a horizontal base of " + b + " m. Find the coefficient of limiting friction.", correct: N(mu),
          wrong: S.distract(N(mu), [N(b / h), N(h * b), N(1 - mu), N(mu / 2), N(mu * 2)]),
          explanation: "At the point of sliding, μ = tan θ = height ÷ base = " + h + " ÷ " + b + " = " + N(mu) + ".", steps: ["tan θ = height ÷ base.", "At the limiting angle μ = tan θ.", "μ = " + h + " ÷ " + b + " = " + N(mu) + "."], trap: "Tangent is opposite over adjacent, which is height over base. The other way round is greater than 1 here." }; } },
    ps("Which of the following is a disadvantage of friction?", "It causes wear and tear in machine parts", "It allows us to walk without slipping", "It enables a nail to hold in wood", "It enables a car to brake",
      "Friction wears the parts of machines and wastes energy as heat. The other three are useful effects.", "Think of what the question lists as an unwanted effect.", null),
    ps("When the temperature of a liquid rises, its viscosity", "decreases", "increases", "stays the same", "becomes zero",
      "The molecules move faster and the layers slide over each other more easily, so the viscosity of a liquid falls as it heats. That is why warm honey pours easily.", "For gases the opposite is true. The viscosity of a gas rises with temperature.", null),
    ps("A small steel ball falls at its terminal velocity through oil. At that instant", "the resultant force on the ball is zero", "the ball has a downward acceleration of 10 m/s²", "the weight is less than the upthrust", "the viscous drag is zero",
      "At terminal velocity the weight is balanced by the upthrust and the viscous drag. The resultant force is zero and the speed is steady.", "No acceleration does not mean no motion. The ball is still falling, at a constant speed.",
      [["A parachutist falls at a constant terminal velocity. The air resistance on him is", "equal to his weight", "greater than his weight", "less than his weight", "zero", "With no acceleration, the upward resistance equals the downward weight."]]),
    ps("According to Stokes’ law, the viscous force on a small sphere moving through a liquid at a given speed is proportional to", "the radius of the sphere", "the square of the radius", "the mass of the sphere", "the density of the sphere",
      "Stokes’ law gives F = 6πηrv. For a given speed and liquid, F is proportional to r.", "Do not confuse the force with the terminal velocity. The terminal velocity is proportional to r².", null),
    ps("Two spheres of the same material but with radii in the ratio 1 to 2 fall through the same liquid. The ratio of their terminal velocities is", "1 to 4", "1 to 2", "2 to 1", "4 to 1",
      "The terminal velocity is proportional to r². The ratio is 1² to 2², which is 1 to 4.", "Square the ratio of radii.", null, "uni"),
    ps("The friction between two surfaces in contact does not depend on", "the area of contact", "the nature of the surfaces", "the normal reaction", "the roughness of the surfaces",
      "For solid surfaces, F = μR. It depends on the nature of the surfaces and on R, but not on the area of contact.", "A wide tyre and a narrow tyre give about the same friction for the same load.", null),
    { gen: function (R, S) { var m = R.pick([10, 20, 30, 50]), mu = R.pick([0.2, 0.25, 0.4]), F = mu * m * 10;
        return { q: "A box of mass " + m + " kg is pulled at constant speed along a horizontal floor. The coefficient of dynamic friction is " + mu + ". What force is needed to keep it moving? Take g = 10 m/s².", correct: N(F) + " N",
          wrong: S.distract(N(F) + " N", [N(m * 10) + " N", N(F * 2) + " N", N(m * mu) + " N", "0 N"]),
          explanation: "At constant speed the pull equals the friction. Friction = μmg = " + mu + " × " + m + " × 10 = " + N(F) + " N.", steps: ["Constant speed means the resultant force is zero.", "Pull = friction = μmg.", mu + " × " + m * 10 + " = " + N(F) + " N."], trap: "A constant speed needs no resultant force, so the pull equals the friction, not zero." }; } }
  ];
                
  Q.gravity = [
    { gen: function (R, S) { var k = R.pick([2, 3, 4]);
        return { q: "The gravitational force between two masses is F. If the distance between their centres is multiplied by " + k + ", the force becomes", correct: "F/" + k * k,
          wrong: S.distract("F/" + k * k, ["F/" + k, k + "F", k * k + "F", "F/" + (k * k * k)]),
          explanation: "The force is inversely proportional to r². With the distance multiplied by " + k + ", the force is divided by " + k + "² = " + k * k + ".", steps: ["F ∝ 1/r².", "New distance = " + k + "r.", "New force = F ÷ " + k * k + "."], trap: "It is an inverse square law. Do not divide by " + k + " only." }; } },
    { gen: function (R, S) { var h = R.pick([1, 2, 3]), g = 10 / ((h + 1) * (h + 1));
        return { q: "Taking g = 10 m/s² at the surface of the Earth, find the acceleration due to gravity at a height equal to " + (h === 1 ? "the radius" : h + " times the radius") + " of the Earth above the surface.", correct: N(g) + " m/s²",
          wrong: S.distract(N(g) + " m/s²", [N(10 / (h + 1)) + " m/s²", N(10 / (h * h)) + " m/s²", N(10 * (h + 1) * (h + 1)) + " m/s²", N(10 / (h + 2)) + " m/s²"]),
          explanation: "The distance from the centre is " + (h + 1) + "R, so g falls by a factor of " + (h + 1) + "² = " + (h + 1) * (h + 1) + ". g = 10 ÷ " + (h + 1) * (h + 1) + " = " + N(g) + " m/s².", steps: ["Distance from the centre = R + " + h + "R = " + (h + 1) + "R.", "g is proportional to 1/r², so divide by " + (h + 1) * (h + 1) + ".", "g = " + N(g) + " m/s²."], trap: "Height above the surface is not the distance from the centre. Add the radius of the Earth." }; } },
    { gen: function (R, S) { var m = R.pick([20, 50, 80]), g = R.pick([1.6, 3.7, 4, 25]), W = m * g;
        return { q: "On a certain planet g = " + g + " m/s². Find the weight on the planet of an astronaut whose mass is " + m + " kg.", correct: N(W) + " N",
          wrong: S.distract(N(W) + " N", [m * 10 + " N", N(m / g) + " N", N(g / m) + " N", N(W / 10) + " N"]),
          explanation: "Weight = mg = " + m + " × " + g + " = " + N(W) + " N. The mass is still " + m + " kg.", steps: ["Use W = mg with the local value of g.", m + " × " + g + " = " + N(W) + " N."], trap: "Use the g of the planet in question, not the Earth value of 10." }; } },
    { gen: function (R, S) { var t = R.pick([[4.5e5, 3000], [1.25e6, 5000], [5e6, 10000], [2e7, 20000]]), Rr = t[0], v = t[1];
        return { q: "A planet has a radius of " + sci(S, Rr, "m") + " and an acceleration due to gravity of 10 m/s² at its surface. Find the escape velocity from the planet.", correct: S.comma(v) + " m/s",
          wrong: S.distract(S.comma(v) + " m/s", [S.comma(v / 1.414) + " m/s", S.comma(v * 1.414) + " m/s", S.comma(v * v / 10000) + " m/s", S.comma(v / 2) + " m/s"]),
          explanation: "v = √(2gR) = √(2 × 10 × " + sci(S, Rr) + ") = √" + S.comma(2 * 10 * Rr) + " = " + S.comma(v) + " m/s.", steps: ["Use v = √(2gR).", "2gR = 20 × " + S.comma(Rr) + " = " + S.comma(20 * Rr) + ".", "v = √" + S.comma(20 * Rr) + " = " + S.comma(v) + " m/s."], trap: "Do not forget the 2 inside the square root, and take the root at the end." }; } },
    ps("The escape velocity from the Earth for a body projected from its surface", "does not depend on the mass of the body", "is larger for a heavier body", "is smaller for a heavier body", "depends on the direction only",
      "v = √(2gR) contains only the properties of the planet, so it is the same for any body of any mass.", "Heavier bodies need more energy but not more speed.", null),
    ps("A parking orbit is an orbit in which a satellite", "has a period of 24 hours and stays above the same point on the equator", "has a period of 90 minutes", "passes over both poles", "moves in the opposite direction to the Earth’s spin",
      "A satellite in a parking orbit goes round once in 24 hours in the same direction as the Earth’s spin, so it appears fixed above one point of the equator.", "Communication satellites use this orbit.", null),
    ps("Astronauts in an orbiting spacecraft feel weightless because", "they and the spacecraft are falling freely together", "there is no gravity at that height", "they are outside the Earth’s atmosphere", "the spacecraft is moving too fast",
      "Gravity still acts, but the astronaut and the spacecraft fall at the same rate, so no contact force is felt.", "Gravity at the height of a low orbit is still about 90% of its surface value.", null),
    ps("Which of the following is a non conservative force?", "Friction", "Gravitational force", "Electrostatic force", "The force of a perfect spring",
      "The work done by friction depends on the path taken, so friction is non conservative. Gravity, electric force and spring force are conservative.", "In a conservative field the work done does not depend on the path.", null),
    ps("The unit of the universal gravitational constant G is", "N m² kg⁻²", "N kg² m⁻²", "N m kg⁻¹", "kg m s⁻²",
      "From F = Gm₁m₂/r², G = Fr²/(m₁m₂), so its unit is N m² kg⁻².", "Rearrange the formula and put in the units.", null),
    ps("The value of g at the equator compared with its value at the poles is", "slightly smaller", "slightly larger", "exactly the same", "zero",
      "The Earth bulges at the equator, so the surface there is further from the centre, and the Earth’s spin also reduces the apparent g. So g is slightly smaller at the equator.", "g is greatest at the poles.", null),
    ps("The gravitational potential at a point in the field of the Earth is", "negative, and zero at infinity", "positive, and zero at the surface", "always zero", "positive everywhere",
      "Gravitational potential is V = −GM/r. It is negative at every finite distance and rises to zero at infinity.", "The minus sign shows that gravity is attractive.", null, "uni")
  ];

  Q.elasticity = [
    { gen: function (R, S) { var k = R.pick([100, 200, 400]), F = R.pick([20, 40, 80]), e = F / k;
        return { q: "A spring has a force constant of " + k + " N/m. Find its extension when a force of " + F + " N is applied, assuming it obeys Hooke’s law.", correct: N(e) + " m",
          wrong: S.distract(N(e) + " m", [N(k / F) + " m", N(e * 2) + " m", N(e / 2) + " m", N(e * 10) + " m"]),
          explanation: "F = ke, so e = F ÷ k = " + F + " ÷ " + k + " = " + N(e) + " m.", steps: ["Rearrange F = ke to e = F ÷ k.", "e = " + F + " ÷ " + k + " = " + N(e) + " m."], trap: "A stiffer spring stretches less, so k divides the force." }; } },
    { gen: function (R, S) { var t = R.pick([[10, 0.05, 200], [20, 0.04, 500], [6, 0.03, 200], [12, 0.06, 200], [8, 0.02, 400]]), F = t[0], e = t[1], k = t[2];
        return { q: "A force of " + F + " N stretches a spring by " + e + " m. Find the force constant of the spring.", correct: k + " N/m",
          wrong: S.distract(k + " N/m", [N(F * e) + " N/m", N(k / 2) + " N/m", N(k * 2) + " N/m", N(k * 10) + " N/m"]),
          explanation: "k = F ÷ e = " + F + " ÷ " + e + " = " + k + " N/m.", steps: ["k = F ÷ e.", F + " ÷ " + e + " = " + k + " N/m."], trap: "Use the extension in metres. If it is given in centimetres, convert first." }; } },
    { gen: function (R, S) { var F = R.pick([100, 200, 400]), A = R.pick([2, 4, 5]), s = F / (A * 1e-6);
        return { q: "A force of " + F + " N is applied to a wire of cross sectional area " + A + " mm². Find the stress in the wire.", correct: sci(S, s, "Pa"),
          wrong: S.distract(sci(S, s, "Pa"), [sci(S, s / 1000, "Pa"), sci(S, s * 1000, "Pa"), sci(S, F * A, "Pa"), sci(S, F / A, "Pa")]),
          explanation: "A = " + A + " mm² = " + A + " × 10⁻⁶ m². Stress = F ÷ A = " + F + " ÷ (" + A + " × 10⁻⁶) = " + sci(S, s, "Pa") + ".", steps: ["Change the area: 1 mm² = 10⁻⁶ m², so A = " + A + " × 10⁻⁶ m².", "Stress = force ÷ area.", "Stress = " + sci(S, s, "Pa") + "."], trap: "Convert mm² to m² using 10⁻⁶, not 10⁻³." }; } },
    { gen: function (R, S) { var F = R.pick([50, 100, 200]), L = R.pick([1, 2, 3]), Y = F * L * 5e8;
        return { q: "A wire of length " + L + " m and cross sectional area 2 × 10⁻⁶ m² is stretched by " + F + " N and extends by 1 × 10⁻³ m. Find Young’s modulus of the wire.", correct: sci(S, Y, "Pa"),
          wrong: S.distract(sci(S, Y, "Pa"), [sci(S, Y / 1e3, "Pa"), sci(S, Y * 4, "Pa"), sci(S, Y / 4, "Pa"), sci(S, Y * 1e3, "Pa")]),
          explanation: "Y = FL ÷ (Ae) = (" + F + " × " + L + ") ÷ (2 × 10⁻⁶ × 10⁻³) = " + F * L + " ÷ (2 × 10⁻⁹) = " + sci(S, Y, "Pa") + ".", steps: ["Stress = " + F + " ÷ (2 × 10⁻⁶) = " + sci(S, F / 2e-6) + " Pa.", "Strain = 10⁻³ ÷ " + L + " = " + sci(S, 1e-3 / L) + ".", "Y = stress ÷ strain = " + sci(S, Y, "Pa") + "."], trap: "Strain is the extension divided by the original length. Do not use the extension on its own." }; } },
    { gen: function (R, S) { var k = R.pick([100, 200, 400]), e = R.pick([0.02, 0.05, 0.1]), W = k * e * e / 2;
        return { q: "How much energy is stored in a spring of force constant " + k + " N/m when it is stretched by " + e + " m?", correct: N(W) + " J",
          wrong: S.distract(N(W) + " J", [N(k * e * e) + " J", N(k * e) + " J", N(k * e / 2) + " J", N(W * 2 * e) + " J"]),
          explanation: "Energy = ½ke² = ½ × " + k + " × " + N(e * e) + " = " + N(W) + " J.", steps: ["Use W = ½ke².", "e² = " + N(e * e) + ".", "W = ½ × " + k + " × " + N(e * e) + " = " + N(W) + " J."], trap: "Do not leave out the half, and square the extension." }; } },
    { gen: function (R, S) { var F = R.pick([10, 20, 40]), e = R.pick([0.02, 0.05]), W = F * e / 2;
        return { q: "A spring is stretched by " + e + " m by a force that rises steadily from zero to " + F + " N. Find the work done.", correct: N(W) + " J",
          wrong: S.distract(N(W) + " J", [N(F * e) + " J", N(F / e) + " J", N(W * 2 * F) + " J", N(W / 2) + " J"]),
          explanation: "The average force is ½ × " + F + " N, so the work done = ½Fe = ½ × " + F + " × " + e + " = " + N(W) + " J. This is the area of the triangle under the force extension graph.", steps: ["The force grows from 0 to " + F + " N, so the average force is " + F / 2 + " N.", "Work = average force × distance = " + F / 2 + " × " + e + " = " + N(W) + " J."], trap: "The force is not constant. Multiplying the final force by the extension gives double the work." }; } },
    ps("The elastic limit of a material is the", "greatest stress up to which it returns to its original length when the load is removed", "stress at which it breaks", "stress at which it stretches fastest", "smallest stress that stretches it",
      "Within the elastic limit a material returns to its original size. Past it, the stretching is permanent.", "Breaking point is a different, larger, stress.", null),
    ps("On a graph of force against extension for a spring, the area under the graph up to a given extension represents", "the work done in stretching the spring", "the force constant", "Young’s modulus", "the elastic limit",
      "The area under a force extension graph is the work done. The gradient gives the force constant.", "Remember: gradient is k, area is energy.", 
      [["The gradient of the straight part of a force extension graph gives", "the force constant", "the work done", "the extension", "Young’s modulus", "Gradient = force ÷ extension, which is the force constant k."]]),
    { gen: function (R, S) { var k = R.pick([100, 200, 300, 400]);
        return { q: "Two identical springs, each of force constant " + k + " N/m, are connected side by side (in parallel) to support a load. The force constant of the combination is", correct: 2 * k + " N/m",
          wrong: S.distract(2 * k + " N/m", [k / 2 + " N/m", k + " N/m", 4 * k + " N/m", k * k + " N/m"]),
          explanation: "Springs in parallel share the load, so their constants add: k + k = " + 2 * k + " N/m. In series the constant would be " + k / 2 + " N/m.", steps: ["In parallel, k = k₁ + k₂.", k + " + " + k + " = " + 2 * k + " N/m."], trap: "Parallel adds and gives a stiffer combination. Series gives a softer one." }; } },
    ps("The unit of Young’s modulus is the", "pascal", "newton", "metre", "joule",
      "Young’s modulus is stress divided by strain. Strain has no unit, so the unit is that of stress, which is N/m² or pascal.", "Strain is a ratio of two lengths and has no unit.", null),
    ps("Steel has a larger Young’s modulus than rubber. This means that, for the same stress,", "steel stretches less than rubber", "steel stretches more than rubber", "both stretch the same amount", "steel breaks first",
      "A larger Young’s modulus means a larger stress is needed for the same strain, so steel stretches less.", "Stiff does not mean weak. Rubber is easy to stretch but steel is stiff.", null),
    ps("A wire is stretched beyond its elastic limit and the load is then removed. The wire will", "remain permanently longer than its original length", "return exactly to its original length", "become shorter than its original length", "break at once",
      "Beyond the elastic limit the deformation is permanent. The wire stays longer than at first.", "The wire has not necessarily broken. It has just lost its elasticity.", null)
  ];

  Q.machines = [
    { gen: function (R, S) { var t = R.pick([[200, 50, 4], [400, 100, 4], [600, 120, 5], [300, 60, 5]]), L = t[0], E = t[1], m = t[2];
        return { q: "A machine lifts a load of " + L + " N with an effort of " + E + " N. Find its mechanical advantage.", correct: String(m),
          wrong: S.distract(String(m), [N(E / L), N(L - E), N(m * 2), N(m + 1)]),
          explanation: "M.A. = load ÷ effort = " + L + " ÷ " + E + " = " + m + ".", steps: ["M.A. = load ÷ effort.", L + " ÷ " + E + " = " + m + "."], trap: "Mechanical advantage is a pure number. Divide the load by the effort, not the other way round." }; } },
    { gen: function (R, S) { var t = R.pick([[4, 5], [3, 4], [6, 8], [2.5, 4]]), ma = t[0], vr = t[1], eff = ma / vr * 100;
        return { q: "A machine has a mechanical advantage of " + ma + " and a velocity ratio of " + vr + ". Find its efficiency.", correct: N(eff) + "%",
          wrong: S.distract(N(eff) + "%", [N(vr / ma * 100) + "%", N(100 - eff) + "%", N(ma * 10) + "%", N(eff / 2) + "%"]),
          explanation: "Efficiency = (M.A. ÷ V.R.) × 100 = (" + ma + " ÷ " + vr + ") × 100 = " + N(eff) + "%.", steps: ["Divide M.A. by V.R.: " + ma + " ÷ " + vr + " = " + N(ma / vr) + ".", "Multiply by 100 to get " + N(eff) + "%."], trap: "Efficiency cannot exceed 100%. If your answer does, you have divided the wrong way round." }; } },
    { gen: function (R, S) { var n = R.pick([2, 3, 4, 5, 6]);
        return { q: "A block and tackle has " + n + " strands of rope supporting the lower pulley block. Its velocity ratio is", correct: String(n),
          wrong: S.distract(String(n), [String(n - 1), String(n + 1), String(n * 2), String(n * n)]),
          explanation: "The velocity ratio of a pulley system equals the number of strands of rope that support the load, here " + n + ".", steps: ["Count the supporting strands.", "V.R. = " + n + "."], trap: "Count only the strands that act on the moving block, not every pulley in the system." }; } },
    { gen: function (R, S) { var t = R.pick([[5, 1], [6, 2], [10, 2], [4, 1], [9, 3]]), l = t[0], h = t[1], v = l / h;
        return { q: "An inclined plane is " + l + " m long and rises through a height of " + h + " m. What is its velocity ratio?", correct: String(v),
          wrong: S.distract(String(v), [N(h / l), String(l + h), String(l * h), N(l - h)]),
          explanation: "V.R. = distance moved by the effort ÷ distance moved by the load = length of slope ÷ height = " + l + " ÷ " + h + " = " + v + ".", steps: ["The effort moves along the slope: " + l + " m.", "The load rises " + h + " m.", "V.R. = " + l + " ÷ " + h + " = " + v + "."], trap: "Put the slope length on top and the height below." }; } },
    { gen: function (R, S) { var Rw = R.pick([0.2, 0.4, 0.6]), r = R.pick([0.05, 0.1]), v = Rw / r;
        return { q: "A wheel and axle has a wheel of radius " + Rw + " m and an axle of radius " + r + " m. Find its velocity ratio.", correct: N(v),
          wrong: S.distract(N(v), [N(r / Rw), N(v / 2), N(v * 2), N(v + 1)]),
          explanation: "V.R. = radius of wheel ÷ radius of axle = " + Rw + " ÷ " + r + " = " + N(v) + ".", steps: ["V.R. = R ÷ r.", Rw + " ÷ " + r + " = " + N(v) + "."], trap: "The big radius is on top, so the V.R. is greater than 1." }; } },
    { gen: function (R, S) { var t = R.pick([[5, 80, 600, 150], [4, 75, 600, 200], [8, 50, 400, 100], [5, 60, 300, 100]]), vr = t[0], e = t[1], L = t[2], E = t[3], ma = vr * e / 100;
        return { q: "A machine has a velocity ratio of " + vr + " and an efficiency of " + e + "%. What effort is needed to lift a load of " + L + " N?", correct: E + " N",
          wrong: S.distract(E + " N", [N(L / vr) + " N", N(L / 2) + " N", N(E * 2) + " N", N(E / 2) + " N"]),
          explanation: "M.A. = V.R. × efficiency ÷ 100 = " + vr + " × " + e + " ÷ 100 = " + ma + ". Effort = load ÷ M.A. = " + L + " ÷ " + ma + " = " + E + " N.", steps: ["Find the M.A.: " + vr + " × " + e / 100 + " = " + ma + ".", "Effort = load ÷ M.A.", L + " ÷ " + ma + " = " + E + " N."], trap: "The real effort is larger than load divided by V.R., because the machine is not perfectly efficient." }; } },
    { gen: function (R, S) { var t = R.pick([[100, 4, 320, 1, 80], [50, 6, 180, 1, 60], [200, 3, 480, 1, 80], [40, 5, 120, 1, 60]]), E = t[0], de = t[1], L = t[2], dl = t[3], eff = t[4];
        return { q: "An effort of " + E + " N moves through " + de + " m and raises a load of " + L + " N through " + dl + " m. Find the efficiency of the machine.", correct: eff + "%",
          wrong: S.distract(eff + "%", [N(E * de / (L * dl) * 100) + "%", N(L / E * 100) + "%", N(eff / 2) + "%", N(100 - eff) + "%"]),
          explanation: "Work output = " + L + " × " + dl + " = " + L * dl + " J. Work input = " + E + " × " + de + " = " + E * de + " J. Efficiency = " + L * dl + " ÷ " + E * de + " × 100 = " + eff + "%.", steps: ["Work output = load × distance = " + L * dl + " J.", "Work input = effort × distance = " + E * de + " J.", "Efficiency = output ÷ input × 100 = " + eff + "%."], trap: "Put the output on top. Putting the input on top gives a value above 100%." }; } },
    ps("The efficiency of a real machine is always less than 100% mainly because", "some work is done against friction and in moving parts of the machine", "the load is too heavy", "the effort is too small", "the velocity ratio is too large",
      "Part of the work input is wasted as heat against friction and in lifting the moving parts, so the work output is always less than the work input.", "Energy is not destroyed. It is converted to heat and is no longer useful.",
      [["A machine has an efficiency of 100% only if", "there is no friction and the moving parts have no weight", "the load is zero", "the effort is large", "it has a pulley", "That would be an ideal machine, where M.A. = V.R."]]),
    ps("A wheelbarrow is an example of a lever of the", "second class", "first class", "third class", "fourth class",
      "In a wheelbarrow the load is between the pivot (the wheel) and the effort (the handles), which is a second class lever.", "First class: pivot in the middle. Second: load in the middle. Third: effort in the middle.",
      [["A pair of scissors is an example of a lever of the", "first class", "second class", "third class", "fourth class", "The pivot lies between the effort and the load, which is a first class lever."]]),
    ps("The human forearm lifting a weight in the hand is an example of a lever of the", "third class", "first class", "second class", "none of these classes",
      "The muscle (the effort) acts between the elbow (the pivot) and the weight (the load). That is a third class lever, with an M.A. less than 1.", "A third class lever gives up force to gain speed and range.", null),
    ps("A screw jack with a smaller pitch has", "a larger velocity ratio", "a smaller velocity ratio", "the same velocity ratio", "no velocity ratio",
      "For a screw jack V.R. = 2πR ÷ p, so a smaller pitch p gives a larger V.R. It lifts bigger loads with a smaller effort, but needs more turns.", "Pitch is on the bottom of the fraction.", null),
    ps("A simple machine can", "change the size or direction of a force, but cannot give out more work than it takes in", "give out more work than it takes in", "create energy", "have an efficiency above 100%",
      "A machine makes work easier, but the work output can never exceed the work input, because energy is conserved.", "A machine trades force for distance. It does not give extra work.", null)
  ];

  // ======================= BATCH C: PRESSURE, MATTER, TEMPERATURE, LATENT HEAT, VAPOURS, GAS LAWS, HEAT TRANSFER =======================
  Q.pressure = [
    { gen: function (R, S) { var F = R.pick([100, 300, 600]), A = R.pick([0.2, 0.5, 2]), P = F / A;
        return { q: "A force of " + F + " N acts normally on an area of " + A + " m². Find the pressure on the surface.", correct: S.comma(P) + " Pa",
          wrong: S.distract(S.comma(P) + " Pa", [S.comma(F * A) + " Pa", S.comma(F + A) + " Pa", S.comma(A / F * 1000) + " Pa", S.comma(P * 10) + " Pa"]),
          explanation: "P = F ÷ A = " + F + " ÷ " + A + " = " + S.comma(P) + " Pa.", steps: ["Use P = F ÷ A.", F + " ÷ " + A + " = " + S.comma(P) + " Pa."], trap: "Pressure is force divided by area. A smaller area gives a larger pressure." }; } },
    { gen: function (R, S) { var h = R.pick([2, 5, 10, 20]), P = 1000 * 10 * h;
        return { q: "Find the pressure due to the water at the bottom of a tank " + h + " m deep. (Density of water = 1000 kg/m³, g = 10 m/s²)", correct: S.comma(P) + " Pa",
          wrong: S.distract(S.comma(P) + " Pa", [S.comma(P / 10) + " Pa", S.comma(P * 10) + " Pa", S.comma(1000 * h) + " Pa", S.comma(P + 100000) + " Pa"]),
          explanation: "P = ρgh = 1000 × 10 × " + h + " = " + S.comma(P) + " Pa.", steps: ["Use P = ρgh.", "1000 × 10 = 10 000, then × " + h + " = " + S.comma(P) + " Pa."], trap: "This is the pressure of the water only. Atmospheric pressure is not included unless the question asks for the total." }; } },
    { gen: function (R, S) { var h = R.pick([5, 10, 20]), P = 100000 + 10000 * h;
        return { q: "A diver is at a depth of " + h + " m in a lake. Find the total pressure on him. (Atmospheric pressure = 1.0 × 10⁵ Pa, density of water = 1000 kg/m³, g = 10 m/s².)", correct: S.comma(P) + " Pa",
          wrong: S.distract(S.comma(P) + " Pa", [S.comma(10000 * h) + " Pa", S.comma(100000 * h) + " Pa", S.comma(P - 20000) + " Pa", S.comma(P + 100000) + " Pa"]),
          explanation: "Pressure due to water = ρgh = 1000 × 10 × " + h + " = " + S.comma(10000 * h) + " Pa. Total = atmospheric + water = 100 000 + " + S.comma(10000 * h) + " = " + S.comma(P) + " Pa.", steps: ["Water pressure = ρgh = " + S.comma(10000 * h) + " Pa.", "Add atmospheric pressure of 100 000 Pa.", "Total = " + S.comma(P) + " Pa."], trap: "A diver feels the air above the lake as well as the water." }; } },
    { gen: function (R, S) { var a = R.pick([2, 5, 10]), k = R.pick([10, 20, 40]), F = R.pick([20, 50, 100]), L = F * k;
        return { q: "In a hydraulic press the small piston has an area of " + a + " cm² and the large piston has an area of " + a * k + " cm². A force of " + F + " N is applied to the small piston. Find the force exerted by the large piston.", correct: S.comma(L) + " N",
          wrong: S.distract(S.comma(L) + " N", [S.comma(F / k) + " N", S.comma(F + k) + " N", S.comma(F * a) + " N", S.comma(L * 10) + " N"]),
          explanation: "The pressure is the same: F₂ = F₁ × A₂ ÷ A₁ = " + F + " × " + a * k + " ÷ " + a + " = " + F + " × " + k + " = " + S.comma(L) + " N.", steps: ["The pressure is transmitted equally.", "Area ratio = " + a * k + " ÷ " + a + " = " + k + ".", "F₂ = " + F + " × " + k + " = " + S.comma(L) + " N."], trap: "The larger piston gets the larger force, in proportion to its area." }; } },
    { gen: function (R, S) { var V = R.pick([0.001, 0.002, 0.005]), U = 1000 * V * 10;
        return { q: "A block of volume " + V + " m³ is completely submerged in water. Find the upthrust on it. (Density of water = 1000 kg/m³, g = 10 m/s².)", correct: N(U) + " N",
          wrong: S.distract(N(U) + " N", [N(U * 10) + " N", N(U / 10) + " N", N(1000 * V) + " N", N(U * 2) + " N"]),
          explanation: "The upthrust equals the weight of water displaced: ρVg = 1000 × " + V + " × 10 = " + N(U) + " N.", steps: ["The volume of water displaced = " + V + " m³.", "Its mass = 1000 × " + V + " = " + N(1000 * V) + " kg.", "Weight = " + N(1000 * V) + " × 10 = " + N(U) + " N."], trap: "Convert the mass to weight by multiplying by g." }; } },
    { gen: function (R, S) { var t = R.pick([[20, 5], [30, 8], [50, 12], [40, 10]]), W = t[0], U = t[1], A = W - U;
        return { q: "A stone weighs " + W + " N in air and is then lowered into water, where the upthrust on it is " + U + " N. Find its apparent weight in the water.", correct: A + " N",
          wrong: S.distract(A + " N", [(W + U) + " N", U + " N", W + " N", N(W * U) + " N"]),
          explanation: "Apparent weight = true weight − upthrust = " + W + " − " + U + " = " + A + " N.", steps: ["The upthrust acts upward and reduces the pull on the string.", W + " − " + U + " = " + A + " N."], trap: "The apparent weight is smaller in the liquid, not larger." }; } },
    { gen: function (R, S) { var t = R.pick([[60, 40, 3], [90, 60, 3], [100, 75, 4], [48, 32, 3]]), m = t[0], w = t[1], d = t[2];
        return { q: "A solid has a mass of " + m + " g in air and an apparent mass of " + w + " g when fully immersed in water. Find its relative density.", correct: String(d),
          wrong: S.distract(String(d), [N(m / w), N(w / m), N(m - w), N(m * w / 100)]),
          explanation: "Relative density = mass in air ÷ loss in mass in water = " + m + " ÷ (" + m + " − " + w + ") = " + m + " ÷ " + (m - w) + " = " + d + ".", steps: ["Loss in mass in water = " + m + " − " + w + " = " + (m - w) + " g.", "R.D. = " + m + " ÷ " + (m - w) + " = " + d + "."], trap: "Divide by the loss in mass, not by the mass in water." }; } },
    { gen: function (R, S) { var d = R.pick([500, 600, 800, 900]), p = d / 10;
        return { q: "A block of wood of density " + d + " kg/m³ floats in water of density 1000 kg/m³. What percentage of its volume is below the surface?", correct: p + "%",
          wrong: S.distract(p + "%", [(100 - p) + "%", N(1000 / d) + "%", d + "%", N(p / 2) + "%"]),
          explanation: "Fraction submerged = density of block ÷ density of water = " + d + " ÷ 1000 = " + d / 1000 + ", which is " + p + "%.", steps: ["The block displaces its own weight of water.", "Fraction submerged = " + d + " ÷ 1000 = " + d / 1000 + ".", "As a percentage: " + p + "%."], trap: "A denser block sinks deeper. The fraction above the surface is the remainder." }; } },
    ps("A floating body displaces a weight of liquid that is", "equal to its own weight", "greater than its own weight", "less than its own weight", "equal to its volume",
      "By the law of flotation, a floating body displaces a weight of fluid equal to its own weight, so the upthrust balances the weight.", "A body that sinks displaces only its own volume, and the weight of that fluid is less than its own weight.", null),
    ps("The height of mercury in a simple barometer is 760 mm. If the tube is tilted, the vertical height of the mercury column", "remains 760 mm", "increases above 760 mm", "decreases below 760 mm", "becomes zero",
      "The vertical height depends on atmospheric pressure only. Tilting the tube makes the column longer along the tube but the vertical height stays the same.", "Neither the width of the tube nor its tilt changes the vertical height.",
      [["Which of these does NOT change the vertical height of mercury in a barometer?", "Using a tube of larger width", "Taking the barometer up a mountain", "A change in atmospheric pressure", "Using water instead of mercury", "The vertical height depends on pressure and liquid density, not on the width of the tube."]]),
    ps("Pascal’s principle states that pressure applied to an enclosed liquid is", "transmitted equally to every part of the liquid", "transmitted only in the direction of the force", "reduced as it spreads", "greatest at the surface",
      "Pressure applied to an enclosed fluid is passed on equally and without loss to every part of the fluid and the walls of the container.", "This is the basis of the hydraulic jack and car brakes.", null),
    ps("The atmospheric pressure at the top of a mountain is lower than at its foot because", "there is less air above the mountain top", "the air is hotter on the mountain top", "the mountain attracts the air", "gravity is greater at the foot",
      "Pressure is due to the weight of the air above. Higher up there is less air above, so the pressure is lower. This is why a barometer can be used as an altimeter.", "Pressure falls with height.", null)
  ];

    Q.matter = [
    ps("The random zigzag movement of smoke particles in air, seen under a microscope, is evidence that", "air molecules are in constant random motion", "smoke particles have a large charge", "the air is a solid", "smoke particles attract each other",
      "Brownian motion is caused by uneven bombardment of the smoke particles by fast moving air molecules, which shows the molecules are in constant random motion.", "Brownian motion is not caused by air currents or by the smoke particles themselves moving on their own.",
      [["Brownian motion provides evidence for", "the continuous random movement of molecules", "the existence of atoms with charge", "the expansion of gases", "the elasticity of solids", "The visible particles are knocked about by invisible molecules that move randomly."]]),
    ps("Diffusion occurs most rapidly in", "gases", "liquids", "solids", "all states equally",
      "The molecules of a gas are far apart and move fastest, so gases mix quickest. Liquids are slower and solids slowest.", "Think of how quickly the smell of cooking spreads compared with a dye spreading in water.", null),
    ps("Surface tension in a liquid is caused by", "cohesive forces between the molecules", "adhesive forces between the liquid and air", "gravity acting on the surface", "the pressure of the atmosphere",
      "A molecule at the surface is pulled inward by the molecules below it. The cohesive forces make the surface behave like a stretched skin.", "Cohesion is between molecules of the same kind. Adhesion is between different substances.", null),
    ps("Adding detergent to water", "reduces its surface tension", "increases its surface tension", "has no effect on surface tension", "makes water denser",
      "Detergents lower the surface tension of water, which helps it to spread and wet fabrics. Heating a liquid also lowers its surface tension.", "A needle that floats on clean water sinks when a drop of soap is added.", null),
    ps("In a narrow glass tube, water rises while mercury is depressed. This is because", "water wets glass, adhesion exceeding cohesion, while mercury does not", "mercury is denser than water", "water has a higher boiling point", "mercury has a lower surface tension",
      "For water the adhesion to glass is greater than the cohesion in water. For mercury the cohesion is greater than the adhesion to glass.", "Capillary rise depends on adhesion, cohesion and the angle of contact.",
      [["Capillary rise of a liquid in a narrow tube is greatest when the", "tube is narrow and the liquid wets the tube", "tube is wide and the liquid wets the tube", "liquid does not wet the tube", "liquid is very dense and the tube is wide", "The rise is greater for a narrower tube, and only liquids that wet the tube rise."]]),
    ps("The angle of contact between pure water and clean glass is", "less than 90°", "greater than 90°", "exactly 90°", "exactly 180°",
      "Water wets glass, so its surface curves up the wall at an acute angle. For mercury and glass the angle is greater than 90°.", "A small angle of contact means the liquid spreads easily and wets the surface.", null),
    ps("Rain drops and dew drops are nearly spherical because", "surface tension makes the surface area as small as possible", "gravity pulls them into spheres", "air pressure squeezes them", "their density is uniform",
      "A sphere has the smallest surface area for a given volume. Surface tension pulls the surface into the smallest area, which is a sphere.", "The tension in the surface is the cause. Gravity makes large drops flatten.", null),
    ps("Which of the following is NOT an assumption of the kinetic theory of gases?", "The molecules attract one another strongly at all times", "The molecules are in constant random motion", "The collisions between the molecules are perfectly elastic", "The size of a molecule is very small compared with the distance between molecules",
      "In an ideal gas the molecules exert no forces on each other except when they collide. A strong attraction at all times is not an assumption.", "Look for the option that contradicts the model of an ideal gas.", null),
    ps("According to kinetic theory, the pressure of a gas on the walls of its container is due to", "the continual collisions of the molecules with the walls", "the weight of the gas", "the attraction between the molecules", "the heat of the gas",
      "Each collision gives the wall a small push. Billions of collisions per second together give a steady force per unit area, which is the pressure.", "More collisions or harder collisions mean a higher pressure.", null),
    ps("When a liquid is heated, its surface tension", "decreases", "increases", "stays the same", "doubles for each 10 °C rise",
      "The cohesive forces weaken as the molecules move faster, so the surface tension falls as temperature rises.", "Hot water spreads and cleans better than cold water for this reason.", null),
    { gen: function (R, S) { var g = R.pick([0.025, 0.07, 0.072]), L = R.pick([0.02, 0.05, 0.1]), F = g * L;
        return { q: "A liquid has a surface tension of " + g + " N/m. Find the force acting along a line " + L + " m long on its surface.", correct: N(F, 4) + " N",
          wrong: S.distract(N(F, 4) + " N", [N(g / L, 4) + " N", N(F * 10, 4) + " N", N(F / 10, 4) + " N", N(g + L, 4) + " N"]),
          explanation: "F = γL = " + g + " × " + L + " = " + N(F, 4) + " N.", steps: ["Surface tension is force per unit length, so F = γL.", g + " × " + L + " = " + N(F, 4) + " N."], trap: "Multiply the surface tension by the length. Do not divide." }; } }
  ];
  

  Q.temperature = [
    { gen: function (R, S) { var c = R.pick([27, 127, 227, 0]), K = c + 273;
        return { q: "Express a temperature of " + c + " °C on the Kelvin scale.", correct: K + " K",
          wrong: S.distract(K + " K", [N(c - 273) + " K", (c + 100) + " K", N(c * 9 / 5 + 32) + " K", (K + 100) + " K"]),
          explanation: "T = θ + 273 = " + c + " + 273 = " + K + " K.", steps: ["Add 273 to the Celsius temperature.", c + " + 273 = " + K + " K."], trap: "Add 273 to go from Celsius to Kelvin. Subtract to go back." }; } },
    { gen: function (R, S) { var c = R.pick([0, 20, 25, 40, 100]), F = c * 9 / 5 + 32;
        return { q: "Convert " + c + " °C to degrees Fahrenheit.", correct: F + " °F",
          wrong: S.distract(F + " °F", [N(c * 9 / 5) + " °F", N(c + 32) + " °F", N((c - 32) * 5 / 9) + " °F", N(c * 5 / 9 + 32) + " °F"]),
          explanation: "F = (9/5) × C + 32 = (9/5) × " + c + " + 32 = " + F + " °F.", steps: ["Multiply by 9/5: " + c * 9 / 5 + ".", "Add 32: " + F + " °F."], trap: "Multiply first, then add 32. Do not add 32 before multiplying." }; } },
    { gen: function (R, S) { var t = R.pick([[2, 22, 12], [4, 24, 10], [5, 25, 15], [3, 23, 7]]), l0 = t[0], l1 = t[1], l = t[2], th = (l - l0) / (l1 - l0) * 100;
        return { q: "The length of the mercury thread in a thermometer is " + l0 + " cm at the ice point and " + l1 + " cm at the steam point. Find the temperature when the length is " + l + " cm.", correct: N(th) + " °C",
          wrong: S.distract(N(th) + " °C", [N(l / l1 * 100) + " °C", N((l - l0) / l1 * 100) + " °C", N(l * 5) + " °C", N(100 - th) + " °C"]),
          explanation: "θ = (l − l₀) ÷ (l₁₀₀ − l₀) × 100 = (" + l + " − " + l0 + ") ÷ (" + l1 + " − " + l0 + ") × 100 = " + (l - l0) + " ÷ " + (l1 - l0) + " × 100 = " + N(th) + " °C.", steps: ["Rise above the ice point = " + l + " − " + l0 + " = " + (l - l0) + " cm.", "Fundamental interval = " + l1 + " − " + l0 + " = " + (l1 - l0) + " cm.", "θ = " + (l - l0) + " ÷ " + (l1 - l0) + " × 100 = " + N(th) + " °C."], trap: "Measure the length from the ice point, not from zero." }; } },
    { gen: function (R, S) { var a = R.pick([1.0e-5, 1.2e-5, 2.0e-5]), L = R.pick([10, 20, 50]), d = R.pick([20, 40, 50]), dL = a * L * d;
        return { q: "A metal rod of length " + L + " m has a linear expansivity of " + sci(S, a) + " per kelvin. Find its increase in length when its temperature rises by " + d + " K.", correct: N(Math.round(dL * 1e5) / 1e5, 4) + " m",
          wrong: S.distract(N(Math.round(dL * 1e5) / 1e5, 4) + " m", [N(dL * 10, 4) + " m", N(dL / 10, 4) + " m", N(dL * 2, 4) + " m", N(dL * 100, 4) + " m"]),
          explanation: "ΔL = αLΔθ = " + sci(S, a) + " × " + L + " × " + d + " = " + N(Math.round(dL * 1e5) / 1e5, 4) + " m.", steps: ["Use ΔL = αLΔθ.", sci(S, a) + " × " + L + " = " + sci(S, a * L) + ".", "Multiply by " + d + ": " + N(Math.round(dL * 1e5) / 1e5, 4) + " m."], trap: "Watch the power of ten when multiplying." }; } },
    { gen: function (R, S) { var a = R.pick([1.0e-5, 1.2e-5, 1.5e-5, 2.0e-5]), V = 3 * a;
        return { q: "The linear expansivity of a metal is " + sci(S, a) + " per kelvin. What is its approximate volume expansivity?", correct: sci(S, V, "per kelvin"),
          wrong: S.distract(sci(S, V, "per kelvin"), [sci(S, 2 * a, "per kelvin"), sci(S, a, "per kelvin"), sci(S, a / 3, "per kelvin"), sci(S, 9 * a, "per kelvin")]),
          explanation: "Volume expansivity ≈ 3 × linear expansivity = 3 × " + sci(S, a) + " = " + sci(S, V) + " per kelvin.", steps: ["Volume expansivity = 3α.", "3 × " + sci(S, a) + " = " + sci(S, V) + "."], trap: "Area expansivity is about 2α and volume expansivity is about 3α." }; } },
    ps("Water has its greatest density at", "4 °C", "0 °C", "100 °C", "−4 °C",
      "Water contracts when cooled to 4 °C and expands when cooled further, so its density is greatest at 4 °C.", "This anomalous behaviour keeps the bottom of a frozen lake at 4 °C.",
      [["The anomalous expansion of water means that between 0 °C and 4 °C, water", "contracts when heated", "expands when heated", "does not change in volume", "turns to steam", "In this range the volume decreases as the temperature rises."]]),
    ps("A bimetallic strip bends when heated because", "the two metals expand by different amounts", "the two metals have the same expansivity", "the strip loses heat", "one metal melts",
      "The metal with the larger expansivity lengthens more, so the strip curves with that metal on the outside of the bend.", "The strip bends towards the metal with the smaller expansivity.", null),
    ps("Gaps are left between the sections of a railway line in order to", "allow for expansion in hot weather", "allow for contraction in cold weather only", "reduce friction", "reduce noise",
      "The rails expand when hot. Without gaps they would buckle.", "Expansion in the hot season is the problem that gaps are designed for.", null),
    ps("A liquid is heated in a glass vessel. The real expansivity of the liquid is", "the apparent expansivity plus the expansivity of the vessel", "the apparent expansivity minus the expansivity of the vessel", "equal to the apparent expansivity", "twice the expansivity of the vessel",
      "The vessel expands too, so the observed rise only shows the apparent expansion. The real expansion is the sum of the two.", "Real is always larger than apparent.", null),
    ps("The property of a thermometer that is used to measure temperature, such as the length of a mercury thread, is called its", "thermometric property", "calibration", "fundamental interval", "sensitivity",
      "A thermometric property is a physical property that changes steadily with temperature.", "Calibration is the marking of the scale, not the property itself.", null),
    ps("A clinical thermometer has a narrow constriction in its tube so that", "the mercury stays in place after the thermometer is removed from the body", "the mercury expands faster", "it can read very high temperatures", "the glass does not break",
      "The constriction breaks the mercury thread when it cools, so the reading stays until the thermometer is shaken.", "A laboratory thermometer has no constriction.", null),
    ps("The lowest temperature possible, absolute zero, is", "−273 °C", "0 °C", "−100 °C", "273 °C",
      "Absolute zero is 0 K, which is −273 °C. It is the point where gas pressure and volume would fall to zero if the gas stayed ideal.", "No real body can be cooled to exactly absolute zero.", null)
  ];
                
 Q.latent = [
    { gen: function (R, S) { var mat = R.pick([["copper", 400], ["aluminium", 900], ["water", 4200], ["iron", 450]]), m = R.pick([0.5, 2, 5]), t1 = R.pick([20, 30]), d = R.pick([30, 50]), c = mat[1], Qh = m * c * d;
        return { q: "A " + m + " kg block of " + mat[0] + " is heated from " + t1 + " °C to " + (t1 + d) + " °C. The specific heat capacity of " + mat[0] + " is " + c + " J/(kg K). How much heat does it absorb?", correct: S.comma(Qh) + " J",
          wrong: S.distract(S.comma(Qh) + " J", [S.comma(m * c) + " J", S.comma(c * (t1 + d)) + " J", S.comma(Qh / 10) + " J", S.comma(Qh * 10) + " J", S.comma(m * (t1 + d)) + " J"]),
          explanation: "Q = mcΔθ = " + m + " × " + c + " × " + d + " = " + S.comma(Qh) + " J.", steps: ["The rise in temperature is " + (t1 + d) + " − " + t1 + " = " + d + " K.", "Q = mcΔθ = " + m + " × " + c + " × " + d + " = " + S.comma(Qh) + " J."], trap: "Use the temperature change, not the final temperature." }; } },
    { gen: function (R, S) { var t = R.pick([[200, 80, 300, 20], [100, 90, 400, 10], [300, 60, 200, 10], [500, 70, 500, 30]]), m1 = t[0], a = t[1], m2 = t[2], b = t[3], th = (m1 * a + m2 * b) / (m1 + m2);
        return { q: "A mass of " + m1 + " g of water at " + a + " °C is mixed with " + m2 + " g of water at " + b + " °C. Ignoring heat losses, find the final temperature of the mixture.", correct: N(th) + " °C",
          wrong: S.distract(N(th) + " °C", [N((a + b) / 2) + " °C", N(a - b) + " °C", N(a + b) + " °C", N(th + 10) + " °C"]),
          explanation: "Heat lost = heat gained: " + m1 + "(" + a + " − θ) = " + m2 + "(θ − " + b + "). So θ = (" + m1 + " × " + a + " + " + m2 + " × " + b + ") ÷ " + (m1 + m2) + " = " + N(th) + " °C.", steps: ["Heat lost by the hot water = heat gained by the cold water.", "Specific heat capacity cancels because both are water.", "θ = " + (m1 * a + m2 * b) + " ÷ " + (m1 + m2) + " = " + N(th) + " °C."], trap: "The mixture temperature lies nearer the one with more water, not exactly halfway unless the masses are equal." }; } },
    { gen: function (R, S) { var t = R.pick([[1000, 210, 1], [2000, 210, 2], [500, 420, 1], [1000, 84, 0.5]]), P = t[0], tt = t[1], m = t[2], d = P * tt / (m * 4200);
        return { q: "An electric heater of power " + S.comma(P) + " W is used for " + tt + " s to heat " + m + " kg of water. Ignoring losses, find the rise in temperature. (c = 4200 J/(kg K))", correct: N(d) + " K",
          wrong: S.distract(N(d) + " K", [N(d * 10) + " K", N(d / 10) + " K", N(d * 2) + " K", N(P * tt / 4200) + " K"]),
          explanation: "Heat supplied = Pt = " + S.comma(P) + " × " + tt + " = " + S.comma(P * tt) + " J. This equals mcΔθ, so Δθ = " + S.comma(P * tt) + " ÷ (" + m + " × 4200) = " + N(d) + " K.", steps: ["Energy from heater = P × t = " + S.comma(P * tt) + " J.", "mc = " + m + " × 4200 = " + S.comma(m * 4200) + " J/K.", "Δθ = " + S.comma(P * tt) + " ÷ " + S.comma(m * 4200) + " = " + N(d) + " K."], trap: "Do not forget to divide by the mass as well as by c." }; } },
    { gen: function (R, S) { var m = R.pick([0.2, 0.5, 2]), L = 336000, Qh = m * L;
        return { q: "Find the heat needed to melt " + m + " kg of ice at 0 °C. (Specific latent heat of fusion of ice = 3.36 × 10⁵ J/kg)", correct: S.comma(Qh) + " J",
          wrong: S.distract(S.comma(Qh) + " J", [S.comma(Qh / 10) + " J", S.comma(Qh * 10) + " J", S.comma(L / m) + " J", S.comma(m * 4200 * 80) + " J"]),
          explanation: "Q = mL = " + m + " × 336 000 = " + S.comma(Qh) + " J. The temperature stays at 0 °C while it melts.", steps: ["There is no change of temperature, so use Q = mL.", m + " × 336 000 = " + S.comma(Qh) + " J."], trap: "Do not use mcΔθ when the temperature does not change." }; } },
    { gen: function (R, S) { var m = R.pick([0.05, 0.1, 0.5]), L = 2260000, Qh = m * L;
        return { q: "How much heat is needed to change " + m + " kg of water at 100 °C into steam at 100 °C? (Specific latent heat of vaporisation = 2.26 × 10⁶ J/kg)", correct: S.comma(Qh) + " J",
          wrong: S.distract(S.comma(Qh) + " J", [S.comma(Qh / 10) + " J", S.comma(Qh * 10) + " J", S.comma(m * 4200 * 100) + " J", S.comma(L / m) + " J"]),
          explanation: "Q = mL = " + m + " × 2 260 000 = " + S.comma(Qh) + " J.", steps: ["The state changes at constant temperature, so Q = mL.", m + " × 2 260 000 = " + S.comma(Qh) + " J."], trap: "The latent heat of vaporisation is much larger than that of fusion." }; } },
    { gen: function (R, S) { var m = R.pick([0.1, 0.2, 0.5]), d = R.pick([10, 20]), Qh = m * (336000 + 4200 * d);
        return { q: "Ice at 0 °C of mass " + m + " kg is changed to water at " + d + " °C. Find the total heat needed. (Latent heat of fusion = 3.36 × 10⁵ J/kg, c of water = 4200 J/(kg K))", correct: S.comma(Qh) + " J",
          wrong: S.distract(S.comma(Qh) + " J", [S.comma(m * 336000) + " J", S.comma(m * 4200 * d) + " J", S.comma(Qh * 2) + " J", S.comma(m * 336000 * d) + " J"]),
          explanation: "First melt the ice: mL = " + m + " × 336 000 = " + S.comma(m * 336000) + " J. Then warm the water: mcΔθ = " + m + " × 4200 × " + d + " = " + S.comma(m * 4200 * d) + " J. The total is " + S.comma(Qh) + " J.", steps: ["Melting: mL = " + S.comma(m * 336000) + " J.", "Warming: mcΔθ = " + S.comma(m * 4200 * d) + " J.", "Add them: " + S.comma(Qh) + " J."], trap: "There are two stages, so both amounts of heat must be added." }; } },
    { gen: function (R, S) { var m = R.pick([0.5, 2, 3]), c = R.pick([400, 900, 450]), C = m * c;
        return { q: "A body has a mass of " + m + " kg and a specific heat capacity of " + c + " J/(kg K). What is its heat capacity?", correct: S.comma(C) + " J/K",
          wrong: S.distract(S.comma(C) + " J/K", [S.comma(c / m) + " J/K", S.comma(m + c) + " J/K", S.comma(C * 10) + " J/K", S.comma(c) + " J/K"]),
          explanation: "Heat capacity C = mc = " + m + " × " + c + " = " + S.comma(C) + " J/K.", steps: ["C = m × c.", m + " × " + c + " = " + S.comma(C) + " J/K."], trap: "Heat capacity is for the whole body. Specific heat capacity is per kilogram." }; } },
    ps("A pressure cooker cooks food faster because", "the higher pressure raises the boiling point of the water", "the higher pressure lowers the boiling point of water", "it uses less water", "the steam is cooler",
      "At a higher pressure the water boils at a temperature above 100 °C, so the food is cooked at a higher temperature.", "Boiling point rises with the external pressure.",
      [["Water boils at a lower temperature at the top of a mountain because", "the atmospheric pressure is lower", "the atmospheric pressure is higher", "the water is cooler", "the air is thinner and so colder", "Boiling occurs when the vapour pressure equals the external pressure, which is lower on the mountain."]]),
    ps("When salt is dissolved in water, the boiling point of the water", "is raised", "is lowered", "stays the same", "becomes 0 °C",
      "Dissolved substances raise the boiling point and lower the freezing point of a liquid.", "Salt is spread on icy roads because it lowers the freezing point of water.", null),
    ps("Increasing the pressure on ice", "lowers its melting point", "raises its melting point", "does not change its melting point", "turns it into steam",
      "Ice is unusual because it expands on freezing, so more pressure favours the liquid state and the melting point falls. This allows ice skates to glide.", "For most substances, higher pressure raises the melting point.", null),
    ps("The cooling curve of liquid wax shows a horizontal section while the wax solidifies. This is because", "latent heat is given out as the wax changes state", "the wax stops losing heat", "the temperature of the room rises", "the wax has a very high specific heat capacity",
      "During solidifying the wax still loses heat, but this heat is the latent heat, so the temperature remains constant until the change of state is complete.", "A flat part on a heating or cooling curve is a change of state.", null),
    ps("Evaporation differs from boiling in that evaporation", "takes place at any temperature and only at the surface", "takes place only at the boiling point", "takes place throughout the liquid", "does not cause any cooling",
      "Evaporation happens at all temperatures at the surface and cools the liquid. Boiling occurs at the boiling point and throughout the liquid.", "Evaporation causes cooling because the fastest molecules escape.", null)
  ];

  Q.vapours = [
    ps("A liquid boils when its saturated vapour pressure", "equals the external pressure", "is zero", "is half the external pressure", "is greater than the temperature",
      "Bubbles of vapour can form and grow inside a liquid only when their pressure equals the pressure outside, so boiling happens when S.V.P. equals the external pressure.", "That is why the boiling point changes with altitude.",
      [["At the boiling point of a liquid, its saturated vapour pressure is", "equal to the atmospheric pressure", "zero", "double the atmospheric pressure", "always 760 mm of mercury", "The S.V.P. equals the external pressure, which is the atmospheric pressure for an open container."]]),
    ps("A saturated vapour is one that", "is in dynamic balance with its own liquid at that temperature", "has no molecules left", "cannot be compressed", "obeys Boyle’s law",
      "In a saturated vapour as many molecules return to the liquid as leave it. It cannot hold any more vapour at that temperature.", "An unsaturated vapour can still take in more molecules.", null),
    { gen: function (R, S) { var t = R.pick([[1.2, 2.4, 50], [1.5, 3, 50], [1.8, 2.4, 75], [0.9, 3.6, 25], [2, 2.5, 80]]), a = t[0], b = t[1], rh = t[2];
        return { q: "The saturated vapour pressure at the dew point of the air is " + a + " kPa, and the saturated vapour pressure at the temperature of the air is " + b + " kPa. Find the relative humidity.", correct: rh + "%",
          wrong: S.distract(rh + "%", [N(b / a * 100) + "%", N(a * b) + "%", N(100 - rh) + "%", N(a + b) + "%"]),
          explanation: "Relative humidity = (S.V.P. at dew point ÷ S.V.P. at air temperature) × 100 = (" + a + " ÷ " + b + ") × 100 = " + rh + "%.", steps: ["Divide the S.V.P. at the dew point by the S.V.P. at the air temperature.", a + " ÷ " + b + " = " + N(a / b) + ".", "As a percentage: " + rh + "%."], trap: "Relative humidity cannot exceed 100%. Put the smaller pressure on top." }; } },
    ps("The dew point of air is the temperature at which", "the air becomes saturated with water vapour when cooled", "water boils", "water freezes", "the air is driest",
      "If air is cooled until the water vapour in it is just enough to saturate it, dew begins to form. That temperature is the dew point.", "Dew forms on cool surfaces when the surface temperature falls to the dew point.", null),
    ps("In a wet and dry bulb hygrometer, the difference between the two readings is large when the air is", "dry", "saturated with water vapour", "very humid", "at 0 °C",
      "In dry air evaporation from the wet bulb is rapid, so it cools more and the difference is large. In saturated air the readings are equal.", "Zero difference means 100% relative humidity.", null),
    ps("A sealed vessel contains a liquid and its saturated vapour at constant temperature. If the volume is reduced, the pressure of the vapour", "stays constant, and some vapour condenses", "increases, as in Boyle’s law", "decreases", "becomes zero",
      "The S.V.P. depends only on temperature. When the volume is reduced, some vapour condenses to keep the pressure at the saturated value.", "Boyle’s law does not apply to a saturated vapour.", null),
    ps("The saturated vapour pressure of a liquid", "increases rapidly as the temperature rises", "decreases as the temperature rises", "is independent of temperature", "depends on the volume of the container",
      "More molecules have enough energy to escape as the temperature rises, so the S.V.P. rises quickly.", "It does not depend on the volume available or the amount of liquid.", null),
    ps("Wet clothes dry faster on a windy day because the wind", "carries away the water vapour near the clothes, so evaporation continues", "heats the clothes", "adds water vapour to the air", "reduces the temperature of the water",
      "Moving air removes the vapour above the cloth, which keeps the air there unsaturated and allows evaporation to continue quickly.", "Heat, a large surface area and dry air also speed up evaporation.", null),
    ps("Fog forms when", "moist air near the ground is cooled below its dew point", "dry air is heated", "water boils on the ground", "the pressure of the air is high",
      "Cooling below the dew point makes the water vapour condense into tiny droplets that hang in the air near the ground.", "A cloud forms in the same way but high above the ground.", null),
    ps("To measure the saturated vapour pressure of a liquid with a barometer tube, a little of the liquid is introduced into the vacuum above the mercury. The S.V.P. is found from", "the fall in the height of the mercury column", "the rise in the height of the mercury column", "the temperature of the mercury", "the volume of the liquid",
      "The vapour pushes the mercury down. The fall in the height of the mercury column, in mm of mercury, equals the S.V.P.", "The vapour must be in contact with excess liquid so that it is saturated.", null, "uni")
  ];

  Q.gaslaws = [
    { gen: function (R, S) { var V1 = R.pick([200, 400, 600]), P1 = R.pick([100, 150, 200]), k = R.pick([2, 4, 5]), V2 = V1 / k, P2 = P1 * k;
        return { q: "A fixed mass of gas has a volume of " + V1 + " cm³ at a pressure of " + P1 + " kPa. The temperature stays constant while the volume is reduced to " + V2 + " cm³. Find the new pressure.", correct: P2 + " kPa",
          wrong: S.distract(P2 + " kPa", [N(P1 / k) + " kPa", (P1 + V1 - V2) + " kPa", N(P1 * V2 / 100) + " kPa", (P2 + 100) + " kPa"]),
          explanation: "Boyle’s law: P₁V₁ = P₂V₂. P₂ = " + P1 + " × " + V1 + " ÷ " + V2 + " = " + P2 + " kPa.", steps: ["Pressure and volume are inversely proportional.", "The volume is divided by " + k + ", so the pressure is multiplied by " + k + ".", "P₂ = " + P2 + " kPa."], trap: "A smaller volume means a larger pressure at constant temperature." }; } },
    { gen: function (R, S) { var t = R.pick([[27, 127, 300, 400], [27, 327, 300, 600], [127, 327, 400, 600], [-73, 27, 200, 300]]), V1 = R.pick([300, 600]), T1 = t[2], T2 = t[3], V2 = V1 * T2 / T1;
        return { q: "A gas has a volume of " + V1 + " cm³ at " + (t[0] < 0 ? M + (-t[0]) : t[0]) + " °C. It is heated at constant pressure to " + t[1] + " °C. Find its new volume.", correct: V2 + " cm³",
          wrong: S.distract(V2 + " cm³", [N(V1 * t[1] / (t[0] < 0 ? -t[0] : t[0])) + " cm³", N(V1 * T1 / T2) + " cm³", N(V1 + t[1] - t[0]) + " cm³", N(V2 * 2) + " cm³"]),
          explanation: "Change to kelvin: T₁ = " + T1 + " K and T₂ = " + T2 + " K. Charles’ law: V₂ = V₁T₂ ÷ T₁ = " + V1 + " × " + T2 + " ÷ " + T1 + " = " + V2 + " cm³.", steps: ["T₁ = " + (t[0] < 0 ? M + (-t[0]) : t[0]) + " + 273 = " + T1 + " K.", "T₂ = " + t[1] + " + 273 = " + T2 + " K.", "V₂ = " + V1 + " × " + T2 + " ÷ " + T1 + " = " + V2 + " cm³."], trap: "The temperatures must be in kelvin. Using Celsius values gives a wrong answer." }; } },
    { gen: function (R, S) { var T1 = R.pick([300, 400]), k = R.pick([1.5, 2]), P1 = R.pick([1, 1.5, 2]), T2 = T1 * k, P2 = P1 * k;
        return { q: "A gas in a sealed rigid container has a pressure of " + P1 + " × 10⁵ Pa at " + T1 + " K. It is heated to " + T2 + " K. Find the new pressure.", correct: N(P2) + " × 10⁵ Pa",
          wrong: S.distract(N(P2) + " × 10⁵ Pa", [N(P1 / k) + " × 10⁵ Pa", N(P1 + k) + " × 10⁵ Pa", N(P1 * k * k) + " × 10⁵ Pa", N(P1 * T2 / 100) + " × 10⁵ Pa"]),
          explanation: "The volume is constant, so the pressure law applies: P₁ ÷ T₁ = P₂ ÷ T₂. P₂ = " + P1 + " × " + T2 + " ÷ " + T1 + " = " + N(P2) + " × 10⁵ Pa.", steps: ["Volume is fixed, so P ∝ T.", "The temperature is multiplied by " + k + ".", "So the pressure becomes " + P1 + " × " + k + " = " + N(P2) + " × 10⁵ Pa."], trap: "Pressure rises when temperature rises at constant volume." }; } },
    { gen: function (R, S) { var P1 = R.pick([1, 2, 3]), V1 = R.pick([6, 12]), P2 = R.pick([2, 3]), T2 = R.pick([450, 600]), V2 = P1 * V1 * T2 / (P2 * 300);
        return { q: "A gas has a volume of " + V1 + " litres at a pressure of " + P1 + " atm and a temperature of 300 K. Find its volume at " + P2 + " atm and " + T2 + " K.", correct: N(V2) + " litres",
          wrong: S.distract(N(V2) + " litres", [N(P1 * V1 * 300 / (P2 * T2)) + " litres", N(V1 * P2 / P1) + " litres", N(V1 * T2 / 300) + " litres", N(V2 * 2) + " litres"]),
          explanation: "P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂, so V₂ = P₁V₁T₂ ÷ (P₂T₁) = " + P1 + " × " + V1 + " × " + T2 + " ÷ (" + P2 + " × 300) = " + N(V2) + " litres.", steps: ["Write P₁V₁/T₁ = P₂V₂/T₂.", "Rearrange for V₂.", "V₂ = " + N(V2) + " litres."], trap: "Keep the temperatures in kelvin and put each in the correct place in the fraction." }; } },
    { gen: function (R, S) { var n = R.pick([1, 2, 3]), P = n * 100000;
        return { q: "Find the pressure of " + n + " mole" + (n > 1 ? "s" : "") + " of an ideal gas at 300 K occupying 0.0249 m³. Take R = 8.3 J/(mol K).", correct: S.comma(P) + " Pa",
          wrong: S.distract(S.comma(P) + " Pa", [S.comma(P / 10) + " Pa", S.comma(P * 10) + " Pa", S.comma(P / n * (n + 1)) + " Pa", S.comma(P * 0.0249) + " Pa"]),
          explanation: "PV = nRT, so P = nRT ÷ V = " + n + " × 8.3 × 300 ÷ 0.0249 = " + S.comma(n * 2490) + " ÷ 0.0249 = " + S.comma(P) + " Pa.", steps: ["P = nRT ÷ V.", "nRT = " + n + " × 8.3 × 300 = " + S.comma(n * 2490) + ".", "Divide by 0.0249: " + S.comma(P) + " Pa."], trap: "The volume must be in m³ and the temperature in kelvin." }; } },
    ps("At absolute zero, the temperature in kelvin is", "0 K", "273 K", "100 K", "−273 K",
      "Absolute zero is the lowest possible temperature, 0 K or −273 °C. The Kelvin scale has no negative values.", "Do not confuse −273 °C with −273 K.", null),
    ps("In the gas laws, temperatures must be in kelvin because", "the volume and pressure of a gas are proportional to the kelvin temperature", "the Celsius scale is not accurate", "kelvin is a smaller unit", "gases cannot have a Celsius temperature",
      "On the Kelvin scale, zero corresponds to zero pressure and volume for an ideal gas. A ratio of Celsius temperatures does not give the right ratio of volumes or pressures.", "Always add 273 to a Celsius temperature before using Charles’ law or the pressure law.", null),
    ps("A real gas most nearly behaves like an ideal gas at", "low pressure and high temperature", "high pressure and low temperature", "high pressure and high temperature", "low pressure and low temperature",
      "At low pressure the molecules are far apart and take up little of the space, and at high temperature they move so fast that attractions are unimportant.", "Real gases deviate from the ideal behaviour near their liquefying point.", null),
    ps("According to the kinetic theory, when a gas at constant volume is heated, its pressure rises because the molecules", "strike the walls harder and more often", "become larger", "attract each other more", "move more slowly",
      "A higher temperature means a higher average speed, so the molecules hit the walls with more force and more often.", "The volume has not changed, so there is no extra room to spread into.", null),
    ps("A graph of the pressure P of a fixed mass of gas against 1/V at constant temperature is", "a straight line through the origin", "a curve that bends upward", "a horizontal line", "a straight line that does not pass through the origin",
      "Boyle’s law gives PV = constant, so P = constant × (1/V). A graph of P against 1/V is a straight line through the origin.", "A graph of P against V is a curve called a hyperbola.", null),
    ps("In the Van der Waals equation (P + a/V²)(V − b) = RT, the term b corrects for", "the volume occupied by the molecules themselves", "the attraction between the molecules", "the temperature of the gas", "the speed of the molecules",
      "Real molecules take up some space, so the free volume is V − b. The term a/V² corrects for the attractive forces.", "Remember a for attraction and b for the body volume.", null, "uni")
  ]; 

  Q.transfer = [
    { gen: function (R, S) { var t = R.pick([[400, 0.01, 2, 100], [400, 0.02, 4, 100], [50, 0.01, 0.5, 50], [200, 0.05, 1, 80]]), k = t[0], A = t[1], L = t[2], d = t[3], P = k * A * d / L;
        return { q: "A metal bar of cross sectional area " + A + " m² and length " + L + " m has its ends kept " + d + " K apart. The thermal conductivity of the metal is " + k + " W/(m K). Find the rate of heat flow along the bar.", correct: N(P) + " W",
          wrong: S.distract(N(P) + " W", [N(k * A * L / d) + " W", N(k * d / L) + " W", N(P * L) + " W", N(P / A) + " W"]),
          explanation: "Q/t = kAΔθ ÷ L = " + k + " × " + A + " × " + d + " ÷ " + L + " = " + N(P) + " W.", steps: ["Use Q/t = kAΔθ ÷ L.", "k × A × Δθ = " + N(k * A * d) + ".", "Divide by L = " + L + ": " + N(P) + " W."], trap: "The length is in the denominator. A longer bar conducts less heat." }; } },
    { gen: function (R, S) { var d = R.pick([40, 60, 100]), L = R.pick([0.2, 0.5, 2]), g = d / L;
        return { q: "The two ends of a rod " + L + " m long are at temperatures that differ by " + d + " K. Find the temperature gradient along the rod.", correct: N(g) + " K/m",
          wrong: S.distract(N(g) + " K/m", [N(d * L) + " K/m", N(L / d) + " K/m", N(d + L) + " K/m", N(g * L) + " K/m"]),
          explanation: "Temperature gradient = temperature difference ÷ length = " + d + " ÷ " + L + " = " + N(g) + " K/m.", steps: ["Gradient = Δθ ÷ L.", d + " ÷ " + L + " = " + N(g) + " K/m."], trap: "A gradient is a change per unit length, so divide." }; } },
    { gen: function (R, S) { var t = R.pick([[100, 0.5, 0.01, 50, 100], [200, 1, 0.02, 50, 200], [60, 0.3, 0.01, 30, 60]]), P = t[0], L = t[1], A = t[2], d = t[3], k = P * L / (A * d);
        return { q: "A rod of cross sectional area " + A + " m² and length " + L + " m conducts heat at a rate of " + P + " W when the temperature difference between its ends is " + d + " K. Find the thermal conductivity of the material.", correct: N(k) + " W/(m K)",
          wrong: S.distract(N(k) + " W/(m K)", [N(P * A * d / L) + " W/(m K)", N(P * A / (L * d)) + " W/(m K)", N(k * L) + " W/(m K)", N(k / 10) + " W/(m K)"]),
          explanation: "k = (Q/t) × L ÷ (A × Δθ) = " + P + " × " + L + " ÷ (" + A + " × " + d + ") = " + N(k) + " W/(m K).", steps: ["Rearrange Q/t = kAΔθ/L for k.", "k = P L ÷ (A Δθ).", "k = " + N(P * L) + " ÷ " + N(A * d) + " = " + N(k) + "."], trap: "Make sure the length is on the top line and the area on the bottom line." }; } },
    ps("The vacuum between the double walls of a thermos flask mainly prevents heat transfer by", "conduction and convection", "radiation only", "evaporation", "diffusion",
      "A vacuum has no particles, so no heat can be carried by conduction or convection across it. Silvering deals with radiation.", "Radiation is the only way of heat transfer that can cross a vacuum.",
      [["The inside walls of a thermos flask are silvered in order to reduce heat loss by", "radiation", "conduction", "convection", "evaporation", "A shiny surface is a poor emitter and a good reflector of radiation."]]),
    ps("During the day, a sea breeze blows from the sea towards the land because", "the land heats up faster than the sea, so the air above it rises", "the sea is hotter than the land", "the land is cooler than the sea", "the wind comes from the moon",
      "Warm air rises over the land and cooler air from the sea moves in to replace it. At night the direction reverses to give the land breeze.", "Name winds by where they come from: a sea breeze comes from the sea.", null),
    ps("Which of the following surfaces is the best emitter of radiation?", "A dull black surface", "A shiny silver surface", "A white polished surface", "A smooth mirror",
      "Dull black surfaces are both the best absorbers and the best emitters of radiation. Shiny surfaces are the worst.", "Good absorbers are also good emitters.", null),
    ps("Metals are good conductors of heat mainly because they contain", "free electrons that carry energy quickly", "closely packed atoms only", "a high density", "large molecules",
      "Free electrons move through the metal and pass on energy rapidly, in addition to vibrations of the atoms.", "Poor conductors such as wood have no free electrons.", null),
    ps("Heat transfer by convection cannot take place in", "a solid", "a liquid", "a gas", "water",
      "Convection needs a fluid that can flow. Solids cannot flow, so heat travels through them only by conduction.", "Fluids means liquids and gases.", null),
    ps("Heat from the Sun reaches the Earth by", "radiation", "conduction", "convection", "evaporation",
      "Space is a vacuum. Only radiation can travel across it, as electromagnetic waves.", "Conduction and convection need matter.", null),
    ps("A test tube of water with ice at the bottom is heated at the top and the ice does not melt for a long time. This shows that water is", "a poor conductor of heat", "a good conductor of heat", "a good radiator", "a good convector",
      "The heat does not travel down through the water quickly, so water is a poor conductor. Convection cannot carry the heat downward because hot water rises.", "Heating at the top prevents convection currents.", null),
    ps("A rocket can work in space but a jet engine cannot because", "the rocket carries its own oxygen", "the rocket is lighter", "the jet engine is too hot", "the rocket does not burn fuel",
      "A jet engine takes in oxygen from the air to burn its fuel. A rocket carries both fuel and oxidiser, so it works where there is no air.", "Both give a backward jet of gas that pushes the engine forward.", null),
    ps("One advantage of an electric engine over a combustion engine is that it", "produces no exhaust fumes where it is used", "can travel farther without recharging", "uses petrol", "is cheaper to refuel anywhere",
      "An electric engine gives no exhaust gases at the point of use, so it does not pollute the air around it.", "A combustion engine releases carbon dioxide and other gases into the air.", null)
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["physics"] = Q;
})();
  
