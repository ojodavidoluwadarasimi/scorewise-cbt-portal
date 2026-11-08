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
    }
  ]
};
