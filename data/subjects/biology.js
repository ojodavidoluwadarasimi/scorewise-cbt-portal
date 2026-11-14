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
    },
    {
      "id": "living",
      "title": "Living things and levels of organisation",
      "summary": "Characteristics of living things, differences from non living things, and the levels of organisation from cell to organism.",
      "lesson": [
        {
          "h": "Characteristics of living things"
        },
        {
          "p": "A living organism shows certain features that a non living thing does not. Living things feed, respire, excrete, grow, reproduce, respond to stimuli and move. Remember the seven words MRS GREN with one extra: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion and Nutrition. Movement in plants is slow, as when a shoot bends toward light, while animals move the whole body from place to place. Sensitivity is the ability to detect and respond to a change in the surroundings, called a stimulus. Growth is a permanent increase in size, often with an increase in the number of cells."
        },
        {
          "table": {
            "head": [
              "Feature",
              "Living thing",
              "Non living thing"
            ],
            "rows": [
              [
                "Growth",
                "Grows from inside by adding new cells",
                "May grow only by adding material on the outside, as a crystal does"
              ],
              [
                "Respiration",
                "Releases energy from food",
                "No release of energy from food"
              ],
              [
                "Reproduction",
                "Makes new individuals of its kind",
                "Cannot reproduce"
              ],
              [
                "Response",
                "Reacts to stimuli",
                "Does not react by itself"
              ],
              [
                "Excretion",
                "Removes waste made inside the body",
                "No waste made by its own chemical reactions"
              ]
            ]
          }
        },
        {
          "h": "Levels of organisation"
        },
        {
          "p": "Living things are built in a definite order. A cell is the basic unit of life. Cells of the same kind that do the same job form a tissue, such as muscle tissue or xylem. Different tissues join to form an organ, such as the stomach, the heart or a leaf. Organs that work together form a system, such as the digestive system. All the systems together make up the organism. The order is therefore cell, tissue, organ, system and organism. Single celled organisms such as Amoeba are complete organisms, but they have no tissues, organs or systems."
        },
        {
          "example": {
            "q": "Arrange these in the correct order, starting from the smallest: organ, cell, organism, tissue, system.",
            "steps": "The smallest unit is the cell. Cells of one kind form a tissue. Tissues form an organ. Organs form a system. Systems form the organism.",
            "a": "Cell, tissue, organ, system, organism"
          }
        },
        {
          "h": "Cell theory"
        },
        {
          "p": "The cell theory says that all living things are made of one or more cells, that the cell is the basic unit of structure and function, and that new cells come only from cells that already exist. Viruses are an exception because they have no cell structure, and they show the features of life only inside a living host cell. Because of this some scientists place them between living and non living things."
        },
        {
          "tip": "A crystal growing in a solution looks like growth, but it only adds material on the outside. Real growth comes from inside the organism. This difference is a favourite exam question."
        }
      ],
      "fastTips": [
        "Learn the characteristics as MRS GREN: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition.",
        "The levels of organisation go cell, tissue, organ, system, organism.",
        "Viruses have no cells and they reproduce only inside a host cell."
      ],
      "questions": []
    },
    {
      "id": "mitosis",
      "title": "Cell division: mitosis and meiosis",
      "summary": "Chromosomes, the stages of mitosis, meiosis and the differences between the two kinds of division.",
      "lesson": [
        {
          "h": "Chromosomes and the cell cycle"
        },
        {
          "p": "The nucleus of every body cell contains chromosomes made of DNA and protein. The chromosomes carry the genes. Each species has a fixed number of chromosomes in its body cells, for example 46 in man and 20 in maize. They occur in pairs called homologous pairs, one chromosome of each pair coming from each parent. A cell with pairs of chromosomes is diploid (2n). A cell with a single set is haploid (n). Before a cell divides, the DNA copies itself, so each chromosome is made of two identical chromatids joined at the centromere."
        },
        {
          "h": "Mitosis"
        },
        {
          "p": "Mitosis is the division of a nucleus to give two nuclei with the same number of chromosomes as the parent cell. The cell then splits to give two identical daughter cells. It is the way an organism grows, repairs damaged tissue and replaces worn out cells. Asexual reproduction also depends on mitosis. The stages are prophase, when the chromosomes shorten and thicken and the nuclear membrane disappears, metaphase, when the chromosomes line up at the equator, anaphase, when the chromatids are pulled apart to opposite poles, and telophase, when new nuclear membranes form and the cytoplasm divides. A plant cell forms a new cell wall across the middle. An animal cell pinches in."
        },
        {
          "h": "Meiosis"
        },
        {
          "p": "Meiosis is the division that makes gametes. It takes place in the testes and ovaries of animals and in the anthers and ovules of flowering plants. A diploid cell divides twice and gives four cells, each with half the number of chromosomes, so they are haploid. In the first division, the homologous chromosomes pair up and exchange pieces in a process called crossing over, and then they separate. In the second division, the chromatids separate. Crossing over and the random way chromosomes separate produce variation. At fertilisation the two haploid gametes fuse and restore the diploid number."
        },
        {
          "table": {
            "head": [
              "Feature",
              "Mitosis",
              "Meiosis"
            ],
            "rows": [
              [
                "Where",
                "Body cells",
                "Reproductive organs"
              ],
              [
                "Number of divisions",
                "One",
                "Two"
              ],
              [
                "Cells produced",
                "Two",
                "Four"
              ],
              [
                "Chromosome number",
                "Same as the parent cell",
                "Half of the parent cell"
              ],
              [
                "Daughter cells",
                "Identical",
                "Different from one another"
              ],
              [
                "Purpose",
                "Growth, repair, asexual reproduction",
                "Making gametes"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "A human body cell has 46 chromosomes. How many chromosomes will be in each cell after meiosis, and after mitosis?",
            "steps": "Mitosis keeps the number the same, so each cell has 46. Meiosis halves the number, so each cell has 46 ÷ 2 = 23.",
            "a": "Mitosis gives 46 and meiosis gives 23"
          }
        },
        {
          "tip": "Count the cells. Mitosis gives two identical cells and meiosis gives four different cells with half the chromosomes."
        }
      ],
      "fastTips": [
        "Mitosis gives two identical cells for growth and repair. Meiosis gives four cells with half the chromosomes.",
        "The stages of mitosis in order are prophase, metaphase, anaphase and telophase.",
        "Crossing over happens in meiosis and it produces variation."
      ],
      "questions": []
    },
    {
      "id": "hormones",
      "title": "Hormones in animals and plants",
      "summary": "Endocrine glands and their hormones, and the plant hormones auxin, gibberellin, cytokinin and ethylene.",
      "lesson": [
        {
          "h": "Animal hormones"
        },
        {
          "p": "A hormone is a chemical substance made by an endocrine gland and carried by the blood to a target organ, where it changes the way the organ works. Endocrine glands have no ducts, so they pour their hormones straight into the blood. Hormonal control is slower than nervous control, but its effects last longer."
        },
        {
          "table": {
            "head": [
              "Gland",
              "Position",
              "Hormone and function"
            ],
            "rows": [
              [
                "Pituitary",
                "Under the brain",
                "Growth hormone, and hormones that control other glands, so it is called the master gland. ADH controls water reabsorption in the kidney"
              ],
              [
                "Thyroid",
                "Neck",
                "Thyroxine controls the rate of metabolism and growth"
              ],
              [
                "Parathyroid",
                "Behind the thyroid",
                "Parathormone controls the level of calcium in the blood"
              ],
              [
                "Adrenal",
                "On top of each kidney",
                "Adrenaline prepares the body for fight or flight"
              ],
              [
                "Pancreas",
                "Below the stomach",
                "Insulin lowers blood sugar and glucagon raises it"
              ],
              [
                "Ovary",
                "Female pelvis",
                "Oestrogen and progesterone control female features and pregnancy"
              ],
              [
                "Testis",
                "Scrotum",
                "Testosterone controls male features"
              ]
            ]
          }
        },
        {
          "p": "Too little thyroxine causes goitre or a slow metabolism, and too little insulin causes diabetes mellitus. Too little growth hormone in a child causes dwarfism."
        },
        {
          "h": "Plant hormones"
        },
        {
          "p": "Plants make hormones called phytohormones. Auxins are made in the tips of shoots and roots. They make cells elongate, so they cause growth toward light and gravity, and they prevent the fall of leaves. Gibberellins make stems grow longer and help seeds to germinate. Cytokinins make cells divide and delay ageing in leaves. Ethylene is a gas that makes fruits ripen and causes leaves to fall, which is called abscission."
        },
        {
          "example": {
            "q": "A farmer wants green mangoes to ripen quickly. Which plant hormone helps?",
            "steps": "Ethylene is the gas that promotes the ripening of fruits.",
            "a": "Ethylene"
          }
        },
        {
          "tip": "Match each gland to its hormone. Pancreas gives insulin, thyroid gives thyroxine and adrenal gives adrenaline."
        }
      ],
      "fastTips": [
        "Pituitary is the master gland. Thyroid makes thyroxine and adrenal makes adrenaline.",
        "Insulin lowers blood sugar and its shortage causes diabetes.",
        "Auxin controls growth toward light and ethylene ripens fruits."
      ],
      "questions": []
    },
    {
      "id": "homeostasis",
      "title": "Homeostasis: temperature, water and salt",
      "summary": "Control of body temperature, blood sugar, and water and salt balance in the body.",
      "lesson": [
        {
          "h": "What homeostasis means"
        },
        {
          "p": "Homeostasis is the keeping of the internal conditions of the body steady, even when the surroundings change. The conditions include body temperature, blood sugar, water and salts. It works by negative feedback: when a condition moves away from its normal level, the body acts to bring it back. A sensor detects the change, the brain or a gland acts as the control centre, and an organ such as the skin or kidney responds."
        },
        {
          "h": "Control of body temperature"
        },
        {
          "p": "Man is a warm blooded animal and keeps a temperature of about 37 °C. The control centre is the hypothalamus in the brain. When the body is too hot, the blood vessels in the skin widen, which is called vasodilation, so more heat is lost. The sweat glands release sweat and its evaporation cools the skin. When the body is too cold, the blood vessels narrow, called vasoconstriction, sweating stops, the hairs stand up to trap air and the muscles shiver to release heat. A cold blooded animal such as a lizard has a temperature that changes with the surroundings, so it basks in the sun to warm up."
        },
        {
          "h": "Water and salt balance"
        },
        {
          "p": "The kidneys control the water and salt content of the blood. When the blood is too concentrated, for example after sweating or after eating salty food, the pituitary gland releases more of the hormone ADH. This makes the kidney reabsorb more water, so a small amount of concentrated urine is produced. When the body has too much water, less ADH is released and a large amount of dilute urine is produced. Blood sugar is also controlled: insulin from the pancreas lowers it, and glucagon raises it by turning glycogen in the liver into glucose."
        },
        {
          "table": {
            "head": [
              "Condition",
              "Response of the body"
            ],
            "rows": [
              [
                "Too hot",
                "Vasodilation, sweating, hairs lie flat"
              ],
              [
                "Too cold",
                "Vasoconstriction, shivering, hairs stand up"
              ],
              [
                "Too little water",
                "More ADH and small amount of concentrated urine"
              ],
              [
                "Too much water",
                "Less ADH and large amount of dilute urine"
              ],
              [
                "High blood sugar",
                "Insulin is released"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "After a long run in the sun, a boy produces only a small volume of dark urine. Explain.",
            "steps": "He lost water in sweat, so the blood became more concentrated. More ADH was released and the kidney reabsorbed more water, leaving a small amount of concentrated urine.",
            "a": "More ADH makes the kidney reabsorb more water"
          }
        },
        {
          "tip": "In temperature control remember dilation and cooling go together, and constriction and warming go together."
        }
      ],
      "fastTips": [
        "Homeostasis keeps the internal conditions steady by negative feedback.",
        "Hot body: vasodilation and sweating. Cold body: vasoconstriction and shivering.",
        "ADH makes the kidney reabsorb water and so gives a small amount of concentrated urine."
      ],
      "questions": []
    },
    {
      "id": "nervous",
      "title": "The nervous system and reflex action",
      "summary": "The central and peripheral nervous systems, the neurone, the nerve impulse, reflex arcs and conditioned reflexes.",
      "lesson": [
        {
          "h": "Parts of the nervous system"
        },
        {
          "p": "The nervous system has two parts. The central nervous system is the brain and the spinal cord. The peripheral nervous system is made of the nerves that join the central system to all parts of the body. The brain has three main parts: the cerebrum, which controls thinking, memory and voluntary action, the cerebellum, which controls balance and the coordination of muscles, and the medulla oblongata, which controls involuntary activities such as breathing and heartbeat. The spinal cord passes messages between the brain and the body and controls simple reflexes."
        },
        {
          "h": "The neurone and the impulse"
        },
        {
          "p": "A nerve cell is called a neurone. It has a cell body with the nucleus, branching dendrites that receive impulses and a long axon that carries impulses away. A sensory neurone carries impulses from a receptor to the central nervous system. A motor neurone carries impulses from the central nervous system to an effector, which is a muscle or a gland. A relay neurone connects the two inside the spinal cord. The gap between two neurones is a synapse, and an impulse crosses it by means of a chemical."
        },
        {
          "h": "Reflex action"
        },
        {
          "p": "A reflex action is a quick, automatic response to a stimulus that does not need thought. Examples are blinking when an object comes toward the eye, the knee jerk, and withdrawing the hand from a hot object. The path is called the reflex arc: stimulus, receptor, sensory neurone, relay neurone in the spinal cord, motor neurone, effector and response. A voluntary action, such as writing, starts in the cerebrum and is under conscious control. A conditioned reflex is a response learned by experience, such as salivation when a person smells food being cooked, or riding a bicycle."
        },
        {
          "table": {
            "head": [
              "Feature",
              "Reflex action",
              "Voluntary action"
            ],
            "rows": [
              [
                "Control",
                "Spinal cord or lower brain",
                "Cerebrum"
              ],
              [
                "Thought",
                "Not needed",
                "Needed"
              ],
              [
                "Speed",
                "Very fast",
                "Slower"
              ],
              [
                "Example",
                "Blinking",
                "Writing"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "Arrange in order the parts of a reflex arc when a finger touches a hot pan: effector, receptor, motor neurone, sensory neurone, relay neurone.",
            "steps": "The receptor in the skin detects the heat. The sensory neurone carries the impulse to the spinal cord. The relay neurone passes it on. The motor neurone carries it to the effector, the muscle, which pulls the hand away.",
            "a": "Receptor, sensory neurone, relay neurone, motor neurone, effector"
          }
        },
        {
          "tip": "A reflex goes through the spinal cord and not through the cerebrum. That is why it is faster than a voluntary action."
        }
      ],
      "fastTips": [
        "The central nervous system is the brain and spinal cord.",
        "The reflex arc is receptor, sensory neurone, relay neurone, motor neurone and effector.",
        "Cerebrum is for thinking, cerebellum for balance and medulla for breathing and heartbeat."
      ],
      "questions": []
    },
    {
      "id": "senses",
      "title": "Sense organs: skin, nose, tongue, eye and ear",
      "summary": "The structure and functions of the five sense organs and the common defects of the eye.",
      "lesson": [
        {
          "h": "Skin, nose and tongue"
        },
        {
          "p": "The skin is the organ of touch, pressure, pain and temperature. It also protects the body, helps to regulate temperature and excretes some waste in sweat. The nose detects smell. Special cells in the roof of the nasal cavity are sensitive to chemicals in the air that dissolve in the moist lining. The tongue detects taste. Its taste buds respond to sweet, salty, sour and bitter substances, and they work only when the food is dissolved in saliva. Sweet is detected mainly at the tip, salty and sour at the sides and bitter at the back."
        },
        {
          "h": "The eye"
        },
        {
          "p": "Light enters the eye through the cornea, which does most of the bending of light, then passes through the pupil, the opening in the iris. The iris controls the size of the pupil: in bright light the pupil becomes smaller, and in dim light it becomes larger. The lens focuses the light on the retina, which contains the light sensitive cells. Rods work in dim light and see black and white. Cones work in bright light and see colour. The optic nerve carries the impulse to the brain. The lens changes shape to focus, which is called accommodation. The ciliary muscle makes the lens thicker to see near objects and thinner to see distant objects."
        },
        {
          "table": {
            "head": [
              "Defect",
              "Cause",
              "Correction"
            ],
            "rows": [
              [
                "Short sight",
                "Eyeball too long, so distant objects focus in front of the retina",
                "Concave (diverging) lens"
              ],
              [
                "Long sight",
                "Eyeball too short, so near objects focus behind the retina",
                "Convex (converging) lens"
              ],
              [
                "Colour blindness",
                "Faulty cones, an inherited condition",
                "No simple correction"
              ]
            ]
          }
        },
        {
          "h": "The ear"
        },
        {
          "p": "The ear detects sound and also helps with balance. Sound waves pass through the outer ear and make the eardrum vibrate. Three small bones in the middle ear, the hammer, anvil and stirrup, pass and increase the vibration to the cochlea in the inner ear, where sensory cells send impulses along the auditory nerve to the brain. The semicircular canals in the inner ear detect movement of the head and help balance. The Eustachian tube joins the middle ear to the throat and equalises the air pressure on the two sides of the eardrum."
        },
        {
          "example": {
            "q": "A boy cannot see the board clearly but reads his book without difficulty. What is the defect and how is it corrected?",
            "steps": "He sees near objects clearly and far objects badly, so he is short sighted. A concave lens spreads the light a little so that it focuses on the retina.",
            "a": "Short sight, corrected with a concave lens"
          }
        },
        {
          "tip": "Rods are for dim light and cones are for colour. Short sight is cured with a concave lens."
        }
      ],
      "fastTips": [
        "The iris makes the pupil smaller in bright light and larger in dim light.",
        "Short sight is corrected with a concave lens and long sight with a convex lens.",
        "The ear bones are the hammer, anvil and stirrup. The cochlea changes vibration into impulses."
      ],
      "questions": []
    },
    {
      "id": "biotech",
      "title": "Biotechnology",
      "summary": "The meaning of biotechnology and its uses in agriculture, medicine, industry and food production.",
      "lesson": [
        {
          "h": "What biotechnology is"
        },
        {
          "p": "Biotechnology is the use of living organisms, or their parts and products, to make useful substances or to improve plants, animals and the environment. People have practised it for thousands of years when they made bread, wine, cheese and yoghurt with the help of yeast and bacteria. Modern biotechnology goes further, using genetic engineering to change the genes of an organism."
        },
        {
          "h": "Uses in food and industry"
        },
        {
          "p": "Yeast is used for baking bread, because the carbon dioxide it releases makes the dough rise, and for brewing, because it ferments sugar to alcohol. Lactic acid bacteria change milk to yoghurt and cheese. Fungi and bacteria are used to produce vinegar, enzymes, organic acids and biogas. Biogas is a mixture of gases rich in methane made by bacteria acting on animal dung and plant waste in the absence of oxygen. Bacteria are also used to clean up oil spills and to treat sewage."
        },
        {
          "h": "Uses in medicine and agriculture"
        },
        {
          "p": "In medicine, antibiotics such as penicillin are produced from fungi and bacteria. Human insulin is made by bacteria into which the human insulin gene has been placed, and the same method is used for interferon and vaccines. Gene therapy tries to correct a faulty gene in a patient. In agriculture, genetically modified crops can resist pests, drought or herbicides, give higher yield and carry more nutrients. Tissue culture grows many identical plants from a small piece of tissue and is used for bananas, oil palm and yam. Biofertilisers and biological pest control also belong to biotechnology."
        },
        {
          "table": {
            "head": [
              "Area",
              "Example"
            ],
            "rows": [
              [
                "Food",
                "Bread, yoghurt, cheese, fermented drinks"
              ],
              [
                "Medicine",
                "Insulin, interferon, vaccines, antibiotics"
              ],
              [
                "Agriculture",
                "Genetically modified crops, tissue culture, biofertilisers"
              ],
              [
                "Industry and environment",
                "Biogas, enzymes, treating sewage and oil spills"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "Name the gas that makes dough rise when yeast is added, and name the process that produces it.",
            "steps": "Yeast breaks down sugar in dough by fermentation, a type of anaerobic respiration, and releases carbon dioxide. The gas forms bubbles that make the dough rise.",
            "a": "Carbon dioxide, produced by fermentation"
          }
        },
        {
          "tip": "When a question mentions insulin made by bacteria, the answer is genetic engineering, also called recombinant DNA technology."
        }
      ],
      "fastTips": [
        "Biotechnology uses living organisms to make useful products.",
        "Yeast gives bread and alcohol. Bacteria give yoghurt, insulin and biogas.",
        "Genetically modified crops and tissue culture are examples in agriculture."
      ],
      "questions": []
    },
    {
      "id": "evidence",
      "title": "Evidence of organic evolution",
      "summary": "Fossil records, comparative anatomy, physiology, embryology, genetic studies and mutation.",
      "lesson": [
        {
          "h": "What evolution means"
        },
        {
          "p": "Organic evolution is the gradual change of living organisms over a very long time, so that new kinds of organisms arise from older ones. It is the sum total of adaptive changes that has given the great diversity of life. The proof does not come from one source. Several lines of evidence agree with each other."
        },
        {
          "h": "Fossil records"
        },
        {
          "p": "A fossil is the preserved remains or impressions of an organism that lived in the past. Fossils are found in sedimentary rocks. The deeper layers are older. The fossils show a sequence in which simple organisms appear in the oldest rocks and complex ones in younger rocks. Some fossils show a link between two groups. Archaeopteryx had feathers like a bird but also teeth, claws and a long bony tail like a reptile, so it links reptiles and birds. The fossil history of the horse shows a gradual increase in size and in the length of the legs."
        },
        {
          "h": "Comparative anatomy, physiology and embryology"
        },
        {
          "p": "Homologous structures have the same basic plan and origin but different functions. The forelimb of man, the wing of a bat, the flipper of a whale and the leg of a horse all have the same bones, the humerus, radius, ulna and the bones of the hand, and this suggests that these animals come from a common ancestor. Analogous structures have the same function but a different origin, such as the wing of an insect and the wing of a bird. They do not show a close relationship. Vestigial organs are small structures that no longer have a clear use, such as the appendix in man. Physiological evidence includes the similarity of the blood proteins, hormones and enzymes of closely related animals. Embryology shows that the embryos of fish, reptiles, birds and mammals look alike in their early stages, and all of them have gill slits at one stage."
        },
        {
          "table": {
            "head": [
              "Evidence",
              "Example"
            ],
            "rows": [
              [
                "Fossil record",
                "Archaeopteryx, the horse series"
              ],
              [
                "Homologous structures",
                "Forelimbs of man, bat and whale"
              ],
              [
                "Vestigial organs",
                "Appendix in man"
              ],
              [
                "Embryology",
                "Gill slits in all vertebrate embryos"
              ],
              [
                "Genetic studies",
                "Similar DNA sequences in related species"
              ]
            ]
          }
        },
        {
          "h": "Genetic studies and mutation"
        },
        {
          "p": "The DNA and proteins of closely related species are more alike than those of distant species. Man and the chimpanzee share most of their DNA. A mutation is a sudden change in a gene or chromosome. It is the source of new alleles. Most mutations are harmful, but a few give an advantage in a particular environment and are passed on, so mutation provides the raw material on which natural selection works."
        },
        {
          "example": {
            "q": "The wing of a bat and the arm of a man have similar bones. What kind of structures are they, and what does this suggest?",
            "steps": "The bones have the same basic plan in structures with different uses, so they are homologous structures. This suggests that bats and man came from a common ancestor.",
            "a": "Homologous structures, which suggest a common ancestor"
          }
        },
        {
          "tip": "Same structure and different function means homologous. Same function and different structure means analogous."
        }
      ],
      "fastTips": [
        "Homologous structures have the same origin. Analogous structures have the same function.",
        "Archaeopteryx is the link between reptiles and birds.",
        "Mutation is the source of new variation."
      ],
      "questions": []
    },
    {
      "id": "theories",
      "title": "Theories of evolution",
      "summary": "Lamarck's theory, Darwin's theory of natural selection and the modern view of evolution.",
      "lesson": [
        {
          "h": "Lamarck's theory"
        },
        {
          "p": "Jean Baptiste Lamarck proposed the first well known theory of evolution. He said that an organ that is used often becomes bigger and stronger, and one that is not used becomes smaller and finally disappears. This is the law of use and disuse. He also said that the changes that an organism gains in its lifetime, called acquired characters, are passed on to its offspring. His example was the giraffe. He said that the ancestors of the giraffe stretched their necks to reach leaves on tall trees, and each generation passed the longer neck to its young. Experiments showed that acquired characters are not inherited. For example, when the tails of mice were cut off for many generations, the young still had tails. Lamarck's idea is therefore rejected, but he was right that organisms change over time."
        },
        {
          "h": "Darwin's theory of natural selection"
        },
        {
          "p": "Charles Darwin and Alfred Wallace explained evolution by natural selection. The ideas can be listed in order. First, organisms produce more offspring than can survive. Second, there is a struggle for existence, because food, space and mates are limited. Third, the members of a species show variation. Fourth, the individuals with features that suit the environment survive and breed. This is the survival of the fittest. Fifth, they pass the useful features to their offspring, so over many generations the population changes and a new species may form. In the giraffe, those with slightly longer necks reached more food, lived longer and had more young."
        },
        {
          "table": {
            "head": [
              "Point",
              "Lamarck",
              "Darwin"
            ],
            "rows": [
              [
                "Cause of change",
                "Use and disuse of organs",
                "Natural selection"
              ],
              [
                "Variation",
                "Not stressed",
                "Natural variation exists in a population"
              ],
              [
                "Acquired characters",
                "Passed on",
                "Not passed on"
              ],
              [
                "Giraffe",
                "Neck stretched and became longer",
                "Long necked giraffes survived and bred"
              ]
            ]
          }
        },
        {
          "h": "The modern view"
        },
        {
          "p": "Today the theory is combined with genetics. The variation comes from mutation and from the mixing of genes at meiosis and fertilisation. Natural selection acts on this variation. A good example is the peppered moth in industrial areas. When trees were darkened by soot, the dark moths were hidden from birds and survived, so their number increased. Another example is the resistance of bacteria to antibiotics and of mosquitoes to insecticides."
        },
        {
          "example": {
            "q": "Explain how insects become resistant to an insecticide, according to Darwin.",
            "steps": "In a large population a few insects are naturally resistant because of a mutation. The insecticide kills the others. The resistant insects survive, breed and pass the resistance on, so the population becomes resistant.",
            "a": "By natural selection of resistant individuals"
          }
        },
        {
          "tip": "If the answer says the character was acquired in the lifetime and passed on, it is Lamarck. If it says selection of the fittest, it is Darwin."
        }
      ],
      "fastTips": [
        "Lamarck: use and disuse and inheritance of acquired characters. This is not accepted.",
        "Darwin: variation, struggle for existence, survival of the fittest.",
        "Acquired characters are not inherited."
      ],
      "questions": []
    },
    {
      "id": "animalia",
      "title": "Animalia: invertebrates and vertebrates",
      "summary": "The groups of invertebrates and vertebrates, the features of insects, and the importance of animals.",
      "lesson": [
        {
          "h": "Invertebrates"
        },
        {
          "p": "Animals without a backbone are invertebrates. They are arranged by increasing complexity. Porifera, the sponges, have pores and no organs. Coelenterata, such as Hydra and the jellyfish, have a body with two layers of cells and stinging cells. Platyhelminthes are flatworms such as the tapeworm and liver fluke. Nematoda are roundworms such as the hookworm. Annelida are segmented worms such as the earthworm and leech. Mollusca have a soft body and often a shell, as in the snail and the oyster. Arthropoda have jointed legs and a hard exoskeleton of chitin. Echinodermata, such as the starfish, have spiny skins."
        },
        {
          "h": "Arthropods"
        },
        {
          "table": {
            "head": [
              "Class",
              "Body parts",
              "Legs and other features",
              "Example"
            ],
            "rows": [
              [
                "Insecta",
                "Head, thorax, abdomen",
                "Six legs, one pair of antennae, usually wings",
                "Grasshopper, housefly, butterfly"
              ],
              [
                "Arachnida",
                "Two parts: head and thorax joined, and abdomen",
                "Eight legs, no antennae",
                "Spider, scorpion, tick"
              ],
              [
                "Crustacea",
                "Two or more body parts",
                "Five or more pairs of legs, two pairs of antennae",
                "Crab, prawn, lobster"
              ],
              [
                "Myriapoda",
                "Head and long body",
                "Many legs, one or two pairs on each segment",
                "Centipede, millipede"
              ]
            ]
          }
        },
        {
          "p": "Insects are the largest group of animals. Some are harmful. Mosquitoes carry malaria, tsetse flies carry sleeping sickness, locusts destroy crops and weevils damage stored grains. Others are useful. Bees make honey and wax and pollinate crops, the silkworm gives silk, and ladybirds eat pests. Termites and ants also improve the soil."
        },
        {
          "h": "Vertebrates"
        },
        {
          "p": "Vertebrates have a backbone and are arranged in five classes. Fishes live in water, breathe with gills and have scales. Amphibians have a moist skin and lay eggs in water, and the young breathe with gills and the adults with lungs and skin. Reptiles have dry scaly skins and lay eggs with leathery shells on land. Birds have feathers and wings, and lay eggs with hard shells. Mammals have hair and mammary glands and most give birth to live young. Man is a mammal. Vertebrates show an advance in the brain and the body temperature control. Birds and mammals are warm blooded."
        },
        {
          "example": {
            "q": "An animal has six legs, three body parts and one pair of antennae. To which class does it belong, and how can such animals be useful to man?",
            "steps": "Six legs, three body parts and antennae are the features of Insecta. Insects pollinate crops and some, like bees, give honey. Others carry disease.",
            "a": "Insecta. They pollinate crops and some give honey or silk."
          }
        },
        {
          "tip": "Count legs and body parts. Six legs and three parts is an insect. Eight legs and two parts is an arachnid."
        }
      ],
      "fastTips": [
        "Insects have six legs, three body parts and antennae. Arachnids have eight legs.",
        "Vertebrate classes: fishes, amphibians, reptiles, birds and mammals.",
        "Birds and mammals are warm blooded."
      ],
      "questions": []
    },
    {
      "id": "microbes",
      "title": "Monera, Protista and Fungi",
      "summary": "Bacteria and blue green algae, Amoeba, Paramecium and Euglena, mushrooms and Rhizopus, and their importance.",
      "lesson": [
        {
          "h": "Monera"
        },
        {
          "p": "Monera are prokaryotes. A prokaryote has no true nucleus and no membrane bound organelles. The kingdom includes bacteria and the blue green algae, also called cyanobacteria. Bacteria are very small and may be spherical (cocci), rod shaped (bacilli) or spiral. They reproduce by binary fission. Many bacteria are decomposers, some cause diseases such as cholera and tuberculosis, and some fix nitrogen. Blue green algae such as Nostoc contain chlorophyll and make food by photosynthesis. Some fix nitrogen, and they often form a green scum on ponds."
        },
        {
          "h": "Protista"
        },
        {
          "p": "Protista are mostly single celled organisms with a true nucleus. Amoeba lives in fresh water and moves by pseudopodia, which also trap food. It has a contractile vacuole that removes excess water. It reproduces by binary fission. Paramecium has a fixed shape and is covered with tiny hairs called cilia, which it uses to swim and to sweep food into its gullet. Euglena has a flagellum for movement and chloroplasts for photosynthesis. It also takes in food from the water in the dark, so it has features of both plants and animals. Some protozoans cause disease. Plasmodium causes malaria and Trypanosoma causes sleeping sickness."
        },
        {
          "table": {
            "head": [
              "Organism",
              "Movement",
              "Nutrition"
            ],
            "rows": [
              [
                "Amoeba",
                "Pseudopodia",
                "Holozoic, takes in food by engulfing it"
              ],
              [
                "Paramecium",
                "Cilia",
                "Holozoic, through the gullet"
              ],
              [
                "Euglena",
                "Flagellum",
                "Photosynthesis in light, and feeding from the water in the dark"
              ]
            ]
          }
        },
        {
          "h": "Fungi"
        },
        {
          "p": "Fungi have a body made of threads called hyphae, which form a mycelium. They have no chlorophyll, so they cannot make their own food, and their cell walls contain chitin. Rhizopus is the bread mould. It lives on bread and feeds saprophytically, which means it absorbs food from dead matter. It has rhizoids that anchor it and absorb food, upright hyphae with sporangia, and it reproduces by spores. The mushroom is a fungus with an umbrella shaped fruiting body. Some mushrooms are edible and some are poisonous. Yeast is a single celled fungus used in baking and brewing. Fungi are used to make antibiotics, but others cause diseases such as ringworm and spoil food and leather."
        },
        {
          "example": {
            "q": "Name the organism with cilia for movement, and the one with a flagellum and chloroplasts.",
            "steps": "Paramecium moves with cilia. Euglena has a flagellum and chloroplasts, so it can make food by photosynthesis.",
            "a": "Paramecium and Euglena"
          }
        },
        {
          "tip": "Bacteria and blue green algae have no true nucleus. Amoeba, Paramecium, Euglena and fungi have one."
        }
      ],
      "fastTips": [
        "Monera have no true nucleus: bacteria and blue green algae.",
        "Amoeba moves by pseudopodia, Paramecium by cilia and Euglena by a flagellum.",
        "Fungi have hyphae and chitin walls and absorb food from dead matter."
      ],
      "questions": []
    },
    {
      "id": "plantae",
      "title": "Plantae: the plant groups",
      "summary": "Thallophyta, Bryophyta, Pteridophyta and Spermatophyta, and the trend from water to land.",
      "lesson": [
        {
          "h": "The main plant groups"
        },
        {
          "p": "Plants are placed in groups according to their body structure and the way they reproduce. The groups show a gradual change from life in water to life on land. The simplest plants have no roots, stems or leaves, while the most advanced have true roots, stems, leaves, vascular tissue and seeds."
        },
        {
          "table": {
            "head": [
              "Group",
              "Features",
              "Examples"
            ],
            "rows": [
              [
                "Thallophyta",
                "Body is a thallus with no true root, stem or leaf, and no vascular tissue. Live in water or damp places",
                "Spirogyra, seaweeds, Chlamydomonas"
              ],
              [
                "Bryophyta",
                "Small plants with no true roots, using rhizoids. No vascular tissue. Need water for fertilisation",
                "Mosses, liverworts"
              ],
              [
                "Pteridophyta",
                "True roots, stems and leaves, with xylem and phloem. Reproduce by spores, no seeds",
                "Ferns"
              ],
              [
                "Spermatophyta",
                "Vascular tissue and reproduction by seeds. Divided into Gymnospermae and Angiospermae",
                "Pine, cycads, maize, beans"
              ]
            ]
          }
        },
        {
          "h": "Gymnosperms and angiosperms"
        },
        {
          "p": "Gymnospermae are seed plants whose seeds are not enclosed in fruits. They are naked and are carried on cones. Examples are pine and cycad. Angiospermae are the flowering plants, whose seeds are enclosed in a fruit that grows from the ovary. They are divided into monocotyledons, with one seed leaf, parallel veins and fibrous roots, as in maize, and dicotyledons, with two seed leaves, a network of veins and a tap root, as in beans."
        },
        {
          "h": "Life cycles and classification by life span"
        },
        {
          "p": "Mosses and ferns show alternation of generations. The mature fern plant produces spores and the spores grow into a small flat prothallus, which makes the gametes. Water is needed for the male gamete to swim to the female gamete. Seed plants do not need water for fertilisation, because the pollen tube carries the male nucleus. This is one reason why seed plants are better suited to life on land. Flowering plants are also classified by their life span. Annuals complete their life cycle in one season, as in maize and beans. Biennials take two seasons, as in carrot and cabbage, and flower in the second. Perennials live for many years, as in mango and oil palm."
        },
        {
          "example": {
            "q": "A plant has true roots, stems and leaves and reproduces by spores. In which group is it placed?",
            "steps": "It has vascular tissue and true organs, but it has no seeds and reproduces by spores. This is a fern, which belongs to the Pteridophyta.",
            "a": "Pteridophyta"
          }
        },
        {
          "tip": "Remember the order from simple to advanced: Thallophyta, Bryophyta, Pteridophyta, Spermatophyta."
        }
      ],
      "fastTips": [
        "Order of advancement: thallophytes, bryophytes, pteridophytes, spermatophytes.",
        "Ferns have spores and no seeds. Gymnosperms have naked seeds.",
        "Annuals live one season, biennials two seasons and perennials many years."
      ],
      "questions": []
    },
    {
      "id": "excretion",
      "title": "Excretion in animals and plants",
      "summary": "The kidney, lungs and skin, excretory structures of simple organisms and the excretory products of plants.",
      "lesson": [
        {
          "h": "Excretion in man"
        },
        {
          "p": "Excretion is the removal of the waste products of metabolism from the body. It is different from egestion, which is the removal of undigested food. The kidneys excrete urea, water and salts in the urine. The lungs excrete carbon dioxide and water vapour. The skin excretes water, salts and a little urea in the sweat. The liver breaks down amino acids to make urea and also breaks down old red blood cells to make bile pigments."
        },
        {
          "h": "The kidney"
        },
        {
          "p": "The kidneys are two bean shaped organs at the back of the abdomen. Blood enters through the renal artery and leaves by the renal vein. Each kidney has about a million tubules called nephrons. At the start of the nephron is a cup called the Bowman's capsule, which holds a knot of capillaries called the glomerulus. Under high pressure, water, glucose, salts and urea are filtered from the blood into the capsule. This is ultrafiltration. As the filtrate moves along the tubule, all the glucose, most of the water and the useful salts are taken back into the blood by reabsorption. What remains is urine. It contains urea, excess salts and water. The urine flows to the pelvis, through the ureter to the bladder, and out of the body through the urethra. The kidney also controls the water balance, which is called osmoregulation, under the control of ADH."
        },
        {
          "table": {
            "head": [
              "Organ",
              "Excretory products"
            ],
            "rows": [
              [
                "Kidney",
                "Urea, excess water and salts"
              ],
              [
                "Lungs",
                "Carbon dioxide and water vapour"
              ],
              [
                "Skin",
                "Sweat: water, salts and a little urea"
              ],
              [
                "Liver",
                "Bile pigments and urea"
              ]
            ]
          }
        },
        {
          "h": "Excretory structures in other organisms"
        },
        {
          "p": "Amoeba and Paramecium remove excess water by a contractile vacuole. Flatworms use flame cells. The earthworm uses nephridia, which work like small kidneys. Insects use Malpighian tubules that remove nitrogenous waste into the gut. In plants, carbon dioxide and oxygen leave through the stomata and lenticels. Plants also store waste products such as tannins, resins, gums, mucilage and alkaloids, and some of them are useful to man. Tannins are used to tan leather, resins to make varnish, and gums for glue. Alkaloids such as quinine, caffeine and morphine are used in medicine. Latex gives rubber."
        },
        {
          "example": {
            "q": "Name the structure used for excretion in the earthworm and in the insect.",
            "steps": "The earthworm uses nephridia, and the insect uses Malpighian tubules.",
            "a": "Nephridia and Malpighian tubules"
          }
        },
        {
          "tip": "Urine has no glucose in a healthy person, because all the glucose is reabsorbed. Glucose in the urine suggests diabetes."
        }
      ],
      "fastTips": [
        "Kidney: filtration in the glomerulus and reabsorption in the tubule.",
        "Contractile vacuole: Amoeba. Flame cell: flatworm. Nephridium: earthworm. Malpighian tubule: insect.",
        "Egestion is not excretion."
      ],
      "questions": []
    },
    {
      "id": "distribution",
      "title": "Factors affecting the distribution of organisms",
      "summary": "Abiotic and biotic factors and the instruments used to measure them.",
      "lesson": [
        {
          "h": "Abiotic factors"
        },
        {
          "p": "Where an organism is found, and how many there are, depends on the conditions of the environment. The non living, or abiotic, factors are temperature, rainfall, humidity, wind, altitude, salinity, turbidity, pH and edaphic factors. Temperature affects the rate of reactions in the body, so organisms with a poor tolerance of heat or cold live in a narrow region. Rainfall and humidity decide the vegetation, and so tropical forests are in wet regions and deserts in dry regions. Strong wind increases water loss and may break plants. As altitude increases, temperature falls, the air becomes thin and fewer organisms live there. Salinity is the salt content of water. Freshwater organisms and sea organisms cannot easily live in each other's water. Turbidity is the cloudiness of water. A turbid water cuts off light, so there are few water plants. The pH of the soil or water affects the plants that can grow. Edaphic factors are the features of the soil, such as its texture, water and mineral content."
        },
        {
          "table": {
            "head": [
              "Factor",
              "Instrument"
            ],
            "rows": [
              [
                "Temperature",
                "Thermometer"
              ],
              [
                "Rainfall",
                "Rain gauge"
              ],
              [
                "Turbidity of water",
                "Secchi disc"
              ],
              [
                "Humidity",
                "Hygrometer"
              ],
              [
                "Wind speed",
                "Anemometer"
              ],
              [
                "pH",
                "pH meter or indicator paper"
              ]
            ]
          }
        },
        {
          "h": "Biotic factors"
        },
        {
          "p": "The living, or biotic, factors include food, predators, parasites, competitors, diseases and human activities. Plants provide food and shelter for animals, so animals are found where the plants are. A predator reduces the number of its prey. Parasites and diseases can reduce the numbers of a population greatly. People affect the distribution of organisms very much. Bush burning, deforestation, farming, hunting, building and the use of chemicals destroy habitats. Planting trees, creating reserves and controlling pollution protect them."
        },
        {
          "example": {
            "q": "A student wants to measure how clear the water in a pond is. Which instrument should he use?",
            "steps": "The clearness, or turbidity, of water is measured by lowering a Secchi disc and noting the depth at which it disappears.",
            "a": "A Secchi disc"
          }
        },
        {
          "tip": "Match the instrument with the factor. Secchi disc is for turbidity, rain gauge for rainfall and thermometer for temperature."
        }
      ],
      "fastTips": [
        "Abiotic factors are non living: temperature, rainfall, humidity, wind, altitude, salinity, turbidity, pH and soil.",
        "Secchi disc measures turbidity and a rain gauge measures rainfall.",
        "Human activities are the greatest biotic factor."
      ],
      "questions": []
    },
    {
      "id": "growth",
      "title": "Growth and germination",
      "summary": "The meaning of growth, conditions for germination, and epigeal and hypogeal germination.",
      "lesson": [
        {
          "h": "Growth"
        },
        {
          "p": "Growth is a permanent increase in the size, mass or number of cells of an organism. It comes from cell division, cell enlargement and the making of new materials. A seedling grows when the cells at the tips of the root and shoot divide and then enlarge. Growth may be measured by the height, the length, the fresh mass or the dry mass. The dry mass is the best measure, because the fresh mass changes with the water content."
        },
        {
          "h": "Conditions for germination"
        },
        {
          "p": "Germination is the start of growth of the embryo in a seed, to form a seedling. A living seed needs three things to germinate: water, oxygen and a suitable temperature. Water softens the seed coat, activates enzymes and carries the food to the embryo. Oxygen is needed for respiration, which supplies the energy. A warm temperature, about 25 to 35 °C, is best for enzymes. Light is not needed for most seeds to germinate. Some seeds are dormant and do not germinate until they have rested for some time or the coat is broken. During germination the dry mass of the seed falls at first, since food is used for respiration and the seedling cannot yet make food. It rises when the leaves open and photosynthesis begins."
        },
        {
          "h": "Epigeal and hypogeal germination"
        },
        {
          "table": {
            "head": [
              "Feature",
              "Epigeal",
              "Hypogeal"
            ],
            "rows": [
              [
                "Cotyledons",
                "Are carried above the ground",
                "Stay below the ground"
              ],
              [
                "Part that elongates",
                "The hypocotyl",
                "The epicotyl"
              ],
              [
                "Examples",
                "Bean, groundnut, cotton, sunflower",
                "Maize, pea, coconut, mango"
              ]
            ]
          }
        },
        {
          "p": "In epigeal germination, the hypocotyl grows and bends, and pulls the cotyledons above the soil, where they turn green and photosynthesise for a while. In hypogeal germination the epicotyl grows, and the cotyledons remain in the soil as a food store. The radicle forms the first root and the plumule forms the first shoot."
        },
        {
          "example": {
            "q": "Three beakers each contain bean seeds. One has dry cotton wool, one has wet cotton wool at room temperature, and one has wet cotton wool in a refrigerator. In which will the seeds germinate best, and why?",
            "steps": "Germination needs water, oxygen and a suitable temperature. The second beaker has all three. The first has no water and the third is too cold.",
            "a": "The wet cotton wool at room temperature"
          }
        },
        {
          "tip": "Epigeal means above the ground. Hypogeal means below the ground. Maize and pea are hypogeal."
        }
      ],
      "fastTips": [
        "Seeds need water, oxygen and a suitable temperature to germinate. Light is not needed.",
        "Epigeal: cotyledons come above ground (bean). Hypogeal: cotyledons stay below ground (maize).",
        "Dry mass is a better measure of growth than fresh mass."
      ],
      "questions": []
    },
    {
      "id": "dna",
      "title": "Chromosomes, DNA and the transmission of characters",
      "summary": "The structure of DNA, genes on chromosomes, segregation at meiosis and recombination at fertilisation.",
      "lesson": [
        {
          "h": "DNA and genes"
        },
        {
          "p": "The hereditary material is DNA, deoxyribonucleic acid. A molecule of DNA looks like a twisted ladder, called a double helix. The sides are made of sugar and phosphate. The rungs are pairs of bases. There are four bases: adenine (A), thymine (T), guanine (G) and cytosine (C). Adenine always pairs with thymine and guanine always pairs with cytosine. A gene is a length of DNA that carries the code for one protein, and so it controls one characteristic. Genes are arranged along chromosomes. In a body cell, the chromosomes are in pairs, called homologous pairs, and one of each pair comes from each parent. The two genes at the same position on a pair are alleles."
        },
        {
          "h": "Segregation and recombination"
        },
        {
          "p": "When gametes form by meiosis, the two chromosomes of each pair separate, and each gamete receives only one of them. Therefore it receives only one allele of each gene. This is segregation. Which member of a pair goes into a particular gamete is a matter of chance. At fertilisation, a male gamete joins a female gamete, and the zygote has again a pair of each chromosome. The pairing of the alleles is again by chance, and this is called random recombination. For example, if a parent Aa makes gametes, half will carry A and half will carry a. The cross of Aa with Aa gives AA, Aa, Aa and aa. Since each pair of chromosomes separates independently, the characters controlled by genes on different chromosomes are inherited independently."
        },
        {
          "table": {
            "head": [
              "Term",
              "Meaning"
            ],
            "rows": [
              [
                "Gene",
                "A section of DNA that controls a character"
              ],
              [
                "Allele",
                "One of the alternative forms of a gene"
              ],
              [
                "Genotype",
                "The alleles an organism has"
              ],
              [
                "Phenotype",
                "The character that can be seen"
              ],
              [
                "Gamete",
                "A sex cell with half the chromosome number"
              ],
              [
                "Zygote",
                "The cell formed when gametes fuse"
              ]
            ]
          }
        },
        {
          "h": "Analysing cross breeding data"
        },
        {
          "p": "The results of a cross are given as numbers of offspring and can be reduced to a ratio. For example, a cross of two heterozygous tall pea plants gives 75 tall and 25 short plants. The ratio is 75 : 25 = 3 : 1. This is the expected ratio for a monohybrid cross of two heterozygotes. A cross of a heterozygote with a homozygous recessive gives 1 : 1, and a cross of two parents that are heterozygous for two genes gives 9 : 3 : 3 : 1."
        },
        {
          "example": {
            "q": "A DNA strand has the base sequence A T G C. What is the sequence on the opposite strand?",
            "steps": "Adenine pairs with thymine and guanine pairs with cytosine, so the opposite strand is T A C G.",
            "a": "T A C G"
          }
        },
        {
          "tip": "In DNA, A pairs with T and G pairs with C. Write the pairs on the margin before you start."
        }
      ],
      "fastTips": [
        "A pairs with T and G pairs with C in DNA.",
        "At meiosis, each gamete gets one allele of each gene. At fertilisation, the alleles combine at random.",
        "The cross Aa × Aa gives a 3 : 1 ratio of phenotypes and a 1 : 2 : 1 ratio of genotypes."
      ],
      "questions": []
    },
    {
      "id": "inheritance",
      "title": "Inheritance in agriculture and medicine",
      "summary": "Heritable and non heritable characters, probability, sex linkage, breeding, blood groups, recombinant DNA and GMOs.",
      "lesson": [
        {
          "h": "Heritable and non heritable characters"
        },
        {
          "p": "A heritable character is controlled by genes and is passed from parents to offspring. Examples are eye colour, blood group, tongue rolling, sickle cell anaemia and albinism. A non heritable character is an acquired character gained in the lifetime of the organism. Examples are a scar, a cut tail, large muscles from exercise, skill in playing a piano, and a tan. Acquired characters are not inherited."
        },
        {
          "h": "Sex linked characters and probability"
        },
        {
          "p": "The probability of an event is the number of ways it can happen divided by the total number of possible outcomes. The chance that a baby is a boy is 1 in 2, and this stays the same for each birth. A sex linked character is controlled by a gene on the X chromosome. Haemophilia and red green colour blindness are carried by a recessive allele on the X chromosome. A man has only one X chromosome. If it carries the allele, he is affected. A woman has two X chromosomes and is affected only when both carry the allele. A woman with one faulty allele is a carrier. For this reason these conditions are much more common in males. A carrier mother and a normal father have a 1 in 2 chance of sons being affected and 1 in 2 of daughters being carriers. Baldness is also more frequent in men."
        },
        {
          "h": "Breeding"
        },
        {
          "p": "Cross breeding is used to produce new varieties of crops and livestock that combine desired features. For example, a high yielding maize variety may be crossed with a disease resistant one. Outbreeding is the mating of unrelated individuals. It gives vigorous offspring and a healthy variety, but the useful features are mixed up. Inbreeding is the mating of closely related individuals. It keeps the good features but may bring out harmful recessive genes, and so the offspring become weak, less fertile and less resistant. Man also applies the knowledge in marriage counselling. A couple who both carry the sickle cell trait (AS) have a 1 in 4 chance of a child with sickle cell anaemia (SS). People with the AS and SS genotypes should not marry each other, and a Rhesus negative mother who has a Rhesus positive baby may need treatment so that later babies are not harmed."
        },
        {
          "h": "Genetic engineering"
        },
        {
          "p": "Recombinant DNA technology puts a gene from one organism into another. The gene for human insulin was put into bacteria, and so the bacteria make insulin for diabetics. Interferon and some enzymes are also made in this way. Genetically modified organisms (GMOs) carry a gene from another species. They may give higher yields and resist pests, but there are worries about safety, effects on other organisms and cost. Biosafety rules control their use. Gene therapy is the treatment of a genetic disease by supplying a healthy gene."
        },
        {
          "example": {
            "q": "A woman who is a carrier for haemophilia marries a normal man. What fraction of their sons are expected to have haemophilia?",
            "steps": "The mother is XHXh and the father is XHY. The sons get the mother's X, either XH or Xh, with equal chance. So half of the sons are expected to be haemophilic.",
            "a": "One half"
          }
        },
        {
          "tip": "For sex linked traits, draw the X and Y chromosomes in the Punnett square and write the allele on the X only."
        }
      ],
      "fastTips": [
        "Acquired characters are not inherited.",
        "Sex linked traits are carried on the X chromosome. They are more common in men.",
        "Inbreeding can bring out harmful recessive genes. Outbreeding gives vigour."
      ],
      "questions": []
    },
    {
      "id": "variation",
      "title": "Variation in a population",
      "summary": "Continuous and discontinuous variation, morphological and physiological variation and applications of blood groups and fingerprints.",
      "lesson": [
        {
          "h": "Kinds of variation"
        },
        {
          "p": "Variation is the difference between the individuals of a population or species. Continuous variation has a complete range between two extremes, with many intermediate values. Examples are height, mass, the length of leaves and skin colour. It is controlled by many genes and is influenced by the environment. When the heights of a large group of pupils of the same age are measured and plotted as a frequency graph, a bell shaped curve is formed, with most people near the average. Discontinuous variation has clear groups with no intermediate form. Examples are the blood groups A, B, AB and O, the ability to roll the tongue, being a male or a female, and the Rhesus factor. It is controlled by one or two genes and is little affected by the environment."
        },
        {
          "table": {
            "head": [
              "Feature",
              "Continuous",
              "Discontinuous"
            ],
            "rows": [
              [
                "Range",
                "Complete range of values",
                "Distinct groups only"
              ],
              [
                "Genes",
                "Many genes",
                "One or two genes"
              ],
              [
                "Environment",
                "Strong influence",
                "Little influence"
              ],
              [
                "Examples",
                "Height, mass",
                "Blood group, tongue rolling"
              ],
              [
                "Graph",
                "Bell shaped curve",
                "Bars"
              ]
            ]
          }
        },
        {
          "h": "Morphological and physiological variation"
        },
        {
          "p": "Morphological variation concerns the shape and size of the body. Examples are height, mass, skin colour, the colour patterns of animals and plants, and fingerprints. Fingerprints are made of ridges that form patterns of loops, whorls and arches, and no two people have the same pattern, even identical twins. They are classified and used to identify people. Physiological variation concerns the working of the body. Examples are the ability to roll the tongue, the ability to taste PTC (a bitter chemical), and the blood groups."
        },
        {
          "h": "Causes and uses of variation"
        },
        {
          "p": "Variation comes from the genes, the environment, or both. Genetic causes are mutation, crossing over, random segregation and random fertilisation. A plant of the same species grown in rich soil grows larger than one in poor soil, which shows the effect of the environment. Blood groups are used in blood transfusion. A patient must receive a compatible blood group. Group O can give to all and group AB can receive from all. Blood groups are also used in settling cases of disputed parentage. A child cannot have a group that the genes of the parents do not allow. For instance, parents with groups A and B can have children of group O if both are heterozygous, but parents with groups O and O cannot have a child of group A. Blood stains and fingerprints are used in detecting crime."
        },
        {
          "example": {
            "q": "A man of blood group AB claims to be the father of a child with blood group O. Is it possible?",
            "steps": "A person with group AB has the alleles IA and IB and has no allele i. A child of group O must have the genotype ii and must receive an i from each parent. So he cannot be the father.",
            "a": "No, it is not possible"
          }
        },
        {
          "tip": "Heights and masses give a smooth curve, while blood groups give separate bars."
        }
      ],
      "fastTips": [
        "Continuous variation has all values between the extremes. Discontinuous variation has clear groups.",
        "Blood groups, tongue rolling and PTC tasting are examples of discontinuous variation.",
        "Fingerprints are unique and are used to identify people."
      ],
      "questions": []
    },
    {
      "id": "conservation",
      "title": "Conservation of natural resources",
      "summary": "Renewable and non renewable resources, conservation methods, game reserves, national parks and conservation bodies.",
      "lesson": [
        {
          "h": "Natural resources and conservation"
        },
        {
          "p": "A natural resource is a material from nature that people use. Renewable resources can be replaced, such as forests, fish, soil and water, when they are used wisely. Non renewable resources, such as petroleum, coal and minerals, are used up and cannot be replaced in a short time. Conservation is the wise use and protection of the natural resources, so that they will be there for future generations. Its benefits are to prevent the extinction of species, to protect the soil from erosion, to prevent desertification, to maintain water supplies and food, and to protect the beauty of the land for tourism."
        },
        {
          "h": "Methods of conservation"
        },
        {
          "p": "Renewable resources are conserved by planting trees to replace those cut down (afforestation and reforestation), by controlling the harvest of fish and animals, by controlled bush burning, by laws against poaching, by the use of crop rotation and mulching, and by creating reserves. Non renewable resources are conserved by recycling, by careful use, and by finding other sources of energy, such as solar energy. Desertification is the spread of desert conditions into a dry region, caused by overgrazing, cutting of trees and bush burning. It is prevented by planting trees, as in shelter belts, and by controlling grazing."
        },
        {
          "h": "Game reserves and national parks"
        },
        {
          "p": "A game reserve is a protected area in which wild animals are protected from hunters, and where hunting may be allowed only with a permit. A national park is a bigger area in which both plants and animals, and the landscape, are protected, and the public may visit it. Examples in Nigeria are Yankari Game Reserve in Bauchi State, Kainji Lake National Park in Niger and Kwara States, Old Oyo National Park in Oyo State, Cross River National Park in Cross River State, Gashaka Gumti National Park in Taraba and Adamawa States, and Chad Basin National Park in Borno and Yobe States. Okomu National Park in Edo State protects a rainforest. Obudu cattle ranch is also a tourist centre."
        },
        {
          "h": "Conservation bodies"
        },
        {
          "p": "In Nigeria the Federal Ministry of Environment, the Nigeria National Park Service and the Nigerian Conservation Foundation (NCF) work to protect nature. International bodies are the World Wide Fund for Nature (WWF), the International Union for Conservation of Nature (IUCN) and the United Nations Environment Programme (UNEP). Health agencies also have a part: the World Health Organisation (WHO) works for the health of the world and the United Nations Children's Fund (UNICEF) is concerned with children. The Red Cross, called IRCS in Nigeria, gives help in emergencies."
        },
        {
          "example": {
            "q": "Name one renewable and one non renewable resource.",
            "steps": "A resource that can be replaced, such as a forest, is renewable. Petroleum is made over millions of years and cannot be replaced soon, so it is non renewable.",
            "a": "Forest is renewable and petroleum is non renewable"
          }
        },
        {
          "tip": "Yankari is a game reserve. Kainji Lake and Old Oyo are national parks. Learn one state for each."
        }
      ],
      "fastTips": [
        "Renewable resources can be replaced. Non renewable resources cannot.",
        "Planting trees, controlling hunting and creating parks are ways of conservation.",
        "NCF and the Ministry of Environment are Nigerian bodies. WWF, IUCN and UNEP are international."
      ],
      "questions": []
    },
    {
      "id": "diseases",
      "title": "Human diseases",
      "summary": "Disease causes, mode of transmission, symptoms and control of the common diseases of Nigeria, including vaccination.",
      "lesson": [
        {
          "h": "Disease and its causes"
        },
        {
          "p": "A disease is a condition that stops a part of the body from working normally. A pathogen is an organism that causes disease. A vector is an organism, usually an animal, that carries a pathogen from one host to another. An endemic disease is always present in a region, and malaria is endemic in Nigeria. An epidemic is a sudden spread of a disease to many people. A communicable disease can pass from one person to another. A sexually transmitted infection, for example gonorrhoea, syphilis and HIV, is passed on by sexual contact."
        },
        {
          "table": {
            "head": [
              "Disease",
              "Cause",
              "Transmission or vector",
              "Control"
            ],
            "rows": [
              [
                "Malaria",
                "Plasmodium (protozoan)",
                "Female Anopheles mosquito",
                "Destroy breeding places, use nets, take drugs"
              ],
              [
                "Cholera",
                "Vibrio cholerae (bacterium)",
                "Contaminated water and food",
                "Clean water, good sanitation, hygiene"
              ],
              [
                "Typhoid",
                "Salmonella typhi (bacterium)",
                "Contaminated food and water, flies",
                "Clean water, hygiene, vaccination"
              ],
              [
                "Meningitis",
                "Bacterium or virus",
                "Droplets from coughs and sneezes",
                "Vaccination, avoiding crowded rooms"
              ],
              [
                "Schistosomiasis (bilharzia)",
                "Schistosoma (blood fluke)",
                "Water snail, in infected fresh water",
                "Avoid infested water, kill snails"
              ],
              [
                "Onchocerciasis (river blindness)",
                "Onchocerca (a worm)",
                "Blackfly (Simulium)",
                "Control blackfly, use drugs"
              ],
              [
                "Dracunculiasis (guinea worm)",
                "Dracunculus (a worm)",
                "Water fleas (Cyclops) in drinking water",
                "Filter water"
              ],
              [
                "Sleeping sickness",
                "Trypanosoma",
                "Tsetse fly",
                "Control tsetse fly"
              ],
              [
                "Tuberculosis",
                "Mycobacterium tuberculosis",
                "Droplets",
                "Vaccination with BCG"
              ],
              [
                "Polio",
                "Virus",
                "Contaminated food and water",
                "Vaccination"
              ]
            ]
          }
        },
        {
          "h": "Prevention: vaccination and hygiene"
        },
        {
          "p": "The body protects itself against pathogens with antibodies made by white blood cells. A vaccine contains dead or weakened pathogens, or their parts. When it is injected or taken by mouth, the body makes antibodies and memory cells without suffering the disease. This gives immunity, which is active. If the real pathogen comes later, the antibodies are made fast. The injection of ready made antibodies, as in a snake bite serum, gives passive immunity. A booster dose strengthens the immunity. Inoculation and vaccination programmes are against measles, polio, tuberculosis, tetanus, whooping cough and yellow fever. In general, diseases are controlled by clean water, good disposal of waste, personal hygiene, control of vectors, a good diet and early treatment."
        },
        {
          "h": "Symptoms"
        },
        {
          "p": "Malaria gives fever with shivering and sweating, headache and anaemia. Cholera gives severe watery diarrhoea and loss of water. Typhoid gives a prolonged fever with abdominal pain. Meningitis gives severe headache, a stiff neck and fever. Schistosomiasis shows blood in the urine. Onchocerciasis gives itching, skin changes and blindness."
        },
        {
          "example": {
            "q": "A student says that malaria is caused by mosquitoes. Correct this statement.",
            "steps": "The mosquito does not cause malaria. It is only the vector. The cause is the protozoan Plasmodium, which is passed to people by the bite of an infected female Anopheles mosquito.",
            "a": "Plasmodium causes malaria, and the female Anopheles is the vector"
          }
        },
        {
          "tip": "A vector carries a disease. A pathogen causes it. Do not mix them up."
        }
      ],
      "fastTips": [
        "Malaria: Plasmodium, carried by female Anopheles. Cholera and typhoid: bacteria in dirty water.",
        "Vaccines make the body produce antibodies and give active immunity.",
        "River blindness: blackfly. Sleeping sickness: tsetse fly. Bilharzia: water snail."
      ],
      "questions": []
    },
    {
      "id": "drugs",
      "title": "Drug abuse",
      "summary": "Drugs, addiction, commonly abused drugs, their effects and prevention.",
      "lesson": [
        {
          "h": "What drug abuse is"
        },
        {
          "p": "A drug is a substance that changes the way the body or mind works. Medicines are drugs used to treat diseases. Drug abuse is the use of a drug without medical need, or in a way or an amount different from the one a doctor ordered. Addiction, or dependence, is a condition in which a person cannot stop taking a drug, because the body and mind have become used to it. When an addict stops the drug, withdrawal symptoms appear, such as shaking, sweating, sickness and anxiety."
        },
        {
          "h": "Commonly abused drugs"
        },
        {
          "table": {
            "head": [
              "Drug",
              "Group",
              "Effects on health"
            ],
            "rows": [
              [
                "Alcohol",
                "Depressant",
                "Damages the liver, brain and stomach, slows reactions, causes accidents"
              ],
              [
                "Tobacco (nicotine)",
                "Stimulant",
                "Lung cancer, bronchitis, heart disease, bad breath"
              ],
              [
                "Cannabis (Indian hemp)",
                "Hallucinogen",
                "Mental disorder, confusion, lung disease"
              ],
              [
                "Cocaine",
                "Stimulant",
                "Heart failure, mental disorder, addiction"
              ],
              [
                "Heroin and morphine",
                "Narcotic",
                "Severe addiction, breathing problems, death by overdose"
              ],
              [
                "Caffeine",
                "Mild stimulant",
                "Sleeplessness, fast heartbeat in excess"
              ],
              [
                "Tramadol and codeine misused",
                "Painkillers",
                "Dependence, liver and kidney damage, seizures"
              ]
            ]
          }
        },
        {
          "p": "A stimulant makes the nervous system more active. A depressant slows it down. A hallucinogen makes a person see or hear things that are not there. Pregnant women who smoke or drink alcohol may harm the baby, and these drugs can cause low birth mass, abnormal development and miscarriage. Sharing needles for injected drugs spreads diseases such as HIV and hepatitis."
        },
        {
          "h": "Prevention and control"
        },
        {
          "p": "Drug abuse is prevented by education in schools and homes, by good counselling, by the early treatment of addicts, by laws against the sale of dangerous drugs (the NDLEA in Nigeria enforces these), by keeping busy in healthy activities and by avoiding bad company. Medicine must be used only as the doctor or pharmacist directs. Addicts should be treated by rehabilitation, with the support of the family."
        },
        {
          "example": {
            "q": "Why is it dangerous to take the antibiotic dose in a wrong way or for a wrong reason?",
            "steps": "Taking a drug without need or in a wrong dose can harm the body and can lead to addiction. In the case of antibiotics, it also allows resistant bacteria to survive.",
            "a": "It is drug abuse and can cause harm and resistance"
          }
        },
        {
          "tip": "Alcohol is a depressant and damages the liver. Tobacco damages the lungs. Cannabis is a hallucinogen."
        }
      ],
      "fastTips": [
        "Drug abuse is the use of a drug without medical need or in a wrong way.",
        "Alcohol harms the liver. Tobacco causes lung cancer. Cocaine and heroin cause addiction.",
        "Prevention is by education, counselling and law. The NDLEA enforces drug laws in Nigeria."
      ],
      "questions": []
    },
    {
      "id": "pollution",
      "title": "Pollution and sanitation",
      "summary": "Air, water and soil pollution, their effects and control, and the importance of sanitation.",
      "lesson": [
        {
          "h": "Types and sources of pollution"
        },
        {
          "p": "Pollution is the addition of harmful substances to the environment. A pollutant is the harmful substance. The main kinds are air, water and soil pollution."
        },
        {
          "table": {
            "head": [
              "Type",
              "Sources",
              "Effects",
              "Control"
            ],
            "rows": [
              [
                "Air",
                "Smoke from vehicles and factories, burning of fuel, bush burning, gas flaring, dust, aerosols",
                "Respiratory diseases, acid rain, global warming, thinning of the ozone layer",
                "Use of filters, lead free petrol, cleaner fuels, planting trees, stopping gas flaring"
              ],
              [
                "Water",
                "Sewage, industrial waste, oil spills, detergents, fertilisers and pesticides washed from farms",
                "Cholera, typhoid and other diseases, death of fish, eutrophication, loss of aquatic life",
                "Treat sewage and industrial waste, control the use of chemicals, prevent oil spills"
              ],
              [
                "Soil",
                "Refuse, plastics, chemical fertilisers, pesticides, oil spills, mining waste",
                "Loss of fertility, poisoning of crops, loss of soil organisms",
                "Recycle waste, bury refuse properly, use organic manure"
              ],
              [
                "Noise",
                "Machines, loud music, generators",
                "Hearing loss, stress",
                "Sound proofing, laws"
              ]
            ]
          }
        },
        {
          "h": "Effects"
        },
        {
          "p": "Carbon monoxide from vehicles reduces the carrying of oxygen by the blood. Sulphur dioxide and nitrogen oxides dissolve in rain to make acid rain, which harms plants, buildings and lakes. Carbon dioxide and methane trap heat and cause global warming. Eutrophication occurs when nitrates and phosphates from fertilisers or sewage enter a lake. Algae grow rapidly, and when they die, bacteria that decay them use up the oxygen, so the fish die. Oil spills coat the feathers of birds and the gills of fish. Pesticides such as DDT build up in the food chain and harm the animals at the top."
        },
        {
          "h": "Sanitation"
        },
        {
          "p": "Sanitation is the practice of keeping the surroundings clean and healthy. Solid waste, such as refuse, should be collected, buried in a landfill, burnt in an incinerator or recycled. Sewage should be treated in a plant, in which solids settle and bacteria decompose the waste, before it is released, or carried away in a septic tank. Pit latrines should be kept clean and covered. Community health needs a supply of clean water, drainage of stagnant water, control of pests, and the clearing of bushes. Personal hygiene means washing hands before eating and after using the toilet, bathing often, washing food and keeping the nails short. Good sanitation prevents cholera, typhoid, dysentery and malaria."
        },
        {
          "example": {
            "q": "Explain why fish die in a lake that receives fertiliser from a nearby farm.",
            "steps": "The fertiliser adds nitrates and phosphates, so algae grow in large numbers. When they die, bacteria decompose them and use up the oxygen of the water. The fish then die from lack of oxygen.",
            "a": "Eutrophication causes a shortage of oxygen"
          }
        },
        {
          "tip": "Carbon dioxide and methane cause global warming. Sulphur dioxide causes acid rain."
        }
      ],
      "fastTips": [
        "Pollutants enter the air, water and soil. Control includes treatment, recycling and cleaner fuels.",
        "Eutrophication: nutrients, algal bloom, oxygen loss, death of fish.",
        "Sanitation includes refuse disposal, sewage treatment and personal hygiene."
      ],
      "questions": []
    },
    {
      "id": "mammalstructure",
      "title": "Internal structure of a mammal",
      "summary": "The position and arrangement of the organs in the body cavity of a mammal.",
      "lesson": [
        {
          "h": "The body cavities"
        },
        {
          "p": "The body of a mammal has two main cavities. The thorax, or chest, is separated from the abdomen by a sheet of muscle called the diaphragm. The thorax contains the heart and the lungs, which are protected by the rib cage. The abdomen contains the digestive organs, the kidneys and the reproductive organs. The cavities are lined with thin membranes and the organs are held in place by them."
        },
        {
          "h": "Organs of the thorax and abdomen"
        },
        {
          "table": {
            "head": [
              "Organ",
              "Position and appearance",
              "Main function"
            ],
            "rows": [
              [
                "Oesophagus",
                "Tube behind the windpipe, passing through the diaphragm",
                "Carries food to the stomach"
              ],
              [
                "Stomach",
                "J shaped bag on the left side, below the diaphragm",
                "Churns food and digests protein"
              ],
              [
                "Liver",
                "Large dark red organ on the right, just below the diaphragm",
                "Makes bile, stores glycogen, makes urea"
              ],
              [
                "Gall bladder",
                "Small green sac under the liver",
                "Stores bile"
              ],
              [
                "Pancreas",
                "Pale tissue lying between the stomach and the duodenum",
                "Makes digestive juice and insulin"
              ],
              [
                "Small intestine",
                "Long coiled tube made of the duodenum and the ileum",
                "Digestion and absorption"
              ],
              [
                "Large intestine",
                "Wider tube round the small intestine, ending at the rectum",
                "Absorbs water and forms faeces"
              ],
              [
                "Kidneys",
                "Two bean shaped organs at the back, one on each side of the backbone",
                "Excrete urea and control water"
              ],
              [
                "Bladder",
                "Muscular bag in the lower abdomen",
                "Stores urine"
              ],
              [
                "Heart and lungs",
                "In the thorax",
                "Pump blood. Gas exchange"
              ]
            ]
          }
        },
        {
          "p": "The reproductive organs are in the lower abdomen. In a female, two ovaries lie on each side of the uterus and are joined to it by the oviducts, or fallopian tubes. The uterus opens to the outside through the vagina. In a male, the testes are in the scrotum outside the abdomen. The sperm duct carries the sperm from each testis to the urethra in the penis. This is a good place to see how the same tube, the urethra, serves both the urinary and the reproductive systems in males."
        },
        {
          "h": "Arrangement"
        },
        {
          "p": "When an animal is opened from the front, the layers can be seen in order. The diaphragm separates the thorax from the abdomen. Just below it, the liver is on the right and the stomach on the left. The intestines fill most of the abdomen, and the kidneys lie against the back wall, behind the other organs. The bladder lies at the lowest point. The organs are not fixed in one place, and the coiled intestine is held by a thin sheet called the mesentery."
        },
        {
          "example": {
            "q": "In which body cavity are the heart and lungs found, and what separates them from the stomach?",
            "steps": "The heart and lungs are in the thorax. The diaphragm, a sheet of muscle, separates the thorax from the abdomen where the stomach lies.",
            "a": "The thorax, and the diaphragm separates them"
          }
        },
        {
          "tip": "Liver on the right and stomach on the left. Heart and lungs above the diaphragm."
        }
      ],
      "fastTips": [
        "The diaphragm separates the thorax from the abdomen.",
        "The liver is on the right and the stomach on the left. The kidneys are at the back.",
        "Gall bladder stores bile. Bladder stores urine."
      ],
      "questions": []
    },
    {
      "id": "plantstructure",
      "title": "Internal structure of the root, stem and leaf",
      "summary": "Transverse sections of the dicot root, stem and leaf and the supporting tissues of plants.",
      "lesson": [
        {
          "h": "The root"
        },
        {
          "p": "A transverse section of a young dicotyledonous root shows, from the outside, the epidermis, which has root hairs for absorbing water and salts, the cortex of loosely packed parenchyma cells, and the endodermis. In the centre is the vascular tissue, with the xylem in the middle in the shape of a star and the phloem between the arms of the xylem. In a root, the xylem and phloem lie side by side in the centre. The root has no pith in most dicots. Root hairs greatly increase the surface area for absorption."
        },
        {
          "h": "The stem"
        },
        {
          "p": "A transverse section of a dicotyledonous stem shows the epidermis on the outside, then the cortex, which may contain collenchyma that gives support. Inside this are the vascular bundles arranged in a ring. In each bundle the phloem is on the outside, the xylem is on the inside and the cambium lies between them. The cambium divides to make new xylem and phloem, which makes the stem grow thicker. The centre is filled with pith. In a monocotyledonous stem, the vascular bundles are scattered and there is no cambium."
        },
        {
          "h": "The leaf"
        },
        {
          "p": "A transverse section of a leaf shows the upper epidermis with a waxy cuticle, then the palisade mesophyll, which is made of tall cells packed with chloroplasts and is the main place of photosynthesis. Below it is the spongy mesophyll with air spaces for the gases to circulate. The lower epidermis has many stomata, each controlled by two guard cells. The vein contains the xylem, which carries water to the leaf, and the phloem, which carries the food away."
        },
        {
          "table": {
            "head": [
              "Tissue",
              "Position",
              "Function"
            ],
            "rows": [
              [
                "Xylem",
                "Inside the vascular bundle",
                "Carries water and mineral salts up, and supports the plant"
              ],
              [
                "Phloem",
                "Outside the xylem in the stem",
                "Carries manufactured food (sucrose and amino acids) in all directions"
              ],
              [
                "Cambium",
                "Between xylem and phloem in dicot stems",
                "Produces new xylem and phloem, giving thickness"
              ],
              [
                "Palisade layer",
                "Under the upper epidermis of the leaf",
                "Photosynthesis"
              ],
              [
                "Guard cells",
                "Round the stoma",
                "Open and close the stoma"
              ]
            ]
          }
        },
        {
          "h": "Supporting tissues"
        },
        {
          "p": "Young herbs are supported by turgor, which is the pressure of water in the cells. Parenchyma cells are thin walled, and are packed with sap. Collenchyma has cell walls thickened at the corners with cellulose and supports young stems and leaf stalks. Sclerenchyma has walls thickened with lignin, dead at maturity, and gives strength to older parts, as in the fibres of the stem. The xylem vessels and the fibres of the xylem and phloem also support the plant. In the stem, the supporting tissues are near the outside, where they resist bending best, and in the root they are in the centre, where they resist pulling."
        },
        {
          "example": {
            "q": "Which tissue of the stem makes it thicker with age, and where is it located?",
            "steps": "The cambium divides to form new xylem towards the inside and new phloem towards the outside. It lies between the xylem and the phloem in each vascular bundle.",
            "a": "The cambium, between xylem and phloem"
          }
        },
        {
          "tip": "Remember the position: in the stem the phloem is outside and the xylem is inside. In the root they are in the centre, side by side."
        }
      ],
      "fastTips": [
        "Xylem carries water up. Phloem carries food. Cambium makes the stem thicker.",
        "Palisade cells carry out most photosynthesis. Guard cells control the stomata.",
        "Collenchyma supports young parts and sclerenchyma supports older parts."
      ],
      "questions": []
    },
    {
      "id": "biomes",
      "title": "Nigerian biomes",
      "summary": "Tropical rainforest, guinea savanna, sudan savanna, desert and highlands in Nigeria.",
      "lesson": [
        {
          "h": "What a biome is"
        },
        {
          "p": "A biome is a large natural region with a typical climate and typical plants and animals. In Nigeria the vegetation changes from the south to the north, because the rainfall decreases as one moves away from the coast. The main biomes are the mangrove swamp and rainforest in the south, the guinea savanna in the middle belt, the sudan savanna and the sahel in the north, and the highlands."
        },
        {
          "table": {
            "head": [
              "Biome",
              "Position",
              "Climate and features",
              "Typical organisms"
            ],
            "rows": [
              [
                "Tropical rainforest",
                "South west, south east and the south south",
                "High rainfall of more than 1500 mm, high humidity and temperature. Tall trees in layers, thick canopy, little light on the floor",
                "Mahogany, iroko, ebony, oil palm, monkeys, chimpanzees, many birds and insects"
              ],
              [
                "Guinea savanna",
                "Middle belt",
                "Rainfall about 1000 to 1500 mm, with a clear dry season. Tall grasses with scattered trees that are fire resistant",
                "Locust bean, shea butter tree, elephant grass, antelope, buffalo, lion"
              ],
              [
                "Sudan savanna",
                "North, between the guinea savanna and the sahel",
                "Rainfall 500 to 1000 mm. Short grasses and thorny trees, with a long dry season",
                "Acacia, baobab, neem, camels, cattle, hyenas"
              ],
              [
                "Sahel and desert",
                "Far north east and north west",
                "Very little rain, below 500 mm, with very hot days and cold nights. Sparse plants",
                "Cactus like plants, date palm, reptiles, camel"
              ],
              [
                "Highlands",
                "Obudu, Jos and Mambilla Plateaus",
                "Cool, with high rainfall and mist. Altitude above 1000 m. Grassland with some forest",
                "Temperate type plants, tea, cattle, montane birds"
              ]
            ]
          }
        },
        {
          "h": "Features and adaptations"
        },
        {
          "p": "Plants of the rainforest have broad leaves, buttress roots and climbers, and animals live in the layers of the trees. In the savanna, trees have thick bark that resists fire, deep roots and shed leaves in the dry season, and grasses die back and sprout again. Desert plants have small or spiny leaves, deep or wide roots and fleshy stems that store water. Desert animals are active at night, burrow, and concentrate their urine. On the plateaus the cool climate allows the growing of crops such as tea, and the grasslands support cattle rearing."
        },
        {
          "example": {
            "q": "A region has a long dry season, thorny trees, short grasses and about 700 mm of rain a year. Name the biome.",
            "steps": "The rainfall of 500 to 1000 mm, thorny trees and short grasses are the features of the Sudan savanna.",
            "a": "Sudan savanna"
          }
        },
        {
          "tip": "Rainfall decreases from the south to the north: rainforest, guinea savanna, sudan savanna, sahel and desert."
        }
      ],
      "fastTips": [
        "Rainforest is in the south with heavy rainfall. Guinea savanna is in the middle belt. Sudan savanna and the desert are in the north.",
        "Savanna trees are fire resistant and desert plants store water.",
        "Obudu, Jos and Mambilla are highlands."
      ],
      "questions": []
    },
    {
      "id": "habitats",
      "title": "Aquatic and terrestrial habitats",
      "summary": "Ponds, streams, lakes, seashores, mangrove swamps, tree tops, farmland, savanna and burrows, and the adaptations of their organisms.",
      "lesson": [
        {
          "h": "Aquatic habitats"
        },
        {
          "p": "A habitat is the place where an organism lives. Aquatic habitats are fresh water (ponds, streams, lakes) or salt and brackish water (seashore, mangrove swamp). In a pond, which has still water, one finds floating plants such as water lettuce, submerged plants such as Hydrilla, tadpoles, snails, water beetles and fish. Plants have thin leaves, air spaces to float, and the animals have gills and streamlined bodies. A stream has flowing water, and its animals hold on to stones with suckers and hooks to avoid being swept away. A lake is big and deep, and has different organisms at different depths. The seashore, where the tide goes in and out, has crabs, snails, seaweed and mudskippers, whose organisms must tolerate changes in salt and water. The mangrove swamp is found at the coast, where the rivers join the sea, in muddy and salty soil. The mangrove trees have stilt roots to hold them in the mud and breathing roots (pneumatophores) that stick up to take in air."
        },
        {
          "table": {
            "head": [
              "Habitat",
              "Typical organisms",
              "Adaptations"
            ],
            "rows": [
              [
                "Pond",
                "Water lettuce, tadpoles, snails",
                "Floating leaves, gills, streamlined shape"
              ],
              [
                "Stream",
                "Fish, insects larvae",
                "Suckers and hooks to cling to stones"
              ],
              [
                "Seashore",
                "Crabs, periwinkles, seaweed",
                "Hard shells to prevent drying, tolerate salt"
              ],
              [
                "Mangrove swamp",
                "Mangrove trees, mudskippers, crabs",
                "Stilt roots and breathing roots"
              ]
            ]
          }
        },
        {
          "h": "Terrestrial and arboreal habitats"
        },
        {
          "p": "The land habitats include the savanna, abandoned farmland, the burrow and the top of the trees. The savanna has grasses, antelope, lions, termites and fire resistant trees. An abandoned farmland is quickly covered by grasses and herbs, as in the first stage of succession, and there grasshoppers, rodents, snakes and birds are found. Arboreal habitats are in the trees. The tree tops have monkeys, squirrels, birds, tree frogs and insects. Their adaptations include a strong grip with hands and tails, sharp claws, and the colours that blend with the leaves. A burrow or a hole in the ground is the home of rodents, rabbits, snakes and termites, and it is cool and moist and protects animals from enemies and from heat."
        },
        {
          "example": {
            "q": "A mudskipper and the mangrove tree live in the same habitat. Name the habitat and one adaptation of the mangrove.",
            "steps": "They live in the mangrove swamp, a muddy salty habitat on the coast. The mangrove has stilt roots to stay upright in the mud and breathing roots to take in oxygen.",
            "a": "Mangrove swamp. The adaptation is breathing roots or stilt roots"
          }
        },
        {
          "tip": "Link each habitat to its special adaptation: suckers in streams, breathing roots in mangrove swamps, and hard shells on the seashore."
        }
      ],
      "fastTips": [
        "Mangrove trees have stilt roots and breathing roots.",
        "Stream animals have suckers and hooks to avoid being swept away.",
        "Burrows give shelter from heat and enemies."
      ],
      "questions": []
    },
    {
      "id": "diet",
      "title": "Classes of food and a balanced diet",
      "summary": "The classes of food, their sources and uses, deficiency diseases and the balanced diet.",
      "lesson": [
        {
          "h": "Classes of food"
        },
        {
          "p": "The body needs seven things from food: carbohydrates, proteins, fats and oils, vitamins, mineral salts, water and roughage (dietary fibre). The first three give energy and materials for growth and repair, and the others help the body to work."
        },
        {
          "table": {
            "head": [
              "Class",
              "Sources",
              "Uses"
            ],
            "rows": [
              [
                "Carbohydrates",
                "Yam, cassava, rice, bread, sugar",
                "Energy. 1 g gives about 17 kJ"
              ],
              [
                "Proteins",
                "Meat, fish, eggs, beans, milk",
                "Growth and repair, enzymes and hormones"
              ],
              [
                "Fats and oils",
                "Palm oil, groundnut, butter, meat fat",
                "Energy store (38 kJ per g), insulation, protection of organs"
              ],
              [
                "Vitamin A",
                "Carrots, liver, palm oil",
                "Good vision, healthy skin. Lack causes night blindness"
              ],
              [
                "Vitamin B",
                "Whole grains, yeast, meat",
                "Release of energy. Lack causes beriberi"
              ],
              [
                "Vitamin C",
                "Oranges, guava, lime",
                "Healthy gums and skin. Lack causes scurvy"
              ],
              [
                "Vitamin D",
                "Fish oil, eggs, sunlight",
                "Absorption of calcium. Lack causes rickets"
              ],
              [
                "Calcium",
                "Milk, fish, vegetables",
                "Strong bones and teeth. Lack causes rickets"
              ],
              [
                "Iron",
                "Liver, beans, green vegetables",
                "Making haemoglobin. Lack causes anaemia"
              ],
              [
                "Iodine",
                "Sea foods, iodised salt",
                "Making thyroxine. Lack causes goitre"
              ],
              [
                "Roughage",
                "Vegetables, whole grains",
                "Moves the food along the gut and prevents constipation"
              ],
              [
                "Water",
                "Drinks, fruits",
                "Solvent, transport, temperature control"
              ]
            ]
          }
        },
        {
          "h": "Deficiency diseases and balanced diet"
        },
        {
          "p": "A diet that has all the classes of food in the right amount is a balanced diet. The needs of a person depend on age, sex, work and health. A growing child needs more protein. A pregnant woman needs more iron and calcium. A heavy worker needs more carbohydrate. Malnutrition is a result of a diet that lacks something or has too much of something. Kwashiorkor is caused by a lack of protein and gives a swollen belly. Marasmus is a lack of both energy foods and protein, and the child becomes very thin. Obesity may be caused by taking too much energy food."
        },
        {
          "h": "The energy value of food"
        },
        {
          "p": "The energy in food is measured by burning a known mass in a calorimeter and noting the rise in temperature of the water. The energy is calculated from the mass of water, the rise in temperature and the specific heat capacity of the water. Fats give the most energy per gram."
        },
        {
          "example": {
            "q": "A child who eats mainly cassava and little else has a swollen belly and thin limbs. Which deficiency disease is the likely cause?",
            "steps": "Cassava is mainly carbohydrate, and the diet is poor in protein. The swollen belly and thin limbs are signs of kwashiorkor.",
            "a": "Kwashiorkor, caused by lack of protein"
          }
        },
        {
          "tip": "Link the pairs: vitamin C and scurvy, vitamin D and rickets, iron and anaemia, iodine and goitre, protein and kwashiorkor."
        }
      ],
      "fastTips": [
        "Learn the sources and deficiency diseases of vitamins A, B, C and D and of calcium, iron and iodine.",
        "A balanced diet has all the food classes in the right amount.",
        "Fats give more energy per gram than carbohydrates and proteins."
      ],
      "questions": []
    },
    {
      "id": "digestion",
      "title": "Teeth, the alimentary canal and digestive enzymes",
      "summary": "Mammalian teeth, dental formulae, the alimentary canal, accessory organs and digestive enzymes.",
      "lesson": [
        {
          "h": "Mammalian teeth"
        },
        {
          "p": "A tooth has a crown above the gum and a root in the jaw. The outer layer of the crown is enamel, the hardest substance in the body. Below it is dentine, which is like bone, and the pulp cavity in the middle has blood vessels and nerves. Mammals have four kinds of teeth. The incisors are chisel shaped and cut food. The canines are pointed and tear flesh. The premolars and molars have broad, ridged surfaces for chewing and grinding."
        },
        {
          "table": {
            "head": [
              "Animal",
              "Dental formula (one side of the jaw)",
              "Total",
              "Features"
            ],
            "rows": [
              [
                "Man",
                "I 2/2, C 1/1, PM 2/2, M 3/3",
                "32",
                "Omnivore with all kinds of teeth"
              ],
              [
                "Dog",
                "I 3/3, C 1/1, PM 4/4, M 2/3",
                "42",
                "Carnivore with large canines and carnassial teeth for tearing flesh"
              ],
              [
                "Sheep",
                "I 0/3, C 0/1, PM 3/3, M 3/3",
                "32",
                "Herbivore with no upper incisors. A horny pad is used to nip grass, and the molars are broad for grinding"
              ]
            ]
          }
        },
        {
          "h": "The alimentary canal"
        },
        {
          "p": "The alimentary canal is the long tube from the mouth to the anus. Food passes through the mouth, the pharynx, the oesophagus, the stomach, the small intestine (duodenum and ileum), the large intestine (colon) and the rectum. Muscles move the food along by peristalsis. The accessory organs, the salivary glands, the liver and the pancreas, make the juices that help in the digestion."
        },
        {
          "h": "Digestive enzymes"
        },
        {
          "p": "Enzymes are protein catalysts that speed up reactions. Each works on one substrate, works best at a given temperature and pH, and is destroyed by high temperature."
        },
        {
          "table": {
            "head": [
              "Region",
              "Enzyme",
              "Acts on",
              "End product"
            ],
            "rows": [
              [
                "Mouth",
                "Salivary amylase",
                "Starch",
                "Maltose"
              ],
              [
                "Stomach",
                "Pepsin",
                "Protein",
                "Peptides"
              ],
              [
                "Duodenum and ileum",
                "Pancreatic amylase",
                "Starch",
                "Maltose"
              ],
              [
                "Duodenum and ileum",
                "Trypsin",
                "Proteins and peptides",
                "Peptides and amino acids"
              ],
              [
                "Ileum",
                "Maltase, sucrase and lactase",
                "Maltose, sucrose, lactose",
                "Glucose, fructose, galactose"
              ],
              [
                "Duodenum and ileum",
                "Lipase",
                "Fats",
                "Fatty acids and glycerol"
              ]
            ]
          }
        },
        {
          "p": "Bile from the liver makes the contents of the duodenum alkaline and emulsifies the fats. In the ileum the inner wall has villi, and the digested food enters the blood. Amino acids and glucose go into the capillaries and to the liver by the hepatic portal vein. Fatty acids and glycerol enter the lacteals of the lymph."
        },
        {
          "example": {
            "q": "Write the dental formula of a human being and give the total number of teeth.",
            "steps": "The formula for one half of each jaw is incisors 2, canines 1, premolars 2 and molars 3. The sum of one side is 8 in the upper jaw and 8 in the lower. The total is 8 × 4 = 32.",
            "a": "I 2/2, C 1/1, PM 2/2, M 3/3, with a total of 32"
          }
        },
        {
          "tip": "To get the total of teeth, add the numbers in the formula for one side and multiply by 2."
        }
      ],
      "fastTips": [
        "Enamel is the hardest part of the tooth. Man has 32 teeth.",
        "Amylase digests starch, pepsin digests protein and lipase digests fat.",
        "Absorption is by the villi of the ileum."
      ],
      "questions": []
    },
    {
      "id": "photosynthesis",
      "title": "Photosynthesis and mineral requirements of plants",
      "summary": "The light and dark reactions, the conditions for photosynthesis, the test for starch and the mineral salts needed by plants.",
      "lesson": [
        {
          "h": "The process of photosynthesis"
        },
        {
          "p": "Photosynthesis is the process by which green plants make carbohydrates from carbon(IV) oxide and water, using light energy trapped by chlorophyll, and release oxygen. The word equation is carbon dioxide plus water gives glucose plus oxygen in the presence of light and chlorophyll. The chemical equation is 6CO₂ + 6H₂O gives C₆H₁₂O₆ + 6O₂. The process takes place in the chloroplasts, mainly in the palisade cells of leaves. The glucose is changed into starch for storage, and into sucrose for transport."
        },
        {
          "h": "Light and dark reactions"
        },
        {
          "p": "The process has two stages. In the light reaction, which needs light and takes place in the grana of the chloroplast, chlorophyll absorbs light energy. Water is split into hydrogen and oxygen (photolysis), oxygen is released and energy is stored in ATP. In the dark reaction, which does not need light directly and takes place in the stroma, carbon dioxide is combined with the hydrogen, using the energy of ATP, to form glucose. The dark reaction can go on in the day and slows in the dark because it depends on products of the light reaction."
        },
        {
          "table": {
            "head": [
              "Light reaction",
              "Dark reaction"
            ],
            "rows": [
              [
                "In the grana",
                "In the stroma"
              ],
              [
                "Needs light",
                "Does not need light directly"
              ],
              [
                "Water is split and oxygen is released",
                "Carbon dioxide is changed to glucose"
              ],
              [
                "ATP is made",
                "ATP is used"
              ]
            ]
          }
        },
        {
          "h": "Experiments"
        },
        {
          "p": "To show that a leaf makes starch, boil the leaf in water to kill it, then place it in hot ethanol to remove the chlorophyll, rinse it in warm water and add iodine solution. Blue black shows that starch is present. A leaf kept in the dark, a leaf with a part covered by black paper, and a variegated leaf, which has white parts without chlorophyll, show that light and chlorophyll are needed. Soda lime or potassium hydroxide absorbs carbon dioxide and shows that carbon dioxide is needed. Oxygen given off by a water plant can be collected as bubbles from the cut end of the stem."
        },
        {
          "h": "Mineral requirements"
        },
        {
          "p": "Plants need macro elements in large amounts, such as nitrogen, phosphorus, potassium, calcium, magnesium and sulphur, and micro elements in tiny amounts, such as iron, manganese, zinc, copper and boron. Nitrogen makes proteins, and its lack makes the plant yellow with poor growth (chlorosis). Phosphorus is for roots and energy, and a lack gives purple leaves and weak roots. Potassium helps the formation of flowers and fruit, and a lack gives yellow leaf edges and a curling of leaves. Magnesium is a part of chlorophyll, and iron is needed to make it."
        },
        {
          "example": {
            "q": "A variegated leaf is placed in iodine solution after boiling in alcohol. Which part turns blue black, and why?",
            "steps": "The green parts contain chlorophyll, so they photosynthesised and stored starch. The white parts have no chlorophyll and no starch. So only the green parts turn blue black.",
            "a": "The green parts"
          }
        },
        {
          "tip": "In the starch test, the leaf is boiled in water first and then in ethanol. Never put ethanol on a flame directly."
        }
      ],
      "fastTips": [
        "Photosynthesis needs light, chlorophyll, carbon dioxide and water, and gives glucose and oxygen.",
        "Light reaction: in grana, splits water. Dark reaction: in stroma, fixes carbon dioxide.",
        "Lack of nitrogen gives yellow leaves. Lack of phosphorus gives purple leaves."
      ],
      "questions": []
    },
    {
      "id": "modes",
      "title": "Modes of nutrition",
      "summary": "Autotrophic and heterotrophic nutrition, chemosynthesis, holozoic, parasitic and saprophytic feeding and carnivorous plants.",
      "lesson": [
        {
          "h": "Autotrophs and heterotrophs"
        },
        {
          "p": "Autotrophic nutrition is the making of food from simple inorganic substances. Green plants, algae and some bacteria are autotrophs. In photosynthesis the energy comes from light. In chemosynthesis the energy comes from the oxidation of inorganic substances, as in the nitrifying bacteria Nitrosomonas and Nitrobacter, which oxidise ammonia to nitrite and nitrate, and in the sulphur bacteria. Heterotrophic nutrition is the taking in of ready made organic food from other organisms. Animals, fungi and many bacteria are heterotrophs."
        },
        {
          "table": {
            "head": [
              "Feature",
              "Photosynthesis",
              "Chemosynthesis"
            ],
            "rows": [
              [
                "Energy source",
                "Light",
                "Chemical reaction (oxidation)"
              ],
              [
                "Pigment",
                "Chlorophyll",
                "No chlorophyll"
              ],
              [
                "Organisms",
                "Green plants, algae",
                "Some bacteria"
              ],
              [
                "Oxygen released",
                "Yes",
                "No"
              ]
            ]
          }
        },
        {
          "h": "Types of heterotrophic nutrition"
        },
        {
          "p": "Holozoic nutrition is the taking in of solid food, which is digested inside the body, as in man, dog and Amoeba. Parasitic nutrition is feeding on a living host and harming it. The tapeworm in the gut of man, the mistletoe on a tree, and Striga (witch weed) on maize are parasites. Saprophytic nutrition is the feeding on dead and decaying matter, by absorbing digested food. Rhizopus, mushrooms and many bacteria are saprophytes. Some saprophytes are important decomposers. Symbiotic nutrition is the living together of two organisms to the benefit of both, as in the lichen, which is an alga and a fungus."
        },
        {
          "h": "Carnivorous plants"
        },
        {
          "p": "Some green plants grow in soil poor in nitrogen. They make food by photosynthesis, but they also trap insects and digest them to get nitrogen compounds. The pitcher plant (Nepenthes) has a jug shaped leaf that contains a fluid in which insects drown and are digested. The sundew has sticky hairs on the leaf, and the Venus flytrap has leaf blades that close like a trap. These plants are both autotrophic and heterotrophic."
        },
        {
          "example": {
            "q": "A plant on a tree trunk takes water and food from the tree and harms it. What kind of nutrition is this?",
            "steps": "The plant feeds on a living host and harms it, so it is a parasite and the nutrition is parasitic.",
            "a": "Parasitic nutrition"
          }
        },
        {
          "tip": "Saprophytes feed on dead matter. Parasites feed on living organisms. Both are heterotrophs."
        }
      ],
      "fastTips": [
        "Autotrophs make their own food. Heterotrophs take in ready made food.",
        "Chemosynthesis uses chemical energy and no light. Photosynthesis uses light.",
        "Carnivorous plants trap insects to get nitrogen."
      ],
      "questions": []
    },
    {
      "id": "asexual",
      "title": "Asexual reproduction",
      "summary": "Binary fission, budding, spore formation, fragmentation and vegetative propagation, compared with sexual reproduction.",
      "lesson": [
        {
          "h": "What asexual reproduction means"
        },
        {
          "p": "Asexual reproduction is the production of new individuals from one parent without the fusion of gametes. The offspring are made by mitosis, so they are genetically identical to the parent and to one another. They are called a clone. Asexual reproduction is fast and needs no mate, but it gives no variation, so all the offspring can be killed by one disease or one change in the environment."
        },
        {
          "h": "Types of asexual reproduction"
        },
        {
          "table": {
            "head": [
              "Type",
              "How it happens",
              "Example"
            ],
            "rows": [
              [
                "Binary fission",
                "The cell divides into two equal cells",
                "Amoeba, Paramecium, bacteria"
              ],
              [
                "Budding",
                "A small outgrowth forms on the parent and breaks off",
                "Yeast, Hydra"
              ],
              [
                "Spore formation",
                "Spores are made in a sporangium and spread by wind",
                "Mucor, Rhizopus, mushroom, ferns"
              ],
              [
                "Fragmentation",
                "The body breaks into pieces and each piece grows into a new individual",
                "Spirogyra, planaria"
              ],
              [
                "Vegetative propagation",
                "A part of a plant grows into a new plant",
                "Yam tuber, cassava stem, sweet potato, onion bulb, banana sucker"
              ]
            ]
          }
        },
        {
          "h": "Vegetative propagation in plants"
        },
        {
          "p": "In vegetative propagation a part of the parent plant such as a stem, root or leaf grows into a new plant. A stem tuber such as the Irish potato and yam has buds called eyes. A rhizome such as ginger and turmeric is an underground stem. A bulb such as onion has fleshy leaves around a short stem. A runner such as grass grows along the ground and forms new plants at its nodes. A leaf of the bryophyllum has buds along its edge. Farmers also use cuttings of cassava and sugarcane, and they use budding and grafting to join a good variety to a strong root stock."
        },
        {
          "table": {
            "head": [
              "Feature",
              "Asexual reproduction",
              "Sexual reproduction"
            ],
            "rows": [
              [
                "Parents",
                "One",
                "Usually two"
              ],
              [
                "Gametes",
                "Not used",
                "Used"
              ],
              [
                "Offspring",
                "Identical to the parent",
                "Different from the parents"
              ],
              [
                "Speed",
                "Fast",
                "Slower"
              ],
              [
                "Variation",
                "None",
                "Present"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "A farmer plants pieces of cassava stem and gets plants that are all like the parent. Name the process and give one advantage.",
            "steps": "The new plants grow from a part of the parent stem, so the process is vegetative propagation. The offspring are identical to the parent, so the farmer keeps the good qualities of the variety.",
            "a": "Vegetative propagation, which keeps the good qualities of the parent"
          }
        },
        {
          "tip": "Check whether gametes are used. If they are not, it is asexual and the offspring are identical."
        }
      ],
      "fastTips": [
        "Asexual reproduction uses one parent and the offspring are identical clones.",
        "Match the type to the example: fission Amoeba, budding yeast, spores Mucor, vegetative yam and cassava.",
        "Its main weakness is that there is no variation."
      ],
      "questions": []
    },
    {
      "id": "flowers",
      "title": "Sexual reproduction in flowering plants",
      "summary": "Parts of a flower, pollination, fertilisation, seed and fruit formation and seed dispersal.",
      "lesson": [
        {
          "h": "Parts of a flower"
        },
        {
          "table": {
            "head": [
              "Part",
              "Function"
            ],
            "rows": [
              [
                "Sepals (calyx)",
                "Protect the flower bud"
              ],
              [
                "Petals (corolla)",
                "Attract insects"
              ],
              [
                "Stamen: anther and filament",
                "The anther makes pollen grains. The filament holds the anther"
              ],
              [
                "Carpel: stigma, style and ovary",
                "The stigma receives pollen. The style joins the stigma to the ovary. The ovary holds the ovules"
              ],
              [
                "Receptacle",
                "Holds all the parts of the flower"
              ]
            ]
          }
        },
        {
          "p": "A flower with both stamens and carpels is bisexual, as in hibiscus. A flower with only one of them is unisexual, as in maize, where the tassel is male and the cob is female."
        },
        {
          "h": "Pollination"
        },
        {
          "p": "Pollination is the transfer of pollen grains from an anther to a stigma. Self pollination takes place within the same flower or between flowers of the same plant. Cross pollination takes place between flowers of different plants of the same species, and it gives variation."
        },
        {
          "table": {
            "head": [
              "Feature",
              "Insect pollinated flower",
              "Wind pollinated flower"
            ],
            "rows": [
              [
                "Petals",
                "Large and brightly coloured",
                "Small or absent and dull"
              ],
              [
                "Scent and nectar",
                "Present",
                "Absent"
              ],
              [
                "Pollen",
                "Sticky or spiny and less in amount",
                "Light, smooth and plentiful"
              ],
              [
                "Stigma",
                "Small and sticky",
                "Large, feathery and hanging out"
              ],
              [
                "Example",
                "Hibiscus, pawpaw",
                "Maize, grasses"
              ]
            ]
          }
        },
        {
          "h": "Fertilisation, fruit and seed dispersal"
        },
        {
          "p": "After pollination a pollen tube grows down the style to the ovule. The male nucleus fuses with the egg cell in the embryo sac to form a zygote. This is fertilisation. In flowering plants a second male nucleus fuses with the polar nuclei, and this is called double fertilisation. The zygote becomes the embryo, the ovule becomes the seed and the ovary becomes the fruit. Seeds are spread away from the parent to avoid competition, by wind, water, animals or the explosion of the fruit."
        },
        {
          "table": {
            "head": [
              "Agent",
              "Feature of the fruit or seed",
              "Example"
            ],
            "rows": [
              [
                "Wind",
                "Wings or parachute of hairs",
                "Tridax, Terminalia, cotton"
              ],
              [
                "Water",
                "Light and fibrous husk",
                "Coconut"
              ],
              [
                "Animals",
                "Hooks or sweet fleshy fruit",
                "Bidens, mango, guava"
              ],
              [
                "Explosive",
                "Fruit dries and splits open",
                "Pride of Barbados, castor, okro"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "Which part of the flower becomes the fruit, and which part becomes the seed?",
            "steps": "After fertilisation the ovule changes into the seed, and the ovary wall changes into the fruit.",
            "a": "Ovary becomes fruit and ovule becomes seed"
          }
        },
        {
          "tip": "For a question on pollinating agents, look at the petals and the pollen. Bright petals mean insects and feathery stigmas mean wind."
        }
      ],
      "fastTips": [
        "Pollination is the transfer of pollen from anther to stigma. Fertilisation is the fusion of gametes.",
        "Ovule becomes seed and ovary becomes fruit.",
        "Match the fruit to its dispersal agent: wings for wind, hooks for animals, fibrous husk for water."
      ],
      "questions": []
    },
    {
      "id": "mammalrepro",
      "title": "Reproduction in mammals",
      "summary": "The male and female reproductive systems, the menstrual cycle, fertilisation, pregnancy and birth, and the role of the placenta.",
      "lesson": [
        {
          "h": "The reproductive systems"
        },
        {
          "table": {
            "head": [
              "Organ",
              "Function"
            ],
            "rows": [
              [
                "Testis",
                "Makes sperm and testosterone"
              ],
              [
                "Epididymis and sperm duct",
                "Store sperm and carry it to the urethra"
              ],
              [
                "Prostate and seminal vesicle",
                "Make the fluid that carries the sperm, called semen"
              ],
              [
                "Ovary",
                "Makes eggs and the hormones oestrogen and progesterone"
              ],
              [
                "Oviduct (Fallopian tube)",
                "Carries the egg to the uterus. Fertilisation takes place here"
              ],
              [
                "Uterus (womb)",
                "Holds the developing baby"
              ],
              [
                "Vagina",
                "Receives the penis and is the birth canal"
              ]
            ]
          }
        },
        {
          "h": "The menstrual cycle"
        },
        {
          "p": "The menstrual cycle lasts about 28 days. Menstruation takes place in the first five days, when the lining of the uterus breaks down. Ovulation, the release of an egg from the ovary, takes place around the 14th day. After ovulation the uterus lining thickens in readiness for a fertilised egg. If the egg is not fertilised, the lining breaks down and the cycle begins again. If the egg is fertilised, the lining stays, the periods stop and the woman is pregnant. The fertile period is the days around ovulation."
        },
        {
          "h": "Fertilisation, pregnancy and birth"
        },
        {
          "p": "In fertilisation one sperm fuses with the egg in the oviduct to form a zygote. The zygote divides to form a ball of cells that fixes into the uterus wall, which is called implantation. The embryo is protected by the amniotic fluid inside the amnion. The placenta is a disc shaped organ that joins the embryo to the mother by the umbilical cord. Food, oxygen and antibodies pass from the mother to the baby, and carbon dioxide and urea pass from the baby to the mother. The mother's blood and the baby's blood do not mix. The pregnancy lasts about nine months. At birth the muscles of the uterus contract and the baby is pushed out. Milk from the mammary glands, which is controlled by the hormone prolactin, feeds the baby."
        },
        {
          "example": {
            "q": "After which day of a 28 day cycle does ovulation most likely occur, and what would happen if the egg is fertilised?",
            "steps": "Ovulation occurs about the 14th day. If the egg is fertilised, it implants in the uterus lining, the lining is kept and menstruation stops.",
            "a": "About day 14, and the woman becomes pregnant"
          }
        },
        {
          "tip": "Know the path of the sperm: testis, epididymis, sperm duct, urethra. Know the path of the egg: ovary, oviduct, uterus."
        }
      ],
      "fastTips": [
        "Fertilisation takes place in the oviduct and the baby develops in the uterus.",
        "Ovulation is at about day 14 of a 28 day cycle.",
        "The placenta passes food and oxygen to the baby but the two bloods do not mix."
      ],
      "questions": []
    },
    {
      "id": "respiration",
      "title": "Respiration and gas exchange",
      "summary": "Aerobic and anaerobic respiration, the energy stages, fermentation, breathing and the respiratory surfaces of different animals.",
      "lesson": [
        {
          "h": "What respiration is"
        },
        {
          "p": "Respiration is the release of energy from food inside living cells. The energy is stored in a substance called ATP. It is not the same as breathing, which is the movement of air in and out of the lungs. In aerobic respiration glucose is broken down with oxygen, and the products are carbon dioxide, water and a large amount of energy."
        },
        {
          "formula": [
            "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (38 ATP)"
          ]
        },
        {
          "p": "The first stage is glycolysis. It takes place in the cytoplasm and splits glucose into two molecules of pyruvate, with a small amount of energy. If oxygen is present, the pyruvate enters the mitochondria, where the Krebs cycle and the electron transport chain release most of the energy."
        },
        {
          "h": "Anaerobic respiration"
        },
        {
          "p": "Anaerobic respiration takes place without oxygen and releases much less energy, 2 ATP from each glucose molecule. In yeast the process is called fermentation and it gives ethanol and carbon dioxide. It is used in brewing and in baking. In muscles, during hard exercise, the products are lactic acid and a little energy. The build up of lactic acid causes muscle cramp and tiredness, and the extra oxygen needed to remove it is called the oxygen debt."
        },
        {
          "formula": [
            "Yeast: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + energy",
            "Muscle: C₆H₁₂O₆ → 2C₃H₆O₃ + energy"
          ]
        },
        {
          "table": {
            "head": [
              "Feature",
              "Aerobic",
              "Anaerobic"
            ],
            "rows": [
              [
                "Oxygen",
                "Needed",
                "Not needed"
              ],
              [
                "Place",
                "Cytoplasm and mitochondria",
                "Cytoplasm only"
              ],
              [
                "Products",
                "Carbon dioxide and water",
                "Ethanol and carbon dioxide, or lactic acid"
              ],
              [
                "Energy",
                "38 ATP",
                "2 ATP"
              ]
            ]
          }
        },
        {
          "h": "Respiratory surfaces"
        },
        {
          "table": {
            "head": [
              "Animal",
              "Organ of gas exchange",
              "Feature"
            ],
            "rows": [
              [
                "Amoeba",
                "Cell surface",
                "Diffusion across the thin membrane"
              ],
              [
                "Earthworm",
                "Moist skin",
                "Thin, moist and rich in capillaries"
              ],
              [
                "Insect",
                "Tracheae and spiracles",
                "Tubes carry air straight to the tissues"
              ],
              [
                "Fish",
                "Gills",
                "Many thin filaments with blood capillaries"
              ],
              [
                "Frog",
                "Skin, buccal cavity and lungs",
                "Moist skin used mainly in water"
              ],
              [
                "Mammal",
                "Lungs",
                "Millions of alveoli"
              ]
            ]
          }
        },
        {
          "p": "A good respiratory surface is thin, moist, has a large area and a good blood supply. In man air passes through the nose, pharynx, larynx, trachea, bronchi and bronchioles to the alveoli. During inhalation the ribs move up and out and the diaphragm flattens. This increases the volume of the chest and lowers the pressure, so air rushes in. During exhalation the ribs move down and in and the diaphragm arches up."
        },
        {
          "example": {
            "q": "Write the products when yeast respires anaerobically, and state one use of the process.",
            "steps": "Yeast turns glucose to ethanol and carbon dioxide. The carbon dioxide makes dough rise in baking and the ethanol is used in brewing.",
            "a": "Ethanol and carbon dioxide, used in baking and brewing"
          }
        },
        {
          "tip": "Compare the energy: 38 ATP for aerobic and 2 ATP for anaerobic. Muscles make lactic acid and yeast makes alcohol."
        }
      ],
      "fastTips": [
        "Aerobic respiration needs oxygen and gives carbon dioxide, water and plenty of energy.",
        "Anaerobic respiration gives lactic acid in muscles and ethanol with carbon dioxide in yeast.",
        "Gas exchange surfaces are thin, moist, large and rich in blood vessels."
      ],
      "questions": []
    },
    {
      "id": "soil",
      "title": "Soil and its components",
      "summary": "How soil forms, its components and types, the properties of sand, clay and loam, and soil conservation.",
      "lesson": [
        {
          "h": "Formation and components"
        },
        {
          "p": "Soil forms from the weathering of rock by wind, rain, temperature change and living things. The broken rock is mixed with humus, which is the decayed remains of plants and animals. A soil has five components: mineral particles, humus, water, air and living organisms such as earthworms, bacteria and fungi. Humus holds water, supplies nutrients and improves the soil structure."
        },
        {
          "h": "Types of soil"
        },
        {
          "table": {
            "head": [
              "Property",
              "Sandy soil",
              "Clay soil",
              "Loamy soil"
            ],
            "rows": [
              [
                "Particle size",
                "Large",
                "Very small",
                "Mixed"
              ],
              [
                "Drainage",
                "Very good",
                "Poor, water logs",
                "Good"
              ],
              [
                "Water holding",
                "Low",
                "High",
                "Moderate"
              ],
              [
                "Air spaces",
                "Many",
                "Few",
                "Moderate"
              ],
              [
                "Fertility",
                "Low",
                "Fairly high but heavy",
                "High"
              ],
              [
                "Best crop use",
                "Groundnut, cassava",
                "Rice",
                "Most crops"
              ]
            ]
          }
        },
        {
          "p": "Loam is the best soil for farming because it has the advantages of both sand and clay. The pH of the soil also matters. Most crops grow well at pH 6 to 7."
        },
        {
          "h": "Soil conservation"
        },
        {
          "p": "Soil erosion removes the top soil. It is prevented by planting cover crops, terracing, contour ploughing, planting trees as windbreaks, mulching and avoiding bush burning. Fertility is kept by crop rotation, adding manure and fertilisers, and fallowing."
        },
        {
          "example": {
            "q": "Which soil would you recommend for rice, which needs a lot of water?",
            "steps": "Clay soil has very small particles and holds water, so it suits rice.",
            "a": "Clay soil"
          }
        },
        {
          "tip": "Link the particle size to the property: big particles mean quick drainage, small particles mean water holding."
        }
      ],
      "fastTips": [
        "Soil has mineral particles, humus, water, air and living organisms.",
        "Loam is the best soil for crops.",
        "Erosion is controlled by cover crops, terracing, contour ploughing and windbreaks."
      ],
      "questions": []
    },
    {
      "id": "fertility",
      "title": "Soil fertility and crop practices",
      "summary": "How soil nutrients are lost and restored, with crop rotation, fertilisers, manure and the importance of nitrogen.",
      "lesson": [
        {
          "h": "Loss and restoration of fertility"
        },
        {
          "p": "A fertile soil has enough mineral nutrients, good structure, enough water and the right pH. Fertility is lost by crop removal, leaching, erosion, bush burning and continuous cropping. It is restored in the ways shown below."
        },
        {
          "table": {
            "head": [
              "Method",
              "How it helps"
            ],
            "rows": [
              [
                "Crop rotation",
                "Different crops use different nutrients and break the cycle of pests"
              ],
              [
                "Planting legumes",
                "Root nodule bacteria fix nitrogen into the soil"
              ],
              [
                "Organic manure",
                "Adds humus and nutrients and improves the structure"
              ],
              [
                "Inorganic fertiliser",
                "Adds nutrients quickly, as in NPK"
              ],
              [
                "Fallowing",
                "Land is left to rest so humus builds up"
              ],
              [
                "Liming",
                "Raises the pH of acid soils"
              ]
            ]
          }
        },
        {
          "h": "Fertilisers and their care"
        },
        {
          "p": "The three main nutrients in a fertiliser are nitrogen (N), phosphorus (P) and potassium (K). Nitrogen helps leaves and stems, phosphorus helps roots and flowering, and potassium helps the formation of fruits. Too much fertiliser can wash into rivers and cause pollution and algal bloom. Organic manure is cheaper and safer but acts more slowly. Legumes such as beans and groundnut are planted in a rotation because they add nitrogen."
        },
        {
          "example": {
            "q": "Why is a field of maize followed by beans in a crop rotation?",
            "steps": "Maize uses up a lot of nitrogen. Beans are legumes and the bacteria in their root nodules fix nitrogen back into the soil.",
            "a": "Beans restore the nitrogen used by maize"
          }
        },
        {
          "tip": "When the question mentions nodules or legumes, the answer is nitrogen fixation."
        }
      ],
      "fastTips": [
        "Fertility is restored by crop rotation, manure, fertilisers, fallowing and growing legumes.",
        "NPK means nitrogen, phosphorus and potassium.",
        "Too much fertiliser can pollute water."
      ],
      "questions": []
    },
    {
      "id": "adaptations",
      "title": "Adaptations of organisms",
      "summary": "Structural, behavioural and colour adaptations, with examples in plants and animals.",
      "lesson": [
        {
          "h": "What an adaptation is"
        },
        {
          "p": "An adaptation is a feature of an organism that makes it suited to its habitat and way of life. It may be a structure, a way of behaving or a colour. Adaptations come from natural selection acting over many generations."
        },
        {
          "table": {
            "head": [
              "Type",
              "Examples"
            ],
            "rows": [
              [
                "Structural",
                "The webbed feet of a duck for swimming. The long roots of a desert plant for finding water. The sharp canines of a lion for tearing flesh"
              ],
              [
                "Colour",
                "A chameleon changes colour to match its background, which is camouflage. A poisonous insect has bright warning colours"
              ],
              [
                "Behavioural",
                "Birds migrate from cold places. A toad rests in a burrow in the dry season, called aestivation. Some animals sleep through the cold season, called hibernation"
              ]
            ]
          }
        },
        {
          "h": "Adaptations in plants and animals"
        },
        {
          "p": "A cactus has thick, fleshy stems that store water, spines in place of leaves and a thick cuticle, to cut down water loss. Hydrophytes, such as the water lily, have air spaces in the leaves and stems so they float. Climbers have tendrils to reach light. Herbivores have broad molars for grinding, and carnivores have canines. Prey animals such as the antelope have eyes on the sides of the head for a wide view, and predators have eyes in front for judging distance. Mimicry is the resemblance of one species to another. A harmless species may look like a dangerous one so that predators avoid it."
        },
        {
          "example": {
            "q": "Why do desert plants such as cactus have spines instead of broad leaves?",
            "steps": "Spines have a small surface area, so little water is lost by transpiration, and they also keep animals away.",
            "a": "They reduce water loss"
          }
        },
        {
          "tip": "Ask what problem the feature solves: water loss, getting food, escaping enemies or surviving a cold or dry season."
        }
      ],
      "fastTips": [
        "An adaptation is a feature that suits an organism to its habitat.",
        "Camouflage hides, warning colours advertise danger and mimicry copies another species.",
        "Hibernation is a winter sleep and aestivation is a dry season rest."
      ],
      "questions": []
    },
    {
      "id": "skeleton",
      "title": "Skeleton, support and movement",
      "summary": "The functions of the skeleton, the parts of the mammalian skeleton, joints, muscles and support in plants.",
      "lesson": [
        {
          "h": "The functions of the skeleton"
        },
        {
          "p": "A skeleton supports the body, protects the soft organs, allows movement with the muscles, makes blood cells in the bone marrow and stores calcium. The mammalian skeleton has two parts. The axial skeleton is the skull, vertebral column and rib cage. The appendicular skeleton is the limbs and the girdles that attach them."
        },
        {
          "table": {
            "head": [
              "Region",
              "Bones",
              "Function"
            ],
            "rows": [
              [
                "Skull",
                "Cranium and jaw",
                "Protects the brain"
              ],
              [
                "Vertebral column",
                "Cervical (7), thoracic (12), lumbar (5), sacral (5 fused), caudal",
                "Protects the spinal cord and supports the body"
              ],
              [
                "Ribs and sternum",
                "12 pairs of ribs",
                "Protect the heart and lungs and help breathing"
              ],
              [
                "Pectoral girdle",
                "Scapula and clavicle",
                "Attach the fore limbs"
              ],
              [
                "Pelvic girdle",
                "Hip bones",
                "Attach the hind limbs"
              ]
            ]
          }
        },
        {
          "h": "Joints and muscles"
        },
        {
          "p": "A joint is where two bones meet. A ball and socket joint, as in the shoulder and hip, allows movement in all directions. A hinge joint, as in the knee and elbow, allows movement in one plane. A pivot joint, as at the top of the neck, allows turning. Bones are joined by ligaments, and muscles are attached to bones by tendons. Muscles can only pull, so they work in antagonistic pairs. When the biceps contracts, the elbow bends and the triceps relaxes. When the triceps contracts, the arm straightens."
        },
        {
          "p": "A herbaceous plant has no skeleton. It is held up by turgor pressure in its cells, and woody plants are held up by the xylem."
        },
        {
          "example": {
            "q": "Which joint allows the arm to rotate in a full circle, and which allows the lower arm to bend only forward?",
            "steps": "The shoulder is a ball and socket joint and moves in all directions. The elbow is a hinge joint and moves in only one plane.",
            "a": "Ball and socket at the shoulder and hinge at the elbow"
          }
        },
        {
          "tip": "Tendons join muscle to bone and ligaments join bone to bone."
        }
      ],
      "fastTips": [
        "Bone is joined to bone by ligaments and muscle to bone by tendons.",
        "Muscles work in pairs. When one contracts, the other relaxes.",
        "The shoulder and hip are ball and socket, and the elbow and knee are hinge joints."
      ],
      "questions": []
    },
    {
      "id": "tropisms",
      "title": "Tropisms and responses in plants",
      "summary": "Phototropism, geotropism, hydrotropism and the role of auxin, together with the way animals respond to the environment.",
      "lesson": [
        {
          "h": "Plant responses"
        },
        {
          "p": "A tropism is the growth of a plant part toward or away from a stimulus. Growth toward the stimulus is positive and growth away from it is negative. A nastic movement is a response that does not depend on the direction of the stimulus, as when the leaves of the sensitive plant, Mimosa pudica, fold when touched."
        },
        {
          "table": {
            "head": [
              "Tropism",
              "Stimulus",
              "Shoot",
              "Root"
            ],
            "rows": [
              [
                "Phototropism",
                "Light",
                "Positive",
                "Negative"
              ],
              [
                "Geotropism",
                "Gravity",
                "Negative",
                "Positive"
              ],
              [
                "Hydrotropism",
                "Water",
                "Not important",
                "Positive"
              ],
              [
                "Thigmotropism",
                "Touch",
                "Climbers coil around a support",
                "Not important"
              ]
            ]
          }
        },
        {
          "h": "The role of auxin"
        },
        {
          "p": "The shoot tip makes auxin. When light falls on one side, auxin moves to the shaded side. In the shoot, a high concentration of auxin makes the cells on the shaded side grow longer, so the shoot bends toward the light. In the root, the same high concentration slows growth, so the root bends downward. The tip of the shoot is the part that detects light. If it is cut off or covered with foil, the shoot does not bend."
        },
        {
          "example": {
            "q": "A seedling is covered at the tip with a foil cap and lit from one side. What happens, and why?",
            "steps": "The tip detects the light and makes auxin. With the tip covered it cannot sense the direction of the light, so the auxin spreads evenly and the shoot grows straight up.",
            "a": "The shoot does not bend because the tip cannot detect the light"
          }
        },
        {
          "tip": "Roots go down and toward water. Shoots go up and toward light."
        }
      ],
      "fastTips": [
        "Shoots are positively phototropic and negatively geotropic. Roots are positively geotropic.",
        "Auxin is made in the tip and it makes shoot cells on the shaded side grow longer.",
        "A nastic movement does not depend on the direction of the stimulus."
      ],
      "questions": []
    },
    {
      "id": "foodwebs",
      "title": "Food chains, food webs and energy flow",
      "summary": "Producers and consumers, trophic levels, pyramids and the flow of energy through an ecosystem.",
      "lesson": [
        {
          "h": "Producers and consumers"
        },
        {
          "p": "A food chain shows the transfer of food and energy from one organism to another. It starts with a producer, usually a green plant, which makes food by photosynthesis. The arrows point in the direction of the flow of energy, from the organism eaten to the one that eats it. A food web is made of many food chains joined together, which shows that most animals feed on more than one thing."
        },
        {
          "table": {
            "head": [
              "Level",
              "Name",
              "Example"
            ],
            "rows": [
              [
                "First",
                "Producer",
                "Grass"
              ],
              [
                "Second",
                "Primary consumer (herbivore)",
                "Grasshopper"
              ],
              [
                "Third",
                "Secondary consumer (carnivore)",
                "Frog"
              ],
              [
                "Fourth",
                "Tertiary consumer",
                "Snake"
              ],
              [
                "Last",
                "Top consumer",
                "Hawk"
              ]
            ]
          }
        },
        {
          "p": "Decomposers such as bacteria and fungi break down dead organisms and return the nutrients to the soil. Each step in a food chain is called a trophic level."
        },
        {
          "h": "Energy flow and pyramids"
        },
        {
          "p": "Energy enters the ecosystem as sunlight and the producers trap only a small part of it. At each trophic level, only about 10 percent of the energy passes to the next level. The rest is lost as heat in respiration, in movement, in waste and in parts that are not eaten. This is why a food chain seldom has more than five levels, and why there are fewer carnivores than herbivores. A pyramid of numbers shows the number of organisms at each level, and a pyramid of biomass shows their total mass. An exception is a tree supporting many insects, where the pyramid of numbers is inverted."
        },
        {
          "table": {
            "head": [
              "Pyramid",
              "What it shows",
              "Shape"
            ],
            "rows": [
              [
                "Numbers",
                "Number of organisms at each level",
                "Usually a pyramid, but inverted for a tree"
              ],
              [
                "Biomass",
                "Dry mass at each level",
                "Always a pyramid on land"
              ],
              [
                "Energy",
                "Energy at each level",
                "Always a pyramid"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "A producer holds 20 000 kJ of energy. About how much reaches the secondary consumer?",
            "steps": "About 10 percent passes to each next level. The primary consumer gets 2 000 kJ and the secondary consumer gets 10 percent of that, which is 200 kJ.",
            "a": "About 200 kJ"
          }
        },
        {
          "tip": "Draw the arrow from the food to the eater. A mistake in the direction of the arrow is a common way to lose a mark."
        }
      ],
      "fastTips": [
        "Arrows in a food chain point from the food to the eater.",
        "About 10 percent of the energy passes to the next trophic level.",
        "Food chains are short because energy is lost at each step."
      ],
      "questions": []
    },
    {
      "id": "cycles",
      "title": "Natural cycles: carbon, water and nitrogen",
      "summary": "The carbon cycle, the water cycle and the nitrogen cycle, including the bacteria involved.",
      "lesson": [
        {
          "h": "The carbon cycle"
        },
        {
          "p": "Carbon moves between the air and living things. Plants take in carbon dioxide for photosynthesis and build it into carbohydrates. Animals eat the plants and take in the carbon. Respiration by plants and animals, the decay of dead organisms and the burning of fuels return carbon dioxide to the air. About 0.04 percent of the air is carbon dioxide. Deforestation and the burning of fossil fuels raise this amount and add to global warming."
        },
        {
          "h": "The water cycle"
        },
        {
          "p": "The sun heats water in seas, rivers and the soil, and it evaporates. Plants add water vapour by transpiration. The vapour cools, condenses to form clouds and falls as rain, hail or snow. The water flows back to the sea or enters the soil. Forests help the cycle by returning vapour to the air and by holding soil water."
        },
        {
          "h": "The nitrogen cycle"
        },
        {
          "p": "Nitrogen makes up about 78 percent of the air, but plants cannot use it directly. They take it in as nitrates from the soil. Different bacteria change it from one form to another."
        },
        {
          "table": {
            "head": [
              "Process",
              "What happens",
              "Organism"
            ],
            "rows": [
              [
                "Nitrogen fixation",
                "Nitrogen gas becomes nitrates or ammonia",
                "Rhizobium in legume nodules and Azotobacter in soil. Lightning also fixes some"
              ],
              [
                "Decay",
                "Proteins in dead matter become ammonia",
                "Bacteria and fungi of decay"
              ],
              [
                "Nitrification",
                "Ammonia becomes nitrite and then nitrate",
                "Nitrosomonas then Nitrobacter"
              ],
              [
                "Denitrification",
                "Nitrate becomes nitrogen gas, so nitrogen is lost",
                "Pseudomonas"
              ],
              [
                "Assimilation",
                "Plants take in nitrates and make proteins",
                "Plants"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "A waterlogged soil loses nitrates and the crop grows poorly. Explain.",
            "steps": "Waterlogged soil has little oxygen, so denitrifying bacteria thrive. They change nitrates to nitrogen gas, which escapes.",
            "a": "Denitrification removes nitrates from the soil"
          }
        },
        {
          "tip": "For the nitrogen cycle, learn the order: fixation, decay, nitrification, assimilation and denitrification, with the bacteria beside each."
        }
      ],
      "fastTips": [
        "Respiration and decay return carbon dioxide to the air and photosynthesis removes it.",
        "Nitrogen fixing bacteria such as Rhizobium live in the root nodules of legumes.",
        "Denitrification removes nitrates from the soil and nitrification adds them."
      ],
      "questions": []
    },
    {
      "id": "relationships",
      "title": "Relationships between organisms",
      "summary": "Symbiosis, mutualism, commensalism, parasitism, predation and saprophytism.",
      "lesson": [
        {
          "h": "Types of relationship"
        },
        {
          "table": {
            "head": [
              "Relationship",
              "Effect on the partners",
              "Example"
            ],
            "rows": [
              [
                "Mutualism (symbiosis)",
                "Both gain",
                "Rhizobium in the nodules of beans. Algae and fungus in a lichen"
              ],
              [
                "Commensalism",
                "One gains and the other is not affected",
                "Orchids or epiphytes on a tree. Remora fish on a shark"
              ],
              [
                "Parasitism",
                "The parasite gains and the host is harmed",
                "Tapeworm in man, mistletoe on a tree, tick on a goat"
              ],
              [
                "Predation",
                "The predator kills and eats the prey",
                "Lion and antelope, hawk and chicken"
              ],
              [
                "Saprophytism",
                "Feeds on dead matter",
                "Mushroom on a log, bread mould"
              ],
              [
                "Competition",
                "Both are harmed by the shortage of a resource",
                "Weeds and a crop for light and water"
              ]
            ]
          }
        },
        {
          "h": "Examples of mutual relationships"
        },
        {
          "p": "In a lichen, the alga makes food by photosynthesis and the fungus supplies water and protection. In the nodule, the bacteria fix nitrogen for the bean and the bean supplies food to the bacteria. In the cow, bacteria in the rumen digest cellulose, and the cow gives them shelter and food."
        },
        {
          "p": "Some pairs are easy to confuse. In commensalism the host is neither helped nor harmed, but in parasitism it is harmed. In predation the prey is killed at once, but a parasite usually lives with its host for a long time."
        },
        {
          "example": {
            "q": "An orchid grows on the branch of a tree and takes nothing from it. Name the relationship.",
            "steps": "The orchid gains support and light. The tree is not harmed and gains nothing, so the relationship is commensalism.",
            "a": "Commensalism"
          }
        },
        {
          "tip": "To name a relationship, ask: who gains and who loses?"
        }
      ],
      "fastTips": [
        "In mutualism both partners gain. In commensalism one gains and the other is not harmed.",
        "In parasitism the host is harmed.",
        "Lichen is an alga and a fungus in a mutual relationship."
      ],
      "questions": []
    },
    {
      "id": "succession",
      "title": "Ecological succession",
      "summary": "Primary and secondary succession, the pioneer species and the climax community.",
      "lesson": [
        {
          "h": "What succession is"
        },
        {
          "p": "Ecological succession is the gradual change in the kinds of organisms in an area over time, until a stable community forms. Primary succession starts on a bare area where there has never been life, such as a new rock surface or a sand dune. Secondary succession starts on land that had life before, such as an abandoned farm or a burnt forest. It is faster because soil is already there."
        },
        {
          "h": "The stages"
        },
        {
          "table": {
            "head": [
              "Stage",
              "Organisms"
            ],
            "rows": [
              [
                "Pioneer",
                "Lichens and mosses grow on bare rock, break it down and add humus"
              ],
              [
                "Early",
                "Grasses and small herbs"
              ],
              [
                "Middle",
                "Shrubs and young trees"
              ],
              [
                "Climax",
                "A stable community of large trees, such as a rainforest"
              ]
            ]
          }
        },
        {
          "p": "Each stage changes the environment so that it suits the next one. The pioneer organisms must be able to live with little water and few nutrients. The climax community is the final stable community, and it depends on the climate of the area. In Nigeria, the climax in the south is the rainforest and in the north it is the grass savanna. Man can stop succession by farming, by bush burning and by grazing. The stage kept by such activity is called a plagioclimax."
        },
        {
          "example": {
            "q": "A farmer abandons his farm. After some years small trees appear. What kind of succession is this and why is it faster than on bare rock?",
            "steps": "It is secondary succession, because the land had life before. It is faster because the soil and seeds are already there.",
            "a": "Secondary succession, faster because soil is already present"
          }
        },
        {
          "tip": "Look for bare rock and lichens for primary succession. Look for abandoned farmland for secondary succession."
        }
      ],
      "fastTips": [
        "Primary succession starts on bare rock. Secondary succession starts on land that had life before.",
        "Lichens and mosses are the pioneers on rock.",
        "The climax community is stable and depends on climate."
      ],
      "questions": []
    },
    {
      "id": "populations",
      "title": "Population studies and competition",
      "summary": "Population density, growth, limiting factors, sampling methods and competition between organisms.",
      "lesson": [
        {
          "h": "What a population is"
        },
        {
          "p": "A population is a group of organisms of the same species living in the same place at the same time. A community is all the populations in a habitat. The population density is the number of individuals per unit area. A population increases by birth and immigration and decreases by death and emigration. The size is kept in balance by limiting factors such as food, water, space, disease, predators and competition."
        },
        {
          "h": "Sampling"
        },
        {
          "table": {
            "head": [
              "Method",
              "Used for",
              "How it works"
            ],
            "rows": [
              [
                "Quadrat",
                "Plants and slow moving animals",
                "A square frame is placed at random many times and the organisms inside are counted"
              ],
              [
                "Transect",
                "Change along a gradient",
                "A line is stretched across the habitat and the organisms along it are recorded"
              ],
              [
                "Capture, mark, release, recapture",
                "Mobile animals",
                "Animals are caught, marked and released, and a second sample is caught later"
              ]
            ]
          }
        },
        {
          "formula": [
            "Population estimate = (M × N) ÷ R",
            "M = number marked in the first catch",
            "N = total number in the second catch",
            "R = number marked in the second catch"
          ]
        },
        {
          "h": "Competition and niche"
        },
        {
          "p": "Competition is the struggle of organisms for the same limited resource. It is within a species (intraspecific) or between different species (interspecific). Examples are weeds and crops competing for light, water and minerals. A niche is the role of an organism in the community. Two species cannot share the same niche in the same habitat for long, because one will out compete the other."
        },
        {
          "example": {
            "q": "In a mark and recapture study, 40 fish are marked. A later catch of 50 fish has 10 marked fish. Estimate the population.",
            "steps": "Estimate = (M × N) ÷ R = (40 × 50) ÷ 10 = 200.",
            "a": "200 fish"
          }
        },
        {
          "tip": "Pick the method from the animal. Use a quadrat for plants and mark and recapture for moving animals."
        }
      ],
      "fastTips": [
        "Population density is the number of individuals per unit area.",
        "Estimate = (marked in first catch × total in second catch) ÷ marked in second catch.",
        "Competition is the struggle for a limited resource."
      ],
      "questions": []
    },
    {
      "id": "transport",
      "title": "Transport in plants and the movement of substances",
      "summary": "Diffusion, osmosis, active transport, absorption of water, transpiration and the movement of food in plants.",
      "lesson": [
        {
          "h": "Movement across membranes"
        },
        {
          "table": {
            "head": [
              "Process",
              "Meaning",
              "Energy needed"
            ],
            "rows": [
              [
                "Diffusion",
                "Movement of particles from a high to a low concentration",
                "No"
              ],
              [
                "Osmosis",
                "Movement of water through a partially permeable membrane from a dilute to a concentrated solution",
                "No"
              ],
              [
                "Active transport",
                "Movement of particles against a concentration gradient",
                "Yes, from respiration"
              ]
            ]
          }
        },
        {
          "p": "A plant cell in water takes in water by osmosis and becomes turgid. In a strong salt solution it loses water and becomes flaccid, and the membrane pulls away from the cell wall, which is called plasmolysis. Animal cells have no cell wall, so they burst in pure water. Root hair cells take in mineral salts by active transport."
        },
        {
          "h": "Water movement in a plant"
        },
        {
          "p": "Water enters the root hairs by osmosis, crosses the cortex and enters the xylem. It then moves up the stem to the leaves. The forces include root pressure from below, capillarity and, most important, the pull of transpiration. Transpiration is the loss of water vapour from the leaves, mainly through the stomata. It cools the plant and keeps up the flow of water and minerals, but it can cause wilting in hot dry weather."
        },
        {
          "table": {
            "head": [
              "Factor",
              "Effect on transpiration"
            ],
            "rows": [
              [
                "Temperature",
                "Higher temperature increases it"
              ],
              [
                "Wind",
                "Increases it"
              ],
              [
                "Humidity",
                "Higher humidity decreases it"
              ],
              [
                "Light",
                "Increases it because the stomata open"
              ],
              [
                "Soil water",
                "Less water lowers it"
              ]
            ]
          }
        },
        {
          "p": "Food made in the leaves is moved as sucrose in the phloem to the roots, fruits and growing points. This is called translocation, and it needs energy."
        },
        {
          "example": {
            "q": "A plant cell is placed in a strong salt solution. Describe what happens.",
            "steps": "The solution outside is more concentrated, so water leaves the cell by osmosis. The cell loses turgor and the membrane shrinks away from the cell wall.",
            "a": "The cell becomes plasmolysed"
          }
        },
        {
          "tip": "Water always moves toward the more concentrated solution in osmosis."
        }
      ],
      "fastTips": [
        "Osmosis is the movement of water through a partially permeable membrane from a dilute to a concentrated solution.",
        "Transpiration pulls water up the xylem and is increased by heat, wind and low humidity.",
        "Food moves in the phloem by translocation."
      ],
      "questions": []
    },
    {
      "id": "circulation",
      "title": "Circulatory system and blood",
      "summary": "The heart, blood vessels, blood components, blood groups, and the lymphatic system.",
      "lesson": [
        {
          "h": "The heart and the vessels"
        },
        {
          "p": "In a mammal the blood flows in a double circulation. Blood goes from the heart to the lungs and back, which is the pulmonary circulation. It then goes from the heart to the body and back, which is the systemic circulation. The heart has four chambers. The right side receives deoxygenated blood from the body and sends it to the lungs. The left side receives oxygenated blood from the lungs and sends it to the body. The left ventricle has a thicker wall because it pumps blood all over the body. Valves stop the blood from flowing backward."
        },
        {
          "table": {
            "head": [
              "Vessel",
              "Direction of flow",
              "Features"
            ],
            "rows": [
              [
                "Artery",
                "Away from the heart",
                "Thick, elastic wall and a narrow channel. Blood is under high pressure. Carries oxygenated blood, except the pulmonary artery"
              ],
              [
                "Vein",
                "Toward the heart",
                "Thin wall, wide channel and valves. Carries deoxygenated blood, except the pulmonary vein"
              ],
              [
                "Capillary",
                "Between arteries and veins",
                "One cell thick and allows exchange of substances"
              ]
            ]
          }
        },
        {
          "h": "Blood"
        },
        {
          "table": {
            "head": [
              "Component",
              "Function"
            ],
            "rows": [
              [
                "Red blood cells",
                "Carry oxygen with haemoglobin. They have no nucleus"
              ],
              [
                "White blood cells",
                "Fight germs by engulfing them or by making antibodies"
              ],
              [
                "Platelets",
                "Help the blood to clot"
              ],
              [
                "Plasma",
                "Carries digested food, hormones, urea and carbon dioxide"
              ]
            ]
          }
        },
        {
          "p": "Blood groups are A, B, AB and O. Group O is the universal donor because it has no antigens and group AB is the universal recipient. The rhesus factor is also important in pregnancy. The lymphatic system collects tissue fluid, called lymph, and returns it to the blood. The lymph nodes contain white cells that remove germs."
        },
        {
          "example": {
            "q": "Why is the wall of the left ventricle thicker than that of the right ventricle?",
            "steps": "The left ventricle pumps blood to the whole body, which is a long way and needs high pressure. The right ventricle pumps blood only to the nearby lungs.",
            "a": "It pumps blood to the whole body"
          }
        },
        {
          "tip": "The word artery means away from the heart and vein means toward the heart. Do not judge by the oxygen in the blood."
        }
      ],
      "fastTips": [
        "Arteries carry blood away from the heart and veins carry blood toward it.",
        "Group O is the universal donor and group AB is the universal recipient.",
        "The left ventricle is thicker because it pumps blood to the whole body."
      ],
      "questions": []
    }
  ]
};
