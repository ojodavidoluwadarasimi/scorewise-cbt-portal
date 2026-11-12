// Use of English content: comprehension, concord, vocabulary, tenses, idioms and figures of speech.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["english"] = {
  topics: [
    {
      id: "comprehension",
      title: "Comprehension passages",
      summary: "How to read a passage quickly and answer questions on facts, reasons and inference.",
      passages: {
        p1: "Every morning, before the sun was fully up, Mama Tolu arrived at Ketu market and arranged her tomatoes in neat red pyramids. She had sold tomatoes for twenty years, and she knew that a tidy stall attracted more buyers than a loud voice. At the end of each day she put a small part of her earnings into a tin box, even on days when business was slow. When her son Tolu passed his school examinations, she opened the tin box and paid his fees without borrowing from anyone. 'Small money, kept every day, becomes big money,' she liked to tell the young traders around her. Some laughed at her habit, but none of them could pay school fees on time.",
        p2: "The debate club at Unity College meets every Thursday after classes. Last term, the members argued about whether students should be allowed to use phones in school. Ada spoke first. She said that phones could help students look up difficult words and watch short lessons. Chuka disagreed. He said that phones disturbed lessons and that many students used them for games instead of study. The judges did not choose a winner on the strength of loud speeches. They praised the speaker who gave clear reasons and listened carefully to the other side. At the end, the club agreed that phones should be allowed in the library only."
      },
      lesson: [
        { h: "A simple plan for any passage" },
        { p: "Comprehension questions test whether you can find facts, understand reasons and work out what the writer means without saying it directly. You do not need to understand every word. You need to find the right sentence quickly. A good plan saves minutes that you can use on harder questions." },
        { ol: ["Read the questions first, so you know what to look for.", "Read the passage once at a steady pace, marking the lines that answer each question.", "Go back to the marked lines and choose the option that matches the passage, not the option that you think is true in real life."] },
        { h: "Three kinds of question" },
        { table: { head: ["Kind", "What it asks", "How to answer"], rows: [["Fact", "What, who, when, where", "Find the exact words in the passage"], ["Reason", "Why something happened", "Look for words such as because, so and since"], ["Inference", "What the writer suggests", "Choose the option the passage supports without stating it"]] } },
        { p: "Wrong options often use words from the passage but change the meaning. Read each option fully and check it against the lines you marked. An option that is true but not mentioned in the passage is still wrong." },
        { h: "Words in context" },
        { p: "When a question asks the meaning of a word in the passage, read the whole sentence and the sentence before it. Replace the word with each option and see which one keeps the sense of the sentence." },
        { example: { q: "Passage: 'The old man walked slowly because his knee hurt.' Why did he walk slowly?", steps: "The word because points to the reason. The reason given is that his knee hurt.", a: "His knee hurt." } },
        { tip: "The answer is always in the passage. If you are choosing between two options, pick the one you can point to in a specific line." }
      ],
      fastTips: [
        "Read the questions before the passage so that you read with a purpose.",
        "Reason questions often hide the answer next to words such as because, since and so.",
        "Never use outside knowledge. The passage is the only authority."
      ],
      questions: [
        { q: "According to the passage, what did Mama Tolu believe attracted more buyers?", passageId: "p1", options: ["A loud voice", "Low prices", "Early arrival at the market", "A tidy stall"], answer: 3, explanation: "The passage says she knew that a tidy stall attracted more buyers than a loud voice." },
        { q: "Why did Mama Tolu save money even on slow days?", passageId: "p1", options: ["She wanted a bigger stall", "She did not trust the other traders", "She believed small savings made every day would grow into large savings", "She wanted the young traders to copy her"], answer: 2, explanation: "Her saying, 'Small money, kept every day, becomes big money,' shows that she believed small daily savings grow.", trap: "Option D is mentioned as something she told the young traders, but it is not the reason she saved." },
        { q: "What does the last sentence suggest about the young traders?", passageId: "p1", options: ["They were lazy workers", "They sold fewer tomatoes than she did", "They had no children", "They did not save regularly"], answer: 3, explanation: "They laughed at her habit of saving, yet none could pay school fees on time. This suggests that they did not save regularly." },
        { q: "When does the debate club at Unity College meet?", passageId: "p2", options: ["Every Thursday after classes", "Every Thursday morning", "Once each term", "Every day after school"], answer: 0, explanation: "The first sentence says that the club meets every Thursday after classes." },
        { q: "Whom did the judges praise?", passageId: "p2", options: ["The loudest speaker", "The speaker who gave clear reasons and listened to the other side", "The speaker who spoke first", "The speaker who used a phone"], answer: 1, explanation: "The judges praised the speaker who gave clear reasons and listened carefully to the other side." },
        { q: "Which statement best describes Chuka's opinion?", passageId: "p2", options: ["Phones help students learn new words", "Phones should be banned from the library", "Phones can harm learning in class", "Phones should be given to every student"], answer: 2, explanation: "Chuka said that phones disturbed lessons and that many students used them for games instead of study. So he believed they can harm learning.", trap: "Option A is Ada's opinion, not Chuka's." }
      ]
    },
    {
      id: "concord",
      title: "Concord (subject and verb agreement)",
      summary: "Making the verb agree with its real subject, including tricky cases.",
      lesson: [
        { h: "The basic rule" },
        { p: "A singular subject takes a singular verb and a plural subject takes a plural verb. The difficulty is that other words often stand between the subject and the verb. Find the real subject first, then choose the verb. Words in a phrase such as of the boys, together with her friends or as well as the driver do not change the real subject." },
        { h: "Tricky cases that JAMB likes" },
        { table: { head: ["Pattern", "Rule", "Example"], rows: [["Each, every, either, neither, one of", "Singular verb", "Each of the girls has a prize."], ["Neither ... nor, either ... or", "Verb agrees with the nearer subject", "Neither the manager nor the workers were present."], ["A number of", "Plural verb", "A number of students are absent."], ["The number of", "Singular verb", "The number of applicants has increased."], ["Subjects ending in s but singular", "Singular verb", "Physics is my favourite subject. The news is good."]] } },
        { p: "Collective nouns such as team, class and committee take a singular verb when they act as one unit, and a plural verb when the members act separately. In most JAMB questions the singular choice is the one expected." },
        { h: "How to check quickly" },
        { p: "Cross out the phrase between the subject and the verb. Read the sentence again with only the subject and the verb. The right choice will now sound correct." },
        { example: { q: "The teacher, together with her students, ______ going on a trip.", steps: "Cross out the phrase together with her students. The sentence becomes: The teacher ______ going on a trip. The subject is teacher, which is singular.", a: "is" } },
        { tip: "A number of means many, so it is plural. The number of means the total, so it is singular. Learn this pair, because it appears again and again." }
      ],
      fastTips: [
        "Cross out the words between the subject and the verb, then read the sentence again.",
        "Each, every, either, neither and one of always take a singular verb.",
        "With neither and nor, or either and or, the verb follows the subject that is nearer to it."
      ],
      questions: [
        { q: "The teacher, together with her students, ______ going on a trip.", options: ["are", "is", "were", "have"], answer: 1, explanation: "The real subject is teacher, which is singular. The phrase together with her students does not change it, so the verb is is." },
        { q: "Each of the girls ______ a prize.", options: ["have", "were given", "are given", "has"], answer: 3, explanation: "Each is singular, so it takes has. The phrase of the girls does not change that." },
        { q: "Neither the manager nor the workers ______ present at the meeting.", options: ["was", "is", "were", "has been"], answer: 2, explanation: "With neither and nor, the verb agrees with the nearer subject. The nearer subject is workers, which is plural, so we use were." },
        { q: "The number of applicants ______ increased this year.", options: ["have", "has", "are", "were"], answer: 1, explanation: "The number of means the total, so it is singular and takes has.", trap: "Do not confuse it with a number of, which means many and takes a plural verb." },
        { q: "Physics ______ my favourite subject.", options: ["are", "were", "is", "have been"], answer: 2, explanation: "Physics ends in s but it is the name of one subject, so it is singular and takes is." },
        { q: "A number of students ______ absent from school today.", options: ["was", "is", "has been", "were"], answer: 3, explanation: "A number of means many students, so the subject is plural and the verb is were." }
      ]
    },
    {
      id: "vocabulary",
      title: "Vocabulary: synonyms and antonyms",
      summary: "Choosing words with the same or opposite meaning, using the sentence as your guide.",
      lesson: [
        { h: "What the question asks" },
        { p: "A synonym is a word with nearly the same meaning. An antonym is a word with the opposite meaning. In JAMB, the word is shown in a sentence, usually in capital letters, and you choose the option that fits. Always read the full sentence, because many words have more than one meaning." },
        { h: "A reliable method" },
        { ol: ["Read the whole sentence and say in your own words what the capitalised word means here.", "Check the question: does it ask for the same meaning or the opposite meaning?", "Put each option into the sentence and keep the one that makes sense.", "Remove options that are only related to the topic but do not mean the same thing."] },
        { p: "Watch out for the opposite trap. If the question asks for an antonym, the synonym is usually included as an option. Read the question word again before you choose." },
        { h: "Building your word power" },
        { p: "Learn a few new words every day, with a sentence for each. Learn common prefixes: un, dis, in, im and mis often make the opposite meaning, as in happy and unhappy, or honest and dishonest. Reading news and stories in simple English also builds your vocabulary faster than memorising lists." },
        { example: { q: "Choose the word closest in meaning to DILIGENT: lazy, hardworking, clever, quiet.", steps: "A diligent student works carefully and with effort. Hardworking matches that meaning.", a: "hardworking" } },
        { tip: "Check whether the question asks for the same meaning or the opposite meaning before you look at the options. Many marks are lost by answering the wrong question." }
      ],
      fastTips: [
        "Say the sentence in your own words first, then match it to an option.",
        "Check for synonym or antonym in the question, because both kinds of options appear together.",
        "Learn five new words a day, each with a sentence of your own."
      ],
      questions: [
        { q: "Choose the word closest in meaning to the word in capitals. The manager gave a CANDID answer.", options: ["secret", "frank", "long", "angry"], answer: 1, explanation: "Candid means honest and direct. Frank has the same meaning." },
        { q: "Choose the word opposite in meaning to the word in capitals. Fresh water is SCARCE in that village.", options: ["rare", "limited", "abundant", "costly"], answer: 2, explanation: "Scarce means not enough. The opposite is abundant, which means plenty.", trap: "Rare and limited are synonyms of scarce. The question asks for the opposite." },
        { q: "Choose the word closest in meaning to the word in capitals. Ngozi is a DILIGENT student.", options: ["lazy", "clever", "hardworking", "quiet"], answer: 2, explanation: "Diligent means careful and hardworking." },
        { q: "Choose the word opposite in meaning to the word in capitals. The chairman was very GENEROUS.", options: ["kind", "rich", "gentle", "stingy"], answer: 3, explanation: "Generous means willing to give. The opposite is stingy, which means unwilling to give." },
        { q: "Choose the word closest in meaning to the word in capitals. The instruction was AMBIGUOUS.", options: ["clear", "unclear", "loud", "simple"], answer: 1, explanation: "Ambiguous means having more than one possible meaning, so it is unclear." },
        { q: "Choose the word opposite in meaning to the word in capitals. The museum keeps many ANCIENT tools.", options: ["old", "strange", "historic", "modern"], answer: 3, explanation: "Ancient means very old. The opposite is modern.", trap: "Old and historic are close to ancient, so they are the wrong direction." }
      ]
    },
    {
      id: "tenses",
      title: "Tenses and verb forms",
      summary: "Choosing the right tense using time words, backshift in reported speech and conditionals.",
      lesson: [
        { h: "Match the tense to the time word" },
        { p: "Most tense questions contain a clue. Look for words such as yesterday, since, for, by the time, already and when. Each clue points to one or two tenses. Read the clue first, then choose." },
        { table: { head: ["Clue", "Tense to use", "Example"], rows: [["yesterday, last week, ago", "Simple past", "They went to Abuja yesterday."], ["since, for, already, just", "Present perfect", "She has lived here since 2019."], ["by the time, before (past event)", "Past perfect", "By the time we arrived, the film had started."], ["when (a short event) interrupts a longer one", "Past continuous", "I was doing my homework when the light went off."]] } },
        { h: "Reported speech and conditionals" },
        { p: "When the reporting verb is in the past, the verb in the report moves one step back in time. Am or is becomes was, will becomes would, and the simple past becomes the past perfect. Words such as today and tomorrow also change to that day and the next day." },
        { p: "For an unreal present situation, use if with the simple past and would in the other part of the sentence. In this pattern, JAMB expects were after I, he, she and it: If I were you, I would study harder." },
        { example: { q: "'I am tired,' said Bola. Report this sentence.", steps: "The reporting verb said is in the past, so am moves back to was, and I becomes she.", a: "Bola said that she was tired." } },
        { tip: "Find the time word first. Since and for need the present perfect, and yesterday needs the simple past, so you can often answer before reading the options." }
      ],
      fastTips: [
        "Underline the time word, because it decides the tense.",
        "Since and for with an unfinished time need the present perfect.",
        "In unreal if sentences, use were for every person."
      ],
      questions: [
        { q: "She ______ in this town since 2019.", options: ["lives", "lived", "is living", "has lived"], answer: 3, explanation: "The word since points to the present perfect, so the correct form is has lived." },
        { q: "By the time we arrived, the film ______.", options: ["started", "had started", "has started", "was starting"], answer: 1, explanation: "By the time with a past event needs the past perfect, because the film started before we arrived." },
        { q: "If I ______ you, I would study harder.", options: ["was", "am", "were", "be"], answer: 2, explanation: "For an unreal situation after if, the correct form is were, even after I." },
        { q: "'I am tired,' said Bola. Bola said that she ______ tired.", options: ["is", "will be", "had been", "was"], answer: 3, explanation: "In reported speech after a past reporting verb, am changes to was.", trap: "Do not keep the present tense. The reporting verb said is in the past." },
        { q: "I ______ my homework when the light went off.", options: ["was doing", "did", "have done", "am doing"], answer: 0, explanation: "A longer action in progress in the past that is interrupted by a short event needs the past continuous: was doing." },
        { q: "They ______ to Abuja yesterday.", options: ["goes", "have gone", "gone", "went"], answer: 3, explanation: "Yesterday shows a finished time in the past, so we use the simple past went." }
      ]
    },
    {
      id: "idioms",
      title: "Idioms and figures of speech",
      summary: "Common idioms, and how to tell a simile, a metaphor, personification and hyperbole.",
      lesson: [
        { h: "Idioms" },
        { p: "An idiom is a group of words whose meaning is different from the meaning of the separate words. If you try to translate an idiom word for word, you will usually go wrong. You must learn the meaning as a whole. JAMB often gives the idiom in a sentence and asks you to choose the meaning that fits." },
        { table: { head: ["Idiom", "Meaning"], rows: [["spill the beans", "to reveal a secret"], ["break the ice", "to start a conversation and make people comfortable"], ["a piece of cake", "something very easy"], ["kick the bucket", "to die"], ["under the weather", "slightly ill"]] } },
        { h: "Figures of speech" },
        { p: "A figure of speech uses words in a special way to create a picture in the mind. These are the ones JAMB asks about most." },
        { table: { head: ["Figure", "What it does", "Example"], rows: [["Simile", "Compares two things using as or like", "as brave as a lion"], ["Metaphor", "Says one thing is another, without as or like", "Time is a thief."], ["Personification", "Gives human actions to a non human thing", "The wind whispered through the trees."], ["Hyperbole", "Exaggerates to make a point", "I have told you a million times."]] } },
        { example: { q: "Name the figure of speech in 'The sun smiled on the farmers.'", steps: "A smile is a human action, and the sun is not human. So the sun is given a human action.", a: "personification" } },
        { tip: "To separate a simile from a metaphor, look for the words as or like. If you see them, it is a simile." }
      ],
      fastTips: [
        "Learn each idiom as a whole phrase. Never translate it word by word.",
        "Look for as or like to spot a simile, and a human action in a non human thing for personification.",
        "Hyperbole always uses a clear exaggeration, such as a million times."
      ],
        questions: [
        { q: "In the sentence 'Do not spill the beans about the surprise party', what does spill the beans mean?", options: ["Reveal the secret", "Waste some food", "Cook a meal", "Tell a lie"], answer: 0, explanation: "To spill the beans means to reveal a secret." },
        { q: "The phrase 'break the ice' means to ______.", options: ["Cool a drink", "Start a conversation and make people comfortable", "Break a window", "End a quarrel"], answer: 1, explanation: "To break the ice means to start a conversation and ease the tension between people who have just met." },
        { q: "'The mathematics test was a piece of cake.' This means the test was ______.", options: ["very sweet", "very hard", "very easy", "very long"], answer: 2, explanation: "A piece of cake is an idiom that means something very easy." },
        { q: "Which figure of speech is used in 'The wind whispered through the trees'?", options: ["Simile", "Metaphor", "Hyperbole", "Personification"], answer: 3, explanation: "Whispering is a human action, but here it is given to the wind. This is personification." },
        { q: "Which figure of speech is 'as brave as a lion'?", options: ["Simile", "Metaphor", "Irony", "Hyperbole"], answer: 0, explanation: "It compares a person to a lion using the word as, so it is a simile.", trap: "In a metaphor the words as and like are not used. Check for them first." },
        { q: "'I have told you a million times to close the door.' The figure of speech here is ______.", options: ["Simile", "Personification", "Hyperbole", "Metaphor"], answer: 2, explanation: "A million times is a clear exaggeration to make a point, so it is hyperbole." }
      ]
    }
    ,{
      id: "passages",
      title: "Longer passages, JAMB grade",
      summary: "Three adult level passages with facts, inference, tone, purpose and word in context questions.",
      passages: {
        brain: "Every year, hundreds of Nigerian nurses, engineers and lecturers board flights with one way tickets. Their reasons are rarely mysterious. A nurse who works double shifts for a salary that cannot cover her rent will listen when a foreign hospital offers four times as much. An engineer who has waited three years for a promotion will not need much persuasion. The departure of such people is often described as a loss, and it is. A ward that loses its three most experienced nurses does not simply carry on with fewer hands. It loses the habits and judgment that took decades to form.\n\nYet the picture is not entirely dark. Many who leave send money home, and the sums are large enough to pay school fees, build clinics and keep small businesses alive. Some return after a few years with savings, skills and contacts that their home institutions could never have provided. Others, though settled abroad, advise former colleagues and train young graduates over the internet.\n\nThe difficulty, then, is not that people move. People have always moved in search of better lives. The difficulty is that the movement is lopsided: the country trains many professionals but fails to give them a reason to stay. A government that wishes to keep its best minds must do more than lament their departure. It must pay fairly, supply working equipment and reward merit, so that the choice to stay becomes a sensible one rather than a sacrifice. Until then, appeals to patriotism will sound hollow to a person who has not been paid for three months.",
        water: "In many fast growing towns, the first sign of a health crisis is not a hospital queue but a queue at a borehole. When a community cannot rely on clean water, families store it in open containers, and those containers, left uncovered in a warm room, become breeding places for disease. Cholera, which can kill within a day, moves through a district with frightening speed once a single well is contaminated.\n\nHealth officials often speak of treatment, but the more useful word is prevention. A single tap that works costs far less than the months of care needed for a hundred patients. Similarly, a drainage channel cleared before the rains is cheaper than the clinic that must open after the floods. Yet prevention is rarely rewarded in politics. A ribbon cut at a new hospital makes a good photograph; a well kept sewer does not. As a result, money tends to follow what is visible rather than what is effective.\n\nSome communities have refused to wait. In one riverside settlement, residents formed a committee that collects a small monthly fee, pays a technician to maintain the pump and publishes its accounts on a notice board for all to read. The water is not free, but it is reliable, and the committee has not recorded a case of cholera in four years. Its members insist that their success owes less to money than to trust. People pay because they can see what happens to their contributions.\n\nThe lesson is plain. Good health begins long before a patient reaches a bed, and the cheapest cure is usually the problem that never arises.",
        work: "When the first mechanical looms arrived in English mills, weavers feared for their living, and some smashed the machines. Two centuries later, similar fears greet every new piece of software. Optimists answer that technology has always created more work than it destroyed, and history offers some comfort. Yet the comfort is cold for the individual who loses a job in March while the new industry hires in September, and hires someone else.\n\nWhat distinguishes the present moment is speed. Earlier generations could hope to learn one trade and practise it for forty years. A clerk today may see the core of her job automated within five. The skills that endure are therefore not narrow technical ones but habits of mind: the ability to learn quickly, to judge whether a result makes sense, and to explain a decision to a colleague who disagrees. These are precisely the qualities that schools, with their emphasis on memorised answers, are slowest to teach.\n\nNor is the burden shared evenly. Workers with savings and good connections can retrain for a year; those living from one wage to the next cannot. If society wishes the benefits of new technology to be widely enjoyed, it must help people across the gap between the old job and the new, through affordable training, portable benefits and honest information about which skills will be needed.\n\nNone of this means that the machines should be feared or smashed. A calculator did not end mathematics, and a search engine has not ended curiosity. What matters is that people remain the ones who decide what the tools are for."
      },
      lesson: [
        { h: "Why long passages feel harder" },
        { p: "A short passage can be held in your head. A passage of three hundred words cannot, so you must read with a plan. JAMB grade passages are written for adults. They use longer sentences, contrast words and arguments that develop from one paragraph to the next. The questions test whether you followed the argument, not whether you remember single words." },
        { h: "Read the structure first" },
        { ol: ["Read the first sentence of every paragraph. It usually states the main idea of that paragraph.", "Notice the turning words: yet, but, however, although, nor. They show where the writer changes direction.", "Notice the last paragraph. It often states the conclusion or the writer's purpose.", "Then read the questions and return to the lines that answer them."] },
        { h: "Types of question" },
        { table: { head: ["Type", "What it asks", "How to answer"], rows: [["Fact", "What the passage says directly", "Find the exact line"], ["Inference", "What the passage suggests but does not say", "Pick the option that the lines force you to accept"], ["Tone or attitude", "How the writer feels", "Look at the adjectives and verbs the writer chooses"], ["Purpose", "Why the writer wrote it", "Ask what the writer wants you to think or do"], ["Word in context", "What a word means here", "Replace the word with each option"]] } },
        { example: { q: "Passage line: 'Yet the comfort is cold for the individual who loses a job in March.' What does 'cold' suggest?", steps: "The word comfort normally feels warm. Calling it cold means it gives no real relief. The person who has lost a job gains nothing from the general claim that technology creates work in the end.", a: "The general assurance gives no real relief to a person who has just lost a job." } },
        { h: "Traps in passage questions" },
        { ul: ["True but not stated: an option may be a sensible idea that the passage never mentions. It is still wrong.", "Opposite meaning: an option reverses what the writer said. Check each word such as only, always and never.", "Wrong person: an option gives one speaker's view to another speaker."] },
        { tip: "In a NOT question, three options are in the passage and one is not. Tick the three you can find, and the remaining one is the answer." }
      ],
      fastTips: [
        "Read the first sentence of every paragraph, then the last paragraph, before you read the questions.",
        "Turning words such as yet, but and however show where the writer changes direction. Many questions start there.",
        "An option that is true but not in the passage is still wrong. Point to a line for your answer."
      ],
      questions: []
    }
    ,{
      id: "lekki",
      title: "The Lekki Headmaster by Kabir Alabi Garba",
      summary: "A study summary of the novel: setting, plot, characters, themes and literary devices.",
      lesson: [
        { h: "About the book" },
        { p: "The Lekki Headmaster is a novel by Kabir Alabi Garba, who is described in study guides as a journalist and an educator. It has twelve chapters, arranged in time from Dusk to Dawn. Most of the story is set at Stardom Schools, an elite private school in Lekki, Lagos State. Other scenes take place at a passport office and at the Murtala Muhammed International Airport. Please note that this page is a study summary based on student guides. Read the novel yourself and confirm every detail from the book." },
        { h: "The story in four steps" },
        { ol: ["Beginning: Mr Adebepo Adewale, called Bepo, is the respected principal of Stardom Schools. At a morning assembly he breaks down in tears and announces his resignation. His wife Seri has already moved to the United Kingdom with their children, Nike and Kike, and she is pressing him to join them.", "Rising action: Bepo meets the problems of bureaucracy while renewing his passport. A prefect election at the school sets two SSS 2 students, Banky and Tosh, against each other. Bepo also clashes with the profit minded Managing Director, Mrs Ibidun Gloss, and recalls his past in flashbacks.", "Climax: After a grand farewell party, Bepo goes to the airport. While he waits, he has a frightening nightmare in which leaving Nigeria looks like a form of slavery and a loss of identity.", "Resolution: Bepo wakes up and decides that his place is in Nigeria with the pupils. He does not board the flight and returns to Stardom Schools on Monday."] },
        { h: "Main characters" },
        { table: { head: ["Character", "Role"], rows: [["Mr Adebepo Adewale (Bepo)", "Principal and main character, known as The Lekki Headmaster"], ["Seri Adewale", "Bepo's wife, living in the United Kingdom with Nike and Kike"], ["Mrs Ibidun Gloss", "Managing Director who puts profit first"], ["Banky and Tosh", "SSS 2 students who contest the prefect election"], ["Chief Didi Ogba", "Tosh's father, who spent 36 months in detention over a contract case"], ["Mr Fafore and Mr Audu", "Teachers in the school"]] } },
        { h: "Themes" },
        { ul: ["The Japa syndrome and brain drain: why skilled Nigerians leave, and what it costs the country.", "Corruption: seen in the passport office and in the way wealthy parents try to influence school affairs.", "Identity and duty: Bepo decides that Nigerian problems need committed Nigerians to solve them."] },
        { h: "Literary devices" },
        { p: "Flashback is used to show Bepo's earlier working life, including his failed school Fruitful Future and his time at Beesway Group of Schools. Satire mocks corruption and the behaviour of the wealthy. The movement from Dusk to Dawn is symbolic: it follows Bepo from doubt to a clear decision." },
        { example: { q: "Which device lets the reader learn about Bepo's earlier jobs while the main story is set at Stardom Schools?", steps: "The author takes the reader back to events before the present story. A return to the past inside the narrative is called a flashback.", a: "Flashback." } },
        { tip: "In character questions, JAMB often uses the names of characters from other set books as wrong options. Link each name to its own book and role." }
      ],
      fastTips: [
        "Learn the main characters with one line each: role, relationship and what they want.",
        "The central theme is the Japa syndrome. If an option links to leaving the country, test it first.",
        "Remember the three devices: flashback, satire and the symbolism of Dusk to Dawn."
      ],
      questions: []
    }
,
    {
      "id": "exposition",
      "title": "Comprehension: Exposition",
      "summary": "Passages that explain a process or an idea, and how to find the main idea, details, causes and word meanings.",
      "passages": {
        "expo1": "Water from a well or river often looks clear and still carries tiny organisms that cause disease. A simple sand filter removes most of them without chemicals or electricity. The process has three stages.\n\nFirst, the water is poured through a layer of coarse gravel, which holds back leaves, insects and other large particles. Next, it seeps down into fine sand. Here a thin, sticky film of living matter forms on the grains, and this film traps and consumes many of the germs that pass through. Finally, the water drips through a layer of charcoal, which absorbs unpleasant tastes and smells.\n\nConsequently, a household that uses such a filter spends less on medicine, and children miss fewer days of school. However, the filter must be cleaned regularly. If the top layer of sand becomes clogged, the water slows to a trickle, and families are tempted to skip the process and drink untreated water.",
        "expo2": "Many students believe that staying awake all night to read is the surest way to prepare for an examination. Researchers who study sleep disagree. They explain that the brain uses sleep to organise what it has learnt during the day.\n\nDuring deep sleep, information gathered while awake is moved from short term memory to long term memory. A student who sleeps after studying therefore remembers more than one who studies without rest. In addition, a tired brain reacts slowly, so even well learnt facts are hard to recall under pressure.\n\nFor this reason, most experts advise students to sleep for seven to nine hours each night, especially in the week before an examination. The advice is not that students should stop studying, but that they should study in shorter sessions and leave time for rest."
      },
      "lesson": [
        {
          "h": "What an expository passage does"
        },
        {
          "p": "An expository passage explains. It gives facts, definitions, steps in a process or reasons for an event, and it does not try to win your feelings. Typical examples are a passage on how a machine works, why a disease spreads or what causes erosion. The writer is neutral and informative, so the tone is usually described as factual, explanatory or informative."
        },
        {
          "h": "What JAMB tests in exposition"
        },
        {
          "ul": [
            "The main idea of a paragraph or of the whole passage.",
            "Supporting details, such as examples, figures and evidence.",
            "Sequence and cause and effect in a process.",
            "The meaning of a word as it is used in the passage."
          ]
        },
        {
          "h": "Signal words that guide you"
        },
        {
          "table": {
            "head": [
              "Job",
              "Signal words"
            ],
            "rows": [
              [
                "Sequence",
                "first, next, then, finally"
              ],
              [
                "Cause and result",
                "because, since, consequently, as a result, therefore"
              ],
              [
                "Adding a point",
                "in addition, also, moreover"
              ],
              [
                "Contrast or warning",
                "however, but, yet, although"
              ]
            ]
          }
        },
        {
          "p": "The first sentence of a paragraph is often the topic sentence, and the rest of the paragraph supports it. Sometimes the topic sentence comes last, as a summary. The main idea of the passage is bigger than any one detail."
        },
        {
          "h": "A method that works"
        },

    {
          "ol": [
            "Read the questions first so that you know what to look for.",
            "Read each paragraph and say its main point in a few words.",
            "For a NOT question, find the three statements that are in the passage. The one you cannot find is the answer.",
            "For a word in context, put each option in place of the word and keep the one that fits the sentence."
          ]
        },
        {
          "example": {
            "q": "Passage: 'First the water is poured through gravel. Next it passes through sand.' What does the word 'next' show?",
            "steps": "The word next marks the second step in a series, so it shows order in time.",
            "a": "the order of the stages"
          }
        },
        {
          "p": "Common mistakes are choosing a small detail as the main idea and bringing in facts from your own knowledge. The passage is the only authority."
        },
        {
          "tip": "Number the stages in the margin as you read a process passage. Questions on sequence then take a few seconds."
        }
      ],
      "fastTips": [
        "Find the topic sentence of each paragraph, because it states the main idea.",
        "Signal words such as consequently and therefore point to a cause and its result.",
        "In a NOT question, confirm three options in the passage and choose the remaining one."
      ],
      "questions": []
    },
    {
      "id": "argument",
      "title": "Comprehension: Argumentation and Persuasion",
      "summary": "Passages that argue or persuade, and how to judge the writer's attitude, separate fact from opinion and follow the logic.",
      "passages": {
        "arg1": "Every Saturday, the gates of our public school libraries stay locked, and every Saturday, thousands of students who have no quiet room at home lose a day of study. This is a policy that makes little sense.\n\nSome officials argue that opening on weekends would be too costly. Yet the cost of one extra librarian and a few hours of electricity is small beside the cost of a generation that cannot study. Others say that students need rest at weekends. That is true, but nobody is forcing a student to attend; those who wish to rest may do so.\n\nTherefore, the ministry should act now. A library that is open only when students are already in class is like a hospital that is open only when the patients are well.",
        "arg2": "Mobile payments have spread quickly through Nigerian towns. A trader in Onitsha can now receive money from a customer in Kano within seconds, and many young people no longer carry cash at all. Supporters say the system is fast, cheap and safer than carrying notes.\n\nCritics reply that the benefits are not shared equally. In villages where network signals fail, a transfer can hang for hours, and a farmer who has delivered goods may wait for payment while his family waits for food. There are also fears that fraudsters target people who are new to the technology.\n\nBoth sides have a point. The system clearly saves time for those who can use it, but a policy that leaves rural users behind cannot be called a success. The sensible course is to expand network coverage and teach new users before encouraging everyone to abandon cash."
      },
      "lesson": [
        {
          "h": "Argument and persuasion"
        },
        {
          "p": "An argumentative passage presents reasons for and against a position, and the writer may reach a conclusion. A persuasive passage goes further and tries to move the reader to agree or to act, as an editorial or a speech does. In both, the writer's attitude matters as much as the facts."
        },
        {
          "h": "What JAMB tests"
        },
        {
          "ul": [
            "The writer's intention, attitude and mood.",
            "Fact and opinion.",
            "Deductions and inferences.",
            "How the writer deals with the opposite view, and whether the conclusion follows."
          ]
        },
        {
          "h": "Fact and opinion"
        },
        {
          "table": {
            "head": [
              "Kind",
              "How to recognise it",
              "Example"
            ],
            "rows": [
              [
                "Fact",
                "Can be checked or proved",
                "Public libraries are closed on Saturdays."
              ],
              [
                "Opinion",
                "A belief or judgment; often uses words such as should, clearly, sensible, wrong",
                "This is a policy that makes little sense."
              ]
            ]
          }
        },
        {
          "p": "A statement that reports what someone says is still a fact about what was said. For example, 'Some officials argue that it is costly' is a fact that they argue so, even if the claim itself is open to debate."
        },
        {
          "h": "Tone and attitude"
        },
        {
          "p": "Tone is the writer's attitude, shown by word choice. Critical, objective, sarcastic, optimistic, balanced, sympathetic and indifferent are the words you meet most often. A writer who gives both sides fairly is balanced. A writer who uses strong, one sided words is critical or passionate."
        },
        {
          "h": "Following the logic"
        },
        {
          "p": "Look at what the writer does with the opposite view. A writer may admit it and then answer it, which is a counter argument. Words such as yet, but, however and therefore mark the turn. An inference is something the passage clearly suggests without stating it, and it must be forced by the lines, not guessed."
        },
        {
          "example": {
            "q": "'Some say students need rest. That is true, but nobody is forcing a student to attend.' What does the writer do?",
            "steps": "The writer admits the opposite view and then answers it, which is a counter argument.",
            "a": "answers an opposing view"
          }
        },
        {
          "tip": "In a tone question, find two or three strong words in the passage and ask what feeling they carry. Then choose the option that matches that feeling."
        }
      ],
      "fastTips": [
        "Fact can be proved, opinion is a judgment. Words such as should and clearly often mark opinion.",
        "Find the turning words yet, but and however, because the writer's real point often follows them.",
        "An inference must be supported by the lines. If you cannot point to a line, do not choose it."
      ],
      "questions": []
    },
    {
      "id": "cloze",
      "title": "Cloze Passages and Register",
      "summary": "Filling gaps in a passage with words that fit the meaning, the grammar and the subject area.",
      "passages": {
        "cloze1": "The Joint Admissions and Matriculation Board conducts an (1) ______ every year for (2) ______ who wish to enter tertiary institutions. Before the day, each person must (3) ______ at an approved centre and print a slip. On the day, every (4) ______ must arrive early, because latecomers may be denied entry. The (5) ______ watch the hall carefully and punish anyone caught in (6) ______. After the papers are marked, the (7) ______ are released, and universities then fix a (8) ______ mark for each course. A candidate who meets it is offered (9) ______ and must pay the school fees before (10) ______ is complete.",
        "cloze2": "A patient with a high fever should visit a (1) ______ early, because delay can make the illness worse. The doctor takes a (2) ______ of the symptoms, examines the patient and may order a laboratory (3) ______. If the cause is a bacterial infection, the doctor will (4) ______ an antibiotic, and the pharmacist will dispense the (5) ______ according to the instructions."
      },
      "lesson": [
        {
          "h": "What a cloze passage is"
        },
        {
          "p": "A cloze passage is a short passage with numbered gaps. For each gap you choose the word that fits best from four options. The passage usually belongs to one area of life, such as education, health, law, farming or business. The words that belong to that area are called its register."
        },
        {
          "h": "What register means"
        },
        {
          "p": "Register is the set of words and expressions used in a particular field or situation. A doctor talks about symptoms, diagnosis and prescription. A lawyer talks about a plaintiff, a verdict and an appeal. In a cloze test, the correct word is nearly always the one that belongs to the register of the passage."
        },
        {
          "table": {
            "head": [
              "Field",
              "Typical register words"
            ],
            "rows": [
              [
                "Education",
                "syllabus, curriculum, invigilator, candidate, certificate"
              ],
              [
                "Health",
                "symptom, diagnosis, prescribe, dosage, clinic"
              ],
              [
                "Law",
                "verdict, plaintiff, defendant, evidence, appeal"
              ],
              [
                "Business",
                "profit, invoice, customer, budget, stock"
              ]
            ]
          }
        },
        {
          "h": "A method for every gap"
        },
        {
          "ol": [
            "Read the whole passage once before you choose anything, so that you know the subject.",
            "Read the sentence around the gap, including the words before and after it.",
            "Check the grammar. The word must fit as a noun, verb or adjective, and it must agree in number and tense.",
            "Test each option in the sentence and drop the ones that belong to another field.",
            "Fill the easy gaps first. Earlier answers often help with harder ones."
          ]
        },
        {
          "example": {
            "q": "A doctor will (  ) an antibiotic. Options: describe, prescribe, inscribe, subscribe.",
            "steps": "The passage is about health, and doctors order medicine by writing it down. The verb used for this is prescribe.",
            "a": "prescribe"
          }
        },
        {
          "p": "Common mistakes are choosing a word that sounds like the right one, such as describe for prescribe, and ignoring the words that normally go together, such as cut off mark or examination malpractice."
        },
        {
          "tip": "If two options both fit the grammar, choose the one that belongs to the subject of the passage."
        }
      ],
      "fastTips": [
        "Read the whole passage first and name its subject, because the answers belong to that subject.",
        "Words that sound alike, such as prescribe and describe, are favourite wrong options.",
        "Check that your answer fits the grammar of the sentence as well as its meaning."
      ],
      "questions": []
    },    
      {
      "id": "grammar",
      "title": "Word Classes and Sentence Patterns",
      "summary": "Parts of speech, phrases, clauses, and simple, compound and complex sentences.",
      "lesson": [
        {
          "h": "The eight parts of speech"
        },
        {
          "table": {
            "head": [
              "Class",
              "Job",
              "Example"
            ],
            "rows": [
              [
                "Noun",
                "Names a person, place or thing",
                "teacher, Lagos, honesty"
              ],
              [
                "Pronoun",
                "Takes the place of a noun",
                "he, them, who, itself"
              ],
              [
                "Verb",
                "Shows action or state",
                "run, is, became"
              ],
              [
                "Adjective",
                "Describes a noun",
                "tall, honest"
              ],
              [
                "Adverb",
                "Describes a verb, adjective or another adverb",
                "quickly, very"
              ],
              [
                "Preposition",
                "Shows relation to a noun",
                "in, from, at"
              ],
              [
                "Conjunction",
                "Joins words or clauses",
                "and, but, because"
              ],
              [
                "Interjection",
                "Shows sudden feeling",
                "Hurray! Oh!"
              ]
            ]
          }
        },
        {
          "p": "The same word can belong to different classes in different sentences. In 'a fast car' the word fast is an adjective, and in 'he ran fast' it is an adverb. Ask what job the word does in that sentence."
        },
        {
          "h": "Phrases and clauses"
        },
        {
          "p": "A phrase is a group of words without its own subject and verb, such as 'in the morning'. A clause has a subject and a verb. A main clause can stand alone. A subordinate clause cannot, and it works as a noun, an adjective or an adverb."
        },
        {
          "table": {
            "head": [
              "Clause",
              "Job",
              "Example"
            ],
            "rows": [
              [
                "Noun clause",
                "Acts as a noun",
                "I know that he is honest."
              ],
              [
                "Adjective clause",
                "Describes a noun",
                "The boy who won the prize is my cousin."
              ],
              [
                "Adverb clause",
                "Tells when, why or how",
                "She stayed at home because it was raining."
              ]
            ]
          }
        },
        {
          "h": "Sentence patterns"
        },
        {
          "ul": [
            "A simple sentence has one main clause: The driver stopped.",
            "A compound sentence joins main clauses with and, but or or: The driver stopped and the passengers got out.",
            "A complex sentence has a main clause and a subordinate clause: Although the road was bad, we arrived early."
          ]
        },
        {
          "example": {
            "q": "Name the sentence type: 'When the rain stopped, we went home.'",
            "steps": "There is a subordinate clause, When the rain stopped, and a main clause, we went home. A sentence with both is complex.",
            "a": "complex"
          }
        },
        {
          "p": "Common mistakes are calling a sentence compound because it has two verbs, and forgetting that because, although, when and if start subordinate clauses."
        },
        {
          "tip": "To identify a clause, find the verb first and then ask who or what does it. Every clause has its own subject."
        }
      ],
      "fastTips": [
        "Decide a word's class by the job it does in the sentence, not by the word alone.",
        "Because, although, when, if and who start subordinate clauses, so the sentence is complex.",
        "Compound sentences join equal clauses with and, but or or."
      ],
      "questions": []
    },

      {
      "id": "mechanics",
      "title": "Grammar Mechanics: Degrees, Tags, Mood, Punctuation and Spelling",
      "summary": "Degrees of comparison, question tags, mood and aspect, apostrophes and commonly misspelt words.",
      "lesson": [
        {
          "h": "Degrees of comparison"
        },
        {
          "p": "Adjectives have three degrees. The positive is the plain form, the comparative compares two things, and the superlative picks one from three or more. Short adjectives add er and est: tall, taller, tallest. Long adjectives use more and most: beautiful, more beautiful, most beautiful. Never use both forms together, so 'more taller' is wrong. Irregular forms must be learnt: good, better, best, and bad, worse, worst."
        },
        {
          "h": "Question tags"
        },
        {
          "p": "A tag is a short question added to a statement. A positive statement takes a negative tag and a negative statement takes a positive tag. The tag repeats the helping verb. If there is no helping verb, use do, does or did."
        },
        {
          "table": {
            "head": [
              "Statement",
              "Tag"
            ],
            "rows": [
              [
                "She can swim,",
                "can't she?"
              ],
              [
                "You have never been to Kano,",
                "have you?"
              ],
              [
                "He lives in Ibadan,",
                "doesn't he?"
              ],
              [
                "Let us go,",
                "shall we?"
              ]
            ]
          }
        },
        {
          "h": "Mood and aspect"
        },
        {
          "p": "Mood shows the attitude of the speaker. The indicative states a fact, the imperative gives a command ('Close the window') and the subjunctive expresses a wish or an unreal condition ('I wish I were taller'). Aspect shows how an action is viewed in time. The simple aspect states the action, the progressive shows it going on, and the perfect shows completion before another point. 'She has been writing since morning' combines the perfect and the progressive."
        },
        {
          "h": "Punctuation and spelling"
        },
        {
          "p": "An apostrophe shows ownership. For a singular noun add apostrophe s (the boy's book). For a plural that ends in s add only the apostrophe (the boys' books). For a plural that does not end in s add apostrophe s (the children's toys). Never use an apostrophe to make a plain plural. Some words are often misspelt because of double letters, for example occurrence, accommodation and necessary."
        },
        {
          "example": {
            "q": "Add a tag: 'You have never been to Kano.'",
            "steps": "The statement is negative, so the tag is positive. The helping verb is have.",
            "a": "have you?"
          }
        },
        {
          "tip": "For a tag, look at the helping verb and flip the sign. For an apostrophe, ask whether the owner is one or more than one."
        }
      ],
      "fastTips": [
        "Never combine more with an er form, or most with an est form.",
        "Positive statement takes a negative tag, and a negative statement takes a positive tag.",
        "Children's, men's and women's take apostrophe s. The boys' takes only the apostrophe."
      ],
      "questions": []
    },
    {
      "id": "interpretation",
      "title": "Sentence Interpretation",
      "summary": "Working out exactly what a sentence means, including negatives, conditions and special patterns.",
      "lesson": [
        {
          "h": "What the question asks"
        },
        {
          "p": "A sentence interpretation question gives one sentence and asks what it means. Each option restates the sentence in a different way, and only one keeps the meaning exactly. The sentences are often built on patterns that carry a precise meaning, so reading carefully is more important than speed."
        },
        {
          "h": "Patterns to know"
        },
        {
          "table": {
            "head": [
              "Pattern",
              "What it means"
            ],
            "rows": [
              [
                "Few students passed",
                "Hardly any passed. 'A few' means some did."
              ],
              [
                "Not until the bell rang did they leave",
                "They left after the bell rang."
              ],
              [
                "No sooner had he sat down than they cheered",
                "They cheered immediately after he sat down."
              ],
              [
                "Had he been careful, it would not have happened",
                "He was not careful and it happened."
              ],
              [
                "She would rather walk than ride",
                "She prefers walking."
              ],
              [
                "Unless you work harder, you will fail",
                "You will fail if you do not work harder."
              ],
              [
                "Only the principal may enter",
                "Nobody else may enter."
              ]
            ]
          }
        },
        {
          "h": "A method that works"
        },
        {
          "ol": [
            "Say the sentence in your own simple words.",
            "Check any word that limits the meaning: only, few, hardly, unless, not until.",
            "Match your version with each option, and drop options that add or remove information.",
            "Check that the time and the people in the option are the same as in the sentence."
          ]
        },
        {
          "example": {
            "q": "'Few candidates passed the test.' What does this mean?",
            "steps": "The word few, without a, means hardly any. So almost all the candidates failed.",
            "a": "Hardly any candidate passed."
          }
        },
        {
          "p": "Common mistakes are treating a conditional as a fact, missing a negative, and choosing an option that is true in life but says something different from the sentence."
        },
        {
          "tip": "If an option uses a word that is not in the sentence's idea, such as always or never, be careful. It is often too strong."
        }
      ],
      "fastTips": [
        "Few means hardly any, while a few means some.",
        "In unless sentences, replace unless with if not and read again.",
        "Check every limiting word: only, hardly, not until and no sooner."
      ],
      "questions": []
    },
    {
      "id": "vowels",
      "title": "Oral English: Vowel Sounds",
      "summary": "Pure vowels, diphthongs and triphthongs, and how to match words that share a sound.",
      "lesson": [
        {
          "h": "Sounds, not spellings"
        },
        {
          "p": "Oral English questions test sounds, not letters. English spelling is a poor guide, so the words 'machine' and 'seat' share a vowel sound although their spellings are different. Say each word aloud and listen to the vowel. Standard British pronunciation is the reference."
        },
        {
          "h": "Pure vowels (monophthongs)"
        },
        {
          "p": "A monophthong is a single steady vowel sound. The long ones are marked with a colon."
        },
        {
          "table": {
            "head": [
              "Symbol",
              "Key word",
              "Symbol",
              "Key word"
            ],
            "rows": [
              [
                "/iː/",
                "seat",
                "/ɪ/",
                "sit"
              ],
              [
                "/e/",
                "bed",
                "/æ/",
                "cat"
              ],
              [
                "/ɑː/",
                "car",
                "/ɒ/",
                "hot"
              ],
              [
                "/ɔː/",
                "door",
                "/ʊ/",
                "put"
              ],
              [
                "/uː/",
                "moon",
                "/ʌ/",
                "cup"
              ],
              [
                "/ɜː/",
                "bird",
                "/ə/",
                "about"
              ]
            ]
          }
        },
        {
          "h": "Diphthongs and triphthongs"
        },
        {
          "p": "A diphthong is a glide from one vowel sound to another within one syllable. A triphthong is a glide through three sounds, as in 'fire' and 'hour'."
        },
        {
          "table": {
            "head": [
              "Symbol",
              "Key word",
              "Symbol",
              "Key word"
            ],
            "rows": [
              [
                "/eɪ/",
                "day",
                "/aɪ/",
                "time"
              ],
              [
                "/ɔɪ/",
                "boy",
                "/əʊ/",
                "go"
              ],
              [
                "/aʊ/",
                "now",
                "/ɪə/",
                "here"
              ],
              [
                "/eə/",
                "hair",
                "/ʊə/",
                "pure"
              ]
            ]
          }
        },
        {
          "example": {
            "q": "Which word has the same vowel sound as 'bed'? head, bead, bad, bid",
            "steps": "Bed has the short vowel /e/. Head is pronounced /hed/. Bead has /iː/, bad has /æ/ and bid has /ɪ/.",
            "a": "head"
          }
        },
        {
          "p": "Common mistakes are trusting the spelling, such as thinking that 'bread' and 'bead' share a vowel because both have ea, and mixing the short /ɪ/ in 'sit' with the long /iː/ in 'seat'."
        },
        {
          "tip": "Say the key word aloud, then say each option aloud, and compare only the vowel. Ignore the consonants."
        }
      ],
      "fastTips": [
        "Compare sounds, not spellings. Say each word aloud and listen to the vowel.",
        "Learn one key word for each vowel: seat, sit, bed, cat, car, hot, door, put, moon, cup, bird.",
        "A diphthong glides in one syllable, as in boy, day and now."
      ],
      "questions": []
    },
    {
      "id": "consonants",
      "title": "Oral English: Consonant Sounds",
      "summary": "Voiced and voiceless consonants, clusters and silent letters.",
      "lesson": [
        {
          "h": "Consonant sounds"
        },
        {
          "p": "A consonant sound is made by blocking or narrowing the air in the mouth. English has more consonant sounds than letters can show, so some sounds need two letters, such as sh in 'ship' and th in 'thin'. Always work from the sound."
        },
        {
          "h": "Voiced and voiceless"
        },
        {
          "p": "A consonant is voiced when the vocal cords vibrate. Put a finger on your throat and say b, then say p. You feel a buzz for b and not for p. Many consonants come in pairs that differ only in voicing."
        },
        {
          "table": {
            "head": [
              "Voiceless",
              "Voiced",
              "Example pair"
            ],
            "rows": [
              [
                "/p/",
                "/b/",
                "pat, bat"
              ],
              [
                "/t/",
                "/d/",
                "tin, din"
              ],
              [
                "/k/",
                "/ɡ/",
                "back, bag"
              ],
              [
                "/f/",
                "/v/",
                "fan, van"
              ],
              [
                "/θ/",
                "/ð/",
                "thin, this"
              ],
              [
                "/s/",
                "/z/",
                "sip, zip"
              ],
              [
                "/ʃ/",
                "/ʒ/",
                "ship, vision"
              ],
              [
                "/tʃ/",
                "/dʒ/",
                "chair, judge"
              ]
            ]
          }
        },
        {
          "h": "Clusters and silent letters"
        },
        {
          "p": "A consonant cluster is a group of consonant sounds together with no vowel between them, such as str in 'street' and pl in 'play'. A digraph like sh counts as one sound, not a cluster. Some letters are silent: k in 'knee', w in 'write', b in 'lamb' and h in 'hour'."
        },
        {
          "p": "The letter c is pronounced /s/ before e, i and y, as in 'cent', and /k/ before a, o and u, as in 'cat'."
        },
        {
          "example": {
            "q": "In which word is the sound /dʒ/ heard? judge, chair, ship, yes",
            "steps": "Judge begins and ends with /dʒ/. Chair has /tʃ/, ship has /ʃ/ and yes has /j/.",
            "a": "judge"
          }
        },
        {
          "tip": "For clusters, count sounds and not letters. The word 'ship' begins with one sound, but 'street' begins with three."
        }
      ],
      "fastTips": [
        "Feel your throat to tell voiced sounds like b from voiceless ones like p.",
        "The th in this is voiced, but the th in thin is voiceless.",
        "Learn the silent letters: knee, write, lamb and hour."
      ],
      "questions": []
    },
    {
      "id": "rhymes",
      "title": "Oral English: Rhymes and Homophones",
      "summary": "Words that rhyme, words that sound alike, and how spelling can mislead you.",
      "lesson": [
        {
          "h": "What a rhyme is"
        },
        {
          "p": "Two words rhyme when they sound the same from the last stressed vowel to the end. 'Night' and 'bite' rhyme because both end in /aɪt/, although the spellings differ. 'Though' and 'through' do not rhyme although they look alike, because 'though' ends in /əʊ/ and 'through' ends in /uː/."
        },
        {
          "h": "Testing for a rhyme"
        },
        {
          "ol": [
            "Say both words aloud and ignore the spelling.",
            "Cut off the first consonant sound.",
            "Compare what is left. If it sounds the same, the words rhyme."
          ]
        },
        {
          "table": {
            "head": [
              "Word",
              "Rhymes with",
              "Does not rhyme with"
            ],
            "rows": [
              [
                "weight",
                "late, great",
                "wheat, white"
              ],
              [
                "tough",
                "enough, rough",
                "though, through"
              ],
              [
                "cow",
                "how, now",
                "low, show"
              ]
            ]
          }
        },
        {
          "h": "Homophones"
        },
        {
          "p": "Homophones are words that sound the same but differ in meaning and often in spelling. They are a frequent cause of spelling errors."
        },
        {
          "table": {
            "head": [
              "Word",
              "Homophone"
            ],
            "rows": [
              [
                "right",
                "write"
              ],
              [
                "sea",
                "see"
              ],
              [
                "pair",
                "pear"
              ],
              [
                "weather",
                "whether"
              ],
              [
                "flour",
                "flower"
              ],
              [
                "piece",
                "peace"
              ]
            ]
          }
        },
                {
                  "example": {
            "q": "Which word rhymes with 'tough'? though, enough, through, cough",
            "steps": "Tough ends in /ʌf/. Enough ends in /ʌf/ as well. Cough ends in /ɒf/, though ends in /əʊ/ and through ends in /uː/.",
            "a": "enough"
          }
        },
        {
          "p": "A common mistake is choosing the word that looks like the given word. The letters ough have at least six sounds in English, so never trust them."
        },
        {
          "tip": "Write down the vowel and the final consonant sound of the given word, then test each option against only that."
        }
      ],
      "fastTips": [
        "Rhyme depends on sound, not spelling.",
        "The letters ough can be pronounced in many ways: tough, though, through, cough and bough.",
        "Learn common homophone pairs, because they appear in both oral and spelling questions."
      ],
      "questions": []
    },
    {
      "id": "stress",
      "title": "Oral English: Stress and Intonation",
      "summary": "Word stress, emphatic stress in sentences, and rising and falling tones.",
      "lesson": [
        {
          "h": "Word stress"
        },
        {
          "p": "In an English word of two or more syllables, one syllable is said with more force and length. That is the stressed syllable. Learn the stress of a word together with its spelling and meaning. Stress is shown in these notes with capital letters, as in deCIDE and TEAcher."
        },
        {
          "table": {
            "head": [
              "Pattern",
              "Examples"
            ],
            "rows": [
              [
                "First syllable",
                "TEAcher, GARden, PHOtograph"
              ],
              [
                "Second syllable",
                "deCIDE, beGIN, phoTOgrapher"
              ],
              [
                "Third syllable",
                "engiNEER, volunTEER"
              ]
            ]
          }
        },
        {
          "p": "Some words change stress with their job. Noun and adjective forms are often stressed on the first syllable, and verb forms on the second: REcord is a noun and reCORD is a verb."
        },
        {
          "h": "Emphatic stress"
        },
        {
          "p": "In a sentence, a speaker may stress a particular word to show contrast or to correct something. The stressed word carries the main point. 'Ade ate the RICE, not the beans' tells us that rice, and not beans, was eaten. Moving the stress changes the meaning, so the stressed word is the one the speaker is contrasting."
        },
        {
          "h": "Intonation"
        },
        {
          "p": "Intonation is the rise and fall of the voice. A falling tone is normal for statements, commands and questions that begin with who, what, where or why. A rising tone is normal for questions that expect yes or no, such as 'Are you coming with us?', and for lists that are not finished."
        },
        {
          "example": {
            "q": "In which word does the main stress fall on the second syllable? garden, table, decide, pencil",
            "steps": "The words garden, table and pencil are stressed on the first syllable. Decide is stressed on the second.",
            "a": "decide"
          }
        },
        {
          "p": "A common mistake is to stress every long word on the first syllable. Another is forgetting that the stress in a word like photograph and photographer is different."
        },
        {
          "tip": "Say the word aloud in a natural way, then tap on the beat. The tap falls on the stressed syllable."
        }
      ],
      "fastTips": [
        "Most two syllable nouns are stressed on the first syllable, and most two syllable verbs on the second.",
        "In emphatic stress, the stressed word is the one being contrasted.",
        "Yes or no questions usually rise at the end. Statements and wh questions usually fall."
      ],
      "questions": []
    }
  ]
};
