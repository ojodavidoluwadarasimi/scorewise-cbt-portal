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

  
  // ======================= BATCH D: WAVES, SOUND, MIRRORS, REFRACTION, LENSES, INSTRUMENTS, SPECTRUM =======================
  Q.waves = [
    { gen: function (R, S) { var f = R.pick([50, 100, 200, 500]), l = R.pick([0.5, 2, 4]), v = f * l;
        return { q: "A wave has a frequency of " + f + " Hz and a wavelength of " + l + " m. Find its speed.", correct: S.comma(v) + " m/s",
          wrong: S.distract(S.comma(v) + " m/s", [N(f / l) + " m/s", N(l / f) + " m/s", S.comma(f + l) + " m/s", S.comma(v * 2) + " m/s"]),
          explanation: "v = fλ = " + f + " × " + l + " = " + S.comma(v) + " m/s.", steps: ["Use v = fλ.", f + " × " + l + " = " + S.comma(v) + " m/s."], trap: "Speed is frequency multiplied by wavelength, not divided." }; } },
    { gen: function (R, S) { var v = R.pick([300, 340, 1500]), f = R.pick([100, 200, 500, 1000]), l = v / f;
        return { q: "A wave of frequency " + f + " Hz travels at " + S.comma(v) + " m/s. Find its wavelength.", correct: N(l) + " m",
          wrong: S.distract(N(l) + " m", [N(v * f) + " m", N(f / v) + " m", N(l * 2) + " m", N(l / 2) + " m"]),
          explanation: "λ = v ÷ f = " + S.comma(v) + " ÷ " + f + " = " + N(l) + " m.", steps: ["Rearrange v = fλ to λ = v ÷ f.", S.comma(v) + " ÷ " + f + " = " + N(l) + " m."], trap: "Wavelength is speed divided by frequency." }; } },
    { gen: function (R, S) { var T = R.pick([0.02, 0.05, 0.01, 0.004]), f = 1 / T;
        return { q: "A source produces waves with a period of " + T + " s. What is the frequency of the waves?", correct: N(f) + " Hz",
          wrong: S.distract(N(f) + " Hz", [N(T) + " Hz", N(f * 2) + " Hz", N(f / 2) + " Hz", N(2 * Math.PI * f) + " Hz"]),
          explanation: "f = 1 ÷ T = 1 ÷ " + T + " = " + N(f) + " Hz.", steps: ["Frequency and period are inverses.", "1 ÷ " + T + " = " + N(f) + " Hz."], trap: "A short period means a high frequency." }; } },
    { gen: function (R, S) { var l = R.pick([5e-7, 6e-7, 4e-7]), D = R.pick([1, 2, 3]), a = R.pick([1e-3, 2e-3]), x = l * D / a;
        return { q: "In a Young’s double slit experiment, light of wavelength " + sci(S, l, "m") + " falls on two slits " + sci(S, a, "m") + " apart. The screen is " + D + " m from the slits. Find the separation of adjacent bright fringes.", correct: sci(S, x, "m"),
          wrong: S.distract(sci(S, x, "m"), [sci(S, l * a / D, "m"), sci(S, x * 1000, "m"), sci(S, x / 1000, "m"), sci(S, l * D * a, "m")]),
          explanation: "x = λD ÷ a = (" + sci(S, l) + " × " + D + ") ÷ " + sci(S, a) + " = " + sci(S, x, "m") + ".", steps: ["Use x = λD ÷ a.", "λD = " + sci(S, l * D) + ".", "Divide by a: " + sci(S, x, "m") + "."], trap: "Slit separation is on the bottom, so wider slits give closer fringes." }; } },
    ps("Which of the following can be polarised?", "Light waves", "Sound waves", "Longitudinal waves on a spring", "None of these",
      "Only transverse waves can be polarised, because their vibrations are at right angles to the direction of travel and can be restricted to one plane. Light is transverse, while sound is longitudinal.", "Polarisation is the evidence that light is a transverse wave.",
      [["The fact that light can be polarised shows that light is", "a transverse wave", "a longitudinal wave", "a stream of heavy particles", "a sound wave", "Only transverse waves can be polarised."]]),
    ps("In a transverse wave, the particles of the medium vibrate", "at right angles to the direction of travel of the wave", "along the direction of travel of the wave", "in circles only", "with no motion at all",
      "In a transverse wave, the displacement is perpendicular to the direction in which the wave moves. In a longitudinal wave it is parallel.", "Water waves and light are transverse. Sound is longitudinal.", null),
    ps("Diffraction of a wave through a gap is greatest when the width of the gap is", "about the same as the wavelength", "much larger than the wavelength", "equal to ten times the wavelength", "zero",
      "The spreading is noticeable only when the gap is of the order of the wavelength. This is why we hear round corners but do not see round them.", "Sound has a long wavelength and so diffracts easily. Light has a very short wavelength.", null),
    ps("Two waves arrive at a point with a path difference of 2λ. At that point there is", "constructive interference", "destructive interference", "no wave at all", "total reflection",
      "A path difference of a whole number of wavelengths means the waves arrive in phase and reinforce each other.", "Destructive interference needs an odd number of half wavelengths.",
      [["Destructive interference of two coherent waves occurs when the path difference is", "an odd number of half wavelengths", "a whole number of wavelengths", "zero", "equal to the wavelength squared", "A path difference of (n + ½)λ puts the waves in antiphase, so they cancel."]]),
    ps("A wave passes from deep water into shallow water. Which of these quantities does NOT change?", "The frequency", "The wavelength", "The speed", "The direction in general",
      "The frequency is fixed by the source. The speed and the wavelength both decrease in shallow water.", "When a wave is refracted, f stays the same, and v and λ change together.", null),
    ps("A progressive wave transfers", "energy but not matter", "matter but not energy", "both matter and energy", "neither energy nor matter",
      "The particles of the medium only vibrate about their mean positions. The wave carries energy from one place to another.", "Think of a cork on water. It bobs up and down and does not travel with the wave.", null),
    ps("Two points on a wave are a distance of half a wavelength apart. Their vibrations are", "in antiphase", "in phase", "a quarter of a cycle apart", "unrelated",
      "Points one wavelength apart are in phase. Points half a wavelength apart have a phase difference of π and are in antiphase.", "Phase difference = 2π × (distance ÷ λ).", null, "uni")
  ];

Q.sound = [
    { gen: function (R, S) { var t = R.pick([0.2, 0.5, 1, 2]), d = 340 * t / 2;
        return { q: "A boy claps his hands and hears an echo from a wall after " + t + " s. Find the distance of the wall. (Speed of sound = 340 m/s)", correct: N(d) + " m",
          wrong: S.distract(N(d) + " m", [N(d * 2) + " m", N(d / 2) + " m", N(340 / t) + " m", N(d + 340) + " m"]),
          explanation: "The sound travels to the wall and back, so 2d = vt = 340 × " + t + " = " + N(340 * t) + " m. Then d = " + N(d) + " m.", steps: ["Total distance travelled = 340 × " + t + " = " + N(340 * t) + " m.", "This is twice the distance to the wall.", "d = " + N(d) + " m."], trap: "The echo covers the journey to the wall and back, so halve the total distance." }; } },
    { gen: function (R, S) { var l = R.pick([0.34, 0.68, 1.7, 3.4]), f = 340 / l;
        return { q: "A sound wave in air has a wavelength of " + l + " m. Find its frequency. (Speed of sound = 340 m/s)", correct: N(f) + " Hz",
          wrong: S.distract(N(f) + " Hz", [N(340 * l) + " Hz", N(f * 2) + " Hz", N(f / 2) + " Hz", N(l / 340) + " Hz"]),
          explanation: "f = v ÷ λ = 340 ÷ " + l + " = " + N(f) + " Hz.", steps: ["Use f = v ÷ λ.", "340 ÷ " + l + " = " + N(f) + " Hz."], trap: "A shorter wavelength means a higher frequency." }; } },
    { gen: function (R, S) { var f1 = R.pick([256, 440, 512]), d = R.pick([2, 3, 4, 5]);
        return { q: "Two tuning forks of frequencies " + f1 + " Hz and " + (f1 + d) + " Hz are sounded together. How many beats are heard per second?", correct: String(d),
          wrong: S.distract(String(d), [String(2 * f1 + d), String(f1 + d), String(N(d / 2)), String(f1)]),
          explanation: "The beat frequency is the difference of the two frequencies: " + (f1 + d) + " − " + f1 + " = " + d + " beats per second.", steps: ["Beat frequency = f₂ − f₁.", (f1 + d) + " − " + f1 + " = " + d + "."], trap: "Beats depend on the difference of frequencies, not on their sum." }; } },
    { gen: function (R, S) { var L = R.pick([0.17, 0.34, 0.85, 0.425]), f = 340 / (4 * L);
        return { q: "Find the fundamental frequency of a pipe of length " + L + " m that is closed at one end. (Speed of sound = 340 m/s)", correct: N(f) + " Hz",
          wrong: S.distract(N(f) + " Hz", [N(f * 2) + " Hz", N(f / 2) + " Hz", N(340 / L) + " Hz", N(f * 4) + " Hz"]),
          explanation: "For a closed pipe f₀ = v ÷ 4L = 340 ÷ (4 × " + L + ") = 340 ÷ " + N(4 * L) + " = " + N(f) + " Hz.", steps: ["The air column is a quarter of a wavelength long.", "f₀ = v ÷ 4L.", "= " + N(f) + " Hz."], trap: "A closed pipe uses 4L. An open pipe uses 2L." }; } },
    { gen: function (R, S) { var L = R.pick([0.17, 0.34, 0.5, 0.85]), f = 340 / (2 * L);
        return { q: "Find the fundamental frequency of a pipe of length " + L + " m that is open at both ends. (Speed of sound = 340 m/s)", correct: N(f) + " Hz",
          wrong: S.distract(N(f) + " Hz", [N(f * 2) + " Hz", N(f / 2) + " Hz", N(340 / L) + " Hz", N(f * 4) + " Hz"]),
          explanation: "For an open pipe f₀ = v ÷ 2L = 340 ÷ (2 × " + L + ") = 340 ÷ " + N(2 * L) + " = " + N(f) + " Hz.", steps: ["The pipe holds half a wavelength.", "f₀ = v ÷ 2L.", "= " + N(f) + " Hz."], trap: "An open pipe has twice the fundamental frequency of a closed pipe of the same length." }; } },
    { gen: function (R, S) { var t = R.pick([[0.5, 100, 0.01], [1, 100, 0.01], [0.5, 400, 0.01], [0.25, 25, 0.01]]), L = t[0], T = t[1], mu = t[2], v = Math.sqrt(T / mu), f = v / (2 * L);
        return { q: "A stretched string of length " + L + " m has a tension of " + T + " N and a mass per unit length of " + mu + " kg/m. Find its fundamental frequency.", correct: N(f) + " Hz",
          wrong: S.distract(N(f) + " Hz", [N(f * 2) + " Hz", N(f / 2) + " Hz", N(v) + " Hz", N(T / mu / (2 * L)) + " Hz"]),
          explanation: "The wave speed is v = √(T/μ) = √(" + T + " ÷ " + mu + ") = " + N(v) + " m/s. Then f₀ = v ÷ 2L = " + N(v) + " ÷ " + N(2 * L) + " = " + N(f) + " Hz.", steps: ["v = √(T ÷ μ) = " + N(v) + " m/s.", "The string holds half a wavelength, so λ = 2L = " + N(2 * L) + " m.", "f₀ = v ÷ λ = " + N(f) + " Hz."], trap: "Take the square root of T/μ before dividing by 2L." }; } },
    ps("The pitch of a sound depends on its", "frequency", "amplitude", "speed", "wave form only",
      "A higher frequency gives a higher pitch. The amplitude decides the loudness, and the mixture of overtones decides the quality.", "Pitch, loudness and quality depend on frequency, amplitude and waveform respectively.",
      [["The loudness of a sound depends mainly on its", "amplitude", "frequency", "wavelength", "speed", "A larger amplitude carries more energy, so the sound is louder."]]),
    ps("Sound cannot travel through", "a vacuum", "a solid", "a liquid", "a gas",
      "Sound is a mechanical wave that needs particles to pass on the vibrations. A vacuum has none.", "Light and other electromagnetic waves can cross a vacuum, but sound cannot.", null),
    ps("The speed of sound is greatest in", "steel", "water", "air", "a vacuum",
      "The particles of a solid are closest together and are strongly linked, so vibrations are passed on fastest. The speed is lower in liquids and lowest in gases.", "Steel is roughly 15 times faster than air for sound.", null),
    ps("To hear an echo clearly, separated from the original sound, the reflecting surface should be at least about", "17 m away", "1 m away", "5 m away", "100 mm away",
      "The ear keeps a sound for about 0.1 s. To separate the echo, the sound must take at least 0.1 s for the round trip, so the surface must be about 340 × 0.1 ÷ 2 = 17 m away.", "Shorter distances give reverberation, where the echo blends with the original sound.", null),
    ps("Two musical instruments play the same note at the same loudness, but they sound different. The difference is in their", "quality, caused by different overtones", "pitch", "loudness", "speed",
      "Quality (timbre) depends on the number and strength of the overtones that accompany the fundamental.", "Same pitch and loudness but different sound means different quality.", null),
    ps("A closed pipe of length L has a fundamental frequency f. A pipe of the same length but open at both ends has a fundamental frequency of", "2f", "f", "f/2", "4f",
      "A closed pipe has f = v ÷ 4L and an open pipe has v ÷ 2L, which is twice as large.", "An open pipe supports all harmonics. A closed pipe only odd ones.", null, "uni"),
    ps("Which of these is a use of ultrasound?", "Scanning an unborn baby", "Heating food quickly", "Sending radio programmes", "Cooking",
      "Ultrasound reflects at boundaries between tissues, so it can build an image of an unborn baby without the harm of X rays. It is also used in sonar and for cleaning.", "Ultrasound is sound above 20 000 Hz. It is not an electromagnetic wave.", null)
  ];

 
  Q.reflection = [
    { gen: function (R, S) { var d = R.pick([1, 2, 3, 5]);
        return { q: "A boy stands " + d + " m in front of a plane mirror. How far is he from his image?", correct: 2 * d + " m",
          wrong: S.distract(2 * d + " m", [d + " m", N(d / 2) + " m", 4 * d + " m", (d + 1) + " m"]),
          explanation: "The image is as far behind the mirror as the object is in front. The distance from the boy to his image is " + d + " + " + d + " = " + 2 * d + " m.", steps: ["Image distance behind the mirror = " + d + " m.", "Distance to the image = " + d + " + " + d + " = " + 2 * d + " m."], trap: "The question asks about the image, not about the mirror. Double the distance." }; } },
    { gen: function (R, S) { var th = R.pick([30, 45, 60, 90]), n = 360 / th - 1;
        return { q: "How many images are formed by two plane mirrors inclined at an angle of " + th + " degrees?", correct: String(n),
          wrong: S.distract(String(n), [String(n + 1), String(n - 1), String(2 * n), String(360 / th + 1)]),
          explanation: "n = (360 ÷ θ) − 1 = (360 ÷ " + th + ") − 1 = " + 360 / th + " − 1 = " + n + ".", steps: ["360 ÷ " + th + " = " + 360 / th + ".", "Subtract one: " + n + "."], trap: "Do not forget to subtract 1 from 360 ÷ θ." }; } },
    { gen: function (R, S) { var th = R.pick([10, 15, 20, 25]);
        return { q: "A ray of light falls on a plane mirror. The mirror is turned through " + th + " degrees while the incident ray stays in the same direction. Through what angle does the reflected ray turn?", correct: 2 * th + " degrees",
          wrong: S.distract(2 * th + " degrees", [th + " degrees", th / 2 + " degrees", 4 * th + " degrees", (90 - th) + " degrees"]),
          explanation: "When a mirror turns through θ the reflected ray turns through 2θ, which is " + 2 * th + " degrees.", steps: ["The angle between the mirror and the normal changes by θ.", "Both the angle of incidence and the angle of reflection change by θ, so the ray turns through 2θ."], trap: "The reflected ray turns through twice the angle of the mirror." }; } },
    { gen: function (R, S) { var Rr = R.pick([20, 30, 40, 60]), f = Rr / 2;
        return { q: "A concave mirror has a radius of curvature of " + Rr + " cm. What is its focal length?", correct: f + " cm",
          wrong: S.distract(f + " cm", [Rr + " cm", Rr * 2 + " cm", N(Rr / 4) + " cm", (Rr + 10) + " cm"]),
          explanation: "f = R ÷ 2 = " + Rr + " ÷ 2 = " + f + " cm.", steps: ["The focus lies halfway between the pole and the centre of curvature.", "f = " + Rr + " ÷ 2 = " + f + " cm."], trap: "The focal length is half of the radius of curvature." }; } },
    { gen: function (R, S) { var t = R.pick([[10, 30, 15], [10, 15, 30], [15, 30, 30], [12, 24, 24], [20, 60, 30]]), f = t[0], u = t[1], v = t[2];
        return { q: "An object is placed " + u + " cm from a concave mirror of focal length " + f + " cm. Find the position of the image.", correct: v + " cm from the mirror",
          wrong: S.distract(v + " cm from the mirror", [N(u + f) + " cm from the mirror", N(u - f) + " cm from the mirror", N(f * u / (u + f)) + " cm from the mirror", N(f * 2) + " cm from the mirror"]),
          explanation: "1/v = 1/f − 1/u = 1/" + f + " − 1/" + u + " = " + (u - f) + "/" + (f * u) + ", so v = " + f * u + " ÷ " + (u - f) + " = " + v + " cm.", steps: ["Use 1/f = 1/u + 1/v.", "1/v = 1/" + f + " − 1/" + u + ".", "v = " + v + " cm."], trap: "Subtract the reciprocals and then invert at the end. Do not subtract the distances." }; } },
    { gen: function (R, S) { var t = R.pick([[10, 30, 15, "0.5"], [10, 15, 30, "2"], [15, 30, 30, "1"], [20, 60, 30, "0.5"]]), f = t[0], u = t[1], v = t[2], m = t[3];
        return { q: "A concave mirror of focal length " + f + " cm forms a real image of an object placed " + u + " cm in front of it. Find the magnification.", correct: m,
          wrong: S.distract(m, [N(u / v), N(v - u), N(v + u), N(f / u)]),
          explanation: "First 1/v = 1/" + f + " − 1/" + u + ", which gives v = " + v + " cm. Then m = v ÷ u = " + v + " ÷ " + u + " = " + m + ".", steps: ["Find v: " + v + " cm.", "m = v ÷ u = " + v + " ÷ " + u + " = " + m + "."], trap: "Magnification is image distance divided by object distance." }; } },
    ps("Which of these statements about the image in a plane mirror is NOT correct?", "It is real and can be caught on a screen", "It is the same size as the object", "It is laterally inverted", "It is as far behind the mirror as the object is in front",
      "The image in a plane mirror is virtual. Light only appears to come from behind the mirror, so it cannot be caught on a screen.", "A virtual image cannot be projected onto a screen.", null),
    ps("A convex mirror is used as a driving mirror because it", "gives a wide field of view", "gives a magnified image", "gives a real image", "gives an inverted image",
      "A convex mirror always gives an upright, diminished virtual image, and it covers a much wider area than a plane mirror.", "Wider view is bought at the cost of smaller images.", null),
    ps("When an object is placed between the pole and the focus of a concave mirror, the image formed is", "virtual, upright and magnified", "real, inverted and magnified", "real, inverted and diminished", "at infinity",
      "A concave mirror used as a shaving mirror gives a magnified, upright, virtual image behind the mirror when the object is closer than the focus.", "This is the only position of the object that gives a virtual image in a concave mirror.", null),
    ps("An object is placed at the centre of curvature of a concave mirror. The image formed is", "real, inverted and the same size as the object", "virtual and upright", "real and magnified", "real and diminished",
      "For an object at C, the image is also at C, and is real, inverted and the same size as the object.", "u = v = 2f gives magnification 1.", null),
    ps("The first law of reflection says that", "the incident ray, the reflected ray and the normal lie in the same plane", "the angle of incidence is greater than the angle of reflection", "the reflected ray is always perpendicular to the mirror", "light reflects only from shiny surfaces",
      "The incident ray, the normal at the point of incidence and the reflected ray all lie in one plane. The second law says that the angle of incidence equals the angle of reflection.", "Angles are measured from the normal, not from the mirror.", null),
    ps("A torch has a concave mirror behind its bulb. To get a parallel beam of light the bulb is placed", "at the principal focus of the mirror", "at the centre of curvature", "at the pole", "far away from the mirror",
      "Rays from a source at the focus become parallel after reflection from a concave mirror.", "This is the reverse of rays parallel to the axis meeting at the focus.", null)
  ];

    Q.refraction = [
    { gen: function (R, S) { var t = R.pick([[0.6, 0.4, 1.5], [0.9, 0.6, 1.5], [0.6, 0.5, 1.2], [0.75, 0.5, 1.5], [0.8, 0.5, 1.6]]), a = t[0], b = t[1], n = t[2];
        return { q: "Light passes from air into a glass block. The sine of the angle of incidence is " + a + " and the sine of the angle of refraction is " + b + ". Find the refractive index of the glass.", correct: N(n),
          wrong: S.distract(N(n), [N(b / a), N(a * b), N(a + b), N(n + 0.5)]),
          explanation: "n = sin i ÷ sin r = " + a + " ÷ " + b + " = " + N(n) + ".", steps: ["Use Snell’s law, n = sin i ÷ sin r.", a + " ÷ " + b + " = " + N(n) + "."], trap: "n is greater than 1 for glass. If you get a value below 1, you have the ratio upside down." }; } },
    { gen: function (R, S) { var n = R.pick([1.5, 2, 1.25]), v = 3e8 / n;
        return { q: "The refractive index of a medium is " + n + ". What is the speed of light in it? (Speed of light in air = 3 × 10⁸ m/s)", correct: sci(S, v, "m/s"),
          wrong: S.distract(sci(S, v, "m/s"), [sci(S, 3e8 * n, "m/s"), sci(S, 3e8 - n, "m/s"), sci(S, 3e8 / (n * n), "m/s"), sci(S, 3e8, "m/s")]),
          explanation: "v = c ÷ n = 3 × 10⁸ ÷ " + n + " = " + sci(S, v, "m/s") + ".", steps: ["Use n = c ÷ v, so v = c ÷ n.", "3 × 10⁸ ÷ " + n + " = " + sci(S, v, "m/s") + "."], trap: "Light is slower in a denser medium, so the answer is less than 3 × 10⁸ m/s." }; } },
    { gen: function (R, S) { var t = R.pick([[3, 1.5, "1.5", 2], [6, 1.5, "1.5", 4], [12, 4 / 3, "4/3", 9], [8, 4 / 3, "4/3", 6]]), d = t[0], n = t[1], ns = t[2], a = t[3];
        return { q: "A pool of water is " + d + " m deep. The refractive index of water is " + ns + ". How deep does the pool appear when viewed from directly above?", correct: a + " m",
          wrong: S.distract(a + " m", [N(d * n) + " m", d + " m", N(d - 1) + " m", N(a * 2) + " m"]),
          explanation: "Apparent depth = real depth ÷ n = " + d + " ÷ " + ns + " = " + a + " m.", steps: ["n = real depth ÷ apparent depth.", "Apparent depth = " + d + " ÷ " + ns + " = " + a + " m."], trap: "A pool always looks shallower than it is, so the apparent depth is less than the real depth." }; } },
    { gen: function (R, S) { var l0 = R.pick([450, 600, 750]), n = R.pick([1.5, 2]), l = l0 / n;
        return { q: "Light of wavelength " + l0 + " nm in air enters a medium of refractive index " + n + ". Find its wavelength in the medium.", correct: N(l) + " nm",
          wrong: S.distract(N(l) + " nm", [N(l0 * n) + " nm", l0 + " nm", N(l0 - n) + " nm", N(l0 / (n * n)) + " nm"]),
          explanation: "n = λ(air) ÷ λ(medium), so λ(medium) = " + l0 + " ÷ " + n + " = " + N(l) + " nm. The frequency stays the same.", steps: ["The frequency does not change and the speed falls by the factor n.", "So the wavelength also falls by the factor n.", l0 + " ÷ " + n + " = " + N(l) + " nm."], trap: "The wavelength shortens in a denser medium." }; } },
    ps("Light travelling in a medium of refractive index 2 meets the boundary with air. The critical angle is", "30°", "45°", "60°", "90°",
      "sin C = 1 ÷ n = 1 ÷ 2 = 0.5, so C = 30°.", "The critical angle is measured in the denser medium.",
      [["The critical angle of a transparent material is 30°. Its refractive index is", "2", "1.5", "0.5", "1.33", "n = 1 ÷ sin C = 1 ÷ 0.5 = 2."]]),
    ps("Total internal reflection can occur when light travels from", "glass to air, at an angle greater than the critical angle", "air to glass at any angle", "glass to air, at an angle less than the critical angle", "air to water at a large angle",
      "Two conditions are needed: light going from a denser to a less dense medium, and an angle of incidence greater than the critical angle.", "Light entering a denser medium is never totally internally reflected.", null),
    ps("Which of these devices depends on total internal reflection?", "An optical fibre", "A pinhole camera", "A convex lens used as a magnifier", "A plane mirror",
      "An optical fibre keeps light inside its core by repeated total internal reflection. Prism periscopes and bicycle reflectors work in the same way.", "Plane mirrors use ordinary reflection from a silvered surface.", null),
    ps("When light passes from air into glass, it", "bends towards the normal", "bends away from the normal", "does not change its direction", "increases its speed",
      "Glass is denser than air, so light slows down and bends towards the normal.", "Light bends away from the normal when it goes from glass to air.", null),
    ps("A mirage is seen on a hot road because", "light from the sky is totally reflected by layers of hot air near the road", "the road is wet", "light is diffracted by the hot air", "the road reflects light like a mirror",
      "Hot air near the road is less dense, so it acts like a less dense medium. Light travelling downward is bent until it undergoes total internal reflection and is turned upward.", "A mirage is caused by refraction and total internal reflection, not by water.", null),
    ps("A swimming pool appears shallower than it really is because", "light bends away from the normal as it leaves the water", "light bends towards the normal as it leaves the water", "water absorbs the light from the bottom", "water is transparent",
      "Rays from the bottom bend away from the normal when they enter the air, so they seem to come from a higher point.", "The apparent depth is the real depth divided by the refractive index.", null),
    ps("A glass prism has a refracting angle of 60° and a minimum deviation of 30°. Its refractive index is", "1.41", "1.50", "0.71", "2.00",
      "n = sin((A + D)/2) ÷ sin(A/2) = sin 45° ÷ sin 30° = 0.707 ÷ 0.5 = 1.41.", "Use half of A + D in the top, and half of A in the bottom.", null, "uni"),
    ps("The frequency of light that enters glass from air", "stays the same", "increases", "decreases", "becomes zero",
      "The frequency is fixed by the source. The speed and the wavelength change, but the frequency does not.", "Remember f is unchanged by refraction.", null)
  ];

  
  Q.lenses = [
    { gen: function (R, S) { var t = R.pick([[10, 30, 15], [15, 30, 30], [20, 60, 30], [12, 24, 24], [10, 15, 30]]), f = t[0], u = t[1], v = t[2];
        return { q: "An object is " + u + " cm from a converging lens of focal length " + f + " cm. Find the distance of the image from the lens.", correct: v + " cm",
          wrong: S.distract(v + " cm", [N(u + f) + " cm", N(u - f) + " cm", N(f * u / (u + f)) + " cm", N(f * 2) + " cm"]),
          explanation: "1/v = 1/f − 1/u = 1/" + f + " − 1/" + u + " = " + (u - f) + "/" + (f * u) + ", so v = " + v + " cm.", steps: ["Use 1/f = 1/u + 1/v.", "1/v = 1/" + f + " − 1/" + u + ".", "v = " + v + " cm."], trap: "Subtract the reciprocals, then invert. Do not subtract the distances." }; } },
    { gen: function (R, S) { var t = R.pick([[10, 30, 15, "0.5"], [10, 15, 30, "2"], [15, 30, 30, "1"], [20, 60, 30, "0.5"]]), f = t[0], u = t[1], v = t[2], m = t[3];
        return { q: "An object is placed " + u + " cm from a converging lens of focal length " + f + " cm. Find the magnification of the image.", correct: m,
          wrong: S.distract(m, [N(u / v), N(v - u), N(v + u), N(f / u)]),
          explanation: "1/v = 1/" + f + " − 1/" + u + " gives v = " + v + " cm. The magnification is v ÷ u = " + v + " ÷ " + u + " = " + m + ".", steps: ["First find v = " + v + " cm.", "m = v ÷ u = " + m + "."], trap: "Magnification is image distance over object distance." }; } },
    { gen: function (R, S) { var f = R.pick([20, 25, 50, 100]), P = 100 / f;
        return { q: "A converging lens has a focal length of " + f + " cm. What is its power?", correct: N(P) + " D",
          wrong: S.distract(N(P) + " D", [N(f) + " D", N(1 / f) + " D", N(P * 10) + " D", N(P / 10) + " D"]),
          explanation: "P = 1 ÷ f with f in metres. f = " + f / 100 + " m, so P = 1 ÷ " + f / 100 + " = " + N(P) + " D.", steps: ["Change the focal length to metres: " + f / 100 + " m.", "P = 1 ÷ " + f / 100 + " = " + N(P) + " dioptres."], trap: "Always convert the focal length to metres before using P = 1/f." }; } },
    { gen: function (R, S) { var a = R.pick([1, 2, 3]), b = R.pick([2, 4, 5]), P = a + b, f = 100 / P;
        return { q: "Two thin lenses of powers " + a + " D and " + b + " D are placed in contact. What is the focal length of the combination?", correct: N(f) + " cm",
          wrong: S.distract(N(f) + " cm", [N(100 / a + 100 / b) + " cm", N(100 / (a * b)) + " cm", N(P) + " cm", N(f * 2) + " cm"]),
          explanation: "The powers add: P = " + a + " + " + b + " = " + P + " D. Then f = 1 ÷ " + P + " = " + N(1 / P) + " m = " + N(f) + " cm.", steps: ["Combined power = " + a + " + " + b + " = " + P + " D.", "f = 1 ÷ P = " + N(f) + " cm."], trap: "Powers add. The focal lengths do not add." }; } },
    { gen: function (R, S) { var Rr = R.pick([10, 20, 30]), n = R.pick([1.5, 2]), f = Rr / (2 * (n - 1));
        return { q: "A double convex lens has two faces, each of radius of curvature " + Rr + " cm. The refractive index of the glass is " + n + ". Find its focal length.", correct: N(f) + " cm",
          wrong: S.distract(N(f) + " cm", [N(Rr * (n - 1)) + " cm", N(Rr / (n - 1)) + " cm", N(Rr * 2) + " cm", N(f * 2) + " cm"]),
          explanation: "1/f = (n − 1)(1/R₁ + 1/R₂) = " + N(n - 1) + " × (2/" + Rr + ") = " + N(2 * (n - 1) / Rr) + ", so f = " + N(f) + " cm.", steps: ["Use the lens maker’s formula.", "1/f = " + N(n - 1) + " × (1/" + Rr + " + 1/" + Rr + ").", "f = " + N(f) + " cm."], trap: "Both surfaces count, so the bracket is 2/R." }; } },
    ps("A short sighted person can see near objects clearly but not distant ones. The defect is corrected by using", "a diverging lens", "a converging lens", "a plane mirror", "a prism",
      "A short sighted eye focuses distant objects in front of the retina. A diverging lens spreads the rays slightly so that the image falls on the retina.", "Short sight, diverging lens. Long sight, converging lens.",
      [["A person with long sight cannot see near objects clearly. The defect is corrected with", "a converging lens", "a diverging lens", "a cylindrical lens", "a plane glass", "A converging lens helps the eye bring light to a focus on the retina."]]),
    ps("An object is placed at 2F from a converging lens. The image formed is", "real, inverted and the same size as the object", "virtual and upright", "real and magnified", "real and diminished",
      "At 2F the image is formed at 2F on the other side, and is real, inverted and the same size.", "u = v = 2f gives magnification 1.", null),
    ps("A converging lens is used as a magnifying glass. The object must be placed", "inside the focal length", "at the focal point", "at twice the focal length", "far beyond the focal length",
      "Only when the object is between the lens and its focus is the image virtual, upright and magnified.", "At exactly F the image would be at infinity.", null),
    ps("A diverging lens always forms an image that is", "virtual, upright and smaller than the object", "real and inverted", "real and magnified", "virtual and magnified",
      "A diverging lens spreads the rays, so the image is always virtual, upright and diminished, on the same side as the object.", "A concave lens cannot form a real image of a real object.", null),
    ps("In the real is positive sign convention, the focal length of a diverging lens is", "negative", "positive", "zero", "infinite",
      "A diverging lens has a virtual focus, which is given a negative sign. A converging lens has f positive.", "The power of a diverging lens is negative as well.", null),
    ps("A real image formed by a lens", "can be received on a screen", "cannot be received on a screen", "is always upright", "is always larger than the object",
      "A real image is formed where light rays actually meet, so it can be caught on a screen. A virtual image cannot.", "Cameras and projectors form real images.", null),
    ps("Which of the following is true of the normal near point of the human eye?", "It is about 25 cm from the eye", "It is at infinity", "It is about 2.5 cm from the eye", "It is about 250 cm from the eye",
      "The least distance of distinct vision for a normal eye is about 25 cm.", "A person with long sight has a near point further away than 25 cm.", null)
  ];

    Q.instruments = [
    { gen: function (R, S) { var f = R.pick([2, 5, 10]), M = 25 / f;
        return { q: "A magnifying glass has a focal length of " + f + " cm. Find its magnification when the final image is at infinity. (Take the least distance of distinct vision as 25 cm.)", correct: N(M),
          wrong: S.distract(N(M), [N(M + 1), N(f / 25), N(25 * f), N(M - 1)]),
          explanation: "M = D ÷ f = 25 ÷ " + f + " = " + N(M) + ".", steps: ["At infinity M = D ÷ f.", "25 ÷ " + f + " = " + N(M) + "."], trap: "When the image is at the near point, the answer is one more, M = 1 + D/f." }; } },
    { gen: function (R, S) { var fo = R.pick([80, 100, 120]), fe = R.pick([2, 4, 5]), M = fo / fe;
        return { q: "An astronomical telescope has an objective of focal length " + fo + " cm and an eyepiece of focal length " + fe + " cm. Find its magnification in normal adjustment.", correct: N(M),
          wrong: S.distract(N(M), [N(fe / fo), N(fo + fe), N(fo * fe), N(M + 1)]),
          explanation: "M = f₀ ÷ fₑ = " + fo + " ÷ " + fe + " = " + N(M) + ".", steps: ["Use M = f₀ ÷ fₑ.", fo + " ÷ " + fe + " = " + N(M) + "."], trap: "The longer focal length goes on top. A magnification below 1 means the lenses are the wrong way round." }; } },
    { gen: function (R, S) { var fo = R.pick([80, 100, 120]), fe = R.pick([2, 4, 5]), L = fo + fe;
        return { q: "An astronomical telescope has an objective of focal length " + fo + " cm and an eyepiece of focal length " + fe + " cm. What is the length of the telescope in normal adjustment?", correct: L + " cm",
          wrong: S.distract(L + " cm", [(fo - fe) + " cm", fo + " cm", N(fo * fe) + " cm", N(fo / fe) + " cm"]),
          explanation: "In normal adjustment the lenses are separated by the sum of their focal lengths: " + fo + " + " + fe + " = " + L + " cm.", steps: ["The final image is at infinity.", "Length = f₀ + fₑ = " + L + " cm."], trap: "Add the two focal lengths. Dividing gives the magnification, not the length." }; } },
    { gen: function (R, S) { var Mo = R.pick([10, 20, 40]), Me = R.pick([5, 10, 15]), M = Mo * Me;
        return { q: "A compound microscope has an objective of magnification " + Mo + " and an eyepiece of magnification " + Me + ". Find its total magnification.", correct: String(M),
          wrong: S.distract(String(M), [String(Mo + Me), String(Mo / Me), String(M * 2), String(Mo * Me * 10)]),
          explanation: "The total magnification is the product: " + Mo + " × " + Me + " = " + M + ".", steps: ["M = Mₒ × Mₑ.", Mo + " × " + Me + " = " + M + "."], trap: "Multiply the two magnifications. Do not add them." }; } },
    ps("In an astronomical telescope, the objective lens has", "a long focal length and a large diameter", "a short focal length and a small diameter", "a short focal length and a large diameter", "a long focal length and a small diameter",
      "A large diameter collects more light, and a long focal length gives a high magnification f₀ ÷ fₑ.", "The eyepiece has the short focal length.", null),
    ps("The image formed on the retina of the human eye is", "real, inverted and smaller than the object", "virtual and upright", "real, upright and larger", "virtual and inverted",
      "The lens of the eye forms a real, inverted, diminished image on the retina. The brain interprets it as upright.", "A camera forms the same kind of image.", null),
    ps("In a camera, the amount of light entering is controlled by the", "aperture", "shutter speed only", "focal length", "film",
      "The aperture, like the iris of the eye, controls how much light enters. The shutter controls for how long light enters.", "A large aperture gives a bright image but less depth of field.", null),
    ps("In the eye, the part that controls the amount of light entering is the", "iris", "retina", "cornea", "optic nerve",
      "The iris changes the size of the pupil. It makes it smaller in bright light and larger in dim light.", "The retina is the screen where the image is formed.", null),
    ps("In a compound microscope, the objective lens has", "a very short focal length, shorter than the eyepiece", "a long focal length", "the same focal length as the eyepiece", "no focal length",
      "The objective has the shorter focal length and forms a real magnified image, which the eyepiece magnifies again.", "The telescope objective is the opposite, with a long focal length.", null),
    ps("In a slide projector, the slide is placed", "just outside the principal focus of the lens", "inside the principal focus", "very far from the lens", "at the centre of the screen",
      "Then the lens forms a real, inverted and much magnified image on a distant screen.", "The slide is put in upside down so the image looks upright.", null),
    ps("The ability of the eye to focus on objects at different distances is called", "accommodation", "refraction", "dispersion", "diffraction",
      "The ciliary muscles change the thickness of the lens to change its focal length.", "Accommodation is the work of the ciliary muscles.", null)
  ];

  
  Q.spectrum = [
    { gen: function (R, S) { var f = R.pick([1e8, 3e8, 3e9, 6e14]), l = 3e8 / f;
        return { q: "Find the wavelength of an electromagnetic wave of frequency " + sci(S, f, "Hz") + " in a vacuum. (Speed of light = 3 × 10⁸ m/s)", correct: sci(S, l, "m"),
          wrong: S.distract(sci(S, l, "m"), [sci(S, 3e8 * f, "m"), sci(S, l * 10, "m"), sci(S, l / 10, "m"), sci(S, f / 3e8, "m")]),
          explanation: "λ = c ÷ f = 3 × 10⁸ ÷ " + sci(S, f) + " = " + sci(S, l, "m") + ".", steps: ["Use c = fλ, so λ = c ÷ f.", "3 × 10⁸ ÷ " + sci(S, f) + " = " + sci(S, l, "m") + "."], trap: "A higher frequency gives a shorter wavelength." }; } },
    { gen: function (R, S) { var l = R.pick([[7.5e-7, "7.5 × 10⁻⁷ m"], [6e-7, "6 × 10⁻⁷ m"], [5e-7, "5 × 10⁻⁷ m"], [3e-7, "3 × 10⁻⁷ m"]]), f = 3e8 / l[0];
        return { q: "Find the frequency of light of wavelength " + l[1] + ". (Speed of light = 3 × 10⁸ m/s)", correct: sci(S, f, "Hz"),
          wrong: S.distract(sci(S, f, "Hz"), [sci(S, f * 10, "Hz"), sci(S, f / 10, "Hz"), sci(S, 3e8 * l[0], "Hz"), sci(S, f * 2, "Hz")]),
          explanation: "f = c ÷ λ = 3 × 10⁸ ÷ " + l[1].replace(" m", "") + " = " + sci(S, f, "Hz") + ".", steps: ["Use f = c ÷ λ.", "= " + sci(S, f, "Hz") + "."], trap: "Take care with the negative power of ten." }; } },
    ps("When white light passes through a glass prism, the colour that is bent the most is", "violet", "red", "green", "yellow",
      "Violet light is slowed down most in glass, so it has the highest refractive index and is bent most. Red is bent least.", "Red bends least, violet most.",
      [["In a spectrum formed by a glass prism, the colour that deviates least is", "red", "violet", "blue", "green", "Red light has the lowest refractive index in glass and so deviates least."]]),
    ps("Which of the following lists the electromagnetic waves in order of increasing wavelength?", "Gamma rays, X rays, ultraviolet, visible light, infrared, microwaves, radio waves", "Radio waves, microwaves, infrared, visible light, ultraviolet, X rays, gamma rays", "Visible light, infrared, ultraviolet, X rays, radio waves", "Microwaves, gamma rays, radio waves, X rays",
      "Gamma rays have the shortest wavelength and radio waves the longest. So increasing wavelength runs from gamma rays to radio waves.", "Read the question again: increasing wavelength is the opposite of increasing frequency.", null),
    ps("All electromagnetic waves", "travel at the same speed in a vacuum", "have the same wavelength", "have the same frequency", "need a material medium",
      "They all travel at 3 × 10⁸ m/s in a vacuum. They differ in wavelength and frequency.", "Electromagnetic waves are transverse and need no medium.", null),
    ps("Which electromagnetic radiation is used to check for broken bones?", "X rays", "Infrared", "Radio waves", "Microwaves",
      "X rays pass through soft tissue but are absorbed by bone, so they give a shadow picture of the bones.", "Gamma rays treat cancer. Ultraviolet sterilises.",
      [["Which electromagnetic radiation is used in remote controls for television sets?", "Infrared", "X rays", "Gamma rays", "Ultraviolet", "Infrared carries the control signals over a short distance."]]),
    ps("A red object is viewed in blue light. It appears", "black", "red", "blue", "white",
      "A red object reflects only red light. Blue light has no red in it, so nothing is reflected and the object looks black.", "An object only reflects the colours that fall on it.", null),
    ps("When red and green lights are mixed in equal amounts on a white screen, the colour seen is", "yellow", "cyan", "magenta", "white",
      "Red and green light add to give yellow. Green and blue give cyan, and red and blue give magenta.", "All three primary colours together give white.", null),
    ps("An optical fibre carries light along its length by", "total internal reflection", "diffraction", "dispersion", "polarisation",
      "The light in the core meets the boundary with the cladding at an angle greater than the critical angle and is totally internally reflected again and again.", "The core has a higher refractive index than the cladding.", null),
    ps("Laser light differs from the light of an ordinary lamp because it is", "monochromatic and coherent", "of many colours", "spread over a wide angle", "very weak",
      "Laser light has a single wavelength, the waves are in step, and the beam is narrow and intense.", "These properties make lasers useful for surgery and cutting.", null),
    ps("Which of these electromagnetic waves has the highest frequency?", "Gamma rays", "X rays", "Ultraviolet", "Radio waves",
      "Gamma rays have the highest frequency and the shortest wavelength in the spectrum.", "Higher frequency means more energy per photon.", null),
    ps("A rainbow is formed by", "refraction, internal reflection and dispersion of sunlight in raindrops", "diffraction of sunlight by clouds", "reflection of sunlight by the sky", "interference in thin films",
      "Sunlight enters a raindrop, is dispersed on refraction, is reflected at the back and is refracted again as it leaves. We see the separated colours.", "The sun is behind the observer.", null),
    ps("Ultraviolet radiation is used to", "detect forged banknotes", "cook food", "send telephone signals", "take pictures of bones",
      "Many security marks glow when illuminated by ultraviolet light. It is also used to sterilise water and surfaces.", "Too much ultraviolet light causes skin cancer and eye damage.", null)
  ];

  // ======================= BATCH E1: ELECTROSTATICS, CAPACITORS, CELLS, RESISTIVITY, MAGNETISM, MOTORS =======================
  Q.electrostatics = [
    { gen: function (R, S) { var t = R.pick([[2, 3, 0.3], [1, 4, 0.2], [3, 3, 0.3], [2, 2, 0.2], [5, 2, 0.3]]), a = t[0], b = t[1], r = t[2], F = 9e9 * a * 1e-6 * b * 1e-6 / (r * r);
        return { q: "Two point charges of " + a + " μC and " + b + " μC are " + r + " m apart in air. Find the force between them. (k = 9 × 10⁹ N m² C⁻²)", correct: N(F) + " N",
          wrong: S.distract(N(F) + " N", [N(F * r) + " N", N(F * 10) + " N", N(F / 10) + " N", N(F * r * r * 10) + " N", N(F * 2) + " N"]),
          explanation: "F = kQ₁Q₂ ÷ r² = 9 × 10⁹ × " + a + " × 10⁻⁶ × " + b + " × 10⁻⁶ ÷ " + N(r * r) + " = " + N(F) + " N.", steps: ["Convert to coulombs: " + a + " μC = " + a + " × 10⁻⁶ C.", "kQ₁Q₂ = " + N(9e9 * a * b * 1e-12) + ".", "Divide by r² = " + N(r * r) + ": " + N(F) + " N."], trap: "Square the distance, not the force. Convert microcoulombs to coulombs first." }; } },
    { gen: function (R, S) { var F = R.pick([0.02, 0.04, 0.1]), q = R.pick([2e-6, 4e-6, 5e-6]), E = F / q;
        return { q: "A charge of " + sci(S, q, "C") + " placed in an electric field experiences a force of " + F + " N. Find the strength of the field.", correct: sci(S, E, "N/C"),
          wrong: S.distract(sci(S, E, "N/C"), [sci(S, F * q, "N/C"), sci(S, E / 1000, "N/C"), sci(S, E * 1000, "N/C"), sci(S, q / F, "N/C")]),
          explanation: "E = F ÷ q = " + F + " ÷ " + sci(S, q) + " = " + sci(S, E, "N/C") + ".", steps: ["Field strength is the force per unit charge.", F + " ÷ " + sci(S, q) + " = " + sci(S, E, "N/C") + "."], trap: "Divide the force by the charge. Multiplying gives a quantity with no meaning here." }; } },
    { gen: function (R, S) { var t = R.pick([[4, 0.6, 100], [2, 0.3, 200], [1, 0.3, 100], [9, 0.3, 900], [1, 0.1, 900]]), Q = t[0], r = t[1], E = t[2];
        return { q: "Find the electric field strength at a distance of " + r + " m from a point charge of " + Q + " nC. (k = 9 × 10⁹ N m² C⁻²)", correct: E + " N/C",
          wrong: S.distract(E + " N/C", [N(E * r) + " N/C", N(E / 10) + " N/C", N(E * 10) + " N/C", N(9 * Q / r) + " N/C"]),
          explanation: "E = kQ ÷ r² = 9 × 10⁹ × " + Q + " × 10⁻⁹ ÷ " + N(r * r) + " = " + 9 * Q + " ÷ " + N(r * r) + " = " + E + " N/C.", steps: ["kQ = 9 × 10⁹ × " + Q + " × 10⁻⁹ = " + 9 * Q + ".", "r² = " + N(r * r) + ".", "E = " + E + " N/C."], trap: "The field falls with the square of the distance. For potential use kQ ÷ r, which is not squared." }; } },
    { gen: function (R, S) { var t = R.pick([[5, 0.15, 300], [2, 0.3, 60], [4, 0.6, 60], [1, 0.09, 100], [3, 0.9, 30]]), Q = t[0], r = t[1], V = t[2];
        return { q: "Find the electric potential at a distance of " + r + " m from a point charge of " + Q + " nC. (k = 9 × 10⁹ N m² C⁻²)", correct: V + " V",
          wrong: S.distract(V + " V", [N(V / r) + " V", N(V * r) + " V", N(V * 2) + " V", N(V / 2) + " V"]),
          explanation: "V = kQ ÷ r = 9 × 10⁹ × " + Q + " × 10⁻⁹ ÷ " + r + " = " + 9 * Q + " ÷ " + r + " = " + V + " V.", steps: ["kQ = " + 9 * Q + ".", "Divide by r = " + r + ": " + V + " V."], trap: "Potential is not squared in the distance. Using r² gives the wrong answer." }; } },
    { gen: function (R, S) { var q = R.pick([2, 5, 10]), V = R.pick([50, 100, 200]), W = q * 1e-6 * V;
        return { q: "How much work is done in moving a charge of " + q + " μC through a potential difference of " + V + " V?", correct: sci(S, W, "J"),
          wrong: S.distract(sci(S, W, "J"), [sci(S, W * 1e6, "J"), sci(S, W / 1e3, "J"), sci(S, W * 1e3, "J"), sci(S, q / V, "J")]),
          explanation: "W = qV = " + q + " × 10⁻⁶ × " + V + " = " + sci(S, W, "J") + ".", steps: ["Change to coulombs: " + q + " × 10⁻⁶ C.", "Multiply by the voltage: " + sci(S, W, "J") + "."], trap: "Remember the 10⁻⁶ in microcoulombs." }; } },
    { gen: function (R, S) { var V = R.pick([100, 500, 1000]), W = V * 1.6e-19;
        return { q: "An electron is accelerated from rest through a potential difference of " + S.comma(V) + " V. What kinetic energy does it gain? (e = 1.6 × 10⁻¹⁹ C)", correct: sci(S, W, "J"),
          wrong: S.distract(sci(S, W, "J"), [sci(S, W * 1000, "J"), sci(S, W / 1000, "J"), sci(S, V / 1.6e-19, "J"), sci(S, W * 2, "J")]),
          explanation: "The energy gained is eV = 1.6 × 10⁻¹⁹ × " + S.comma(V) + " = " + sci(S, W, "J") + ". This is " + S.comma(V) + " electron volts.", steps: ["Work done on the charge = eV.", "1.6 × 10⁻¹⁹ × " + S.comma(V) + " = " + sci(S, W, "J") + "."], trap: "The answer in joules is tiny. One electron volt is 1.6 × 10⁻¹⁹ J." }; } },
    { gen: function (R, S) { var V = R.pick([100, 200, 500]), d = R.pick([0.01, 0.02, 0.05]), E = V / d;
        return { q: "A potential difference of " + V + " V is applied across two parallel plates " + d + " m apart. Find the field strength between the plates.", correct: S.comma(E) + " V/m",
          wrong: S.distract(S.comma(E) + " V/m", [S.comma(V * d) + " V/m", S.comma(E * 10) + " V/m", S.comma(E / 10) + " V/m", S.comma(d / V * 1000) + " V/m"]),
          explanation: "E = V ÷ d = " + V + " ÷ " + d + " = " + S.comma(E) + " V/m.", steps: ["The field between plates is uniform.", "E = V ÷ d = " + S.comma(E) + " V/m."], trap: "A smaller gap gives a stronger field for the same voltage." }; } },
    ps("When a negatively charged rod is brought near the cap of an uncharged gold leaf electroscope, the leaf diverges. This is because", "electrons are driven from the cap to the leaf and the stem", "positive charges move to the leaf", "the rod gives its charge to the cap by contact", "the leaf is attracted by the rod",
      "The negative rod repels electrons in the cap down to the leaf and stem. Both leaf and stem become negative and repel each other. No charge is transferred.", "This is charging by induction. The charge induced on the leaf is the same sign as the rod and the cap has the opposite sign.", null),
    ps("The force between two point charges is F. If the distance between them is doubled, the force becomes", "F/4", "F/2", "2F", "4F",
      "The force is inversely proportional to the square of the distance, so doubling the distance makes the force one quarter.", "It is an inverse square law.",
      [["The force between two charges is F. If the distance is halved, the force becomes", "4F", "2F", "F/2", "F/4", "Halving the distance multiplies the force by 2² = 4."]]),
    ps("A lightning conductor has pointed spikes because", "charge collects most densely at points, and leaks away into the air", "points are better conductors", "they are cheaper to make", "points reflect lightning",
      "The charge density is greatest at points, so the field there is strong enough to ionise the air. Charged air particles neutralise the cloud charge slowly and safely.", "The spikes discharge the air. They do not attract lightning.", null),
    ps("No work is done in moving a charge along an equipotential surface because", "the potential difference between the points is zero", "the force is zero", "the charge is zero", "the field is always zero",
      "Work = q × potential difference. On an equipotential surface the potential difference is zero, so no work is done.", "The field may not be zero, but it is perpendicular to the surface, so the force does no work along it.", null),
    ps("Which statement about electric field lines is correct?", "They start on positive charges and end on negative charges", "They start on negative charges and end on positive charges", "They can cross each other", "They are closer together where the field is weaker",
      "By convention the field lines show the direction of the force on a positive charge, so they leave positive charges and enter negative charges. They never cross.", "Closer lines mean a stronger field.", null)
  ];

  
  Q.capacitors = [
    { gen: function (R, S) { var q = R.pick([20, 50, 100]), V = R.pick([10, 20, 50]), C = q / V;
        return { q: "A capacitor holds a charge of " + q + " μC when the potential difference across it is " + V + " V. Find its capacitance.", correct: N(C) + " μF",
          wrong: S.distract(N(C) + " μF", [N(q * V) + " μF", N(V / q) + " μF", N(C * 10) + " μF", N(C / 10) + " μF"]),
          explanation: "C = Q ÷ V = " + q + " ÷ " + V + " = " + N(C) + " μF.", steps: ["C = Q ÷ V.", q + " ÷ " + V + " = " + N(C) + " μF."], trap: "Capacitance is charge divided by voltage. The unit stays in microfarads when the charge is in microcoulombs." }; } },
    { gen: function (R, S) { var C = R.pick([2, 10, 100]), V = R.pick([10, 20, 50]), W = 0.5 * C * 1e-6 * V * V;
        return { q: "Find the energy stored in a " + C + " μF capacitor that is charged to " + V + " V.", correct: sci(S, W, "J"),
          wrong: S.distract(sci(S, W, "J"), [sci(S, C * 1e-6 * V * V, "J"), sci(S, 0.5 * C * 1e-6 * V, "J"), sci(S, W * 1000, "J"), sci(S, W / 1000, "J")]),
          explanation: "W = ½CV² = ½ × " + C + " × 10⁻⁶ × " + V + "² = " + sci(S, W, "J") + ".", steps: ["Use W = ½CV².", "V² = " + V * V + ".", "W = ½ × " + C + " × 10⁻⁶ × " + V * V + " = " + sci(S, W, "J") + "."], trap: "Square the voltage and keep the half." }; } },
    { gen: function (R, S) { var t = R.pick([[6, 3, 2], [4, 4, 2], [10, 10, 5], [12, 6, 4], [2, 2, 1]]), a = t[0], b = t[1], C = t[2];
        return { q: "Two capacitors of " + a + " μF and " + b + " μF are connected in series. Find the total capacitance.", correct: C + " μF",
          wrong: S.distract(C + " μF", [(a + b) + " μF", N(a * b) + " μF", N((a + b) / 2) + " μF", N(C * 2) + " μF"]),
          explanation: "1/C = 1/" + a + " + 1/" + b + " = " + N(1 / a + 1 / b) + ", so C = " + C + " μF.", steps: ["For series capacitors add the reciprocals.", "1/C = 1/" + a + " + 1/" + b + ".", "C = " + C + " μF."], trap: "The series total is always smaller than the smallest capacitor." }; } },
    { gen: function (R, S) { var a = R.pick([2, 4, 6, 10]), b = R.pick([3, 5, 8]), C = a + b;
        return { q: "Two capacitors of " + a + " μF and " + b + " μF are connected in parallel. Find the total capacitance.", correct: C + " μF",
          wrong: S.distract(C + " μF", [N(a * b / (a + b)) + " μF", N(a * b) + " μF", N(C / 2) + " μF", N(C * 2) + " μF"]),
          explanation: "In parallel the capacitances add: " + a + " + " + b + " = " + C + " μF.", steps: ["Parallel capacitors add directly.", a + " + " + b + " = " + C + " μF."], trap: "Do not mix up the series and parallel rules." }; } },
    { gen: function (R, S) { var t = R.pick([[3, 6, 9, 2, 18], [4, 4, 12, 2, 24], [6, 12, 12, 4, 48], [2, 2, 10, 1, 10]]), a = t[0], b = t[1], V = t[2], C = t[3], Qq = t[4];
        return { q: "Two capacitors of " + a + " μF and " + b + " μF are connected in series across a " + V + " V supply. Find the charge on each capacitor.", correct: Qq + " μC",
          wrong: S.distract(Qq + " μC", [(a + b) * V + " μC", N(a * V) + " μC", N(b * V) + " μC", N(Qq / 2) + " μC"]),
          explanation: "The total capacitance is " + C + " μF, since 1/C = 1/" + a + " + 1/" + b + ". The charge on the combination is Q = CV = " + C + " × " + V + " = " + Qq + " μC. In series each capacitor holds this same charge.", steps: ["1/C = 1/" + a + " + 1/" + b + ", so C = " + C + " μF.", "Q = CV = " + C + " × " + V + " = " + Qq + " μC.", "Series capacitors carry equal charge."], trap: "In series the charge is the same on each. It is the voltage that is shared." }; } },
    { gen: function (R, S) { var Rr = R.pick([1, 2, 5]), C = R.pick([10, 20, 100]), t = Rr * 1e3 * C * 1e-6;
        return { q: "A capacitor of " + C + " μF is charged through a resistor of " + Rr + " kΩ. Find the time constant of the circuit.", correct: N(t, 4) + " s",
          wrong: S.distract(N(t, 4) + " s", [N(t * 1000, 4) + " s", N(t / 1000, 4) + " s", N(t * 10, 4) + " s", N(t / 10, 4) + " s"]),
          explanation: "τ = RC = " + Rr * 1000 + " × " + C + " × 10⁻⁶ = " + N(t, 4) + " s.", steps: ["Convert: R = " + Rr * 1000 + " Ω and C = " + C + " × 10⁻⁶ F.", "τ = RC = " + N(t, 4) + " s."], trap: "Change kilohms and microfarads to ohms and farads." }; } },
    ps("The capacitance of a parallel plate capacitor is increased by", "inserting a dielectric between the plates", "moving the plates further apart", "reducing the area of the plates", "removing the insulator",
      "A dielectric reduces the field between the plates and lets more charge be stored for the same voltage. C also rises when the area is larger or the separation is smaller.", "C = ε₀A ÷ d for air. Bigger A and smaller d give a larger capacitance.", null),
    ps("If the potential difference across a capacitor is doubled, the energy stored becomes", "four times as large", "twice as large", "half as large", "unchanged",
      "W = ½CV², so the energy is proportional to V². Doubling V multiplies W by 4.", "Energy goes with the square of the voltage.", null),
    ps("One farad is equal to one", "coulomb per volt", "volt per coulomb", "joule per coulomb", "ampere per second",
      "From C = Q ÷ V, one farad is one coulomb for each volt.", "A farad is a very large unit, so microfarads are common.", null),
    ps("Which of these is a use of a capacitor?", "Smoothing the output of a rectifier", "Increasing the current in a circuit", "Producing a direct current", "Measuring a magnetic field",
      "A capacitor stores charge and releases it as the voltage falls, which smooths the ripple of a rectified supply. It is also used for tuning radios and in camera flash units.", "A capacitor blocks steady direct current once it is charged.", null),
    ps("Capacitors in series all carry", "the same charge", "the same voltage", "the same capacitance", "the same energy",
      "The same current flows for the same time through each capacitor in series, so each has the same charge. The voltages add up to the supply voltage.", "In parallel it is the voltage that is the same.", null)
  ];

  
  Q.cells = [
    { gen: function (R, S) { var E = R.pick([6, 9, 12]), I = R.pick([1, 2, 3]), r = R.pick([0.5, 1]), V = E - I * r;
        return { q: "A cell of e.m.f. " + E + " V and internal resistance " + r + " Ω delivers a current of " + I + " A. Find the terminal voltage.", correct: N(V) + " V",
          wrong: S.distract(N(V) + " V", [E + " V", N(E + I * r) + " V", N(I * r) + " V", N(E / I) + " V"]),
          explanation: "The lost volts are Ir = " + I + " × " + r + " = " + N(I * r) + " V. V = E − Ir = " + E + " − " + N(I * r) + " = " + N(V) + " V.", steps: ["Lost volts = I × r = " + N(I * r) + " V.", "V = E − Ir = " + N(V) + " V."], trap: "The terminal voltage is less than the e.m.f. when the cell supplies current." }; } },
    { gen: function (R, S) { var t = R.pick([[12, 5, 1, 2], [6, 2, 1, 2], [9, 4, 2, 1.5], [12, 3, 1, 3], [3, 4, 1, 0.6]]), E = t[0], Rr = t[1], r = t[2], I = t[3];
        return { q: "A cell of e.m.f. " + E + " V and internal resistance " + r + " Ω is connected to an external resistor of " + Rr + " Ω. Find the current in the circuit.", correct: I + " A",
          wrong: S.distract(I + " A", [N(E / Rr) + " A", N(E / r) + " A", N(E / (Rr - r)) + " A", N(E * (Rr + r)) + " A"]),
          explanation: "I = E ÷ (R + r) = " + E + " ÷ (" + Rr + " + " + r + ") = " + E + " ÷ " + (Rr + r) + " = " + I + " A.", steps: ["Total resistance = " + Rr + " + " + r + " = " + (Rr + r) + " Ω.", "I = " + E + " ÷ " + (Rr + r) + " = " + I + " A."], trap: "Include the internal resistance in the total." }; } },
    { gen: function (R, S) { var E = R.pick([1.5, 2, 6]), I = R.pick([0.5, 1, 2]), d = R.pick([0.1, 0.2, 0.5]), r = d / I;
        return { q: "A cell of e.m.f. " + E + " V has a terminal voltage of " + N(E - d) + " V when it delivers a current of " + I + " A. Find its internal resistance.", correct: N(r) + " Ω",
          wrong: S.distract(N(r) + " Ω", [N((E - d) / I) + " Ω", N(E / I) + " Ω", N(d * I) + " Ω", N(r * 2) + " Ω"]),
          explanation: "Lost volts = " + E + " − " + N(E - d) + " = " + d + " V. r = lost volts ÷ I = " + d + " ÷ " + I + " = " + N(r) + " Ω.", steps: ["Lost volts = E − V = " + d + " V.", "r = " + d + " ÷ " + I + " = " + N(r) + " Ω."], trap: "Divide the lost volts, not the terminal voltage, by the current." }; } },
    { gen: function (R, S) { var n = R.pick([2, 3, 4, 6]), e = R.pick([1.5, 2]), E = n * e;
        return { q: "Find the total e.m.f. of " + n + " identical cells, each of e.m.f. " + e + " V, joined in series.", correct: N(E) + " V",
          wrong: S.distract(N(E) + " V", [N(e) + " V", N(e / n) + " V", N(E * 2) + " V", N(e + n) + " V"]),
          explanation: "For cells in series the e.m.f.s add: " + n + " × " + e + " = " + N(E) + " V.", steps: ["Series cells add their e.m.f.", n + " × " + e + " = " + N(E) + " V."], trap: "In parallel the e.m.f. would stay at " + e + " V." }; } },
    { gen: function (R, S) { var n = R.pick([2, 4, 5]), r = R.pick([0.5, 1, 2]), rt = r / n;
        return { q: "Find the total internal resistance of " + n + " identical cells, each of internal resistance " + r + " Ω, joined in parallel.", correct: N(rt) + " Ω",
          wrong: S.distract(N(rt) + " Ω", [N(r * n) + " Ω", N(r) + " Ω", N(rt * 2) + " Ω", N(r + n) + " Ω"]),
          explanation: "For identical cells in parallel the internal resistance is r ÷ n = " + r + " ÷ " + n + " = " + N(rt) + " Ω.", steps: ["Resistances in parallel give r ÷ n for n equal ones.", r + " ÷ " + n + " = " + N(rt) + " Ω."], trap: "In series the internal resistance would be nr." }; } },
    ps("The e.m.f. of a cell is best described as", "the energy converted per unit charge in driving charge round the whole circuit", "the voltage across the external resistor", "the force the cell exerts", "the current the cell can give",
      "E.m.f. is the energy given by the cell to each coulomb of charge, including the energy used inside the cell.", "The terminal voltage is less than the e.m.f. when current flows.", null),
    ps("The voltmeter reading across a cell on open circuit is the", "e.m.f. of the cell", "lost volts", "terminal voltage under load", "internal resistance",
      "With no current, nothing is lost in the internal resistance, so the high resistance voltmeter reads the e.m.f.", "When current flows, the voltmeter reads the terminal voltage, which is smaller.", null),
    ps("In a Leclanché cell, manganese dioxide is used to", "remove the hydrogen bubbles from the carbon rod", "prevent local action", "increase the e.m.f.", "make the zinc dissolve",
      "Hydrogen bubbles collect on the carbon rod and raise the internal resistance. This is polarisation, and manganese dioxide is the depolariser that oxidises the hydrogen.", "Local action is prevented by amalgamating the zinc with mercury.", null),
    ps("Local action in a simple cell is prevented by", "amalgamating the zinc with mercury", "adding manganese dioxide", "using a stronger acid", "using a larger carbon rod",
      "Impurities in the zinc form tiny cells that waste the zinc. Coating it with mercury covers the impurities, so the zinc only dissolves when current flows.", "Polarisation and local action are different problems with different cures.", null),
    ps("A lead acid accumulator is a secondary cell. This means that it", "can be recharged by passing a current through it in the opposite direction", "cannot be recharged", "has no e.m.f.", "works only once",
      "A secondary cell has reversible chemical changes, so it can be recharged. A primary cell cannot.", "The lead acid cell has an e.m.f. of about 2 V and a very low internal resistance.", null),
    ps("The maximum power is delivered to an external resistor when its resistance is", "equal to the internal resistance of the cell", "zero", "very large", "twice the internal resistance",
      "For a cell of e.m.f. E and internal resistance r, the power in an external resistor R is greatest when R = r.", "At R = 0 the power in the external resistor is zero, and at very large R the current is nearly zero.", null, "uni")
  ];

  Q.resistivity = [
    { gen: function (R, S) { var rho = R.pick([[1.7e-8, "copper"], [2.8e-8, "aluminium"], [5e-7, "constantan"]]), L = R.pick([5, 10, 20]), A = R.pick([1e-6, 2e-6, 5e-7]), r = rho[0] * L / A;
        return { q: "Find the resistance of a " + rho[1] + " wire of length " + L + " m and cross sectional area " + sci(S, A, "m²") + ". The resistivity of " + rho[1] + " is " + sci(S, rho[0], "Ω m") + ".", correct: N(r, 3) + " Ω",
          wrong: S.distract(N(r, 3) + " Ω", [N(r * 10, 3) + " Ω", N(r / 10, 3) + " Ω", N(rho[0] * A / L * 1e8, 3) + " Ω", N(r * 2, 3) + " Ω"]),
          explanation: "R = ρL ÷ A = " + sci(S, rho[0]) + " × " + L + " ÷ " + sci(S, A) + " = " + N(r, 3) + " Ω.", steps: ["Use R = ρL ÷ A.", "ρL = " + sci(S, rho[0] * L) + ".", "Divide by A: " + N(r, 3) + " Ω."], trap: "A is in the bottom. A thicker wire has less resistance." }; } },
    { gen: function (R, S) { var Rr = R.pick([2, 4, 5]), A = R.pick([1e-6, 2e-6]), L = R.pick([1, 2, 4]), rho = Rr * A / L;
        return { q: "A wire of length " + L + " m and cross sectional area " + sci(S, A, "m²") + " has a resistance of " + Rr + " Ω. Find the resistivity of the material.", correct: sci(S, rho, "Ω m"),
          wrong: S.distract(sci(S, rho, "Ω m"), [sci(S, Rr * L / A, "Ω m"), sci(S, rho * 1000, "Ω m"), sci(S, rho / 1000, "Ω m"), sci(S, Rr / (A * L), "Ω m")]),
          explanation: "ρ = RA ÷ L = " + Rr + " × " + sci(S, A) + " ÷ " + L + " = " + sci(S, rho, "Ω m") + ".", steps: ["Rearrange R = ρL ÷ A to ρ = RA ÷ L.", Rr + " × " + sci(S, A) + " ÷ " + L + " = " + sci(S, rho, "Ω m") + "."], trap: "Multiply by the area and divide by the length." }; } },
    { gen: function (R, S) { var t = R.pick([[12, 2, 4, 8], [9, 1, 2, 6], [6, 3, 3, 3], [10, 4, 1, 2], [12, 6, 2, 3]]), V = t[0], r1 = t[1], r2 = t[2], o = t[3];
        return { q: "Two resistors of " + r1 + " kΩ and " + r2 + " kΩ are connected in series across a " + V + " V supply. Find the voltage across the " + r2 + " kΩ resistor.", correct: o + " V",
          wrong: S.distract(o + " V", [N(V - o) + " V", N(V * r1 / (r1 + r2)) + " V", V + " V", N(V / 2) + " V"]),
          explanation: "V₂ = V × R₂ ÷ (R₁ + R₂) = " + V + " × " + r2 + " ÷ " + (r1 + r2) + " = " + o + " V.", steps: ["The current is the same in both: I = " + V + " ÷ " + (r1 + r2) + " kΩ.", "V₂ = I × " + r2 + " kΩ = " + o + " V."], trap: "The larger resistor takes the larger share of the voltage." }; } },
    { gen: function (R, S) { var t = R.pick([[50, 10, 0.51, 1], [20, 25, 1.025, 0.5], [100, 5, 0.255, 2]]), G = t[0], Ig = t[1], I = t[2], Sh = t[3];
        return { q: "A galvanometer has a resistance of " + G + " Ω and gives full scale deflection for a current of " + Ig + " mA. What shunt must be connected in parallel with it to make an ammeter that reads up to " + I + " A?", correct: Sh + " Ω",
          wrong: S.distract(Sh + " Ω", [N(G * Ig) + " Ω", N(Sh * 10) + " Ω", N(Sh / 10) + " Ω", N(G) + " Ω"]),
          explanation: "S = I_g G ÷ (I − I_g) = (" + Ig / 1000 + " × " + G + ") ÷ (" + I + " − " + Ig / 1000 + ") = " + N(Ig * G / 1000) + " ÷ " + N(I - Ig / 1000, 3) + " = " + Sh + " Ω.", steps: ["The shunt carries I − Ig = " + N(I - Ig / 1000, 3) + " A.", "Its voltage equals the galvanometer’s: " + Ig / 1000 + " × " + G + " = " + N(Ig * G / 1000) + " V.", "S = " + N(Ig * G / 1000) + " ÷ " + N(I - Ig / 1000, 3) + " = " + Sh + " Ω."], trap: "A shunt is a small resistance in parallel. Use amperes, not milliamperes." }; } },
    { gen: function (R, S) { var t = R.pick([[50, 10, 10, 950], [100, 5, 10, 1900], [50, 10, 5, 450], [20, 25, 5, 180]]), G = t[0], Ig = t[1], V = t[2], Rm = t[3];
        return { q: "A galvanometer of resistance " + G + " Ω gives full scale deflection for " + Ig + " mA. What resistance must be connected in series with it to make a voltmeter reading up to " + V + " V?", correct: Rm + " Ω",
          wrong: S.distract(Rm + " Ω", [N(V / (Ig / 1000)) + " Ω", N(Rm + G) + " Ω", N(Rm / 10) + " Ω", N(G * V) + " Ω"]),
          explanation: "Total resistance needed = V ÷ I_g = " + V + " ÷ " + Ig / 1000 + " = " + V / (Ig / 1000) + " Ω. The multiplier is " + V / (Ig / 1000) + " − " + G + " = " + Rm + " Ω.", steps: ["Total resistance = V ÷ Ig = " + V / (Ig / 1000) + " Ω.", "Subtract the galvanometer resistance: " + Rm + " Ω."], trap: "Subtract the resistance of the galvanometer from the total." }; } },
    { gen: function (R, S) { var l = R.pick([40, 25, 60, 50]), Rr = R.pick([6, 12, 9]), X = Rr * l / (100 - l);
        return { q: "In a meter bridge, an unknown resistance X is in the left gap and a resistance of " + Rr + " Ω is in the right gap. The galvanometer shows zero when the jockey is " + l + " cm from the left end. Find X.", correct: N(X) + " Ω",
          wrong: S.distract(N(X) + " Ω", [N(Rr * (100 - l) / l) + " Ω", N(Rr * l / 100) + " Ω", N(Rr * 100 / l) + " Ω", N(Rr + l) + " Ω"]),
          explanation: "X ÷ R = l ÷ (100 − l), so X = " + Rr + " × " + l + " ÷ " + (100 - l) + " = " + N(X) + " Ω.", steps: ["The right part of the wire is 100 − " + l + " = " + (100 - l) + " cm.", "X = " + Rr + " × " + l + " ÷ " + (100 - l) + " = " + N(X) + " Ω."], trap: "X goes with the length on its own side of the jockey." }; } },
    ps("A wire has resistance R. A second wire of the same material and length has twice the diameter. Its resistance is", "R/4", "R/2", "2R", "4R",
      "Doubling the diameter multiplies the area by four, and R is inversely proportional to the area, so the resistance is R ÷ 4.", "Area depends on the square of the diameter.",
      [["The length of a wire is doubled and its radius is also doubled. Its resistance becomes", "R/2", "R", "2R", "R/4", "R is proportional to L and inversely proportional to r². So the new resistance is R × 2 ÷ 4 = R/2."]]),
    ps("An ammeter has a very low resistance and is connected", "in series with the component", "in parallel with the component", "across the supply only", "in series with the voltmeter",
      "The ammeter must carry all the current and add as little resistance as possible, so it is connected in series. A voltmeter is connected in parallel and has a very high resistance.", "Low resistance in series, high resistance in parallel.", null),
    ps("As the temperature of a metal wire rises, its resistance", "increases", "decreases", "stays the same", "falls to zero",
      "The atoms vibrate more, so the electrons are scattered more often and the resistance rises. A thermistor behaves the opposite way.", "A negative coefficient thermistor has a resistance that falls as the temperature rises.",
      [["The resistance of a thermistor", "decreases as its temperature increases", "increases as its temperature increases", "does not depend on temperature", "is zero at room temperature", "A thermistor is a semiconductor, in which more charge carriers are freed as the temperature rises."]]),
    ps("The unit of resistivity is the", "ohm metre", "ohm per metre", "ohm", "siemens",
      "From ρ = RA ÷ L, the unit is Ω × m² ÷ m = Ω m.", "Do not confuse resistivity with resistance.", null),
    ps("A conductor that obeys Ohm’s law gives a graph of current against voltage that is", "a straight line through the origin", "a curve that bends upward", "a horizontal line", "a curve that bends downward",
      "Ohm’s law says V is proportional to I at constant temperature, so I against V is a straight line through the origin.", "A filament lamp gives a curve because its temperature rises.", null)
  ];

   Q.magnetism = [
    ps("The only sure test to show that a bar of metal is a magnet is that it", "repels one pole of a compass needle", "attracts iron filings", "attracts a nail", "attracts one pole of a compass needle",
      "An unmagnetised piece of iron is attracted by both poles of a magnet. Only a magnet can repel another magnet.", "Attraction is not a reliable test. Repulsion is.", null),
    ps("According to the domain theory, an unmagnetised piece of iron has domains that", "point in random directions and cancel each other", "all point in the same direction", "do not exist", "are all north poles",
      "In a magnet the domains are lined up. In an unmagnetised piece they point in all directions, so their effects cancel.", "Magnetisation lines up the domains.", null),
    ps("A magnet can be demagnetised by", "heating it strongly or hammering it", "stroking it with another magnet in one direction", "placing it in a solenoid carrying direct current", "cooling it",
      "Heating and hammering shake the domains into disorder. A slowly reducing alternating current in a solenoid does the same.", "Stroking and direct current make magnets.", null),
    ps("Soft iron is used for the core of an electromagnet because it", "is easily magnetised and loses its magnetism easily", "retains its magnetism permanently", "has a high resistance", "is a good insulator",
      "An electromagnet must be switched on and off. Soft iron gains and loses its magnetism quickly. Steel keeps it and is used for permanent magnets.", "Permanent magnets use steel or alloys such as alnico.", null),
    ps("The angle of dip at the magnetic poles of the Earth is", "90°", "0°", "45°", "180°",
      "At the magnetic poles, the Earth’s field is vertical, so the angle between the field and the horizontal is 90°. At the magnetic equator it is 0°.", "The angle of declination is between the magnetic and the geographic meridians.", null),
    ps("The angle between the geographic meridian and the magnetic meridian at a place is called the", "angle of declination", "angle of dip", "angle of incidence", "angle of deviation",
      "The compass needle does not point exactly towards the geographic north. The difference is the declination or magnetic variation.", "Dip is the angle between the field and the horizontal.", null),
    ps("A neutral point is a point where", "the resultant magnetic field is zero", "the field is strongest", "the magnet has no poles", "the field lines are parallel",
      "At a neutral point the field of the magnet is equal and opposite to the horizontal field of the Earth, so the net field is zero.", "A compass needle placed there points in any direction.", null),
    ps("Which of these materials is NOT attracted by a magnet?", "Copper", "Iron", "Cobalt", "Nickel",
      "Iron, cobalt and nickel are ferromagnetic. Copper is not.", "Steel is an alloy of iron and is magnetic.", null),
    ps("The strength of an electromagnet is increased by", "increasing the number of turns, the current and adding a soft iron core", "reducing the current", "removing the iron core", "using a thinner wire only",
      "More turns, more current and a soft iron core all produce a stronger magnetic field.", "Each of these changes works independently.", null),
    ps("Bar magnets are stored in pairs with soft iron keepers across their ends in order to", "prevent loss of magnetism by self demagnetisation", "make them heavier", "increase their strength", "prevent rust",
      "The keepers complete the magnetic circuit so that the domains stay lined up and the magnets do not weaken.", "Unlike poles are placed side by side.", null),
    ps("A solenoid carries a current, and as you look at one end the current flows clockwise. That end is a", "south pole", "north pole", "neutral point", "pole that depends on the length",
      "Clockwise current gives a south pole, and anticlockwise current gives a north pole, as seen from that end.", "Remember: clockwise is south.", null),
    ps("Magnetic field lines", "never cross each other and are closest where the field is strongest", "can cross at neutral points only", "are closest where the field is weakest", "run from south to north outside the magnet",
      "Field lines leave the north pole and enter the south pole outside the magnet. They never cross, and a crowded region is a strong field.", "A crossing would mean two directions of the field at one point.", null)
  ];

  Q.motors = [
    { gen: function (R, S) { var t = R.pick([[0.5, 4, 0.2], [0.2, 5, 0.1], [0.4, 2, 0.5], [1, 3, 0.1], [0.1, 10, 0.3]]), B = t[0], I = t[1], L = t[2], F = B * I * L;
        return { q: "A wire " + L + " m long carries a current of " + I + " A at right angles to a magnetic field of " + B + " T. Find the force on the wire.", correct: N(F) + " N",
          wrong: S.distract(N(F) + " N", [N(B * I / L) + " N", N(F * 10) + " N", N(F / 10) + " N", N(B + I + L) + " N"]),
          explanation: "F = BIL = " + B + " × " + I + " × " + L + " = " + N(F) + " N.", steps: ["The wire is at right angles to the field, so F = BIL.", B + " × " + I + " × " + L + " = " + N(F) + " N."], trap: "Multiply all three. The length is the part of the wire in the field." }; } },
    { gen: function (R, S) { var I = R.pick([5, 10, 20]), r = R.pick([0.05, 0.1, 0.2]), B = 2e-7 * I / r;
        return { q: "A long straight wire carries a current of " + I + " A. Find the magnetic field at a distance of " + r + " m from the wire. (μ₀ = 4π × 10⁻⁷ T m/A)", correct: sci(S, B, "T"),
          wrong: S.distract(sci(S, B, "T"), [sci(S, B * 10, "T"), sci(S, B / 10, "T"), sci(S, B * Math.PI, "T"), sci(S, B * 2, "T")]),
          explanation: "B = μ₀I ÷ 2πr = (4π × 10⁻⁷ × " + I + ") ÷ (2π × " + r + ") = 2 × 10⁻⁷ × " + I + " ÷ " + r + " = " + sci(S, B, "T") + ".", steps: ["The π cancels: B = 2 × 10⁻⁷ × I ÷ r.", "= 2 × 10⁻⁷ × " + I + " ÷ " + r + " = " + sci(S, B, "T") + "."], trap: "The field falls as the distance from the wire rises. Remember the 2 in the denominator, which makes 2 × 10⁻⁷." }; } },
    { gen: function (R, S) { var n = R.pick([500, 1000, 2000]), I = R.pick([1, 2, 5]), c = 4 * n * I * 1e-7;
        return { q: "A long solenoid has " + S.comma(n) + " turns per metre and carries a current of " + I + " A. Find the magnetic field inside it. (μ₀ = 4π × 10⁻⁷ T m/A)", correct: sci(S, c) + "π T",
          wrong: S.distract(sci(S, c) + "π T", [sci(S, c * 10) + "π T", sci(S, c / 10) + "π T", sci(S, c * 2) + "π T", sci(S, c / 2) + "π T"]),
          explanation: "B = μ₀nI = 4π × 10⁻⁷ × " + S.comma(n) + " × " + I + " = " + sci(S, c) + "π T.", steps: ["B = μ₀ n I.", "4 × 10⁻⁷ × " + S.comma(n * I) + " = " + sci(S, c) + ".", "So B = " + sci(S, c) + "π T."], trap: "n is the number of turns per metre, not the total number of turns." }; } },
    { gen: function (R, S) { var N1 = R.pick([50, 100, 200]), B = R.pick([0.1, 0.2, 0.5]), I = R.pick([1, 2, 4]), A = R.pick([0.01, 0.02]), t = N1 * B * I * A;
        return { q: "A rectangular coil of " + N1 + " turns and area " + A + " m² carries a current of " + I + " A in a magnetic field of " + B + " T, with the plane of the coil parallel to the field. Find the torque on the coil.", correct: N(t) + " N m",
          wrong: S.distract(N(t) + " N m", [N(t * 10) + " N m", N(t / 10) + " N m", N(B * I * A) + " N m", N(t / N1 * 2) + " N m"]),
          explanation: "τ = nBIA = " + N1 + " × " + B + " × " + I + " × " + A + " = " + N(t) + " N m.", steps: ["Use τ = nBIA.", N1 + " × " + B + " × " + I + " × " + A + " = " + N(t) + " N m."], trap: "Do not forget the number of turns." }; } },
    ps("Fleming’s left hand rule is used to find the direction of", "the force on a current carrying conductor in a magnetic field", "the current induced in a moving conductor", "the field round a straight wire", "the poles of a solenoid",
      "The thumb, first finger and second finger give the directions of the force, the field and the current, in that order for Thrust, Field and Current.", "The right hand rule is used for the induced current in generators.", null),
    ps("Two long parallel wires carry currents in the same direction. The wires", "attract each other", "repel each other", "do not interact", "turn at right angles",
      "Parallel currents in the same direction attract each other. Opposite currents repel.", "This force is used to define the ampere.", null),
    ps("In a d.c. motor, the function of the commutator is to", "reverse the current in the coil every half turn", "increase the voltage", "reduce friction", "supply the magnetic field",
      "The split ring commutator reverses the current each time the coil passes the vertical position, so the torque is always in the same direction.", "Without it the coil would swing back and forth.", null),
    ps("The scale of a moving coil galvanometer is uniform because the coil moves in", "a radial magnetic field", "a uniform magnetic field", "no magnetic field", "an electric field",
      "A radial field, produced by curved pole pieces and a soft iron core, keeps the plane of the coil always parallel to the field. The torque depends only on the current.", "Hair springs provide the restoring torque.", null),
    ps("The sensitivity of a moving coil galvanometer is increased by", "using more turns on the coil and weaker hair springs", "using fewer turns", "using stiffer springs", "using a weaker magnet",
      "More turns or a stronger magnet increase the torque for a given current. Weaker springs give a bigger deflection for the same torque.", "Sensitivity is the deflection per unit current.", null),
    ps("A charged particle moves at right angles to a uniform magnetic field. Its path is", "a circle", "a straight line", "a parabola", "a spiral that grows larger",
      "The force Bqv is always at right angles to the velocity and so does no work and cannot change the speed. It provides the centripetal force for circular motion.", "The radius is r = mv ÷ qB.", null, "uni"),
    ps("Which device uses an electromagnet to work?", "An electric bell", "A thermometer", "A simple pendulum", "A bimetallic strip",
      "In an electric bell, the electromagnet attracts the iron armature, which breaks the circuit, and the spring pulls it back again. The cycle repeats. Relays and cranes also use electromagnets.", "A relay uses a small current to switch a larger one.", null),
    ps("The unit of magnetic flux density is the", "tesla", "weber", "henry", "farad",
      "The tesla (T) is one newton per ampere metre. The weber is the unit of magnetic flux.", "B is the flux density. Flux is the product of B and the area.", null)
  ];

  
  // ======================= BATCH E2: INDUCTION, AC, CONDUCTION, ELECTRONICS, ATOMIC, NUCLEAR =======================
  Q.induction = [
    { gen: function (R, S) { var t = R.pick([[100, 0.04, 0.2], [200, 0.05, 0.1], [50, 0.2, 0.5], [500, 0.01, 0.05], [300, 0.02, 0.1]]), n = t[0], dp = t[1], dt = t[2], E = n * dp / dt;
        return { q: "A coil of " + n + " turns has the magnetic flux through it change by " + dp + " Wb in " + dt + " s. Find the average induced e.m.f.", correct: N(E) + " V",
          wrong: S.distract(N(E) + " V", [N(dp / dt) + " V", N(E * 10) + " V", N(E / 10) + " V", N(n * dp * dt) + " V"]),
          explanation: "E = N ΔΦ ÷ Δt = " + n + " × " + dp + " ÷ " + dt + " = " + N(E) + " V.", steps: ["Use Faraday's law: E = N ΔΦ ÷ Δt.", n + " × " + dp + " = " + N(n * dp) + ".", "Divide by " + dt + ": " + N(E) + " V."], trap: "Divide by the time taken, and include the number of turns." }; } },
    { gen: function (R, S) { var t = R.pick([[240, 600, 100], [240, 50, 10], [120, 200, 400], [12, 100, 1000], [110, 500, 50]]), Vp = t[0], Np = t[1], Ns = t[2], Vs = Vp * Ns / Np;
        return { q: "A transformer has " + Np + " turns on the primary and " + Ns + " turns on the secondary. The primary voltage is " + Vp + " V. Find the secondary voltage.", correct: N(Vs) + " V",
          wrong: S.distract(N(Vs) + " V", [N(Vp * Np / Ns) + " V", N(Vp + Ns - Np) + " V", N(Vs * 10) + " V", N(Vs / 10) + " V"]),
          explanation: "Vs = Vp × Ns ÷ Np = " + Vp + " × " + Ns + " ÷ " + Np + " = " + N(Vs) + " V.", steps: ["Vs ÷ Vp = Ns ÷ Np.", "Vs = " + Vp + " × " + Ns + " ÷ " + Np + " = " + N(Vs) + " V."], trap: "The secondary voltage goes with the secondary turns. Do not invert the ratio." }; } },
    { gen: function (R, S) { var t = R.pick([[240, 12, 5], [220, 22, 2], [100, 20, 10], [240, 24, 8]]), Vp = t[0], Vs = t[1], Is = t[2], Ip = Vs * Is / Vp;
        return { q: "An ideal transformer steps " + Vp + " V down to " + Vs + " V. The secondary current is " + Is + " A. Find the primary current.", correct: N(Ip) + " A",
          wrong: S.distract(N(Ip) + " A", [N(Is * Vp / Vs) + " A", N(Is) + " A", N(Ip * 10) + " A", N(Vp / Vs) + " A"]),
          explanation: "For an ideal transformer the power is the same on both sides: VpIp = VsIs. Ip = " + Vs + " × " + Is + " ÷ " + Vp + " = " + N(Ip) + " A.", steps: ["Output power = " + Vs + " × " + Is + " = " + Vs * Is + " W.", "Input power is equal, so Ip = " + Vs * Is + " ÷ " + Vp + " = " + N(Ip) + " A."], trap: "A step down transformer has a smaller current in the primary than in the secondary." }; } },
    { gen: function (R, S) { var t = R.pick([[100, 80, 80], [200, 150, 75], [500, 450, 90], [60, 45, 75], [1000, 950, 95]]), Pi = t[0], Po = t[1], eff = t[2];
        return { q: "The power input to a transformer is " + Pi + " W and the output is " + Po + " W. Find its efficiency.", correct: eff + "%",
          wrong: S.distract(eff + "%", [N(Pi - Po) + "%", N(100 - eff) + "%", N(Pi / Po * 100) + "%", N(eff / 2) + "%"]),
          explanation: "Efficiency = (output ÷ input) × 100 = (" + Po + " ÷ " + Pi + ") × 100 = " + eff + "%.", steps: ["Output ÷ input = " + Po + " ÷ " + Pi + " = " + N(Po / Pi) + ".", "Times 100 gives " + eff + "%."], trap: "Efficiency is the output divided by the input. It cannot be more than 100 percent." }; } },
    { gen: function (R, S) { var B = R.pick([0.2, 0.5, 1]), L = R.pick([0.4, 0.5, 2]), v = R.pick([2, 5, 10]), E = B * L * v;
        return { q: "A straight conductor " + L + " m long moves at " + v + " m/s at right angles to a magnetic field of " + B + " T. Find the e.m.f. induced between its ends.", correct: N(E) + " V",
          wrong: S.distract(N(E) + " V", [N(B * L / v) + " V", N(E * 10) + " V", N(E / 10) + " V", N(B + L + v) + " V"]),
          explanation: "E = BLv = " + B + " × " + L + " × " + v + " = " + N(E) + " V.", steps: ["The conductor cuts the field at right angles, so E = BLv.", B + " × " + L + " × " + v + " = " + N(E) + " V."], trap: "Multiply all three. The speed is in m/s." }; } },
    ps("Lenz's law is a consequence of the conservation of", "energy", "charge", "momentum", "mass",
      "The induced current opposes the change that produces it, so work must be done against it, and that work becomes electrical energy. If it helped the change, energy would be created from nothing.", "The minus sign in Faraday's law shows Lenz's law.", null),
    ps("Eddy currents in the core of a transformer are reduced by", "laminating the core", "using a thicker core", "using a copper core", "using direct current",
      "Thin sheets of iron, insulated from each other, break up the paths of the eddy currents and so reduce the heating.", "Copper wire windings reduce another loss, the I²R heating.", null),
    ps("Electrical power is transmitted over long distances at a very high voltage in order to", "reduce the current and so the heat loss in the cables", "increase the current", "make the cables thicker", "avoid the need for a transformer",
      "For a given power P = IV, a higher voltage means a smaller current, and the power lost as heat, I²R, falls greatly.", "The voltage is stepped down again near the consumer.", null),
    ps("A transformer does not work on direct current because", "the flux in the core does not change", "direct current has no voltage", "the core would melt", "the coils have no resistance",
      "An e.m.f. is induced only when the flux linking the secondary changes. A steady direct current produces a steady flux.", "A d.c. supply could be interrupted rapidly, as in an induction coil.", null),
    ps("In an a.c. generator, the e.m.f. is a maximum when the plane of the coil is", "parallel to the magnetic field", "perpendicular to the magnetic field", "at 45° to the field", "stationary",
      "When the plane is parallel to the field the sides of the coil cut the field lines at the greatest rate. When it is perpendicular the e.m.f. is zero.", "Flux is greatest when the e.m.f. is zero, and the reverse.", null),
    ps("The direction of an induced current in a moving straight wire in a magnetic field is found with", "Fleming's right hand rule", "Fleming's left hand rule", "the right hand grip rule", "Snell's law",
      "The right hand rule is for generators. The left hand rule is for motors.", "Remember: generator goes with the right hand and motor with the left.", null),
    ps("The e.m.f. induced in a coil can be made larger by", "moving the magnet faster into the coil", "using a weaker magnet", "using fewer turns", "holding the magnet still in the coil",
      "The e.m.f. depends on the rate of change of flux linkage. More speed, a stronger magnet or more turns all raise it.", "A magnet at rest induces nothing.", null)
  ];

    Q.ac = [
    { gen: function (R, S) { var t = R.pick([[141, 100], [282, 200], [423, 300], [70.5, 50], [14.1, 10]]), v0 = t[0], vr = t[1];
        return { q: "The peak value of an alternating voltage is " + v0 + " V. Find the r.m.s. value. (Take √2 = 1.41.)", correct: vr + " V",
          wrong: S.distract(vr + " V", [N(v0 * 1.41) + " V", N(v0 / 2) + " V", N(v0 * 2) + " V", N(vr * 1.41 / 2) + " V"]),
          explanation: "Vrms = V₀ ÷ √2 = " + v0 + " ÷ 1.41 = " + vr + " V.", steps: ["The r.m.s. value is the peak divided by √2.", v0 + " ÷ 1.41 = " + vr + " V."], trap: "The r.m.s. value is smaller than the peak value." }; } },
    { gen: function (R, S) { var L = R.pick([0.1, 0.2, 0.5]), f = R.pick([50, 100, 200]), X = 2 * 3.14 * f * L;
        return { q: "Find the reactance of a " + L + " H inductor at a frequency of " + f + " Hz. (Take π = 3.14.)", correct: N(X, 3) + " Ω",
          wrong: S.distract(N(X, 3) + " Ω", [N(X / 2, 3) + " Ω", N(X * 2, 3) + " Ω", N(1 / X, 3) + " Ω", N(f * L, 3) + " Ω"]),
          explanation: "XL = 2πfL = 2 × 3.14 × " + f + " × " + L + " = " + N(X, 3) + " Ω.", steps: ["XL = 2πfL.", "2 × 3.14 × " + f + " = " + N(6.28 * f, 4) + ".", "Times " + L + " gives " + N(X, 3) + " Ω."], trap: "Do not forget the 2π." }; } },
    { gen: function (R, S) { var t = R.pick([[3, 4, 5], [6, 8, 10], [30, 40, 50], [5, 12, 13], [12, 16, 20], [9, 12, 15]]), r = t[0], x = t[1], z = t[2];
        return { q: "A resistor of " + r + " Ω is connected in series with an inductor of reactance " + x + " Ω across an a.c. supply. Find the impedance.", correct: z + " Ω",
          wrong: S.distract(z + " Ω", [(r + x) + " Ω", N(x - r) + " Ω", N(r * x) + " Ω", N((r + x) / 2) + " Ω"]),
          explanation: "Z = √(R² + X²) = √(" + r * r + " + " + x * x + ") = √" + (r * r + x * x) + " = " + z + " Ω.", steps: ["Z = √(R² + XL²).", r + "² + " + x + "² = " + (r * r + x * x) + ".", "The square root is " + z + " Ω."], trap: "Resistance and reactance are added at right angles. They are not added directly." }; } },
    { gen: function (R, S) { var t = R.pick([[1, 1], [0.5, 2], [0.1, 10], [0.25, 4], [2, 0.5]]), L = t[0], C = t[1];
        return { q: "A series circuit has an inductor of " + L + " H and a capacitor of " + C + " μF. Find the resonant frequency. (Take π = 3.14.)", correct: "159 Hz",
          wrong: ["318 Hz", "1 000 Hz", "50 Hz"],
          explanation: "f₀ = 1 ÷ (2π√(LC)) = 1 ÷ (2 × 3.14 × √(" + L + " × " + C + " × 10⁻⁶)) = 1 ÷ (6.28 × 10⁻³) = 159 Hz.", steps: ["LC = " + L + " × " + C + " × 10⁻⁶ = 10⁻⁶.", "√(LC) = 10⁻³.", "f₀ = 1 ÷ (2π × 10⁻³) = 159 Hz."], trap: "Change microfarads to farads before using the formula." }; } },
    { gen: function (R, S) { var t = R.pick([[240, 0.5, 0.8], [240, 2, 0.5], [220, 1, 0.5], [200, 0.5, 0.6], [100, 2, 0.8]]), V = t[0], I = t[1], pf = t[2], P = V * I * pf;
        return { q: "An a.c. circuit has an r.m.s. voltage of " + V + " V, an r.m.s. current of " + I + " A and a power factor of " + pf + ". Find the average power.", correct: N(P) + " W",
          wrong: S.distract(N(P) + " W", [N(V * I) + " W", N(V * I / pf) + " W", N(P / 2) + " W", N(V * pf) + " W"]),
          explanation: "P = Irms Vrms cos φ = " + I + " × " + V + " × " + pf + " = " + N(P) + " W.", steps: ["P = IV cos φ.", V + " × " + I + " = " + V * I + ".", "Times " + pf + " gives " + N(P) + " W."], trap: "The power is less than the product IV when the power factor is below one." }; } },
    ps("The reactance of a capacitor in an a.c. circuit", "decreases as the frequency increases", "increases as the frequency increases", "does not depend on the frequency", "is zero for direct current",
      "XC = 1 ÷ 2πfC, so it falls as f rises. For direct current, f = 0 and the reactance is infinite, so the capacitor blocks it.", "An inductor behaves the other way round.", null),
    ps("In a pure capacitor connected to an a.c. supply, the current", "leads the voltage by 90°", "lags the voltage by 90°", "is in phase with the voltage", "is in antiphase with the voltage",
      "CIVIL: in a capacitor (C) the current (I) leads the voltage (V). In an inductor (L) the voltage leads the current.", "In a resistor, the two are in phase.", null),
    ps("At resonance in a series RLC circuit, the", "impedance has its smallest value and the current is greatest", "impedance has its greatest value", "current is zero", "reactance of the capacitor is zero",
      "At resonance XL = XC, so Z = R. The current Vrms ÷ Z is then at its largest.", "This is how a radio is tuned.", null),
    ps("A 240 V a.c. mains supply has a peak voltage of about", "339 V", "170 V", "240 V", "480 V",
      "The 240 V is the r.m.s. value. The peak is 240 × √2 = 240 × 1.41 = about 339 V.", "Peak = r.m.s. × √2.", null),
    ps("A pure inductor connected to an a.c. supply dissipates no average power because", "the current and the voltage are 90° out of phase", "its resistance is large", "the current is zero", "the voltage is zero",
      "With a phase angle of 90°, cos φ = 0 and the average power is zero. The energy is stored and returned each cycle.", "Only resistance dissipates energy.", null),
    ps("An inductor passes direct current but offers a large opposition to a high frequency alternating current. This is because", "its reactance increases with frequency", "its resistance increases with frequency", "its reactance decreases with frequency", "it stores charge",
      "XL = 2πfL is zero for d.c. and large for a high f.", "It is used as a choke.", null)
  ];

  
  Q.conduction = [
    { gen: function (R, S) { var t = R.pick([[2, 30, 3600], [3, 20, 3600], [5, 10, 3000], [4, 25, 6000], [1, 60, 3600]]), I = t[0], m = t[1], Q1 = I * m * 60;
        return { q: "A current of " + I + " A flows through an electrolyte for " + m + " minutes. How much charge passes?", correct: S.comma(Q1) + " C",
          wrong: S.distract(S.comma(Q1) + " C", [S.comma(I * m) + " C", S.comma(Q1 / 60) + " C", S.comma(Q1 * 60) + " C", S.comma(I / (m * 60) * 1000) + " C"]),
          explanation: "Q = It = " + I + " × (" + m + " × 60) = " + I + " × " + m * 60 + " = " + S.comma(Q1) + " C.", steps: ["Convert the time: " + m + " min = " + m * 60 + " s.", "Q = It = " + S.comma(Q1) + " C."], trap: "Change minutes to seconds first." }; } },
    { gen: function (R, S) { var z = R.pick([3.3e-7, 1.1e-6, 3e-7]), I = R.pick([2, 5, 10]), t = R.pick([1000, 2000, 3600]), m = z * I * t;
        return { q: "The electrochemical equivalent of a metal is " + sci(S, z, "kg/C") + ". Find the mass deposited by a current of " + I + " A in " + S.comma(t) + " s.", correct: sci(S, m, "kg"),
          wrong: S.distract(sci(S, m, "kg"), [sci(S, m * 1000, "kg"), sci(S, m / 1000, "kg"), sci(S, z / (I * t), "kg"), sci(S, m * 10, "kg")]),
          explanation: "m = zIt = " + sci(S, z) + " × " + I + " × " + S.comma(t) + " = " + sci(S, m, "kg") + ".", steps: ["Faraday's first law: m = zIt.", "It = " + S.comma(I * t) + " C.", "m = " + sci(S, m, "kg") + "."], trap: "Multiply z by the charge, which is the current times the time." }; } },
    { gen: function (R, S) { var I = R.pick([2, 4, 5]), t = R.pick([1000, 1800, 3000]), m = R.pick([2, 4, 6]) * 1e-3, z = m / (I * t);
        return { q: "A current of " + I + " A deposits " + N(m * 1000) + " g of a metal in " + S.comma(t) + " s. Find the electrochemical equivalent of the metal in g/C.", correct: sci(S, z, "g/C"),
          wrong: S.distract(sci(S, z, "g/C"), [sci(S, z * 1000, "g/C"), sci(S, z * I, "g/C"), sci(S, m * I * t, "g/C"), sci(S, z / 1000, "g/C")]),
          explanation: "z = m ÷ (It) = " + N(m * 1000) + " ÷ " + S.comma(I * t) + " = " + sci(S, z, "g/C") + ".", steps: ["Charge = " + I + " × " + S.comma(t) + " = " + S.comma(I * t) + " C.", "z = " + N(m * 1000) + " ÷ " + S.comma(I * t) + " = " + sci(S, z) + " g/C."], trap: "z is the mass per coulomb. Divide the mass by the charge." }; } },
    { gen: function (R, S) { var I = R.pick([1.93, 3.86, 5.79]), t = 1000, m = 63.5 * I * t / (2 * 96500);
        return { q: "Copper (molar mass 63.5 g/mol, charge number 2) is deposited from copper sulphate solution by a current of " + I + " A in " + S.comma(t) + " s. Find the mass deposited. (F = 96 500 C/mol)", correct: N(m, 3) + " g",
          wrong: S.distract(N(m, 3) + " g", [N(m * 2, 3) + " g", N(m / 2, 3) + " g", N(m * 10, 3) + " g", N(m / 10, 3) + " g"]),
          explanation: "m = M I t ÷ (nF) = 63.5 × " + I + " × " + S.comma(t) + " ÷ (2 × 96 500) = " + N(m, 3) + " g.", steps: ["Charge = " + I + " × " + S.comma(t) + " = " + S.comma(I * t) + " C.", "Moles of electrons = " + S.comma(I * t) + " ÷ 96 500 = " + N(I * t / 96500, 3) + ".", "Moles of copper = half of this, and the mass is " + N(m, 3) + " g."], trap: "Cu²⁺ needs two electrons for each atom. Remember to divide by n = 2." }; } },
    ps("During electrolysis, positive ions move to the", "cathode", "anode", "both electrodes", "neither electrode",
      "Positive ions are attracted to the negative electrode, the cathode. Negative ions go to the anode.", "Cations go to the cathode.", null),
    ps("Which of these will NOT conduct electricity?", "A solution of sugar in water", "Copper sulphate solution", "Dilute sulphuric acid", "Molten sodium chloride",
      "Sugar is not an electrolyte, as it does not form ions in water. The others contain free ions.", "Strong electrolytes ionise almost completely.", null),
    ps("Faraday's first law of electrolysis states that the mass of a substance liberated is directly proportional to", "the quantity of electricity that passes", "the voltage only", "the area of the electrode", "the temperature",
      "m = zQ, where Q = It.", "The second law compares the masses of different substances with the same charge.", null),
    ps("Cathode rays are", "streams of fast moving electrons", "streams of protons", "electromagnetic waves", "helium nuclei",
      "They come from the cathode and are deflected towards a positive plate, which shows that they carry negative charge. They are electrons.", "X rays are produced when cathode rays hit a target.", null),
    ps("In a cathode ray tube the electrons are produced by", "thermionic emission from a heated cathode", "the anode", "the fluorescent screen", "the deflecting plates",
      "The heated cathode emits electrons, which are accelerated by the anode. The grid controls the brightness.", "Thermionic emission is emission from a hot metal.", null),
    ps("A gas in a discharge tube glows when the pressure is lowered because", "there are fewer collisions so electrons gain enough energy to ionise the gas", "the gas becomes a liquid", "the gas becomes a solid", "the electrodes cool down",
      "At low pressure, the electrons travel farther between collisions, gain more energy and ionise the gas, which then gives off light.", "At normal pressure a much higher voltage is needed.", null),
    ps("Electroplating is an application of", "the chemical effect of an electric current", "the magnetic effect of a current", "the heating effect of a current", "electromagnetic induction",
      "The object to be plated is made the cathode in a solution of a salt of the plating metal.", "The anode is the plating metal and it dissolves.", null),
    ps("Cathode rays can be deflected by", "both an electric and a magnetic field", "an electric field only", "a magnetic field only", "neither field",
      "As they are charged particles, they are deflected by both kinds of field.", "Gamma rays and X rays are not deflected.", null)
  ];

  
  Q.electronics = [
    { gen: function (R, S) { var t = R.pick([[20, 1], [40, 2], [50, 2.5], [25, 1.5], [100, 4]]), Ib = t[0], Ic = t[1], g = Ic * 1000 / Ib;
        return { q: "In a transistor the base current is " + Ib + " μA and the collector current is " + Ic + " mA. Find the current gain.", correct: N(g),
          wrong: S.distract(N(g), [N(g + 1), N(Ic * Ib), N(Ib / Ic / 1000, 3), N(g * 10)]),
          explanation: "Gain = Ic ÷ Ib = " + Ic + " mA ÷ " + Ib / 1000 + " mA = " + N(g) + ".", steps: ["Change the base current to mA: " + Ib + " μA = " + Ib / 1000 + " mA.", "Gain = " + Ic + " ÷ " + Ib / 1000 + " = " + N(g) + "."], trap: "Use the same unit for both currents." }; } },
    { gen: function (R, S) { var Ib = R.pick([0.05, 0.1, 0.2]), Ic = R.pick([2, 5, 8]), Ie = Ib + Ic;
        return { q: "A transistor has a base current of " + Ib + " mA and a collector current of " + Ic + " mA. Find the emitter current.", correct: N(Ie) + " mA",
          wrong: S.distract(N(Ie) + " mA", [N(Ic - Ib) + " mA", N(Ic) + " mA", N(Ic / Ib) + " mA", N(Ie * 10) + " mA"]),
          explanation: "Ie = Ib + Ic = " + Ib + " + " + Ic + " = " + N(Ie) + " mA.", steps: ["The emitter current is the sum of the other two.", Ib + " + " + Ic + " = " + N(Ie) + " mA."], trap: "The emitter current is the largest of the three." }; } },
    { gen: function (R, S) { var f = R.pick([50, 60, 100]),
          h = f, w = 2 * f;
        return { q: "A full wave rectifier is supplied from the " + f + " Hz mains. What is the frequency of the ripple in the output?", correct: w + " Hz",
          wrong: S.distract(w + " Hz", [h + " Hz", N(h / 2) + " Hz", N(h * 4) + " Hz", N(h * 10) + " Hz"]),
          explanation: "A full wave rectifier gives two pulses per cycle, so the ripple frequency is 2 × " + f + " = " + w + " Hz.", steps: ["Both halves of each cycle are used.", "The ripple frequency is 2f = " + w + " Hz."], trap: "A half wave rectifier gives a ripple at the supply frequency." }; } },
    ps("An n type semiconductor is made by doping pure silicon with", "a pentavalent impurity such as phosphorus", "a trivalent impurity such as boron", "a divalent impurity", "a neutral impurity",
      "A pentavalent atom has five outer electrons. Four bond with silicon and one is free. This is the donor.", "Boron and aluminium give p type material.", null),
    ps("In a p type semiconductor, the majority charge carriers are", "holes", "electrons", "protons", "neutrons",
      "A trivalent impurity leaves a missing electron, called a hole, that acts as a positive carrier.", "The material remains electrically neutral.", null),
    ps("A p n junction diode conducts when", "the p side is connected to the positive terminal of the supply", "the n side is connected to the positive terminal", "no voltage is applied", "it is heated strongly",
      "This is forward bias. With the connections reversed only a tiny leakage current flows.", "Remember: p to positive means forward.", null),
    ps("The main purpose of a capacitor placed across the output of a rectifier is to", "smooth the output", "change d.c. to a.c.", "increase the voltage", "block all current",
      "The capacitor charges to the peak and discharges slowly between the peaks, which reduces the ripple.", "It is called a smoothing capacitor.", null),
    ps("As the temperature of a pure semiconductor rises, its resistance", "decreases", "increases", "stays the same", "becomes infinite",
      "More electrons gain enough energy to become free, so the conductivity rises.", "A metal behaves the opposite way.", null),
    ps("The output of a NAND gate is 0 when", "both inputs are 1", "both inputs are 0", "one input is 1", "either input is 0",
      "A NAND gate is an AND gate followed by a NOT gate. It gives 0 only when both inputs are 1.", "A NOR gate gives 1 only when both inputs are 0.", null),
    ps("An OR gate gives an output of 1 when", "at least one input is 1", "both inputs are 0", "both inputs are 1 only", "no input is 1",
      "An OR gate gives 1 if either or both inputs are 1. It gives 0 only when both inputs are 0.", "An AND gate needs both.", null),
    ps("A NOT gate has an input of 0. Its output is", "1", "0", "either 0 or 1 at random", "the same as the input",
      "A NOT gate inverts the signal, so 0 becomes 1.", "It is also called an inverter.", null),
    ps("A transistor can act as a switch because", "a small base current can turn a large collector current fully on", "it has no resistance", "it stores charge", "it produces a voltage",
      "With no base current the transistor is off. A sufficient base current turns it on.", "It acts as an amplifier when it operates between these limits.", null)
  ];

  
  Q.atomic = [
    { gen: function (R, S) { var f = R.pick([4, 5, 6, 7.5]), E = 6.6e-34 * f * 1e14;
        return { q: "Find the energy of a photon of frequency " + f + " × 10¹⁴ Hz. (h = 6.6 × 10⁻³⁴ J s)", correct: sci(S, E, "J"),
          wrong: S.distract(sci(S, E, "J"), [sci(S, E * 1e3, "J"), sci(S, E / 1e3, "J"), sci(S, 6.6e-34 / (f * 1e14), "J"), sci(S, E * 10, "J")]),
          explanation: "E = hf = 6.6 × 10⁻³⁴ × " + f + " × 10¹⁴ = " + sci(S, E, "J") + ".", steps: ["E = hf.", "6.6 × " + f + " = " + N(6.6 * f) + ".", "Powers: 10⁻³⁴ × 10¹⁴ = 10⁻²⁰, so E = " + sci(S, E, "J") + "."], trap: "Multiply the powers of ten carefully." }; } },
    { gen: function (R, S) { var t = R.pick([[3.3e-19, 5e14], [4.4e-19, 6.67e14], [6.6e-19, 1e15], [2.64e-19, 4e14]]), phi = t[0], f0 = phi / 6.6e-34;
        return { q: "The work function of a metal is " + sci(S, phi, "J") + ". Find the threshold frequency. (h = 6.6 × 10⁻³⁴ J s)", correct: sci(S, f0, "Hz"),
          wrong: S.distract(sci(S, f0, "Hz"), [sci(S, phi * 6.6e-34, "Hz"), sci(S, f0 * 10, "Hz"), sci(S, f0 / 10, "Hz"), sci(S, f0 * 2, "Hz")]),
          explanation: "f₀ = Φ ÷ h = " + sci(S, phi) + " ÷ 6.6 × 10⁻³⁴ = " + sci(S, f0, "Hz") + ".", steps: ["At threshold hf₀ = Φ.", "f₀ = " + sci(S, phi) + " ÷ " + "6.6 × 10⁻³⁴ = " + sci(S, f0, "Hz") + "."], trap: "Divide the work function by Planck's constant." }; } },
    { gen: function (R, S) { var t = R.pick([[1e15, 4.4e-19], [1e15, 3.3e-19], [8e14, 3.3e-19], [9e14, 4.4e-19]]), f = t[0], phi = t[1], K = 6.6e-34 * f - phi;
        return { q: "Light of frequency " + sci(S, f, "Hz") + " falls on a metal of work function " + sci(S, phi, "J") + ". Find the maximum kinetic energy of the emitted electrons. (h = 6.6 × 10⁻³⁴ J s)", correct: sci(S, K, "J"),
          wrong: S.distract(sci(S, K, "J"), [sci(S, 6.6e-34 * f + phi, "J"), sci(S, 6.6e-34 * f, "J"), sci(S, K * 2, "J"), sci(S, K / 10, "J")]),
          explanation: "hf = 6.6 × 10⁻³⁴ × " + sci(S, f) + " = " + sci(S, 6.6e-34 * f, "J") + ". Kmax = hf − Φ = " + sci(S, 6.6e-34 * f) + " − " + sci(S, phi) + " = " + sci(S, K, "J") + ".", steps: ["Photon energy hf = " + sci(S, 6.6e-34 * f, "J") + ".", "Subtract the work function: " + sci(S, K, "J") + "."], trap: "The photon energy must be bigger than the work function for emission." }; } },
    { gen: function (R, S) { var V = R.pick([10000, 20000, 50000]), E = 1.6e-19 * V;
        return { q: "Electrons accelerated through " + S.comma(V) + " V strike a target and produce X rays. What is the maximum energy of an X ray photon? (e = 1.6 × 10⁻¹⁹ C)", correct: sci(S, E, "J"),
          wrong: S.distract(sci(S, E, "J"), [sci(S, E * 1000, "J"), sci(S, E / 1000, "J"), sci(S, V / 1.6e-19, "J"), sci(S, E * 2, "J")]),
          explanation: "The most energetic photon has all the electron's energy: eV = 1.6 × 10⁻¹⁹ × " + S.comma(V) + " = " + sci(S, E, "J") + ".", steps: ["Electron energy = eV.", "1.6 × 10⁻¹⁹ × " + S.comma(V) + " = " + sci(S, E, "J") + "."], trap: "The maximum photon energy equals the electron energy." }; } },
    ps("In Rutherford's alpha scattering experiment, a few alpha particles were deflected through very large angles. This shows that", "the atom has a small, dense, positively charged nucleus", "the atom is a uniform sphere of positive charge", "electrons are heavier than alpha particles", "the nucleus has no charge",
      "Large deflections needed a strong repelling force from a concentrated charge. That is the nucleus. Most particles pass through, so most of the atom is empty space.", "Thomson's model could not explain the large angles.", null),
    ps("In the photoelectric effect, increasing the brightness of the light without changing its frequency increases the", "number of electrons emitted per second", "maximum kinetic energy of the electrons", "threshold frequency", "work function",
      "More photons per second free more electrons. The energy of each photon, hf, is unchanged, so Kmax is unchanged.", "A higher frequency raises Kmax.", null),
    ps("No electrons are emitted from a metal when light of a frequency below the threshold frequency falls on it, however bright, because", "each photon has less energy than the work function", "the light is too bright", "the metal is too cold", "electrons are too heavy",
      "One photon gives its energy to one electron, and if hf < Φ the electron cannot escape.", "Wave theory predicted that bright light would always work.", null),
    ps("The line spectrum of an element is evidence that", "electrons in atoms occupy discrete energy levels", "atoms are solid spheres", "the nucleus is positive", "light is a transverse wave",
      "Light is given out when an electron falls between definite levels, so only photons of certain frequencies appear.", "A hot solid gives a continuous spectrum.", null),
    ps("X rays are produced when", "fast moving electrons strike a heavy metal target", "alpha particles strike a screen", "a metal is cooled", "light passes through a prism",
      "Most of the energy of the electrons becomes heat and a small part becomes X rays.", "That is why the target must be cooled.", null),
    ps("To increase the penetrating power of X rays from an X ray tube, you increase the", "accelerating voltage between cathode and anode", "filament current", "size of the screen", "length of the tube",
      "A higher voltage gives electrons more energy and so photons of higher frequency, which penetrate more.", "A higher filament current raises the intensity, not the penetration.", null),
    ps("The wavelength associated with a moving particle of mass m and speed v is", "h ÷ mv", "mv ÷ h", "hmv", "h ÷ m",
      "This is the de Broglie relation, λ = h ÷ p, where p is the momentum.", "It was confirmed by electron diffraction.", null, "uni"),
    ps("When an electron in an atom falls from a higher energy level to a lower one, the atom", "emits a photon", "absorbs a photon", "gains mass", "emits an alpha particle",
      "The energy difference is given out as a photon, with hf = E₂ − E₁.", "Excitation to a higher level needs energy to be absorbed.", null)
  ];

   Q.nuclear = [
    { gen: function (R, S) { var T = R.pick([2, 4, 6, 8, 10]), n = R.pick([2, 3, 4]), t = T * n, f = "1/" + Math.pow(2, n);
        return { q: "A radioactive sample has a half life of " + T + " days. What fraction of the original nuclei remains after " + t + " days?", correct: f,
          wrong: S.distract(f, ["1/" + (2 * n), "1/" + Math.pow(2, n + 1), "1/" + Math.pow(2, n - 1), "1/" + (Math.pow(2, n) + 2)]),
          explanation: t + " days is " + t + " ÷ " + T + " = " + n + " half lives. The fraction left is (½)" + S.sup(n) + " = " + f + ".", steps: ["Number of half lives = " + t + " ÷ " + T + " = " + n + ".", "Fraction left = (½)" + S.sup(n) + " = " + f + "."], trap: "Halve the amount once for each half life. Do not divide by the number of half lives." }; } },
    { gen: function (R, S) { var N0 = R.pick([800, 1600, 640, 3200]), n = R.pick([2, 3, 4]), T = R.pick([3, 5, 10]), Nt = N0 / Math.pow(2, n);
        return { q: "A sample contains " + S.comma(N0) + " radioactive atoms and its half life is " + T + " hours. How many remain after " + n * T + " hours?", correct: S.comma(Nt),
          wrong: S.distract(S.comma(Nt), [S.comma(N0 / n), S.comma(N0 / (2 * n)), S.comma(N0 - Nt), S.comma(Nt * 2)]),
          explanation: n * T + " hours is " + n + " half lives, so " + S.comma(N0) + " ÷ 2" + S.sup(n) + " = " + S.comma(N0) + " ÷ " + Math.pow(2, n) + " = " + S.comma(Nt) + ".", steps: ["Half lives = " + n * T + " ÷ " + T + " = " + n + ".", "Halve " + n + " times: " + S.comma(Nt) + "."], trap: "Count how many half lives have passed first." }; } },
    { gen: function (R, S) { var A = R.pick([238, 226, 232, 222]), Z = R.pick([92, 88, 90, 86]), a = A - 4, z = Z - 2;
        return { q: "A nucleus with nucleon number " + A + " and proton number " + Z + " emits an alpha particle. What are the nucleon number and proton number of the new nucleus?", correct: a + " and " + z,
          wrong: S.distract(a + " and " + z, [(A - 2) + " and " + (Z - 4), A + " and " + (Z + 1), (A - 4) + " and " + (Z + 1), (A - 4) + " and " + (Z - 4)]),
          explanation: "An alpha particle is ⁴₂He. The nucleon number falls by 4 and the proton number by 2: " + A + " − 4 = " + a + " and " + Z + " − 2 = " + z + ".", steps: ["Alpha particle: A = 4, Z = 2.", "New A = " + a + ".", "New Z = " + z + "."], trap: "The top number falls by 4 and the bottom number by 2." }; } },
    { gen: function (R, S) { var A = R.pick([14, 60, 131, 32]), Z = R.pick([6, 27, 53, 15]), z = Z + 1;
        return { q: "A nucleus with nucleon number " + A + " and proton number " + Z + " emits a beta particle. What are the nucleon number and proton number of the new nucleus?", correct: A + " and " + z,
          wrong: S.distract(A + " and " + z, [(A - 4) + " and " + (Z - 2), A + " and " + (Z - 1), (A - 1) + " and " + z, (A + 1) + " and " + Z]),
          explanation: "In beta decay a neutron changes into a proton. The nucleon number stays at " + A + " and the proton number rises to " + z + ".", steps: ["Beta emission leaves A unchanged.", "Z rises by 1: " + Z + " + 1 = " + z + "."], trap: "Beta decay does not change the nucleon number." }; } },
    { gen: function (R, S) { var m = R.pick([1, 2, 4, 5]) * 1e-29, E = m * 9e16;
        return { q: "In a nuclear reaction the mass lost is " + sci(S, m, "kg") + ". How much energy is released? (c = 3 × 10⁸ m/s)", correct: sci(S, E, "J"),
          wrong: S.distract(sci(S, E, "J"), [sci(S, m * 3e8, "J"), sci(S, m * 6e8, "J"), sci(S, E * 10, "J"), sci(S, E / 10, "J")]),
          explanation: "E = Δm c² = " + sci(S, m) + " × (3 × 10⁸)² = " + sci(S, m) + " × 9 × 10¹⁶ = " + sci(S, E, "J") + ".", steps: ["c² = 9 × 10¹⁶.", "E = " + sci(S, m) + " × 9 × 10¹⁶ = " + sci(S, E, "J") + "."], trap: "Square the speed of light." }; } },
    ps("Which radiation is the most strongly ionising?", "Alpha particles", "Beta particles", "Gamma rays", "X rays",
      "Alpha particles are heavy and carry a charge of +2, so they ionise the most, but they are stopped by paper.", "Gamma rays ionise the least and penetrate the most.", null),
    ps("Which radiation is NOT deflected by an electric or a magnetic field?", "Gamma rays", "Alpha particles", "Beta particles", "Cathode rays",
      "Gamma rays are uncharged electromagnetic waves.", "Alpha and beta bend in opposite directions as they have opposite charges.", null),
    ps("The half life of a radioactive substance is", "the time for half of the nuclei to decay", "half the time for all nuclei to decay", "the time for the activity to double", "dependent on the temperature",
      "It is fixed for each isotope, and it is not affected by pressure, temperature or chemical state.", "After each half life the amount is halved again.", null),
    ps("Isotopes of an element have the same", "number of protons but different numbers of neutrons", "number of neutrons but different numbers of protons", "mass number", "number of nucleons",
      "Isotopes have the same proton number, and so the same chemical properties, but different nucleon numbers.", "Carbon 12 and carbon 14 are isotopes.", null),
    ps("In a nuclear reactor, control rods are made of cadmium or boron in order to", "absorb neutrons", "slow down neutrons", "produce neutrons", "cool the reactor",
      "Absorbing neutrons controls the rate of the chain reaction. The moderator, such as graphite, is what slows the neutrons.", "Do not mix up a control rod and a moderator.", null),
    ps("Nuclear fusion differs from fission in that fusion", "joins two light nuclei and needs a very high temperature", "splits a heavy nucleus", "needs no energy", "gives no energy",
      "Fusion powers the Sun. The nuclei must overcome their electric repulsion, which needs a very high temperature.", "Both release energy because the products have less mass.", null),
    ps("A Geiger Müller tube detects radiation because the radiation", "ionises the gas in the tube", "heats the tube", "breaks the glass", "changes the pressure",
      "The ionisation causes a pulse of current, which is counted.", "A cloud chamber also depends on ionisation.", null)
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["physics"] = Q;
})();
       
  
  

