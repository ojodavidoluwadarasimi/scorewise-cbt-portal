// Biology content: cells, nutrition and digestion, genetics, ecology and classification.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["biology"] = {
  topics: [
    {
      id: "cells",
      title: "The cell and movement of substances",
      summary: "Cell parts and their jobs, plant and animal cells, diffusion and osmosis.",
      lesson: [
        { h: "Parts of a cell and what they do" },
        { table: { head: ["Part", "Job"], rows: [["Nucleus", "Controls the activities of the cell and holds the genetic material"], ["Cell membrane", "Controls what enters and leaves the cell"], ["Cytoplasm", "Where most chemical reactions take place"], ["Mitochondria", "Release energy from food by respiration"], ["Ribosomes", "Make proteins"], ["Chloroplasts", "Carry out photosynthesis (plant cells only)"], ["Cell wall", "Gives support and shape (plant cells only)"], ["Vacuole", "Stores water and dissolved substances"]] } },
        { p: "Plant cells have a cell wall, chloroplasts and a large vacuole. Animal cells do not have these. Both kinds of cell have a nucleus, a cell membrane, cytoplasm and mitochondria." },
        { h: "Diffusion and osmosis" },
        { p: "Diffusion is the movement of particles from a region where they are in high concentration to a region where they are in low concentration. It needs no energy from the cell. Osmosis is a special case: it is the movement of water from a dilute solution to a more concentrated solution through a semipermeable membrane." },
        { h: "What happens in different solutions" },
        { p: "A plant cell placed in pure water takes in water and becomes turgid, because the cell wall stops it from bursting. An animal cell such as a red blood cell has no cell wall, so in pure water it swells and may burst. In a very concentrated solution cells lose water and shrink." },
        { example: { q: "Why does a red blood cell burst in pure water?", steps: "Pure water is more dilute than the cell contents, so water enters by osmosis. The cell has no wall to resist the swelling.", a: "Water enters by osmosis and the cell has no cell wall." } },
        { tip: "For osmosis, say the direction clearly: water moves from the weaker solution to the stronger solution." }
      ],
      fastTips: [
        "Learn each organelle with one job. Recall questions repeat these pairs.",
        "Cell wall, chloroplast and large vacuole are the plant only structures.",
        "Water always moves toward the stronger solution in osmosis."
      ],
      questions: [
        { q: "What is the main function of the mitochondria in a cell?", options: ["Photosynthesis", "Making proteins", "Releasing energy by respiration", "Storing genetic information"], answer: 2, explanation: "Mitochondria are the site of respiration, where energy is released from food." },
        { q: "Which of these is found in plant cells but not in animal cells?", options: ["Nucleus", "Cell wall", "Cell membrane", "Cytoplasm"], answer: 1, explanation: "Plant cells have a cell wall. Animal cells have only a cell membrane." },
        { q: "Which part of the cell controls its activities?", options: ["Nucleus", "Vacuole", "Cell wall", "Ribosome"], answer: 0, explanation: "The nucleus contains the genetic material and controls the activities of the cell." },
        { q: "Osmosis is the movement of ______.", options: ["solute from low to high concentration through any membrane", "water from a concentrated solution to a dilute solution", "gases through a cell wall", "water from a dilute solution to a concentrated solution through a semipermeable membrane"], answer: 3, explanation: "Osmosis is the movement of water from a dilute solution to a more concentrated solution through a semipermeable membrane.", trap: "Water moves toward the more concentrated solution, not away from it." },
        { q: "A red blood cell is placed in pure water. What will happen to it?", options: ["It will shrink", "It will stay the same", "It will swell and may burst", "It will become flaccid"], answer: 2, explanation: "Water enters by osmosis. Red blood cells have no cell wall, so they may burst." },
        { q: "Which organelle makes proteins?", options: ["Chloroplast", "Ribosome", "Vacuole", "Mitochondrion"], answer: 1, explanation: "Ribosomes are the sites of protein synthesis." }
      ]
    },
    {
      id: "nutrition",
      title: "Nutrition and digestion",
      summary: "Food tests, digestive enzymes, bile, absorption and deficiency diseases.",
      lesson: [
        { h: "Food tests" },
        { table: { head: ["Food", "Test", "Positive result"], rows: [["Starch", "Iodine solution", "Turns blue black"], ["Reducing sugar", "Benedict's solution, heated", "Turns brick red"], ["Protein", "Biuret reagent", "Turns violet"], ["Fat", "Ethanol, then water", "A cloudy white mixture"]] } },
        { h: "Digestion" },
        { p: "Digestion breaks large food molecules into small soluble ones using enzymes. In the mouth, the enzyme amylase in saliva starts to break starch down into sugar. In the stomach, the enzyme pepsin digests protein, and it works best in acid. Bile is made in the liver and stored in the gall bladder. It does not contain enzymes, but it breaks fat into small droplets, which is called emulsification, so that lipase can digest the fat more quickly." },
        { p: "The small intestine finishes digestion and absorbs most of the digested food into the blood. Its inner wall has many finger like villi that give it a large surface area. The large intestine absorbs water." },
        { h: "Deficiency diseases" },
        { table: { head: ["Missing nutrient", "Disease"], rows: [["Vitamin C", "Scurvy"], ["Vitamin D", "Rickets"], ["Iron", "Anaemia"], ["Iodine", "Goitre"], ["Protein", "Kwashiorkor"]] } },
        { example: { q: "Which organ makes bile and what does bile do?", steps: "Bile is made in the liver and stored in the gall bladder. It breaks fat into small droplets.", a: "The liver makes bile, and bile emulsifies fats." } },
        { tip: "Match each enzyme to its food: amylase to starch, pepsin to protein and lipase to fat." }
      ],
      fastTips: [
        "Learn the four food tests with their colours. They are asked again and again.",
        "Bile has no enzymes. It only breaks fat into droplets.",
        "Most absorption happens in the small intestine, because of its villi."
      ],
      questions: [
        { q: "Which reagent turns blue black in the presence of starch?", options: ["Benedict's solution", "Iodine solution", "Biuret reagent", "Bromine water"], answer: 1, explanation: "Iodine solution changes from brown to blue black when starch is present." },
        { q: "A lack of vitamin C in the diet causes ______.", options: ["Rickets", "Scurvy", "Night blindness", "Beriberi"], answer: 1, explanation: "Scurvy is caused by a lack of vitamin C." },
        { q: "Where does most absorption of digested food take place?", options: ["The stomach", "The large intestine", "The small intestine", "The oesophagus"], answer: 2, explanation: "The small intestine has villi that give a large surface area for absorption." },
        { q: "What is the function of bile?", options: ["It digests protein", "It breaks fat into small droplets", "It digests starch", "It absorbs water"], answer: 1, explanation: "Bile emulsifies fats, which means it breaks them into small droplets so that lipase can work faster.", trap: "Bile does not digest anything because it contains no enzymes." },
        { q: "Which enzyme in saliva begins the digestion of starch?", options: ["Amylase", "Pepsin", "Lipase", "Trypsin"], answer: 0, explanation: "Salivary amylase starts to break starch down into sugar in the mouth." },
        { q: "A child whose diet is very low in protein may suffer from ______.", options: ["Scurvy", "Rickets", "Goitre", "Kwashiorkor"], answer: 3, explanation: "Kwashiorkor is caused by a severe shortage of protein." }
      ]
    },
    {
      id: "genetics",
      title: "Heredity and variation",
      summary: "Genes, alleles, crosses, sex determination and cell division.",
      lesson: [
        { h: "Key words" },
        { p: "A gene is a section of DNA that controls a characteristic. Different forms of a gene are called alleles. An allele can be dominant, which shows up when it is present, or recessive, which shows only when two copies are present. The genotype is the pair of alleles an organism has, such as Tt. The phenotype is the characteristic you can see, such as tall. An organism with two identical alleles is homozygous, and one with two different alleles is heterozygous." },
        { h: "Monohybrid crosses" },
        { p: "Draw a Punnett square for every cross. When two heterozygous parents, Tt and Tt, are crossed, the offspring are TT, Tt, Tt and tt. The genotype ratio is 1 : 2 : 1 and the phenotype ratio is 3 tall to 1 short. The chance of a tt offspring is 1 in 4." },
        { h: "Chromosomes and sex" },
        { p: "Human body cells have 46 chromosomes, which is 23 pairs. Gametes, the sperm and egg cells, have 23. Meiosis makes the gametes. It produces four cells with half the usual number of chromosomes. Mitosis makes two identical cells for growth and repair. Females have two X chromosomes, XX, and males have X and Y. Every egg carries an X, but a sperm carries either X or Y, so the father's sperm decides the sex of the baby." },
        { example: { q: "A pure breeding tall plant, TT, is crossed with a short plant, tt. What are the offspring?", steps: "The TT parent gives T and the tt parent gives t, so every offspring is Tt. T is dominant, so all of them are tall.", a: "All tall, and all heterozygous (Tt)" } },
        { tip: "Always write the gametes first, then fill the Punnett square. Do not try to find the ratio in your head." }
      ],
      fastTips: [
        "Draw the Punnett square every time. Never guess the ratio.",
        "Mitosis gives two identical cells, and meiosis gives four cells with half the chromosomes.",
        "The father decides the sex of the baby, because only males can pass on a Y chromosome."
      ],
      questions: [
        { q: "How many chromosomes are there in a normal human body cell?", options: ["23", "46", "44", "92"], answer: 1, explanation: "A human body cell has 23 pairs of chromosomes, which is 46 in all." },
        { q: "Two heterozygous tall plants, Tt and Tt, are crossed. What is the probability that an offspring is short (tt)?", options: ["1/2", "1/4", "3/4", "1"], answer: 1, explanation: "The Punnett square gives TT, Tt, Tt and tt. Only one of the four is tt, so the probability is 1/4.", steps: ["List the gametes: T or t from each parent.", "Combine them: TT, Tt, Tt and tt.", "One in four is tt, so the probability is 1/4."] },
        { q: "A homozygous tall plant, TT, is crossed with a short plant, tt. All the offspring will be ______.", options: ["tall and homozygous", "short", "tall and heterozygous", "half tall and half short"], answer: 2, explanation: "All the offspring are Tt. They are tall because T is dominant, and heterozygous because they carry T and t." },
        { q: "What determines the sex of a human baby?", options: ["The mother's X chromosome", "The father's sperm", "The mother's egg", "The size of the embryo"], answer: 1, explanation: "Every egg carries an X chromosome, but a sperm carries X or Y. So the sperm decides the sex." },
        { q: "What is the phenotype of an organism?", options: ["The genetic makeup of the organism", "A pair of identical alleles", "The shape of a chromosome", "The observable features of the organism"], answer: 3, explanation: "The phenotype is what can be seen, such as tall or short. The genotype is the genetic makeup." },
        { q: "What does meiosis produce?", options: ["Two identical body cells for growth", "Two cells with the full chromosome number", "Four cells, each with half the chromosome number", "One large cell"], answer: 2, explanation: "Meiosis makes the gametes. It gives four cells, each with half the usual number of chromosomes." }
      ]
    },
    {
      id: "ecology",
      title: "Ecology",
      summary: "Food chains, energy flow, feeding relationships and ecological factors.",
      lesson: [
        { h: "Food chains and energy" },
        { p: "Ecology is the study of how living things relate to each other and to their surroundings. A food chain shows who eats whom. It begins with a producer, which is a green plant that makes food by photosynthesis. The animal that eats the producer is the primary consumer, and the animal that eats it is the secondary consumer. Decomposers such as bacteria and fungi break down dead matter and return nutrients to the soil." },
        { p: "Energy comes from the sun and passes along the chain. At each step about 10% of the energy passes to the next level, and the rest is lost as heat, in movement and in waste. This is why food chains are short and why there are fewer animals at the top than producers at the bottom." },
        { h: "Living together" },
        { table: { head: ["Relationship", "Meaning", "Example"], rows: [["Mutualism", "Both partners benefit", "Nitrogen fixing bacteria in the roots of beans"], ["Parasitism", "One benefits and the other is harmed", "A tapeworm in the human intestine"], ["Commensalism", "One benefits and the other is not affected", "An orchid growing on a tree"], ["Predation", "One animal hunts and eats another", "A lion and a zebra"]] } },
        { h: "Ecological factors" },
        { p: "Abiotic factors are the non living parts of the environment, such as temperature, light, water and soil. Biotic factors are the living parts, such as predators, parasites and competitors." },
        { example: { q: "In the chain grass → grasshopper → toad → snake, name the primary consumer.", steps: "The producer is grass. The animal that eats the producer is the grasshopper.", a: "Grasshopper" } },
        { tip: "Remember the 10% rule. It explains many questions on energy and the number of organisms at each level." }
      ],
      fastTips: [
        "Producer first, then primary consumer, then secondary consumer. Number them from the plant.",
        "In parasitism one side is harmed, and in commensalism no one is harmed.",
        "Abiotic means non living, and biotic means living."
      ],
      questions: [
        { q: "In the food chain grass, grasshopper, toad, snake, which is the primary consumer?", options: ["Grass", "Grasshopper", "Toad", "Snake"], answer: 1, explanation: "The primary consumer is the first animal in the chain, which feeds directly on the producer. Here it is the grasshopper." },
        { q: "Which organisms break down dead plants and animals?", options: ["Producers", "Herbivores", "Decomposers", "Predators"], answer: 2, explanation: "Decomposers such as bacteria and fungi break down dead matter and return nutrients to the soil." },
        { q: "What is the relationship called when both organisms benefit?", options: ["Mutualism", "Parasitism", "Commensalism", "Predation"], answer: 0, explanation: "In mutualism both partners benefit. An example is nitrogen fixing bacteria living in the roots of beans." },
        { q: "A tapeworm lives in the intestine of a human and takes digested food. This relationship is called ______.", options: ["Mutualism", "Commensalism", "Parasitism", "Predation"], answer: 2, explanation: "The tapeworm benefits and the human is harmed, so this is parasitism.", trap: "In commensalism the other organism is not harmed. Here the human is harmed." },
        { q: "About what percentage of energy passes from one trophic level to the next?", options: ["90%", "50%", "1%", "10%"], answer: 3, explanation: "Roughly 10% of the energy is passed on. The rest is lost as heat or in waste." },
        { q: "Which of these is an abiotic factor?", options: ["Predators", "Temperature", "Parasites", "Decomposers"], answer: 1, explanation: "Abiotic factors are non living. Temperature is non living, and the other three are living things." }
      ]
    },
    {
      id: "classification",
      title: "Classification of living things",
      summary: "Kingdoms, animal groups, plant groups and scientific names.",
      lesson: [
        { h: "Why we classify" },
        { p: "Classification arranges living things into groups according to their features. This makes it easier to study them. The main groups are the kingdoms: Monera for bacteria, Protista for single celled organisms such as amoeba, Fungi for mushrooms and moulds, Plantae for plants, and Animalia for animals." },
        { h: "Animals" },
        { p: "Arthropods have jointed legs and a hard outer skeleton. Insects are arthropods with three body parts and six legs. Arachnids, such as spiders, have eight legs and two body parts. Vertebrates have a backbone and are divided into fish, amphibians, reptiles, birds and mammals. Mammals have hair and mammary glands, and they feed their young on milk." },
        { h: "Plants and names" },
        { p: "Flowering plants are divided into monocotyledons and dicotyledons. A monocotyledon has one seed leaf, or cotyledon, and parallel veins in its leaves, as in maize and grass. A dicotyledon has two cotyledons and a network of veins, as in beans and mango." },
        { p: "Scientists name each organism with two words, called the binomial system. The first word is the genus and starts with a capital letter. The second is the species and starts with a small letter. For humans, Homo sapiens, Homo is the genus and sapiens is the species." },
        { example: { q: "A spider has eight legs and two body parts. To which class does it belong?", steps: "Insects have six legs and three body parts. Eight legs and two body parts describe the arachnids.", a: "Arachnida" } },
        { tip: "Count the legs. Six legs means an insect and eight legs means an arachnid." }
      ],
      fastTips: [
        "Learn the five kingdoms with one example for each.",
        "Count legs for arthropods: six is an insect and eight is an arachnid.",
        "In a scientific name, the genus has a capital letter and the species has a small letter."
      ],
      questions: [
        { q: "How many legs does an adult insect have?", options: ["4", "6", "8", "10"], answer: 1, explanation: "Insects have six legs." },
        { q: "Which class of animals has hair and mammary glands?", options: ["Aves", "Reptilia", "Mammalia", "Amphibia"], answer: 2, explanation: "Mammals have hair and mammary glands that produce milk for their young." },
        { q: "A monocotyledonous plant has ______.", options: ["one cotyledon", "two cotyledons", "no cotyledon", "three cotyledons"], answer: 0, explanation: "Mono means one. A monocotyledon has one seed leaf, as in maize." },
        { q: "In the scientific name Homo sapiens, Homo is the ______.", options: ["species", "genus", "family", "order"], answer: 1, explanation: "The first word of a binomial name is the genus, and the second word is the species." },
        { q: "To which kingdom do mushrooms belong?", options: ["Plantae", "Protista", "Monera", "Fungi"], answer: 3, explanation: "Mushrooms are fungi. They do not make their own food by photosynthesis." },
        { q: "A spider has eight legs and two body parts. It belongs to the class ______.", options: ["Arachnida", "Insecta", "Crustacea", "Myriapoda"], answer: 0, explanation: "Arachnids have eight legs and two body parts. Insects have six legs and three body parts." }
      ]
    }
  ]
};
