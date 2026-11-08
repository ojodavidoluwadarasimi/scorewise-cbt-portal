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
    }
  ]
};
