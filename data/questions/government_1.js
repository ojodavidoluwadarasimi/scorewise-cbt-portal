// Government questions in JAMB style: similar terms, statement questions, timeline recall and seat calculations.
(function () {
  function c(q, a, b, d, e, expl, trap, vs, level) {
    var o = { q: q, options: [a, b, d, e], answer: 0, explanation: expl };
    if (trap) o.trap = trap;
    if (level) o.level = level;
    if (vs) o.variants = vs.map(function (v) { return { q: v[0], options: [v[1], v[2], v[3], v[4]], answer: 0, explanation: v[5] }; });
    return o;
  }
  function st(q, opts, ans, expl, trap, level) { var o = { q: q, options: opts, answer: ans, explanation: expl }; if (trap) o.trap = trap; if (level) o.level = level; return o; }
  var Q = {};

  Q.concepts = [
    c("A group seizes power by force, and most citizens refuse to accept it as rightful. Which quality is the group lacking?", "Legitimacy", "Power", "Sovereignty", "Force",
      "The group has power because it can force obedience. What is missing is legitimacy, the acceptance of its rule by the people.", "Power and legitimacy are different. Power is ability, legitimacy is acceptance.",
      [["A government keeps its laws in force through the army, but the people see it as illegal. Which concept is weak?", "Legitimacy", "Authority by force", "Territory", "Population", "A government that rules by force has power, but if the people reject it, its legitimacy is weak."],
       ["Soldiers take over the radio station and declare a new government, yet the public ignores the orders. What do they lack?", "Legitimacy", "Weapons", "Territory", "A flag", "They have the physical power to take over buildings, but the public does not accept their right to rule, so they lack legitimacy."]]),
    st("Which of these is NOT a feature of a state?", ["A common language for all citizens", "A permanent population", "A defined territory", "Sovereignty"], 0,
      "A state needs population, territory, government and sovereignty. A common language is a feature of some nations, but states such as Nigeria have many languages.", "A nation and a state are not the same thing. Language and culture belong to the nation."),
    st("Consider these statements. I. A nation can exist without a state. II. A state can contain more than one nation. III. Every state has exactly one nation. Which are correct?", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Kurds or Yoruba people, for example, are described as nations. A state such as Nigeria holds many ethnic nations. Statement III is false.", "Watch words such as every and exactly. They often make a statement wrong."),
    c("A police officer on duty tells a driver to stop. The right to give this order is best called", "Authority", "Sovereignty", "Legitimacy", "Influence",
      "Authority is the recognised right to give orders. The officer acts under the law.", "Authority is the legal right. Power is the ability to make someone obey.",
      [["A judge gives a ruling that must be obeyed because the law says so. This is an example of", "Authority", "Force", "Sovereignty", "Propaganda", "A judge has the recognised legal right to command in court. That is authority."]]),
    c("The supreme and final power of a state to make and enforce laws within its territory is called", "Sovereignty", "Legitimacy", "Authority", "Nationalism",
      "Sovereignty is supreme power, internal and external. Internally it means supremacy over all persons, externally it means freedom from outside control.", "Sovereignty is supreme. Authority can be delegated, but sovereignty cannot be shared in the same sense."),
    st("A country has agreed that a foreign power will approve all its laws. Which feature of the state is weakened?", ["Sovereignty", "Population", "Territory", "Language"], 0,
      "If another power can control its laws, the state does not enjoy external sovereignty, which is freedom from outside control."),
    st("Which of the following thinkers is linked with the early development of the theory of sovereignty?", ["Jean Bodin", "Montesquieu", "A. V. Dicey", "John Locke only"], 0,
      "Jean Bodin and later John Austin developed the idea of sovereignty. Montesquieu is linked with separation of powers and Dicey with the rule of law.", "Match thinkers with ideas: Bodin and sovereignty, Montesquieu and separation of powers, Dicey and rule of law."),
    st("Which statement best separates a nation from a state?", ["A nation is a cultural group, while a state is a political unit with a government", "A nation has a government, but a state does not", "A state is always smaller than a nation", "They mean exactly the same thing"], 0,
      "A nation is tied together by culture, language and history. A state is organised politically with territory, population, government and sovereignty."),
    st("In which of these cases is a ruler said to have both authority and legitimacy?", ["A president who won a free election and acts under the constitution", "A coup leader who has not been accepted", "A governor who ignores a court order", "A chief who takes land by force"], 0,
      "Authority comes from the law and legitimacy from acceptance. The elected president has both.", null, "uni")
  ];

  Q.constitutions = [
    c("Which Nigerian constitution first introduced the elective principle?", "Clifford Constitution of 1922", "Richards Constitution of 1946", "Macpherson Constitution of 1951", "Lyttelton Constitution of 1954",
      "The 1922 Clifford Constitution allowed a few members of the Legislative Council to be elected, from Lagos and Calabar.", "Elective principle means elections for the first time, not self government. The year is 1922.",
      [["Elections to the Legislative Council were first allowed in Nigeria under which constitution?", "Clifford Constitution", "Richards Constitution", "Independence Constitution", "Republican Constitution", "The Clifford Constitution of 1922 first allowed a limited number of Africans to be elected, from Lagos and Calabar."],
       ["Which of the following brought the first elected Africans into the Legislative Council of Nigeria?", "The 1922 Constitution", "The 1946 Constitution", "The 1963 Constitution", "The 1979 Constitution", "The Clifford Constitution of 1922 introduced elected members."]]),
    c("Which constitution formally introduced federalism in Nigeria?", "Lyttelton Constitution of 1954", "Clifford Constitution of 1922", "Richards Constitution of 1946", "Republican Constitution of 1963",
      "The Lyttelton Constitution of 1954 made Nigeria a federation. Regional governments were given real powers.", "Richards created the regions, but Lyttelton made the country federal.",
      [["In which year did Nigeria become a federation under a new constitution?", "1954", "1922", "1946", "1979", "The Lyttelton Constitution of 1954 introduced federalism."]]),
    st("Which of these pairs of constitution and feature is correctly matched? I. Clifford, elective principle. II. Richards, three regions. III. Macpherson, presidential system.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Clifford began elections, Richards created the regions and regional assemblies, but the presidential system came in 1979, not with Macpherson."),
    c("The 1979 Constitution of Nigeria introduced", "A presidential system of government", "A parliamentary system", "Regional governments", "A one party system",
      "The 1979 Constitution replaced the parliamentary system with a presidential system, partly modelled on that of the United States.", "The parliamentary system belongs to the First Republic, up to the 1960s.",
      [["Which system of government replaced the parliamentary system in the 1979 Constitution?", "Presidential system", "Confederal system", "Military system", "Unitary parliamentary system", "The 1979 Constitution created the offices of President and Vice President, so Nigeria became presidential."]]),
    st("Which of the following is NOT true of a written constitution?", ["It cannot be amended", "It is contained mainly in one document", "Nigeria has one", "The United States has one"], 0,
      "A written constitution can be amended, though the process may be hard. Being written does not mean it is rigid.", "Written does not always mean rigid, and unwritten does not always mean flexible."),
    st("Nigeria became independent in", ["1960", "1954", "1963", "1966"], 0, "Nigeria became independent on 1 October 1960, and became a republic in 1963.", "Independence is 1960. Republic status is 1963."),
    st("Which date and event are correctly paired?", ["1914, amalgamation of North and South", "1922, creation of three regions", "1946, introduction of the presidential system", "1963, independence from Britain"], 0,
      "Lord Lugard amalgamated the North and the South in 1914. The three regions came in 1946, the presidential system in 1979 and independence in 1960."),
    st("A constitution that is easy to amend, such as an act of parliament, is described as", ["Flexible", "Rigid", "Federal", "Unitary"], 0, "A flexible constitution can be changed by the ordinary law making process. A rigid one needs a special procedure.", null, "uni")
  ];

  Q.arms = [
    c("The courts declare a minister's order unconstitutional. This is an example of", "Checks and balances", "Absolute separation of powers", "Fusion of powers", "Rule by decree",
      "The judiciary has checked the executive. Checks and balances allows one arm to limit another.", "Separation of powers does not mean the arms never interact.",
      [["The National Assembly refuses to approve part of the budget the president sent. Which principle is shown?", "Checks and balances", "Federalism", "Rule of law", "Sovereignty", "The legislature has checked the executive."],
       ["A president refuses to sign a bill passed by the legislature. This shows", "Checks and balances", "Judicial review", "Fusion of power", "Bicameralism", "The executive has checked the legislature by withholding assent."]]),
    st("The Senate of Nigeria has how many members?", ["109", "360", "36", "469"], 0, "Each of the 36 states has three Senators, and the Federal Capital Territory has one, giving 109.", "The House of Representatives has 360 members. Do not mix the two."),
    st("Which of these is NOT a function of the judiciary?", ["Making laws for the country", "Interpreting laws", "Settling disputes", "Reviewing the acts of other arms"], 0,
      "Law making belongs to the legislature. The judiciary interprets the law and settles disputes."),
    st("Montesquieu is best known for", ["Separation of powers", "The rule of law", "Sovereignty", "The social contract only"], 0, "Montesquieu argued that power should be shared among different bodies to prevent tyranny. Dicey is linked with the rule of law."),
    st("Consider these statements on the rule of law. I. No one is above the law. II. No one can be punished without a fair trial. III. Rulers may ignore the courts in an emergency. Which are correct?", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Rule of law means all are equal before the law and fair trial is guaranteed. III is false, because rulers must obey the courts."),
    c("A legislature with two chambers is described as", "Bicameral", "Unicameral", "Federal", "Unitary",
      "Bicameral means two houses. Nigeria has the Senate and the House of Representatives.", "Uni means one, bi means two.",
      [["Nigeria's National Assembly consists of two houses. Such a system is called", "Bicameral", "Unicameral", "Confederal", "Parliamentary", "Two chambers make a bicameral legislature."]]),
    st("Which arm of government carries out and enforces laws?", ["The executive", "The legislature", "The judiciary", "The electoral commission"], 0, "The executive, headed by the President in Nigeria, implements laws. Civil servants help it."),
    st("Why do many countries prefer an independent judiciary? ", ["It protects citizens from abuse of power", "It makes laws faster", "It reduces taxes", "It controls the army"], 0, "An independent judiciary can check the other arms and protect rights, which supports the rule of law.", null, "uni")
  ];

  Q.federalism = [
    c("Which of the following is a feature of a federal system?", "Division of powers between central and state governments by the constitution", "All power held by the central government", "States keep full sovereignty", "No written constitution",
      "In a federation the constitution divides power between levels, and each is independent in its own area.", "If the centre can take power away at will, the system is unitary.",
      [["The constitution divides power between the national government and state governments, each independent in its area. This describes", "Federalism", "A unitary state", "A confederation", "Autocracy", "That is the basic meaning of federalism."]]),
    st("Which of these countries is a unitary state?", ["Ghana", "Nigeria", "The United States", "Canada"], 0, "Ghana has a strong centre from which local units get power. Nigeria, the United States and Canada are federations.", "Learn two examples of each: federal (Nigeria, USA) and unitary (Ghana, UK)."),
    st("Consider these. I. In a unitary system, local units get power from the centre. II. A confederation keeps the sovereignty of members. III. Federations have no written constitution. Which are correct?", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "I and II are true. Federations usually have a written and rigid constitution, so III is false."),
    c("Who described democracy as government of the people, by the people and for the people?", "Abraham Lincoln", "Montesquieu", "John Austin", "Jean Bodin",
      "The phrase is from Abraham Lincoln, in the Gettysburg Address.", "Do not link it with thinkers of the state. It is a statement about democracy.",
      [["The statement 'government of the people, by the people, for the people' is associated with", "Abraham Lincoln", "A. V. Dicey", "Karl Marx", "Lord Lugard", "It is Lincoln's description of democracy."]]),
    st("Which of these is NOT a feature of democracy?", ["Rule by one person without elections", "Regular free elections", "Freedom of speech", "Protection of citizens' rights"], 0, "Democracy means rule by the people. Rule by one person without elections is not democratic."),
    st("A system in which citizens elect people to decide for them is called", ["Representative democracy", "Direct democracy", "Monarchy", "Oligarchy"], 0, "Direct democracy means people decide themselves. Representative democracy means they elect others."),
    st("A federal system usually needs an independent court because", ["Disputes may arise over which level of government has power", "It makes laws for states", "It collects revenue", "It elects the president"], 0, "A Supreme Court settles disputes between the levels of government over their powers."),
    st("Which is the main weakness of a confederation?", ["The central body is weak because members keep sovereignty", "It has too much central power", "It has no member states", "It cannot have a constitution"], 0, "In a confederation, members keep their own sovereignty, so the centre depends on them.", null, "uni")
  ];

  Q.parties = [
    c("The right to vote is called", "Suffrage", "Franchise only for men", "Referendum", "Plebiscite",
      "Suffrage, or the franchise, is the right to vote. Universal adult suffrage extends it to all adult citizens apart from legal exceptions.", "A referendum is a vote on an issue. Suffrage is the right to vote itself.",
      [["The legal right of a citizen to vote in an election is known as", "Suffrage", "Recall", "Veto", "Manifesto", "That is the meaning of suffrage."]]),
    st("A party's published list of what it will do if elected is called a", ["Manifesto", "Constitution", "Charter", "Decree"], 0, "A manifesto is the party's published programme.", "A party's own constitution is different. It sets its rules."),
    st("Which of the following is NOT a function of political parties?", ["Making judicial decisions", "Presenting candidates for election", "Educating voters", "Acting as opposition"], 0, "Courts, not parties, make judicial decisions."),
    st("In a simple majority (first past the post) system, the winner is the candidate who", ["Gets the highest number of votes", "Gets more than half of the votes", "Gets all the votes", "Gets the most seats in each state"], 0, "Under first past the post, the highest number of votes wins even if it is under half.", "More than half is the rule for an absolute majority or run off system."),
    { gen: function (R, S) { var A = R.pick([40, 42, 45]), B = R.pick([30, 33, 35]), C = 100 - A - B; return {
        q: "In an election, candidate A gets " + A + " percent of the votes, B gets " + B + " percent and C gets " + C + " percent. Under a simple majority system, who wins?",
        correct: "Candidate A, with " + A + " percent", wrong: S.distract("Candidate A, with " + A + " percent", ["There is a run off between A and B", "Candidate B, with " + B + " percent", "Nobody wins, since no one has more than half", "Candidate C, with " + C + " percent"]),
        explanation: "Simple majority means the highest number of votes wins. A leads with " + A + " percent, so A wins without a second round.", steps: ["Compare " + A + ", " + B + " and " + C + ".", "The highest is " + A + ".", "Simple majority needs no more than the highest, so A wins."], trap: "A run off only applies when the rule is an absolute majority." }; } },
    { gen: function (R, S) { var T = R.pick([100, 200, 300]), pa = R.pick([50, 30, 40]), pb = 100 - pa, sa = T * pa / 100, sb = T * pb / 100; return {
        q: "A legislature has " + T + " seats shared by proportional representation. Party A wins " + pa + " percent of the votes and party B wins " + pb + " percent. How many seats does party A get?",
        correct: String(sa), wrong: S.distract(String(sa), [String(sb), String(T), String(T / 2), String(sa + 10)]),
        explanation: "Seats follow votes: " + pa + " percent of " + T + " is " + sa + ".", steps: ["Proportional representation matches seats to share of votes.", pa + " percent of " + T + " = " + sa + "."], trap: "Do not give the winner all the seats. That is the first past the post style, not proportional representation." }; } },
    st("Which body organises elections in Nigeria?", ["The Independent National Electoral Commission", "The National Assembly", "The Supreme Court", "The Code of Conduct Bureau"], 0, "INEC organises elections in Nigeria. Courts settle election petitions."),
    st("Which of the following is needed for a free and fair election? I. An impartial electoral body. II. Secret ballot. III. Banning opposition parties.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0, "Fairness needs an impartial body and a secret ballot. Banning the opposition destroys fairness."),
    st("A system in which a second round is held if no candidate wins more than half of the votes is the", ["Absolute majority or run off system", "First past the post", "Proportional representation", "Open primary"], 0, "A run off is used when no one reaches the required majority.", null, "uni")
  ];

  // ---------- Additional verified foundational practice items ----------
  Q.concepts.push({ q: 'The supreme legal authority of a state is called', options: ['sovereignty', 'franchise', 'pressure', 'citizenship'], answer: 0, explanation: 'Sovereignty is the supreme legal authority of a state within its territory and independence externally.', level: "jamb" });
  Q.constitutions.push({ q: 'A constitution contained in one formal document is described as', options: ['written', 'unwritten', 'customary only', 'flexible only'], answer: 0, explanation: 'A written constitution is codified in a formal document or a set of formal documents.', level: "jamb" });
  Q.arms.push({ q: 'The primary function of the legislature is to', options: ['make laws', 'interpret laws', 'execute laws', 'conduct elections'], answer: 0, explanation: 'The legislature debates, makes and amends laws. The executive implements laws and the judiciary interprets them.', level: "jamb" });

  // ---------- Forms of government and systems of governance ----------
  Q.forms_systems = [
    c("Rule by a single hereditary ruler, such as a king or queen, describes which form of government?", "Monarchy", "Oligarchy", "Aristocracy", "Republicanism",
      "A monarchy is rule by one hereditary ruler. It may be absolute or constitutional.", "An aristocracy is rule by a small 'best qualified' class, not necessarily one hereditary ruler.",
      [["A country is ruled by a king whose position passes down by inheritance. This is", "Monarchy", "Oligarchy", "Autocracy", "Theocracy", "Monarchy is defined by hereditary rule by one person."]]),
    c("Rule by a small, wealthy or powerful group acting mainly in its own interest is called", "Oligarchy", "Monarchy", "Democracy", "Theocracy",
      "An oligarchy is government by a small group, usually serving its own interest.", "Do not confuse oligarchy (a small ruling group) with aristocracy (a class seen as the 'best qualified')."),
    c("Rule by one person with unlimited power, not bound by law or elections, is", "Autocracy", "Republicanism", "Aristocracy", "Federalism",
      "An autocrat holds unlimited personal power with no legal or electoral check."),
    st("Which of the following best defines republicanism as a form of government?", ["The head of state is not hereditary but holds office through election for a fixed term", "The head of state must be a military officer", "Government is divided strictly between states", "Only one political party is allowed"], 0,
      "A republic replaces a hereditary monarch with an elected head of state serving a fixed term, as in Nigeria."),
    c("In a presidential system of government, the president", "Is both head of state and head of government, elected separately from the legislature", "Is chosen by and answerable to parliament", "Shares the role of head of state with a monarch", "Cannot be removed before the next election under any circumstance",
      "A presidential system fuses the head of state and head of government in one person, elected independently of the legislature, for a fixed term.", "A president can still be impeached; 'cannot be removed under any circumstance' is too strong a claim."),
    c("In a parliamentary system of government, the executive", "Is drawn from and remains in office only with the confidence of parliament", "Is elected separately from the legislature for a fixed term", "Is always a hereditary monarch", "Cannot be removed by a vote of no confidence",
      "In a parliamentary system, the prime minister and cabinet come from the legislature and can be removed through a vote of no confidence."),
    st("Which of these pairs correctly matches a form of government with its defining feature? I. Monarchy, hereditary rule. II. Oligarchy, rule by a small group. III. Democracy, rule by a single unelected ruler.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "I and II are correctly matched. Democracy means rule by the people, not by a single unelected ruler, so III is false."),
    st("A constitutional monarchy under a parliamentary system of governance combines which two features?", ["A hereditary head of state, and an elected prime minister answerable to parliament", "An elected head of state, and a hereditary prime minister", "No head of state at all, and a president elected directly", "A military head of state, and no legislature"], 0,
      "A constitutional monarchy keeps a hereditary monarch as head of state (a monarchy, by form), while real governing power rests with an elected prime minister accountable to parliament (a parliamentary system, by system of governance)."),
    st("Which of these is a weakness often associated with the presidential system of governance?", ["Possible deadlock between the president and the legislature", "Government falling whenever it loses a single vote", "No fixed term for the executive", "Total fusion of all three arms of government"], 0,
      "Because the president and the legislature are elected separately and neither depends on the other's confidence, they may disagree sharply and cause deadlock, especially over the budget or appointments.", null, "uni")
  ];

  // ---------- Citizenship ----------
  Q.citizenship = [
    c("Citizenship acquired because a person was born within the territory of a country, regardless of the parents' nationality, follows the principle of", "Jus soli", "Jus sanguinis", "Naturalisation", "Registration",
      "Jus soli (right of the soil) bases citizenship on place of birth.", "Jus sanguinis bases citizenship on descent (blood), not place of birth."),
    c("Citizenship acquired because a person's parents are citizens, even if the person was born abroad, follows the principle of", "Jus sanguinis", "Jus soli", "Naturalisation", "Deprivation",
      "Jus sanguinis (right of blood) bases citizenship on descent from citizen parents."),
    c("A long term resident alien who meets conditions such as years of residence and good character, and formally applies to become a citizen, is acquiring citizenship by", "Naturalisation", "Registration", "Birth", "Renunciation",
      "Naturalisation is the full, formal legal process open to qualifying long term resident aliens.", "Registration is a simplified route open mainly to specific categories, such as a spouse of a citizen."),
    st("Which of these is the voluntary giving up of one's own citizenship?", ["Renunciation", "Deprivation", "Naturalisation", "Registration"], 0,
      "Renunciation is voluntary. Deprivation is the compulsory removal of citizenship by the state."),
    st("Which category of citizen is generally most protected from having their citizenship compulsorily taken away (deprivation)?", ["Citizens by birth", "Naturalised citizens", "Citizens by registration", "Citizens by marriage alone"], 0,
      "Deprivation of citizenship is mainly a risk for naturalised or registered citizens found guilty of serious offences; citizens by birth enjoy the strongest protection."),
    st("Holding the citizenship of two countries at the same time is called", ["Dual citizenship", "Naturalisation", "Statelessness", "Renunciation"], 0, "Dual citizenship means holding two nationalities at once; Nigeria permits this for citizens by birth."),
    st("Which of the following is a duty of a citizen, rather than a right?", ["Paying taxes", "Freedom of speech", "The right to vote", "Protection under the law"], 0, "Paying taxes is a duty owed to the state. Freedom of speech, voting and legal protection are rights."),
    st("Which of these is an obligation of the state to its citizens, rather than a duty of citizens to the state?", ["Protecting life and property", "Obeying the law", "Paying taxes", "Voting in elections"], 0, "The state owes citizens protection, services and justice. Obeying laws, paying taxes and voting are duties of the citizen.", null, "uni")
  ];

  // ---------- Pre-colonial polities and imperialist penetration ----------
  Q.precolonial_colonial = [
    c("Which pre-colonial Nigerian political system was centralised under an Emir, supported by district and village heads?", "The Hausa/Fulani emirate system", "The Igbo village assembly system", "The Tiv lineage system", "The Yoruba council system",
      "The Hausa/Fulani emirate system, strengthened after the jihad led by Usman dan Fodio, was centralised under an Emir."),
    c("Among the pre-colonial Yoruba, which body could check or even remove an Oba who ruled badly?", "The Oyo Mesi, a council of chiefs", "The Emir in council", "The British Resident", "The Warrant Chiefs",
      "In old Oyo, the Oyo Mesi, a council of senior chiefs, could check the Oba's power and, in extreme cases, compel him to abdicate."),
    c("Which description best fits pre-colonial Igbo political organisation?", "Decentralised, with authority in village assemblies, councils of elders and title societies", "Centralised under a single powerful king", "Governed entirely by British appointed chiefs", "Organised as a strict monarchy with one capital",
      "Igbo communities were largely republican and decentralised, with decisions reached mainly by consensus among elders, age grades and title holders rather than by a single king."),
    st("The pre-colonial Tiv political system was organised mainly around", ["Kinship and lineage groups, with elders settling disputes", "A centralised emirate", "A single hereditary monarchy", "Colonial native courts"], 0,
      "The Tiv had no central monarchy; authority rested with lineage and kinship groups and their elders."),
    c("Which British company's revoked charter (in 1900) led to Britain taking direct control of its Nigerian territories?", "The Royal Niger Company", "The East India Company", "The British South Africa Company", "The Hudson's Bay Company",
      "George Goldie's Royal Niger Company administered parts of what became Nigeria until its charter was revoked in 1900, after which Britain ruled the area directly."),
    c("Britain's main method of colonial administration in Nigeria is best described as", "Indirect rule, governing through existing traditional rulers under British supervision", "Assimilation, making subjects culturally British with full citizenship", "Direct rule with no use of traditional rulers at all", "A policy identical to that used by France",
      "Britain's hallmark approach was indirect rule, using and supervising existing traditional authorities rather than replacing them outright.", "France, not Britain, pursued assimilation."),
    c("France's colonial policy of assimilation aimed mainly to", "Make colonial subjects culturally French, with some eligible for French citizenship", "Preserve every detail of indigenous traditional rule intact", "Grant full independence quickly to all French colonies", "Avoid any direct administrative involvement in the colonies",
      "Assimilation sought to turn colonial subjects into culturally French citizens, governed more directly than under British indirect rule."),
    st("Why did 'warrant chiefs' imposed by the British cause particular unrest among the Igbo?", ["The Igbo traditionally had no single centralised chieftaincy, so the imposed authority seemed illegitimate", "The Igbo had always been ruled by emirs", "Warrant chiefs were elected democratically by the people", "The Igbo welcomed the warrant chiefs without objection"], 0,
      "Indirect rule assumed a traditional ruler through whom to govern, but Igbo society was decentralised and consensus based, so the imposed warrant chiefs lacked traditional legitimacy, feeding unrest such as the 1929 Aba Women's Riot.", null, "uni")
  ];

  // ---------- Process of decolonization ----------
  Q.decolonization = [
    c("The National Council of Nigeria and the Cameroons (NCNC) is most associated with which nationalist leader?", "Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello", "Herbert Macaulay only",
      "Nnamdi Azikiwe was a leading figure of the NCNC, which campaigned broadly for Nigerian self rule.", "Awolowo is linked with the Action Group, and Bello with the Northern People's Congress."),
    c("The Action Group, strong in the Western Region during the independence struggle, was led by", "Obafemi Awolowo", "Nnamdi Azikiwe", "Abubakar Tafawa Balewa", "Ahmadu Bello",
      "Obafemi Awolowo led the Action Group, which championed regional development alongside the push for independence."),
    c("The Northern People's Congress (NPC), representing Northern Nigerian interests before independence, is associated with", "Ahmadu Bello and Abubakar Tafawa Balewa", "Nnamdi Azikiwe and Herbert Macaulay", "Obafemi Awolowo and Herbert Macaulay", "Kwame Nkrumah and Julius Nyerere",
      "Ahmadu Bello and Abubakar Tafawa Balewa were key figures of the Northern People's Congress."),
    st("Which of the following is an EXTERNAL factor, rather than an internal one, in Africa's process of decolonization?", ["The Second World War weakening the colonial powers", "The activities of Nigerian nationalist political parties", "Newspaper campaigns by local nationalists", "Strikes organised by Nigerian trade unions"], 0,
      "The World War is an external, global factor. Nationalist parties, local newspapers and local strikes are internal factors driven from within the colony."),
    st("Pan-Africanism, as a factor in decolonization, mainly refers to", ["The movement for the unity and liberation of African peoples across the continent", "A British policy of granting independence", "A purely economic trade agreement", "A system of direct colonial rule"], 0,
      "Pan-Africanism promoted solidarity and shared purpose among African nationalist movements, encouraging continental liberation."),
    c("Herbert Macaulay is chiefly remembered in Nigerian nationalist history for", "Founding some of Nigeria's earliest nationalist organisations and newspapers", "Leading the Action Group", "Drafting the 1979 Constitution", "Serving as Nigeria's first military Head of State",
      "Herbert Macaulay is often called a father of Nigerian nationalism for his early organisational and press work."),
    st("Which of these statements about decolonization is correct? I. Nationalist parties pushed for self government from within. II. The Second World War had no effect on African independence movements. III. Back-to-Africa movements helped build pan-African consciousness.", ["I and III only", "I and II only", "II and III only", "I, II and III"], 0,
      "I and III are correct. The Second World War did affect decolonization, by weakening the colonial powers and raising African expectations, so II is false."),
    st("Changing world opinion and pressure from the United Nations in favour of self determination are best classified as", ["External factors in decolonization", "Internal factors in decolonization", "Constitutional reforms", "Military interventions"], 0, "These pressures came from outside the colony itself, making them external factors.", null, "uni")
  ];

  // ---------- Principles of democratic government ----------
  Q.democratic_principles = [
    c("The principle that government must be conducted according to, and limited by, a constitution rather than arbitrary will, is called", "Constitutionalism", "Federalism", "Collective responsibility", "Public opinion",
      "Constitutionalism insists that even rulers are bound by established constitutional rules."),
    c("A minister is held personally answerable to the legislature for failures in her own ministry, separate from the rest of the cabinet. This illustrates", "Individual responsibility", "Collective responsibility", "Constitutionalism", "Federalism",
      "Individual (ministerial) responsibility makes one official personally accountable for their own department.", "Collective responsibility concerns the whole cabinet acting together, not one minister alone."),
    c("A minister who disagrees with a cabinet decision but is expected to either publicly support it or resign, rather than openly oppose it, illustrates", "Collective responsibility", "Individual responsibility", "Checks and balances", "Legitimacy",
      "Collective responsibility requires cabinet members to stand together on decisions once taken, or step down."),
    st("Representative government means that", ["The people elect others to govern and decide on their behalf, and can remove them at later elections", "Citizens always vote directly on every law", "Only the wealthy may vote", "The military appoints the government"], 0,
      "In representative government, elected representatives govern on the people's behalf, with accountability enforced through future elections.", "Direct democracy, not representative government, means citizens decide every issue themselves."),
    st("Which of these best describes accountability in government?", ["Power holders must explain and justify their actions, and can be checked or removed", "Government decisions can never be questioned", "Only the courts can ever remove an official", "Accountability applies only to the legislature"], 0,
      "Accountability means power holders answer for their conduct and face mechanisms, such as elections, oversight, the press and the courts, that can check or remove them."),
    c("Ethics in public life mainly concerns", "Standards of honesty, transparency and service expected of officeholders, beyond the strict letter of the law", "The legal punishment for breaking the constitution", "The division of powers among the three arms", "The procedure for amending a constitution",
      "Ethics sets a standard of conduct that officeholders are expected to meet, which can go beyond what the law alone requires."),
    st("Which of these statements about responsibility in government is correct? I. Individual responsibility concerns one official's own department. II. Collective responsibility binds the whole cabinet on a decision. III. The two terms mean exactly the same thing.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "I and II are correct. The two concepts are different, so III is false."),
    st("Which mechanism is LEAST likely to promote accountability in government?", ["Suppression of a free press", "Regular free elections", "Legislative oversight of the executive", "An independent judiciary"], 0, "A free press helps hold government to account; suppressing it weakens accountability rather than promoting it.", null, "uni")
  ];

  // ---------- Processes of legislation ----------
  Q.legislative_process = [
    c("A law passed by Nigeria's National Assembly at the federal level is called", "An Act", "An Edict", "A Decree", "A Bye-law",
      "A federal, civilian law made by the National Assembly is an Act.", "A Decree is made by a military head of state, not by the National Assembly."),
    c("A law made by a state military governor during a period of military rule, when the state legislature does not exist, is called", "An Edict", "An Act", "A Law", "A Bye-law",
      "An Edict is state level legislation issued by a military governor during military rule."),
    c("A law made directly by a military head of state at the national level, replacing the National Assembly's role, is called", "A Decree", "An Edict", "A Bye-law", "A Charter",
      "A Decree is the military head of state's national level lawmaking instrument."),
    c("A law made by a local government council, usually dealing with local matters such as markets or sanitation, is a", "Bye-law", "Decree", "Edict", "Act",
      "A Bye-law is the lowest level of legislation, made by a local government council."),
    c("Law making power handed over by the main legislature to a minister or agency to make detailed rules within a law's framework is called", "Delegated (subsidiary) legislation", "An Act", "A Decree", "A Bye-law",
      "Delegated legislation allows a minister or agency to fill in technical detail under the authority an Act grants it."),
    st("Which of the following best describes why delegated legislation is used?", ["It allows technical, detailed rules to be made and updated without the full legislature debating every detail", "It removes all legislative power from the National Assembly permanently", "It is used only during military rule", "It replaces the need for a constitution"], 0,
      "Delegated legislation lets a minister or agency handle fast changing technical detail, under limits and oversight set by the parent Act."),
    st("If the President withholds assent to a bill passed by both chambers of the National Assembly, the National Assembly can still make it law by", ["Passing it again with a two thirds majority in each chamber", "A simple majority vote in one chamber only", "A nationwide referendum", "An appeal to the Supreme Court alone"], 0,
      "The National Assembly can override a presidential veto by repassing the bill with a two thirds majority in each chamber."),
    st("Matching the type of legislation to its maker: which pair is correct?", ["Decree, made by a military head of state", "Bye-law, made by the National Assembly", "Act, made by a local government council", "Edict, made by the President"], 0,
      "Decrees are issued by a military head of state at the federal level. The other pairings are mismatched.", null, "uni")
  ];

  // ---------- Local government ----------
  Q.local_government = [
    c("Which year is most associated with the reform that created a single, uniform system of local government across Nigeria as a distinct third tier?", "1976", "1954", "1989", "1999",
      "The 1976 Local Government Reform standardised local government nationwide and gave it formal recognition as a third tier of government."),
    st("Before the 1976 reform, local administration in Nigeria was", ["Fragmented, varying widely across different regions", "Perfectly uniform nationwide", "Entirely abolished", "Run solely by the federal government"], 0,
      "Before 1976, structures differed from region to region, with no single uniform national system."),
    c("Which of these is a recognised function of local government in Nigeria?", "Registration of births, deaths and marriages", "Making national foreign policy", "Printing the national currency", "Declaring war",
      "Civil registration, along with local roads, markets and primary healthcare, is a core local government function; the others belong to the federal government."),
    st("Today, the main constitutional role of traditional rulers in Nigeria's system of government is best described as", ["Advisory and cultural, lending legitimacy, without direct law making power", "Full executive control over their state", "Making national laws through a House of Chiefs with binding power", "Commanding the armed forces"], 0,
      "Traditional rulers today mainly advise, preserve culture and lend social legitimacy, often through advisory Councils of Traditional Rulers, without formal constitutional law making authority."),
    st("Which of the following is a major recurring problem of local government in Nigeria?", ["Over dependence on statutory allocation from the federation account", "Too much independent revenue, with no need for federal support", "Complete absence of any state government interference", "Excessive legislative power over national laws"], 0,
      "Local governments commonly rely heavily on federation account allocations and suffer frequent state government interference, including delayed elections.", null, "uni"),
    c("The use of appointed caretaker committees instead of elected local government councils is widely criticised because it", "Undermines the democratic and elected character of local government", "Increases local government's independent revenue", "Is required by the 1999 Constitution", "Strengthens traditional rulers' legal powers",
      "Caretaker committees are usually appointed by state governors, bypassing elections and weakening local government's democratic accountability.")
  ];

  // ---------- Political ideologies ----------
  Q.political_ideologies = [
    c("An economic system based on private ownership of the means of production, free markets and production for profit is", "Capitalism", "Communalism", "Feudalism", "Communism",
      "Private ownership, free markets and the profit motive define capitalism.", "Communism, in theory, opposes private ownership of the means of production."),
    c("An ideology holding that major means of production should be owned or controlled collectively, usually by the state, with wealth distributed more equally, is", "Socialism", "Capitalism", "Feudalism", "Liberalism",
      "Socialism favours collective or state control of production and more equal distribution of wealth."),
    c("A hierarchical medieval European system in which lords granted land to vassals in exchange for loyalty and service, while serfs worked the land, is called", "Feudalism", "Communalism", "Capitalism", "Totalitarianism",
      "Feudalism describes this land based, mutual-obligation hierarchy typical of medieval Europe."),
    c("A pre-industrial system in which land and major resources are owned and used collectively by the whole community is", "Communalism", "Feudalism", "Capitalism", "Fascism",
      "Communalism describes collective community ownership of land and resources, common in many traditional societies."),
    c("An ideology emphasising individual rights and freedoms, limited government and the rule of law is", "Liberalism", "Fascism", "Totalitarianism", "Communism",
      "Liberalism centres on protecting individual liberty through limited, law bound government."),
    c("A system in which the state seeks to control nearly all aspects of public and private life, tolerating no real opposition, is", "Totalitarianism", "Liberalism", "Federalism", "Republicanism",
      "Totalitarianism describes near total state control over public and private life with no tolerated opposition."),
    c("The specific German, racially driven form of fascism under Adolf Hitler, built on a doctrine of Aryan supremacy and antisemitism, is called", "Nazism", "Communism", "Liberalism", "Socialism",
      "Nazism was Germany's particular version of the broader authoritarian nationalist ideology of fascism."),
    st("Which of these statements about political ideologies is correct? I. Capitalism favours private ownership and free markets. II. Socialism favours collective or state control of major production. III. Fascism and liberalism mean exactly the same thing.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "I and II are correct. Fascism (authoritarian, state above the individual) and liberalism (individual rights, limited government) are opposites, not the same thing.", null, "uni")
  ];

  // ---------- Pressure groups ----------
  Q.pressure_groups = [
    c("An organised group that seeks to influence government policy without itself contesting elections to form a government is a", "Pressure group", "Political party", "Public corporation", "Civil service",
      "A pressure group influences policy from outside government, but does not seek to win elections and govern directly.", "A political party, unlike a pressure group, specifically seeks to contest and win elections."),
    c("A trade union or professional association that mainly represents the interests of its own members is classified as which type of pressure group?", "A sectional (interest) group", "A promotional (cause) group", "An outsider group only", "A political party",
      "Sectional groups serve the specific interests of their own membership, such as a trade union or professional body."),
    c("A group that campaigns for a cause benefiting a wider public, such as human rights or the environment, rather than only its own members, is a", "Promotional (cause) group", "Sectional (interest) group", "Oligarchy", "Confederation",
      "Promotional groups campaign for a broader cause rather than a narrow membership interest."),
    c("A pressure group that enjoys regular, close access to policymakers and is often consulted before decisions are made is called", "An insider group", "An outsider group", "A sectional group only", "A ruling party",
      "Insider groups have regular access to and consultation with policymakers.", "Outsider groups lack such access and instead rely on public campaigns or protest."),
    st("Which of the following is the clearest test for distinguishing a pressure group from a political party?", ["Whether it contests elections to form a government", "Whether it has more than one member", "Whether it is registered with the government", "Whether it ever criticises government policy"], 0,
      "Contesting elections to win and form government is the defining act of a political party; a pressure group, however influential, does not do this."),
    st("Which of these is a common mode of operation for a pressure group?", ["Lobbying officials and mobilising members for protest", "Issuing national decrees", "Appointing ministers directly", "Printing the national currency"], 0, "Lobbying, public campaigning and mobilising members are typical pressure group activities; the other options belong to government itself.", null, "uni")
  ];

  // ---------- Public institutions: civil service, commissions, corporations, parastatals ----------
  Q.public_institutions = [
    c("The body of permanent, politically neutral officials who implement government policy and administer day to day government business is the", "Civil service", "Judiciary", "Electoral commission", "Political party",
      "The civil service implements policy and runs administration, while remaining neutral across changes of elected government."),
    st("Which of these is a defining characteristic of the civil service?", ["Permanence and political neutrality", "Being elected every four years", "Making the country's laws", "Owning all public corporations directly"], 0,
      "Civil servants are permanent and politically neutral, unlike elected officials who change with each election."),
    c("Which commission is mainly responsible for organising and supervising elections in Nigeria?", "The Independent National Electoral Commission (INEC)", "The Civil Service Commission", "The Public Complaints Commission", "The National Boundary Commission",
      "INEC organises and supervises elections; the other bodies have different specialised roles."),
    c("Which body chiefly investigates citizens' complaints against public authorities, acting in an ombudsman type role?", "The Public Complaints Commission", "The Independent National Electoral Commission", "The Code of Conduct Bureau", "The Civil Service Commission",
      "The Public Complaints Commission exists specifically to investigate citizens' grievances against public bodies and officials."),
    c("The ICPC and the EFCC are both chiefly concerned with", "Fighting corruption and economic or financial crimes", "Organising elections", "Settling boundary disputes between states", "Managing the civil service's promotions",
      "The Independent Corrupt Practices Commission (ICPC) and the Economic and Financial Crimes Commission (EFCC) both target corruption and financial crime, though with somewhat different focuses."),
    c("A government body set up by a special law to run a commercial or public service activity, with its own legal identity separate from the civil service, is a", "Public corporation (parastatal)", "Pressure group", "Political party", "Local government council",
      "A public corporation/parastatal is established by law to run a service commercially, distinct from ordinary civil service departments."),
    c("Transferring ownership of a public corporation from government to private investors is called", "Privatisation", "Commercialisation", "Deregulation", "Nationalisation",
      "Privatisation specifically changes who OWNS the enterprise, from the state to private hands.", "Commercialisation changes how it operates, without necessarily changing ownership."),
    c("Requiring a public corporation to operate more like a private business and generate its own revenue, while government keeps ownership, is called", "Commercialisation", "Privatisation", "Nationalisation", "Deregulation",
      "Commercialisation changes the OPERATING style of a state owned enterprise without necessarily transferring ownership."),
    st("Reducing government rules and controls over an industry to allow more market competition, without necessarily changing who owns existing firms, is called", ["Deregulation", "Privatisation", "Commercialisation", "Nationalisation"], 0,
      "Deregulation reduces regulatory control over a sector; it does not by itself transfer ownership.", null, "uni")
  ];

  // ---------- Public opinion ----------
  Q.public_opinion = [
    c("The collective view held by a significant portion of the public on an issue of general concern is called", "Public opinion", "A manifesto", "A referendum", "Suffrage",
      "Public opinion is the shared view of a significant part of the public on a matter of general concern."),
    st("Which of the following is NOT a common way of measuring public opinion?", ["Issuing a government decree", "Opinion polls and surveys", "Election results", "Letters and petitions to the media"], 0,
      "Issuing a decree is a government action, not a way of measuring what the public thinks; polls, elections and media feedback are recognised ways to gauge opinion."),
    c("Public opinion is shaped mainly by agents such as", "The family, education, religion, the mass media and political parties", "Only the courts", "Only the armed forces", "Only foreign governments",
      "Public opinion is formed through a wide range of socialising agents, including family, schooling, religious institutions, media and parties."),
    st("Which of these is a genuine limitation of public opinion as a guide to policy?", ["It can be manipulated by propaganda or a biased media", "It is always perfectly informed", "It always represents minority interests fairly", "It is legally binding on every government decision"], 0,
      "Public opinion can be manipulated, poorly informed, or unrepresentative, which limits how reliably it should guide policy."),
    c("A government reverses an unpopular policy after sustained public protest and media criticism. This illustrates which function of public opinion?", "Pressuring government to change or reverse a decision", "Making laws directly", "Organising elections", "Settling court disputes",
      "One key function of public opinion is to pressure government into reconsidering or reversing unpopular policies."),
    st("Why can an opinion poll sometimes give a misleading picture of public opinion?", ["If the sample surveyed is not representative of the whole population", "Because all polls are conducted by the government", "Because polls are a form of legislation", "Because polls always predict election results exactly"], 0, "An unrepresentative sample can distort a poll's result away from the true balance of opinion in the wider population.", null, "uni")
  ];

  // ---------- The military in Nigerian politics ----------
  Q.military_politics = [
    c("Which of the following is commonly given as a reason for military intervention in politics?", "Widespread corruption and political instability under civilian rule", "A desire to hold more frequent elections", "A wish to strengthen the civilian legislature", "A policy of privatising public corporations",
      "Military regimes have typically justified intervention by pointing to corruption, instability or breakdown of order under the civilian government they displaced."),
    c("During military rule in Nigeria, laws at the federal level were typically made through", "Decrees issued by the military head of state", "Acts passed by the National Assembly", "Bye-laws passed by local councils", "A nationwide referendum",
      "With the National Assembly suspended, the military head of state made law directly through decrees."),
    c("During military rule, a state level body headed by senior officers, which replaced the National Assembly's law making role nationally, was usually called the", "Supreme Military Council (or Armed Forces Ruling Council)", "Civil Service Commission", "Independent National Electoral Commission", "House of Representatives",
      "The Supreme Military Council or Armed Forces Ruling Council, made up of senior officers, exercised central law making authority during military rule."),
    st("Which of these is widely cited as a political impact of military rule in Nigeria?", ["Suspension of democratic constitutional provisions and suppression of political parties", "Strengthening of an independent, elected legislature", "Expansion of citizens' freedom of political association", "Guaranteed judicial independence from the executive"], 0,
      "Military rule typically suspended multiparty democratic processes and curtailed political and civil liberties."),
    c("A necessary step in the process of military disengagement (handover to civilian rule) is", "Lifting the ban on political parties and organising free elections", "Permanently banning all political parties", "Abolishing the constitution entirely with no replacement", "Cancelling the national population census",
      "A credible return to civilian rule requires restoring political freedoms, adopting or restoring a constitution, and holding genuine elections."),
    st("Which of these pairs correctly links a legislative instrument to the level of military government that issues it?", ["Decree, federal level; Edict, state level", "Decree, state level; Edict, federal level", "Bye-law, federal level; Act, state level", "Decree and Edict are issued only by the civilian legislature"], 0,
      "Decrees are issued nationally by the military head of state, while edicts are issued at the state level by military governors.", null, "uni")
  ];

  // ---------- Foreign policy, Nigeria's foreign policy, relations with African countries ----------
  Q.foreign_policy = [
    c("Foreign policy is best defined as", "The set of strategies and actions a state adopts in pursuing its interests with other states and international bodies", "The internal rules a country uses to make its own domestic laws", "A country's economic plan for its own citizens only", "A plan solely for military defence with no diplomatic element",
      "Foreign policy covers a state's strategy and conduct toward other states and international organisations, going beyond purely military matters."),
    st("Which of the following is a determinant (shaping factor) of a country's foreign policy?", ["Its economic resources, geography, history and national interest", "The colour of its national flag", "The number of its local government areas", "Its system of weights and measures"], 0,
      "Resources, geography, history, public opinion, security concerns and leadership all shape how a state's foreign policy is formed."),
    c("Nigeria's foreign policy of non-alignment during the Cold War meant that Nigeria", "Avoided being automatically tied to either the Western or Eastern bloc", "Joined the Western bloc permanently", "Joined the Eastern/Soviet bloc permanently", "Refused all diplomatic relations with other countries",
      "Non-alignment meant Nigeria judged international issues on their own merits rather than siding automatically with either Cold War bloc."),
    st("The description of Africa as the 'centrepiece' of Nigeria's foreign policy means that", ["African affairs, especially continental unity and development, take priority in Nigeria's external relations", "Nigeria has no relations outside Africa", "Nigeria's capital city must be located centrally in Africa", "Only African countries may trade with Nigeria"], 0,
      "This phrase describes the priority given to African unity, development and security in shaping Nigeria's foreign policy."),
    c("The scheme through which Nigeria sends skilled professionals, such as teachers and doctors, to assist other developing countries is the", "Technical Aid Corps", "Economic and Financial Crimes Commission", "Code of Conduct Bureau", "National Boundary Commission",
      "The Technical Aid Corps is Nigeria's specific foreign policy instrument for sending skilled Nigerian professionals abroad to assist other developing countries."),
    c("NEPAD, launched in 2001 with Nigeria among its founding promoters, mainly aims to", "Promote African-led economic growth, good governance and development", "Replace the African Union entirely", "Settle boundary disputes between Nigeria and its neighbours", "Organise Nigeria's domestic elections",
      "The New Partnership for Africa's Development (NEPAD) is a continental initiative for African-led growth, governance and development."),
    st("A historical objective of Nigeria's foreign policy during the era of apartheid in Southern Africa was to", ["Support liberation movements against racial discrimination and colonial rule", "Maintain close ties with the apartheid government", "Withdraw entirely from African affairs", "Focus foreign policy exclusively on Asia"], 0,
      "Nigeria strongly supported decolonization and the end of racial discrimination in Southern Africa, including support for anti-apartheid liberation movements.", null, "uni")
  ];

  // ---------- International organizations and Nigeria's involvement ----------
  Q.international_organizations = [
    c("ECOWAS was founded in which year, under the Treaty of Lagos?", "1975", "1963", "1945", "2002",
      "ECOWAS was established in 1975 by the Treaty of Lagos to promote economic integration in West Africa.", "1963 is the founding of the OAU, and 2002 is when the OAU became the African Union."),
    c("The Organisation of African Unity (OAU) was founded in 1963 and later transformed, in 2002, into the", "African Union (AU)", "ECOWAS", "The Commonwealth", "The United Nations",
      "The OAU, founded in 1963 mainly to promote African unity and decolonization, became the African Union in 2002 with stronger institutions."),
    c("The United Nations Organisation (UNO) was founded in which year?", "1945", "1919", "1960", "1975",
      "The United Nations was established in 1945, after the Second World War, to maintain international peace and security."),
    c("OPEC, the body that coordinates the petroleum policies of its member states, was founded in", "1960", "1975", "1945", "1999",
      "The Organization of the Petroleum Exporting Countries (OPEC) was founded in 1960."),
    st("Which regional body has historically coordinated West African peacekeeping interventions, such as in Liberia and Sierra Leone, through its ECOMOG force?", ["ECOWAS", "The African Union", "OPEC", "The Commonwealth"], 0,
      "ECOWAS organised regional peacekeeping in West Africa through ECOMOG, its ceasefire monitoring group turned peacekeeping force."),
    st("Which of the following is a commonly cited problem affecting international organisations such as the AU and ECOWAS?", ["Inadequate and irregular funding from member states", "Too much enforcement power over member states", "Excessive and overly effective central authority", "Complete absence of any member disagreements"], 0,
      "These organisations commonly struggle with poor funding from members and weak enforcement of their own decisions, rather than having too much power."),
    c("Nigeria's involvement in international organisations has generally been marked by", "A leading, founding role in bodies such as ECOWAS, the OAU/AU, OPEC and the Commonwealth", "Complete non-participation in regional bodies", "Membership in the OAU only, with no involvement elsewhere", "Opposition to all forms of African unity",
      "Nigeria has played a prominent founding and leadership role across several key regional and global organisations."),
    st("Which of these statements about international organisations is correct? I. The OAU became the AU in 2002. II. ECOWAS was founded specifically for West African integration. III. OPEC coordinates African Union peacekeeping missions.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "I and II are correct. OPEC deals with petroleum policy, not AU peacekeeping, so III is false.", null, "uni")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["government"] = Q;
})();
