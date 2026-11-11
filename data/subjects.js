// Subject information: names, covers, real exam size and fast tips.
// `examQuestions` is how many questions JAMB sets in that subject (60 for Use of English, 40 for the others),
// according to the third party guides we checked. Confirm on the official JAMB portal.
// Lessons and practice questions live in data/subjects/<id>.js and are added to SW_CONTENT.

var SW_SUBJECTS = {
  english: {
    name: "Use of English", short: "English", cover: "assets/images/subject-english.jpg", examQuestions: 60, compulsory: true,
    blurb: "Comprehension, concord, vocabulary, tenses and idioms. Every candidate writes it.",
    tips: [
      "For passage questions, read the questions first, then read the passage looking for the answers.",
      "For vocabulary, put each option into the sentence and see which one keeps the meaning.",
      "For concord, find the real subject of the verb and ignore the words that come between them.",
      "For oral English, say each word aloud in your head before you choose."
    ]
  },
  mathematics: {
    name: "Mathematics", short: "Maths", cover: "assets/images/subject-mathematics.jpg", examQuestions: 40,
    blurb: "Indices, quadratics, percentages, logarithms, probability, calculus and statistics.",
    tips: [
      "Put the options back into the equation. It is often faster than solving from scratch.",
      "Learn squares up to 20 and cubes up to 10 by heart. They save seconds in many questions.",
      "Write each step on paper. Most lost marks come from small slips in your head.",
      "Check units and the question word, such as area or perimeter, before you pick an option."
    ]
  },
  physics: {
    name: "Physics", short: "Physics", cover: "assets/images/subject-physics.jpg", examQuestions: 40,
    blurb: "Motion, forces, energy, heat and electricity.",
    tips: [
      "List what is given and what is asked, with units, before you choose a formula.",
      "Check your formula by units. If the units do not match, the formula is wrong.",
      "Convert units first: grams to kilograms, minutes to seconds, Celsius to kelvin.",
      "When g is not given, JAMB style questions usually use 10 m/s². Read the question for the value."
    ]
  },
  chemistry: {
    name: "Chemistry", short: "Chemistry", cover: "assets/images/subject-chemistry.jpg", examQuestions: 40,
    blurb: "Atoms, bonding, the mole, acids and bases and organic chemistry.",
    tips: [
      "Balance the equation first. Mole ratios only work from a balanced equation.",
      "Learn the moles triangle: moles = mass divided by molar mass.",
      "Remember that one mole of any gas occupies 22.4 dm³ at s.t.p.",
      "Learn the electrochemical series and the group trends. Many recall questions come from them."
    ]
  },
  biology: {
    name: "Biology", short: "Biology", cover: "assets/images/subject-biology.jpg", examQuestions: 40,
    blurb: "Cells, nutrition, genetics, ecology and classification.",
    tips: [
      "Learn each organelle with its one line function. Recall questions repeat often.",
      "For genetics, always draw the Punnett square. Never guess the ratio.",
      "Use keywords in the question to remove two options quickly, then choose between the last two.",
      "Learn the main groups of living things with one example of each."
    ]
  },
  economics: { name: "Economics", short: "Economics", cover: "assets/images/subject-economics.jpg", examQuestions: 40,
    blurb: "Demand and supply, elasticity, national income, money and banking, and Nigerian economic issues.",
    tips: ["Draw the demand and supply curve before you answer. Most shift questions are solved by one small sketch.", "Learn each definition with one example. JAMB likes to test the difference between two similar terms.", "In calculation questions, write the formula first, for example elasticity equals percentage change in quantity divided by percentage change in price.", "Watch the words 'ceteris paribus' and 'in the short run'. They change the correct answer."] },
  government: { name: "Government", short: "Government", cover: "assets/images/subject-government.jpg", examQuestions: 40,
    blurb: "Basic concepts, constitutions, arms of government, federalism, democracy and Nigerian political history.",
    tips: ["Learn each concept with a Nigerian example, such as federalism with the 1954 constitution.", "Separate similar terms: power, authority and legitimacy; unitary and federal.", "For dates and constitutions, build a simple timeline: 1914, 1922, 1946, 1951, 1954, 1960, 1963, 1979, 1999.", "Read every option. Statement questions with I, II and III often hide one wrong statement."] },
  history: { name: "History", short: "History", cover: "assets/images/subject-history.jpg", examQuestions: 40,
    blurb: "Nigerian and African history: early states, colonial rule, nationalism, independence and the First Republic.",
    tips: ["Build a timeline and learn the key dates in order. Many questions test what came before or after.","Link each leader or event to its cause and its result.","Watch words like first, last and only in a question.","Read statement questions carefully. One wrong date makes a whole statement false."] },
  geography: { name: "Geography", short: "Geography", cover: "assets/images/subject-geography.jpg", examQuestions: 40,
    blurb: "Physical geography, maps and weather, population, Nigerian regions and resources.",
    tips: ["Practise scale and bearing questions with a ruler and a pencil.","Learn each climate type with the places where it is found.","Link every resource to the region where it is found.","In statement questions, test each statement alone before you pick."] },
  literature: { name: "Literature in English", short: "Literature", cover: "assets/images/subject-literature.jpg", examQuestions: 40,
    blurb: "Literary terms, prose, drama, poetry and the set texts, including The Lekki Headmaster.",
    tips: ["Learn each literary term with one short example.","For set texts, know the characters, setting, plot and theme.","Read poetry questions twice: first for meaning, then for devices.","Link every device to its effect on the reader."] },
  agriculture: { name: "Agricultural Science", short: "Agric", cover: "assets/images/subject-agriculture.jpg", examQuestions: 40,
    blurb: "Soil, crops, livestock, farm tools and agricultural economics.",
    tips: ["Learn each crop with its region, use and common pest.","Separate similar terms such as organic and inorganic manure.","For calculations, write the formula first and keep units in view.","Match each disease to its animal and its cause."] },
  "crk": { name: "Christian Religious Studies", short: "CRS", cover: "assets/images/subject-crk.svg", examQuestions: 40, blurb: "The Old and New Testaments, the life and teachings of Jesus, the early church and Christian moral principles.", tips: ["Study definitions with examples.", "Compare related concepts carefully.", "Practise questions and review every explanation."] },
  "irk": { name: "Islamic Studies", short: "IRS", cover: "assets/images/subject-irk.svg", examQuestions: 40, blurb: "The Qur\u2019an, Hadith, the life of Prophet Muhammad, Islamic worship and moral conduct.", tips: ["Study definitions with examples.", "Compare related concepts carefully.", "Practise questions and review every explanation."] },
  "french": { name: "French", short: "French", cover: "assets/images/subject-french.svg", examQuestions: 40, blurb: "French grammar, vocabulary, comprehension, everyday communication and Francophone culture.", tips: ["Study definitions with examples.", "Compare related concepts carefully.", "Practise questions and review every explanation."] },
  "fine-art": { name: "Fine Art", short: "Fine Art", cover: "assets/images/subject-fine-art.svg", examQuestions: 40, blurb: "Elements and principles of design, drawing, colour theory, art history, sculpture and applied arts.", tips: ["Study definitions with examples.", "Compare related concepts carefully.", "Practise questions and review every explanation."] },
  commerce: { name: "Commerce", short: "Commerce", cover: "assets/images/subject-commerce.jpg", examQuestions: 40,
    blurb: "Trade, the chain of distribution, business units, banking, insurance, transport and advertising.",
    tips: ["Learn each term with a Nigerian example.","Separate similar terms: retailer and wholesaler, insurer and insured.","Draw the chain of distribution when a question asks about middlemen.","Check whether a question asks about a benefit or a limit."] },
  accounting: { name: "Principles of Accounts", short: "Accounts", cover: "assets/images/subject-accounting.jpg", examQuestions: 40,
    blurb: "Double entry, the cash book, ledgers, the trial balance and simple final accounts.",
    tips: ["Debit the receiver and credit the giver. Say it before every entry.","A trial balance that balances does not prove that every entry is right.","Learn the layout of the cash book and the ledger.","Check each calculation twice before you pick an option."] }
};

// General exam tips shown on the Tips page.
var SW_GENERAL_TIPS = [
  { title: "Know your pace", body: "The UTME gives 2 hours for 180 questions. That is about 40 seconds a question. If a question is taking more than a minute, flag it and move on." },
  { title: "Answer every question", body: "The guides we checked say wrong answers are not penalised in the UTME, so never leave a question blank. Confirm this on the official JAMB site." },
  { title: "Easy first, hard later", body: "Do the questions you are sure about first. This banks marks and builds confidence. Come back to flagged questions with the time you saved." },
  { title: "Remove options, do not guess blindly", body: "Cross out the options you know are wrong. Even removing one option improves your chance, and removing two makes it a coin toss." },
  { title: "Read the last line first", body: "In long questions, read what is being asked before the details. You will then read the details with a purpose." },
  { title: "Practise on a computer", body: "The UTME is a computer based test. Use the ScoreWise exam practice so the screen, the timer and the question palette feel familiar on the day." },
  { title: "Study the syllabus, not the whole textbook", body: "JAMB questions come from its official syllabus. If a topic is not in the syllabus, it is very unlikely to be asked." },
  { title: "Learn from every mistake", body: "After each practice, read the correction for every question you missed. Understanding why you missed it is worth more than doing ten new questions." }
];
