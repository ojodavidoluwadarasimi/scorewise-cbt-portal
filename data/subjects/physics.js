// Physics content: motion, forces, energy, heat and electricity. Take g = 10 m/s² unless a question says otherwise.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["physics"] = {
  "topics": [
    {
      "id": "motion",
      "title": "Motion in a straight line",
      "summary": "Speed, velocity, acceleration and the three equations of motion.",
      "lesson": [
        {
          "h": "Speed, velocity and acceleration"
        },
        {
          "p": "Speed is how fast an object moves and has size only. Velocity is speed in a given direction. Acceleration is the rate at which velocity changes, measured in m/s². A quantity with size and direction is a vector, such as velocity and acceleration. A quantity with size only is a scalar, such as speed, distance and time."
        },
        {
          "diagram": {
            "src": "assets/images/phys_dt_graphs.svg",
            "alt": "Distance time graphs for uniform speed, rest and acceleration",
            "caption": "Distance time graphs"
          }
        },
        {
          "formula": [
            "average speed = total distance ÷ total time",
            "a = (v − u) / t",
            "v = u + at",
            "s = ut + ½at²",
            "v² = u² + 2as"
          ]
        },
        {
          "h": "Using the equations"
        },
        {
          "p": "Here u is the starting velocity, v is the final velocity, a is the acceleration, t is the time and s is the distance. Write down what you know, find the equation that contains the unknown and the knowns, and solve. A body that starts from rest has u = 0. A body that stops has v = 0."
        },
        {
          "diagram": {
            "src": "assets/images/phys_vt_graphs.svg",
            "alt": "Velocity time graphs for constant velocity, acceleration and deceleration",
            "caption": "Velocity time graphs"
          }
        },
        {
          "h": "Free fall"
        },
        {
          "p": "For objects moving up or down under gravity, use the same equations with a = g = 10 m/s². Going up, the acceleration acts against the motion, so use −10 m/s². At the highest point the velocity is zero."
        },
        {
          "example": {
            "q": "A car starts from rest and accelerates at 2 m/s² for 5 s. Find its final speed.",
            "steps": "u = 0, a = 2 and t = 5. Use v = u + at = 0 + 2 × 5 = 10.",
            "a": "10 m/s"
          }
        },
        {
          "example": {
            "q": "A ball is thrown upward at 20 m/s. Find the greatest height (g = 10 m/s²).",
            "steps": "At the top v = 0. Use v² = u² + 2as: 0 = 400 − 20s, so s = 20.",
            "a": "20 m"
          }
        },
        {
          "tip": "Before you calculate, change all units to metres and seconds. A speed of 72 km/h is 20 m/s, found by dividing by 3.6."
        }
      ],
      "fastTips": [
        "List u, v, a, s and t from the question first. The missing letter tells you which equation to use.",
        "Convert km/h to m/s by dividing by 3.6.",
        "At the top of a throw the velocity is zero, but the acceleration is still 10 m/s² downward."
      ],
      "questions": [
        {
          "q": "A car starts from rest and accelerates uniformly at 2 m/s² for 5 s. What is its final speed?",
          "options": [
            "7 m/s",
            "10 m/s",
            "2.5 m/s",
            "25 m/s"
          ],
          "answer": 1,
          "explanation": "v = u + at = 0 + 2 × 5 = 10 m/s.",
          "steps": [
            "Write what is given: u = 0, a = 2 m/s² and t = 5 s.",
            "Use v = u + at.",
            "v = 0 + 2 × 5 = 10 m/s."
          ]
        },
        {
          "q": "How far does the car in the previous question travel in the 5 s?",
          "options": [
            "10 m",
            "50 m",
            "25 m",
            "12.5 m"
          ],
          "answer": 2,
          "explanation": "s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m.",
          "steps": [
            "Use s = ut + ½at² with u = 0, a = 2 and t = 5.",
            "s = ½ × 2 × 5² = 25 m."
          ],
          "trap": "Do not use s = v × t with the final speed. The speed was not 10 m/s the whole time."
        },
        {
          "q": "A stone is thrown vertically upward at 20 m/s. Taking g = 10 m/s², what is the greatest height reached?",
          "options": [
            "20 m",
            "40 m",
            "10 m",
            "200 m"
          ],
          "answer": 0,
          "explanation": "At the top v = 0. From v² = u² + 2as, 0 = 20² − 2 × 10 × s, so s = 400/20 = 20 m."
        },
        {
          "q": "A bus travels 120 km in 2 hours. What is its average speed?",
          "options": [
            "240 km/h",
            "60 km/h",
            "30 km/h",
            "122 km/h"
          ],
          "answer": 1,
          "explanation": "Average speed = distance ÷ time = 120 ÷ 2 = 60 km/h."
        },
        {
          "q": "A car moving at 20 m/s is brought to rest in 4 s. What is its deceleration?",
          "options": [
            "80 m/s²",
            "0.2 m/s²",
            "16 m/s²",
            "5 m/s²"
          ],
          "answer": 3,
          "explanation": "a = (v − u)/t = (0 − 20)/4 = −5 m/s². The deceleration is 5 m/s².",
          "trap": "Multiplying 20 by 4 gives 80, which is wrong. Acceleration is change of speed divided by time."
        },
        {
          "q": "Which of these is a vector quantity?",
          "options": [
            "Speed",
            "Distance",
            "Velocity",
            "Time"
          ],
          "answer": 2,
          "explanation": "Velocity has both size and direction, so it is a vector. Speed, distance and time have size only."
        }
      ]
    },
    {
      "id": "forces",
      "title": "Newton's laws and momentum",
      "summary": "Force, mass, weight, the three laws of motion and momentum.",
      "lesson": [
        {
          "h": "The three laws of motion"
        },
        {
          "ul": [
            "First law: a body stays at rest or moves at constant velocity unless a net force acts on it. This idea is called inertia.",
            "Second law: the net force on a body equals its mass times its acceleration, F = ma.",
            "Third law: when one body pushes on another, the second pushes back with an equal force in the opposite direction."
          ]
        },
        {
          "formula": [
            "F = ma (force in newtons, mass in kg)",
            "W = mg (weight in newtons)",
            "momentum p = mv",
            "F = change in momentum ÷ time"
          ]
        },
        {
          "h": "Mass and weight"
        },
        {
          "p": "Mass is the amount of matter in a body and is measured in kilograms. It does not change from place to place. Weight is the pull of gravity on that mass and is measured in newtons. On Earth we take g = 10 N/kg in JAMB style questions, so a 6 kg body weighs 60 N."
        },
        {
          "h": "Momentum"
        },
        {
          "p": "Momentum is mass times velocity. In a collision with no outside force, the total momentum before equals the total momentum after. This is the law of conservation of momentum. Force can also be written as the rate of change of momentum."
        },
        {
          "example": {
            "q": "A force of 20 N acts on a 5 kg mass. Find its acceleration.",
            "steps": "From F = ma, a = F/m = 20 ÷ 5 = 4.",
            "a": "4 m/s²"
          }
        },
        {
          "tip": "If a question says a body moves at constant velocity, the net force is zero. Many candidates forget this and look for a force that is not there."
        }
      ],
      "fastTips": [
        "Constant velocity means zero net force, and acceleration means there is a net force.",
        "Weight uses g, but mass never changes with place.",
        "Write momentum with units of kg m/s so you do not confuse it with force."
      ],
      "questions": [
        {
          "q": "A net force of 20 N acts on a body of mass 5 kg. What is its acceleration?",
          "options": [
            "4 m/s²",
            "100 m/s²",
            "0.25 m/s²",
            "15 m/s²"
          ],
          "answer": 0,
          "explanation": "a = F/m = 20 ÷ 5 = 4 m/s²."
        },
        {
          "q": "Take g = 10 N/kg. What is the weight of a body of mass 6 kg?",
          "options": [
            "6 N",
            "16 N",
            "60 N",
            "0.6 N"
          ],
          "answer": 2,
          "explanation": "W = mg = 6 × 10 = 60 N."
        },
        {
          "q": "What is the momentum of a 2 kg mass moving at 8 m/s?",
          "options": [
            "16 kg m/s",
            "10 kg m/s",
            "4 kg m/s",
            "6 kg m/s"
          ],
          "answer": 0,
          "explanation": "Momentum = mass × velocity = 2 × 8 = 16 kg m/s."
        },
        {
          "q": "A body moves at a constant velocity. The net force on it is ______.",
          "options": [
            "equal to its weight",
            "zero",
            "equal to its mass",
            "always increasing"
          ],
          "answer": 1,
          "explanation": "Constant velocity means no acceleration, so by the second law the net force is zero."
        },
        {
          "q": "A car of mass 1,000 kg accelerates from rest to 20 m/s in 10 s. What is the net force on it?",
          "options": [
            "200 N",
            "20,000 N",
            "10,000 N",
            "2,000 N"
          ],
          "answer": 3,
          "explanation": "a = 20/10 = 2 m/s². Then F = ma = 1,000 × 2 = 2,000 N.",
          "steps": [
            "Find the acceleration: a = (20 − 0)/10 = 2 m/s².",
            "Use F = ma: F = 1,000 × 2 = 2,000 N."
          ]
        },
        {
          "q": "A passenger moves forward when a bus stops suddenly. Which law explains this?",
          "options": [
            "Third law of motion",
            "Second law of motion",
            "First law of motion",
            "Law of gravitation"
          ],
          "answer": 2,
          "explanation": "The passenger keeps moving at the old velocity because of inertia. This is the first law of motion."
        }
      ]
    },
    {
      "id": "energy",
      "title": "Work, energy and power",
      "summary": "Work done, kinetic and potential energy, power and efficiency.",
      "lesson": [
        {
          "h": "Work and energy"
        },
        {
          "p": "Work is done when a force moves an object in the direction of the force. Energy is the ability to do work. Both are measured in joules. A moving body has kinetic energy, and a body held at a height has potential energy. The total energy stays the same when energy changes form, so a falling object loses potential energy and gains kinetic energy."
        },
        {
          "formula": [
            "work done W = F × d",
            "kinetic energy = ½mv²",
            "potential energy = mgh",
            "power P = W / t",
            "efficiency = (useful output ÷ input) × 100%"
          ]
        },
        {
          "h": "Power and efficiency"
        },
        {
          "p": "Power is the rate of doing work and is measured in watts, where 1 W is 1 J every second. No machine is 100% efficient, because some energy is always wasted as heat and sound. Efficiency compares the useful energy you get with the energy you put in."
        },
        {
          "h": "Conservation of energy"
        },
        {
          "p": "For a body falling from height h, the potential energy lost equals the kinetic energy gained, so mgh = ½mv². The mass cancels, which gives v = √(2gh). This shortcut solves many JAMB questions on falling bodies."
        },
        {
          "example": {
            "q": "A force of 50 N moves a box 4 m in its own direction. Find the work done.",
            "steps": "W = F × d = 50 × 4 = 200.",
            "a": "200 J"
          }
        },
        {
          "tip": "Check which energy the question needs. A body at rest high up has only potential energy, and the same body just before landing has only kinetic energy."
        }
      ],
      "fastTips": [
        "Square the speed before you multiply by half the mass. Many marks are lost by squaring at the wrong step.",
        "For a falling body, use v = √(2gh) and skip the mass.",
        "Efficiency can never be more than 100%, so check your answer."
      ],
      "questions": [
        {
          "q": "A force of 50 N moves a box 4 m in the direction of the force. How much work is done?",
          "options": [
            "54 J",
            "12.5 J",
            "46 J",
            "200 J"
          ],
          "answer": 3,
          "explanation": "Work = force × distance = 50 × 4 = 200 J."
        },
        {
          "q": "What is the kinetic energy of a 2 kg body moving at 3 m/s?",
          "options": [
            "6 J",
            "9 J",
            "18 J",
            "3 J"
          ],
          "answer": 1,
          "explanation": "KE = ½mv² = ½ × 2 × 3² = 9 J.",
          "trap": "Square the speed only, not the mass. Using 2 × 3 squared gives 36, which is wrong."
        },
        {
          "q": "Taking g = 10 m/s², what is the potential energy of a 5 kg body at a height of 10 m?",
          "options": [
            "500 J",
            "50 J",
            "15 J",
            "5,000 J"
          ],
          "answer": 0,
          "explanation": "PE = mgh = 5 × 10 × 10 = 500 J."
        },
        {
          "q": "A machine does 600 J of work in 20 s. What is its power?",
          "options": [
            "12,000 W",
            "580 W",
            "30 W",
            "0.03 W"
          ],
          "answer": 2,
          "explanation": "Power = work ÷ time = 600 ÷ 20 = 30 W."
        },
        {
          "q": "A machine takes in 400 J and gives out 300 J of useful energy. What is its efficiency?",
          "options": [
            "133%",
            "75%",
            "25%",
            "1.3%"
          ],
          "answer": 1,
          "explanation": "Efficiency = (300 ÷ 400) × 100 = 75%.",
          "trap": "Always put the useful output on top and the input at the bottom. Reversing them gives an efficiency above 100%."
        },
        {
          "q": "A ball falls from rest from a height of 20 m. With g = 10 m/s² and no air resistance, what is its speed just before it hits the ground?",
          "options": [
            "10 m/s",
            "40 m/s",
            "20 m/s",
            "200 m/s"
          ],
          "answer": 2,
          "explanation": "mgh = ½mv², so v = √(2gh) = √(2 × 10 × 20) = √400 = 20 m/s.",
          "steps": [
            "Potential energy lost equals kinetic energy gained: mgh = ½mv².",
            "Cancel m: v² = 2gh = 2 × 10 × 20 = 400.",
            "So v = 20 m/s."
          ]
        }
      ]
    },
    {
      "id": "heat",
      "title": "Heat and temperature",
      "summary": "Temperature scales, specific heat capacity, latent heat, heat transfer and the gas laws.",
      "lesson": [
        {
          "h": "Temperature and heat"
        },
        {
          "p": "Temperature tells you how hot a body is, while heat is the energy that flows because of a temperature difference. Temperature in kelvin is the temperature in degrees Celsius plus 273. So 27 °C is 300 K. In gas law questions you must always use kelvin."
        },
        {
          "formula": [
            "Q = mcΔθ (heat to change temperature)",
            "Q = ml (heat to change state)",
            "Boyle's law: P₁V₁ = P₂V₂ at constant temperature",
            "K = °C + 273"
          ]
        },
        {
          "h": "Specific heat capacity and latent heat"
        },
        {
          "p": "The specific heat capacity c is the heat needed to raise the temperature of 1 kg of a material by 1 K. Water has a high value, about 4,200 J/kg K, which is why it heats and cools slowly. Latent heat is the heat taken in or given out when a substance changes state without any change of temperature, such as ice melting at 0 °C."
        },
        {
          "h": "How heat travels"
        },
        {
          "table": {
            "head": [
              "Method",
              "Needs a material?",
              "Example"
            ],
            "rows": [
              [
                "Conduction",
                "Yes, mostly solids",
                "A metal spoon in hot soup"
              ],
              [
                "Convection",
                "Yes, liquids and gases",
                "Warm air rising from a stove"
              ],
              [
                "Radiation",
                "No, it can cross a vacuum",
                "Heat from the sun reaching Earth"
              ]
            ]
          }
        },
        {
          "p": "Dull black surfaces are the best absorbers and emitters of radiation. Shiny silver surfaces are the best reflectors, which is why a flask has a shiny inside."
        },
        {
          "example": {
            "q": "How much heat raises 2 kg of water by 10 °C? Take c = 4,200 J/kg K.",
            "steps": "Q = mcΔθ = 2 × 4,200 × 10 = 84,000.",
            "a": "84,000 J"
          }
        },
        {
          "tip": "A change of temperature of 10 °C is also a change of 10 K, so you do not need to convert in Q = mcΔθ. Convert to kelvin only for gas law questions."
        }
      ],
      "fastTips": [
        "Use kelvin for gas laws and degrees Celsius for differences.",
        "During a change of state the temperature stays the same, so use Q = ml and not Q = mcΔθ.",
        "Radiation is the only way heat crosses empty space."
      ],
      "questions": [
        {
          "q": "A temperature of 300 K is equal to ______.",
          "options": [
            "573 °C",
            "27 °C",
            "−27 °C",
            "300 °C"
          ],
          "answer": 1,
          "explanation": "°C = K − 273 = 300 − 273 = 27 °C."
        },
        {
          "q": "How much heat is needed to raise the temperature of 2 kg of water by 10 °C? Take c = 4,200 J/kg K.",
          "options": [
            "8,400 J",
            "42,000 J",
            "84,000 J",
            "840 J"
          ],
          "answer": 2,
          "explanation": "Q = mcΔθ = 2 × 4,200 × 10 = 84,000 J."
        },
        {
          "q": "How much heat is needed to melt 0.5 kg of ice at 0 °C? The specific latent heat of fusion of ice is 3.4 × 10⁵ J/kg.",
          "options": [
            "6.8 × 10⁵ J",
            "1.7 × 10⁵ J",
            "3.4 × 10⁵ J",
            "1.7 × 10⁴ J"
          ],
          "answer": 1,
          "explanation": "Q = ml = 0.5 × 3.4 × 10⁵ = 1.7 × 10⁵ J."
        },
        {
          "q": "By which method can heat travel through a vacuum?",
          "options": [
            "Conduction",
            "Convection",
            "Radiation",
            "Evaporation"
          ],
          "answer": 2,
          "explanation": "Conduction and convection need a material to carry the heat. Radiation does not, so it can cross a vacuum."
        },
        {
          "q": "A gas at 100 kPa has a volume of 6 dm³. It is compressed to 2 dm³ at constant temperature. What is the new pressure?",
          "options": [
            "33 kPa",
            "200 kPa",
            "300 kPa",
            "600 kPa"
          ],
          "answer": 2,
          "explanation": "By Boyle's law, P₁V₁ = P₂V₂, so P₂ = (100 × 6) ÷ 2 = 300 kPa.",
          "trap": "The volume goes down, so the pressure must go up. If your answer is smaller than 100 kPa, you have turned the fraction upside down."
        },
        {
          "q": "Which surface is the best absorber of radiant heat?",
          "options": [
            "Shiny white",
            "Dull black",
            "Shiny silver",
            "Dull white"
          ],
          "answer": 1,
          "explanation": "Dull black surfaces absorb the most radiant heat. Shiny surfaces reflect it."
        }
      ]
    },
    {
      "id": "electricity",
      "title": "Current electricity",
      "summary": "Ohm's law, resistors in series and parallel, electrical power and the cost of energy.",
      "lesson": [
        {
          "h": "Current, voltage and resistance"
        },
        {
          "p": "Electric current is the flow of charge and is measured in amperes. The voltage, or potential difference, pushes the charge around the circuit and is measured in volts. Resistance opposes the current and is measured in ohms. Ohm's law links the three: for a fixed resistor at a steady temperature, the voltage is proportional to the current."
        },
        {
          "formula": [
            "V = IR",
            "charge Q = It",
            "power P = IV = I²R = V²/R",
            "series: R = R₁ + R₂",
            "parallel: 1/R = 1/R₁ + 1/R₂",
            "energy in kWh = power in kW × time in hours"
          ]
        },
        {
          "h": "Series and parallel"
        },
        {
          "p": "In a series circuit the same current flows through every resistor and the resistances add up. In a parallel circuit the voltage across each branch is the same and the total resistance is smaller than the smallest branch. For two resistors in parallel you can use the shortcut: product divided by sum."
        },
        {
          "diagram": {
            "src": "assets/images/phys_circuits.svg",
            "alt": "Series and parallel circuits",
            "caption": "Series and parallel"
          }
        },
        {
          "h": "Cost of electricity"
        },
        {
          "p": "Electrical energy is sold in kilowatt hours. Multiply the power in kilowatts by the hours of use to get the number of units, then multiply by the price of one unit."
        },
        {
          "example": {
            "q": "Find the total resistance of a 6 Ω and a 3 Ω resistor in parallel.",
            "steps": "Use product divided by sum: (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2.",
            "a": "2 Ω"
          }
        },
        {
          "tip": "For parallel resistors, your answer must be smaller than the smallest resistor. If it is not, you have added them as if they were in series."
        }
      ],
      "fastTips": [
        "For two resistors in parallel, use product over sum. It is faster than adding fractions.",
        "Change watts to kilowatts before you work out the cost of energy.",
        "A parallel total must be smaller than every single resistor."
      ],
      "questions": [
        {
          "q": "A current of 2 A flows through a resistor of 6 Ω. What is the voltage across it?",
          "options": [
            "3 V",
            "12 V",
            "8 V",
            "4 V"
          ],
          "answer": 1,
          "explanation": "V = IR = 2 × 6 = 12 V."
        },
        {
          "q": "Two resistors of 4 Ω and 6 Ω are connected in series. What is their total resistance?",
          "options": [
            "2.4 Ω",
            "24 Ω",
            "5 Ω",
            "10 Ω"
          ],
          "answer": 3,
          "explanation": "In series, resistances add: 4 + 6 = 10 Ω."
        },
        {
          "q": "What is the total resistance of 6 Ω and 3 Ω connected in parallel?",
          "options": [
            "2 Ω",
            "9 Ω",
            "4.5 Ω",
            "18 Ω"
          ],
          "answer": 0,
          "explanation": "Product divided by sum: (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 Ω.",
          "trap": "9 Ω is the series answer. A parallel total is always smaller than the smallest resistor."
        },
        {
          "q": "What is the power of a device that draws 2 A from a 12 V supply?",
          "options": [
            "6 W",
            "10 W",
            "24 W",
            "14 W"
          ],
          "answer": 2,
          "explanation": "P = IV = 2 × 12 = 24 W."
        },
        {
          "q": "A 1,000 W kettle is used for 3 hours. If one kWh costs ₦60, what is the cost?",
          "options": [
            "₦60",
            "₦180",
            "₦20",
            "₦3,000"
          ],
          "answer": 1,
          "explanation": "1,000 W = 1 kW. Energy = 1 × 3 = 3 kWh. Cost = 3 × 60 = ₦180.",
          "steps": [
            "Change the power to kilowatts: 1,000 W = 1 kW.",
            "Energy used = 1 kW × 3 h = 3 kWh.",
            "Cost = 3 × ₦60 = ₦180."
          ]
        },
        {
          "q": "A current of 3 A flows for 10 s. How much charge passes?",
          "options": [
            "0.3 C",
            "13 C",
            "30 C",
            "3.3 C"
          ],
          "answer": 2,
          "explanation": "Q = It = 3 × 10 = 30 C."
        }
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
          "diagram": {
            "src": "assets/images/phys_vector_add.svg",
            "alt": "Parallelogram of two vectors with the resultant as the diagonal",
            "caption": "Adding vectors"
          }
        },
        {
          "diagram": {
            "src": "assets/images/phys_vector_resolve.svg",
            "alt": "A force resolved into horizontal and vertical components",
            "caption": "Resolving a vector"
          }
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
          "diagram": {
            "src": "assets/images/phys_projectile.svg",
            "alt": "Parabolic path of a projectile with launch components",
            "caption": "Path of a projectile"
          }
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
          "diagram": {
            "src": "assets/images/phys_circular.svg",
            "alt": "Velocity along the tangent and force towards the centre",
            "caption": "Circular motion"
          }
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
          "diagram": {
            "src": "assets/images/phys_shm.svg",
            "alt": "A pendulum and its displacement time graph",
            "caption": "Simple harmonic motion"
          }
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
          "diagram": {
            "src": "assets/images/phys_moments.svg",
            "alt": "A beam balanced about a pivot",
            "caption": "Principle of moments"
          }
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
          "diagram": {
            "src": "assets/images/phys_lami.svg",
            "alt": "Three forces in equilibrium at a point",
            "caption": "Lami theorem set up"
          }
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
          "diagram": {
            "src": "assets/images/phys_incline.svg",
            "alt": "Forces on a block resting on a slope",
            "caption": "Forces on an inclined plane"
          }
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
        {
          "tip": "In an inverse square law, multiply the distance by k and the force is divided by k²."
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
          "diagram": {
            "src": "assets/images/phys_force_extension.svg",
            "alt": "Force extension graph with the limit of proportionality",
            "caption": "Force extension graph"
          }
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
          "diagram": {
            "src": "assets/images/phys_levers.svg",
            "alt": "The three classes of lever",
            "caption": "Classes of lever"
          }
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
          "diagram": {
            "src": "assets/images/phys_liquid_pressure.svg",
            "alt": "Pressure increasing with depth in a liquid",
            "caption": "Pressure in a liquid"
          }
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
          "diagram": {
            "src": "assets/images/phys_barometer.svg",
            "alt": "A mercury barometer",
            "caption": "Mercury barometer"
          }
        },
        {
          "h": "Pascal's principle"
        },
        {
          "p": "Pressure applied to a liquid in a closed container is passed on equally and without loss to every part of the liquid and to the walls of the container. This is Pascal's principle. The hydraulic press and the car brake use it. If a small piston of area A₁ carries a force F₁, the pressure is F₁/A₁. The large piston of area A₂ feels the same pressure, so its force is F₂ = F₁ × (A₂/A₁). A small effort can therefore support a large load."
        },
        {
          "diagram": {
            "src": "assets/images/phys_hydraulic.svg",
            "alt": "A hydraulic press with two pistons",
            "caption": "Hydraulic press"
          }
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
          "diagram": {
            "src": "assets/images/phys_heating_curve.svg",
            "alt": "Heating curve showing melting and boiling",
            "caption": "Heating curve"
          }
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
    {
      "id": "vapours",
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
          "diagram": {
            "src": "assets/images/phys_gas_graphs.svg",
            "alt": "Graphs for Boyle, Charles and the pressure law",
            "caption": "The gas law graphs"
          }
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
    {
      "id": "transfer",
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
          "diagram": {
            "src": "assets/images/phys_heat_transfer.svg",
            "alt": "Conduction, convection and radiation",
            "caption": "Three ways heat travels"
          }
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
    },
    {
      "id": "waves",
      "title": "Waves and wave motion",
      "summary": "Progressive waves, wavelength, frequency and speed, transverse and longitudinal waves, reflection, refraction, diffraction, interference and polarisation.",
      "lesson": [
        {
          "h": "What is a wave?"
        },
        {
          "p": "A wave is a disturbance that carries energy from one place to another without carrying matter with it. A progressive wave moves through a medium, and the particles of the medium only vibrate about their rest positions. In a transverse wave the particles vibrate at right angles to the direction in which the wave travels, as in water waves, waves on a string and all electromagnetic waves. In a longitudinal wave the particles vibrate along the direction of travel, forming compressions and rarefactions, as in sound."
        },
        {
          "diagram": {
            "src": "assets/images/phys_waves.svg",
            "alt": "Transverse and longitudinal waves",
            "caption": "Types of wave"
          }
        },
        {
          "formula": [
            "v = f λ",
            "T = 1 ÷ f",
            "phase difference = 2π × (path difference ÷ λ)",
            "fringe separation x = λD ÷ a"
          ]
        },
        {
          "table": {
            "head": [
              "Term",
              "Meaning",
              "Unit"
            ],
            "rows": [
              [
                "Amplitude A",
                "greatest displacement from the rest position",
                "m"
              ],
              [
                "Wavelength λ",
                "distance between two successive points in phase",
                "m"
              ],
              [
                "Frequency f",
                "number of complete waves per second",
                "Hz"
              ],
              [
                "Period T",
                "time for one complete wave",
                "s"
              ],
              [
                "Wave speed v",
                "distance moved by the wave per second",
                "m/s"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "A wave has a frequency of 50 Hz and a wavelength of 4 m. Find its speed.",
            "steps": "v = fλ = 50 × 4 = 200 m/s.",
            "a": "200 m/s"
          }
        },
        {
          "h": "Properties of waves"
        },
        {
          "p": "All waves can be reflected, refracted, diffracted and made to interfere. In reflection the angle of incidence equals the angle of reflection. In refraction a wave changes speed and direction as it passes from one medium to another, but its frequency does not change. Diffraction is the spreading of a wave as it passes through a gap or round an obstacle. It is greatest when the gap is about the same size as the wavelength. Polarisation can happen only with transverse waves, so it is used to prove that light is transverse."
        },
        {
          "h": "Superposition and interference"
        },
        {
          "p": "When two waves meet, the resultant displacement is the sum of the two displacements. This is the principle of superposition. When the crests of one wave meet the crests of the other, they reinforce each other. This is constructive interference, and it happens when the path difference is a whole number of wavelengths, nλ. When a crest meets a trough, they cancel. This is destructive interference, and it happens when the path difference is an odd number of half wavelengths, (n + ½)λ. Sources that keep a constant phase difference are called coherent."
        },
        {
          "p": "In Young's double slit experiment, light from two coherent slits a distance a apart falls on a screen a distance D away. Bright and dark fringes appear. The distance between neighbouring bright fringes is x = λD/a. A larger wavelength or a smaller slit separation gives wider fringes."
        },
        {
          "example": {
            "q": "Light of wavelength 6 × 10⁻⁷ m falls on two slits 1 × 10⁻³ m apart. The screen is 2 m away. Find the fringe separation.",
            "steps": "x = λD ÷ a = (6 × 10⁻⁷ × 2) ÷ (1 × 10⁻³) = 1.2 × 10⁻³ m.",
            "a": "1.2 × 10⁻³ m"
          }
        },
        {
          "tip": "When a wave passes from one medium to another, the frequency stays fixed. The speed and the wavelength change in the same proportion, because v = fλ."
        }
      ],
      "fastTips": [
        "Waves carry energy, not matter. v = fλ.",
        "Only transverse waves can be polarised.",
        "Constructive interference needs a path difference of nλ. Destructive interference needs (n + ½)λ."
      ],
      "questions": []
    },
    {
      "id": "sound",
      "title": "Sound waves",
      "summary": "Production and speed of sound, echoes, pitch, loudness and quality, stationary waves in strings and pipes, resonance, beats and ultrasound.",
      "lesson": [
        {
          "h": "Sound as a wave"
        },
        {
          "p": "Sound is produced by vibrating objects. It travels as a longitudinal wave of compressions and rarefactions, so it needs a material medium and cannot travel through a vacuum. The speed of sound is greatest in solids, less in liquids and least in gases, because the particles are closest together in solids. In air at ordinary temperatures it is about 340 m/s. It rises with temperature and does not depend on pressure at a fixed temperature. The audible range for a human is about 20 Hz to 20 000 Hz. Sound of higher frequency is ultrasound. It is used in sonar, in medical scanning and in cleaning delicate parts."
        },
        {
          "h": "Echoes and characteristics of sound"
        },
        {
          "p": "An echo is the reflection of sound from a distant surface. If the sound goes to the surface and back in time t, the distance to the surface is d = vt/2. To hear a separate echo, the surface must be about 17 m away or more. Pitch depends on the frequency, and a higher frequency gives a higher pitch. Loudness depends on the amplitude of the wave. Quality, or timbre, depends on the mixture of overtones present and lets us tell a piano from a flute playing the same note."
        },
        {
          "example": {
            "q": "A man hears the echo of his shout 1 s later. Find the distance to the cliff. Take the speed of sound as 340 m/s.",
            "steps": "The sound travels to the cliff and back, so 2d = vt = 340 × 1 = 340 m. Then d = 170 m.",
            "a": "170 m"
          }
        },
        {
          "h": "Stationary waves, strings and pipes"
        },
        {
          "p": "A stationary wave forms when two waves of the same frequency travel in opposite directions and superpose. It has nodes, where the displacement is always zero, and antinodes, where it is greatest. The distance between two neighbouring nodes is half a wavelength. A string of length L fixed at both ends vibrates with the fundamental frequency f₀ = (1/2L)√(T/μ), where T is the tension and μ is the mass per unit length. An open pipe has antinodes at both ends and its fundamental frequency is f₀ = v/2L. A closed pipe has a node at the closed end and an antinode at the open end, so f₀ = v/4L, and it gives only odd harmonics."
        },
        {
          "diagram": {
            "src": "assets/images/phys_stationary.svg",
            "alt": "Stationary wave patterns on a string",
            "caption": "Harmonics on a string"
          }
        },
        {
          "formula": [
            "echo distance d = v t ÷ 2",
            "open pipe f₀ = v ÷ 2L",
            "closed pipe f₀ = v ÷ 4L",
            "string f₀ = (1 ÷ 2L) √(T ÷ μ)",
            "beat frequency = f₁ − f₂"
          ]
        },
        {
          "example": {
            "q": "Find the fundamental frequency of a closed pipe of length 0.17 m. Take v = 340 m/s.",
            "steps": "f₀ = v ÷ 4L = 340 ÷ (4 × 0.17) = 340 ÷ 0.68 = 500 Hz.",
            "a": "500 Hz"
          }
        },
        {
          "h": "Resonance and beats"
        },
        {
          "p": "Resonance happens when an object is made to vibrate at its natural frequency by another vibration of the same frequency. In the resonance tube experiment, a tuning fork is held over a tube with a water level that can be changed. The loudest sound, the resonance, is heard when the air column is a quarter of a wavelength long. When two notes of slightly different frequencies f₁ and f₂ are sounded together, the loudness rises and falls regularly. These are beats, and the number of beats per second is the difference f₁ − f₂."
        },
        {
          "tip": "For pipes, count the ends. An open end gives an antinode and a closed end gives a node. A closed pipe has half the fundamental frequency of an open pipe of the same length."
        }
      ],
      "fastTips": [
        "Sound is a longitudinal wave that needs a medium. It travels fastest in solids.",
        "Echo distance is half of the speed times the total time.",
        "Closed pipe: f₀ = v ÷ 4L. Open pipe: f₀ = v ÷ 2L."
      ],
      "questions": []
    },
    {
      "id": "reflection",
      "title": "Reflection of light and mirrors",
      "summary": "Laws of reflection, plane mirrors, images in inclined mirrors, curved mirrors, focal length, the mirror formula and magnification.",
      "lesson": [
        {
          "h": "Laws of reflection and plane mirrors"
        },
        {
          "p": "The laws of reflection are two. First, the angle of incidence equals the angle of reflection. Second, the incident ray, the reflected ray and the normal at the point of incidence all lie in the same plane. The image in a plane mirror is virtual, upright, the same size as the object, as far behind the mirror as the object is in front, and laterally inverted. A virtual image cannot be caught on a screen. If a plane mirror turns through an angle θ while the incident ray stays fixed, the reflected ray turns through 2θ. Two plane mirrors inclined at an angle θ form n = (360 ÷ θ) − 1 images when 360 ÷ θ is a whole number. Mirrors parallel to each other form a very large number of images."
        },
        {
          "diagram": {
            "src": "assets/images/phys_plane_mirror.svg",
            "alt": "Reflection at a plane mirror",
            "caption": "Law of reflection"
          }
        },
        {
          "example": {
            "q": "Two plane mirrors are inclined at 60° to each other. How many images of an object between them are seen?",
            "steps": "n = (360 ÷ 60) − 1 = 6 − 1 = 5.",
            "a": "5 images"
          }
        },
        {
          "h": "Curved mirrors"
        },
        {
          "p": "A concave mirror curves inward and is converging. A convex mirror curves outward and is diverging. The pole P is the centre of the mirror surface and the centre of curvature C is the centre of the sphere of which the mirror is part. The radius of curvature is R = PC. The principal focus F of a concave mirror is the point where rays parallel to the axis meet after reflection. For a convex mirror, the rays appear to diverge from F behind the mirror. The focal length is half the radius of curvature: f = R/2."
        },
        {
          "diagram": {
            "src": "assets/images/phys_concave_mirror.svg",
            "alt": "Image formed by a concave mirror",
            "caption": "Concave mirror ray diagram"
          }
        },
        {
          "diagram": {
            "src": "assets/images/phys_convex_mirror.svg",
            "alt": "Image formed by a convex mirror",
            "caption": "Convex mirror ray diagram"
          }
        },
        {
          "h": "The mirror formula"
        },
        {
          "p": "We use the real is positive sign convention. Distances of real objects and real images from the mirror are positive. For a concave mirror f is positive. The formula is 1/f = 1/u + 1/v, where u is the object distance and v is the image distance. The linear magnification is m = v/u = image height ÷ object height. A positive v means a real inverted image. A negative v means a virtual upright image behind the mirror."
        },
        {
          "formula": [
            "f = R ÷ 2",
            "1 ÷ f = 1 ÷ u + 1 ÷ v",
            "m = v ÷ u = image height ÷ object height"
          ]
        },
        {
          "example": {
            "q": "An object is 30 cm from a concave mirror of focal length 10 cm. Find the position and magnification of the image.",
            "steps": "1/v = 1/f − 1/u = 1/10 − 1/30 = 3/30 − 1/30 = 2/30, so v = 15 cm. The magnification m = v ÷ u = 15 ÷ 30 = 0.5.",
            "a": "15 cm in front of the mirror, m = 0.5"
          }
        },
        {
          "h": "Images and uses"
        },
        {
          "table": {
            "head": [
              "Object position (concave mirror)",
              "Image"
            ],
            "rows": [
              [
                "beyond C",
                "real, inverted, smaller, between F and C"
              ],
              [
                "at C",
                "real, inverted, same size, at C"
              ],
              [
                "between C and F",
                "real, inverted, magnified, beyond C"
              ],
              [
                "at F",
                "at infinity"
              ],
              [
                "between F and the pole",
                "virtual, upright, magnified"
              ]
            ]
          }
        },
        {
          "p": "A convex mirror always gives a virtual, upright, diminished image and has a wide field of view, so it is used as a driving mirror. A concave mirror held close to the face gives a magnified upright image, so it is used for shaving and make up. It is also used as the reflector in torches and car headlamps, where a lamp at the focus gives a parallel beam."
        },
        {
          "tip": "In every curved mirror problem, write down f, u and v with their signs before you substitute. A virtual image has a negative v."
        }
      ],
      "fastTips": [
        "The angle of incidence equals the angle of reflection.",
        "f = R ÷ 2. The mirror formula is 1/f = 1/u + 1/v.",
        "A convex mirror always gives a virtual, upright, diminished image."
      ],
      "questions": []
    },
    {
      "id": "refraction",
      "title": "Refraction of light",
      "summary": "Snell's law, refractive index, real and apparent depth, critical angle and total internal reflection, and the prism.",
      "lesson": [
        {
          "h": "Refraction and Snell's law"
        },
        {
          "p": "Refraction is the change in direction of light when it passes from one medium to another, caused by a change in its speed. Light bends towards the normal when it enters a denser medium, such as glass, and away from the normal when it enters a less dense medium. The frequency of the light does not change. Snell's law says that for two given media, sin i ÷ sin r is constant. This constant is the refractive index n of the second medium relative to the first. For air to glass, n = sin i ÷ sin r. The refractive index is also the ratio of the speeds, n = c ÷ v, and the ratio of the wavelengths, n = λ(air) ÷ λ(medium)."
        },
        {
          "diagram": {
            "src": "assets/images/phys_refraction.svg",
            "alt": "Ray bending towards the normal in glass",
            "caption": "Refraction at a surface"
          }
        },
        {
          "formula": [
            "n = sin i ÷ sin r",
            "n = speed in air ÷ speed in medium = c ÷ v",
            "n = real depth ÷ apparent depth",
            "sin C = 1 ÷ n",
            "n = sin ((A + D) ÷ 2) ÷ sin (A ÷ 2)"
          ]
        },
        {
          "example": {
            "q": "Light enters glass with sin i = 0.6 and sin r = 0.4. Find the refractive index of the glass, and the speed of light in it. Take c = 3 × 10⁸ m/s.",
            "steps": "n = 0.6 ÷ 0.4 = 1.5. Then v = c ÷ n = 3 × 10⁸ ÷ 1.5 = 2 × 10⁸ m/s.",
            "a": "n = 1.5, v = 2 × 10⁸ m/s"
          }
        },
        {
          "h": "Real and apparent depth"
        },
        {
          "p": "A pool of water or a block of glass looks shallower than it really is, because light from the bottom bends away from the normal as it leaves. The refractive index is n = real depth ÷ apparent depth, so the apparent depth is the real depth divided by n."
        },
        {
          "example": {
            "q": "A pool is 12 m deep and the refractive index of water is 4/3. Find its apparent depth.",
            "steps": "Apparent depth = real depth ÷ n = 12 ÷ (4/3) = 12 × 3/4 = 9 m.",
            "a": "9 m"
          }
        },
        {
          "h": "Total internal reflection"
        },
        {
          "p": "When light travels from a denser medium to a less dense one, the refracted ray bends away from the normal. At a certain angle of incidence, the critical angle C, the refracted ray travels along the surface. For any larger angle all the light is reflected back into the denser medium. This is total internal reflection. Two conditions are needed. The light must travel from a denser to a less dense medium, and the angle of incidence must be greater than the critical angle. The critical angle is found from sin C = 1 ÷ n. For glass of refractive index 1.5, C is about 42°. For n = 2, sin C = 0.5 and C = 30°."
        },
        {
          "diagram": {
            "src": "assets/images/phys_tir.svg",
            "alt": "Rays at, below and above the critical angle",
            "caption": "Total internal reflection"
          }
        },
        {
          "p": "Total internal reflection is used in prism periscopes and binoculars, in optical fibres and in bicycle reflectors. It also causes the mirage, when light from the sky is bent upward by the hot air layers near a road."
        },
        {
          "h": "The prism"
        },
        {
          "p": "A triangular glass prism with refracting angle A bends light towards its base. At minimum deviation D, the ray passes symmetrically through the prism and n = sin((A + D)/2) ÷ sin(A/2)."
        },
        {
          "diagram": {
            "src": "assets/images/phys_prism.svg",
            "alt": "White light dispersed by a prism",
            "caption": "Dispersion by a prism"
          }
        },
        {
          "tip": "Always draw the normal first. Light bends towards the normal in the denser medium. The angles i and r are measured from the normal, not from the surface."
        }
      ],
      "fastTips": [
        "n = sin i ÷ sin r = c ÷ v. The frequency does not change.",
        "Apparent depth = real depth ÷ n.",
        "Total internal reflection needs light going from a denser to a less dense medium at an angle above the critical angle."
      ],
      "questions": []
    },
    {
      "id": "lenses",
      "title": "Lenses",
      "summary": "Converging and diverging lenses, the lens formula, magnification, power of a lens, combinations, the lens maker's formula and defects of vision.",
      "lesson": [
        {
          "h": "Types of lens"
        },
        {
          "p": "A converging (convex) lens is thicker at the centre and brings parallel rays together at the principal focus. A diverging (concave) lens is thinner at the centre and spreads parallel rays out so that they seem to come from a focus on the same side as the light. The focal length f is the distance from the centre of the lens to the principal focus. Every lens has two foci, one on each side, at the same distance from the lens."
        },
        {
          "h": "The lens formula"
        },
        {
          "p": "We use the real is positive convention. For a converging lens f is positive, and for a diverging lens f is negative. Real objects and real images have positive distances, and virtual images have negative distances. The lens formula is 1/f = 1/u + 1/v, and the magnification is m = v/u. The power of a lens is P = 1/f when f is in metres. It is measured in dioptres (D). A converging lens has positive power and a diverging lens has negative power. Thin lenses placed close together have a combined power equal to the sum of the powers."
        },
        {
          "formula": [
            "1 ÷ f = 1 ÷ u + 1 ÷ v",
            "m = v ÷ u",
            "P = 1 ÷ f (f in metres, P in dioptres)",
            "P = P₁ + P₂",
            "1 ÷ f = (n − 1)(1 ÷ R₁ + 1 ÷ R₂)"
          ]
        },
        {
          "example": {
            "q": "An object is placed 30 cm from a converging lens of focal length 10 cm. Find the image distance and the magnification.",
            "steps": "1/v = 1/10 − 1/30 = 2/30, so v = 15 cm. Magnification m = 15 ÷ 30 = 0.5. The image is real, inverted and smaller.",
            "a": "v = 15 cm, m = 0.5"
          }
        },
        {
          "example": {
            "q": "Two thin lenses of powers +2 D and +3 D are placed in contact. Find the focal length of the combination.",
            "steps": "P = 2 + 3 = 5 D, so f = 1 ÷ 5 = 0.2 m = 20 cm.",
            "a": "20 cm"
          }
        },
        {
          "h": "Images formed by a converging lens"
        },
        {
          "diagram": {
            "src": "assets/images/phys_converging_lens.svg",
            "alt": "Image formed by a converging lens",
            "caption": "Converging lens ray diagram"
          }
        },
        {
          "diagram": {
            "src": "assets/images/phys_diverging_lens.svg",
            "alt": "Virtual image formed by a diverging lens",
            "caption": "Diverging lens ray diagram"
          }
        },
        {
          "table": {
            "head": [
              "Object position",
              "Image"
            ],
            "rows": [
              [
                "beyond 2F",
                "real, inverted, smaller, between F and 2F"
              ],
              [
                "at 2F",
                "real, inverted, same size, at 2F"
              ],
              [
                "between F and 2F",
                "real, inverted, magnified, beyond 2F"
              ],
              [
                "at F",
                "at infinity"
              ],
              [
                "inside F",
                "virtual, upright, magnified (magnifying glass)"
              ]
            ]
          }
        },
        {
          "p": "A diverging lens always gives a virtual, upright, diminished image between the lens and its focus. The lens maker's formula links the focal length with the refractive index n of the glass and the radii of curvature: 1/f = (n − 1)(1/R₁ + 1/R₂). For a double convex lens with n = 1.5 and equal radii R, this gives f = R."
        },
        {
          "h": "Defects of vision"
        },
        {
          "p": "A short sighted eye (myopia) focuses the image of distant objects in front of the retina, because the eyeball is too long or the lens is too strong. It is corrected with a diverging lens. A long sighted eye (hypermetropia) focuses the image of near objects behind the retina and is corrected with a converging lens. In astigmatism the cornea is not spherical and a cylindrical lens is used. The normal near point is 25 cm."
        },
        {
          "tip": "Real objects have u positive. If your v is negative, the image is virtual. Check that the sign of your answer fits the type of image."
        }
      ],
      "fastTips": [
        "Lens formula: 1/f = 1/u + 1/v, with the real is positive convention.",
        "Power in dioptres is 1 divided by f in metres. Powers add for lenses in contact.",
        "Short sight is corrected by a diverging lens, long sight by a converging lens."
      ],
      "questions": []
    },
    {
      "id": "instruments",
      "title": "Optical instruments and the eye",
      "summary": "The eye, the camera, the projector, the simple and compound microscopes and the astronomical telescope.",
      "lesson": [
        {
          "h": "The human eye and the camera"
        },
        {
          "p": "In the eye, light enters through the cornea, passes through the pupil, whose size is controlled by the iris, and is focused by the lens onto the retina. The retina has light sensitive cells that send signals to the brain along the optic nerve. The image on the retina is real, inverted and diminished. The ciliary muscles change the thickness of the lens to focus on objects at different distances. This is accommodation. The near point of a normal eye is about 25 cm and its far point is at infinity. A camera works in the same way. Its converging lens forms a real, inverted, diminished image on a light sensitive film or sensor. The aperture, like the iris, controls how much light enters, and the shutter controls how long the light acts. A larger aperture gives a brighter image but a smaller depth of field."
        },
        {
          "h": "The projector"
        },
        {
          "p": "A projector has a converging lens that forms a real, inverted and much magnified image of a slide on a distant screen. The slide is placed just outside the principal focus of the lens, and is put in upside down so that the image looks upright."
        },
        {
          "h": "The simple microscope"
        },
        {
          "p": "A single converging lens used as a magnifying glass holds the object inside its focal length, so the image is virtual, upright and magnified. The angular magnification is M = D ÷ f when the image is at infinity, and M = 1 + D ÷ f when the image is at the near point. Here D = 25 cm is the least distance of distinct vision."
        },
        {
          "formula": [
            "simple microscope M = D ÷ f (image at infinity)",
            "compound microscope M = M(objective) × M(eyepiece)",
            "telescope M = f(objective) ÷ f(eyepiece)",
            "telescope length = f(objective) + f(eyepiece)"
          ]
        },
        {
          "example": {
            "q": "A magnifying glass has a focal length of 5 cm. Find its magnification when the image is formed at infinity. Take D = 25 cm.",
            "steps": "M = D ÷ f = 25 ÷ 5 = 5.",
            "a": "5"
          }
        },
        {
          "h": "The compound microscope"
        },
        {
          "p": "A compound microscope has two converging lenses of short focal length. The objective forms a real, inverted, magnified image of the object. The eyepiece acts as a magnifying glass on that image and gives the final image that is virtual and magnified. The total magnification is the product of the magnifications of the two lenses."
        },
        {
          "example": {
            "q": "A compound microscope has an objective of magnification 20 and an eyepiece of magnification 10. Find the total magnification.",
            "steps": "M = 20 × 10 = 200.",
            "a": "200"
          }
        },
        {
          "h": "The astronomical telescope"
        },
        {
          "p": "An astronomical telescope views distant objects. Its objective has a long focal length and a large diameter, so that it collects as much light as possible. The eyepiece has a short focal length. In normal adjustment the final image is at infinity, the lenses are separated by f₀ + fₑ, and the angular magnification is M = f₀ ÷ fₑ."
        },
        {
          "example": {
            "q": "An astronomical telescope has an objective of focal length 100 cm and an eyepiece of focal length 4 cm. Find the magnification and the length of the tube in normal adjustment.",
            "steps": "M = 100 ÷ 4 = 25. Length = 100 + 4 = 104 cm.",
            "a": "25 and 104 cm"
          }
        },
        {
          "tip": "In a telescope the objective has the longer focal length. In a microscope both lenses have short focal lengths, and the objective has the shorter one."
        }
      ],
      "fastTips": [
        "The image on the retina is real, inverted and diminished.",
        "Telescope magnification = f₀ ÷ fₑ. Compound microscope magnification = M₀ × Mₑ.",
        "A telescope objective is long and wide. A microscope objective is short."
      ],
      "questions": []
    },
    {
      "id": "spectrum",
      "title": "Dispersion, colour and the electromagnetic spectrum",
      "summary": "Dispersion of white light, colours of objects, the electromagnetic spectrum and its uses, optical fibres and lasers.",
      "lesson": [
        {
          "h": "Dispersion and colour"
        },
        {
          "p": "White light is a mixture of colours. When it passes through a prism, it spreads into a band of colours called a spectrum. This is dispersion. It happens because each colour has a different speed in glass, so each has a different refractive index. Red light is slowed least and is bent least. Violet light is slowed most and is bent most. The order is red, orange, yellow, green, blue, indigo and violet. A rainbow is formed by refraction, internal reflection and dispersion of sunlight in raindrops."
        },
        {
          "p": "The primary colours of light are red, green and blue. Mixing red and green gives yellow, green and blue gives cyan, and red and blue gives magenta. All three together give white. An object has the colour of the light it reflects. A red object looks red in white light because it reflects red and absorbs the others. In blue light it appears black, because there is no red light for it to reflect. A coloured filter lets through light of its own colour and absorbs the rest."
        },
        {
          "h": "The electromagnetic spectrum"
        },
        {
          "p": "Electromagnetic waves are transverse waves made of vibrating electric and magnetic fields. They all travel at the same speed in a vacuum, c = 3 × 10⁸ m/s, they need no medium, and they obey c = fλ. They differ in wavelength and frequency. In order of increasing frequency they are radio waves, microwaves, infrared, visible light, ultraviolet, X rays and gamma rays. Waves of higher frequency carry more energy."
        },
        {
          "diagram": {
            "src": "assets/images/phys_spectrum.svg",
            "alt": "The electromagnetic spectrum in order",
            "caption": "Electromagnetic spectrum"
          }
        },
        {
          "table": {
            "head": [
              "Wave",
              "Use",
              "Danger"
            ],
            "rows": [
              [
                "Radio waves",
                "broadcasting and communication",
                "none at low power"
              ],
              [
                "Microwaves",
                "cooking, radar, satellite links",
                "heating of body tissue"
              ],
              [
                "Infrared",
                "remote controls, heaters, night vision",
                "burns"
              ],
              [
                "Visible light",
                "seeing, photography",
                "none, except from lasers"
              ],
              [
                "Ultraviolet",
                "sterilising, detecting forged notes",
                "skin cancer, eye damage"
              ],
              [
                "X rays",
                "medical images, checking welds",
                "cell damage"
              ],
              [
                "Gamma rays",
                "treating cancer, sterilising equipment",
                "cell damage and cancer"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "Find the wavelength of a radio wave of frequency 100 MHz. Take c = 3 × 10⁸ m/s.",
            "steps": "λ = c ÷ f = 3 × 10⁸ ÷ (100 × 10⁶) = 3 m.",
            "a": "3 m"
          }
        },
        {
          "example": {
            "q": "Find the frequency of yellow light of wavelength 6 × 10⁻⁷ m.",
            "steps": "f = c ÷ λ = 3 × 10⁸ ÷ (6 × 10⁻⁷) = 5 × 10¹⁴ Hz.",
            "a": "5 × 10¹⁴ Hz"
          }
        },
        {
          "h": "Optical fibres and lasers"
        },
        {
          "p": "An optical fibre is a thin strand of glass with a core of high refractive index inside a covering, the cladding, of lower refractive index. Light entering the core is totally internally reflected again and again and so follows the fibre, even round bends. Fibres carry telephone and internet signals and are used in endoscopes to look inside the body. A laser gives light that is monochromatic (one wavelength), coherent (waves in step) and a narrow, intense beam. Lasers are used in surgery, in cutting metal, in barcode readers and in compact disc players."
        },
        {
          "tip": "To order the electromagnetic waves, remember that wavelength is the reverse of frequency. Radio waves have the longest wavelength and the lowest frequency, and gamma rays the opposite."
        }
      ],
      "fastTips": [
        "Violet is bent most and red least. In a vacuum all electromagnetic waves travel at 3 × 10⁸ m/s.",
        "Order of increasing frequency: radio, microwave, infrared, visible, ultraviolet, X ray, gamma.",
        "Optical fibres work by total internal reflection. A laser beam is coherent and monochromatic."
      ],
      "questions": []
    },
    {
      "id": "electrostatics",
      "title": "Electrostatics, electric fields and potential",
      "summary": "Charging, Coulomb's law, electric field and potential, field between plates, conductors and points.",
      "lesson": [
        {
          "h": "Electric charge"
        },
        {
          "p": "There are two kinds of charge, positive and negative. Like charges repel and unlike charges attract. When a glass rod is rubbed with silk, electrons pass from the rod to the silk, so the rod becomes positive and the silk negative. Only electrons move. Charge is conserved, and its unit is the coulomb (C). The charge of one electron is 1.6 × 10⁻¹⁹ C. A gold leaf electroscope detects charge. Charging by induction gives the body a charge of the opposite sign to the charged rod that is brought near it. Charge on a conductor stays on its outer surface and is greatest where the surface is most sharply curved, at points. A pointed lightning conductor therefore discharges the air round it and protects a building."
        },
        {
          "h": "Coulomb's law and electric field"
        },
        {
          "p": "Coulomb's law says that the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them: F = kQ₁Q₂/r², where k = 9 × 10⁹ N m² C⁻² in air. An electric field is a region in which a charge feels a force. The field strength E is the force per unit positive charge, E = F/q, in N/C or V/m. For a point charge Q, E = kQ/r². Field lines leave positive charges and end on negative charges, never cross, and are closer together where the field is stronger."
        },
        {
          "diagram": {
            "src": "assets/images/phys_field_lines.svg",
            "alt": "Electric field lines of single and paired charges",
            "caption": "Electric field lines"
          }
        },
        {
          "formula": [
            "F = k Q₁ Q₂ ÷ r²",
            "E = F ÷ q",
            "E = k Q ÷ r²",
            "V = k Q ÷ r",
            "E = V ÷ d (between parallel plates)",
            "work done = q V"
          ]
        },
        {
          "example": {
            "q": "Two charges of 2 μC and 3 μC are 0.3 m apart in air. Find the force between them. Take k = 9 × 10⁹ N m² C⁻².",
            "steps": "F = kQ₁Q₂ ÷ r² = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶ ÷ 0.3² = 0.054 ÷ 0.09 = 0.6 N.",
            "a": "0.6 N"
          }
        },
        {
          "h": "Electric potential"
        },
        {
          "p": "The potential at a point is the work done in bringing a unit positive charge from infinity to that point. Its unit is the volt, one joule per coulomb. For a point charge, V = kQ/r. The potential difference between two points is the work done per unit charge in moving between them, so the work done on a charge q is W = qV. An electron accelerated through a potential difference of V volts gains kinetic energy of eV joules, which is V electron volts. A surface on which the potential is the same everywhere is an equipotential surface. No work is done in moving a charge along it. Between two parallel plates with potential difference V and separation d, the field is uniform and E = V/d."
        },
        {
          "example": {
            "q": "Find the potential at a distance of 0.15 m from a point charge of 5 nC. Take k = 9 × 10⁹ N m² C⁻².",
            "steps": "V = kQ ÷ r = 9 × 10⁹ × 5 × 10⁻⁹ ÷ 0.15 = 45 ÷ 0.15 = 300 V.",
            "a": "300 V"
          }
        },
        {
          "tip": "Convert microcoulombs (10⁻⁶ C) and nanocoulombs (10⁻⁹ C) to coulombs before you substitute. Use the sizes of the charges only in the force formula and take the direction from the signs."
        }
      ],
      "fastTips": [
        "Force between charges falls with the square of the distance. Doubling the distance gives one quarter of the force.",
        "Charge lives on the outer surface of a conductor, and is concentrated at points.",
        "Field strength is force per unit charge. Potential is work per unit charge. E = V ÷ d between plates."
      ],
      "questions": []
    },
    {
      "id": "capacitors",
      "title": "Capacitors",
      "summary": "Capacitance, charging and discharging, combinations, energy stored, parallel plate capacitors and dielectrics.",
      "lesson": [
        {
          "h": "Capacitance"
        },
        {
          "p": "A capacitor is a device that stores charge. It has two conductors separated by an insulator, called the dielectric. The capacitance C of a capacitor is the charge stored per unit potential difference: C = Q/V. The unit is the farad (F), which is one coulomb per volt. A farad is very large, so we use the microfarad (μF, 10⁻⁶ F), nanofarad and picofarad. For a parallel plate capacitor, C = ε₀A/d for air or vacuum, where A is the area of one plate and d is the separation. Capacitance rises when the plate area is larger, when the plates are closer, and when a dielectric material such as paper or mica replaces air."
        },
        {
          "formula": [
            "C = Q ÷ V",
            "energy W = ½ C V² = ½ Q V",
            "parallel: C = C₁ + C₂",
            "series: 1 ÷ C = 1 ÷ C₁ + 1 ÷ C₂",
            "time constant = R C"
          ]
        },
        {
          "example": {
            "q": "A capacitor stores 100 μC of charge when the potential difference across it is 20 V. Find its capacitance.",
            "steps": "C = Q ÷ V = 100 × 10⁻⁶ ÷ 20 = 5 × 10⁻⁶ F = 5 μF.",
            "a": "5 μF"
          }
        },
        {
          "h": "Energy stored"
        },
        {
          "p": "Work is done in charging a capacitor, and it is stored in the electric field between the plates. The energy stored is W = ½CV², which also equals ½QV and Q²/2C. Doubling the voltage on a capacitor multiplies the stored energy by four."
        },
        {
          "example": {
            "q": "Find the energy stored in a 2 μF capacitor charged to 100 V.",
            "steps": "W = ½CV² = ½ × 2 × 10⁻⁶ × 100² = 10⁻⁶ × 10⁴ = 0.01 J.",
            "a": "0.01 J"
          }
        },
        {
          "h": "Combinations"
        },
        {
          "p": "Capacitors in parallel have the same potential difference, and their capacitances add: C = C₁ + C₂. Capacitors in series carry the same charge, and the reciprocal of the total capacitance is the sum of the reciprocals. The total capacitance of capacitors in series is smaller than the smallest one. The voltage is shared between series capacitors in inverse proportion to their capacitances."
        },
        {
          "example": {
            "q": "Two capacitors of 3 μF and 6 μF are connected in series across a 9 V supply. Find the charge on each.",
            "steps": "1/C = 1/3 + 1/6 = 1/2, so C = 2 μF. Q = CV = 2 × 9 = 18 μC. The same charge flows onto each capacitor.",
            "a": "18 μC"
          }
        },
        {
          "h": "Charging, discharging and uses"
        },
        {
          "p": "When a capacitor charges through a resistor R, the current falls as the voltage across the capacitor rises. The time constant is RC, the time taken for the capacitor to lose about 63% of its way to its final value. A larger R or C makes charging slower. Capacitors are used in smoothing circuits, in tuning radios, in camera flash units and for blocking direct current while passing alternating current."
        },
        {
          "example": {
            "q": "A 100 μF capacitor discharges through a 2 kΩ resistor. Find the time constant.",
            "steps": "τ = RC = 2000 × 100 × 10⁻⁶ = 0.2 s.",
            "a": "0.2 s"
          }
        },
        {
          "tip": "In series, the charge is the same. In parallel, the voltage is the same. That is the first thing to write down in any combination problem."
        }
      ],
      "fastTips": [
        "C = Q ÷ V. Energy stored = ½CV².",
        "Parallel capacitors add. Series capacitors add as reciprocals.",
        "A dielectric increases the capacitance."
      ],
      "questions": []
    },
    {
      "id": "cells",
      "title": "Cells, e.m.f. and internal resistance",
      "summary": "E.m.f. and terminal voltage, internal resistance, combination of cells, primary and secondary cells.",
      "lesson": [
        {
          "h": "E.m.f. and internal resistance"
        },
        {
          "p": "The electromotive force (e.m.f.) E of a cell is the energy the cell gives to each coulomb of charge that passes through it. It equals the potential difference across the cell when no current flows, so it is the reading of a high resistance voltmeter connected across an open circuit. A real cell has internal resistance r, which causes a loss of voltage inside the cell when current I flows. This loss, Ir, is called the lost volts. The terminal voltage is V = E − Ir. It is less than E when the cell is delivering current. In a complete circuit with an external resistance R, E = I(R + r), so I = E ÷ (R + r)."
        },
        {
          "formula": [
            "V = E − I r",
            "E = I (R + r)",
            "I = E ÷ (R + r)",
            "power delivered to R = I² R"
          ]
        },
        {
          "example": {
            "q": "A cell of e.m.f. 12 V and internal resistance 1 Ω is connected to a 5 Ω resistor. Find the current and the terminal voltage.",
            "steps": "I = E ÷ (R + r) = 12 ÷ 6 = 2 A. V = E − Ir = 12 − 2 × 1 = 10 V.",
            "a": "2 A and 10 V"
          }
        },
        {
          "h": "Finding the internal resistance"
        },
        {
          "p": "In an experiment, a voltmeter is connected across a cell while a variable resistor changes the current. A graph of terminal voltage V against current I is a straight line with equation V = E − Ir. The intercept on the voltage axis is the e.m.f., and the gradient is −r."
        },
        {
          "example": {
            "q": "A cell has an e.m.f. of 1.5 V. When it delivers a current of 0.5 A, the terminal voltage is 1.4 V. Find its internal resistance.",
            "steps": "Lost volts = 1.5 − 1.4 = 0.1 V. r = 0.1 ÷ 0.5 = 0.2 Ω.",
            "a": "0.2 Ω"
          }
        },
        {
          "h": "Combination of cells"
        },
        {
          "p": "When n identical cells, each of e.m.f. E and internal resistance r, are joined in series, the total e.m.f. is nE and the total internal resistance is nr. When they are joined in parallel, the e.m.f. is still E, and the internal resistance falls to r ÷ n. Series is used to get a larger voltage. Parallel is used to supply larger current for a longer time. Maximum power is delivered to the external resistance when it equals the internal resistance, R = r."
        },
        {
          "example": {
            "q": "Three identical cells of e.m.f. 1.5 V and internal resistance 0.2 Ω each are joined in series. Find the total e.m.f. and internal resistance.",
            "steps": "E = 3 × 1.5 = 4.5 V. r = 3 × 0.2 = 0.6 Ω.",
            "a": "4.5 V and 0.6 Ω"
          }
        },
        {
          "h": "Primary and secondary cells"
        },
        {
          "p": "A primary cell, such as the Leclanché cell, cannot be recharged easily. It has a zinc case, a carbon rod, and manganese dioxide that removes the hydrogen bubbles which collect on the carbon and raise the internal resistance. This problem is polarisation, and manganese dioxide is the depolariser. Impure zinc suffers local action, which is prevented by amalgamating the zinc with mercury. A secondary cell can be recharged by passing a current backward through it. The lead acid accumulator has lead plates in dilute sulphuric acid, an e.m.f. of about 2 V and a very low internal resistance, so it can supply a large current to start a car. Nickel cadmium cells are another type of secondary cell."
        },
        {
          "tip": "The terminal voltage of a cell is always smaller than its e.m.f. when it delivers current, and equal to its e.m.f. when no current flows."
        }
      ],
      "fastTips": [
        "V = E − Ir. The terminal voltage is less than the e.m.f. when a current flows.",
        "Cells in series add e.m.f. and internal resistances. Cells in parallel keep e.m.f. and divide r.",
        "Polarisation is cured by a depolariser. Local action is cured by amalgamating the zinc."
      ],
      "questions": []
    },
    {
      "id": "resistivity",
      "title": "Resistivity, potential dividers and meters",
      "summary": "Resistivity, factors affecting resistance, potential divider, meter bridge, shunts and multipliers, thermistors.",
      "lesson": [
        {
          "h": "Resistivity"
        },
        {
          "p": "The resistance of a wire depends on its length L, its cross sectional area A and the material. R = ρL/A, where ρ is the resistivity of the material, measured in ohm metres (Ω m). A longer wire has more resistance and a thicker wire has less. Doubling the diameter multiplies the area by four, so the resistance falls to one quarter. The resistance of a metal rises with temperature. The resistance of a semiconductor such as a thermistor falls as the temperature rises. A conductor that obeys Ohm's law gives a straight line through the origin on a graph of current against voltage."
        },
        {
          "formula": [
            "R = ρ L ÷ A",
            "ρ = R A ÷ L",
            "potential divider V₂ = V × R₂ ÷ (R₁ + R₂)",
            "shunt S = I_g G ÷ (I − I_g)",
            "multiplier R = V ÷ I_g − G"
          ]
        },
        {
          "example": {
            "q": "Find the resistance of a copper wire 10 m long with a cross sectional area of 1 × 10⁻⁶ m². The resistivity of copper is 1.7 × 10⁻⁸ Ω m.",
            "steps": "R = ρL ÷ A = 1.7 × 10⁻⁸ × 10 ÷ 1 × 10⁻⁶ = 0.17 Ω.",
            "a": "0.17 Ω"
          }
        },
        {
          "h": "Potential divider"
        },
        {
          "p": "Two resistors in series across a supply V share the voltage in the ratio of their resistances. The voltage across R₂ is V₂ = V × R₂ ÷ (R₁ + R₂). A variable resistor used like this can give any voltage from zero to V."
        },
        {
          "diagram": {
            "src": "assets/images/phys_potential_divider.svg",
            "alt": "Two resistors forming a potential divider",
            "caption": "Potential divider"
          }
        },
        {
          "example": {
            "q": "A 12 V supply is connected across two resistors of 2 kΩ and 4 kΩ in series. Find the voltage across the 4 kΩ resistor.",
            "steps": "V₂ = 12 × 4 ÷ (2 + 4) = 12 × 4/6 = 8 V.",
            "a": "8 V"
          }
        },
        {
          "h": "Meters"
        },
        {
          "p": "An ammeter is connected in series and has a very low resistance. A voltmeter is connected in parallel and has a very high resistance. A moving coil galvanometer has a resistance G and gives full scale deflection for a current I_g. To make it an ammeter reading up to I, a low resistance called a shunt is connected in parallel with it, with S = I_g G ÷ (I − I_g). To make it a voltmeter reading up to V, a high resistance called a multiplier is connected in series with it, with R = V ÷ I_g − G."
        },
        {
          "example": {
            "q": "A galvanometer of resistance 50 Ω gives full scale deflection for 10 mA. Find the multiplier needed to make it read up to 10 V.",
            "steps": "Total resistance = V ÷ I_g = 10 ÷ 0.01 = 1000 Ω. The multiplier is 1000 − 50 = 950 Ω in series.",
            "a": "950 Ω"
          }
        },
        {
          "h": "The meter bridge"
        },
        {
          "p": "A meter bridge is a 100 cm wire used to compare resistances. A known resistance R and an unknown X are placed in the two gaps. The jockey is moved to the point where the galvanometer reads zero. At balance, X ÷ R = l ÷ (100 − l), where l is the length from the end near X. A bridge in which the galvanometer reads zero is balanced and the voltage across the galvanometer is zero."
        },
        {
          "example": {
            "q": "In a meter bridge, a 6 Ω resistor is placed in the right gap and the balance point is 40 cm from the left end where the unknown X is. Find X.",
            "steps": "X ÷ 6 = 40 ÷ 60, so X = 6 × 2/3 = 4 Ω.",
            "a": "4 Ω"
          }
        },
        {
          "tip": "Convert milliamperes to amperes and kilohms to ohms before substituting. Remember that a shunt is small and a multiplier is large."
        }
      ],
      "fastTips": [
        "R = ρL ÷ A. Doubling the diameter divides the resistance by 4.",
        "A shunt (parallel, small) makes an ammeter. A multiplier (series, large) makes a voltmeter.",
        "The resistance of a metal rises with temperature and that of a thermistor falls."
      ],
      "questions": []
    },
    {
      "id": "magnetism",
      "title": "Magnets and magnetic fields",
      "summary": "Magnetic poles, domain theory, magnetising and demagnetising, magnetic materials, the Earth's field, electromagnets and keepers.",
      "lesson": [
        {
          "h": "Magnets and poles"
        },
        {
          "p": "A magnet attracts iron, steel, nickel and cobalt, which are called magnetic or ferromagnetic materials. A freely suspended magnet settles with one end pointing to the north. That end is the north seeking pole. Like poles repel and unlike poles attract. Repulsion is the only sure test for a magnet, because a magnet attracts an unmagnetised piece of iron too. A magnet cut in two gives two complete magnets, each with a north and a south pole, so isolated poles do not exist."
        },
        {
          "h": "Domain theory"
        },
        {
          "p": "A magnetic material is made of tiny regions called domains. Each domain is a small magnet. In an unmagnetised piece the domains point in all directions and cancel. In a magnet most of the domains point the same way. Magnetising turns the domains into line. A magnet can be demagnetised by heating it strongly, by hammering it, or by placing it in a solenoid that carries a slowly reducing alternating current. A magnet can be made by stroking a steel bar in one direction with the pole of a magnet. It can also be made by placing the bar in a solenoid carrying a direct current. The pole formed at the end of the bar follows the rule for the solenoid: when you look at an end and the current goes clockwise, that end is a south pole."
        },
        {
          "h": "Soft and hard magnetic materials"
        },
        {
          "p": "Soft iron is easily magnetised and loses its magnetism easily. It is used for the cores of electromagnets, relays, electric bells and transformers. Steel is hard to magnetise but it keeps its magnetism, so it is used for permanent magnets. To protect a magnet from losing its strength, bar magnets are stored in pairs with unlike poles together and with soft iron keepers across the ends."
        },
        {
          "h": "Magnetic fields"
        },
        {
          "p": "A magnetic field is a region in which a magnetic force acts. Its direction is the direction that a free north pole would move. Field lines leave the north pole and enter the south pole. They never cross, and they are closest where the field is strongest. A point where the field of a magnet is exactly cancelled by the horizontal field of the Earth is a neutral point."
        },
        {
          "diagram": {
            "src": "assets/images/phys_bar_magnet.svg",
            "alt": "Magnetic field lines around a bar magnet",
            "caption": "Field of a bar magnet"
          }
        },
        {
          "h": "The Earth's magnetic field"
        },
        {
          "p": "The Earth acts like a huge bar magnet. Its magnetic south pole is near the geographic north. The angle between the geographic meridian and the magnetic meridian is the angle of declination, or magnetic variation. The angle between the Earth's field and the horizontal at a place is the angle of dip. It is 90° at the magnetic poles and 0° at the magnetic equator."
        },
        {
          "example": {
            "q": "At a certain place a dip needle rests exactly vertical. What can you say about the place?",
            "steps": "The angle of dip is the angle between the Earth's field and the horizontal. A vertical needle means the angle of dip is 90°, and that happens only at a magnetic pole.",
            "a": "The place is at a magnetic pole of the Earth"
          }
        },
        {
          "h": "Electromagnets"
        },
        {
          "p": "A coil of wire with a soft iron core carrying a current becomes an electromagnet. Its strength increases with the number of turns, the size of the current and the presence of the iron core. Its magnetism can be switched off by stopping the current. Electromagnets are used in electric bells, relays, cranes that lift scrap metal and in loudspeakers. A soft iron ring placed round a delicate instrument shields it from a magnetic field, because the field lines pass through the iron instead."
        },
        {
          "tip": "Remember the order. Electromagnets need soft iron. Permanent magnets need steel."
        }
      ],
      "fastTips": [
        "Repulsion is the only sure test for a magnet.",
        "Domain theory: magnetising lines up the domains. Heating, hammering and alternating current demagnetise.",
        "Soft iron is used for electromagnets and steel for permanent magnets."
      ],
      "questions": []
    },
    {
      "id": "motors",
      "title": "Magnetic effect of a current, motors and moving coil meters",
      "summary": "Fields of wires and solenoids, force on a conductor, Fleming's left hand rule, forces between wires, motors and moving coil instruments.",
      "lesson": [
        {
          "h": "Magnetic fields of currents"
        },
        {
          "p": "A current in a wire produces a magnetic field round it. For a long straight wire, the field lines are circles round the wire, and their direction is given by the right hand grip rule: when the thumb points along the current, the fingers curl in the direction of the field. The magnitude is B = μ₀I ÷ 2πr, where μ₀ = 4π × 10⁻⁷ T m/A. Inside a long solenoid the field is uniform and B = μ₀nI, where n is the number of turns per metre. The unit of magnetic flux density B is the tesla (T)."
        },
        {
          "formula": [
            "B = μ₀ I ÷ (2π r)",
            "B = μ₀ n I",
            "F = B I L sin θ",
            "torque on a coil = n B I A",
            "F = B q v"
          ]
        },
        {
          "example": {
            "q": "Find the magnetic field 0.1 m from a long straight wire carrying 10 A. Take μ₀ = 4π × 10⁻⁷ T m/A.",
            "steps": "B = μ₀I ÷ 2πr = (4π × 10⁻⁷ × 10) ÷ (2π × 0.1) = 2 × 10⁻⁵ T.",
            "a": "2 × 10⁻⁵ T"
          }
        },
        {
          "h": "Force on a current carrying conductor"
        },
        {
          "p": "A conductor carrying a current in a magnetic field feels a force. When the conductor is at right angles to the field, the force is F = BIL, where L is the length in the field. The direction of the force is given by Fleming's left hand rule: let the thumb, the first finger and the second finger of the left hand be at right angles. The First finger points along the Field, the seCond finger along the Current, and the Thumb shows the direction of the Thrust or force. A charge q moving at speed v at right angles to a field B feels a force F = Bqv. This force is always at right angles to the velocity, so the charge moves in a circle."
        },
        {
          "diagram": {
            "src": "assets/images/phys_motor_rule.svg",
            "alt": "Fleming left hand rule directions",
            "caption": "Fleming left hand rule"
          }
        },
        {
          "example": {
            "q": "A wire of length 0.2 m carrying a current of 4 A is at right angles to a field of 0.5 T. Find the force on the wire.",
            "steps": "F = BIL = 0.5 × 4 × 0.2 = 0.4 N.",
            "a": "0.4 N"
          }
        },
        {
          "h": "Forces between parallel currents"
        },
        {
          "p": "Two long parallel wires with currents in the same direction attract each other. Wires with currents in opposite directions repel each other. This effect is used to define the ampere."
        },
        {
          "h": "The d.c. motor and the moving coil meter"
        },
        {
          "p": "A d.c. motor has a coil that turns in a magnetic field when a current flows. A split ring called the commutator reverses the current in the coil every half turn so that it keeps on turning in the same direction. The torque on a coil of n turns, area A and current I in a field B is nBIA. The speed can be raised by increasing the current, the field or the number of turns. In a moving coil galvanometer, the coil turns in a radial field, so that the scale is uniform. Hair springs oppose the turning, so the deflection is proportional to the current. Its sensitivity is raised by having more turns, a stronger magnet or weaker hair springs. The same principle is used in the loudspeaker."
        },
        {
          "example": {
            "q": "A coil has 100 turns and an area of 0.01 m². It carries 2 A in a field of 0.2 T, with its plane parallel to the field. Find the torque.",
            "steps": "τ = nBIA = 100 × 0.2 × 2 × 0.01 = 0.4 N m.",
            "a": "0.4 N m"
          }
        },
        {
          "tip": "Use Fleming's left hand rule for motors. The right hand rule is for generators, which belong to electromagnetic induction."
        }
      ],
      "fastTips": [
        "F = BIL for a wire at right angles to the field.",
        "Same direction currents in parallel wires attract. Opposite directions repel.",
        "The commutator reverses the current each half turn. A radial field gives a uniform scale."
      ],
      "questions": []
    },
    {
      "id": "induction",
      "title": "Electromagnetic induction and the transformer",
      "summary": "Faraday's and Lenz's laws, induced e.m.f., the a.c. generator, the transformer, eddy currents and the induction coil.",
      "lesson": [
        {
          "h": "Faraday's and Lenz's laws"
        },
        {
          "p": "When the magnetic flux linking a circuit changes, an e.m.f. is induced in it. Faraday's law says that the induced e.m.f. is directly proportional to the rate of change of the flux linkage: E = N ΔΦ ÷ Δt, where N is the number of turns. Lenz's law says that the induced current flows in the direction that opposes the change that produces it. This is why the e.m.f. formula carries a minus sign, and it expresses the conservation of energy. The e.m.f. can be increased by moving the magnet faster, using a stronger magnet or using more turns on the coil. The direction of the current in a moving straight conductor is given by Fleming's right hand rule: the First finger points along the Field, the thumb along the Motion, and the seCond finger shows the induced Current."
        },
        {
          "formula": [
            "E = N ΔΦ ÷ Δt",
            "Φ = B A",
            "E = B L v (straight conductor)",
            "Vs ÷ Vp = Ns ÷ Np",
            "Vs Is = Vp Ip (ideal transformer)",
            "efficiency = (output power ÷ input power) × 100"
          ]
        },
        {
          "example": {
            "q": "A coil of 200 turns has the flux through it changed from 0.05 Wb to 0.01 Wb in 0.2 s. Find the average induced e.m.f.",
            "steps": "E = N ΔΦ ÷ Δt = 200 × (0.05 − 0.01) ÷ 0.2 = 200 × 0.04 ÷ 0.2 = 40 V.",
            "a": "40 V"
          }
        },
        {
          "h": "The a.c. generator"
        },
        {
          "p": "A coil rotating in a magnetic field cuts the field lines and has an e.m.f. induced in it. The ends of the coil are joined to slip rings, so the output is alternating current. The e.m.f. is greatest when the plane of the coil is parallel to the field, because the sides cut the lines fastest. It is zero when the plane of the coil is perpendicular to the field. The output can be increased by turning the coil faster, using more turns, a larger area or a stronger field. A d.c. generator uses a split ring commutator instead of slip rings."
        },
        {
          "h": "The transformer"
        },
        {
          "p": "A transformer changes the size of an alternating voltage. It has a primary coil and a secondary coil wound on a laminated soft iron core. The alternating current in the primary sets up a changing flux in the core and induces an e.m.f. in the secondary. For an ideal transformer Vs ÷ Vp = Ns ÷ Np. A step up transformer has more turns on the secondary and a step down transformer has fewer. Since the power in an ideal transformer is the same on both sides, a higher voltage means a lower current. A transformer does not work on direct current, because the flux does not change."
        },
        {
          "diagram": {
            "src": "assets/images/phys_transformer.svg",
            "alt": "A transformer with primary and secondary coils",
            "caption": "The transformer"
          }
        },
        {
          "example": {
            "q": "A transformer has 500 turns on the primary and 50 turns on the secondary. The primary is connected to 240 V. Find the secondary voltage.",
            "steps": "Vs = Vp × Ns ÷ Np = 240 × 50 ÷ 500 = 24 V.",
            "a": "24 V"
          }
        },
        {
          "h": "Energy losses and uses"
        },
        {
          "p": "In a real transformer, energy is lost as heat in the copper wires, because of the resistance, and as eddy currents in the core. Eddy currents are circulating currents that are induced in the iron. They are reduced by laminating the core, which means using thin sheets of iron insulated from each other. Energy is also lost through hysteresis and flux leakage. Electricity is transmitted at a very high voltage so that the current is small and the heat loss I²R in the cables is small. Eddy currents are put to use in induction furnaces and in electromagnetic braking. An induction coil produces a high voltage from a low direct voltage by interrupting the current in the primary. It is used in the ignition system of a petrol engine."
        },
        {
          "tip": "The induced e.m.f. depends on how fast the flux changes, not on how large the flux is. A strong magnet at rest inside a coil induces nothing."
        }
      ],
      "fastTips": [
        "Faraday: induced e.m.f. is proportional to the rate of change of flux. Lenz: the induced current opposes the change.",
        "Transformer: Vs ÷ Vp = Ns ÷ Np. Step up has more turns on the secondary and a smaller current.",
        "Laminated cores reduce eddy currents. High voltage transmission reduces I²R loss."
      ],
      "questions": []
    },
    {
      "id": "ac",
      "title": "Alternating current and a.c. circuits",
      "summary": "Peak and r.m.s. values, reactance, impedance, series RLC circuits, resonance and power.",
      "lesson": [
        {
          "h": "Alternating current"
        },
        {
          "p": "An alternating current changes its direction regularly. A sinusoidal voltage can be written V = V₀ sin 2πft, where V₀ is the peak value and f is the frequency. The r.m.s. value is the value of the steady direct current that would produce heat at the same rate in a resistor. For a sine wave, Vrms = V₀ ÷ √2 = 0.707 V₀, and Irms = I₀ ÷ √2. The mains voltage of 240 V is an r.m.s. value, so its peak value is about 339 V. Ammeters and voltmeters for a.c. read the r.m.s. values. The average power in a resistor is Irms² R."
        },
        {
          "diagram": {
            "src": "assets/images/phys_ac_wave.svg",
            "alt": "A.c. waveform with peak and r.m.s. values",
            "caption": "Alternating voltage"
          }
        },
        {
          "formula": [
            "Vrms = V₀ ÷ √2",
            "Irms = I₀ ÷ √2",
            "XL = 2π f L",
            "XC = 1 ÷ (2π f C)",
            "Z = √(R² + (XL − XC)²)",
            "f₀ = 1 ÷ (2π √(L C))",
            "power = Irms Vrms cos φ"
          ]
        },
        {
          "example": {
            "q": "The peak value of an alternating voltage is 311 V. Find the r.m.s. value. Take √2 = 1.41.",
            "steps": "Vrms = V₀ ÷ √2 = 311 ÷ 1.41 = 220 V.",
            "a": "about 220 V"
          }
        },
        {
          "h": "Inductors and capacitors in a.c."
        },
        {
          "p": "An inductor opposes a change of current. Its reactance XL = 2πfL rises with the frequency, so it passes d.c. easily and blocks high frequencies. A capacitor blocks d.c. and its reactance XC = 1 ÷ 2πfC falls as the frequency rises. Both reactances are measured in ohms. In an inductor the current lags the voltage by 90°. In a capacitor the current leads the voltage by 90°. In a resistor the current and voltage are in phase. The memory aid is CIVIL: in a capacitor (C) the current (I) leads the voltage (V), and in an inductor (L) the voltage leads the current."
        },
        {
          "example": {
            "q": "Find the reactance of a 0.2 H inductor at a frequency of 50 Hz. Take π = 3.14.",
            "steps": "XL = 2πfL = 2 × 3.14 × 50 × 0.2 = 62.8 Ω.",
            "a": "62.8 Ω"
          }
        },
        {
          "h": "Series RLC circuits and resonance"
        },
        {
          "p": "In a series circuit with a resistor, an inductor and a capacitor, the total opposition is the impedance Z = √(R² + (XL − XC)²). The current is Irms = Vrms ÷ Z. When XL = XC the impedance has its smallest value, equal to R, and the current is greatest. This is resonance. It occurs at the frequency f₀ = 1 ÷ (2π√LC). Resonance is used for tuning a radio receiver to one station. At resonance the voltage and current are in phase."
        },
        {
          "example": {
            "q": "A 30 Ω resistor and a coil of reactance 40 Ω are in series on an a.c. supply. Find the impedance.",
            "steps": "Z = √(R² + XL²) = √(900 + 1600) = √2500 = 50 Ω.",
            "a": "50 Ω"
          }
        },
        {
          "h": "Power in a.c. circuits"
        },
        {
          "p": "The average power is P = Irms Vrms cos φ, where φ is the phase angle between the voltage and the current, and cos φ is the power factor. A pure inductor or a pure capacitor uses no average power because φ = 90°. Only the resistance dissipates energy. Rectifying and smoothing change a.c. into d.c."
        },
        {
          "tip": "An a.c. meter reads r.m.s. values. Do not use the peak value unless the question says so."
        }
      ],
      "fastTips": [
        "Vrms = V₀ ÷ √2. The mains value is r.m.s.",
        "XL = 2πfL rises with f. XC = 1 ÷ 2πfC falls with f.",
        "Resonance: XL = XC, the impedance is the smallest and the current is the greatest."
      ],
      "questions": []
    },
    {
      "id": "conduction",
      "title": "Conduction through liquids, gases and electron beams",
      "summary": "Electrolysis, Faraday's laws, electrochemical equivalent, discharge tubes, cathode rays and thermionic emission.",
      "lesson": [
        {
          "h": "Conduction in liquids"
        },
        {
          "p": "A substance that conducts when molten or dissolved in water and is decomposed by the current is an electrolyte. The plates that carry the current into and out of the liquid are the electrodes. The positive electrode is the anode and the negative electrode is the cathode. Positive ions move to the cathode and negative ions move to the anode. Sugar solution does not conduct, but copper sulphate solution does. During the electrolysis of copper sulphate solution with copper electrodes, copper is deposited on the cathode and the anode loses copper. This is used in electroplating and in the purification of copper."
        },
        {
          "h": "Faraday's laws of electrolysis"
        },
        {
          "p": "The first law states that the mass of a substance liberated at an electrode is directly proportional to the quantity of charge that passes. So m = zQ = zIt, where z is the electrochemical equivalent of the substance in kg per coulomb. The second law states that, for the same charge, the masses liberated are proportional to the chemical equivalents of the substances. The Faraday constant is about 96 500 C per mole of electrons. The mass deposited is m = (M ÷ nF) × It, where M is the molar mass and n is the charge number of the ion."
        },
        {
          "formula": [
            "m = z I t",
            "m = (M ÷ (n F)) × I t",
            "F ≈ 96 500 C/mol"
          ]
        },
        {
          "example": {
            "q": "A current of 2 A passes through a solution for 30 minutes and deposits 1.2 g of metal. Find the electrochemical equivalent of the metal.",
            "steps": "t = 30 × 60 = 1800 s. Q = It = 2 × 1800 = 3600 C. z = m ÷ Q = 1.2 ÷ 3600 = 3.3 × 10⁻⁴ g/C.",
            "a": "3.3 × 10⁻⁴ g/C"
          }
        },
        {
          "h": "Conduction through gases"
        },
        {
          "p": "A gas conducts only if it is ionised. At normal pressure a very high voltage is needed, and a spark passes. When the pressure in a discharge tube is lowered to about 1 mm of mercury, the gas glows. At a still lower pressure a dark space appears near the cathode, and at about 0.01 mm of mercury the glass glows with a green fluorescence. At that stage, rays called cathode rays are travelling from the cathode. Neon signs and fluorescent tubes are discharge tubes."
        },
        {
          "h": "Cathode rays and thermionic emission"
        },
        {
          "p": "Cathode rays are streams of fast moving electrons. They travel in straight lines, are deflected by electric and magnetic fields toward the positive side, cause fluorescence, produce heat, and when they strike a metal target they produce X rays. Thermionic emission is the release of electrons from a metal surface that has been heated. It is the source of electrons in a cathode ray tube, where the cathode is heated, the grid controls the brightness, the anodes accelerate and focus the beam, and the deflecting plates move the spot over the screen."
        },
        {
          "tip": "The mass deposited depends on the charge, which is the current multiplied by the time. Always change minutes to seconds."
        }
      ],
      "fastTips": [
        "Faraday's first law: m = zIt. Change the time to seconds.",
        "Positive ions go to the cathode. Negative ions go to the anode.",
        "Cathode rays are electrons. They are deflected by both electric and magnetic fields."
      ],
      "questions": []
    },
    {
      "id": "electronics",
      "title": "Semiconductors, diodes, transistors and logic gates",
      "summary": "Conductors, insulators and semiconductors, doping, the p n junction, rectification, the transistor and logic gates.",
      "lesson": [
        {
          "h": "Semiconductors"
        },
        {
          "p": "Silicon and germanium are semiconductors. At very low temperatures they are insulators, and their conductivity rises as the temperature rises. A pure semiconductor is intrinsic. Its conductivity is raised by doping, which means adding a very small amount of impurity. Doping with a pentavalent atom, such as phosphorus or arsenic, gives an n type semiconductor, in which the majority carriers are electrons. Doping with a trivalent atom, such as boron or aluminium, gives a p type semiconductor, in which the majority carriers are positive holes. Both types are electrically neutral."
        },
        {
          "h": "The p n junction diode"
        },
        {
          "p": "A p n junction is formed when p type and n type material are joined. It conducts when it is forward biased, which means that the p side is connected to the positive terminal of the supply. When reverse biased, only a tiny leakage current flows. A diode therefore passes current in one direction only, and this makes it useful for rectification, the change of a.c. to d.c. A half wave rectifier uses one diode and passes only one half of each cycle. A full wave rectifier uses four diodes in a bridge and passes both halves. A capacitor connected across the load smooths the output."
        },
        {
          "diagram": {
            "src": "assets/images/phys_diode.svg",
            "alt": "Diode symbol and its current voltage curve",
            "caption": "The p n diode"
          }
        },
        {
          "example": {
            "q": "A half wave rectifier is supplied with a.c. of frequency 50 Hz. What is the frequency of the ripple in the output?",
            "steps": "A half wave rectifier gives one pulse for every cycle, so the ripple frequency equals the supply frequency, which is 50 Hz. A full wave rectifier would give 100 Hz.",
            "a": "50 Hz"
          }
        },
        {
          "h": "The transistor"
        },
        {
          "p": "A transistor has three regions, the emitter, the base and the collector. It is either n p n or p n p. It can act as an amplifier, because a small change in the base current produces a large change in the collector current, and as a switch. The current gain is the ratio of the collector current to the base current. For an n p n transistor, Ie = Ib + Ic, so the emitter current is the sum of the other two."
        },
        {
          "example": {
            "q": "In a transistor, the base current is 40 μA and the collector current is 2 mA. Find the current gain.",
            "steps": "Ib = 40 μA = 0.04 mA. Gain = Ic ÷ Ib = 2 ÷ 0.04 = 50.",
            "a": "50"
          }
        },
        {
          "h": "Logic gates"
        },
        {
          "p": "A logic gate has outputs that are either 1 (high) or 0 (low). An AND gate gives 1 only when both inputs are 1. An OR gate gives 1 when either or both inputs are 1. A NOT gate inverts its input. A NAND gate is an AND gate followed by a NOT gate, so it gives 0 only when both inputs are 1. A NOR gate is an OR gate followed by a NOT gate, so it gives 1 only when both inputs are 0."
        },
        {
          "diagram": {
            "src": "assets/images/phys_logic_gates.svg",
            "alt": "Symbols of the six logic gates",
            "caption": "Logic gate symbols"
          }
        },
        {
          "table": {
            "head": [
              "Inputs A B",
              "AND",
              "OR",
              "NAND",
              "NOR"
            ],
            "rows": [
              [
                "0 0",
                "0",
                "0",
                "1",
                "1"
              ],
              [
                "0 1",
                "0",
                "1",
                "1",
                "0"
              ],
              [
                "1 0",
                "0",
                "1",
                "1",
                "0"
              ],
              [
                "1 1",
                "1",
                "1",
                "0",
                "0"
              ]
            ]
          }
        },
        {
          "tip": "Remember: a forward biased diode has the p side on the positive terminal. A NAND gate is the opposite of an AND gate."
        }
      ],
      "fastTips": [
        "n type has electrons as majority carriers. p type has holes.",
        "A diode conducts only when forward biased. It is used for rectification.",
        "NAND and NOR are the opposites of AND and OR."
      ],
      "questions": []
    },
    {
      "id": "atomic",
      "title": "Atomic structure, photons and X rays",
      "summary": "Atomic models, energy levels, the photoelectric effect, the photon, X rays and wave particle duality.",
      "lesson": [
        {
          "h": "Models of the atom"
        },
        {
          "p": "Thomson's model pictured the atom as a sphere of positive charge with electrons embedded in it. Rutherford fired alpha particles at a thin gold foil. Most went straight through, a few were deflected through large angles and a very few came straight back. He concluded that the atom has a tiny, dense, positively charged nucleus holding almost all of its mass, with electrons moving round it in the empty space. Bohr proposed that electrons move only in certain allowed orbits without radiating energy, and that an atom radiates when an electron falls from one energy level to a lower one. The energy of the photon emitted is hf = E₂ − E₁. The line spectrum of an element is the evidence for energy levels."
        },
        {
          "formula": [
            "E = h f",
            "c = f λ",
            "hf = Φ + ½ m v²",
            "hf₀ = Φ",
            "λ = h ÷ (m v)",
            "eV = hf (X rays)"
          ]
        },
        {
          "example": {
            "q": "Find the energy of a photon of frequency 5 × 10¹⁴ Hz. Take h = 6.6 × 10⁻³⁴ J s.",
            "steps": "E = hf = 6.6 × 10⁻³⁴ × 5 × 10¹⁴ = 3.3 × 10⁻¹⁹ J.",
            "a": "3.3 × 10⁻¹⁹ J"
          }
        },
        {
          "h": "The photoelectric effect"
        },
        {
          "p": "The photoelectric effect is the release of electrons from a metal surface when light of high enough frequency falls on it. Classical wave theory fails to explain it, but Einstein explained it with photons. The light is made of packets of energy, each of energy hf. One photon gives all its energy to one electron. Some energy, the work function Φ, frees the electron, and the rest becomes kinetic energy: hf = Φ + ½mv². For each metal there is a threshold frequency f₀ below which no electrons are emitted, however bright the light is. Below f₀, hf < Φ. A brighter light of the same frequency releases more electrons per second, so the photoelectric current rises, but the maximum kinetic energy stays the same. A higher frequency raises the maximum kinetic energy."
        },
        {
          "diagram": {
            "src": "assets/images/phys_photoelectric.svg",
            "alt": "Kinetic energy against frequency in the photoelectric effect",
            "caption": "Photoelectric graph"
          }
        },
        {
          "example": {
            "q": "The work function of a metal is 3.3 × 10⁻¹⁹ J. Find its threshold frequency. Take h = 6.6 × 10⁻³⁴ J s.",
            "steps": "f₀ = Φ ÷ h = 3.3 × 10⁻¹⁹ ÷ 6.6 × 10⁻³⁴ = 5 × 10¹⁴ Hz.",
            "a": "5 × 10¹⁴ Hz"
          }
        },
        {
          "h": "X rays"
        },
        {
          "p": "X rays are produced when fast electrons strike a heavy metal target such as tungsten. Most of the energy becomes heat, so the target is cooled. A higher accelerating voltage gives X rays of greater penetration, called hard X rays. A higher filament current gives more electrons and so a greater intensity of X rays. X rays are electromagnetic waves, unaffected by electric and magnetic fields, and they affect photographic film and ionise gases. They are used in medicine to photograph bones, in industry to detect cracks, and in the study of crystal structure. The highest photon energy equals the energy of the electron, so eV = hf."
        },
        {
          "h": "Wave particle duality"
        },
        {
          "p": "Light behaves as a wave in interference and diffraction, and as a particle in the photoelectric effect. De Broglie suggested that matter also has wave properties, with wavelength λ = h ÷ mv. Electron diffraction confirmed this and the electron microscope uses it."
        },
        {
          "tip": "Brightness changes the number of electrons emitted. Frequency changes their energy. Do not mix these up."
        }
      ],
      "fastTips": [
        "E = hf and hf = Φ + ½mv². Below the threshold frequency no electron is emitted.",
        "Rutherford: a small, dense, positive nucleus. Most of the atom is empty space.",
        "Higher voltage gives harder X rays. A higher filament current gives more intense X rays."
      ],
      "questions": []
    },
    {
      "id": "nuclear",
      "title": "Radioactivity and nuclear energy",
      "summary": "The nucleus, radiations, decay equations, half life, detectors, fission and fusion and mass energy.",
      "lesson": [
        {
          "h": "The nucleus and radioactivity"
        },
        {
          "p": "The nucleus contains protons and neutrons. The proton number Z is the number of protons and the nucleon number A is the number of protons plus neutrons. Isotopes have the same Z but different A. Radioactivity is the spontaneous disintegration of an unstable nucleus, with the emission of radiation. It is random and is not changed by temperature or pressure. There are three kinds of radiation. An alpha particle is a helium nucleus, ⁴₂He, with a charge of +2, and it is stopped by paper. A beta particle is a fast electron, and it is stopped by a few millimetres of aluminium. Gamma rays are electromagnetic waves of very short wavelength, and they are stopped only by thick lead. Alpha is the most strongly ionising and gamma is the least. In an electric or a magnetic field alpha and beta bend in opposite directions, while gamma is not deflected."
        },
        {
          "diagram": {
            "src": "assets/images/phys_penetration.svg",
            "alt": "Penetration of alpha, beta and gamma radiation",
            "caption": "Penetrating power of radiation"
          }
        },
        {
          "formula": [
            "N = N₀ (½)^(t ÷ T½)",
            "activity A = λ N",
            "λ = 0.693 ÷ T½",
            "E = Δm c²"
          ]
        },
        {
          "h": "Decay equations"
        },
        {
          "p": "In nuclear equations, the nucleon number and the proton number are both conserved. In alpha decay the nucleon number falls by 4 and the proton number by 2. In beta decay the nucleon number is unchanged and the proton number rises by 1. Gamma emission changes neither number."
        },
        {
          "example": {
            "q": "Uranium 238 (Z = 92) emits one alpha particle. Give the nucleon number and the proton number of the new nucleus.",
            "steps": "A = 238 − 4 = 234 and Z = 92 − 2 = 90. The new nucleus is thorium 234.",
            "a": "A = 234, Z = 90"
          }
        },
        {
          "h": "Half life"
        },
        {
          "p": "The half life is the time taken for half of the radioactive nuclei in a sample to decay. After one half life half is left, after two a quarter is left and after three one eighth is left. The count rate must be corrected for the background radiation."
        },
        {
          "diagram": {
            "src": "assets/images/phys_decay_curve.svg",
            "alt": "Radioactive decay curve showing half lives",
            "caption": "Decay curve"
          }
        },
        {
          "example": {
            "q": "A sample has a half life of 4 days. What fraction remains after 12 days?",
            "steps": "12 days is 12 ÷ 4 = 3 half lives. The fraction left is (½)³ = 1/8.",
            "a": "1/8"
          }
        },
        {
          "h": "Detectors, fission and fusion"
        },
        {
          "p": "A Geiger Müller tube, a cloud chamber and a scintillation counter detect radiation by the ionisation it causes. In nuclear fission a heavy nucleus such as uranium 235, struck by a neutron, splits into two lighter nuclei and releases neutrons and energy. A chain reaction results, and it is controlled in a reactor by rods of cadmium or boron that absorb neutrons, and slowed by a moderator such as graphite or heavy water. In nuclear fusion two light nuclei join, as in the Sun. Fusion needs a very high temperature. The energy released comes from a loss of mass, according to E = Δm c². In a radioactive source, the radiations are used as tracers, in treating cancer, in sterilising and in dating old objects."
        },
        {
          "example": {
            "q": "In a nuclear reaction, the mass lost is 2 × 10⁻²⁹ kg. Find the energy released. Take c = 3 × 10⁸ m/s.",
            "steps": "E = Δm c² = 2 × 10⁻²⁹ × 9 × 10¹⁶ = 1.8 × 10⁻¹² J.",
            "a": "1.8 × 10⁻¹² J"
          }
        },
        {
          "tip": "Add up the top numbers and the bottom numbers on each side of the equation. Both must balance."
        }
      ],
      "fastTips": [
        "Alpha takes 4 from A and 2 from Z. Beta raises Z by 1 and leaves A the same.",
        "After n half lives the fraction left is (½)ⁿ.",
        "Fission splits a heavy nucleus. Fusion joins light nuclei. Energy comes from E = Δm c²."
      ],
      "questions": []
    }
  ]
};
