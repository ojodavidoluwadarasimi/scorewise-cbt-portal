// Chemistry content: atoms, bonding, the mole, acids and bases, and organic chemistry.
// Atomic masses used in questions: H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["chemistry"] = {
  topics: [
    {
      id: "atoms",
      title: "Atoms and the periodic table",
      summary: "Protons, neutrons, electrons, electron arrangement, isotopes and periodic trends.",
      lesson: [
        { h: "Inside the atom" },
        { p: "An atom has a small nucleus made of protons and neutrons, with electrons moving around it in shells. The atomic number is the number of protons. The mass number is the number of protons plus neutrons. In a neutral atom the number of electrons equals the number of protons." },
        { formula: ["number of neutrons = mass number − atomic number", "shells hold at most 2, 8, 8 electrons (for the first 20 elements)"] },
        { h: "Electron arrangement" },
        { p: "Electrons fill the shells nearest the nucleus first. Sodium has 11 electrons, so its arrangement is 2, 8, 1. The number of electrons in the outer shell gives the group number for the main groups, and the number of shells gives the period. So sodium is in group 1 and period 3." },
        { h: "Isotopes and trends" },
        { p: "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. They have the same chemical properties because they have the same electron arrangement. Across a period from left to right, the atomic radius decreases and the ionisation energy increases, because the nuclear charge grows while the electrons enter the same shell." },
        { p: "Noble gases are in group 8. Their outer shells are completely filled, so they are very unreactive." },
        { example: { q: "An atom has atomic number 17 and mass number 35. How many neutrons does it have?", steps: "Neutrons = mass number − atomic number = 35 − 17 = 18.", a: "18" } },
        { tip: "Write the electron arrangement as a row of numbers. The last number is the group and the number of numbers is the period." }
      ],
      fastTips: [
        "Neutrons are mass number minus atomic number. Never include electrons in the mass number.",
        "The last number in the electron arrangement gives the group for the main groups.",
        "Across a period the radius shrinks, and down a group the radius grows."
      ],
      questions: [
        { q: "An atom has atomic number 11 and mass number 23. How many neutrons does it have?", options: ["11", "12", "23", "34"], answer: 1, explanation: "Neutrons = mass number − atomic number = 23 − 11 = 12." },
        { q: "What is the electron arrangement of chlorine, atomic number 17?", options: ["2, 8, 8", "2, 7, 8", "2, 8, 7", "2, 8, 6"], answer: 2, explanation: "Fill the shells in order: 2 in the first, 8 in the second and the remaining 7 in the third. The arrangement is 2, 8, 7.", trap: "The third shell takes only what is left, which is 7 electrons, not 8." },
        { q: "Isotopes of an element have the same number of ______ but different numbers of ______.", options: ["neutrons, protons", "protons, neutrons", "electrons, protons", "protons, electrons"], answer: 1, explanation: "Isotopes have the same number of protons, which fixes the element, but different numbers of neutrons." },
        { q: "An element has the electron arrangement 2, 8, 2. In which group and period is it found?", options: ["Group 3, Period 2", "Group 2, Period 2", "Group 8, Period 3", "Group 2, Period 3"], answer: 3, explanation: "There are 2 electrons in the outer shell, so it is in group 2. There are 3 shells, so it is in period 3. The element is magnesium." },
        { q: "Across period 3 from sodium to chlorine, the atomic radius ______.", options: ["increases", "decreases", "stays the same", "increases and then decreases"], answer: 1, explanation: "The nuclear charge increases while the electrons enter the same shell, so the electrons are pulled closer and the radius decreases." },
        { q: "Why are the noble gases very unreactive?", options: ["They have one electron in the outer shell", "They are all gases at room temperature", "Their outer shell is completely filled", "They have a large atomic mass"], answer: 2, explanation: "A completely filled outer shell is very stable, so the atoms have no tendency to lose, gain or share electrons." }
      ]
    },
    {
      id: "bonding",
      title: "Chemical bonding",
      summary: "Ionic, covalent and metallic bonds, their properties, molecular shapes and hydrogen bonds.",
      lesson: [
        { h: "Three types of bond" },
        { table: { head: ["Bond", "How it forms", "Example"], rows: [["Ionic", "A metal gives electrons to a non metal, forming ions that attract", "Sodium chloride, NaCl"], ["Covalent", "Non metal atoms share pairs of electrons", "Water, H₂O and carbon dioxide, CO₂"], ["Metallic", "Positive metal ions sit in a sea of delocalised electrons", "Copper, iron"]] } },
        { h: "Properties that follow from the bonding" },
        { p: "Ionic compounds are solids with high melting points. They conduct electricity only when molten or dissolved in water, because only then are the ions free to move. Simple covalent compounds have low melting and boiling points and do not conduct electricity. Metals conduct electricity and heat well because their delocalised electrons can move through the structure." },
        { h: "Shapes and hydrogen bonds" },
        { p: "The shape of a molecule depends on how its electron pairs repel each other. Methane, CH₄, is tetrahedral. Ammonia, NH₃, is pyramidal. Water, H₂O, is bent. Water has a much higher boiling point than other molecules of its size because its molecules are held together by hydrogen bonds, which are strong attractions between molecules. Boiling breaks these attractions between the molecules but does not break the covalent bonds inside them." },
        { example: { q: "Why does molten sodium chloride conduct electricity but solid sodium chloride does not?", steps: "In the solid, the ions are fixed in position. When molten, the ions are free to move and carry charge.", a: "The ions are free to move only when it is molten." } },
        { tip: "A metal joined to a non metal usually means an ionic bond. Two non metals joined together usually means a covalent bond." }
      ],
      fastTips: [
        "Metal plus non metal means ionic, and non metal plus non metal means covalent.",
        "Ions must be free to move for a substance to conduct. This is true only when molten or dissolved for ionic compounds.",
        "Hydrogen bonding is between molecules. It explains the high boiling point of water."
      ],
      questions: [
        { q: "What type of bond holds sodium chloride together?", options: ["Covalent", "Ionic", "Metallic", "Hydrogen"], answer: 1, explanation: "Sodium is a metal and chlorine is a non metal. Sodium transfers an electron to chlorine, so the bond is ionic." },
        { q: "Which of these compounds contains covalent bonds?", options: ["NaCl", "MgO", "CO₂", "KBr"], answer: 2, explanation: "Carbon and oxygen are both non metals and they share electrons. The others are each a metal joined to a non metal, so they are ionic." },
        { q: "When does an ionic compound conduct electricity?", options: ["When solid", "Never", "At room temperature only", "When molten or dissolved in water"], answer: 3, explanation: "Conduction needs free moving charges. In the molten state or in solution the ions can move." },
        { q: "What is the shape of a methane molecule, CH₄?", options: ["Linear", "Bent", "Tetrahedral", "Flat triangle"], answer: 2, explanation: "Four bonding pairs spread out as far as possible, giving a tetrahedral shape." },
        { q: "Why does water have a higher boiling point than methane?", options: ["Hydrogen bonds between its molecules", "Strong covalent bonds inside each molecule", "Ionic bonds between its atoms", "Metallic bonding"], answer: 0, explanation: "Hydrogen bonds between water molecules need a lot of energy to overcome.", trap: "The covalent bonds inside a molecule are not broken when water boils." },
        { q: "Why do metals conduct electricity?", options: ["They contain free moving protons", "They contain delocalised electrons that can move", "They contain neutrons in the nucleus", "They contain fixed negative ions"], answer: 1, explanation: "A metal has a sea of delocalised electrons that can move and carry charge." }
      ]
    },
    {
      id: "mole",
      title: "The mole and calculations",
      summary: "Molar mass, moles, gas volumes, concentration and balanced equations.",
      lesson: [
        { h: "The mole" },
        { p: "A mole is the amount of a substance that contains 6.02 × 10²³ particles. The molar mass is the mass of one mole, in g/mol. Add the atomic masses to get it. For water, H₂O, the molar mass is 2 × 1 + 16 = 18 g/mol." },
        { formula: ["moles = mass ÷ molar mass", "volume of gas at s.t.p. = moles × 22.4 dm³", "concentration (mol/dm³) = moles ÷ volume in dm³", "1 dm³ = 1,000 cm³"] },
        { h: "Using balanced equations" },
        { p: "The numbers in front of the formulae in a balanced equation tell you the ratio of moles. In 2H₂ + O₂ → 2H₂O, 2 mol of hydrogen react with 1 mol of oxygen. So to find the moles of one substance from another, multiply by the ratio of the numbers in the equation. Always balance the equation before you use it." },
        { h: "Concentration" },
        { p: "Concentration tells you how many moles are dissolved in one dm³ of solution. Change cm³ to dm³ by dividing by 1,000 before you use the formula." },
        { example: { q: "Find the number of moles in 22 g of carbon dioxide, CO₂ (C = 12, O = 16).", steps: "Molar mass = 12 + 2 × 16 = 44 g/mol. Moles = 22 ÷ 44 = 0.5.", a: "0.5 mol" } },
        { tip: "Write the molar mass calculation on paper every time. Forgetting the 2 in O₂ or CO₂ is the commonest slip in this topic." }
      ],
      fastTips: [
        "Use the moles triangle: mass, molar mass and moles. Cover the one you want.",
        "Change cm³ to dm³ by dividing by 1,000 before using concentration.",
        "Balance the equation before you read off the mole ratio."
      ],
      questions: [
        { q: "What is the molar mass of water, H₂O? (H = 1, O = 16)", options: ["16 g/mol", "18 g/mol", "20 g/mol", "17 g/mol"], answer: 1, explanation: "2 × 1 + 16 = 18 g/mol." },
        { q: "How many moles are there in 22 g of carbon dioxide, CO₂? (C = 12, O = 16)", options: ["0.25 mol", "1 mol", "0.5 mol", "2 mol"], answer: 2, explanation: "Molar mass = 12 + 2 × 16 = 44 g/mol. Moles = 22 ÷ 44 = 0.5 mol." },
        { q: "What is the mass of 0.2 mol of sodium hydroxide, NaOH? (Na = 23, O = 16, H = 1)", options: ["8 g", "4 g", "20 g", "80 g"], answer: 0, explanation: "Molar mass = 23 + 16 + 1 = 40 g/mol. Mass = 0.2 × 40 = 8 g.", steps: ["Add the atomic masses: 23 + 16 + 1 = 40 g/mol.", "Mass = moles × molar mass = 0.2 × 40 = 8 g."] },
        { q: "What volume does 0.5 mol of any gas occupy at s.t.p.? (Molar volume = 22.4 dm³)", options: ["22.4 dm³", "44.8 dm³", "5.6 dm³", "11.2 dm³"], answer: 3, explanation: "Volume = 0.5 × 22.4 = 11.2 dm³." },
        { q: "4 g of sodium hydroxide, NaOH, is dissolved in water to make 500 cm³ of solution. What is the concentration? (Na = 23, O = 16, H = 1)", options: ["0.1 mol/dm³", "0.2 mol/dm³", "0.8 mol/dm³", "2.0 mol/dm³"], answer: 1, explanation: "Moles = 4 ÷ 40 = 0.1 mol. Volume = 500 ÷ 1,000 = 0.5 dm³. Concentration = 0.1 ÷ 0.5 = 0.2 mol/dm³.", steps: ["Moles of NaOH = 4 ÷ 40 = 0.1 mol.", "Volume = 500 cm³ = 0.5 dm³.", "Concentration = 0.1 ÷ 0.5 = 0.2 mol/dm³."], trap: "If you divide 0.1 by 500 you forget to change cm³ into dm³." },
        { q: "In the reaction 2H₂ + O₂ → 2H₂O, how many moles of oxygen react with 4 mol of hydrogen?", options: ["1 mol", "2 mol", "4 mol", "8 mol"], answer: 1, explanation: "The ratio of H₂ to O₂ is 2 : 1, so 4 mol of hydrogen needs 2 mol of oxygen." }
      ]
    },
    {
      id: "acids",
      title: "Acids, bases and salts",
      summary: "pH, indicators, neutralisation, reactions of acids and titration calculations.",
      lesson: [
        { h: "Acids, bases and pH" },
        { p: "An acid produces hydrogen ions in water. An alkali is a base that dissolves in water and produces hydroxide ions. The pH scale runs from 0 to 14. A pH below 7 is acidic, 7 is neutral and above 7 is alkaline. Each step of one pH unit changes the hydrogen ion concentration by a factor of 10. Acids turn blue litmus red and alkalis turn red litmus blue." },
        { h: "Reactions of acids" },
        { ul: ["Acid + base gives salt + water (neutralisation), for example HCl + NaOH → NaCl + H₂O.", "Acid + carbonate gives salt + water + carbon dioxide.", "Acid + reactive metal gives salt + hydrogen."] },
        { h: "Titration" },
        { p: "In a titration you find the concentration of an acid or alkali by neutralising it with a solution of known concentration. Use the balanced equation to find the ratio of moles. For a 1 : 1 reaction, moles of acid equal moles of alkali, so Ca × Va = Cb × Vb, where a stands for acid and b for base. Volumes can stay in cm³ in this formula because the unit cancels." },
        { example: { q: "25 cm³ of 0.1 mol/dm³ NaOH is neutralised by 20 cm³ of HCl. Find the concentration of the HCl.", steps: "The reaction is 1 : 1. So C × 20 = 0.1 × 25, which gives C = 2.5 ÷ 20 = 0.125.", a: "0.125 mol/dm³" } },
        { tip: "Always write the balanced equation first. If the ratio is not 1 : 1, the simple formula must be adjusted." }
      ],
      fastTips: [
        "Each pH unit means ten times more or less hydrogen ions, so two units means one hundred times.",
        "Acid plus carbonate always gives carbon dioxide, which turns limewater milky.",
        "In titrations, write the equation first to find the mole ratio."
      ],
      questions: [
        { q: "What is the pH of a neutral solution at room temperature?", options: ["0", "7", "14", "1"], answer: 1, explanation: "A neutral solution has a pH of 7." },
        { q: "Which of these turns red litmus paper blue?", options: ["Dilute hydrochloric acid", "Sodium hydroxide solution", "Lemon juice", "Vinegar"], answer: 1, explanation: "Alkalis turn red litmus blue. Sodium hydroxide is an alkali. The other three are acids." },
        { q: "What are the products when hydrochloric acid reacts with sodium hydroxide?", options: ["NaCl and H₂", "NaOH and Cl₂", "NaCl and H₂O", "Na and HClO"], answer: 2, explanation: "Acid plus base gives a salt and water: HCl + NaOH → NaCl + H₂O." },
        { q: "Which gas is given off when an acid reacts with a carbonate?", options: ["Carbon dioxide", "Hydrogen", "Oxygen", "Chlorine"], answer: 0, explanation: "Acid + carbonate → salt + water + carbon dioxide." },
        { q: "25 cm³ of 0.1 mol/dm³ NaOH is neutralised by 20 cm³ of HCl. What is the concentration of the HCl?", options: ["0.08 mol/dm³", "0.125 mol/dm³", "0.2 mol/dm³", "0.5 mol/dm³"], answer: 1, explanation: "The ratio is 1 : 1, so C × 20 = 0.1 × 25 and C = 0.125 mol/dm³.", steps: ["Write the equation: HCl + NaOH → NaCl + H₂O, a 1 : 1 ratio.", "Use Ca × Va = Cb × Vb with the same units on both sides: C × 20 = 0.1 × 25.", "C = 2.5 ÷ 20 = 0.125 mol/dm³."] },
        { q: "A solution of pH 3 has a hydrogen ion concentration that is ______ that of a solution of pH 5.", options: ["2 times", "10 times", "100 times", "1,000 times"], answer: 2, explanation: "The difference is 2 pH units. Each unit is a factor of 10, so the factor is 10 × 10 = 100.", trap: "The scale is not a straight line. Two units is 100 times, not 2 times." }
      ]
    },
    {
      id: "organic",
      title: "Introduction to organic chemistry",
      summary: "Alkanes, alkenes, alcohols, naming, tests and common reactions.",
      lesson: [
        { h: "Hydrocarbons" },
        { p: "Organic chemistry is the study of carbon compounds. Hydrocarbons contain only carbon and hydrogen. Alkanes are saturated, with single bonds only. Their general formula is CₙH₂ₙ₊₂, so with 4 carbon atoms the formula is C₄H₁₀. Alkenes are unsaturated and have one double bond between carbon atoms. Their general formula is CₙH₂ₙ, as in ethene, C₂H₄." },
        { table: { head: ["Carbons", "Alkane", "Alkene"], rows: [["1", "Methane", "none"], ["2", "Ethane", "Ethene"], ["3", "Propane", "Propene"], ["4", "Butane", "Butene"]] } },
        { h: "Reactions and tests" },
        { ul: ["Alkanes burn in plenty of air to form carbon dioxide and water.", "Alkenes undergo addition reactions. With hydrogen and a nickel catalyst, ethene becomes ethane.", "Alkenes turn brown bromine water colourless. Alkanes do not. This is the test to tell them apart."] },
        { h: "Alcohols" },
        { p: "Alcohols contain the OH group, which is what makes them behave differently from hydrocarbons. Methanol is CH₃OH and ethanol is CH₃CH₂OH. Ethanol is made by the fermentation of sugar with yeast, and the other product is carbon dioxide." },
        { example: { q: "Write the formula of the alkane with 5 carbon atoms.", steps: "Use CₙH₂ₙ₊₂ with n = 5. Hydrogen atoms = 2 × 5 + 2 = 12.", a: "C₅H₁₂" } },
        { tip: "Learn the first four names: meth, eth, prop and but. They are the start of every organic name in the JAMB syllabus, so a name such as propane tells you at once that the molecule has three carbon atoms in a chain." }
      ],
      fastTips: [
        "Alkane means single bonds only, and alkene means a double bond.",
        "Bromine water losing its colour is the test for an alkene.",
        "Learn the first four stems: meth for 1, eth for 2, prop for 3 and but for 4."
      ],
      questions: [
        { q: "What is the general formula of the alkanes?", options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙHₙ", "CₙH₂ₙ₊₁"], answer: 1, explanation: "Alkanes have the general formula CₙH₂ₙ₊₂." },
        { q: "What is the molecular formula of the alkane with four carbon atoms?", options: ["C₄H₈", "C₄H₆", "C₄H₁₀", "C₄H₁₂"], answer: 2, explanation: "Hydrogen atoms = 2n + 2 = 2 × 4 + 2 = 10. The formula is C₄H₁₀.", trap: "C₄H₈ is butene, an alkene, not an alkane." },
        { q: "Which test distinguishes an alkene from an alkane?", options: ["It burns with a blue flame", "It turns litmus red", "It decolourises bromine water", "It dissolves in water"], answer: 2, explanation: "Alkenes have a double bond that reacts with bromine, so brown bromine water becomes colourless. Alkanes do not react." },
        { q: "What is the name of the compound CH₃CH₂OH?", options: ["Ethanol", "Methanol", "Ethane", "Ethanoic acid"], answer: 0, explanation: "It has two carbon atoms and an OH group, so it is ethanol." },
        { q: "Ethene reacts with hydrogen in the presence of a nickel catalyst to give ______.", options: ["Methane", "Ethyne", "Ethanol", "Ethane"], answer: 3, explanation: "Hydrogen adds across the double bond, changing ethene, C₂H₄, into ethane, C₂H₆." },
        { q: "How is ethanol made from sugar?", options: ["By cracking", "By fermentation with yeast", "By burning", "By polymerisation"], answer: 1, explanation: "Yeast turns sugar into ethanol and carbon dioxide in a process called fermentation." }
      ]
    },
    {
 "id": "separation",
      "title": "Separation of mixtures and purification",
      "summary": "Pure and impure substances, elements, compounds and mixtures, and the main separation methods.",
      "lesson": [
        {
          "h": "Pure and impure substances"
        },
        {
          "p": "A pure substance contains only one kind of particle. It has a sharp, fixed melting point and boiling point. A mixture has no fixed melting point and melts over a range. Impurities raise the boiling point and lower the melting point, so melting and boiling points are the standard test for purity."
        },
        {
          "table": {
            "head": [
              "Term",
              "Meaning",
              "Example"
            ],
            "rows": [
              [
                "Element",
                "One kind of atom",
                "iron, oxygen"
              ],
              [
                "Compound",
                "Two or more elements chemically joined, in a fixed ratio",
                "water, sodium chloride"
              ],
              [
                "Mixture",
                "Substances physically mixed, with no fixed ratio",
                "air, brass, sea water"
              ]
            ]
          }
        },
        {
          "p": "In a physical change no new substance forms, as when ice melts or sugar dissolves. In a chemical change a new substance forms, as when iron rusts or a candle burns. Components of a mixture can be separated by physical methods, but a compound can only be split by a chemical change."
        },
        {
          "h": "Separation methods"
        },
        {
          "table": {
            "head": [
              "Method",
              "Used to separate",
              "Principle"
            ],
            "rows": [
              [
                "Filtration",
                "An insoluble solid from a liquid",
                "Particles of the solid are too big to pass through the filter paper"
              ],
              [
                "Evaporation",
                "A dissolved solid from its solution",
                "The solvent evaporates and leaves the solid"
              ],
              [
                "Crystallisation",
                "A soluble solid from a hot saturated solution",
                "The solute is less soluble when cold"
              ],
              [
                "Simple distillation",
                "A solvent from a solution",
                "Boiling and condensing the solvent"
              ],
              [
                "Fractional distillation",
                "Liquids with different boiling points, such as ethanol and water",
                "The lower boiling liquid vapourises first"
              ],
              [
                "Sublimation",
                "A solid that sublimes from one that does not, such as ammonium chloride from sodium chloride",
                "Only one solid changes straight to vapour"
              ],
              [
                "Chromatography",
                "Dyes or pigments",
                "Different solubility in the solvent and different attraction to the paper"
              ],
              [
                "Separating funnel",
                "Immiscible liquids such as oil and water",
                "The liquids form two layers"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "How would you obtain salt from a mixture of salt and sand?",
            "steps": "Dissolve the mixture in water, filter off the sand, then evaporate the filtrate to get the salt.",
            "a": "dissolve, filter, evaporate"
          }
        },
        {
          "p": "Common mistakes are to use evaporation when the solid is damaged by heat, and to use filtration for a dissolved solid. A dissolved solid passes through filter paper."
        },
        {
          "tip": "To choose a method, find the one property in which the two substances differ: solubility, boiling point, ability to sublime, or magnetism."
        }
      ],
      "fastTips": [
        "A pure substance has a sharp melting point. A mixture melts over a range.",
        "Match the method to the property that differs: solubility, boiling point or sublimation.",
        "A dissolved solid cannot be filtered out. Evaporate or crystallise instead."
      ],
      "questions": []
    },
    {
      "id": "kinetic",
      "title": "Kinetic theory of matter and gas laws",
      "summary": "Particles in solids, liquids and gases, and the gas laws with their calculations.",
      "lesson": [
        {
          "h": "The kinetic theory"
        },
        {
          "p": "The kinetic theory says that all matter is made of tiny particles that are always moving. In a solid the particles vibrate in fixed positions. In a liquid they move past each other. In a gas they move quickly in all directions and are far apart. Heating gives particles more energy, so a solid melts and a liquid boils. Brownian motion, the random zigzag movement of smoke or pollen grains in a fluid, is evidence that fluid particles move constantly."
        },
        {
          "table": {
            "head": [
              "Change",
              "Name",
              "Heat"
            ],
            "rows": [
              [
                "solid to liquid",
                "melting",
                "absorbed"
              ],
              [
                "liquid to gas",
                "vapourisation",
                "absorbed"
              ],
              [
                "gas to liquid",
                "condensation",
                "released"
              ],
              [
                "liquid to solid",
                "freezing",
                "released"
              ]
            ]
          }
        },
        {
          "h": "The gas laws"
        },
        {
          "formula": [
            "Boyle: P₁V₁ = P₂V₂ (constant temperature)",
            "Charles: V₁/T₁ = V₂/T₂ (constant pressure, T in kelvin)",
            "Combined: P₁V₁/T₁ = P₂V₂/T₂",
            "Dalton: total pressure = sum of the partial pressures",
            "Graham: rate ∝ 1/√(molar mass)",
            "Ideal gas equation: PV = nRT"
          ]
        },
        {
          "p": "Always change temperature from °C to kelvin by adding 273. Avogadro's law says equal volumes of gases at the same temperature and pressure contain equal numbers of molecules. Real gases deviate from ideal behaviour at high pressure and low temperature, because the particles then have real volume and attract each other."
        },
        {
          "example": {
            "q": "A gas has a volume of 600 cm³ at 2 atm. Find its volume at 4 atm and the same temperature.",
            "steps": "Use Boyle's law: P₁V₁ = P₂V₂. 2 × 600 = 4 × V₂, so V₂ = 300 cm³.",
            "a": "300 cm³"
          }
        },
        {
          "tip": "Convert to kelvin before using Charles' law. Using °C is the most common error."
        }
      ],
      "fastTips": [
        "Add 273 to change °C to kelvin before using Charles' law.",
        "Boyle: pressure and volume are inversely related at constant temperature.",
        "Lighter gases diffuse faster. The rate is proportional to 1 over the square root of molar mass."
      ],
      "questions": []
    },
    {
      "id": "energy",
      "title": "Energy changes",
      "summary": "Exothermic and endothermic reactions, heat calculations, entropy and spontaneity.",
      "lesson": [
        {
          "h": "Heat changes in reactions"
        },
        {
          "p": "Every reaction involves a change in heat energy, called the enthalpy change ΔH. In an exothermic reaction heat is given out, the surroundings get warmer and ΔH is negative. In an endothermic reaction heat is taken in, the surroundings get colder and ΔH is positive. On an energy profile, the products of an exothermic reaction lie lower than the reactants, and those of an endothermic reaction lie higher."
        },
        {
          "table": {
            "head": [
              "Type",
              "ΔH",
              "Examples"
            ],
            "rows": [
              [
                "Exothermic",
                "negative",
                "combustion, neutralisation, respiration"
              ],
              [
                "Endothermic",
                "positive",
                "photosynthesis, thermal decomposition of CaCO₃"
              ]
            ]
          }
        },
        {
          "h": "Heat calculations"
        },
        {
          "formula": [
            "heat = mass × specific heat capacity × temperature change",
            "heat = number of moles × ΔH"
          ]
        },
        {
          "example": {
            "q": "How much heat is needed to raise the temperature of 200 g of water by 15 °C? (Specific heat capacity of water = 4.2 J/g/°C)",
            "steps": "Heat = 200 × 4.2 × 15 = 12 600 J, which is 12.6 kJ.",
            "a": "12.6 kJ"
          }
        },
        {
          "h": "Entropy and spontaneity"
        },
        {
          "p": "Entropy, S, measures disorder. A gas is more disordered than a liquid, and a liquid more than a solid, so melting and vapourisation increase entropy. A reaction is spontaneous if the Gibbs free energy change ΔG is negative."
        },
        {
          "formula": [
            "ΔG = ΔH − TΔS",
            "ΔG < 0: spontaneous    ΔG = 0: at equilibrium"
          ]
        },
        {
          "example": {
            "q": "Find ΔG if ΔH = −40 kJ/mol and ΔS = −100 J/K/mol at 300 K.",
            "steps": "TΔS = 300 × (−0.100) = −30 kJ/mol. ΔG = −40 − (−30) = −10 kJ/mol, so the reaction is spontaneous.",
            "a": "−10 kJ/mol"
          }
        },
        {
          "tip": "Convert ΔS from joules to kilojoules before using ΔG = ΔH − TΔS, so that all terms are in kJ."
        }
      ],
      "fastTips": [
        "Negative ΔH means exothermic. Positive ΔH means endothermic.",
        "Convert ΔS from J to kJ before using ΔG = ΔH − TΔS.",
        "A reaction is spontaneous when ΔG is negative."
      ],
      "questions": []
    },
    {
      "id": "rates",
      "title": "Rates of chemical reactions",
      "summary": "Collision theory, activation energy, the factors that change the rate and how to read rate curves.",
      "lesson": [
        {
          "h": "Collision theory"
        },
        {
          "p": "For particles to react they must collide, and the collision must have enough energy. The minimum energy needed is the activation energy, Ea. Only collisions with energy equal to or above Ea lead to a reaction. The rate of a reaction is the change in concentration of a reactant or product per unit time."
        },
        {
          "formula": [
            "rate = change in concentration ÷ time taken"
          ]
        },
        {
          "h": "Factors that affect the rate"
        },
        {
          "table": {
            "head": [
              "Factor",
              "Effect",
              "Reason"
            ],
            "rows": [
              [
                "Temperature",
                "Higher temperature, faster rate",
                "More particles have energy of at least Ea, and collisions are more frequent"
              ],
              [
                "Concentration or pressure",
                "Higher value, faster rate",
                "Particles are closer, so collisions are more frequent"
              ],
              [
                "Surface area",
                "Powder reacts faster than lumps",
                "More particles are exposed to collisions"
              ],
              [
                "Catalyst",
                "Faster rate",
                "It provides a path with lower activation energy and is not used up"
              ],
              [
                "Light",
                "Speeds up some reactions",
                "Light supplies energy, for example methane and chlorine"
              ]
            ]
          }
        },
          {
            "h": "Rate curves"
        },
        {
          "p": "On a graph of volume of product against time, the rate at any moment is the gradient of the curve. The curve is steep at the start and flattens as the reactant is used up. When the curve becomes horizontal, the reaction has stopped."
        },
        {
          "example": {
            "q": "The concentration of a reactant falls from 0.40 mol/dm³ to 0.10 mol/dm³ in 30 s. Find the average rate.",
            "steps": "Change = 0.40 − 0.10 = 0.30 mol/dm³. Rate = 0.30 ÷ 30 = 0.010 mol/dm³/s.",
            "a": "0.010 mol/dm³/s"
          }
        },
        {
          "tip": "A catalyst changes the rate but not the amount of product. It does not give more product, it gives the same amount faster."
        }
      ],
      "fastTips": [
        "The gradient of a concentration or volume graph gives the rate.",
        "Higher temperature raises the rate because more particles reach the activation energy.",
        "A catalyst lowers the activation energy and is not used up."
      ],
      "questions": []
    },
    {
      "id": "equilibria",
      "title": "Chemical equilibria",
      "summary": "Reversible reactions, Le Chatelier's principle, the equilibrium constant and industrial applications.",
      "lesson": [
        {
          "h": "Reversible reactions and equilibrium"
        },
        {
          "p": "In a reversible reaction the products can react to form the reactants again. The reaction is shown with the sign ⇌. In a closed container the reaction reaches a dynamic equilibrium, where the forward and the backward reactions go on at the same rate. The amounts of reactants and products then stay constant, although both reactions continue."
        },
        {
          "h": "Le Chatelier's principle"
        },
        {
          "p": "If a change is made to a system at equilibrium, the position of equilibrium shifts to oppose that change."
        },
        {
          "table": {
            "head": [
              "Change",
              "Shift"
            ],
            "rows": [
              [
                "Add a reactant",
                "Towards the products"
              ],
              [
                "Increase pressure",
                "Towards the side with fewer gas molecules"
              ],
              [
                "Increase temperature",
                "Towards the endothermic direction"
              ],
              [
                "Decrease temperature",
                "Towards the exothermic direction"
              ],
              [
                "Add a catalyst",
                "No shift. It only makes equilibrium come sooner"
              ]
            ]
          }
        },
        {
          "h": "The equilibrium constant"
        },
        {
          "p": "For aA + bB ⇌ cC + dD the equilibrium constant is Kc = [C]ᶜ[D]ᵈ ÷ [A]ᵃ[B]ᵇ, where square brackets mean concentration in mol/dm³. A large Kc means that the products are favoured. Kc changes only with temperature."
        },
        {
          "example": {
            "q": "For A + B ⇌ C, the equilibrium concentrations are [A] = 0.2, [B] = 0.5 and [C] = 0.4 mol/dm³. Find Kc.",
            "steps": "Kc = [C] ÷ ([A][B]) = 0.4 ÷ (0.2 × 0.5) = 0.4 ÷ 0.1 = 4.",
            "a": "4"
          }
        },
        {
          "p": "In the Haber process, N₂ + 3H₂ ⇌ 2NH₃ (exothermic), a pressure of about 200 atm and a temperature of about 450 °C with an iron catalyst give a good yield at a reasonable speed."
        },
        {
          "tip": "Count the gas molecules on each side before you decide how pressure shifts the equilibrium. If both sides have equal numbers, pressure has no effect."
        }
      ],
      "fastTips": [
        "Pressure shifts equilibrium towards the side with fewer gas molecules.",
        "A catalyst does not change the position of equilibrium or Kc.",
        "Only a change in temperature changes the value of Kc."
      ],
      "questions": []
    },
    {
      "id": "redox",
      "title": "Oxidation and reduction",
      "summary": "Oxidation numbers, electron transfer, oxidising and reducing agents and naming with oxidation numbers.",
      "lesson": [
        {
          "h": "Three ways to define redox"
        },
        {
          "table": {
            "head": [
              "Process",
              "Oxygen",
              "Hydrogen",
              "Electrons",
              "Oxidation number"
            ],
            "rows": [
              [
                "Oxidation",
                "gain",
                "loss",
                "loss",
                "increases"
              ],
              [
                "Reduction",
                "loss",
                "gain",
                "gain",
                "decreases"
              ]
            ]
          }
        },
        {
          "p": "Oxidation and reduction always happen together, so the reaction is called redox. An oxidising agent takes electrons and is itself reduced. A reducing agent gives electrons and is itself oxidised."
        },
        {
          "h": "Oxidation numbers"
        },
        {
          "ul": [
            "An element on its own has oxidation number 0.",
            "A simple ion has an oxidation number equal to its charge.",
            "Oxygen is usually −2 and hydrogen is usually +1.",
            "The oxidation numbers in a neutral compound add up to 0, and in an ion they add up to the charge."
          ]
        },
        {
          "example": {
            "q": "Find the oxidation number of manganese in KMnO₄.",
            "steps": "K is +1 and four oxygens give 4 × (−2) = −8. So +1 + x − 8 = 0, giving x = +7.",
            "a": "+7"
          }
        },
        {
          "p": "In names, the oxidation number is written in roman numerals in brackets. FeCl₃ is iron(III) chloride, and FeCl₂ is iron(II) chloride."
        },
        {
          "h": "Tests for oxidising and reducing agents"
        },
        {
          "ul": [
            "Acidified potassium permanganate(VII) changes from purple to colourless when it is reduced by a reducing agent.",
            "Acidified potassium dichromate(VI) changes from orange to green when it is reduced.",
            "Hydrogen sulphide and iron(II) salts are common reducing agents, and they decolourise acidified permanganate."
          ]
        },
        {
          "example": {
            "q": "In Zn + Cu²⁺ → Zn²⁺ + Cu, name the oxidising agent.",
            "steps": "Cu²⁺ gains two electrons and is reduced, so it is the oxidising agent. Zn loses electrons and is the reducing agent.",
            "a": "Cu²⁺"
          }
        },
        {
          "tip": "To find the oxidising agent, ask which species is reduced. The oxidising agent is the species that gets reduced."
        }
      ],
      "fastTips": [
        "Oxidation is loss of electrons, and reduction is gain of electrons.",
        "The oxidising agent is the species that is itself reduced.",
        "Oxidation numbers in a neutral compound add up to zero."
      ],
      "questions": []
    },
    {
      "id": "electrolysis",
      "title": "Electrolysis and electrochemistry",
      "summary": "Electrolytes, products at the electrodes, Faraday's laws, corrosion and the uses of electrolysis.",
      "lesson": [
        {
          "h": "Electrolytes and electrodes"
        },
        {
          "p": "An electrolyte is a substance that conducts electricity when molten or dissolved and is decomposed by it, such as sodium chloride solution. A non electrolyte, such as sugar solution, does not conduct. The electrode joined to the positive terminal is the anode, where oxidation happens. The electrode joined to the negative terminal is the cathode, where reduction happens. Positive ions move to the cathode and negative ions move to the anode."
        },
        {
          "h": "Products of electrolysis"
        },
        {
          "table": {
            "head": [
              "Electrolyte",
              "Cathode",
              "Anode"
            ],
            "rows": [
              [
                "Dilute sulphuric acid (inert electrodes)",
                "hydrogen",
                "oxygen"
              ],
              [
                "Concentrated sodium chloride solution",
                "hydrogen",
                "chlorine"
              ],
              [
                "Copper(II) sulphate solution (inert electrodes)",
                "copper",
                "oxygen"
              ],
              [
                "Molten sodium chloride",
                "sodium",
                "chlorine"
              ]
            ]
          }
        },
        {
          "p": "Which ion is discharged depends on its position in the electrochemical series, its concentration and the nature of the electrode. A less reactive metal ion is discharged more easily than hydrogen."
        },
        {
          "h": "Faraday's laws"
        },
        {
          "formula": [
            "Q = I × t",
            "1 faraday = 96 500 C = 1 mole of electrons"
          ]
        },
        {
          "example": {
            "q": "What mass of copper is deposited by a current of 2 A in 965 s? (Cu = 64; Cu²⁺ + 2e⁻ → Cu)",
            "steps": "Q = 2 × 965 = 1930 C. Moles of electrons = 1930 ÷ 96 500 = 0.02. Moles of Cu = 0.02 ÷ 2 = 0.01. Mass = 0.01 × 64 = 0.64 g.",
            "a": "0.64 g"
          }
        },
        {
          "h": "Uses and corrosion"
        },
        {
          "p": "Electrolysis is used in electroplating, in purifying copper, where impure copper is the anode and pure copper the cathode, and in making sodium, chlorine and aluminium. Iron is protected from rusting by painting, greasing, plating, and by sacrificial protection, where a more reactive metal such as magnesium or zinc is attached to the iron."
        },
        {
          "tip": "Remember that the object to be plated is always made the cathode."
        }
      ],
      "fastTips": [
        "Cathode is negative and attracts positive ions. Anode is positive.",
        "1 faraday is 96 500 C and carries 1 mole of electrons.",
        "For plating, the object to be plated is the cathode."
      ],
      "questions": []
    },
    {
      "id": "solubility",
      "title": "Solubility and types of solutions",
      "summary": "Saturated solutions, solubility curves, suspensions, colloids and solvents.",
      "lesson": [
        {
          "h": "Types of solutions"
        },
        {
          "p": "A saturated solution holds as much solute as it can at a given temperature. An unsaturated solution can still dissolve more. A supersaturated solution holds more than a saturated one would and is unstable, since the excess crystallises when it is disturbed. The solubility of a solid is the mass of solute that saturates 100 g of solvent at a given temperature."
        },
        {
          "h": "Solubility curves"
        },
        {
          "p": "A solubility curve plots solubility against temperature. For most solids the curve rises, so solubility increases with temperature. When a hot saturated solution cools, the solute crystallises out. The mass of crystals formed equals the difference between the solubilities at the two temperatures."
        },
        {
          "example": {
            "q": "The solubility of a salt is 50 g per 100 g of water at 60 °C and 20 g per 100 g at 20 °C. How much crystallises when a saturated solution containing 100 g of water is cooled from 60 °C to 20 °C?",
            "steps": "The solution loses 50 − 20 = 30 g of solute as crystals.",
            "a": "30 g"
          }
        },
        {
          "h": "True solutions, suspensions and colloids"
        },
        {
          "table": {
            "head": [
              "Type",
              "Particle size",
              "Behaviour",
              "Example"
            ],
            "rows": [
              [
                "True solution",
                "very small",
                "Clear, does not settle, passes through filter paper",
                "sugar in water"
              ],
              [
                "Colloid",
                "medium",
                "Does not settle quickly, scatters light",
                "milk, fog, starch"
              ],
              [
                "Suspension",
                "large",
                "Cloudy, settles on standing, can be filtered",
                "muddy water"
              ]
            ]
          }
        },
        {
          "h": "Solvents"
        },
        {
          "p": "Like dissolves like. Water dissolves ionic and polar substances. Fats, oils and paints do not dissolve in water, but dissolve in organic solvents such as kerosine, turpentine and tetrachloromethane, which are used to remove such stains."
        },
        {
          "example": {
            "q": "A stain of oil paint on a cloth is best removed with which solvent?",
            "steps": "Oil paint is non polar and dissolves in an organic solvent. Turpentine is such a solvent.",
            "a": "turpentine"
          }
        },
        {
          "tip": "In a calculation, scale the solubility by the mass of water. If 40 g dissolve in 100 g, then 100 g dissolve in 250 g."
        }
      ],
      "fastTips": [
        "Most solids are more soluble in hot water, so crystals form when a saturated solution cools.",
        "A suspension settles on standing. A colloid does not.",
        "Like dissolves like, so use an organic solvent for fats and paints."
      ],
      "questions": []
    },
            {
              "id": "carbon",
      "title": "Carbon and its compounds",
      "summary": "Allotropes of carbon, carbon dioxide, carbon monoxide, coal and coke, and the test for carbonates.",
      "lesson": [
        {
          "h": "Allotropes of carbon"
        },
        {
          "p": "Allotropes are different forms of the same element in the same physical state. Carbon has three well known allotropes: diamond, graphite and fullerene. In diamond each carbon atom is joined by four strong covalent bonds in a rigid network, so diamond is very hard and does not conduct. In graphite each atom is joined to three others in flat layers, and the fourth electron is free to move. The layers slide over each other, so graphite is soft, a lubricant and a conductor."
        },
        {
          "h": "Carbon dioxide"
        },
        {
          "p": "In the laboratory carbon dioxide is made by adding dilute hydrochloric acid to marble chips: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Dilute sulphuric acid is not used because the insoluble calcium sulphate coats the marble and stops the reaction. The gas is collected by upward delivery because it is denser than air. It turns lime water milky, which is the test for carbon dioxide. It is used in fire extinguishers, in fizzy drinks and as dry ice."
        },
        {
          "h": "Carbon monoxide"
        },
        {
          "p": "Carbon monoxide forms when carbon burns in a limited supply of air. It is a colourless, odourless and poisonous gas. It combines with haemoglobin in the blood, so the blood cannot carry oxygen. It is also a reducing agent, used in a blast furnace to reduce iron ore."
        },
        {
          "h": "Coal, coke and the carbonate test"
        },
        {
          "p": "Heating coal in the absence of air is called destructive distillation. It gives coal gas, coal tar, ammonia liquor and a solid residue called coke. Coke is used as a fuel and as a source of carbon monoxide in metal extraction. A carbonate or hydrogencarbonate fizzes with dilute acid, and the gas turns lime water milky."
        },
        {
          "example": {
            "q": "What volume of CO₂ at s.t.p. is released when 10 g of CaCO₃ reacts with excess dilute HCl? (CaCO₃ = 100, molar volume = 22.4 dm³)",
            "steps": "10 g ÷ 100 g/mol = 0.1 mol CaCO₃. The equation shows 1 mol gives 1 mol CO₂, so 0.1 mol CO₂ forms. Volume = 0.1 × 22.4 = 2.24 dm³.",
            "a": "2.24 dm³"
          }
        },
        {
          "tip": "In a gas preparation question, always check three things: the reagents, how the gas is collected and how it is tested."
        }
      ],
      "fastTips": [
        "Diamond, graphite and fullerene are allotropes of carbon.",
        "Use dilute hydrochloric acid, not sulphuric acid, with marble to make CO₂.",
        "Carbon monoxide is poisonous because it combines with haemoglobin."
      ],
      "questions": []
    },
    {
      "id": "nitrogen",
      "title": "Nitrogen and its compounds",
      "summary": "Ammonia, nitric acid, the oxides of nitrogen, the nitrogen cycle and tests for ammonium and nitrate.",
      "lesson": [
        {
          "h": "Nitrogen"
        },
        {
          "p": "Nitrogen makes up about 78% of air and is obtained industrially by the fractional distillation of liquid air. It is fairly unreactive. In the nitrogen cycle, bacteria in the root nodules of leguminous plants such as beans convert nitrogen from the air into compounds that plants can use. Lightning also produces nitrogen oxides that dissolve in rain."
        },
        {
          "h": "Ammonia"
        },
        {
          "p": "In the laboratory ammonia is made by heating an ammonium salt with a strong base: 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃. The gas is dried with quicklime, calcium oxide, and not with concentrated sulphuric acid, calcium chloride or phosphorus(V) oxide, because these react with it. It is lighter than air and extremely soluble in water, so it is collected by upward delivery. Industrially it is made by the Haber process. Ammonia turns damp red litmus blue and forms dense white fumes of ammonium chloride with hydrogen chloride. It is used for fertilisers and for making nitric acid."
        },
        {
          "h": "Nitric acid and the oxides of nitrogen"
        },
        {
          "table": {
            "head": [
              "Oxide",
              "Name",
              "Notes"
            ],
            "rows": [
              [
                "N₂O",
                "dinitrogen oxide",
                "laughing gas, an anaesthetic"
              ],
              [
                "NO",
                "nitrogen monoxide",
                "colourless, turns brown in air"
              ],
              [
                "NO₂",
                "nitrogen dioxide",
                "brown, acidic gas"
              ]
            ]
          }
        },
        {
          "p": "Nitric acid, also called trioxonitrate(V) acid, is a strong acid and a strong oxidising agent. The concentrated acid is stored in dark bottles because light decomposes it to give brown nitrogen dioxide. The brown ring test detects nitrate ions: add iron(II) sulphate solution and then pour concentrated sulphuric acid carefully down the side of the tube, and a brown ring forms."
        },
        {
          "example": {
            "q": "Name the reagents used to prepare ammonia in the laboratory.",
            "steps": "An ammonium salt, such as ammonium chloride, is heated with a base, such as calcium hydroxide.",
            "a": "ammonium chloride and calcium hydroxide, heated"
          }
        },
        {
          "tip": "Remember the drying agent for ammonia: only quicklime. The usual drying agents react with ammonia."
        }
      ],
      "fastTips": [
        "Dry ammonia with quicklime, never with concentrated sulphuric acid.",
        "Ammonia turns damp red litmus blue and gives white fumes with hydrogen chloride.",
        "The brown ring test is the test for nitrate ions."
      ],
      "questions": []
    },
    {
      "id": "sulphur",
      "title": "Sulphur and its compounds",
      "summary": "Allotropes of sulphur, sulphur dioxide, hydrogen sulphide, sulphuric acid and the tests for sulphate and sulphide.",
      "lesson": [
        {
          "h": "Sulphur and its allotropes"
        },
        {
          "p": "Sulphur has two crystalline allotropes: rhombic sulphur, which is stable at room temperature, and monoclinic sulphur, which is stable above 96 °C. Sulphur is used in making sulphuric acid, in vulcanising rubber and in matches and fungicides."
        },
        {
          "h": "Sulphur dioxide and hydrogen sulphide"
        },
        {
          "p": "Sulphur dioxide, SO₂, is a colourless gas with a pungent, choking smell. It is acidic, it dissolves in water to form sulphurous acid, and it is a reducing agent. It changes acidified potassium dichromate(VI) from orange to green and decolourises purple acidified potassium permanganate(VII). It bleaches coloured materials by reduction. Hydrogen sulphide, H₂S, smells of rotten eggs and turns filter paper soaked in lead(II) ethanoate black. The black substance is lead(II) sulphide."
        },
        {
          "h": "Sulphuric acid"
        },
        {
          "p": "Sulphuric acid is also called tetraoxosulphate(VI) acid. It is made by the contact process, in which sulphur dioxide and oxygen react over a vanadium(V) oxide catalyst to give sulphur trioxide. The trioxide is dissolved in concentrated sulphuric acid and then diluted. The acid is a dehydrating agent: it turns blue copper(II) sulphate crystals white and chars sugar. To dilute it, always add the acid slowly to water, stirring all the time, because the reaction gives out a lot of heat."
        },
        {
          "h": "Tests"
        },
        {
          "table": {
            "head": [
              "Ion or gas",
              "Test",
              "Result"
            ],
            "rows": [
              [
                "Sulphate, SO₄²⁻",
                "Add barium chloride in dilute hydrochloric acid",
                "White precipitate that does not dissolve"
              ],
              [
                "Hydrogen sulphide",
                "Lead(II) ethanoate paper",
                "Turns black"
              ],
              [
                "Sulphur dioxide",
                "Acidified potassium dichromate(VI)",
                "Orange to green"
              ]
            ]
          }
        },
          {
            "example": {
            "q": "A solution gives a white precipitate with barium chloride solution that does not dissolve in dilute HCl. Which ion is present?",
            "steps": "Barium sulphate is insoluble in acid. So the ion is the sulphate ion, SO₄²⁻.",
            "a": "sulphate ion"
          }
        },
        {
          "tip": "Always add the acid to the water, and never the water to the acid."
        }
      ],
      "fastTips": [
        "Dilute by adding acid to water, never water to acid.",
        "A white precipitate with barium chloride that survives dilute HCl shows a sulphate.",
        "Hydrogen sulphide turns lead(II) ethanoate paper black."
      ],
      "questions": []
    },
    {
      "id": "oxygen",
      "title": "Oxygen, water and hardness",
      "summary": "Preparation and properties of oxygen, ozone, oxides, water treatment, hardness and moisture absorbing substances.",
      "lesson": [
        {
          "h": "Oxygen"
        },
        {
          "p": "In the laboratory oxygen is made by the decomposition of hydrogen peroxide with manganese(IV) oxide as a catalyst: 2H₂O₂ → 2H₂O + O₂. Industrially it is obtained by the fractional distillation of liquid air. Oxygen relights a glowing splint, which is its test. It is used in welding, hospitals and steel making. Ozone, O₃, is an allotrope of oxygen. The ozone layer in the upper atmosphere absorbs harmful ultraviolet radiation from the sun."
        },
        {
          "h": "Oxides"
        },
        {
          "ul": [
            "Basic oxides such as Na₂O and CaO come from metals and react with acids.",
            "Acidic oxides such as CO₂ and SO₂ come from non metals and react with bases.",
            "Amphoteric oxides such as Al₂O₃ and ZnO react with both acids and bases.",
            "Neutral oxides such as CO and H₂O react with neither."
          ]
        },
        {
          "h": "Water and hardness"
        },
        {
          "p": "Hard water does not form a lather easily with soap and leaves scum. Temporary hardness is caused by calcium or magnesium hydrogencarbonate, and boiling removes it. Permanent hardness is caused by calcium or magnesium sulphate or chloride, and it is removed by adding sodium carbonate or by using an ion exchange resin. Water for town supply is treated by screening, sedimentation, filtration and finally chlorination to kill germs. Rain water is slightly acidic because it dissolves carbon dioxide."
        },
        {
          "h": "Moisture and the air"
        },
        {
          "table": {
            "head": [
              "Term",
              "Meaning",
              "Example"
            ],
            "rows": [
              [
                "Efflorescence",
                "Crystals lose water of crystallisation to the air",
                "washing soda, Na₂CO₃·10H₂O"
              ],
              [
                "Deliquescence",
                "A substance absorbs so much moisture that it dissolves",
                "sodium hydroxide, calcium chloride"
              ],
              [
                "Hygroscopy",
                "A substance absorbs moisture without dissolving",
                "concentrated sulphuric acid"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "Name the cause of temporary hardness in water.",
            "steps": "Dissolved calcium hydrogencarbonate causes temporary hardness, and boiling removes it.",
            "a": "calcium hydrogencarbonate"
          }
        },
        {
          "tip": "Remember: temporary hardness is removed by boiling, and permanent hardness needs a chemical such as sodium carbonate."
        }
      ],
      "fastTips": [
        "Temporary hardness is removed by boiling. Permanent hardness is removed by sodium carbonate.",
        "Oxygen relights a glowing splint.",
        "Efflorescence is loss of water. Deliquescence is absorption until the substance dissolves."
      ],
      "questions": []
    },
    {
      "id": "chlorine",
      "title": "Chlorine, hydrogen chloride and hydrogen",
      "summary": "Preparation, properties, tests and uses of chlorine, hydrogen chloride and hydrogen.",
      "lesson": [
        {
          "h": "Chlorine"
        },
        {
          "p": "In the laboratory chlorine is made by heating manganese(IV) oxide with concentrated hydrochloric acid: MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂. Industrially it is made by the electrolysis of concentrated sodium chloride solution, brine. Chlorine is a yellowish green gas with a choking smell. It is denser than air and is collected by upward delivery. It bleaches damp litmus paper because it reacts with water to form chloric(I) acid, HOCl. Chlorine is used for water treatment, for bleach and for making plastics such as PVC."
        },
        {
          "h": "Hydrogen chloride and the test for chlorides"
        },
        {
          "p": "Hydrogen chloride is made by adding concentrated sulphuric acid to sodium chloride: NaCl + H₂SO₄ → NaHSO₄ + HCl. The gas is dried with concentrated sulphuric acid and collected by upward delivery of air, because it is denser than air. It is extremely soluble in water, and the solution is hydrochloric acid. Chloride ions give a white precipitate with silver nitrate solution, and the precipitate dissolves in dilute ammonia solution."
        },
        {
          "h": "Halogen displacement"
        },
        {
          "p": "A more reactive halogen displaces a less reactive one from its salt. Chlorine is more reactive than bromine, so Cl₂ + 2KBr → 2KCl + Br₂. The order of reactivity is fluorine, chlorine, bromine, iodine."
        },
        {
          "h": "Hydrogen"
        },
        {
          "p": "Hydrogen is made in the laboratory from zinc and dilute hydrochloric acid, and industrially from natural gas or by the electrolysis of brine. Hydrogen burns with a pop sound when a lighted splint is placed in it, which is its test. It is used in making ammonia, in making margarine, where it changes unsaturated vegetable oils into saturated fats, and as a fuel."
        },
        {
          "example": {
            "q": "Which reaction occurs when chlorine is bubbled into potassium bromide solution?",
            "steps": "Chlorine is more reactive than bromine and displaces it, so the solution turns orange or brown with the bromine formed.",
            "a": "Cl₂ + 2KBr → 2KCl + Br₂"
          }
        },
        {
          "tip": "For gas collection, compare the density of the gas with that of air. A gas denser than air is collected by upward delivery, and a lighter gas by downward delivery."
        }
      ],
      "fastTips": [
        "Chlorine bleaches damp litmus because it forms chloric(I) acid with water.",
        "Chloride ions give a white precipitate with silver nitrate that dissolves in dilute ammonia.",
        "A more reactive halogen displaces a less reactive one from its salt."
      ],
      "questions": []
    },
          {
            "id": "metals",
      "title": "Metals, alloys and their compounds",
      "summary": "Alkali and alkaline earth metals, their compounds, cement, alloys and the general properties of metals.",
      "lesson": [
        {
          "h": "General properties of metals"
        },
        {
          "p": "Metals are good conductors of heat and electricity, are malleable and ductile, are shiny, and usually have high melting points. Their atoms lose electrons to form positive ions, and their oxides are basic. Reactivity follows the order potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, hydrogen, copper, silver, gold. The more reactive a metal, the harder it is to extract, so reactive metals are extracted by electrolysis and less reactive ones by reduction with carbon."
        },
        {
          "h": "Alkali metals and their compounds"
        },
        {
          "p": "Sodium and potassium are soft, light and very reactive. They are stored under kerosine to keep out air and water. Sodium hydroxide is made by the electrolysis of concentrated brine. Sodium carbonate is made by the Solvay process from sodium chloride, ammonia and carbon dioxide, which comes from limestone. Sodium hydrogencarbonate is used in baking powder and in antacids. Sodium compounds give a golden yellow flame."
        },
        {
          "h": "Alkaline earth metals and cement"
        },
        {
          "p": "Calcium is harder and less reactive than sodium, but still reacts with cold water to give hydrogen and calcium hydroxide. Quicklime, CaO, is made by heating limestone or sea shells, CaCO₃, and slaked lime, Ca(OH)₂, is made by adding water to it. Calcium ions give a white precipitate with sodium hydroxide that does not dissolve in excess, and a brick red flame. Cement is made by heating limestone and clay. Mortar is a mixture of cement, sand and water."
        },
        {
          "h": "Alloys"
        },
        {
          "table": {
            "head": [
              "Alloy",
              "Constituents",
              "Use"
            ],
            "rows": [
              [
                "Brass",
                "copper and zinc",
                "musical instruments, taps"
              ],
              [
                "Bronze",
                "copper and tin",
                "statues, bells, coins"
              ],
              [
                "Steel",
                "iron and a little carbon",
                "buildings, tools"
              ],
              [
                "Stainless steel",
                "iron with chromium and nickel",
                "cutlery, surgical tools"
              ],
              [
                "Soft solder",
                "tin and lead",
                "joining wires"
              ],
              [
                "Duralumin",
                "aluminium with copper and magnesium",
                "aircraft parts"
              ]
            ]
          }
        },
        {
          "p": "An alloy is harder than a pure metal because atoms of different sizes stop the layers of atoms from sliding over each other."
        },
        {
          "example": {
            "q": "What is formed when limestone is heated strongly?",
            "steps": "Calcium carbonate decomposes: CaCO₃ → CaO + CO₂. The solid left is quicklime.",
            "a": "calcium oxide (quicklime) and carbon dioxide"
          }
        },
        {
          "tip": "Learn the constituents of brass, bronze and stainless steel. They are asked often."
        }
      ],
      "fastTips": [
        "Brass is copper and zinc. Bronze is copper and tin.",
        "Ca²⁺ gives a white precipitate with NaOH that does not dissolve in excess, and a brick red flame.",
        "Alloys are harder than pure metals because different sized atoms stop the layers sliding."
      ],
      "questions": []
    },
    {
      "id": "extraction",
      "title": "Extraction of metals and the transition metals",
      "summary": "Extraction and properties of aluminium, iron, copper and tin, and the tests for metal ions.",
      "lesson": [
        {
          "h": "Choosing a method of extraction"
        },
        {
          "table": {
            "head": [
              "Metal",
              "Main ore",
              "Method"
            ],
            "rows": [
              [
                "Aluminium",
                "bauxite",
                "Electrolysis of alumina dissolved in molten cryolite"
              ],
              [
                "Iron",
                "haematite, Fe₂O₃",
                "Reduction by carbon monoxide in a blast furnace"
              ],
              [
                "Copper",
                "copper pyrites, malachite",
                "Roasting and reduction, then electrolytic refining"
              ],
              [
                "Tin",
                "cassiterite, SnO₂",
                "Reduction with carbon"
              ]
            ]
          }
        },
        {
          "h": "Aluminium and iron"
        },
        {
          "p": "Bauxite is purified to give pure alumina, Al₂O₃. Alumina melts at a very high temperature, so it is dissolved in molten cryolite to lower the melting point. Aluminium forms at the cathode and oxygen at the carbon anode, which burns away and has to be replaced. In the blast furnace for iron, coke burns to give heat and carbon monoxide, which reduces Fe₂O₃ to iron. Limestone is added to remove sand as slag, calcium silicate. Cast iron has the most carbon, about 4%, wrought iron has the least and steel is between the two."
        },
        {
          "h": "Transition metals"
        },
        {
          "p": "The first row transition metals, such as iron, copper and zinc, have partly filled d orbitals. They form coloured compounds, show more than one oxidation number, form complex ions and act as catalysts. For example, iron is the catalyst in the Haber process, and vanadium(V) oxide is the catalyst in the contact process."
        },
        {
          "h": "Tests for metal ions"
        },
        {
          "table": {
            "head": [
              "Ion",
              "Sodium hydroxide solution",
              "Excess ammonia solution"
            ],
            "rows": [
              [
                "Ca²⁺",
                "white precipitate, insoluble in excess",
                "white precipitate or none"
              ],
              [
                "Al³⁺",
                "white precipitate, dissolves in excess",
                "white precipitate, insoluble in excess"
              ],
              [
                "Zn²⁺",
                "white precipitate, dissolves in excess",
                "white precipitate, dissolves in excess"
              ],
              [
                "Fe²⁺",
                "green precipitate",
                "green precipitate"
              ],
              [
                "Fe³⁺",
                "reddish brown precipitate",
                "reddish brown precipitate"
              ],
              [
                "Cu²⁺",
                "pale blue precipitate",
                "pale blue precipitate dissolves to a deep blue solution"
              ]
            ]
          }
        },
                {
                  "example": {
            "q": "A white precipitate dissolves in excess sodium hydroxide solution but not in excess ammonia solution. Which ion is present?",
            "steps": "Aluminium hydroxide is amphoteric and dissolves in excess alkali, but it does not dissolve in ammonia solution.",
            "a": "Al³⁺"
          }
        },
        {
          "tip": "To separate Zn²⁺ from Al³⁺, add excess ammonia solution. The zinc precipitate dissolves, but the aluminium one does not."
        }
      ],
      "fastTips": [
        "Cryolite lowers the melting point of alumina.",
        "Limestone in a blast furnace removes sand as slag.",
        "Fe²⁺ gives a green precipitate and Fe³⁺ gives a reddish brown precipitate with NaOH."
      ],
      "questions": []
    },
    {
      "id": "environment",
      "title": "Environmental pollution and air",
      "summary": "Air, water and soil pollution, their sources and control, and the composition and uses of air.",
      "lesson": [
        {
          "h": "Air as a mixture"
        },
        {
          "p": "Air is a mixture of gases, not a compound. The gases are not joined chemically, their proportions can vary from place to place and each keeps its own properties. Dry air is about 78% nitrogen, 21% oxygen, about 1% argon and other noble gases, and 0.03% carbon dioxide. Air is separated by the fractional distillation of liquid air. The noble gases have uses: helium fills weather balloons, argon fills electric bulbs and neon is used in advertising signs."
        },
        {
          "h": "Types of pollution"
        },
        {
          "table": {
            "head": [
              "Pollutant",
              "Source",
              "Effect"
            ],
            "rows": [
              [
                "Carbon dioxide and methane",
                "burning fuel, farming",
                "Global warming"
              ],
              [
                "Carbon monoxide",
                "vehicle exhausts",
                "Poisoning"
              ],
              [
                "Oxides of sulphur and nitrogen",
                "factories, vehicle exhausts, volcanoes",
                "Acid rain"
              ],
              [
                "Chlorofluorocarbons (CFCs)",
                "refrigerators, aerosol sprays",
                "Damage to the ozone layer"
              ],
              [
                "Fertiliser run off",
                "farms",
                "Eutrophication, where algae overgrow and use up the oxygen in water"
              ],
              [
                "Oil spills, plastics",
                "tankers, waste",
                "Death of aquatic life, blocked drains"
              ]
            ]
          }
        },
        {
          "p": "A biodegradable pollutant can be broken down by bacteria, such as vegetable waste, paper and sewage. A non biodegradable pollutant, such as polythene bags, plastic and glass, stays in the environment for years. Soil pollution comes from refuse, pesticides and waste from mines."
        },
        {
          "h": "Control"
        },
        {
          "ul": [
            "Use catalytic converters in vehicles to change carbon monoxide and nitrogen oxides into less harmful gases.",
            "Treat sewage and industrial waste before releasing it.",
            "Plant trees, recycle waste and use cleaner fuels.",
            "Ban CFCs, which damage the ozone layer."
          ]
        },
        {
          "example": {
            "q": "Which gases cause acid rain?",
            "steps": "Sulphur dioxide and nitrogen oxides dissolve in rain water to form acids.",
            "a": "oxides of sulphur and nitrogen"
          }
        },
        {
          "tip": "For each pollutant, link the source and the effect. This links most pollution questions."
        }
      ],
      "fastTips": [
        "Air is a mixture. Dry air is about 21% oxygen and 78% nitrogen.",
        "Oxides of sulphur and nitrogen cause acid rain.",
        "Biodegradable waste is broken down by bacteria. Plastic is not."
      ],
      "questions": []
    },
    {
      "id": "industry",
      "title": "Chemistry and industry",
      "summary": "Types of chemical industry, raw materials, fine and heavy chemicals, and biotechnology.",
      "lesson": [
        {
          "h": "Classifying chemical industries"
        },
        {
          "p": "Chemical industries are grouped by what they make. Heavy chemicals are made in very large amounts, such as sulphuric acid, sodium carbonate and ammonia. Fine chemicals are made in small amounts and are expensive and very pure, such as drugs, dyes and perfumes."
        },
        {
          "table": {
            "head": [
              "Industry",
              "Raw material",
              "Products"
            ],
            "rows": [
              [
                "Petrochemical",
                "crude oil and natural gas",
                "petrol, plastics, solvents"
              ],
              [
                "Fertiliser",
                "ammonia, phosphate rock",
                "ammonium sulphate, urea"
              ],
              [
                "Soap and detergent",
                "fats, oils, sodium hydroxide",
                "soap, detergents"
              ],
              [
                "Cement",
                "limestone and clay",
                "cement"
              ],
              [
                "Pharmaceutical",
                "chemicals and plants",
                "drugs, vaccines"
              ]
            ]
          }
        },
        {"h": "Biotechnology"
        },
        {
          "p": "Biotechnology uses living organisms, such as yeast and bacteria, to make useful products. Yeast ferments sugar to ethanol and carbon dioxide in brewing and baking. Bacteria make yoghurt, vinegar and some antibiotics. Biotechnology is a growing industry because it uses renewable raw materials and often needs milder conditions than other chemical processes."
        },
        {
          "h": "Why industries matter"
        },
        {
          "p": "Chemical industries provide food through fertilisers, health through medicines, shelter through cement and materials, and jobs and income. They also need care, because waste must be treated so that it does not pollute the environment."
        },
        {
          "example": {
            "q": "Is sulphuric acid a fine chemical or a heavy chemical?",
            "steps": "It is made in very large quantities, so it is a heavy chemical.",
            "a": "heavy chemical"
          }
        },
        {
          "tip": "If a question gives a product, ask whether it is made in huge amounts and sold cheaply, which is heavy, or in small amounts and sold dear, which is fine."
        }
      ],
      "fastTips": [
        "Heavy chemicals are made in large amounts. Fine chemicals are small in amount and pure.",
        "Yeast ferments sugar to ethanol.",
        "Crude oil is the raw material of the petrochemical industry."
      ],
      "questions": []
    },
    {
      "id": "nuclear",
      "title": "Nuclear chemistry and radioactivity",
      "summary": "Types of radiation, nuclear equations, half life and applications.",
      "lesson": [
        {
          "h": "Radioactivity"
        },
        {
          "p": "Some nuclei are unstable and break down by giving out radiation. This is radioactivity. A chemical reaction involves the outer electrons and leaves the nuclei unchanged. A nuclear reaction changes the nucleus itself, so a different element can form. Natural radioactivity happens in elements such as uranium. Artificial radioactivity is produced when stable nuclei are bombarded with fast moving particles."
        },
        {
          "table": {
            "head": [
              "Radiation",
              "What it is",
              "Penetration"
            ],
            "rows": [
              [
                "Alpha, α",
                "helium nucleus, ⁴₂He, charge +2",
                "stopped by paper"
              ],
              [
                "Beta, β",
                "fast electron, charge −1",
                "stopped by thin aluminium"
              ],
              [
                "Gamma, γ",
                "electromagnetic wave, no charge",
                "needs thick lead or concrete"
              ]
            ]
          }
        },
        {
          "h": "Nuclear equations"
        },
        {
          "p": "In a nuclear equation both the mass numbers and the atomic numbers must balance. Alpha emission lowers the mass number by 4 and the atomic number by 2. Beta emission leaves the mass number unchanged and raises the atomic number by 1. Gamma emission changes neither."
        },
        {
          "example": {
            "q": "Uranium with mass number 238 and atomic number 92 emits an alpha particle. What are the mass number and atomic number of the new nucleus?",
            "steps": "The mass number falls by 4, to 234. The atomic number falls by 2, to 90. The new element is thorium.",
            "a": "mass number 234, atomic number 90"
          }
        },
        {
          "h": "Half life"
        },
        {
          "p": "The half life is the time taken for half of the nuclei in a sample to decay. After n half lives the fraction left is (1/2)ⁿ."
        },
        {
          "example": {
            "q": "A sample of 80 g has a half life of 10 days. How much is left after 30 days?",
            "steps": "30 days is 3 half lives. The mass falls 80 to 40 to 20 to 10.",
            "a": "10 g"
          }
        },
        {
          "h": "Uses"
        },
        {
          "ul": [
            "Carbon 14 is used to find the age of old wood and bones.",
            "Cobalt 60 gamma rays treat cancer and sterilise instruments.",
            "Radioactive tracers find leaks and trace the path of substances in the body.",
            "A Geiger Muller counter detects and measures radiation."
          ]
        },
        {
          "tip": "Check your nuclear equation by adding the top numbers and the bottom numbers on each side. Both sums must match."
        }
      ],
      "fastTips": [
        "Alpha lowers the mass number by 4 and the atomic number by 2.",
        "Beta leaves the mass number unchanged and raises the atomic number by 1.",
        "After each half life the amount left is halved."
      ],
      "questions": []
    },
    {
      "id": "astronomical",
      "title": "Astronomical chemistry: the solar system and the Earth",
      "summary": "The composition of the solar system, the planets, the Moon and the segments of the Earth.",
      "lesson": [
        {
          "h": "The solar system"
        },
        {
          "p": "The solar system consists of the sun, which is a star at its centre, the planets that go round it, their moons or natural satellites, and smaller bodies such as asteroids and comets. In order from the sun, the planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Mercury is the nearest to the sun. The syllabus gives Pluto as the smallest and the farthest planet. Pluto was reclassified as a dwarf planet in 2006, but older books and exam questions may still call it a planet."
        },
        {
          "h": "The Earth and its segments"
        },
        {
          "table": {
            "head": [
              "Segment",
              "What it is"
            ],
            "rows": [
              [
                "Lithosphere",
                "The solid rocky outer part of the Earth, the crust and the upper mantle"
              ],
              [
                "Hydrosphere",
                "All the water: oceans, seas, rivers, lakes and underground water"
              ],
              [
                "Atmosphere",
                "The layer of gases around the Earth"
              ]
            ]
          }
        },
        {
          "p": "The Earth has one natural satellite, the Moon. The sun is the main source of energy for the Earth, and the planets shine only by reflected sunlight."
        },
        {
          "example": {
            "q": "Name the natural satellite of the Earth.",
            "steps": "A natural satellite is a body that orbits a planet. The one that orbits the Earth is the Moon.",
            "a": "the Moon"
          }
        },
        {
          "tip": "Learn the order of the planets from the sun with a memory sentence, so that questions on the nearest and the farthest become easy."
        }
      ],
      "fastTips": [
        "The planets in order from the sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.",
        "The segments of the Earth are the lithosphere, hydrosphere and atmosphere.",
        "The Moon is the natural satellite of the Earth."
      ],
      "questions": []
    },
    {
      "id": "petroleum",
      "title": "Hydrocarbons, petroleum and aromatic compounds",
      "summary": "Crude oil, its fractions, cracking and reforming, alkynes, geometric isomerism and benzene.",
      "lesson": [
        {
          "h": "Crude oil and its fractions"
        },
        {
          "p": "Crude oil is a complex mixture of hydrocarbons. It is separated by fractional distillation into fractions with different boiling ranges. Small molecules boil at low temperatures and come off at the top of the column, and large molecules come off at the bottom."
        },
        {
          "table": {
            "head": [
              "Fraction",
              "Use"
            ],
            "rows": [
              [
                "Refinery gas",
                "cooking gas"
              ],
              [
                "Petrol",
                "fuel for cars"
              ],
              [
                "Kerosine",
                "jet fuel, lamps"
              ],
              [
                "Diesel",
                "fuel for trucks and generators"
              ],
              [
                "Lubricating oil",
                "lubricants, waxes"
              ],
              [
                "Bitumen",
                "road surfaces"
              ]
            ]
          }
        },
        {
          "p": "Cracking breaks large hydrocarbon molecules into smaller and more useful ones, including alkenes, using heat and a catalyst. Reforming changes straight chain alkanes into branched and aromatic compounds, which raises the octane number. A fuel with a high octane number burns smoothly without knocking in the engine."
        },
        {
          "h": "Homologous series"
        },
        {
          "p": "A homologous series is a family of compounds with the same general formula and the same functional group. Each member differs from the next by CH₂. Alkanes have the formula CₙH₂ₙ₊₂, alkenes CₙH₂ₙ and alkynes CₙH₂ₙ₋₂."
        },
        {
          "h": "Alkenes and alkynes"
        },
        {
          "p": "Alkenes show geometric isomerism when each carbon of the double bond carries two different groups. But 2 ene has cis and trans forms, but propene and but 1 ene do not. Ethyne is made by adding water to calcium carbide. Terminal alkynes, which have a hydrogen on the triple bonded carbon, form precipitates with ammoniacal silver nitrate or ammoniacal copper(I) chloride, which alkenes do not."
        },
        {
          "h": "Benzene"
        },
        {
          "p": "Benzene, C₆H₆, is an aromatic hydrocarbon with a ring of six carbon atoms. All the carbon to carbon bonds are the same length, because the electrons are shared over the whole ring. This makes benzene stable, so it prefers substitution reactions to the addition reactions that alkenes show."
        },
        {
          "example": {
            "q": "Which fraction of crude oil has the highest boiling range?",
            "steps": "The largest molecules have the highest boiling points. Bitumen is made of the largest molecules and is the residue.",
            "a": "bitumen"
          }
        },
        {
          "tip": "In fractional distillation, remember: small molecule, low boiling point, top of the column."
        }
      ],
      "fastTips": [
        "Cracking breaks large molecules into small ones. Reforming raises the octane number.",
        "Consecutive members of a homologous series differ by CH₂.",
        "Benzene prefers substitution because of its stable ring of shared electrons."
      ],
      "questions": []
    },
          {
          "id": "functional",
      "title": "Alkanols, alkanals, alkanones, alkanoic acids and esters",
      "summary": "The functional groups, their tests and reactions, esterification, fats, soaps and detergents.",
      "lesson": [
        {
          "h": "Alkanols"
        },
        {
          "p": "The alcohols have the hydroxyl group, OH. A primary alkanol has the OH on a carbon joined to one other carbon, such as ethanol. A secondary one has it on a carbon joined to two, such as propan 2 ol. A tertiary one has it on a carbon joined to three. In the Lucas test, a tertiary alkanol turns cloudy at once, a secondary one turns cloudy after a few minutes, and a primary one stays clear. Ethanol is made by the fermentation of glucose by the enzyme zymase in yeast: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Oxidising ethanol with acidified potassium dichromate gives ethanal and then ethanoic acid."
        },
        {
          "h": "Alkanals and alkanones"
        },
        {
          "p": "Alkanals have the group CHO at the end of the chain, and alkanones have a C=O group inside the chain. Alkanals are easily oxidised and alkanones are not. When warmed with Fehling's solution, an alkanal gives a red precipitate, but an alkanone does not."
        },
        {
          "h": "Alkanoic acids and esters"
        },
        {
          "p": "Alkanoic acids have the group COOH. They are weak acids, and ethanoic acid is the acid in vinegar. They react with alkalis: CH₃COOH + NaOH → CH₃COONa + H₂O. An acid and an alkanol heated with concentrated sulphuric acid form an ester and water in esterification: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. Esters smell sweet and fruity."
        },
        {
          "example": {
            "q": "What mass of sodium hydroxide neutralises 6.0 g of ethanoic acid? (CH₃COOH = 60, NaOH = 40)",
            "steps": "Moles of acid = 6.0 ÷ 60 = 0.1. The ratio is 1 : 1, so 0.1 mol NaOH is needed. Mass = 0.1 × 40 = 4.0 g.",
            "a": "4.0 g"
          }
        },
        {
          "h": "Fats, soaps and detergents"
        },
        {
          "p": "Fats and oils are esters of glycerol, an alkanetriol, with long chain acids. Boiling a fat with sodium hydroxide solution is called saponification and gives soap and glycerol. Soap forms scum with hard water, because calcium ions make an insoluble compound. Soapless detergents are made from petroleum and do not form scum, so they work well in hard water."
        },
        {
          "tip": "To tell an alkanal from an alkanone, remember that only the alkanal gives a red precipitate with Fehling's solution."
        }
      ],
      "fastTips": [
        "A tertiary alkanol reacts at once in the Lucas test.",
        "An acid and an alcohol give an ester and water in esterification.",
        "Saponification of a fat with sodium hydroxide gives soap and glycerol."
      ],
      "questions": []
    },
    {
      "id": "polymers",
      "title": "Polymers, carbohydrates, proteins and amines",
      "summary": "Addition and condensation polymers, plastics, carbohydrates, proteins and amines.",
      "lesson": [
        {
          "h": "Polymers"
        },
        {
          "p": "A polymer is a very large molecule made by joining many small molecules called monomers. In addition polymerisation unsaturated monomers join without losing anything. Ethene gives polythene, and chloroethene gives PVC. In condensation polymerisation the monomers join with the loss of a small molecule such as water. Nylon and terylene are examples. Natural rubber is a polymer of isoprene. Vulcanisation is heating rubber with sulphur, which makes it harder and stronger."
        },
        {
          "p": "Thermoplastics, such as polythene and PVC, soften when heated and can be reshaped. Thermosetting plastics, such as Bakelite, set hard and cannot be softened again."
        },
        {
          "h": "Carbohydrates"
        },
        {
          "p": "Carbohydrates contain carbon, hydrogen and oxygen. Monosaccharides, such as glucose and fructose, are simple sugars. Disaccharides, such as sucrose and maltose, are made of two sugar units. Polysaccharides, such as starch and cellulose, are made of many. Hydrolysis with dilute acid or enzymes breaks starch down to glucose. Simple sugars such as glucose give a brick red precipitate when warmed with Fehling's solution. Starch turns blue black with iodine. Cotton is mainly cellulose."
        },
        {
          "h": "Proteins and amines"
        },
        {
          "p": "Proteins are polymers of amino acids joined by peptide bonds. Hydrolysis of a protein gives amino acids. The biuret test gives a purple colour with proteins. Enzymes are proteins that act as biological catalysts. Amines are compounds derived from ammonia. A primary amine has one carbon group on the nitrogen, a secondary amine has two and a tertiary amine has three."
        },
        {
          "example": {
            "q": "Name the monomer of polythene.",
            "steps": "Polythene is made by the addition polymerisation of ethene, CH₂=CH₂.",
            "a": "ethene"
          }
        },
        {
          "tip": "A condensation polymer always gives off a small molecule. An addition polymer never does."
        }
      ],
      "fastTips": [
        "Addition polymers lose nothing. Condensation polymers lose a small molecule such as water.",
        "Proteins are polymers of amino acids joined by peptide bonds.",
        "Glucose gives a brick red precipitate with Fehling's solution."
      ],
      "questions": []
    }
  ]
};
          
                  
