// Biology: full replacement bank in JAMB style. Statement questions, NOT questions, reworded variants, generators.
(function () {
  var M = "−";
  // c: correct answer first (the engine shuffles). vs: reworded versions [q, correct, w1, w2, w3, explanation].
  function c(q, a, b, d, e, expl, trap, vs, level) {
    var o = { q: q, options: [a, b, d, e], answer: 0, explanation: expl };
    if (trap) o.trap = trap;
    if (level) o.level = level;
    if (vs) o.variants = vs.map(function (v) { return { q: v[0], options: [v[1], v[2], v[3], v[4]], answer: 0, explanation: v[5] }; });
    return o;
  }
  // st: statement style question with a fixed option order.
  function st(q, opts, ans, expl, trap, level) { var o = { q: q, options: opts, answer: ans, explanation: expl }; if (trap) o.trap = trap; if (level) o.level = level; return o; }
  var Q = { _replace: true };

  // ======================= CELLS =======================
  Q.cells = [
    c("A plant cell placed in a concentrated sugar solution becomes flaccid and its membrane pulls away from the wall. This process is called", "plasmolysis", "turgidity", "osmosis into the cell", "diffusion through the wall",
      "Water leaves the cell by osmosis, the vacuole shrinks and the membrane pulls away from the wall. That is plasmolysis.", "Plasmolysis is water loss. Turgidity is the opposite, when the cell is full of water.",
      [["Onion cells are placed in strong salt solution and, under the microscope, the cytoplasm shrinks away from the cell wall. What has happened?", "Water left the cells by osmosis", "Salt entered by active transport", "The cells absorbed water", "The cell wall dissolved", "The cytoplasm shrinks because water moves out into the stronger solution by osmosis, which is plasmolysis."]]),
    st("Which of these statements about active transport is correct? I. It needs energy. II. It moves substances against a concentration gradient. III. It needs no carrier proteins.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Active transport uses energy from respiration and carrier proteins to move substances from low to high concentration. So III is false.", "Any process that works against a gradient must use energy and a carrier."),
    c("Which organelle is the main site of aerobic respiration in a cell?", "Mitochondrion", "Ribosome", "Golgi body", "Lysosome", "Mitochondria release energy from glucose using oxygen. Ribosomes make proteins.", "Chloroplasts make food. Mitochondria release energy. Do not mix the two.",
      [["Where in a cell is most ATP produced when oxygen is available?", "Mitochondria", "Nucleus", "Ribosomes", "Vacuole", "Mitochondria carry out aerobic respiration and produce most of the ATP."]]),
    c("A red blood cell is placed in pure water. What is most likely to happen?", "It swells and may burst", "It shrinks", "It stays the same", "It becomes turgid and firm", "Water enters by osmosis. An animal cell has no cell wall to resist the pressure, so it may burst.", "A plant cell would become turgid and not burst because of its wall.",
      [["An animal cell with no cell wall is placed in distilled water. The cell will", "burst after taking in water", "shrink after losing water", "become plasmolysed", "stay unchanged", "Pure water is a weaker solution than the cell contents, so water enters by osmosis and the cell bursts."]]),
    c("Which of these is found in plant cells but NOT in animal cells?", "Cell wall", "Mitochondrion", "Nucleus", "Cell membrane", "Plant cells have a cell wall, chloroplasts and a large vacuole. Mitochondria, nucleus and membrane are found in both.", "Do not choose the vacuole carelessly. Animal cells can have small vacuoles, but a cell wall is the sure answer.",
      [["Which structure makes a plant cell different from an animal cell?", "Cell wall made of cellulose", "Ribosomes", "Cytoplasm", "Nuclear membrane", "A cellulose cell wall is present only in plant cells among these."]]),
    { gen: function (R, S) { var a = R.pick([2, 5, 10]), k = R.pick([40, 50, 100, 200]), img = a * k;
        return { q: "Under a microscope, a cell with an actual length of " + a + " mm appears " + img + " mm long in a drawing. What is the magnification?", correct: "×" + k, wrong: S.distract("×" + k, ["×" + S.num(a / img, 3), "×" + (img + a), "×" + (img - a), "×" + (k * 10)]),
          explanation: "Magnification = size of image ÷ actual size = " + img + " ÷ " + a + " = " + k + ".", steps: ["Both lengths are already in mm.", "Divide image by actual: " + img + " ÷ " + a + ".", "Magnification = ×" + k + "."], trap: "Image goes on top. Always make sure both lengths use the same unit before dividing." }; } },
    st("Which of these statements about diffusion and osmosis is correct? I. Osmosis is the movement of water through a partially permeable membrane. II. Diffusion needs energy from the cell. III. Diffusion moves particles from high to low concentration.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 1,
      "I and III are correct. Diffusion is passive and needs no energy, so II is false.", "Passive means no energy from the cell."),
    c("A root hair cell is long and thin. How does this help the plant?", "It gives a large surface area for absorbing water", "It stores food for the root", "It carries sugar to the leaves", "It makes the root hard", "A long thin extension increases surface area so more water and mineral salts are absorbed.", "Match structure to function: large surface area means fast absorption."),
    { level: "uni", gen: function (R, S) { var L = R.pick([2, 3, 6]), r = 6 / L;
        return { q: "A cube of side " + L + " cm is a model of a cell. What is the ratio of its surface area to its volume?", correct: S.num(r, 2) + " : 1", wrong: S.distract(S.num(r, 2) + " : 1", [L + " : 1", S.num(6 * L, 2) + " : 1", "1 : " + S.num(r, 2), S.num(r + 1, 2) + " : 1"]),
          explanation: "Surface area = 6L² = " + 6 * L * L + " cm² and volume = L³ = " + L * L * L + " cm³. Ratio = " + 6 * L * L + " : " + L * L * L + " = " + S.num(r, 2) + " : 1.", steps: ["A cube has 6 faces, so area = 6 × " + L + "² = " + 6 * L * L + ".", "Volume = " + L + "³ = " + L * L * L + ".", "Divide: " + S.num(r, 2) + " : 1."], trap: "As a cell grows, this ratio falls. That is why large cells struggle to supply their inside by diffusion." }; } },
    st("Facilitated diffusion differs from active transport because facilitated diffusion", ["uses carrier proteins but needs no cell energy", "moves substances against a gradient", "needs ATP", "can only move water"], 0,
      "Facilitated diffusion uses channel or carrier proteins, but the movement is still down the concentration gradient, so no ATP is needed.", "Both use proteins. The test is the direction of the gradient and the energy.", "uni")
  ];

  // ======================= NUTRITION =======================
  Q.nutrition = [
    c("A food sample turns blue black when iodine solution is added. The sample contains", "starch", "protein", "glucose", "fat", "Iodine solution turns blue black with starch. Biuret detects protein and Benedict solution detects reducing sugars.", "Match each test with its food: iodine and starch, Benedict and sugar, biuret and protein, ethanol and fat.",
      [["A student adds Benedict solution to a food extract and heats it. A brick red colour appears. The extract contains", "a reducing sugar", "starch", "protein", "fat", "Benedict solution turns brick red on heating with a reducing sugar such as glucose."]]),
    st("Which of these statements about digestive enzymes is correct? I. Pepsin works best in acid conditions. II. Bile contains enzymes that digest fat. III. Lipase digests fat.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 1,
      "I and III are correct. Bile contains no enzymes. It only breaks fat into small droplets.", "Bile emulsifies. Lipase digests."),
    c("What is the function of bile?", "It breaks fat into small droplets", "It digests protein", "It digests starch", "It kills all bacteria in food", "Bile is made in the liver and stored in the gall bladder. It emulsifies fats, giving them a larger surface area for lipase.", "No enzymes in bile.",
      [["Which statement best describes how bile helps digestion?", "It emulsifies fat so lipase can act faster", "It converts starch to sugar", "It breaks protein into amino acids", "It absorbs water", "Bile breaks large fat drops into tiny droplets. This increases the surface area for lipase."]]),
    st("Which of these pairings of a deficiency disease with its cause is NOT correct?", ["Scurvy: lack of vitamin C", "Rickets: lack of vitamin D", "Goitre: lack of iodine", "Kwashiorkor: lack of vitamin A"], 3,
      "Kwashiorkor is caused by a severe lack of protein. Night blindness is the result of a lack of vitamin A.", "In a NOT question, three pairs are right and one is wrong. Test every pair."),
    c("Most absorption of digested food takes place in the", "ileum", "stomach", "colon", "oesophagus", "The ileum is long, folded and lined with villi, which give a very large surface area for absorption.", "The large intestine mainly absorbs water.",
      [["Which part of the alimentary canal is lined with villi to absorb food?", "Small intestine", "Large intestine", "Stomach", "Gullet", "Villi in the small intestine give a large surface area and a good blood supply."]]),
    c("The enzyme amylase acts on", "starch", "protein", "fat", "cellulose", "Amylase breaks starch down into maltose. It is found in saliva and in pancreatic juice.", "Name the enzyme after the food: amylase for amylum, which means starch.",
      [["The digestion of starch begins in the mouth because saliva contains", "amylase", "pepsin", "lipase", "trypsin", "Salivary amylase starts the chemical breakdown of starch."]]),
    st("Which of these is NOT a function of the liver?", ["Making bile", "Storing glycogen", "Making urea", "Producing insulin"], 3,
      "Insulin is produced by the pancreas. The liver makes bile and urea, stores glycogen and breaks down toxins.", "Hormone insulin comes from the pancreas, even though the liver responds to it."),
    c("The stomach contains acid. Which is the most important effect of the acid?", "It gives the right pH for pepsin and kills many bacteria", "It digests fat", "It absorbs digested food", "It makes bile", "Pepsin works best in acid. The acid also kills many microbes taken in with food.", "Do not confuse pepsin, which digests protein, with the acid itself."),
    c("In photosynthesis, the products are", "glucose and oxygen", "carbon dioxide and water", "glucose and carbon dioxide", "oxygen and water only", "Carbon dioxide and water are the raw materials. Light energy is absorbed by chlorophyll to make glucose and oxygen.", "Products come out. Raw materials go in. Read the question word.", null),
    st("Why is pepsin inactive in the small intestine?", ["The pH there is slightly alkaline", "There is no protein there", "It is destroyed by bile", "It is made only in the liver"], 0,
      "Pepsin works best in acid at about pH 2. The small intestine is slightly alkaline because of bile and pancreatic juice, so pepsin stops working.", "Every enzyme has an optimum pH. Outside it, the enzyme loses activity.", "uni")
  ];

  // ======================= GENETICS =======================
  Q.genetics = [
    { gen: function (R, S) { var N = R.pick([40, 80, 120, 200]), r = N / 4;
        return { q: "Two heterozygous tall plants (Tt) are crossed. If they produce " + N + " offspring, how many are expected to be dwarf (tt)?", correct: String(r), wrong: S.distract(String(r), [String(N / 2), String(N * 3 / 4), String(N), String(N / 3)]),
          explanation: "Tt × Tt gives TT, Tt, Tt and tt, in the ratio 1 : 2 : 1. One quarter are dwarf. " + N + " ÷ 4 = " + r + ".", steps: ["Draw the Punnett square for Tt × Tt.", "Dwarf plants (tt) make up 1 of the 4 boxes.", N + " ÷ 4 = " + r + "."], trap: "Dwarf needs two copies of the recessive allele. Three quarters are tall, but only one quarter are dwarf." }; } },
    c("A man with blood group AB marries a woman with blood group O. Which blood groups can their children have?", "A or B only", "AB or O only", "A, B, AB or O", "O only", "The AB parent gives A or B. The O parent gives O. The children are AO (group A) or BO (group B).", "Children cannot be AB or O here. Work out the gametes of each parent first.",
      [["A woman of group O marries a man of group AB. Which group could NOT appear among their children?", "AB", "A", "B", "None of these", "The O mother can give only O. So children are AO or BO, never AB or O."]]),
    c("Which of these describes a recessive allele?", "It shows only when two copies are present", "It always shows", "It is lost in each generation", "It is found only in males", "A recessive allele is hidden by a dominant allele and shows only in the homozygous recessive condition.", null,
      [["An allele that is expressed only in the absence of a dominant allele is said to be", "recessive", "dominant", "codominant", "lethal", "Recessive alleles show only when no dominant allele is present."]]),
    c("A woman has had three sons. What is the chance that her fourth child is a girl?", "1 in 2", "1 in 4", "3 in 4", "1 in 8", "Each birth is independent. The father gives X or Y with equal chance, so the probability is 1/2 every time.", "Past children do not change the chance of the next one.",
      [["A couple already have four daughters. What is the probability that their fifth child will be a boy?", "1/2", "1/16", "1/32", "4/5", "Sex is decided afresh at every conception. The chance of a boy is always 1/2."]]),
    st("Which of these statements about mitosis and meiosis is correct? I. Mitosis produces two identical cells. II. Meiosis produces four cells with half the chromosomes. III. Mitosis is used to make gametes.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0,
      "I and II are correct. Gametes are made by meiosis, so III is wrong.", "Mitosis for growth and repair. Meiosis for gametes."),
    c("A tall plant is crossed with a dwarf plant. Half of the offspring are tall and half are dwarf. What is the genotype of the tall parent?", "Heterozygous (Tt)", "Homozygous dominant (TT)", "Homozygous recessive (tt)", "Cannot be known", "Dwarf offspring need a t from each parent, so the tall parent carries t. A tall parent with t must be Tt, which is heterozygous.", "A test cross uses a homozygous recessive parent to reveal the unknown genotype."),
    { gen: function (R, S) { var N = R.pick([60, 100, 160, 240]), r = N / 2;
        return { q: "A heterozygous round seeded plant (Rr) is crossed with a wrinkled seeded plant (rr). If there are " + N + " offspring, how many are expected to be wrinkled?", correct: String(r), wrong: S.distract(String(r), [String(N / 4), String(N * 3 / 4), String(N), String(N / 3)]),
          explanation: "Rr × rr gives Rr and rr in equal numbers, so half are wrinkled. " + N + " ÷ 2 = " + r + ".", steps: ["Gametes: R or r from one parent, r from the other.", "Offspring: Rr and rr occur in equal numbers.", N + " ÷ 2 = " + r + "."], trap: "This is a 1 : 1 ratio, not 3 : 1. The 3 : 1 ratio only comes from two heterozygous parents." }; } },
    { gen: function (R, S) { var n = R.pick([8, 12, 14, 20]);
        return { q: "A body cell of an organism has " + n + " chromosomes. How many chromosomes are in each gamete?", correct: String(n / 2), wrong: S.distract(String(n / 2), [String(n), String(n * 2), String(n / 4), String(n / 2 + 1)]),
          explanation: "Gametes are made by meiosis, which halves the chromosome number. " + n + " ÷ 2 = " + n / 2 + ".", steps: ["Gametes are haploid.", "Halve the number: " + n + " ÷ 2 = " + n / 2 + "."], trap: "The fertilised egg restores the full number " + n + "." }; } },
    { level: "uni", gen: function (R, S) { var N = R.pick([160, 320, 480]), r = N / 16;
        return { q: "Two plants heterozygous for two independent genes (AaBb × AaBb) produce " + N + " offspring. How many are expected to be aabb?", correct: String(r), wrong: S.distract(String(r), [String(N / 4), String(N * 3 / 16), String(N * 9 / 16), String(N / 8)]),
          explanation: "The chance of aa is 1/4 and the chance of bb is 1/4. Together the chance is 1/16. " + N + " ÷ 16 = " + r + ".", steps: ["P(aa) = 1/4.", "P(bb) = 1/4.", "Multiply independent chances: 1/16, so " + N + " ÷ 16 = " + r + "."], trap: "Do not use the 9 : 3 : 3 : 1 ratio blindly. The double recessive is the 1 in the 9 : 3 : 3 : 1." }; } },
    st("Two carriers of sickle cell trait (genotype AS) marry. What is the chance that a child is NOT affected by sickle cell anaemia?", ["3/4", "1/4", "1/2", "1"], 0,
      "AS × AS gives AA, AS, AS and SS. Only SS has the disease, so three quarters of the children do not have the disease. Two of these are carriers.", "Carriers (AS) are not ill. Only SS is the disease.", "uni")
  ];

  // ======================= ECOLOGY =======================
  Q.ecology = [
    { gen: function (R, S) { var E = R.pick([10000, 50000, 100000, 20000]), e = E / 100;
        return { q: "A producer in a food chain stores " + S.comma(E) + " kJ of energy. If 10% of the energy passes to the next level at each step, how much reaches the secondary consumer?", correct: S.comma(e) + " kJ", wrong: S.distract(S.comma(e) + " kJ", [S.comma(E / 10) + " kJ", S.comma(E / 1000) + " kJ", S.comma(E / 50) + " kJ", S.comma(E / 2) + " kJ"]),
          explanation: "Producer to primary consumer is 10% and primary to secondary is 10% again. So " + S.comma(E) + " × 0.1 × 0.1 = " + S.comma(e) + " kJ.", steps: ["Producer to primary consumer: " + S.comma(E / 10) + " kJ.", "Primary to secondary consumer: " + S.comma(E / 100) + " kJ."], trap: "Count the steps. The secondary consumer is two transfers from the producer, not one." }; } },
    c("Which of these is a biotic factor in an ecosystem?", "Predation", "Rainfall", "Soil pH", "Temperature", "Biotic factors come from living organisms, such as predation, competition and disease. Rainfall, soil pH and temperature are abiotic.", "Biotic means living. Abiotic means non living.",
      [["Which of these is an abiotic factor?", "Light intensity", "Competition", "Parasitism", "Predation", "Light is a physical factor. Competition, parasitism and predation involve living organisms."]]),
    c("In a food web, an organism that eats both plants and animals is called", "an omnivore", "a herbivore", "a decomposer", "a producer", "An omnivore eats both plant and animal material.", null),
    st("Which of these statements about the carbon cycle are correct? I. Photosynthesis removes carbon dioxide from the air. II. Respiration returns carbon dioxide to the air. III. Burning fossil fuels removes carbon dioxide from the air.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0,
      "I and II are correct. Burning fossil fuels adds carbon dioxide to the air, so III is false.", "Burning always releases carbon dioxide."),
    c("A single large tree supports thousands of insects, which feed hundreds of birds. The pyramid of numbers for this food chain is", "inverted at the base", "a normal upright pyramid", "a rectangle", "not possible to draw", "One producer feeding many consumers makes the base narrower than the next level, so the pyramid is inverted at the base. A pyramid of energy is never inverted.", "Numbers can be inverted. Energy cannot.", null),
    st("Which of these is NOT an example of parasitism?", ["A tapeworm in the intestine", "Mistletoe growing on a tree", "A lichen made of alga and fungus", "A tick feeding on a dog"], 2,
      "A lichen is a mutualism: the alga makes food and the fungus gives shelter and water. The others harm the host.", "Parasitism harms the host. Mutualism helps both partners."),
    { gen: function (R, S) { var m = R.pick([3, 4, 6, 8]), A = R.pick([200, 400, 500, 800]), est = m * A;
        return { q: "A student counts an average of " + m + " plants in each square metre quadrat. The field has an area of " + S.comma(A) + " m². Estimate the total number of plants in the field.", correct: S.comma(est), wrong: S.distract(S.comma(est), [S.comma(A / m), S.comma(m + A), S.comma(est / 2), S.comma(est * 2)]),
          explanation: "Plants in the field = mean per square metre × area = " + m + " × " + S.comma(A) + " = " + S.comma(est) + ".", steps: ["Mean number in 1 m² = " + m + ".", "The field has " + S.comma(A) + " m².", "Multiply: " + S.comma(est) + "."], trap: "Sampling works only if the quadrats are placed at random so that the mean is fair." }; } },
    c("The first organisms to colonise bare rock in a succession are called", "pioneer species", "climax species", "predators", "decomposers", "Lichens and mosses are typical pioneers. They break the rock and make soil for other plants.", "Pioneers come first. The climax community comes last."),
    { level: "uni", gen: function (R, S) { var M1 = R.pick([20, 40, 50]), R1 = R.pick([4, 5, 10]), k = R.pick([3, 4, 5]), C = R1 * k, N = M1 * k;
        return { q: "In a mark and recapture study, " + M1 + " fish are marked and released. A later catch of " + C + " fish contains " + R1 + " marked fish. Estimate the population.", correct: String(N), wrong: S.distract(String(N), [String(M1 + C - R1), String(M1 * R1 / C), String(C * R1 / M1), String(N + M1)]),
          explanation: "Population = (marked first) × (second catch) ÷ (marked in second catch) = " + M1 + " × " + C + " ÷ " + R1 + " = " + N + ".", steps: ["Proportion marked in the sample is " + R1 + "/" + C + ".", "Assume the same proportion in the whole population: " + M1 + " is that proportion of N.", "N = " + M1 + " × " + C + " ÷ " + R1 + " = " + N + "."], trap: "This is the Lincoln index. It assumes marked fish mix evenly and no births, deaths or movement." }; } },
    st("Fertiliser washed from farms into a lake causes algae to grow rapidly. Later, fish die. Which sequence explains this?", ["More nutrients, algal bloom, less light below, decomposers use oxygen, fish die", "More oxygen, algal bloom, fish grow faster", "Less nutrients, algae die, fish starve", "More light, more oxygen, fish die of heat"], 0,
      "Excess nutrients cause an algal bloom. The algae block light, plants below die, and decomposers use up the dissolved oxygen. This is eutrophication.", "Fish die from lack of oxygen, not from the fertiliser itself.", "uni")
  ];

  // ======================= CLASSIFICATION =======================
  Q.classification = [
    c("Which feature is found in all insects?", "Three pairs of legs", "Four pairs of legs", "A backbone", "Two pairs of antennae", "Insects have a body in three parts and three pairs of jointed legs. Spiders have four pairs.", "Spiders are arachnids, not insects. Count the legs.",
      [["A student counts eight legs on an animal. The animal is most likely", "a spider", "an ant", "a housefly", "a grasshopper", "Eight legs means an arachnid. Insects have six."]]),
    c("The correct order of classification from the largest group to the smallest is", "Kingdom, phylum, class, order, family, genus, species", "Species, genus, family, order, class, phylum, kingdom", "Kingdom, class, phylum, order, genus, family, species", "Phylum, kingdom, class, order, family, genus, species", "A memory line is: King Philip Came Over For Good Soup.", null),
    c("Which of these organisms belongs to the kingdom Fungi?", "Mushroom", "Spirogyra", "Amoeba", "Moss", "Mushrooms are fungi. They have cell walls of chitin and absorb food from other organisms. Spirogyra is an alga, Amoeba is a protist and moss is a plant.", "Fungi do not photosynthesise."),
    st("Which of these are features of arthropods? I. Jointed legs. II. An exoskeleton. III. A backbone.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0,
      "Arthropods have jointed legs and a hard exoskeleton. A backbone belongs to vertebrates.", "Backbone means vertebrate."),
    c("In the name Homo sapiens, the word sapiens is the", "species", "genus", "family", "order", "In a binomial name the first word is the genus and the second is the species.", "Genus first with a capital letter. Species second with a small letter."),
    st("Which of the following is NOT a mammal?", ["Bat", "Dolphin", "Shark", "Whale"], 2,
      "A shark is a fish. Bats, dolphins and whales are mammals, because they have hair and feed their young on milk.", "Living in water does not make an animal a fish."),
    c("Which feature is found in reptiles but not in amphibians?", "Dry, scaly skin and eggs with shells", "A larval stage in water", "Moist skin used for breathing", "Eggs without shells laid in water", "Reptiles have dry scaly skin and lay shelled eggs on land. Amphibians have moist skin and lay jelly coated eggs in water.", null,
      [["Which feature suggests that an animal is an amphibian?", "Moist skin and eggs laid in water", "Scales and a shelled egg", "Feathers", "Hair and milk", "Frogs and toads have moist skin and begin life in water."]]),
    c("A plant has leaves with parallel veins and seeds with one cotyledon. It is a", "monocotyledon", "dicotyledon", "fern", "moss", "Parallel venation and one seed leaf are features of monocots such as maize and grass. Dicots have net veins and two seed leaves.", "Parallel veins mean monocot.",
      [["Which plant has net veined leaves and two seed leaves?", "Bean", "Maize", "Rice", "Sugarcane", "Beans are dicots. Maize, rice and sugarcane are grasses and therefore monocots."]]),
    st("Viruses are not placed in any of the five kingdoms mainly because they", ["are not made of cells and cannot live on their own", "are too small to see", "cause disease", "have no DNA"], 0,
      "Viruses are acellular. They can reproduce only inside a host cell. The kingdoms are groups of cellular organisms.", "Size and disease are not the reason. Viruses have genetic material, either DNA or RNA.", "uni")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["biology"] = Q;
})();
