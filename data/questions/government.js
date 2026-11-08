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

  // Additional verified foundational practice items to complete the JAMB level pool.
  Q.concepts.push({ q: 'The supreme legal authority of a state is called', options: ['sovereignty', 'franchise', 'pressure', 'citizenship'], answer: 0, explanation: 'Sovereignty is the supreme legal authority of a state within its territory and independence externally.', level: "jamb" });
  Q.constitutions.push({ q: 'A constitution contained in one formal document is described as', options: ['written', 'unwritten', 'customary only', 'flexible only'], answer: 0, explanation: 'A written constitution is codified in a formal document or a set of formal documents.', level: "jamb" });
  Q.arms.push({ q: 'The primary function of the legislature is to', options: ['make laws', 'interpret laws', 'execute laws', 'conduct elections'], answer: 0, explanation: 'The legislature debates, makes and amends laws. The executive implements laws and the judiciary interprets them.', level: "jamb" });
  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["government"] = Q;
})();
