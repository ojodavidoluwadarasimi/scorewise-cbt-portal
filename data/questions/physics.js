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

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["physics"] = Q;
})();
