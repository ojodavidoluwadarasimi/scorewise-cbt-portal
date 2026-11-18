// Christian Religious Studies questions, matching the 52-topic 2026 JAMB syllabus content in crk.js.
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

  Q.david_heart = [
    c("Who anointed David king while he was still a shepherd boy?", "Samuel", "Nathan", "Elijah", "Saul",
      "Samuel anointed David privately at his father Jesse's house in Bethlehem (1 Samuel 16:1-13), long before David became king.", "David was anointed by Samuel, not by the prophet Nathan, who came later in David's reign."),
    st("How many times did David spare King Saul's life when he had the opportunity to kill him?", ["Twice", "Once", "Three times", "Never"], 0,
      "David spared Saul's life twice: in the cave (1 Samuel 24) and in Saul's camp (1 Samuel 26), refusing to harm 'the Lord's anointed.'"),
    c("Who confronted David with his sin regarding Bathsheba and Uriah?", "Nathan", "Samuel", "Gad", "Abiathar",
      "The prophet Nathan confronted David with a parable about a rich man stealing a poor man's lamb, exposing David's sin (2 Samuel 12).", "Gad was also a prophet in David's time, but it was Nathan who confronted him over Bathsheba."),
    c("David is called 'a man after God's own heart' mainly because of his", "genuine submission to God and sincere repentance", "perfect, sinless life", "military victories alone", "wealth and fame",
      "David's title reflects his overall posture toward God, especially his submission to God's authority and his sincere repentance when confronted with sin, not sinlessness.", "David sinned seriously with Bathsheba; the title is not a claim that he never sinned.")
  ];

  Q.christian_giving = [
    c("In which letter does Paul describe the Philippians' gift to him as 'a fragrant offering, an acceptable sacrifice, pleasing to God'?", "Philippians", "2 Corinthians", "Galatians", "Romans",
      "Paul makes this statement in Philippians 4:14-20, commending the Philippian church's repeated financial support of his ministry."),
    st("According to 2 Corinthians 9:7, how should a believer give?", ["Cheerfully, not under compulsion", "Only when forced by church leaders", "In secret so others never know the amount", "Only to family members"], 0,
      "2 Corinthians 9:7 teaches that 'God loves a cheerful giver,' and giving should not be done reluctantly or under compulsion."),
    c("Paul's teaching on giving for the needy believers in Jerusalem is found mainly in", "2 Corinthians 8-9", "1 Timothy 6", "James 5", "Romans 13",
      "2 Corinthians 8-9 contains Paul's extended teaching urging the Corinthian church to give generously toward the Jerusalem relief."),
    st("Which of these best describes Christian giving as taught by Paul?", ["Voluntary, cheerful and proportionate to one's means", "Compulsory and fixed at a tenth for every believer", "Only required of wealthy church members", "A loan expected to be repaid"], 0,
      "Paul teaches giving should be voluntary, cheerful, and proportionate to what a person has, as an expression of love rather than obligation.")
  ];

  Q.christian_community = [
    c("In 1 Peter 5:1-4, elders are instructed to shepherd the flock", "willingly and humbly, not for selfish gain", "only when paid generously", "by force if necessary", "only during times of persecution",
      "Peter instructs elders to serve willingly and humbly, being examples to the flock, not lording over them for personal gain."),
    st("Which book instructs believers to 'show hospitality to strangers' and 'remember those in prison'?", ["Hebrews", "Galatians", "Jude", "2 Peter"], 0,
      "Hebrews 13:1-21 gives these specific instructions for Christian community life, alongside honouring marriage and avoiding the love of money."),
    c("According to 1 Peter 2, how should Christians respond when living among non-believers?", "By living such good lives that their conduct silences criticism", "By avoiding all contact with non-believers", "By arguing publicly to defend their faith", "By hiding their Christian identity",
      "1 Peter 2:3-25 urges Christians to live good lives among unbelievers so their conduct itself answers criticism and may draw others to God."),
    c("What example does 1 Peter 2 give for how Christians should respond to persecution?", "Christ's own example of suffering unjustly without retaliating", "Taking up arms in self-defence", "Reporting persecutors to the authorities", "Leaving the faith to avoid suffering",
      "Christ is presented as the ultimate example of suffering unjustly without retaliating, a model for Christians facing persecution.")
  ];

  Q.joint_heirs = [
    c("According to Galatians 3:28, which statement is true of believers in Christ?", "There is neither Jew nor Greek, slave nor free, male nor female, for all are one in Christ", "Only Jewish believers are true children of God", "Only free men can be heirs with Christ", "Women are excluded from being heirs with Christ",
      "Galatians 3:28 teaches that in Christ, ethnic, social and gender distinctions do not affect one's standing as a child of God and heir."),
    st("Before faith in Christ came, Galatians 3 says people were held under", ["the law", "grace", "no authority at all", "Roman citizenship"], 0,
      "Galatians 3:23-29 teaches that before faith in Christ came, people were held in custody under the law."),
    c("Galatians 4:1-7 compares the believer's new status to", "an heir who, upon reaching maturity, receives the full rights of a son", "a slave who remains a slave forever", "a stranger with no family ties", "a servant who must earn sonship",
      "Galatians 4:1-7 uses the image of an heir who is no different from a slave as a child, but receives full rights of sonship at maturity, picturing believers' 'adoption to sonship.'"),
    st("What basis does Paul give in Galatians for being considered a child of God and joint heir with Christ?", ["Faith in Christ, not ethnicity, class or gender", "Keeping the whole law perfectly", "Being born into a Jewish family", "Social and financial status"], 0,
      "Paul teaches that faith in Christ, not ethnicity, social status or gender, is the basis of being God's child and joint heir with Christ.")
  ];

  Q.civic_responsibility = [
    c("According to Romans 13, governing authorities are", "established by God, and resisting them is resisting what God has instituted", "always to be disobeyed by Christians", "irrelevant to a believer's conduct", "only binding on non-believers",
      "Romans 13:1-7 teaches that all authority is established by God, so resisting legitimate authority is resisting what God has instituted."),
    st("1 Timothy 2:1-4 instructs believers to pray for", ["kings and all in authority", "only fellow believers", "only church leaders", "no one in particular"],
      0, "1 Timothy 2:1-2 instructs believers to pray for kings and all in authority, so believers may live peaceful, godly lives."),
    c("According to 1 Peter 2:13-17, believers should", "honour everyone, love fellow believers, fear God, and honour the king", "ignore civil authorities entirely", "obey only laws they personally agree with", "avoid paying taxes",
      "1 Peter 2:17 instructs believers to honour everyone, love fellow believers, fear God, and honour the king, as part of civic responsibility."),
    st("Romans 13:6-7 includes which civic duty among believers?", ["Paying taxes and revenue due", "Refusing to work under any government", "Avoiding all contact with officials", "Rejecting all forms of law"], 0,
      "Romans 13:6-7 specifically mentions paying taxes and revenue due to those in authority as part of good citizenship.")
  ];

  Q.concern_judah = [
    c("Who issued the decree allowing exiles to return to Judah and rebuild the temple?", "Cyrus, king of Persia", "Nebuchadnezzar, king of Babylon", "Darius, king of Persia", "Artaxerxes alone",
      "Ezra 1:1-11 records that the Persian king Cyrus issued the decree allowing exiles to return and rebuild the temple."),
    st("What did Nehemiah focus on when he responded to Judah's condition?", ["Rebuilding Jerusalem's broken walls", "Teaching the Law of Moses", "Restoring temple sacrifices", "Appointing new kings"], 0,
      "Nehemiah organised the people and rebuilt Jerusalem's walls despite opposition, while Ezra's focus was on restoring worship and teaching the Law."),
    c("Who opposed and mocked Nehemiah's rebuilding work?", "Sanballat and Tobiah", "Cyrus and Darius", "Hophni and Phinehas", "Ananias and Sapphira",
      "Sanballat and Tobiah fiercely opposed and mocked Nehemiah's rebuilding of Jerusalem's walls (Nehemiah 2, 4)."),
    st("Ezra's main concern for Judah, compared to Nehemiah's, was", ["restoring proper worship and teaching the Law", "building city walls", "fighting foreign armies", "collecting taxes"], 0,
      "Ezra focused on restoring proper worship and teaching the Law of Moses, while Nehemiah's focus was the physical rebuilding of the walls.")
  ];

  Q.corruption = [
    c("According to 1 Timothy 6:10, what is described as 'a root of all kinds of evil'?", "The love of money", "Ignorance", "Poverty", "Ambition",
      "1 Timothy 6:10 teaches that the love of money, not money itself, is a root of all kinds of evil."),
    st("Which book directly condemns wealthy oppressors who defrauded labourers of their wages?", ["James", "Philemon", "Titus", "2 John"], 0,
      "James 5:1-6 condemns wealthy oppressors who defrauded labourers and lived in self-indulgent luxury."),
    c("What is the biblical remedy for corruption taught in 1 Timothy 6?", "Contentment rather than love of money", "Acquiring more wealth quickly", "Hiding ill-gotten gain", "Avoiding all forms of work",
      "1 Timothy 6:6-8 presents contentment, rather than the love of money, as the remedy against corruption."),
    st("James 5:1-6 warns that the corroded gold and silver of the oppressors will", ["testify against them", "be returned to the poor automatically", "be blessed by God", "have no consequence"], 0,
      "James warns that the corrosion of unjustly gained wealth will testify against the oppressors as judgment approaches.")
  ];

  Q.decision_making = [
    c("Why did Saul consult the medium at Endor?", "He received no answer from God through dreams, prophets or Urim", "He wanted to worship other gods", "Samuel instructed him to do so", "He was testing the medium's powers",
      "Facing the Philistine army and receiving no answer from God, Saul desperately consulted the medium at Endor (1 Samuel 28), despite having banned mediums himself."),
    st("What did Solomon ask God for when given the opportunity to request anything?", ["A discerning heart to govern well", "Great wealth", "A long life", "Victory over all his enemies"], 0,
      "1 Kings 3:3-28 records that Solomon asked God for a discerning heart to govern well, rather than wealth or long life."),
    c("What unwise decision did Rehoboam make that led to the kingdom's division?", "He rejected the elders' advice and threatened harsher treatment of the people", "He gave the people complete freedom from taxes", "He appointed Solomon's enemies as advisors", "He moved the capital city",
      "1 Kings 12 records that Rehoboam rejected the wise counsel of the elders and instead threatened even harsher treatment, leading directly to the kingdom's division."),
    st("Solomon's later unwise decisions included", ["marrying many foreign wives who turned his heart to idolatry", "refusing to build the temple", "abolishing forced labour entirely", "giving away the kingdom's wealth"], 0,
      "Solomon married many foreign wives who turned his heart to idolatry, and imposed heavy forced labour on the people (1 Kings 9, 11).")
  ];

  Q.dignity_labour = [
    c("In the parable of the workers in the vineyard (Matthew 20:1-16), what does the landowner's payment illustrate?", "God's generosity and grace rather than strict merit", "That only hard workers deserve pay", "That wages should always be unequal", "That employers should underpay workers",
      "The landowner pays all workers the same wage regardless of hours worked, illustrating God's generosity and grace rather than strict merit."),
    st("According to 2 Thessalonians 3:10, what is said about those unwilling to work?", ["They shall not eat", "They should be given extra food", "They should be praised", "They are exempt from all responsibility"], 0,
      "2 Thessalonians 3:10 states plainly, 'the one who is unwilling to work shall not eat.'"),
    c("Colossians 3:23 teaches that whatever work believers do should be done", "as working for the Lord, with sincerity", "only for financial reward", "only if the task is prestigious", "without any real effort",
      "Colossians 3:23-25 teaches that work should be done 'as working for the Lord,' with sincerity, regardless of the task's social status."),
    st("What does the dignity of labour teach about different kinds of honest work?", ["No particular kind of work leads to loss of personal dignity", "Only skilled professions carry dignity", "Manual labour is beneath respect", "Only paid work has value"], 0,
      "Scripture affirms that honest work of any kind carries dignity because it is ultimately done in service to God.")
  ];

  Q.discipleship = [
    c("Which disciples were called by Jesus while fishing?", "Simon Peter, Andrew, James and John", "Matthew and Thomas", "Judas and Philip", "Nathanael and Bartholomew",
      "Matthew 4:18-22 records Jesus calling Simon Peter, Andrew, James and John while they were fishing, promising to make them 'fishers of men.'"),
    st("From where was Matthew (Levi) called to become a disciple?", ["His tax collector's booth", "A fishing boat", "The temple courts", "A wedding feast"], 0,
      "Matthew 9:9-13 records Jesus calling Matthew directly from his tax collector's booth."),
    c("In Luke 14:25-33, what does Jesus teach a disciple must do before committing to follow him?", "Carefully count the cost of discipleship", "Pay a fee to the temple", "Abandon all forms of work", "Seek permission from Roman authorities",
      "Luke 14:25-33 teaches that a disciple must carefully count the cost, as a builder counts the cost of a tower or a king counts his forces before war."),
    st("According to Matthew 8:19-22, what did Jesus say about the cost of following him?", ["'Foxes have holes... but the Son of Man has no place to lay his head'", "Discipleship guarantees earthly comfort", "Only the wealthy can be true disciples", "Family always comes before following Christ"], 0,
      "Jesus warned a would-be follower about the lack of earthly security in following him, showing discipleship demands total commitment.")
  ];

  Q.divine_providence = [
    c("How did God guide Israel visibly during their journey from Egypt?", "A pillar of cloud by day and fire by night", "A written map given to Moses", "An angel visible only to Moses", "A series of dreams to the whole nation",
      "Exodus 13:17-22 records God guiding Israel by a pillar of cloud by day and fire by night."),
    st("How did God protect Daniel in the den of lions?", ["By sending an angel to shut the lions' mouths", "By making Daniel invisible", "By removing the lions beforehand", "By having the king rescue him personally"], 0,
      "Daniel 6:16-23 records that God sent an angel to shut the lions' mouths because Daniel was found innocent before God."),
    c("What did God provide for Israel in the wilderness to meet their physical needs?", "Manna, quail and water from the rock", "Gold and silver from Egypt", "Permanent dwellings", "Military weapons",
      "Exodus 16 and 17 record God providing manna, quail and water from the rock to meet Israel's needs in the wilderness."),
    st("At the Red Sea, how did God protect Israel from the pursuing Egyptian army?", ["By parting the sea for their escape and drowning the pursuers", "By making the Egyptians fall asleep", "By sending a storm to turn the Egyptians back", "By hiding Israel in a cave"], 0,
      "Exodus 14:10-31 records God parting the Red Sea for Israel's escape, then drowning the pursuing Egyptian army.")
  ];

  Q.effective_prayer = [
    c("According to James 1:6-8, how should a believer ask God for wisdom?", "In faith, without doubting", "Only in a church building", "Through a priest only", "With a written request",
      "James 1:6-8 teaches that a believer must ask in faith, without doubting, since a doubter is like a wave blown and tossed."),
    st("What barrier to effective prayer does James 4:3 identify?", ["Praying with wrong, selfish motives", "Praying too frequently", "Praying in a foreign language", "Praying during the day instead of at night"], 0,
      "James 4:1-3 identifies praying with wrong motives, to spend on one's own selfish pleasures, as a barrier to effective prayer."),
    c("Who is cited in James 5:13-18 as an example of a righteous person whose prayer was powerfully effective?", "Elijah", "Solomon", "Daniel", "Nehemiah",
      "James 5:17-18 cites Elijah as an example of a righteous person whose fervent prayer was powerfully effective."),
    st("According to James 5:16, the prayer of a righteous person is", ["powerful and effective", "only effective during fasting", "less important than good works", "only heard if spoken publicly"], 0,
      "James 5:16 states that 'the prayer of a righteous person is powerful and effective.'")
  ];

  Q.faith_courage = [
    c("What did Shadrach, Meshach and Abednego refuse to do, risking the fiery furnace?", "Worship King Nebuchadnezzar's golden image", "Pay taxes to Babylon", "Eat food offered to them by the king", "Leave Babylon without permission",
      "Daniel 3 records the three men refusing to worship the golden image Nebuchadnezzar commanded everyone to worship."),
    st("What statement shows the three men's faith did not depend on a guaranteed rescue?", ["'Even if he does not, we will not worship the image'", "'We are certain God will save us'", "'We will worship if we are not saved'", "'We do not believe in your God'"], 0,
      "Daniel 3:17-18 records their statement that God is able to deliver them, but even if he does not, they will still refuse to worship the image."),
    c("Why was Daniel thrown into the den of lions?", "He continued praying openly to God despite a royal decree forbidding it", "He refused to pay taxes", "He insulted the king publicly", "He tried to escape Babylon",
      "Daniel 6 records that Daniel continued praying to God three times a day despite a decree making prayer to anyone but the king punishable by death."),
    st("What effect did the deliverance of Daniel and the three Hebrew youths have on the pagan kings?", ["They publicly acknowledged the power of the true God", "They executed the men anyway", "They ignored the miracles", "They banned prayer completely"], 0,
      "In both stories, the pagan kings publicly acknowledged the power of the true God after witnessing the miraculous deliverance.")
  ];

  Q.fellowship_early_church = [
    c("What happened to believers' possessions in the early Jerusalem church, according to Acts 2 and 4?", "They had everything in common and sold goods to help those in need", "They were confiscated by the apostles", "They were given to the Roman government", "They remained strictly private",
      "Acts 2:41-47 and Acts 4:32-37 record that believers had everything in common, selling possessions to give to anyone in need."),
    st("Why did Ananias and Sapphira die, according to Acts 5?", ["They lied about holding back part of the proceeds from a sale", "They refused to sell their property", "They gave too much money", "They were persecuted by outsiders"], 0,
      "Ananias and Sapphira sold property but lied about holding back part of the proceeds, pretending to give the full amount, and died after Peter confronted them."),
    c("Why were the seven men appointed in Acts 6?", "To ensure fair distribution of food, after Hellenistic widows were overlooked", "To replace the twelve apostles", "To collect taxes for Rome", "To build a new temple",
      "Acts 6:1-6 records the apostles appointing seven respected men to oversee fair distribution of food after Greek-speaking widows were being overlooked."),
    st("What effect did appointing the seven have on the apostles' own work?", ["It freed them to focus on prayer and teaching", "It ended their ministry entirely", "It reduced church membership", "It caused them to leave Jerusalem"], 0,
      "Appointing the seven freed the apostles to focus on prayer and the ministry of the word, resolving the administrative problem fairly.")
  ];

  Q.forgiveness = [
    c("In his letter to Philemon, what did Paul ask regarding the runaway slave Onesimus?", "That Philemon receive him back as a dear brother, not a slave", "That Onesimus be punished severely", "That Onesimus be sold to another master", "That Philemon ignore Onesimus entirely",
      "Paul asks Philemon to receive Onesimus back 'no longer as a slave, but better than a slave, as a dear brother,' even offering to repay any debt himself."),
    st("In 2 Corinthians 2:5-11, what does Paul urge the church to do for a disciplined member?", ["Forgive and comfort him", "Permanently exclude him", "Report him to civil authorities", "Ignore his existence"], 0,
      "Paul urges the Corinthian church to forgive and comfort the disciplined member, warning that excessive sorrow without forgiveness could overwhelm him."),
    c("According to 2 Corinthians 2:11, what can unforgiveness give opportunity for?", "Satan to gain an advantage", "Greater church unity", "Increased giving", "Nothing significant",
      "Paul warns that unforgiveness can give Satan 'an advantage' over the church community."),
    st("What does forgiveness, as modelled in Philemon and 2 Corinthians 2, achieve?", ["Restored relationships and protection of the community from bitterness", "Permanent separation between believers", "Only legal settlement of debts", "Public shaming of the offender"], 0,
      "Forgiveness restores broken relationships, heals both parties, and protects the whole community from bitterness and division.")
  ];

  Q.nineveh_message = [
    c("Where did Jonah try to flee to, instead of going to Nineveh?", "Tarshish", "Jerusalem", "Babylon", "Egypt",
      "Jonah 1 records Jonah fleeing by ship toward Tarshish, in the opposite direction from Nineveh."),
    st("How long was Jonah inside the great fish?", ["Three days and nights", "One day", "Seven days", "Forty days"], 0,
      "Jonah 2 records that Jonah was inside the great fish for three days and three nights."),
    c("How did the people of Nineveh respond to Jonah's message of judgment?", "They believed God, declared a fast, and turned from their evil ways", "They ignored the message completely", "They killed Jonah", "They demanded more signs before responding",
      "Jonah 3 records that the king and all the people, from greatest to least, believed God and repented, leading God to relent from destroying the city."),
    st("What does Jonah 4 reveal about Jonah's attitude toward God's mercy on Nineveh?", ["He was displeased, revealing his prejudice against this Gentile city", "He rejoiced greatly", "He asked to stay in Nineveh permanently", "He thanked God publicly"], 0,
      "Jonah 4 shows Jonah's displeasure at God's mercy toward Nineveh, exposing his prejudice against this Gentile, enemy city.")
  ];

  Q.greed_effects = [
    c("How did Ahab obtain Naboth's vineyard?", "Jezebel arranged false witnesses to accuse Naboth, leading to his execution", "He purchased it at a fair price", "Naboth gave it to him willingly", "He inherited it from his father",
      "1 Kings 21 records that Jezebel arranged false witnesses to accuse Naboth of blasphemy, resulting in his execution by stoning, after which Ahab took the vineyard."),
    st("What judgment did Elijah pronounce on Ahab's house because of this act?", ["Disaster, and that dogs would lick up his blood in the same place Naboth's blood was shed", "A blessing on his descendants", "Exile to a foreign land", "No consequence at all"], 0,
      "Elijah confronted Ahab with God's judgment: disaster upon his house, and that dogs would lick up his own blood where Naboth's blood was shed."),
    c("What did Gehazi do after Elisha refused payment from Naaman?", "He secretly ran after Naaman, lied, and took silver and clothing for himself", "He thanked Naaman and returned home", "He reported Naaman to the king", "He gave the payment to the poor",
      "2 Kings 5 records Gehazi secretly pursuing Naaman, lying about a need, and taking silver and clothing for himself."),
    st("What was Gehazi's punishment for his greed?", ["Naaman's leprosy transferred to him and his descendants forever", "He was banished from Israel", "He was forced to repay double", "He lost his position but remained healthy"], 0,
      "Elisha pronounced that Naaman's leprosy would transfer to Gehazi and his descendants forever, as judgment for his deceit.")
  ];

  Q.holiness_divine_call = [
    c("What symbolic act cleansed Isaiah's lips before his commissioning?", "A seraph touched his lips with a live coal", "He washed in the Jordan River", "He fasted for forty days", "He offered an animal sacrifice",
      "Isaiah 6:1-13 records a seraph touching Isaiah's lips with a live coal to symbolise cleansing, after which Isaiah responded, 'Here am I. Send me!'"),
    st("What was Ezekiel told to do before being sent to a rebellious people?", ["Eat a scroll, symbolising taking God's word into himself", "Build an altar", "Fast for seventy days", "Travel to Babylon on foot"], 0,
      "Ezekiel 2-3 describes Ezekiel being told to eat a scroll, symbolising internalising God's word, before being sent to a rebellious people."),
    c("What did God tell Jeremiah about his calling, according to Jeremiah 1:4-10?", "He was known and consecrated as a prophet even before birth", "He volunteered for the role himself", "He was chosen because of his age and experience", "He was the last choice among many candidates",
      "Jeremiah 1:4-10 records God telling Jeremiah he was known and 'consecrated' before birth to be a prophet to the nations."),
    st("What was Jeremiah's initial objection to his call?", ["His youth", "His wealth", "His foreign birth", "His lack of faith"], 0,
      "Jeremiah protested his youth, but God promised to be with him and put his words in his mouth.")
  ];

  Q.humility = [
    c("According to Philippians 2:1-11, what is the supreme model of humility?", "Christ emptying himself and becoming a servant, even to death on a cross", "Moses leading Israel out of Egypt", "David sparing Saul's life", "Solomon's wisdom in judgment",
      "Philippians 2 presents Christ, though equal with God, humbling himself to the point of death on a cross, as the supreme model of humility."),
    st("According to 1 Peter 5:5, how does God respond to pride and humility?", ["He opposes the proud but gives grace to the humble", "He rewards both equally", "He ignores both attitudes", "He punishes humility as weakness"], 0,
      "1 Peter 5:5 states that 'God opposes the proud but shows favour to the humble.'"),
    c("According to Matthew 23:12 and James 4:10, what happens to those who humble themselves?", "They will be exalted", "They will be forgotten", "They will remain in the same position", "They will be punished",
      "Matthew 23:12 and James 4:10 both teach that whoever humbles themselves before the Lord will be exalted/lifted up."),
    st("What reward follows Christ's humbling, according to Philippians 2:8-9?", ["God exalted him", "He remained in obscurity", "He lost all authority", "He was forgotten by his followers"], 0,
      "Philippians 2:8-9 records that after Christ humbled himself to death, God exalted him.")
  ];

  Q.impartiality = [
    c("What example does James 2:1-13 give to illustrate favouritism in the church?", "Welcoming a rich visitor with the best seat while telling a poor visitor to stand", "Giving equal seating to all visitors", "Refusing entry to all visitors", "Charging a fee for seating",
      "James 2 gives the example of a church welcoming a rich visitor with the best seat while telling a poor visitor to stand or sit on the floor, calling this discrimination."),
    st("What does James call the command to love one's neighbour as oneself?", ["The royal law", "The golden rule only", "The ceremonial law", "The civil code"], 0,
      "James 2:8 refers to loving one's neighbour as the 'royal law,' and links favouritism to breaking it."),
    c("What realisation does Peter come to in Acts 10:34-35?", "God does not show favouritism but accepts anyone who fears him and does what is right", "Only Jews can be saved", "Gentiles must first convert to Judaism", "Peter should avoid all Gentiles",
      "Acts 10:34-35 records Peter's realisation that God does not show favouritism, extending impartiality to Gentiles and Jews alike."),
    st("What standard does Luke 6:31 (the Golden Rule) set against partiality?", ["Do to others what you would have them do to you", "Treat the wealthy better than the poor", "Favour your own family above all others", "Judge others by their social status"], 0,
      "The Golden Rule in Luke 6:31 provides the underlying standard of fairness against which partiality fails.")
  ];

  Q.jesus_teachings_self = [
    c("In John 6, what does Jesus declare himself to be after feeding the five thousand?", "The bread of life", "The door of the sheep", "The vine", "The cornerstone",
      "John 6:25-58 records Jesus declaring 'I am the bread of life,' teaching that whoever comes to him will never go hungry."),
    st("What does Jesus offer the Samaritan woman at the well in John 4?", ["Living water that becomes a spring welling up to eternal life", "Ordinary well water only", "A permanent home in Samaria", "Freedom from Roman taxation"], 0,
      "John 4:7-15 records Jesus offering 'living water' that becomes in the recipient a spring of water welling up to eternal life."),
    c("What does Jesus mean by calling himself 'the light of the world' in John 8:12?", "Whoever follows him will never walk in darkness", "He physically illuminates buildings", "Only priests can see his light", "The statement has no spiritual meaning",
      "John 8:12 presents Jesus as the light of the world, teaching that whoever follows him will never walk in darkness."),
    st("Which 'I am' saying addresses the believer's need in the face of guilt and sin?", ["The Lamb of God", "The bread of life", "The living water", "The light of the world"], 0,
      "The imagery of Jesus as the sacrificial Lamb specifically addresses sin and guilt, as the one who takes away sin.")
  ];

  Q.justification_faith = [
    c("According to Romans 3:21-24, how are believers justified?", "Freely by God's grace through the redemption that came by Christ Jesus", "By keeping the law perfectly", "By performing religious rituals", "By their own good works alone",
      "Romans 3:24 teaches that believers are 'justified freely by his grace through the redemption that came by Christ Jesus.'"),
    st("What result of justification does Romans 5:1 describe?", ["Peace with God", "Immediate physical wealth", "Freedom from all suffering", "Exemption from civic duties"], 0,
      "Romans 5:1 states, 'since we have been justified through faith, we have peace with God through our Lord Jesus Christ.'"),
    c("According to Galatians 2:16, a person is justified by", "faith in Jesus Christ, not works of the law", "circumcision alone", "membership in a particular nation", "wealth and status",
      "Galatians 2:16 states plainly that a person is not justified by works of the law, but by faith in Jesus Christ."),
    st("What must a person do, according to Romans 10:9-10, to be saved?", ["Declare with their mouth and believe in their heart", "Offer an animal sacrifice", "Complete a pilgrimage", "Pay a temple tax"], 0,
      "Romans 10:9-10 teaches that salvation comes through confessing with the mouth and believing in the heart.")
  ];

  Q.leadership_qualities = [
    c("What quality did Joseph demonstrate by forgiving his brothers, according to Genesis 50:20?", "Recognising that God turned their evil intent to good", "Forgetting what they had done entirely", "Punishing them before forgiving them", "Refusing to ever see them again",
      "Genesis 50:20 records Joseph's statement, 'you intended to harm me, but God intended it for good,' showing his forgiveness of his brothers."),
    st("What did Moses initially cite as a reason to resist God's call to lead Israel?", ["His own sense of inadequacy", "His wealth", "His age being too advanced", "His foreign birth"], 0,
      "Exodus 3-4 records Moses resisting the call, citing his own inadequacy, though God promised to be with him."),
    c("Among the twelve spies sent into Canaan, who alone trusted God's promise about the land?", "Joshua and Caleb", "Moses and Aaron", "Nadab and Abihu", "Eldad and Medad",
      "Numbers 13-14 records that Joshua and Caleb alone, among the twelve spies, trusted God could give Israel the promised land."),
    st("How did Joshua lead the conquest of Jericho?", ["Through careful obedience to God's unusual battle instructions", "Through conventional military siege tactics", "By negotiating a treaty with Jericho", "By avoiding the city entirely"], 0,
      "Joshua 6 records Joshua leading Israel to conquer Jericho through obedience to God's unusual instructions, rather than conventional military strategy.")
  ];

  Q.love = [
    c("According to John 3:16, why did God give his Son?", "Because God so loved the world, that whoever believes in him should not perish but have eternal life", "To condemn the world for its sins", "To establish a new political kingdom", "To replace the Law of Moses with a new law",
      "John 3:16-18 states that God's love for the world led him to give his Son so that believers would have eternal life, and that Jesus came to save, not condemn, the world."),
    st("According to John 13:34-35, what is the distinguishing mark of Jesus's disciples?", ["Loving one another", "Wealth and status", "Strict observance of dietary laws", "Political influence"], 0,
      "John 13:34-35 records Jesus teaching that love for one another is how everyone will know his disciples."),
    c("According to John 15:12-13, what is the greatest form of love?", "Laying down one's life for one's friends", "Giving large sums of money", "Public declarations of faith", "Avoiding all conflict",
      "John 15:12-13 defines the greatest form of love as laying down one's life for one's friends, as Jesus himself would do."),
    st("According to 1 John 4:20, what does refusing to love a fellow believer show?", ["That a person cannot truly love God, whom they have not seen", "That a person is simply shy", "Nothing significant about one's faith", "That love for God is unaffected by love for others"], 0,
      "1 John 4:20 teaches that anyone who does not love their brother or sister, whom they have seen, cannot love God, whom they have not seen.")
  ];

  Q.miracles = [
    c("What name did the demons in the Gerasene demoniac give themselves?", "Legion", "Beelzebub", "Satan", "Baal",
      "Matthew 8:28-34 and Mark 5:1-20 record the demons identifying themselves as 'Legion' before being sent into a herd of pigs."),
    st("How long had Lazarus been in the tomb before Jesus raised him?", ["Four days", "One day", "Seven days", "Forty days"], 0,
      "John 11:1-45 records that Lazarus had been in the tomb four days when Jesus raised him, declaring 'I am the resurrection and the life.'"),
    c("How many loaves and fish did Jesus use to feed the five thousand?", "Five loaves and two fish", "Two loaves and five fish", "Seven loaves and three fish", "Ten loaves and no fish",
      "Matthew 14:13-21 and John 6:1-13 record Jesus feeding five thousand people with five loaves and two fish, with twelve baskets of leftovers."),
    st("What did the centurion express that caused Jesus to heal his servant from a distance?", ["Remarkable faith that Jesus need only 'say the word'", "A large financial offering", "A written legal petition", "A public display of mourning"], 0,
      "Matthew 8:5-13 records the centurion's faith that Jesus need only 'say the word' for his servant to be healed, without needing to visit in person.")
  ];

  Q.mission_disciples = [
    c("To whom was the mission of the twelve mainly directed?", "The lost sheep of Israel", "The Roman Empire generally", "Gentile nations exclusively", "Only the city of Jerusalem",
      "Matthew 10:5-6 records that the twelve were sent specifically to 'the lost sheep of Israel.'"),
    st("How were the seventy (or seventy-two) sent out, according to Luke 10?", ["In pairs, ahead of Jesus to towns he planned to visit", "Alone, to distant foreign lands", "Only to wealthy households", "With soldiers for protection"], 0,
      "Luke 10:1-24 records Jesus sending the seventy out in pairs ahead of him, to prepare the towns he intended to visit."),
    c("What instruction did Jesus give to both the twelve and the seventy regarding provisions?", "Travel light and depend on the hospitality of those who receive them", "Carry large sums of money for expenses", "Bring weapons for self-defence", "Avoid speaking to strangers",
      "Both missions were instructed to travel without extra provisions and depend on hospitality, trusting God's provision."),
    st("What did the seventy report with joy upon their return?", ["Even demons submitted to them in Jesus's name", "They had gained great wealth", "They had been welcomed everywhere without exception", "They had built new synagogues"], 0,
      "Luke 10:17-24 records the seventy returning with joy, reporting that even demons submitted to them in Jesus's name.")
  ];

  Q.mission_gentiles = [
    c("What happened to Saul on the road to Damascus?", "He was dramatically converted by an encounter with the risen Christ", "He was arrested by Roman soldiers", "He met with the apostle Peter", "He received a vision of the temple",
      "Acts 9:1-30 records Saul's dramatic conversion on the road to Damascus, which left him temporarily blind until Ananias restored his sight."),
    st("What vision prepared Peter to visit Cornelius, a Gentile?", ["A vision of unclean animals declared clean", "A vision of the temple being rebuilt", "A vision of a burning bush", "A vision of a scroll being eaten"], 0,
      "Acts 10 records Peter's vision of unclean animals declared clean, which prepared him to realise God shows no favouritism and to preach to Cornelius's household."),
    c("What decision did the Council of Jerusalem (Acts 15) make regarding Gentile believers?", "They need not be circumcised or keep the full Mosaic law", "They must fully convert to Judaism first", "They could not be baptised", "They were banned from church fellowship",
      "Acts 15 records the Council of Jerusalem deciding that Gentile believers need not be circumcised, asking only that they abstain from a few specific practices."),
    st("Who was commissioned by the church at Antioch for missionary work to the Gentiles?", ["Barnabas and Saul (Paul)", "Peter and John", "James and Jude", "Timothy and Titus"], 0,
      "Acts 13 records the church at Antioch, directed by the Holy Spirit, setting apart and commissioning Barnabas and Saul for missionary work.")
  ];

  Q.new_life_christ = [
    c("According to Romans 6:1-4, what does baptism picture for the believer?", "Union with Christ's death and resurrection into a new life", "A ritual with no spiritual meaning", "Membership in a specific nation", "Forgiveness without any change of life",
      "Romans 6:1-4 teaches that believers, through baptism, are united with Christ's death and resurrection, enabling a new life."),
    st("Galatians 5:16-26 contrasts the acts of the flesh with", ["the fruit of the Spirit", "the works of the law", "the rituals of the temple", "the customs of the nations"], 0,
      "Galatians 5:16-26 contrasts the 'acts of the flesh' with the 'fruit of the Spirit,' such as love, joy, peace and patience."),
    c("According to 2 Corinthians 5:17, what happens to someone who is 'in Christ'?", "The new creation has come; the old has gone, the new is here", "Nothing changes outwardly or inwardly", "They must still earn their salvation", "They lose their previous identity entirely",
      "2 Corinthians 5:17 declares that anyone in Christ is a new creation, with the old life gone and the new life present."),
    st("What does 1 Thessalonians 4:1-8 tie the new life to specifically?", ["Practical sexual and moral purity", "Financial prosperity", "Political involvement", "Avoiding all forms of work"], 0,
      "1 Thessalonians 4:1-8 ties the new life to practical sexual and moral purity, since God has called believers to live a holy life.")
  ];

  Q.obedience_disobedience = [
    c("What consequence did Moses suffer for striking the rock instead of speaking to it?", "He was barred from entering the Promised Land", "He lost his position as leader immediately", "He was struck blind", "He was exiled to Egypt",
      "Numbers 20:7-12 and Deuteronomy 34:1-6 record that Moses's disobedience in striking the rock barred him from entering Canaan."),
    st("What cost Saul the kingship, according to 1 Samuel 15?", ["Disobeying instructions to fully destroy the Amalekites and their livestock", "Refusing to fight any battles", "Marrying a foreign wife", "Building an idol temple"], 0,
      "1 Samuel 15 records that Saul disobeyed instructions to fully destroy the Amalekites, keeping the best livestock for sacrifice, which cost him the kingship."),
    c("What reward did Abraham receive for his obedience in offering Isaac?", "A reaffirmed covenant of blessing and descendants", "Immediate wealth", "A new name only", "Exemption from further testing",
      "Genesis 22:1-19 records that Abraham's obedience in offering Isaac led to a reaffirmed covenant of blessing and descendants."),
    st("What disobedience did Israel commit while Moses was on the mountain?", ["Making and worshipping a golden calf", "Refusing to leave Egypt", "Attacking Mount Sinai", "Rejecting Aaron as priest"], 0,
      "Exodus 32 records Israel making and worshipping a golden calf while Moses received the law on the mountain, provoking God's anger.")
  ];

  Q.opposition_gospel = [
    c("What did Peter and John say when ordered to stop preaching in Jesus's name?", "'We must obey God rather than human beings'", "They agreed to stop immediately", "They asked for payment to continue", "They fled the city",
      "Acts 5:17-42 records Peter and John (and the apostles) declaring they must obey God rather than human beings, refusing to stop preaching."),
    st("Who became the first Christian martyr, according to Acts 7?", ["Stephen", "Philip", "Barnabas", "James, brother of John"], 0,
      "Acts 6:8-15 and 7 record Stephen being stoned to death after a bold speech before the Sanhedrin, becoming the first Christian martyr."),
    c("What did Stephen pray as he was being stoned?", "That God would forgive his killers", "That God would strike down his killers", "That God would send an angel to rescue him", "He said nothing",
      "Acts 7:60 records Stephen praying for his killers' forgiveness as he was stoned to death."),
    st("How did persecution, intended to destroy the church, actually help it grow?", ["It scattered believers, who then preached the gospel in new areas", "It had no effect on the church's spread", "It caused all believers to stop preaching", "It led only to internal church division"], 0,
      "Acts 8:1-4 records that persecution scattered believers from Jerusalem, who then preached the gospel wherever they went, spreading it further.")
  ];

  Q.parental_responsibility = [
    c("What was Eli's failure regarding his sons Hophni and Phinehas?", "He failed to remove them from their priestly positions despite their wickedness", "He disowned them publicly", "He had no sons", "He appointed them as kings",
      "1 Samuel 2-3 records that Eli rebuked his sons but failed to remove them from their priestly office, bringing judgment on his house."),
    st("What did Samuel's own sons do as judges, according to 1 Samuel 8?", ["They turned aside after dishonest gain and perverted justice", "They led Israel into great prosperity", "They refused to accept the position", "They were killed in battle"], 0,
      "1 Samuel 8:1-5 records that Samuel's sons accepted bribes and perverted justice, contributing to Israel's demand for a king."),
    c("What positive example of parental/leadership responsibility does Asa provide?", "He removed idolatrous practices, even deposing his own grandmother for promoting idol worship", "He ignored all forms of religious reform", "He appointed his sons to high office regardless of character", "He increased taxes on the poor",
      "1 Kings 15:9-15 records Asa doing what was right in the Lord's eyes, even deposing his grandmother from her position for promoting idol worship."),
    st("What family tragedy resulted from David's failure to discipline Amnon?", ["Absalom's rebellion and severe family conflict", "Solomon's early death", "The loss of the kingdom to Egypt", "A famine across Judah"], 0,
      "2 Samuel 13-19 records that David's failure to act decisively after Amnon's assault on Tamar contributed to Absalom's rebellion and severe family tragedy.")
  ];

  Q.punishment_hope = [
    c("According to Ezekiel 18, who bears responsibility for a person's sin?", "Each individual for their own sin", "Only their parents", "The whole nation collectively, regardless of individual choice", "No one; sin has no real consequence",
      "Ezekiel 18 insists on individual responsibility for sin, rejecting the idea that children merely suffer for their parents' sins without their own guilt."),
    st("What does the vision of the valley of dry bones in Ezekiel 37 picture?", ["Restoration and renewed life for Israel after judgment", "Permanent destruction with no hope", "A military victory over Babylon", "The building of a new temple"], 0,
      "Ezekiel 37:1-14 uses Israel's lifeless exile condition as the picture from which restoration hope springs, as the bones come back to life."),
    c("According to Isaiah 61, what does God's message of restoration include?", "Binding up the brokenhearted and liberty for captives", "Permanent exile with no return", "The destruction of Jerusalem's remaining walls", "Silence from all the prophets",
      "Isaiah 61 proclaims good news to the afflicted, binding up the brokenhearted, and liberty for captives, as part of restoration."),
    st("According to Jeremiah, what is the condition for Judah's hope and restoration?", ["Genuine repentance and turning back to God", "Military strength alone", "Alliance with foreign nations", "Ignoring the warnings of prophets"], 0,
      "Jeremiah 3:12-14 calls for genuine repentance and turning back to God as the condition for hope and restoration.")
  ];

  Q.religious_reforms_judah = [
    c("What triggered King Josiah's religious reforms?", "The rediscovery of the Book of the Law during Temple repairs", "A military victory over Egypt", "A vision given directly to Josiah", "Advice from a foreign king",
      "2 Kings 22 records that the Book of the Law was rediscovered during Temple repairs, and when read to Josiah, he tore his robes in distress."),
    st("What did Josiah's reforms include, according to 2 Kings 23?", ["Destroying pagan shrines and removing corrupt priests", "Building new shrines to foreign gods", "Abolishing the Passover entirely", "Exiling the entire population"], 0,
      "2 Kings 23:1-30 records Josiah destroying pagan 'high places' and removing corrupt priests who had served false gods."),
    c("What did Josiah lead the people to do regarding the covenant?", "Publicly renew their covenant commitment to follow the Lord", "Abandon the covenant entirely", "Create an entirely new covenant", "Delay any covenant renewal indefinitely",
      "Josiah gathered the people and led them in publicly renewing their covenant commitment to follow the Lord 'with all his heart and all his soul.'"),
    st("What religious observance did Josiah reinstate, which had been neglected since the time of the judges?", ["The Passover", "Circumcision", "The Sabbath", "Temple taxation"], 0,
      "2 Kings 23 notes that Josiah reinstated proper observance of the Passover, which had not been kept this way since the time of the judges.")
  ];

  Q.resurrection_ascension = [
    c("Who first discovered the empty tomb, according to the Gospels?", "Mary Magdalene and other women", "The eleven disciples together", "The Roman guards", "The chief priests",
      "All four Gospels record that women, including Mary Magdalene, first discovered the empty tomb on the first day of the week."),
    st("Which disciple famously doubted the resurrection until he could touch Jesus's wounds?", ["Thomas", "Peter", "John", "Andrew"], 0,
      "John 20 records Thomas doubting until he could touch Jesus's wounds, after which he declared, 'My Lord and my God!'"),
    c("What did Jesus command in the Great Commission (Matthew 28:18-20)?", "To go and make disciples of all nations, baptising and teaching them", "To remain only in Jerusalem", "To avoid contact with Gentiles", "To build a new temple immediately",
      "Matthew 28:18-20 records Jesus commanding his followers to make disciples of all nations, promising to be with them always."),
    st("From where did Jesus ascend into heaven, according to Acts 1?", ["The Mount of Olives", "Mount Sinai", "The temple courts", "The Sea of Galilee"], 0,
      "Luke 24:50-53 and Acts 1:1-11 record Jesus's ascension from the Mount of Olives, witnessed by the disciples.")
  ];

  Q.sermon_mount = [
    c("What opens the Sermon on the Mount in Matthew 5?", "The Beatitudes", "The Lord's Prayer", "The parable of the sower", "The Great Commission",
      "Matthew 5:3-12 records the Beatitudes opening the Sermon on the Mount, pronouncing blessings on the poor in spirit, those who mourn, the meek, and others."),
    st("According to Matthew 6:24, what cannot be served together?", ["God and money", "Family and friends", "Law and grace", "Faith and works"], 0,
      "Matthew 6:24 states plainly, 'you cannot serve both God and money.'"),
    c("How does the Sermon on the Mount raise the standard of the law?", "By linking anger to murder and lust to adultery, addressing the heart", "By abolishing the law entirely", "By focusing only on outward rituals", "By exempting the wealthy from its demands",
      "Matthew 5 raises the law's standard beyond outward action, linking anger to murder and lust to adultery, addressing the condition of the heart."),
    st("What does Jesus instruct regarding giving, prayer and fasting in Matthew 6?", ["They should be practised without seeking public praise", "They should always be done publicly for witness", "Only giving matters, not prayer or fasting", "They are optional for true believers"], 0,
      "Matthew 6 instructs believers to practise righteousness (giving, prayer, fasting) without seeking public praise.")
  ];

  Q.sexual_immorality = [
    c("According to 1 Corinthians 6:19-20, what is the believer's body described as?", "A temple of the Holy Spirit", "A source of shame", "An unimportant physical shell", "Property of the state",
      "1 Corinthians 6:19-20 describes the believer's body as 'a temple of the Holy Spirit,' a key reason sexual immorality is uniquely serious."),
    st("According to Hebrews 13:4, what should be honoured and kept pure?", ["Marriage and the marriage bed", "Only religious ceremonies", "Public reputation alone", "Business dealings"], 0,
      "Hebrews 13:4 states that marriage should be honoured and the marriage bed kept pure, since God will judge the adulterer and all the sexually immoral."),
    c("According to Matthew 5:28, what does Jesus equate with adultery of the heart?", "Looking at someone lustfully", "Simply noticing another person", "Marrying more than once", "Remaining unmarried",
      "Matthew 5:28 teaches that looking at someone lustfully is equated with committing adultery in the heart."),
    st("What remedy for sexual immorality does 1 Corinthians 6:18 teach?", ["Fleeing from it, rather than reasoning with the temptation", "Engaging with the temptation to understand it", "Ignoring the issue entirely", "Relying solely on legal penalties"], 0,
      "1 Corinthians 6:18 teaches believers to flee sexual immorality rather than reasoning with the temptation.")
  ];

  Q.social_justice_love = [
    c("What does Amos 5:24 demand instead of empty religious festivals?", "That justice roll on like a river, righteousness like a never-failing stream", "More elaborate sacrifices", "Greater wealth for the priesthood", "Stricter Sabbath observance alone",
      "Amos 5:21-24 records God rejecting empty religious festivals and demanding that justice and righteousness flow like a river."),
    st("What practice did Amos condemn regarding the poor?", ["Selling the needy for the price of sandals", "Giving generously to orphans", "Building shelters for the homeless", "Reducing taxes on the poor"], 0,
      "Amos 2:6-8 condemns Israel for exploiting the poor, including selling the needy for the price of sandals."),
    c("What does Hosea's marriage to the unfaithful Gomer picture?", "Israel's spiritual unfaithfulness to God and God's persistent, redeeming love", "A purely personal family matter with no wider meaning", "God's rejection of Israel permanently", "The superiority of Gomer over Hosea",
      "Hosea 1-3 uses the prophet's difficult marriage to Gomer as a living picture of Israel's unfaithfulness and God's persistent, redeeming love."),
    st("According to James 1:27, what does true religion involve?", ["Caring for orphans and widows in distress and keeping oneself unstained by the world", "Elaborate public ceremonies only", "Avoiding all contact with the needy", "Focusing solely on personal wealth"], 0,
      "James 1:27 defines true religion as caring for orphans and widows in distress and keeping oneself unstained by the world.")
  ];

  Q.spiritual_gifts = [
    c("According to 1 Corinthians 12:7, why are spiritual gifts given?", "For the common good", "For personal status and pride", "Only for church leaders to use", "To create division within the church",
      "1 Corinthians 12:7 teaches that the manifestation of the Spirit is given to each person 'for the common good.'"),
    st("What does 1 Corinthians 14 prioritise in public worship?", ["Intelligible prophecy over uninterpreted tongues", "Uninterpreted tongues over all other gifts", "Silence from all members", "Only musical gifts"], 0,
      "1 Corinthians 14 regulates the orderly use of gifts, preferring intelligible prophecy that builds up the church over uninterpreted tongues."),
    c("How do spiritual gifts differ from natural talents?", "Gifts are specifically given and empowered by the Holy Spirit for ministry within the body of Christ", "They are identical in every respect", "Talents are always greater than gifts", "Gifts can be learned through practice alone",
      "Spiritual gifts are Spirit-given for ministry, while natural talents are human abilities usable with or without the Spirit's empowering."),
    st("Which of these is listed among the spiritual gifts in Romans 12?", ["Serving, teaching, encouraging and giving generously", "Owning property", "Military command", "Political office"], 0,
      "Romans 12:3-18 lists gifts such as serving, teaching, encouraging, giving generously, leadership and showing mercy.")
  ];

  Q.baptism_temptation = [
    c("What happened as Jesus came up from the water at his baptism?", "The Spirit descended like a dove and a voice declared him God's beloved Son", "The sky grew dark with storms", "John the Baptist fell ill", "Nothing unusual occurred",
      "Matthew 3:13-17 records the Spirit descending like a dove and a voice from heaven declaring, 'This is my Son, whom I love; with him I am well pleased.'"),
    st("How long did Jesus fast before being tempted in the wilderness?", ["Forty days", "Three days", "Seven days", "One year"], 0,
      "Matthew 4:1-11 and Luke 4:1-13 record that Jesus fasted forty days before being tempted by the devil in the wilderness."),
    c("How did Jesus overcome each of the three temptations in the wilderness?", "By quoting relevant Scripture from Deuteronomy", "By physically fighting the devil", "By calling down angels immediately", "By negotiating terms with the devil",
      "Jesus overcame each temptation by quoting Scripture from Deuteronomy, affirming trust in and submission to God's word."),
    st("Why did Jesus insist on being baptised by John, despite John's protest?", ["'It was proper to fulfil all righteousness'", "He wanted to test John's abilities", "He needed cleansing from sin like everyone else", "It was a Roman legal requirement"], 0,
      "Matthew 3:15 records Jesus insisting on baptism to 'fulfil all righteousness,' publicly inaugurating his ministry.")
  ];

  Q.birth_early_life = [
    c("Why was Zechariah struck mute, according to Luke 1?", "He doubted the angel Gabriel's announcement about John's birth", "He refused to name his son", "He spoke against the temple priests", "He was punished for idolatry",
      "Luke 1:5-25 records Zechariah being struck mute for doubting the angel Gabriel's announcement that his wife would bear a son."),
    st("How did John the Baptist describe his own role, quoting Isaiah?", ["'A voice of one calling in the wilderness, prepare the way for the Lord'", "'The Messiah who will save Israel'", "'A king come to rule the nations'", "'A priest offering sacrifices for sin'"], 0,
      "Luke 3:1-20 and Matthew 3:1-12 record John identifying himself, quoting Isaiah, as 'a voice of one calling in the wilderness, prepare the way for the Lord.'"),
    c("At what age did Jesus stay behind in the Jerusalem temple, astonishing the teachers?", "Twelve years old", "Seven years old", "Eighteen years old", "Thirty years old",
      "Luke 2:41-52 records the one detailed boyhood incident given in the Gospels, when Jesus, at twelve, stayed in the temple astonishing the teachers."),
    st("What did Jesus say to his anxious parents when they found him in the temple?", ["'I had to be in my Father's house'", "'I was lost and did not know the way home'", "'I was hiding from the teachers'", "'I wanted to avoid you both'"], 0,
      "Luke 2:49 records Jesus telling his anxious parents he 'had to be in my Father's house,' showing early awareness of his relationship with God.")
  ];

  Q.covenant = [
    c("What sign did God give for his covenant with Noah never to destroy all life by a flood again?", "The rainbow", "A sacrificial altar", "Circumcision", "The Passover lamb",
      "Genesis 9:1-17 records God's covenant with Noah, with the rainbow as its enduring sign."),
    st("What was given as the physical sign of God's covenant with Abraham?", ["Circumcision", "Baptism", "The rainbow", "The Sabbath"], 0,
      "Genesis 17:1-21 records circumcision as the physical sign of God's covenant with Abraham."),
    c("What distinguishes the new covenant from the old covenant, according to Jeremiah 31 and its New Testament fulfilment?", "The new covenant writes God's law on the heart and provides permanent forgiveness through Christ", "The new covenant requires more frequent animal sacrifices", "The old covenant offered permanent forgiveness, unlike the new", "There is no real difference between them",
      "The new covenant, prophesied in Jeremiah 31 and inaugurated by Christ, writes God's law on the heart and provides permanent forgiveness, unlike the old covenant's repeated sacrifices."),
    st("What did God promise Abraham regarding his descendants and all nations?", ["That through his offspring, all nations would be blessed", "That only his immediate family would be blessed", "That his descendants would never face hardship", "That no covenant would be made with him"], 0,
      "Genesis 12:1-9 records God's promise to Abraham that through his offspring, all nations would be blessed.")
  ];

  Q.great_confession = [
    c("Where did Peter make his great confession that Jesus is the Christ?", "Caesarea Philippi", "Jerusalem", "Nazareth", "Capernaum",
      "Matthew 16:13-20 records Peter's confession taking place at Caesarea Philippi."),
    st("What exactly did Peter confess about Jesus?", ["'You are the Messiah, the Son of the living God'", "'You are a great prophet, like Elijah'", "'You are John the Baptist returned'", "'You are a wise teacher only'"], 0,
      "Peter's confession was, 'You are the Messiah (Christ), the Son of the living God.'"),
    c("What did Jesus say he would build on Peter's confession?", "His church", "A new temple in Jerusalem", "A political kingdom immediately", "A new set of laws",
      "Jesus declared that on this confession ('this rock') he would build his church, giving Peter the keys of the kingdom of heaven."),
    st("How did Peter respond when Jesus began teaching about his coming suffering and death?", ["He resisted, drawing a sharp rebuke from Jesus", "He fully understood and accepted it immediately", "He left the group of disciples", "He asked to die in Jesus's place"], 0,
      "Peter resisted Jesus's teaching about his coming suffering, drawing the rebuke 'Get behind me, Satan,' showing he had not yet accepted Jesus's path of suffering.")
  ];

  Q.holy_spirit_mission = [
    c("What signs accompanied the Holy Spirit's coming at Pentecost?", "A sound like rushing wind and tongues of fire", "A total solar eclipse", "A violent earthquake only", "Complete silence among the crowd",
      "Acts 2:1-41 records signs of a sound like rushing wind, tongues of fire resting on each person, and speaking in other languages."),
    st("About how many people were added to the church on the day of Pentecost?", ["About three thousand", "About three hundred", "About thirty", "About thirty thousand"], 0,
      "Acts 2:41 records about three thousand people being added to the church after Peter's Pentecost sermon."),
    c("What prophecy did Peter explain the Pentecost events as fulfilling?", "Joel's prophecy", "Isaiah's prophecy about a suffering servant", "Jeremiah's prophecy about a new covenant", "Daniel's prophecy about the end times",
      "Acts 2:1-41 records Peter explaining the Pentecost events as the fulfilment of Joel's prophecy."),
    st("How did the church's mission begin to spread beyond Jerusalem, according to Acts 8?", ["Believers scattered by persecution preached wherever they went", "The apostles were forbidden from ever leaving Jerusalem", "The mission remained confined to Jerusalem permanently", "Roman soldiers spread the gospel"], 0,
      "Acts 8:4-40 shows the gospel spreading as believers scattered by persecution preached wherever they went, including Philip's ministry in Samaria.")
  ];

  Q.last_supper = [
    c("What did Jesus say the bread represented at the Last Supper?", "'This is my body given for you'", "A symbol with no real meaning", "A reminder of the Exodus alone", "A sign of coming judgment",
      "Matthew 26:17-30 and Luke 22:7-23 record Jesus taking bread, breaking it, and saying, 'This is my body given for you.'"),
    st("What did Jesus say the cup represented?", ["'The new covenant in my blood, poured out for you'", "Ordinary wine for the meal", "A toast to his disciples' future success", "Water for ceremonial washing"], 0,
      "Luke 22:19-20 records Jesus saying, 'This cup is the new covenant in my blood, which is poured out for you.'"),
    c("What did Jesus do before the Last Supper meal, according to John 13?", "He washed the disciples' feet as an example of humble service", "He refused to eat with them", "He sent them away before the meal", "He appointed new disciples",
      "John 13:2-38 records Jesus washing the disciples' feet before the meal, modelling humble service."),
    st("What church practice is founded on the Last Supper?", ["Holy Communion (the Lord's Supper)", "Water baptism", "The laying on of hands", "Fasting during Lent"], 0,
      "The Last Supper is the foundation for the church's ongoing practice of Holy Communion, a continuing act of remembrance.")
  ];

  Q.law_grace = [
    c("According to Galatians 3:19-29, what was the purpose of the Law?", "It was added because of transgressions, acting as a guardian until Christ came", "It was meant to be the ultimate means of righteousness forever", "It replaced the promise given to Abraham", "It had no real spiritual purpose",
      "Galatians 3:19-29 explains that the Law was added because of transgressions, acting as a guardian until Christ came, revealing sin."),
    st("According to Romans 5:20, what happens where sin increased?", ["Grace increased all the more", "Judgment became permanent with no hope", "The Law was abolished immediately", "Sacrifices became unnecessary before Christ"], 0,
      "Romans 5:20 teaches that where sin increased, grace increased all the more, so grace might reign through righteousness leading to eternal life."),
    c("How does Romans 4:13-25 describe Abraham's righteousness?", "It came through faith, before the Law was even given", "It came through keeping the Law perfectly", "It came through circumcision alone", "It came through his wealth and status",
      "Romans 4:13-25 teaches that Abraham was credited with righteousness by faith, before the Law was given."),
    st("What does 'grace' mean, as taught in Romans 3:24?", ["God's unmerited favour, given freely rather than earned", "A reward earned strictly by good works", "A temporary covering that expires", "A concept found only in the Old Testament"], 0,
      "Romans 3:24 roots grace in being 'justified freely by his grace,' meaning it is unearned favour freely given.")
  ];

  Q.parables = [
    c("What is a parable?", "A short, simple story from everyday life used to illustrate a spiritual or moral truth", "A direct command with no illustration", "A historical record of actual events only", "A legal ruling by religious authorities",
      "A parable is a short, simple story drawn from everyday life, used to illustrate a spiritual or moral truth."),
    st("What does the parable of the rich fool (Luke 12:13-21) warn against?", ["Storing up earthly wealth while being 'not rich toward God'", "Owning any property at all", "Helping the poor", "Working hard for a living"], 0,
      "The rich fool built bigger barns to store his abundance, only to die that night, illustrating the folly of storing earthly wealth while neglecting one's relationship with God."),
    c("How does the parable of the Good Samaritan (Luke 10:25-37) redefine 'neighbour'?", "As anyone in need, regardless of social or ethnic boundary", "As only those of the same nationality", "As only close family members", "As only members of one's own religion",
      "The Good Samaritan redefines 'neighbour' as anyone in need, regardless of social or ethnic boundary."),
    st("What does the parable of the prodigal son (Luke 15:11-32) picture?", ["God's eager, celebrating welcome of the repentant sinner", "A father who refuses to forgive his son", "A son who is punished severely upon his return", "A story with no spiritual application"], 0,
      "The parable of the prodigal son pictures God's eager, celebrating welcome of the repentant sinner.")
  ];

  Q.second_coming = [
    c("According to 1 Thessalonians 4:13-18, what will happen at the Lord's return?", "The dead in Christ will rise first, then believers caught up to meet the Lord", "Only the living will be taken, with no resurrection", "The event will occur with no warning signs at all", "Believers will remain on earth forever",
      "1 Thessalonians 4:13-18 describes the dead in Christ rising first, then the living caught up together with them to meet the Lord."),
    st("In Matthew 25:31-46, how are 'the sheep and the goats' separated?", ["By how they treated 'the least of these' (the hungry, the stranger, the sick, the imprisoned)", "By their wealth and social status", "By their nationality", "By their occupation"], 0,
      "Matthew 25:31-46 pictures the Son of Man separating people based on practical compassion shown to 'the least of these.'"),
    c("According to 1 Thessalonians 5:2, how will the day of the Lord come?", "Like a thief in the night", "With advance warning given to everyone", "Only after a long period of peace", "At a precisely predicted time",
      "1 Thessalonians 5:2 teaches that the day of the Lord will come unexpectedly, 'like a thief in the night.'"),
    st("What does 2 Thessalonians 2:1-12 warn will precede Christ's return?", ["Apostasy (rebellion) and the appearance of a 'man of lawlessness'", "A period of worldwide peace with no conflict", "The complete disappearance of the church", "A universal agreement on all religions"], 0,
      "2 Thessalonians 2:1-12 warns of a coming 'man of lawlessness' and apostasy preceding the day of Christ's return.")
  ];

  Q.sovereignty_god = [
    c("According to Genesis 1-2, how did God create the universe?", "In an ordered sequence over six days, by his spoken word", "Through a chaotic, random process", "With the help of other divine beings", "Over millions of years with no clear order",
      "Genesis 1-2 describes God creating the universe in an ordered sequence over six days, by his spoken word."),
    st("What image does Jeremiah 18:1-16 use to teach God's sovereign right over nations?", ["A potter shaping clay", "A shepherd and his flock", "A vine and its branches", "A soldier and his armor"], 0,
      "Jeremiah 18:1-16 uses the image of a potter shaping clay to teach God's sovereign right to shape and reshape the nations."),
    c("According to Romans 8:28, what does God do in all things for those who love him?", "He works for their good", "He guarantees they will never suffer", "He removes all human choice", "He ignores their circumstances entirely",
      "Romans 8:28 affirms that 'in all things God works for the good of those who love him.'"),
    st("What responsibility did God give man and woman in creation, according to Genesis 1-2?", ["To rule over and care for creation", "To remain passive observers of creation", "To avoid all interaction with the created world", "To worship created things instead of God"], 0,
      "Genesis 1-2 records man and woman being given responsibility to rule over and care for creation, made in God's image.")
  ];

  Q.supremacy_god = [
    c("How many prophets of Baal did Elijah challenge on Mount Carmel?", "450", "12", "70", "1,000",
      "1 Kings 18 records Elijah challenging 450 prophets of Baal to a public contest of sacrifice and fire."),
    st("What did Elijah do to his own altar before praying, to remove any doubt about the result?", ["He soaked it with water", "He hid it from view", "He built it secretly at night", "He left it unprepared"], 0,
      "1 Kings 18 records Elijah deliberately soaking his sacrifice and altar with water, removing any possibility of trickery before God sent fire."),
    c("What did the fire from heaven consume on Mount Carmel?", "The sacrifice, the wood, the stones and even the water in the trench", "Only the wooden altar", "Nothing visible to the people", "Only the prophets of Baal",
      "1 Kings 18 records fire falling from heaven and consuming the sacrifice, wood, stones, and even the water in the trench."),
    st("How did the people respond after witnessing the contest on Mount Carmel?", ["They fell down and declared, 'The Lord, he is God'", "They demanded a second contest", "They sided with the prophets of Baal", "They remained unmoved and indifferent"], 0,
      "1 Kings 18 records the people falling down and declaring, 'The Lord, he is God,' after witnessing the decisive contest.")
  ];

  Q.transfiguration = [
    c("Which three disciples witnessed the Transfiguration?", "Peter, James and John", "Peter, Andrew and Philip", "John, Thomas and Matthew", "James, Jude and Bartholomew",
      "Matthew 17:1-13 records Jesus taking Peter, James and John up a high mountain, where he was transfigured before them."),
    st("Which two Old Testament figures appeared with Jesus at the Transfiguration?", ["Moses and Elijah", "Abraham and Isaac", "David and Solomon", "Isaiah and Jeremiah"], 0,
      "Moses (representing the Law) and Elijah (representing the Prophets) appeared, talking with Jesus about his coming death in Jerusalem."),
    c("What did the voice from the cloud say at the Transfiguration?", "'This is my Son, whom I love; with him I am well pleased. Listen to him!'", "'This is Elijah returned to earth'", "'Build three shelters here'", "'Say nothing of what you have seen'",
      "Matthew 17:1-13 records the voice from the cloud declaring, 'This is my Son, whom I love; with him I am well pleased. Listen to him!'"),
    st("What did Peter suggest doing when he saw Moses and Elijah with Jesus?", ["Building three shelters", "Returning to Jerusalem immediately", "Calling the other disciples up the mountain", "Offering a sacrifice on the spot"], 0,
      "Peter, overwhelmed by the sight, suggested building three shelters, before a cloud overshadowed them and the voice spoke.")
  ];

  Q.trials_death = [
    c("What charge did the Sanhedrin condemn Jesus for?", "Blasphemy, after he affirmed being the Son of God", "Theft", "Treason against Rome only", "Breaking Roman civil law",
      "Matthew 26:36-75 records the Sanhedrin condemning Jesus for blasphemy after he affirmed being the Son of God."),
    st("What did Pilate conclude about Jesus during his trial?", ["He found no legal basis for a charge against Jesus", "He found Jesus clearly guilty of treason", "He refused to hear the case at all", "He condemned Jesus immediately without question"], 0,
      "John 18:28-40 and parallel accounts record Pilate finding no legal basis for a charge, though he eventually yielded to the crowd's pressure."),
    c("Who was released instead of Jesus, at the crowd's demand?", "Barabbas", "Caiaphas", "Herod", "Nicodemus",
      "Matthew 27:11-26 records the crowd choosing Barabbas, a criminal, to be released instead of Jesus."),
    st("What did Jesus say from the cross regarding his executioners?", ["'Father, forgive them, for they do not know what they are doing'", "'Let them be punished severely'", "He said nothing about them", "He asked God to curse them"], 0,
      "Luke 23:34 records Jesus praying, 'Father, forgive them, for they do not know what they are doing,' even while being unjustly executed.")
  ];

  Q.triumphal_entry = [
    c("What animal did Jesus ride into Jerusalem, fulfilling prophecy?", "A young donkey", "A warhorse", "A camel", "No animal; he walked",
      "Matthew 21:1-17 records Jesus entering Jerusalem riding a young donkey, fulfilling Zechariah's prophecy of a humble king."),
    st("What did the crowds shout as Jesus entered Jerusalem?", ["'Hosanna'", "'Crucify him'", "'Hail Caesar'", "'Away with him'"], 0,
      "The crowds shouted 'Hosanna' and spread cloaks and palm branches, praising Jesus as the coming king."),
    c("What did Jesus do upon entering the Temple, according to Matthew 21?", "He drove out those buying and selling, overturning the money changers' tables", "He offered a sacrifice of thanksgiving", "He appointed new priests", "He remained silent and left immediately",
      "Jesus drove out the money changers, declaring, 'My house will be called a house of prayer, but you are making it a den of robbers.'"),
    st("What effect did the cleansing of the Temple have on the religious leaders?", ["It increased their hostility toward Jesus", "It caused them to welcome Jesus as Messiah", "It had no effect on their plans", "It led them to abandon the Temple"], 0,
      "The public, authority-challenging cleansing of the Temple directly increased the religious leaders' hostility toward Jesus, contributing to their plot against him.")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["crk"] = Q;
})();
