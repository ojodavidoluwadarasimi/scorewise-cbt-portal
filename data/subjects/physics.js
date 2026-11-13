// Physics content: motion, forces, energy, heat and electricity. Take g = 10 m/s² unless a question says otherwise.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["physics"] = {
  topics: [
    {
      id: "motion",
      title: "Motion in a straight line",
      summary: "Speed, velocity, acceleration and the three equations of motion.",
      lesson: [
        { h: "Speed, velocity and acceleration" },
        { p: "Speed is how fast an object moves and has size only. Velocity is speed in a given direction. Acceleration is the rate at which velocity changes, measured in m/s². A quantity with size and direction is a vector, such as velocity and acceleration. A quantity with size only is a scalar, such as speed, distance and time." },
        { formula: ["average speed = total distance ÷ total time", "a = (v − u) / t", "v = u + at", "s = ut + ½at²", "v² = u² + 2as"] },
        { h: "Using the equations" },
        { p: "Here u is the starting velocity, v is the final velocity, a is the acceleration, t is the time and s is the distance. Write down what you know, find the equation that contains the unknown and the knowns, and solve. A body that starts from rest has u = 0. A body that stops has v = 0." },
        { h: "Free fall" },
        { p: "For objects moving up or down under gravity, use the same equations with a = g = 10 m/s². Going up, the acceleration acts against the motion, so use −10 m/s². At the highest point the velocity is zero." },
        { example: { q: "A car starts from rest and accelerates at 2 m/s² for 5 s. Find its final speed.", steps: "u = 0, a = 2 and t = 5. Use v = u + at = 0 + 2 × 5 = 10.", a: "10 m/s" } },
        { example: { q: "A ball is thrown upward at 20 m/s. Find the greatest height (g = 10 m/s²).", steps: "At the top v = 0. Use v² = u² + 2as: 0 = 400 − 20s, so s = 20.", a: "20 m" } },
        { tip: "Before you calculate, change all units to metres and seconds. A speed of 72 km/h is 20 m/s, found by dividing by 3.6." }
      ],
      fastTips: [
        "List u, v, a, s and t from the question first. The missing letter tells you which equation to use.",
        "Convert km/h to m/s by dividing by 3.6.",
        "At the top of a throw the velocity is zero, but the acceleration is still 10 m/s² downward."
      ],
      questions: [
        { q: "A car starts from rest and accelerates uniformly at 2 m/s² for 5 s. What is its final speed?", options: ["7 m/s", "10 m/s", "2.5 m/s", "25 m/s"], answer: 1, explanation: "v = u + at = 0 + 2 × 5 = 10 m/s.", steps: ["Write what is given: u = 0, a = 2 m/s² and t = 5 s.", "Use v = u + at.", "v = 0 + 2 × 5 = 10 m/s."] },
        { q: "How far does the car in the previous question travel in the 5 s?", options: ["10 m", "50 m", "25 m", "12.5 m"], answer: 2, explanation: "s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m.", steps: ["Use s = ut + ½at² with u = 0, a = 2 and t = 5.", "s = ½ × 2 × 5² = 25 m."], trap: "Do not use s = v × t with the final speed. The speed was not 10 m/s the whole time." },
        { q: "A stone is thrown vertically upward at 20 m/s. Taking g = 10 m/s², what is the greatest height reached?", options: ["20 m", "40 m", "10 m", "200 m"], answer: 0, explanation: "At the top v = 0. From v² = u² + 2as, 0 = 20² − 2 × 10 × s, so s = 400/20 = 20 m." },
        { q: "A bus travels 120 km in 2 hours. What is its average speed?", options: ["240 km/h", "60 km/h", "30 km/h", "122 km/h"], answer: 1, explanation: "Average speed = distance ÷ time = 120 ÷ 2 = 60 km/h." },
        { q: "A car moving at 20 m/s is brought to rest in 4 s. What is its deceleration?", options: ["80 m/s²", "0.2 m/s²", "16 m/s²", "5 m/s²"], answer: 3, explanation: "a = (v − u)/t = (0 − 20)/4 = −5 m/s². The deceleration is 5 m/s².", trap: "Multiplying 20 by 4 gives 80, which is wrong. Acceleration is change of speed divided by time." },
        { q: "Which of these is a vector quantity?", options: ["Speed", "Distance", "Velocity", "Time"], answer: 2, explanation: "Velocity has both size and direction, so it is a vector. Speed, distance and time have size only." }
      ]
    },
    {
      id: "forces",
      title: "Newton's laws and momentum",
      summary: "Force, mass, weight, the three laws of motion and momentum.",
      lesson: [
        { h: "The three laws of motion" },
        { ul: ["First law: a body stays at rest or moves at constant velocity unless a net force acts on it. This idea is called inertia.", "Second law: the net force on a body equals its mass times its acceleration, F = ma.", "Third law: when one body pushes on another, the second pushes back with an equal force in the opposite direction."] },
        { formula: ["F = ma (force in newtons, mass in kg)", "W = mg (weight in newtons)", "momentum p = mv", "F = change in momentum ÷ time"] },
        { h: "Mass and weight" },
        { p: "Mass is the amount of matter in a body and is measured in kilograms. It does not change from place to place. Weight is the pull of gravity on that mass and is measured in newtons. On Earth we take g = 10 N/kg in JAMB style questions, so a 6 kg body weighs 60 N." },
        { h: "Momentum" },
        { p: "Momentum is mass times velocity. In a collision with no outside force, the total momentum before equals the total momentum after. This is the law of conservation of momentum. Force can also be written as the rate of change of momentum." },
        { example: { q: "A force of 20 N acts on a 5 kg mass. Find its acceleration.", steps: "From F = ma, a = F/m = 20 ÷ 5 = 4.", a: "4 m/s²" } },
        { tip: "If a question says a body moves at constant velocity, the net force is zero. Many candidates forget this and look for a force that is not there." }
      ],
      fastTips: [
        "Constant velocity means zero net force, and acceleration means there is a net force.",
        "Weight uses g, but mass never changes with place.",
        "Write momentum with units of kg m/s so you do not confuse it with force."
      ],
      questions: [
        { q: "A net force of 20 N acts on a body of mass 5 kg. What is its acceleration?", options: ["4 m/s²", "100 m/s²", "0.25 m/s²", "15 m/s²"], answer: 0, explanation: "a = F/m = 20 ÷ 5 = 4 m/s²." },
        { q: "Take g = 10 N/kg. What is the weight of a body of mass 6 kg?", options: ["6 N", "16 N", "60 N", "0.6 N"], answer: 2, explanation: "W = mg = 6 × 10 = 60 N." },
        { q: "What is the momentum of a 2 kg mass moving at 8 m/s?", options: ["16 kg m/s", "10 kg m/s", "4 kg m/s", "6 kg m/s"], answer: 0, explanation: "Momentum = mass × velocity = 2 × 8 = 16 kg m/s." },
        { q: "A body moves at a constant velocity. The net force on it is ______.", options: ["equal to its weight", "zero", "equal to its mass", "always increasing"], answer: 1, explanation: "Constant velocity means no acceleration, so by the second law the net force is zero." },
        { q: "A car of mass 1,000 kg accelerates from rest to 20 m/s in 10 s. What is the net force on it?", options: ["200 N", "20,000 N", "10,000 N", "2,000 N"], answer: 3, explanation: "a = 20/10 = 2 m/s². Then F = ma = 1,000 × 2 = 2,000 N.", steps: ["Find the acceleration: a = (20 − 0)/10 = 2 m/s².", "Use F = ma: F = 1,000 × 2 = 2,000 N."] },
        { q: "A passenger moves forward when a bus stops suddenly. Which law explains this?", options: ["Third law of motion", "Second law of motion", "First law of motion", "Law of gravitation"], answer: 2, explanation: "The passenger keeps moving at the old velocity because of inertia. This is the first law of motion." }
      ]
    },
    {
      id: "energy",
      title: "Work, energy and power",
      summary: "Work done, kinetic and potential energy, power and efficiency.",
      lesson: [
        { h: "Work and energy" },
        { p: "Work is done when a force moves an object in the direction of the force. Energy is the ability to do work. Both are measured in joules. A moving body has kinetic energy, and a body held at a height has potential energy. The total energy stays the same when energy changes form, so a falling object loses potential energy and gains kinetic energy." },
        { formula: ["work done W = F × d", "kinetic energy = ½mv²", "potential energy = mgh", "power P = W / t", "efficiency = (useful output ÷ input) × 100%"] },
        { h: "Power and efficiency" },
        { p: "Power is the rate of doing work and is measured in watts, where 1 W is 1 J every second. No machine is 100% efficient, because some energy is always wasted as heat and sound. Efficiency compares the useful energy you get with the energy you put in." },
        { h: "Conservation of energy" },
        { p: "For a body falling from height h, the potential energy lost equals the kinetic energy gained, so mgh = ½mv². The mass cancels, which gives v = √(2gh). This shortcut solves many JAMB questions on falling bodies." },
        { example: { q: "A force of 50 N moves a box 4 m in its own direction. Find the work done.", steps: "W = F × d = 50 × 4 = 200.", a: "200 J" } },
        { tip: "Check which energy the question needs. A body at rest high up has only potential energy, and the same body just before landing has only kinetic energy." }
      ],
      fastTips: [
        "Square the speed before you multiply by half the mass. Many marks are lost by squaring at the wrong step.",
        "For a falling body, use v = √(2gh) and skip the mass.",
        "Efficiency can never be more than 100%, so check your answer."
      ],
      questions: [
        { q: "A force of 50 N moves a box 4 m in the direction of the force. How much work is done?", options: ["54 J", "12.5 J", "46 J", "200 J"], answer: 3, explanation: "Work = force × distance = 50 × 4 = 200 J." },
        { q: "What is the kinetic energy of a 2 kg body moving at 3 m/s?", options: ["6 J", "9 J", "18 J", "3 J"], answer: 1, explanation: "KE = ½mv² = ½ × 2 × 3² = 9 J.", trap: "Square the speed only, not the mass. Using 2 × 3 squared gives 36, which is wrong." },
        { q: "Taking g = 10 m/s², what is the potential energy of a 5 kg body at a height of 10 m?", options: ["500 J", "50 J", "15 J", "5,000 J"], answer: 0, explanation: "PE = mgh = 5 × 10 × 10 = 500 J." },
        { q: "A machine does 600 J of work in 20 s. What is its power?", options: ["12,000 W", "580 W", "30 W", "0.03 W"], answer: 2, explanation: "Power = work ÷ time = 600 ÷ 20 = 30 W." },
        { q: "A machine takes in 400 J and gives out 300 J of useful energy. What is its efficiency?", options: ["133%", "75%", "25%", "1.3%"], answer: 1, explanation: "Efficiency = (300 ÷ 400) × 100 = 75%.", trap: "Always put the useful output on top and the input at the bottom. Reversing them gives an efficiency above 100%." },
        { q: "A ball falls from rest from a height of 20 m. With g = 10 m/s² and no air resistance, what is its speed just before it hits the ground?", options: ["10 m/s", "40 m/s", "20 m/s", "200 m/s"], answer: 2, explanation: "mgh = ½mv², so v = √(2gh) = √(2 × 10 × 20) = √400 = 20 m/s.", steps: ["Potential energy lost equals kinetic energy gained: mgh = ½mv².", "Cancel m: v² = 2gh = 2 × 10 × 20 = 400.", "So v = 20 m/s."] }
      ]
    },
    {
      id: "heat",
      title: "Heat and temperature",
      summary: "Temperature scales, specific heat capacity, latent heat, heat transfer and the gas laws.",
      lesson: [
        { h: "Temperature and heat" },
        { p: "Temperature tells you how hot a body is, while heat is the energy that flows because of a temperature difference. Temperature in kelvin is the temperature in degrees Celsius plus 273. So 27 °C is 300 K. In gas law questions you must always use kelvin." },
        { formula: ["Q = mcΔθ (heat to change temperature)", "Q = ml (heat to change state)", "Boyle's law: P₁V₁ = P₂V₂ at constant temperature", "K = °C + 273"] },
        { h: "Specific heat capacity and latent heat" },
        { p: "The specific heat capacity c is the heat needed to raise the temperature of 1 kg of a material by 1 K. Water has a high value, about 4,200 J/kg K, which is why it heats and cools slowly. Latent heat is the heat taken in or given out when a substance changes state without any change of temperature, such as ice melting at 0 °C." },
        { h: "How heat travels" },
        { table: { head: ["Method", "Needs a material?", "Example"], rows: [["Conduction", "Yes, mostly solids", "A metal spoon in hot soup"], ["Convection", "Yes, liquids and gases", "Warm air rising from a stove"], ["Radiation", "No, it can cross a vacuum", "Heat from the sun reaching Earth"]] } },
        { p: "Dull black surfaces are the best absorbers and emitters of radiation. Shiny silver surfaces are the best reflectors, which is why a flask has a shiny inside." },
        { example: { q: "How much heat raises 2 kg of water by 10 °C? Take c = 4,200 J/kg K.", steps: "Q = mcΔθ = 2 × 4,200 × 10 = 84,000.", a: "84,000 J" } },
        { tip: "A change of temperature of 10 °C is also a change of 10 K, so you do not need to convert in Q = mcΔθ. Convert to kelvin only for gas law questions." }
      ],
      fastTips: [
        "Use kelvin for gas laws and degrees Celsius for differences.",
        "During a change of state the temperature stays the same, so use Q = ml and not Q = mcΔθ.",
        "Radiation is the only way heat crosses empty space."
      ],
      questions: [
        { q: "A temperature of 300 K is equal to ______.", options: ["573 °C", "27 °C", "−27 °C", "300 °C"], answer: 1, explanation: "°C = K − 273 = 300 − 273 = 27 °C." },
        { q: "How much heat is needed to raise the temperature of 2 kg of water by 10 °C? Take c = 4,200 J/kg K.", options: ["8,400 J", "42,000 J", "84,000 J", "840 J"], answer: 2, explanation: "Q = mcΔθ = 2 × 4,200 × 10 = 84,000 J." },
        { q: "How much heat is needed to melt 0.5 kg of ice at 0 °C? The specific latent heat of fusion of ice is 3.4 × 10⁵ J/kg.", options: ["6.8 × 10⁵ J", "1.7 × 10⁵ J", "3.4 × 10⁵ J", "1.7 × 10⁴ J"], answer: 1, explanation: "Q = ml = 0.5 × 3.4 × 10⁵ = 1.7 × 10⁵ J." },
        { q: "By which method can heat travel through a vacuum?", options: ["Conduction", "Convection", "Radiation", "Evaporation"], answer: 2, explanation: "Conduction and convection need a material to carry the heat. Radiation does not, so it can cross a vacuum." },
        { q: "A gas at 100 kPa has a volume of 6 dm³. It is compressed to 2 dm³ at constant temperature. What is the new pressure?", options: ["33 kPa", "200 kPa", "300 kPa", "600 kPa"], answer: 2, explanation: "By Boyle's law, P₁V₁ = P₂V₂, so P₂ = (100 × 6) ÷ 2 = 300 kPa.", trap: "The volume goes down, so the pressure must go up. If your answer is smaller than 100 kPa, you have turned the fraction upside down." },
        { q: "Which surface is the best absorber of radiant heat?", options: ["Shiny white", "Dull black", "Shiny silver", "Dull white"], answer: 1, explanation: "Dull black surfaces absorb the most radiant heat. Shiny surfaces reflect it." }
      ]
    },
    {
      id: "electricity",
      title: "Current electricity",
      summary: "Ohm's law, resistors in series and parallel, electrical power and the cost of energy.",
      lesson: [
        { h: "Current, voltage and resistance" },
        { p: "Electric current is the flow of charge and is measured in amperes. The voltage, or potential difference, pushes the charge around the circuit and is measured in volts. Resistance opposes the current and is measured in ohms. Ohm's law links the three: for a fixed resistor at a steady temperature, the voltage is proportional to the current." },
        { formula: ["V = IR", "charge Q = It", "power P = IV = I²R = V²/R", "series: R = R₁ + R₂", "parallel: 1/R = 1/R₁ + 1/R₂", "energy in kWh = power in kW × time in hours"] },
        { h: "Series and parallel" },
        { p: "In a series circuit the same current flows through every resistor and the resistances add up. In a parallel circuit the voltage across each branch is the same and the total resistance is smaller than the smallest branch. For two resistors in parallel you can use the shortcut: product divided by sum." },
        { h: "Cost of electricity" },
        { p: "Electrical energy is sold in kilowatt hours. Multiply the power in kilowatts by the hours of use to get the number of units, then multiply by the price of one unit." },
        { example: { q: "Find the total resistance of a 6 Ω and a 3 Ω resistor in parallel.", steps: "Use product divided by sum: (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2.", a: "2 Ω" } },
        { tip: "For parallel resistors, your answer must be smaller than the smallest resistor. If it is not, you have added them as if they were in series." }
      ],
      fastTips: [
        "For two resistors in parallel, use product over sum. It is faster than adding fractions.",
        "Change watts to kilowatts before you work out the cost of energy.",
        "A parallel total must be smaller than every single resistor."
      ],
      questions: [
        { q: "A current of 2 A flows through a resistor of 6 Ω. What is the voltage across it?", options: ["3 V", "12 V", "8 V", "4 V"], answer: 1, explanation: "V = IR = 2 × 6 = 12 V." },
        { q: "Two resistors of 4 Ω and 6 Ω are connected in series. What is their total resistance?", options: ["2.4 Ω", "24 Ω", "5 Ω", "10 Ω"], answer: 3, explanation: "In series, resistances add: 4 + 6 = 10 Ω." },
        { q: "What is the total resistance of 6 Ω and 3 Ω connected in parallel?", options: ["2 Ω", "9 Ω", "4.5 Ω", "18 Ω"], answer: 0, explanation: "Product divided by sum: (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 Ω.", trap: "9 Ω is the series answer. A parallel total is always smaller than the smallest resistor." },
        { q: "What is the power of a device that draws 2 A from a 12 V supply?", options: ["6 W", "10 W", "24 W", "14 W"], answer: 2, explanation: "P = IV = 2 × 12 = 24 W." },
        { q: "A 1,000 W kettle is used for 3 hours. If one kWh costs ₦60, what is the cost?", options: ["₦60", "₦180", "₦20", "₦3,000"], answer: 1, explanation: "1,000 W = 1 kW. Energy = 1 × 3 = 3 kWh. Cost = 3 × 60 = ₦180.", steps: ["Change the power to kilowatts: 1,000 W = 1 kW.", "Energy used = 1 kW × 3 h = 3 kWh.", "Cost = 3 × ₦60 = ₦180."] },
        { q: "A current of 3 A flows for 10 s. How much charge passes?", options: ["0.3 C", "13 C", "30 C", "3.3 C"], answer: 2, explanation: "Q = It = 3 × 10 = 30 C." }
      ]
    },
    {
      "id": "units",
      "title": "Measurements and units",
      "summary": "Fundamental and derived units, dimensions, errors, standard form, measuring instruments, position and graphs.",
      "lesson": [
        {
          "h": "Fundamental and derived quantities"
        },
        {
          "p": "Fundamental quantities cannot be defined in terms of other quantities. The SI base units you meet most are the metre (m) for length, the kilogram (kg) for mass, the second (s) for time, the ampere (A) for current and the kelvin (K) for temperature. Derived quantities are built from these, and their units come from the formula that defines them."
        },
        {
          "table": {
            "head": [
              "Quantity",
              "SI unit",
              "Dimension"
            ],
            "rows": [
              [
                "Area",
                "m²",
                "L²"
              ],
              [
                "Volume",
                "m³",
                "L³"
              ],
              [
                "Velocity",
                "m/s",
                "L T^−1"
              ],
              [
                "Acceleration",
                "m/s²",
                "L T^−2"
              ],
              [
                "Force",
                "N = kg m/s²",
                "M L T^−2"
              ],
              [
                "Pressure",
                "Pa = N/m²",
                "M L^−1 T^−2"
              ],
              [
                "Energy",
                "J = kg m²/s²",
                "M L² T^−2"
              ],
              [
                "Power",
                "W = J/s",
                "M L² T^−3"
              ]
            ]
          }
        },
        {
          "h": "Dimensions and homogeneity"
        },
        {
          "p": "The dimension of a quantity shows how it depends on mass [M], length [L] and time [T]. An equation is homogeneous only when every term has the same dimensions. Pure numbers, such as the half in ½at², have no dimensions. Dimensions can show that a formula is wrong and can give the unit of a quantity, but they cannot prove a formula is right or find numerical constants."
        },
        {
          "example": {
            "q": "Show that v² = u² + 2as is homogeneous.",
            "steps": "The dimension of v² is (L T^−1)² = L² T^−2, and u² has the same. For 2as, acceleration is L T^−2 and distance is L, so as is L² T^−2. All three terms match.",
            "a": "The equation is homogeneous"
          }
        },
        {
          "h": "Errors, accuracy and standard form"
        },
        {
          "p": "Every measurement has an error. The least count is the smallest reading an instrument can show. A zero error must be removed from each reading, so a positive zero error is subtracted. Repeating a reading and taking the mean reduces random error. Very large or very small numbers are written in standard form, a × 10^n, where a is at least 1 and less than 10."
        },
        {
          "formula": [
            "percentage error = (error ÷ measured value) × 100",
            "corrected reading = observed reading − zero error",
            "vernier reading = main scale reading + (coinciding division × least count)"
          ]
        },
        {
          "h": "Measuring instruments"
        },
        {
          "table": {
            "head": [
              "Instrument",
              "Least count",
              "Best used for"
            ],
            "rows": [
              [
                "Metre rule",
                "0.1 cm",
                "Lengths of a few centimetres or more"
              ],
              [
                "Vernier calipers",
                "0.01 cm",
                "Diameter of a cylinder or depth of a hole"
              ],
              [
                "Micrometer screw gauge",
                "0.01 mm",
                "Diameter of a thin wire"
              ],
              [
                "Stopwatch",
                "0.1 s or 0.01 s",
                "Time of an event"
              ],
              [
                "Beam balance",
                "0.1 g",
                "Mass of a solid"
              ],
              [
                "Measuring cylinder",
                "1 cm³",
                "Volume of a liquid or of an irregular solid by displacement"
              ]
            ]
          }
        },
        {
          "h": "Position, distance and graphs"
        },
        {
          "p": "Distance is the length of the path travelled. Displacement is the straight line from the start to the finish, with its direction. Position is fixed with Cartesian coordinates (x, y) from an origin, or by a compass bearing and a distance. When you plot a graph, choose a scale that fills most of the paper, label each axis with its unit, mark points clearly and draw the best smooth line. The gradient gives the rate of change, and a straight line through the origin shows direct proportion."
        },
        {
          "example": {
            "q": "A vernier caliper has main scale reading 2.3 cm and its 6th vernier division coincides with a main scale mark. The least count is 0.01 cm and the zero error is +0.02 cm. Find the true diameter.",
            "steps": "Reading = 2.3 + 6 × 0.01 = 2.36 cm. A positive zero error is subtracted: 2.36 − 0.02 = 2.34 cm.",
            "a": "2.34 cm"
          }
        },
        {
                    "tip": "To test any formula, write every quantity in base units and compare both sides. If they differ, the formula is wrong."
        }
      ],
      "fastTips": [
        "Dimensions can prove a formula wrong but cannot prove it right.",
        "A positive zero error is subtracted from the reading, and a negative zero error is added.",
        "Convert km/h to m/s by dividing by 3.6, and g/cm³ to kg/m³ by multiplying by 1000."
      ],
      "questions": []
    },
    {
      "id": "vectors",
      "title": "Scalars and vectors",
      "summary": "Scalar and vector quantities, adding and resolving vectors, relative velocity and graphical methods.",
      "lesson": [
        {
          "h": "Scalars and vectors"
        },
        {
          "p": "A scalar has size only. A vector has size and direction. Vectors must be added with their directions taken into account, but scalars are added as ordinary numbers."
        },
        {
          "table": {
            "head": [
              "Scalars",
              "Vectors"
            ],
            "rows": [
              [
                "Distance, speed, mass, time",
                "Displacement, velocity, acceleration"
              ],
              [
                "Work, energy, power",
                "Force, weight, momentum"
              ],
              [
                "Temperature, density, volume",
                "Moment of a force, electric field strength"
              ]
            ]
          }
        },
        {
          "h": "Adding and resolving vectors"
        },
        {
          "p": "The resultant of two vectors is found by the triangle or parallelogram method: draw them head to tail and join the start of the first to the end of the last. For two forces P and Q at right angles, the resultant is found by Pythagoras. When the angle θ between the two forces is not 90°, use the cosine rule form given below. The largest resultant occurs when the forces point the same way, and the smallest when they point in opposite ways."
        },
        {
          "formula": [
            "R = √(P² + Q²) for forces at right angles, with tan α = Q/P",
            "R = √(P² + Q² + 2PQ cos θ), where θ is the angle between the forces",
            "component along a line at angle θ to the force: F cos θ",
            "component perpendicular to that line: F sin θ"
          ]
        },
        {
          "p": "Resolving a vector means replacing it with two perpendicular parts. A force F at angle θ above the horizontal has a horizontal part F cos θ and a vertical part F sin θ."
        },
        {
          "example": {
            "q": "A force of 10 N acts at 30° above the horizontal. Find its horizontal and vertical components.",
            "steps": "Horizontal = 10 cos 30° = 10 × 0.866 = 8.66 N. Vertical = 10 sin 30° = 10 × 0.5 = 5 N.",
            "a": "8.66 N and 5 N"
          }
        },
        {
          "h": "Relative velocity"
        },
        {
          "p": "The velocity of A relative to B is the velocity A appears to have to someone moving with B. It is found as a vector difference: v(A relative to B) = v(A) − v(B). For two bodies on one line, subtract the velocities if they move the same way and add the speeds if they move in opposite ways. For a boat crossing a river, the boat velocity in still water and the water velocity are added as vectors. Heading straight across at speed v in a current u gives a resultant speed √(v² + u²). The crossing time depends only on the river width and the component of velocity across the river."
        },
        {
          "example": {
            "q": "Car A moves east at 30 m/s and car B moves west at 20 m/s. Find the velocity of A relative to B.",
            "steps": "They move in opposite directions, so the speeds add: 30 + 20 = 50 m/s.",
            "a": "50 m/s towards the east"
          }
        },
        {
          "h": "Graphical method"
        },
        {
          "p": "In a scale drawing, choose a scale such as 1 cm to 2 N, draw each vector head to tail with a protractor, and measure the resultant with a ruler and the direction with the protractor."
        },
        {
          "tip": "When two vectors are at 90°, always try Pythagoras first. Look for the triples 3, 4, 5 and 5, 12, 13 and their multiples."
        }
      ],
      "fastTips": [
        "Relative velocity: subtract when moving the same way and add when moving in opposite ways.",
        "The component of F along a line at angle θ to it is F cos θ, and across the line it is F sin θ.",
        "The resultant of two forces lies between their sum and their difference."
      ],
      "questions": []
    },
    {
      "id": "projectiles",
      "title": "Projectiles and relative motion",
      "summary": "Horizontal and vertical motion of projectiles, time of flight, maximum height, range and relative motion.",
      "lesson": [
        {
          "h": "Independent motions"
        },
        {
          "p": "A projectile is a body thrown into the air that moves only under gravity. Its horizontal and vertical motions are independent. Horizontally the velocity stays constant, because no horizontal force acts (air resistance is ignored). Vertically the acceleration is g = 10 m/s² downward. If a body is launched with speed u at angle θ above the horizontal, the starting horizontal velocity is u cos θ and the starting vertical velocity is u sin θ."
        },
        {
          "h": "Formulas for a projectile"
        },
        {
          "formula": [
            "time of flight T = 2u sin θ / g",
            "maximum height H = u² sin² θ / (2g)",
            "range R = u² sin 2θ / g",
            "time to reach the top = u sin θ / g"
          ]
        },
        {
          "p": "The range is greatest at θ = 45°. Two angles that add up to 90° give the same range, for example 30° and 60°. At the top of the path the vertical velocity is zero, and the speed is u cos θ. The path is a parabola."
        },
        {
          "h": "Horizontal launch from a height"
        },
        {
          "p": "When a body leaves a height h moving horizontally at speed u, its starting vertical velocity is zero. The time of fall is t = √(2h/g), and the horizontal range is R = u t. The speed at the ground comes from combining u with the vertical speed gt: v = √(u² + (gt)²)."
        },
        {
          "example": {
            "q": "A ball is kicked at 20 m/s at 30° above the horizontal. Find the time of flight and the maximum height (g = 10 m/s²).",
            "steps": "T = 2 × 20 × sin 30° ÷ 10 = 2 × 20 × 0.5 ÷ 10 = 2 s. H = 20² × 0.25 ÷ 20 = 5 m.",
            "a": "2 s and 5 m"
          }
        },
        {
          "example": {
            "q": "A stone is thrown horizontally at 12 m/s from a height of 45 m. Find the horizontal distance covered.",
            "steps": "t = √(2h/g) = √(90/10) = 3 s. Range = 12 × 3 = 36 m.",
            "a": "36 m"
          }
        },
        {
          "h": "Relative motion in a line"
        },
        {
          "p": "When two bodies move along a line, the relative velocity is the difference of their velocities if they move the same way. A faster car catches a slower car ahead at the relative speed. The time to catch up is the gap divided by the relative speed. If they move towards each other, the relative speed is the sum of the speeds."
        },
        {
          "tip": "Horizontal and vertical motions share only the time. Find the time from the vertical motion, then use it in the horizontal motion."
        }
      ],
      "fastTips": [
        "The horizontal velocity of a projectile is constant, and only the vertical velocity changes.",
        "Maximum range is at 45°, and angles that add up to 90° give equal ranges.",
        "For a horizontal launch from height h, the time of fall is √(2h/g), whatever the launch speed."
      ],
      "questions": []
    },
    {
      "id": "circular",
      "title": "Circular motion",
      "summary": "Angular velocity, period, frequency, centripetal acceleration and force, and motion in a circle.",
      "lesson": [
        {
          "h": "Angular quantities"
        },
        {
          "p": "Angular displacement is the angle turned through, measured in radians. One complete turn is 2π radians. Angular velocity ω is the angle turned per second, in rad/s. It is linked to the period T, the frequency f and the linear speed v of a point at radius r. Angular acceleration α is the rate of change of angular velocity, in rad/s². To change revolutions per minute to rad/s, multiply by 2π and divide by 60."
        },
        {
          "formula": [
            "ω = θ / t",
            "ω = 2πf = 2π / T",
            "v = ωr",
            "ω₂ = ω₁ + αt"
          ]
        },
        {
          "h": "Centripetal acceleration and force"
        },
        {
          "p": "A body moving in a circle at constant speed has a changing velocity, because its direction changes. So it is accelerating. The acceleration points towards the centre and is called the centripetal acceleration. The resultant force that causes it, also pointing to the centre, is the centripetal force. It is not a new kind of force. It is provided by something real: tension in a string, friction between tyres and the road, gravity on a satellite, or the normal reaction on a banked track."
        },
        {
          "formula": [
            "a = v² / r = ω² r",
            "F = mv² / r = mω² r"
          ]
        },
        {
          "p": "The centripetal force is perpendicular to the velocity, so it does no work and the speed stays constant. If the string breaks, the body flies off along the tangent, in a straight line. Doubling the speed at the same radius gives four times the force."
        },
        {
          "h": "Circular motion in practice"
        },
        {
          "p": "A car on a flat bend stays on the road when the friction supplies the force mv²/r. The largest safe speed satisfies μmg = mv²/r, so v = √(μgr). For a stone whirled in a vertical circle, the tension at the lowest point is T = mg + mv²/r, and at the highest point it is T = mv²/r − mg."
        },
        {
          "example": {
            "q": "A stone of mass 0.5 kg is whirled in a horizontal circle of radius 2 m at 4 m/s. Find the tension in the string.",
            "steps": "The tension supplies the centripetal force. F = mv²/r = 0.5 × 16 ÷ 2 = 4 N.",
            "a": "4 N"
          }
        },
        {
          "example": {
            "q": "A wheel turns at 120 revolutions per minute. Find its angular velocity.",
            "steps": "120 rev/min = 2 rev/s. ω = 2π × 2 = 4π rad/s, which is about 12.6 rad/s.",
            "a": "4π rad/s"
          }
        },
        {
          "tip": "Centripetal force always points to the centre. If a question asks for the direction of the force on a body in a circle, the answer is towards the centre."
        }
      ],
      "fastTips": [
        "Centripetal force is mv²/r, directed towards the centre of the circle.",
        "A body moving at constant speed in a circle is still accelerating, because its velocity changes direction.",
        "Convert rpm to rad/s by multiplying by 2π and dividing by 60."
      ],
      "questions": []
        },
    {
      "id": "shm",
      "title": "Simple harmonic motion",
      "summary": "Oscillations, period and frequency, the pendulum and the spring, energy in S.H.M., forced vibration and resonance.",
      "lesson": [
        {
          "h": "What is simple harmonic motion?"
        },
        {
          "p": "A body moves with simple harmonic motion (S.H.M.) when its acceleration is directly proportional to its displacement from a fixed point and always points towards that point. The fixed point is the mean or equilibrium position. In symbols, a = −ω²x, where x is the displacement and ω is the angular frequency in rad/s. The minus sign shows that the acceleration opposes the displacement. A swinging pendulum and a mass bouncing on a spring are common examples."
        },
        {
          "formula": [
            "period T = 1 ÷ f",
            "ω = 2πf = 2π ÷ T",
            "a = −ω²x",
            "maximum speed v = ωA",
            "maximum acceleration = ω²A",
            "v = ω √(A² − x²)"
          ]
        },
        {
          "h": "Period of a pendulum and of a spring"
        },
        {
          "p": "The period is the time for one complete oscillation, and the frequency is the number of oscillations per second. For a simple pendulum of length l, T = 2π√(l/g). The period depends on the length and on g, but not on the mass or on the size of a small swing. For a mass m on a spring of force constant k, T = 2π√(m/k). The spring period depends on the mass and on k, but not on g, so it is the same on the Moon as on Earth."
        },
        {
          "example": {
            "q": "A simple pendulum is 2.5 m long. Find its period. Take g = 10 m/s² and π = 3.14.",
            "steps": "T = 2π√(l/g) = 2π√(2.5 ÷ 10) = 2π × 0.5 = π = 3.14 s.",
            "a": "3.14 s"
          }
        },
        {
          "example": {
            "q": "A mass of 0.5 kg hangs on a spring of force constant 200 N/m. Find the period.",
            "steps": "T = 2π√(m/k) = 2π√(0.5 ÷ 200) = 2π × 0.05 = 0.1π, which is about 0.31 s.",
            "a": "0.31 s"
          }
        },
        {
          "h": "Energy in S.H.M."
        },
        {
          "p": "The total energy stays constant when there is no friction. It is ½kA², where A is the amplitude, the largest displacement. At the mean position all the energy is kinetic and the speed is greatest. At each end of the swing the body stops for an instant, so all the energy is potential and the acceleration is greatest. At any displacement x, the kinetic energy is ½k(A² − x²) and the potential energy is ½kx²."
        },
        {
          "h": "Free, damped and forced vibration"
        },
        {
          "p": "A system left to vibrate by itself oscillates at its natural frequency. Friction and air resistance take energy away, so the amplitude falls. This is damping. In forced vibration a repeating force drives the system at another frequency. When the driving frequency equals the natural frequency, the amplitude becomes very large. This is resonance. Useful examples are tuning a radio and the sounding board of a guitar. Harmful examples are a bridge shaking in wind and a glass shattering to a loud note."
        },
        {
          "p": "Common mistakes are using the mass in the pendulum formula, forgetting the square root, and using the maximum speed at the end of the swing. The speed is zero at the ends and greatest at the centre."
        },
        {
          "tip": "In any S.H.M. question, first find ω or T. Everything else follows from it. Remember that speed is greatest at the centre and acceleration is greatest at the ends."
        }
      ],
      "fastTips": [
        "The pendulum period depends on length and g only. The spring period depends on mass and k only.",
        "At the centre the speed is greatest and the acceleration is zero. At the ends the speed is zero and the acceleration is greatest.",
        "Resonance happens when the driving frequency equals the natural frequency."
      ],
      "questions": []
    },
    {
      "id": "equilibrium",
      "title": "Equilibrium of forces and moments",
      "summary": "Resultant and equilibrant, moment of a force, couples, the principle of moments, Lami's theorem and stability.",
      "lesson": [
        {
          "h": "Conditions for equilibrium"
        },
        {
          "p": "A body is in equilibrium when it has no acceleration. For a rigid body two conditions must hold. First, the resultant force is zero, so the forces balance in every direction. Second, the resultant moment about any point is zero, so the body does not start to turn. The equilibrant of a set of forces is the single force that balances them. It has the same size as their resultant but points the opposite way."
        },
        {
          "h": "Moments and couples"
        },
        {
          "p": "The moment of a force about a point is the force multiplied by the perpendicular distance from the point to the line of action of the force. Its unit is the newton metre (N m). A force whose line of action passes through the point has no moment about it. The principle of moments says that for a body in equilibrium, the sum of the clockwise moments about any point equals the sum of the anticlockwise moments about that point. A couple is a pair of equal and opposite parallel forces that do not act along the same line. Its moment is one force multiplied by the perpendicular distance between them, and it causes turning only."
        },
        {
          "formula": [
            "moment = force × perpendicular distance",
            "couple = force × distance between the forces",
            "clockwise moments = anticlockwise moments",
            "Lami: F₁ ÷ sin α = F₂ ÷ sin β = F₃ ÷ sin γ"
          ]
        },
        {
          "example": {
            "q": "A seesaw is balanced about its centre. A 300 N child sits 2 m from the pivot. How far from the pivot must a 400 N child sit on the other side?",
            "steps": "Clockwise moment = anticlockwise moment: 300 × 2 = 400 × d, so d = 600 ÷ 400 = 1.5 m.",
            "a": "1.5 m"
          }
        },
        {
          "h": "Three forces and Lami's theorem"
        },
        {
          "p": "When three forces act at a point and keep it at rest, they form a closed triangle when drawn head to tail. This is the triangle of forces. Lami's theorem is a handy result for three such forces: each force is proportional to the sine of the angle between the other two. A weight hung from two strings is a typical case."
        },
        {
          "example": {
            "q": "A 100 N weight hangs from two equal strings, each making 30° with the horizontal. Find the tension in each string.",
            "steps": "The vertical components must balance the weight: 2T sin 30° = 100. Since sin 30° = 0.5, T = 100 N.",
            "a": "100 N"
          }
        },
      {
          "h": "Centre of gravity and stability"
        },
        {
          "p": "The centre of gravity is the point where the whole weight of a body seems to act. A body in stable equilibrium returns to its position when tilted slightly, because its centre of gravity rises. In unstable equilibrium the centre of gravity falls when the body is tilted, and the body topples, like a cone balanced on its tip. In neutral equilibrium the centre of gravity stays at the same height, like a cone lying on its side. A low centre of gravity and a wide base make a body more stable. A body topples when the vertical line through its centre of gravity falls outside its base."
        },
        {
          "tip": "Take moments about the point where the unknown force acts. That force then has zero moment and drops out of the equation."
        }
      ],
      "fastTips": [
        "The two conditions are zero resultant force and zero resultant moment.",
        "Moment equals force multiplied by the perpendicular distance, not by any distance.",
        "Stable: the centre of gravity rises when tilted. Unstable: it falls. Neutral: it stays level."
      ],
      "questions": []
    },
    {
      "id": "friction",
      "title": "Friction and viscosity",
      "summary": "Static and dynamic friction, the coefficient of friction, reducing friction, viscosity, Stokes' law and terminal velocity.",
      "lesson": [
        {
          "h": "Friction between solids"
        },
        {
          "p": "Friction is the force that opposes the motion, or the attempt at motion, between two surfaces in contact. It acts along the surfaces. Static friction acts when there is no sliding and grows to a largest value called the limiting friction. When sliding starts, the dynamic (kinetic) friction is a little smaller than the limiting friction. The limiting friction F is proportional to the normal reaction R between the surfaces, and F = μR, where μ is the coefficient of limiting friction. It has no unit. Friction does not depend on the area of contact. It depends on the nature of the surfaces and on R."
        },
        {
          "formula": [
            "F = μR",
            "on a level surface R = mg",
            "on a slope at the limiting angle, μ = tan θ"
          ]
        },
        {
          "example": {
            "q": "A 20 kg box rests on a rough floor. The coefficient of friction is 0.4. Find the limiting friction. Take g = 10 m/s².",
            "steps": "R = mg = 20 × 10 = 200 N. F = μR = 0.4 × 200 = 80 N.",
            "a": "80 N"
          }
        },
        {
          "h": "Advantages and ways of reducing friction"
        },
        {
          "p": "Friction lets us walk, grip objects, drive and brake. Nails and screws hold because of friction. The disadvantages are wear and tear, wasted energy and heat in machines. Friction is reduced by lubrication with oil or grease, by polishing the surfaces, by using ball bearings or rollers, and by streamlining a body that moves through a fluid."
        },
        {
          "h": "Viscosity and terminal velocity"
        },
        {
          "p": "Viscosity is the friction inside a fluid. It resists the movement of one layer of fluid over another. Thick liquids such as honey have a high viscosity. The viscosity of a liquid falls as it gets hotter, while the viscosity of a gas rises with temperature. A small sphere falling in a liquid feels a viscous drag that grows with its speed. Stokes' law gives this drag as F = 6πηrv, where η is the viscosity of the liquid, r the radius of the sphere and v its speed."
        },
        {
          "p": "At first the sphere speeds up. As the drag rises, the downward weight is finally balanced by the drag plus the upthrust. The resultant force is then zero and the sphere falls at a steady speed called the terminal velocity. A larger or denser sphere has a larger terminal velocity, because the terminal velocity is proportional to r². A thicker liquid gives a smaller terminal velocity."
        },
        {
          "example": {
            "q": "A sphere has terminal velocity v in a liquid. A sphere of the same material and twice the radius falls in the same liquid. What is its terminal velocity?",
            "steps": "Terminal velocity is proportional to r². With the radius doubled, the speed becomes 2² × v = 4v.",
            "a": "4v"
          }
        },
        {
          "tip": "A block on a slope starts to slide when tan θ = μ. If a question gives the rise and the base of the slope, tan θ = rise ÷ base."
        }
      ],
      "fastTips": [
        "Friction depends on the normal reaction and the surfaces, not on the area of contact.",
        "Limiting friction is larger than kinetic friction.",
        "At terminal velocity the resultant force is zero, so there is no acceleration."
      ],
      "questions": []
    },
    {
      "id": "gravity",
      "title": "Gravitation",
      "summary": "Newton's law of gravitation, g and its variation, mass and weight, escape velocity, orbits and gravitational potential.",
      "lesson": [
        {
          "h": "Newton's law of universal gravitation"
        },
        {
          "p": "Every body in the universe attracts every other body with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centres. In symbols, F = Gm₁m₂/r², where G is the universal gravitational constant, 6.67 × 10⁻¹¹ N m² kg⁻². Doubling the distance makes the force one quarter as large. Doubling one mass doubles the force."
        },
        {
          "formula": [
            "F = G m₁ m₂ ÷ r²",
            "g = GM ÷ R²",
            "weight W = mg",
            "escape velocity v = √(2gR)",
            "gravitational potential V = −GM ÷ r"
          ]
        },
        {
          "h": "Acceleration due to gravity"
        },
        {
          "p": "At the surface of a planet of mass M and radius R, g = GM/R². Away from the surface, g falls with the square of the distance from the centre. At a height equal to the radius above the surface, the distance from the centre is 2R, so g is a quarter of its surface value. The value of g also varies over the Earth. It is greater at the poles than at the equator, because the Earth is slightly flattened and spins. It falls with height and with depth below the surface, and it is zero at the centre."
        },
        {
          "h": "Mass and weight"
        },
        {
          "p": "Mass is the quantity of matter in a body. It is measured in kilograms and is the same everywhere. Weight is the pull of gravity on the body. It is measured in newtons and changes with g. A body of 60 kg has a weight of 600 N on Earth where g = 10 m/s², but a smaller weight on the Moon."
        },
        {
          "h": "Escape velocity, orbits and weightlessness"
        },
        {
          "p": "The escape velocity is the least speed at which a body must be projected to leave a planet and never return. It is v = √(2gR) and does not depend on the mass of the body. For the Earth it is about 11.2 km/s. A parking orbit is the orbit of a satellite that has a period of 24 hours, is above the equator and moves in the same direction as the Earth's spin. The satellite then stays above one point on the Earth. Astronauts in orbit feel weightless because they and the spacecraft fall freely together, so there is no reaction force between them."
        },
        {
          "p": "Gravitational potential at a point is the work done to bring unit mass from infinity to that point. It is negative, V = −GM/r, and zero at infinity. Gravity is a conservative field, which means the work done in moving between two points does not depend on the path. Friction is a non conservative force."
        },
        {
          "example": {
            "q": "Find the escape velocity from a planet of radius 5 × 10⁶ m where g = 10 m/s².",
            "steps": "v = √(2gR) = √(2 × 10 × 5 × 10⁶) = √(10⁸) = 10⁴ m/s.",
            "a": "10 000 m/s"
          }
        },
        {
          "example": {
            "q": "What is the value of g at a height equal to the radius of the Earth above the surface? Take g = 10 m/s² at the surface.",
            "steps": "The distance from the centre is 2R, so g falls to 10 ÷ 2² = 2.5 m/s².",
            "a": "2.5 m/s²"
          }
        },
        {     "tip": "In an inverse square law, multiply the distance by k and the force is divided by k²."
        }
      ],
      "fastTips": [
        "Force is proportional to m₁m₂ and inversely proportional to r². Double the distance and the force becomes one quarter.",
        "Mass stays the same everywhere. Weight changes with g.",
        "Escape velocity does not depend on the mass of the body that escapes."
      ],
      "questions": []
    },
    {
      "id": "elasticity",
      "title": "Elasticity",
      "summary": "Hooke's law, stress, strain and Young's modulus, force extension graphs, work done in a spring and springs in series and parallel.",
      "lesson": [
        {
          "h": "Hooke's law"
        },
        {
          "p": "A material is elastic if it returns to its original size and shape when the stretching force is removed. Hooke's law says that for an elastic material the extension is directly proportional to the stretching force, provided the elastic limit is not passed. In symbols, F = ke, where e is the extension and k is the force constant of the spring in N/m. A stiff spring has a large k. A spring balance uses this law. Its scale is evenly spaced because the extension is proportional to the weight hung on it."
        },
        {
          "h": "Stress, strain and Young's modulus"
        },
        {
          "p": "Stress is the force per unit cross sectional area, F/A, measured in pascals (Pa). Strain is the extension per unit original length, e/L. It has no unit. For a wire within the elastic limit, the ratio of stress to strain is constant. This is Young's modulus Y, and its unit is the pascal. Steel has a much larger Young's modulus than rubber, so it stretches much less for the same stress."
        },
        {
          "formula": [
            "stress = F ÷ A",
            "strain = e ÷ L",
            "Young's modulus Y = (F ÷ A) ÷ (e ÷ L) = FL ÷ (Ae)",
            "F = ke",
            "work done = ½Fe = ½ke²"
          ]
        },
        {
          "example": {
            "q": "A wire of length 2 m and cross section 2 × 10⁻⁶ m² is stretched 1 × 10⁻³ m by a force of 100 N. Find Young's modulus.",
            "steps": "Y = FL ÷ (Ae) = (100 × 2) ÷ (2 × 10⁻⁶ × 1 × 10⁻³) = 200 ÷ (2 × 10⁻⁹) = 1 × 10¹¹ Pa.",
            "a": "1 × 10¹¹ Pa"
          }
        },
        {
          "h": "The force extension graph"
        },
        {
          "p": "A graph of force against extension is a straight line through the origin up to the limit of proportionality. The gradient of the straight part is the force constant k. Past the elastic limit the material no longer returns to its original length and is permanently stretched. Beyond the yield point the extension grows quickly for a small increase in force, and the wire finally snaps at the breaking point. The area under the graph is the work done in stretching."
        },
        {
          "h": "Energy and combinations of springs"
        },
        {
          "p": "The work done in stretching a spring is stored as elastic potential energy. It equals the average force times the extension, ½ × F × e = ½ke². The energy stored per unit volume of a wire is ½ × stress × strain. Two springs of constants k₁ and k₂ joined side by side (in parallel) have a combined constant k₁ + k₂. Joined end to end (in series), 1/k = 1/k₁ + 1/k₂, so the combination is softer than either spring."
        },
        {
          "example": {
            "q": "A spring has a force constant of 200 N/m. How much energy is stored when it is stretched by 5 cm?",
            "steps": "e = 0.05 m. Energy = ½ke² = ½ × 200 × 0.05² = 100 × 0.0025 = 0.25 J.",
            "a": "0.25 J"
          }
        },
        {
          "tip": "Change centimetres and millimetres to metres before you use any of these formulas. Square the extension in ½ke²."
        }
      ],
      "fastTips": [
        "Hooke's law holds only up to the elastic limit.",
        "Young's modulus is stress divided by strain. Its unit is the pascal.",
        "Springs in parallel add their constants. Two equal springs in series give half the constant."
      ],
      "questions": []
    },
    {
      "id": "machines",
      "title": "Simple machines",
      "summary": "Mechanical advantage, velocity ratio and efficiency, levers, pulleys, the inclined plane, wheel and axle and the screw jack.",
      "lesson": [
        {
          "h": "Mechanical advantage, velocity ratio and efficiency"
        },
        {
          "p": "A machine is a device that makes a job easier by changing the size or the direction of a force. The mechanical advantage (M.A.) is the load divided by the effort. The velocity ratio (V.R.) is the distance moved by the effort divided by the distance moved by the load in the same time. The efficiency is the work output divided by the work input, as a percentage. It also equals M.A. divided by V.R. times 100. These ratios have no units."
        },
        {
          "formula": [
            "M.A. = load ÷ effort",
            "V.R. = distance moved by effort ÷ distance moved by load",
            "efficiency = (M.A. ÷ V.R.) × 100%",
            "efficiency = (work output ÷ work input) × 100%"
          ]
        },
        {
          "p": "No real machine is 100% efficient. Some work is lost to friction and to moving the parts of the machine, such as the lower pulley block. A machine does not save work. It lets a small effort move a big load, but the effort moves through a greater distance."
        },
        {
          "example": {
            "q": "A machine with a velocity ratio of 5 lifts a load of 600 N with an effort of 150 N. Find the efficiency.",
            "steps": "M.A. = 600 ÷ 150 = 4. Efficiency = (4 ÷ 5) × 100 = 80%.",
            "a": "80%"
          }
        },
        {
          "h": "Types of simple machine"
        },
            {
              "table": {
            "head": [
              "Machine",
              "Velocity ratio",
              "Example"
            ],
            "rows": [
              [
                "Lever",
                "effort arm ÷ load arm",
                "crowbar, seesaw, wheelbarrow"
              ],
              [
                "Pulley system",
                "number of strands supporting the load",
                "block and tackle"
              ],
              [
                "Inclined plane",
                "length of slope ÷ height",
                "ramp"
              ],
              [
                "Wheel and axle",
                "radius of wheel ÷ radius of axle",
                "windlass, steering wheel"
              ],
              [
                "Screw jack",
                "2π × length of handle ÷ pitch",
                "car jack"
              ],
              [
                "Gear wheels",
                "teeth on driven wheel ÷ teeth on driving wheel",
                "bicycle"
              ]
            ]
          }
        },
        {
          "h": "Levers"
        },
        {
          "p": "A first class lever has the pivot between the effort and the load, as in scissors and a seesaw. A second class lever has the load between the pivot and the effort, as in a wheelbarrow and a nutcracker. A third class lever has the effort between the pivot and the load, as in a pair of tongs and the human forearm. Second class levers always have M.A. greater than 1. Third class levers have M.A. less than 1."
        },
        {
          "example": {
            "q": "A ramp is 5 m long and rises 1 m. A 200 N load is pushed up with an effort of 50 N. Find the V.R., M.A. and efficiency.",
            "steps": "V.R. = length ÷ height = 5 ÷ 1 = 5. M.A. = 200 ÷ 50 = 4. Efficiency = (4 ÷ 5) × 100 = 80%.",
            "a": "V.R. = 5, M.A. = 4, efficiency = 80%"
          }
        },
        {
          "tip": "For a pulley system, count the strands of rope that pull on the lower block. That count is the velocity ratio. A smaller pitch makes the V.R. of a screw jack larger."
        }
      ],
      "fastTips": [
        "M.A. is load divided by effort. V.R. is effort distance divided by load distance.",
        "Efficiency equals M.A. divided by V.R. and is always less than 100%.",
        "For pulleys, the V.R. equals the number of strands supporting the load."
      ],
      "questions": []
    },
    {
      "id": "pressure",
      "title": "Pressure and liquids at rest",
      "summary": "Pressure in solids and liquids, atmospheric pressure and barometers, Pascal's principle, density, upthrust and floating.",
      "lesson": [
        {
          "h": "Pressure"
        },
        {
          "p": "Pressure is the force acting normally on each unit area of a surface. Its SI unit is the pascal (Pa), which is one newton per square metre. A given force gives a larger pressure on a smaller area, which is why a sharp knife cuts better than a blunt one and why snow shoes stop you sinking."
        },
        {
          "formula": [
            "P = F ÷ A",
            "P = ρgh (pressure due to a liquid column)",
            "total pressure at depth h = atmospheric pressure + ρgh",
            "relative density = density of substance ÷ density of water",
            "upthrust = weight of fluid displaced = ρ V g"
          ]
        },
        {
          "h": "Pressure in liquids"
        },
        {
          "p": "The pressure at a point in a liquid depends only on the depth h, the density ρ of the liquid and g. It does not depend on the shape of the container or the area of the surface. The pressure acts equally in all directions at the same depth. The total pressure on a diver is the pressure of the liquid plus the atmospheric pressure above it."
        },
        {
          "example": {
            "q": "Find the pressure due to the water at a depth of 20 m. Take the density of water as 1000 kg/m³ and g = 10 m/s².",
            "steps": "P = ρgh = 1000 × 10 × 20 = 200 000 Pa.",
            "a": "200 000 Pa"
          }
        },
        {
          "h": "Atmospheric pressure and the barometer"
        },
        {
          "p": "The air above us has weight and so exerts atmospheric pressure. At sea level it supports a column of mercury about 760 mm high in a barometer, which is about 1.0 × 10⁵ Pa. The vertical height of the column does not change if the tube is tilted or if its width changes. Atmospheric pressure falls as height above the ground increases, because there is less air above. A barometer can therefore be used as an altimeter to find the height of an aircraft or a mountain. The aneroid barometer has a sealed metal box that is pushed in as pressure rises."
        },
        {
          "h": "Pascal's principle"
        },
        {
          "p": "Pressure applied to a liquid in a closed container is passed on equally and without loss to every part of the liquid and to the walls of the container. This is Pascal's principle. The hydraulic press and the car brake use it. If a small piston of area A₁ carries a force F₁, the pressure is F₁/A₁. The large piston of area A₂ feels the same pressure, so its force is F₂ = F₁ × (A₂/A₁). A small effort can therefore support a large load."
        },
        {
          "example": {
            "q": "A hydraulic press has pistons of area 5 cm² and 100 cm². A force of 20 N acts on the small piston. Find the force on the large piston.",
            "steps": "The pressure is the same on both pistons: F₂ = F₁ × (A₂ ÷ A₁) = 20 × (100 ÷ 5) = 400 N.",
            "a": "400 N"
          }
        },
        {
          "h": "Upthrust, Archimedes' principle and floating"
        },
        {
          "p": "When a body is placed in a fluid, the fluid pushes up on it with a force called the upthrust. Archimedes' principle says that the upthrust on a body wholly or partly immersed in a fluid equals the weight of the fluid it displaces. The apparent weight in the fluid is the true weight minus the upthrust. The law of flotation says that a floating body displaces its own weight of the fluid. A body floats if its average density is less than the density of the liquid, and the fraction of its volume that is submerged equals the ratio of its density to that of the liquid. A hydrometer floats at a depth that shows the density of the liquid. The relative density of a solid can be found as (mass in air) ÷ (mass in air − mass in water)."
        },
        {
          "example": {
            "q": "A block of volume 0.002 m³ is fully submerged in water. Find the upthrust. Take g = 10 m/s².",
            "steps": "Upthrust = weight of water displaced = ρVg = 1000 × 0.002 × 10 = 20 N.",
            "a": "20 N"
          }
        },
        {
          "tip": "A fully submerged body displaces its own volume of fluid. A floating body displaces its own weight of fluid. Do not mix these up."
        }
      ],
      "fastTips": [
        "Pressure in a liquid is ρgh and does not depend on the shape of the vessel.",
        "Pascal's principle: pressure is transmitted equally, so F₂ = F₁ × A₂ ÷ A₁.",
        "A floating body displaces its own weight of liquid. Upthrust equals the weight of fluid displaced."
      ],
      "questions": []
    },
          {

            "id": "matter",
      "title": "Kinetic theory and the molecular nature of matter",
      "summary": "Assumptions of kinetic theory, Brownian motion, diffusion, surface tension, capillarity, adhesion, cohesion and angle of contact.",
      "lesson": [
        {
          "h": "The kinetic theory"
        },
        {
          "p": "The kinetic theory says that matter is made of very small particles that are always in motion. For an ideal gas the main assumptions are that the molecules are very small compared with the distances between them, that they move at random, that collisions between them and with the walls are perfectly elastic, and that there are no forces between the molecules except when they collide. The pressure of a gas is the result of countless molecules hitting the walls of the container. When the temperature rises, the molecules move faster, so the pressure rises if the volume stays the same."
        },
        {
          "h": "Evidence for molecular motion"
        },
        {
          "p": "Brownian motion is the random zigzag movement of tiny smoke or pollen particles seen under a microscope. It is caused by unequal bombardment of the particle by fast moving molecules of the air or liquid. It is evidence that molecules are in constant random motion. Diffusion is the spreading of one substance through another because of the random motion of its molecules. It is fastest in gases, slower in liquids and very slow in solids."
        },
        {
          "h": "Cohesion, adhesion and surface tension"
        },
        {
          "p": "Cohesion is the force of attraction between molecules of the same substance. Adhesion is the force of attraction between molecules of different substances. A molecule inside a liquid is pulled equally in all directions. A molecule at the surface is pulled inward by the molecules below, so the surface behaves like a stretched skin. This property is called surface tension. It is the force acting along a line of unit length in the surface, in N/m, so F = γL. Surface tension makes drops and bubbles round, because a sphere has the smallest surface area for a given volume. It lets a needle or an insect rest on water. It falls when the liquid is heated or when a detergent or soap is added."
        },
        {
          "example": {
            "q": "The surface tension of a liquid is 0.07 N/m. Find the force acting along a line 0.05 m long in the surface.",
            "steps": "F = γL = 0.07 × 0.05 = 0.0035 N.",
            "a": "0.0035 N"
          }
        },
        {
          "h": "Capillarity and angle of contact"
        },
        {
          "p": "The angle of contact is the angle between the surface of a liquid and the wall of the container, measured through the liquid. For water and clean glass it is less than 90°, so the water surface curves up at the edge (a concave meniscus). For mercury and glass it is greater than 90° (a convex meniscus). In a narrow tube, a liquid that wets the glass is pulled up the tube, because adhesion is greater than cohesion. This is capillary rise. Mercury is pushed down in a narrow tube, because cohesion is greater than adhesion. Capillary action explains how water rises in soil and how oil climbs up the wick of a lamp. A narrower tube gives a larger rise."
        },
        {
          "tip": "To decide whether a liquid will rise or fall in a thin tube, compare adhesion with cohesion. Adhesion larger means rise and an angle of contact less than 90°."
        }
      ],
      "fastTips": [
        "Brownian motion is evidence that molecules move constantly and at random.",
        "Surface tension is caused by cohesion and falls as temperature rises.",
        "Water wets glass and rises in a narrow tube. Mercury does not wet glass and is depressed."
      ],
      "questions": []
    },
    {
      "id": "temperature",
      "title": "Temperature and thermal expansion",
      "summary": "Temperature scales, thermometers and calibration, linear, area and volume expansivity, expansion of liquids and the anomalous expansion of water.",
      "lesson": [
        {
          "h": "Temperature and its measurement"
        },
        {
          "p": "Temperature tells how hot or cold a body is. A thermometer uses a thermometric property, a property that changes steadily with temperature, such as the length of a mercury column or the resistance of a wire. To calibrate a thermometer we mark two fixed points. The lower fixed point is the ice point, 0 °C, the temperature of pure melting ice. The upper fixed point is the steam point, 100 °C, the temperature of steam above boiling water at standard pressure. The distance between them is the fundamental interval. A clinical thermometer has a narrow constriction that keeps the mercury in place so that the reading can be taken after the thermometer is removed from the patient."
        },
        {
          "formula": [
            "T (kelvin) = θ (°C) + 273",
            "F = (9 ÷ 5) × C + 32",
            "θ = (lθ − l₀) ÷ (l₁₀₀ − l₀) × 100"
          ]
        },
        {
          "example": {
            "q": "The mercury column in a thermometer is 4 cm at the ice point and 24 cm at the steam point. Find the temperature when the column is 10 cm long.",
            "steps": "θ = (10 − 4) ÷ (24 − 4) × 100 = 6 ÷ 20 × 100 = 30 °C.",
            "a": "30 °C"
          }
        },
        {
          "h": "Expansion of solids"
        },
        {
          "p": "Most solids expand when heated. The linear expansivity α is the increase in length per unit original length per kelvin of temperature rise. The increase in length is ΔL = αLΔθ. Area expansivity is about 2α and volume expansivity about 3α. Expansion has uses and problems. Gaps are left between railway lines and bridge sections to prevent buckling. A bimetallic strip is made of two metals that expand by different amounts. It bends towards the metal with the smaller expansivity when heated, and is used in thermostats and fire alarms."
        },
        {
          "example": {
            "q": "An iron rod 10 m long has a linear expansivity of 1.2 × 10⁻⁵ per kelvin. Find the increase in length when its temperature rises by 50 °C.",
            "steps": "ΔL = αLΔθ = 1.2 × 10⁻⁵ × 10 × 50 = 6 × 10⁻³ m = 6 mm.",
            "a": "6 mm"
          }
        },
        {
          "h": "Expansion of liquids"
        },
        {
          "p": "A liquid expands more than its container. When a liquid in a glass vessel is heated, the vessel also expands, so the rise in level shows only the apparent expansion. The real expansivity of the liquid is the apparent expansivity plus the expansivity of the vessel: γ(real) = γ(apparent) + γ(vessel)."
        },
        {
          "p": "Water behaves in an unusual way. When it is cooled from room temperature it contracts until 4 °C, where it has its smallest volume and greatest density. Below 4 °C it expands until it freezes. This is the anomalous expansion of water. Because of it, the water at the bottom of a frozen lake stays at about 4 °C, so fish survive in winter."
        },
        {
          "tip": "Always change temperatures to kelvin when you use the gas laws, but a temperature change of 1 °C is the same as a change of 1 K."
        }
      ],
      "fastTips": [
        "T in kelvin equals the Celsius value plus 273.",
        "ΔL = αLΔθ. Area expansivity is 2α and volume expansivity is 3α.",
        "Water has its greatest density at 4 °C."
      ],
      "questions": []
    },
    {
      "id": "latent",
      "title": "Quantity of heat and change of state",
      "summary": "Heat capacity, specific heat capacity, method of mixtures, electrical heating, specific latent heat, and the effects of pressure and impurities.",
      "lesson": [
        {
          "h": "Heat capacity and specific heat capacity"
        },
        {
          "p": "Heat is a form of energy that flows from a hot body to a cooler one. Heat capacity C is the heat needed to raise the temperature of a whole body by 1 K, in J/K. The specific heat capacity c is the heat needed to raise the temperature of 1 kg of a substance by 1 K, in J/(kg K). Water has a high specific heat capacity of about 4200 J/(kg K), which is why it is used for cooling and for heating systems."
        },
        {
          "formula": [
            "Q = mcΔθ",
            "C = mc",
            "Q = m L (change of state)",
            "electrical heat = I V t = P t",
            "heat lost by hot body = heat gained by cold body"
          ]
        },
        {
          "example": {
            "q": "How much heat is needed to raise the temperature of a 2 kg copper block from 20 °C to 70 °C? The specific heat capacity of copper is 400 J/(kg K).",
            "steps": "Q = mcΔθ = 2 × 400 × 50 = 40 000 J.",
            "a": "40 000 J"
          }
        },
        {
          "h": "Finding specific heat capacity"
        },
        {
          "p": "In the method of mixtures, a hot body is put into cold water. If no heat is lost to the surroundings, the heat lost by the hot body equals the heat gained by the cold body and its container. In the electrical method, a heater of power P is switched on for time t, so the heat supplied is Pt. This equals mcΔθ for the heated substance."
        },
        {
          "example": {
            "q": "200 g of water at 80 °C is mixed with 300 g of water at 20 °C. Find the final temperature.",
            "steps": "Heat lost = heat gained: 0.2 × 4200 × (80 − θ) = 0.3 × 4200 × (θ − 20). Then 16 − 0.2θ = 0.3θ − 6, so 0.5θ = 22 and θ = 44 °C.",
            "a": "44 °C"
          }
        },
        {
          "h": "Latent heat and change of state"
        },
        {
          "p": "During melting and boiling the temperature stays constant while heat is still being supplied. This heat is the latent heat. It breaks the forces that hold the molecules together and does not raise the temperature. The specific latent heat of fusion is the heat needed to change 1 kg of a solid to liquid at its melting point. The specific latent heat of vaporisation is the heat needed to change 1 kg of liquid to vapour at its boiling point. For water these are about 3.36 × 10⁵ J/kg and 2.26 × 10⁶ J/kg."
        },
        {
          "example": {
            "q": "Find the heat needed to change 0.5 kg of ice at 0 °C to water at 0 °C. The specific latent heat of fusion of ice is 3.36 × 10⁵ J/kg.",
            "steps": "Q = mL = 0.5 × 336 000 = 168 000 J.",
            "a": "168 000 J"
          }
        },
        {
          "h": "Melting, evaporation and boiling; effect of pressure and impurities"
        },
        {
          "p": "Melting happens at a fixed temperature. Boiling happens at the boiling point throughout the liquid. Evaporation happens at any temperature, only at the surface, and causes cooling. Raising the external pressure raises the boiling point, which is how a pressure cooker works. Raising the pressure lowers the melting point of ice, which lets ice skates and wires glide through ice. Dissolved substances raise the boiling point and lower the melting point of a liquid. Salt on icy roads lowers the freezing point of water."
        },
        {
          "tip": "On a heating curve, the flat parts are changes of state. The sloping parts are changes of temperature. Use Q = mcΔθ for slopes and Q = mL for flat parts."
        }
      ],
      "fastTips": [
        "Use Q = mcΔθ when the temperature changes and Q = mL when the state changes.",
        "In a mixture, heat lost by the hot body equals heat gained by the cold body.",
        "More pressure raises the boiling point. Impurities raise the boiling point and lower the melting point."
      ],
      "questions": []
    },
        {"id": "vapours",
      "title": "Vapours and humidity",
      "summary": "Saturated and unsaturated vapour, saturated vapour pressure, boiling, dew point, humidity and hygrometers.",
      "lesson": [
        {
          "h": "Saturated and unsaturated vapour"
        },
        {
          "p": "A vapour is the gas that comes from a liquid. Vapour is called unsaturated when it can still take in more molecules from the liquid at that temperature. A vapour is saturated when it is in dynamic balance with the liquid, so that as many molecules return to the liquid as leave it. The pressure of a saturated vapour is the saturated vapour pressure (S.V.P.). It depends only on the temperature and rises quickly as the temperature rises. It does not depend on the volume of the space or on the amount of liquid. If a saturated vapour is compressed at constant temperature, its pressure does not change, but some vapour condenses."
        },
        {
          "h": "S.V.P. and boiling"
        },
        {
          "p": "A liquid boils when its saturated vapour pressure equals the external pressure. Water boils at 100 °C at normal atmospheric pressure because its S.V.P. is then about 1.0 × 10⁵ Pa. On a mountain top the pressure is lower, so water boils at a lower temperature. In a pressure cooker the pressure is higher, so water boils above 100 °C and food cooks faster. The S.V.P. can be measured by introducing a little liquid into the vacuum above the mercury in a barometer tube. The depression of the mercury column gives the S.V.P."
        },
        {
          "h": "Humidity and dew point"
        },
        {
          "p": "Humidity tells how much water vapour is in the air. The dew point is the temperature at which the water vapour in the air just saturates it, so that dew begins to form when the air is cooled. Relative humidity is the ratio of the mass of water vapour present in a given volume of air to the mass needed to saturate it at the same temperature. It is also found from pressures: relative humidity = (S.V.P. at the dew point ÷ S.V.P. at the air temperature) × 100%."
        },
        {
          "example": {
            "q": "The S.V.P. of water at the dew point is 1.2 kPa and at the air temperature is 2.4 kPa. Find the relative humidity.",
            "steps": "Relative humidity = (1.2 ÷ 2.4) × 100 = 50%.",
            "a": "50%"
          }
        },
        {
          "h": "Hygrometers and weather"
        },
        {
          "p": "A wet and dry bulb hygrometer has two thermometers. The bulb of one is wrapped in a wet cloth. Evaporation cools the wet bulb, so it reads lower. The drier the air, the faster the evaporation and the larger the difference in readings. Equal readings mean the air is saturated. When warm moist air cools to its dew point, the vapour condenses. Dew forms on cool surfaces. Mist and fog are tiny droplets near the ground. Clouds are droplets high up, and rain falls when the droplets grow large enough."
        },
        {
          "tip": "To find relative humidity, put the S.V.P. at the dew point on top and the S.V.P. at the actual air temperature underneath. The answer is always 100% or less."
        }
      ],
      "fastTips": [
        "A liquid boils when its S.V.P. equals the external pressure.",
        "The S.V.P. depends only on temperature. Compressing a saturated vapour makes some of it condense.",
        "Relative humidity equals S.V.P. at the dew point divided by S.V.P. at the air temperature."
      ],
      "questions": []
    },
    {
      "id": "gaslaws",
      "title": "Gas laws",
      "summary": "Boyle's law, Charles' law, the pressure law, absolute zero, the general gas equation, the ideal gas equation and the Van der Waals equation.",
      "lesson": [
        {
          "h": "The three gas laws"
        },
        {
          "p": "Boyle's law: for a fixed mass of gas at constant temperature, the pressure is inversely proportional to the volume, so PV is constant. Charles' law: at constant pressure, the volume is directly proportional to the temperature measured in kelvin. The pressure law: at constant volume, the pressure is directly proportional to the temperature in kelvin. Always change °C to K by adding 273 before you use Charles' law or the pressure law."
        },
        {
          "formula": [
            "P₁V₁ = P₂V₂ (constant T)",
            "V₁ ÷ T₁ = V₂ ÷ T₂ (constant P)",
            "P₁ ÷ T₁ = P₂ ÷ T₂ (constant V)",
            "P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂",
            "PV = nRT, with R = 8.3 J/(mol K)"
          ]
        },
        {
          "example": {
            "q": "A gas has a volume of 300 cm³ at 27 °C. Find its volume at 127 °C at the same pressure.",
            "steps": "T₁ = 300 K and T₂ = 400 K. V₂ = V₁ × T₂ ÷ T₁ = 300 × 400 ÷ 300 = 400 cm³.",
            "a": "400 cm³"
          }
        },
        {
          "h": "Absolute zero"
        },
        {
          "p": "If a graph of the volume of a gas against its temperature in °C is extended backwards, it cuts the temperature axis at −273 °C. This is the absolute zero of temperature, the lowest temperature possible. The Kelvin scale starts there, with 0 K = −273 °C. Standard temperature and pressure (s.t.p.) are 0 °C (273 K) and 760 mm of mercury, about 1.0 × 10⁵ Pa."
        },
        {
          "h": "The general and ideal gas equations"
        },
        {
          "p": "The three laws combine into the general gas equation, P₁V₁/T₁ = P₂V₂/T₂, for a fixed mass of gas. For n moles of an ideal gas, PV = nRT, where R is the molar gas constant. An ideal gas obeys the gas laws at all temperatures and pressures. A real gas behaves almost ideally at low pressure and high temperature, but at high pressure and low temperature the molecules take up space and attract one another."
        },
        {
          "example": {
            "q": "Find the pressure of 1 mole of an ideal gas at 300 K that fills a volume of 0.0249 m³. Take R = 8.3 J/(mol K).",
            "steps": "P = nRT ÷ V = (1 × 8.3 × 300) ÷ 0.0249 = 2490 ÷ 0.0249 = 100 000 Pa.",
            "a": "1.0 × 10⁵ Pa"
          }
        },
        {
          "h": "Kinetic explanation and the Van der Waals equation"
        },
        {
          "p": "In the kinetic theory, raising the temperature of a gas at constant volume makes the molecules move faster. They strike the walls harder and more often, so the pressure rises. This explains the pressure law. For one mole of a real gas, the Van der Waals equation is (P + a/V²)(V − b) = RT. The term a/V² corrects the pressure for the attraction between molecules, and b corrects the volume for the space taken up by the molecules themselves."
        },
        {
          "tip": "Check every gas question for temperatures in °C. If you see one, change it to kelvin before doing anything else."
        }
      ],
      "fastTips": [
        "Temperatures must be in kelvin in the gas laws.",
        "Boyle: PV constant. Charles: V over T constant. Pressure law: P over T constant.",
        "In the Van der Waals equation, a corrects for attraction between molecules and b for the volume of the molecules."
      ],
      "questions": []
    },
        { "id": "transfer",
      "title": "Heat transfer",
      "summary": "Conduction, convection and radiation, thermal conductivity and temperature gradient, the thermos flask, land and sea breezes and heat engines.",
      "lesson": [
        {
          "h": "Conduction, convection and radiation"
        },
        {
          "p": "Heat travels in three ways. In conduction, heat passes through a material from molecule to molecule without the material moving. Metals conduct well because they contain free electrons that carry energy quickly. Liquids and gases are poor conductors. In convection, heat is carried by the movement of the heated fluid itself. Hot fluid expands, becomes less dense and rises, while cooler fluid sinks to take its place. Convection cannot happen in solids or in a vacuum. In radiation, heat travels as electromagnetic waves, and no medium is needed. This is how the heat of the Sun reaches the Earth."
        },
        {
          "formula": [
            "rate of heat flow, Q ÷ t = k A (θ₁ − θ₂) ÷ L",
            "temperature gradient = (θ₁ − θ₂) ÷ L",
            "heat flux = Q ÷ (t A)"
          ]
        },
        {
          "p": "Here k is the thermal conductivity of the material, in W/(m K), A is the cross sectional area, L is the length and θ₁ − θ₂ is the temperature difference between the ends. The temperature gradient is the temperature change per metre of length, in K/m. The heat flux is the heat flowing per second through each square metre, in W/m²."
        },
        {
          "example": {
            "q": "A copper rod of length 2 m and cross sectional area 0.01 m² has its ends at 100 °C and 0 °C. The thermal conductivity of copper is 400 W/(m K). Find the rate of heat flow.",
            "steps": "Q/t = kAΔθ ÷ L = 400 × 0.01 × 100 ÷ 2 = 200 W.",
            "a": "200 W"
          }
        },
        {
          "h": "Radiation and the surface"
        },
        {
          "p": "A dull black surface is the best absorber and the best emitter of radiation. A shiny silvered surface is the best reflector and the poorest absorber and emitter. This is why cooking pots are shiny outside to keep heat in, why solar collectors are painted black, and why light coloured clothes are worn in hot weather."
        },
        {
          "h": "The thermos flask"
        },
        {
          "p": "A thermos flask keeps liquids hot or cold by cutting all three ways of heat transfer. The double wall has a vacuum between the walls, which stops conduction and convection. The glass surfaces are silvered, which reflects radiation back. The cork or plastic stopper, which is a poor conductor, reduces loss from the top."
        },
        {
          "h": "Land and sea breezes and engines"
        },
        {
          "p": "By day the land warms faster than the sea. Warm air rises over the land and cooler air blows in from the sea. This is the sea breeze. At night the land cools faster, so the breeze blows from the land to the sea. This is the land breeze. In an internal combustion engine, fuel burns inside the cylinder and pushes a piston. In a jet engine, burning fuel heats air that rushes out backward, and the engine takes in oxygen from the air. A rocket carries its own oxygen, so it can work in space. An electric engine gives no exhaust fumes at the point of use and is quieter. A combustion engine carries its energy supply in its tank and can travel far without recharging."
        },
        {
          "tip": "When asked how a thermos flask or a greenhouse works, name the three ways of heat transfer and say which feature stops each one."
        }
      ],
      "fastTips": [
        "Conduction needs matter, convection needs a fluid, radiation needs no medium.",
        "Rate of heat flow is kAΔθ divided by L.",
        "In a thermos flask the vacuum stops conduction and convection, and the silvering reduces radiation."
      ],
      "questions": []
    }
  ]
};

          
          
