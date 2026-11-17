// Literature in English questions in JAMB style: devices, point of view, stage terms, poetry, genres,
// literary appreciation, the 2026 prescribed texts, and a legacy set text (The Lekki Headmaster).
(function () {
  function c(q, a, b, d, e, expl, trap, vs, level) {
    var o = { q: q, options: [a, b, d, e], answer: 0, explanation: expl };
    if (trap) o.trap = trap;
    if (level) o.level = level;
    if (vs) o.variants = vs.map(function (v) { return { q: v[0], options: [v[1], v[2], v[3], v[4]], answer: 0, explanation: v[5] }; });
    return o;
  }
  var Q = {};

  Q.litterms = [
    c("The sentence The wind whispered secrets to the trees uses which device?", "Personification", "Simile", "Hyperbole", "Irony",
      "Whispering is a human action given to the wind, so the device is personification.", "There is no like or as, so it is not a simile.",
      [["Which device is used in: The old car groaned up the hill?", "Personification", "Metaphor", "Paradox", "Euphemism", "A car cannot groan. Giving a human sound to a machine is personification."]]),
    c("Which of these is an oxymoron?", "A deafening silence", "As brave as a lion", "The sun smiled on us", "He waited for ages",
      "An oxymoron puts two opposite words together. Deafening and silence are opposites.", "An oxymoron is two words. A paradox is a whole statement.",
      [["Pick the oxymoron.", "Bitter sweet memory", "Quick as lightning", "The night was a blanket", "She cried a river", "Bitter and sweet are opposites placed together, which is an oxymoron."]]),
    c("The statement The more you give away, the more you have is an example of", "Paradox", "Simile", "Alliteration", "Onomatopoeia",
      "It seems false at first but carries a truth. This is a paradox.", "A paradox is a whole statement. An oxymoron is a pair of words."),
    c("A writer calls dying passed away to avoid sounding harsh. This is", "Euphemism", "Hyperbole", "Irony", "Satire",
      "A euphemism replaces a harsh word with a gentle one."),
    c("A fire engine arrives at a house that has no fire, and the owner says What perfect timing. The remark is", "Verbal irony", "A simile", "Onomatopoeia", "Foreshadowing",
      "The speaker says the opposite of what is meant. This is verbal irony.", "Irony is a gap between words and meaning, or between expectation and result."),
    { q: "Which of these statements about figures of speech is correct? I. A simile uses like or as. II. A metaphor uses like or as. III. Hyperbole is deliberate exaggeration.", options: ["I and III only", "I and II only", "II and III only", "I, II and III"], answer: 0, explanation: "I and III are correct. A metaphor does not use like or as, so II is false.", trap: "Statement II swaps simile and metaphor. Check every statement alone.",
      variants: [{ q: "Which statements are true? I. Onomatopoeia imitates a sound. II. Alliteration repeats vowel sounds. III. Foreshadowing hints at later events.", options: ["I and III only", "II and III only", "I and II only", "I, II and III"], answer: 0, explanation: "I and III are true. Alliteration repeats consonant sounds, so II is false." }] },
    c("Which of the following is NOT a figure of speech?", "Flashback", "Metaphor", "Simile", "Hyperbole",
      "A flashback is a structural device that returns to the past. The other three are figures of speech.", "In a NOT question, three options share a feature. Find the one that does not."),
    c("In the line The silent night hummed with a thousand secrets, which device is clearly used?", "Personification and hyperbole", "Simile and paradox", "Onomatopoeia and euphemism", "Irony and satire",
      "The night hums like a person, which is personification, and a thousand secrets is an exaggeration, which is hyperbole.", "One line can carry more than one device.", null, "uni"),
    c("A writer repeats a consonant sound at the start of nearby words, as in bold brothers battled bravely. This device is", "Alliteration", "Assonance", "Rhyme", "Onomatopoeia",
      "Alliteration repeats the same consonant sound. Assonance repeats vowel sounds instead.", "Do not confuse alliteration (consonants) with assonance (vowels)."),
    c("Words like buzz, clang and hiss are examples of", "Onomatopoeia", "Alliteration", "Personification", "Metonymy",
      "Onomatopoeia is a word whose sound imitates the sound it names."),
    c("Referring to the Crown to mean the monarchy, or the pen to mean writing, is an example of", "Metonymy", "Synecdoche", "Metaphor", "Apostrophe",
      "Metonymy replaces a thing with something closely associated with it.", "Synecdoche uses a part to represent the whole (a part of the same thing), while metonymy uses a related but separate thing."),
    c("Addressing an absent person, a dead person or an abstract idea directly, as in O Death, where is thy sting, is called", "Apostrophe", "Personification", "Soliloquy", "Aside",
      "Apostrophe is a direct address to someone or something that cannot answer back.")
  ];

  Q.prose = [
    c("A story told by a character who uses the word I is written in", "First person narration", "Third person omniscient", "Third person limited", "Epistolary form",
      "The use of I shows that the narrator is a character in the story.", "Epistolary form means told through letters, not simply using I.",
      [["Which point of view is used when the narrator is a character who says I?", "First person", "Third person omniscient", "Third person limited", "Second person", "The narrator who says I is a character, so the point of view is first person."]]),
    c("A narrator who stands outside the story and knows what every character thinks is", "Omniscient", "A protagonist", "Limited", "Unreliable",
      "Omniscient means all knowing."),
    c("The central idea or message that a novel conveys is called its", "Theme", "Plot", "Setting", "Tone",
      "Theme is the message. Plot is the order of events.", "Corruption is a topic. A theme says something about it, such as that corruption destroys trust."),
    c("A smaller story that runs beside the main plot is a", "Subplot", "Climax", "Flashback", "Epilogue",
      "A subplot supports or contrasts with the main story."),
    c("A character who changes and has several sides to his personality is described as", "Round", "Flat", "Static", "Stock",
      "A round character is complex and can develop. A flat character stays simple.", "Static means unchanging, so it describes a flat character, not a round one."),
    { q: "Which of these statements about plot is correct? I. The climax is the point of greatest tension. II. The resolution comes before the climax. III. Exposition introduces the setting and characters.", options: ["I and III only", "II only", "I and II only", "I, II and III"], answer: 0, explanation: "I and III are correct. The resolution comes after the climax, so II is false.", trap: "Place the parts in order: exposition, rising action, climax, falling action, resolution." },
    c("A writer who mocks the faults of society in order to make people change is writing", "Satire", "Elegy", "Tragedy", "Ballad",
      "Satire mocks faults to bring about correction."),
    c("The feeling a story creates in the reader, such as fear or sadness, is the", "Mood", "Tone", "Theme", "Diction",
      "Mood belongs to the reader's feeling. Tone belongs to the writer's attitude.", "Tone is the writer's attitude. Mood is the reader's feeling."),
    c("A character whose inner thoughts and feelings cannot be trusted by the reader is called", "An unreliable narrator", "A protagonist", "A foil", "A stock character",
      "An unreliable narrator's account of events may be incomplete, biased or dishonest."),
    c("A minor character whose qualities contrast sharply with a main character, making the main character's traits stand out, is a", "Foil", "Antagonist", "Round character", "Confidant",
      "A foil is used by contrast to highlight another character's traits; an antagonist is the opposing force, which is a different idea.", "An antagonist need not be a contrasting character; a foil's whole purpose is contrast.")
  ];

  Q.drama = [
    c("A character alone on stage speaks his thoughts aloud to the audience. This is a", "Soliloquy", "Aside", "Dialogue", "Chorus",
      "A soliloquy is spoken by a character who is alone.", "A monologue has other characters present. A soliloquy does not.",
      [["Which term describes a speech by a lone character who voices inner thoughts to the audience?", "Soliloquy", "Monologue", "Epilogue", "Prologue", "The character is alone, so the speech is a soliloquy."]]),
    c("A short remark made to the audience while other characters are on stage and are meant not to hear it is a", "Aside", "Soliloquy", "Prologue", "Cue",
      "An aside is brief and the other characters are supposed not to hear it."),
    c("When the audience knows something that a character does not, the effect is", "Dramatic irony", "Catharsis", "Hamartia", "Climax",
      "This gap in knowledge is dramatic irony."),
    c("In a tragedy, the flaw that leads to the hero's fall is called", "Hamartia", "Catharsis", "Farce", "Dénouement",
      "Hamartia is the tragic flaw, such as pride."),
    c("The instructions in a play that tell actors how to move and speak are", "Stage directions", "Dialogue", "Monologue", "Acts",
      "Stage directions describe movement, setting and manner."),
    { q: "Which of these are parts of the structure of a play? I. Acts. II. Scenes. III. Stanzas.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "Plays are divided into acts and scenes. Stanzas belong to poetry.", trap: "Always match each term to its genre: stanza belongs to poetry." },
    c("The release of pity and fear felt by an audience at the end of a tragedy is called", "Catharsis", "Suspense", "Irony", "Farce",
      "Catharsis is the emotional release at the end of a tragedy."),
    c("Which of these is NOT spoken by a single character?", "Dialogue", "Monologue", "Soliloquy", "Aside",
      "Dialogue is a conversation between two or more characters.", "Read the word NOT. Find the one that needs more than one speaker."),
    c("A play built around a sustained traditional storytelling style, with music, song and dance woven into the dialogue, is best described as using", "Dramatic techniques rooted in oral tradition", "Pure tragedy only", "Epistolary form", "Blank verse exclusively",
      "Some African plays, such as Efua Sutherland's The Marriage of Anansewa, are built from an oral storytelling tradition (Anansesem) performed with song, music and audience participation (Mboguo)."),
    c("The point in a play where the opposing forces are most intense, just before the outcome is decided, is the", "Climax", "Exposition", "Dénouement", "Prologue",
      "The climax is the turning point of highest tension in the plot.")
  ];

  Q.poetry = [
    c("A poem has the end words sun, moon, run, noon. The rhyme scheme is", "abab", "aabb", "abba", "abcd",
      "Sun and run rhyme (a). Moon and noon rhyme (b). The order is a b a b.", "Name each new end sound with a new letter, then read the pattern."),
    c("A poem of fourteen lines is called a", "Sonnet", "Ode", "Ballad", "Elegy",
      "A sonnet always has fourteen lines."),
    c("A poem that mourns the dead is an", "Elegy", "Ode", "Ballad", "Epic",
      "An elegy is a poem of mourning.", "An ode praises. An elegy mourns."),
    c("When a sentence runs over from one line of a poem to the next without a pause, this is", "Enjambment", "Refrain", "Couplet", "Caesura",
      "Enjambment carries the sense over the line break.", "A caesura is a pause inside a line. Enjambment is a run on between lines."),
    c("A stanza of four lines is a", "Quatrain", "Couplet", "Tercet", "Octave",
      "A quatrain has four lines."),
    c("A line repeated at regular intervals in a poem is a", "Refrain", "Stanza", "Ode", "Sonnet",
      "A refrain is a repeated line or phrase."),
    { q: "Which of these statements are correct? I. A ballad tells a story. II. Free verse has no fixed rhyme or metre. III. An ode mourns the dead.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "I and II are correct. An ode praises, so III is false.", trap: "III swaps the ode and the elegy." },
    c("Read: The market hummed like a hive at noon, / and every stall was a bright small moon. Which two devices appear?", "A simile and a metaphor", "Two similes", "Personification and irony", "Hyperbole and paradox",
      "Hummed like a hive is a simile. Every stall was a bright small moon is a metaphor.", "Check each line alone for like or as.", null, "uni"),
    c("A pause for breath or sense that occurs inside a line of poetry, often marked by punctuation, is called a", "Caesura", "Enjambment", "Refrain", "Stanza",
      "A caesura is a pause within a line, unlike enjambment, which is a run on between lines."),
    c("The regular pattern of stressed and unstressed syllables in a line of poetry is its", "Metre", "Rhyme scheme", "Stanza form", "Diction",
      "Metre is the measured rhythm of a line. Rhyme scheme concerns end sounds, not stress patterns.")
  ];

  Q.genres = [
    c("A play about a chief who is destroyed by his own pride is most likely a", "Tragedy", "Comedy", "Farce", "Fable",
      "A high standing hero who falls because of a flaw is the plan of a tragedy."),
    c("A play that deals with human folly and ends in reconciliation is a", "Comedy", "Tragedy", "Elegy", "Epic",
      "Comedy deals with folly and usually ends happily."),
    c("A short story with animals as characters that teaches a lesson is a", "Fable", "Epic", "Sonnet", "Satire",
      "A fable teaches a lesson, often with animal characters."),
    c("A work that uses silly situations and exaggerated action mainly to cause laughter is a", "Farce", "Tragedy", "Parable", "Elegy",
      "Farce relies on exaggerated action to provoke laughter."),
    c("Which of the following is NOT a feature of a tragedy?", "A light hearted reconciliation at the end", "A hero of high standing", "A fatal flaw", "A downfall",
      "A light hearted reconciliation belongs to comedy.", "In a NOT question, three options belong together."),
    { q: "Which of these statements about genres is true? I. A satire mocks faults to bring change. II. A parable carries a moral or spiritual meaning. III. A tragicomedy has only sad events.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "I and II are true. A tragicomedy mixes serious and humorous elements, so III is false.", trap: "Tragicomedy means a mixture. It is not only sad." },
    c("A traditional story passed on by word of mouth is a", "Folktale", "Elegy", "Epic poem", "Novella",
      "A folktale is handed down orally."),
    c("A work that presents life as it truly is, without exaggeration, is called", "Realistic", "Fantasy", "Melodrama", "Farce",
      "A realistic work shows ordinary life as it is.", null, null, "uni"),
    c("A long narrative poem recounting the deeds of a hero on a grand, often national or historical, scale is an", "Epic", "Ode", "Elegy", "Ballad",
      "An epic is long, narrative, and centred on heroic deeds; a ballad is shorter and more song like.")
  ];

  // ---------- Literary Appreciation: analysing an unseen passage or poem ----------
  Q.appreciation = [
    c("When analysing an unseen poem or passage, the FIRST thing to establish is usually its", "Subject matter, that is, what it is literally about", "Rhyme scheme", "Historical period of the author", "Publisher",
      "Before devices or tone can be judged, you must be sure what the passage is actually describing or narrating.", "Do not jump to naming devices before you understand what is being said."),
    c("A question asks for the TONE of a passage. You are being asked for", "The writer's attitude to the subject", "The reader's feeling after reading it", "The rhyme scheme used", "The number of characters present",
      "Tone belongs to the writer. Mood is the feeling produced in the reader.", "Many candidates swap tone and mood. Tone is the author's; mood is the reader's."),
    c("In an unseen passage, repeated short sentences and clipped dialogue most likely create a tone of", "Tension or urgency", "Calm reflection", "Celebration", "Nostalgia",
      "Short, clipped sentences speed up the pace of reading, which is typically used to build tension or urgency."),
    c("To justify that a word has been used ironically in a passage, a candidate should", "Show the gap between what is said and what is actually meant or what happens", "Simply state that the word is ironic", "Look only at the dictionary meaning of the word", "Count how many times the word appears",
      "Irony must always be supported by pointing to the contrast between the surface meaning and the real meaning or outcome.", "Never merely label a device. Always show the evidence for it in the text."),
    c("A question on an unseen extract from a play asks what a stage direction suggests about a character. You should", "Read the stage direction as a clue to mood, manner or inner feeling", "Ignore stage directions since they are not spoken", "Assume stage directions are irrelevant to meaning", "Treat the stage direction as part of the dialogue",
      "Stage directions guide how a line is delivered and often reveal feelings the dialogue alone does not state."),
    c("When asked to identify the narrative point of view of an unseen passage, the safest first step is to", "Check whether the narrator uses I, or refers to characters only as he, she or they", "Check the length of the passage", "Check whether the passage rhymes", "Check the publication date",
      "The simplest reliable test for point of view is whether the narrator is a participant (I) or stands outside the action (he, she, they)."),
    { q: "A candidate is asked to comment on the effectiveness of a device in an unseen poem. Which approach is best? I. Name the device. II. Quote the exact words that show it. III. Explain what effect it creates and why it suits the subject.", options: ["I, II and III", "I and II only", "II and III only", "I only"], answer: 0, explanation: "A full appreciation answer names the device, gives textual evidence, and explains its effect: all three steps are needed for full marks.", trap: "Naming a device without evidence or explanation earns only partial credit in appreciation questions." },
    c("An unseen passage shifts suddenly from the present to an earlier time before returning to the present. This structural feature is a", "Flashback", "Climax", "Refrain", "Caesura",
      "A flashback interrupts the present action of a narrative to show an earlier event.")
  ];

  // ---------- Prescribed drama (2026 syllabus): The Marriage of Anansewa, Antony and Cleopatra ----------
  Q.prescribed_drama = [
    c("Who wrote The Marriage of Anansewa?", "Efua Sutherland", "Wole Soyinka", "Ama Ata Aidoo", "Femi Osofisan",
      "The Marriage of Anansewa is a play by the Ghanaian dramatist Efua Sutherland.", "Several of the wrong options are other West African playwrights. Link the title correctly to its author."),
    c("In The Marriage of Anansewa, what scheme does Ananse set in motion at the start of the play?", "A photograph engagement of his daughter to four different wealthy chiefs", "A plan to sell his family farm", "A plot to become a village chief himself", "A scheme to send his daughter abroad to study",
      "Ananse shows Anansewa's photograph to four rich chiefs and secretly accepts an engagement with each one, hoping for wealth and a good marriage for his daughter."),
    c("What is Ananse's main reason for arranging the photograph engagements?", "To secure both his daughter's happiness and his own wealth and status", "To punish his daughter for disobedience", "To repay a debt he owes to the chiefs", "To fulfil a promise made to his late wife",
      "Ananse pursues two goals at once: finding Anansewa a loving husband, and improving his own social and economic position through the engagement gifts."),
    c("How does Ananse try to discover which of the four suitors is most sincere?", "He has Anansewa pretend to be dead so the suitors' responses to the news can be compared", "He asks each suitor to pay a dowry in advance", "He sends Anansewa to live with each suitor in turn", "He consults a village oracle",
      "Ananse tricks his mother Aya and aunt Ekuwa to Nanka and stages Anansewa's death, then judges each suitor by how he responds to the funeral news."),
    c("Which suitor proves to be the most devoted when Anansewa is believed dead?", "Chief-Who-Is-Chief", "The Chief of Sapaase", "Togbe Klu IV, Chief of Akate", "The Chief of the Mines",
      "Chief-Who-Is-Chief's messengers arrive last but with the heaviest gifts, and he offers to take full responsibility for the funeral even though the marriage rites are incomplete, proving his devotion."),
    c("The Marriage of Anansewa draws its dramatic form from which Ghanaian storytelling tradition?", "Anansesem, the Ananse spider tales, developed into the theatre form Anansegoro", "Greek tragedy", "Yoruba travelling theatre", "English Restoration comedy",
      "Efua Sutherland developed the play from Anansesem (Ananse storytelling) into Anansegoro, a theatrical form using narration, music and audience participation."),
    c("Musical interludes that comment on the action in The Marriage of Anansewa are referred to by what term in the text?", "Mboguo", "Chorus", "Aside", "Soliloquy",
      "Mboguo are the songs and musical performances woven into the play, a feature of the Anansegoro storytelling style."),
    { q: "Which of these are themes of The Marriage of Anansewa? I. The conflict between love and material gain. II. Cunning and trickery as a means of survival. III. A tragic hero destroyed by his own pride.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "The play is a comedy of cunning in which Ananse pursues both love and material advantage for his daughter; it does not end in tragic downfall, so III does not describe it.", trap: "Do not assume every prescribed play is a tragedy. Anansewa ends with a wedding, not a downfall." },
    c("Antony and Cleopatra was written by", "William Shakespeare", "Christopher Marlowe", "Ben Jonson", "John Webster",
      "Antony and Cleopatra is a tragedy by William Shakespeare, based on the historical relationship between Mark Antony and Cleopatra of Egypt."),
    c("In Antony and Cleopatra, the central conflict within Mark Antony is between", "His duty as a Roman leader and his passion for Cleopatra", "His love for Octavia and his hatred of Caesar", "His wish to become Pharaoh and his loyalty to Rome", "His desire for peace and his fear of the Egyptian army",
      "Antony is torn between the demands of Roman political and military duty and his consuming love for Cleopatra in Egypt."),
    c("Who is Octavius Caesar in Antony and Cleopatra?", "A Roman triumvir and Antony's rival, later sole ruler of Rome", "Antony's loyal general who deserts to Caesar's side", "Cleopatra's eunuch attendant", "The Queen of Egypt's handmaid",
      "Octavius Caesar is one of the triumvirs ruling Rome alongside Antony and Lepidus, and becomes Antony's chief rival."),
    c("How does Cleopatra die at the end of the play?", "She takes her own life, reportedly using the bite of an asp", "She is executed by Caesar's soldiers", "She dies of grief after a long illness", "She drowns while fleeing by sea",
      "Rather than be paraded through Rome as Caesar's captive, Cleopatra kills herself, traditionally by the bite of a poisonous snake (an asp)."),
    c("Enobarbus, Antony's loyal friend in the play, eventually", "Deserts Antony for Caesar, then dies of grief and shame", "Becomes the new Pharaoh of Egypt", "Marries Octavia after Antony's death", "Leads a successful rebellion against Rome",
      "Enobarbus abandons Antony for the more disciplined Caesar, but is overcome with shame at his own disloyalty and dies of a broken heart."),
    { q: "Which of these are major themes of Antony and Cleopatra? I. The conflict between love and political duty. II. The clash between Roman discipline and Egyptian excess. III. A happy reconciliation that restores order at the end.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "The play dramatises love against duty and Rome against Egypt, and ends in the tragic deaths of both lovers rather than a happy reconciliation.", trap: "Shakespeare's tragedies end in death and loss, not restored happy order; do not assume III without checking the actual ending." }
  ];

  // ---------- Prescribed poetry (2026 syllabus) ----------
  Q.prescribed_poetry = [
    c("Once Upon a Time was written by", "Gabriel Okara", "Wole Soyinka", "Niyi Osundare", "Christopher Okigbo",
      "Once Upon a Time is a well known poem by the Nigerian poet Gabriel Okara."),
    c("In Once Upon a Time, the speaker addresses his", "Son", "Wife", "Father", "Friend",
      "The poem is structured as a father speaking to his son, contrasting past sincerity with present day pretence."),
    c("The central contrast in Once Upon a Time is between", "The honest warmth of the past and the false, guarded politeness of adult life today", "City life and village life", "Wealth and poverty", "War and peace",
      "The speaker laments that people once laughed with their hearts, but now only laugh with their teeth, showing how adult social life has become insincere."),
    c("Night by Wole Soyinka is addressed to", "The night itself, asked to delay its arrival", "A departed friend", "A newborn child", "A colonial ruler",
      "The poem is an apostrophe in which the speaker pleads with Night to hold back its darkness a while longer."),
    c("In Soyinka's Night, the speaker's main wish is that", "Night should wait so the owl, the day's last light and the lover's safe path home are not lost too soon", "Night should never end", "Day should never come again", "The stars should fall",
      "The speaker asks Night to pause, so that creatures and people who depend on the last of the light are not caught out by sudden darkness."),
    c("Not My Business was written by", "Niyi Osundare", "Gabriel Okara", "Lord Byron", "Fleur Adcock",
      "Not My Business is a well known poem by the Nigerian poet Niyi Osundare."),
    c("The recurring refrain in Not My Business is", "What business of mine is that, so long as I am not involved", "It is well with my soul", "The man died", "Hearty garlands for the brave",
      "The poem repeats a refrain in which the speaker dismisses each disappearance as none of his business, until the danger reaches his own door."),
    c("The structure of Not My Business, where each stanza describes someone else being taken away before the final stanza turns to the speaker himself, is used to show", "How indifference to injustice eventually endangers everyone, including the indifferent", "That the speaker is a government informer", "That all the victims were guilty of crimes", "That the speaker wishes to leave the country",
      "The poem warns that staying silent about injustice done to others does not guarantee one's own safety; the final stanza shows the speaker himself being taken."),
    c("She Walks in Beauty was written by", "Lord Byron", "William Wordsworth", "John Keats", "Percy Bysshe Shelley",
      "She Walks in Beauty is a celebrated poem by the English Romantic poet Lord Byron."),
    c("The central subject of She Walks in Beauty is", "A woman whose outer beauty reflects an inner purity and calm goodness", "A soldier going to war", "A stormy night at sea", "A ruined ancient city",
      "Byron praises a woman whose beauty combines light and dark harmoniously, and reads this physical harmony as a sign of her peaceful, innocent mind."),
    c("The Nun's Priest's Tale, a prescribed text in shortened form, is taken from a larger work by", "Geoffrey Chaucer, from The Canterbury Tales", "William Shakespeare", "John Milton", "Edmund Spenser",
      "The Nun's Priest's Tale is one of the stories told by pilgrims in Geoffrey Chaucer's The Canterbury Tales."),
    c("The Nun's Priest's Tale centres on", "A proud rooster named Chanticleer who is nearly captured by a cunning fox", "A knight's quest for the Holy Grail", "A merchant's voyage to a foreign land", "A king's battle for his throne",
      "The tale is a beast fable about Chanticleer the rooster, whose vanity nearly leads to his death at the jaws of a flattering fox."),
    c("A central moral drawn from The Nun's Priest's Tale concerns", "The danger of vanity and the risk of trusting flattery", "The value of honest hard labour on the land", "The importance of royal succession", "The cruelty of war",
      "Chanticleer is almost destroyed because flattery appeals to his vanity; the tale warns against both traits."),
    c("The Telephone Call by Fleur Adcock is built around", "A caller who falsely tells the speaker she has won a lottery, only to reveal the call itself was the prize", "A soldier's last phone call home before battle", "A mother calling her son studying abroad", "An emergency call during a storm",
      "Callers claiming to be from Universal Lotteries tell the speaker she has won a fortune, raise her hopes, then reveal that there is no money, only the experience of the call itself."),
    c("A central theme of The Telephone Call is", "The gap between raised hope and bitter disappointment", "The joy of unexpected wealth", "The danger of technology", "Family loyalty",
      "The poem builds the speaker's hope only to deflate it completely, exploring how illusion and false hope lead to a sharper disappointment."),
    c("The Stone by Wilfred Wilson Gibson centres on", "A stonecutter asked by a grieving young woman to carve her dead lover's name on his gravestone", "A soldier returning from war", "A king who is turned to stone by a curse", "A sculptor who falls in love with his own statue",
      "A quarryman is killed by a falling rock; his grieving sweetheart comes silently, night after night, to watch the narrator carve his name, and the final lines suggest she too has died of grief."),
    c("The famous image where the narrator says of himself and Death, The two of us were chiselling, Together, I and Death, suggests that", "Grief and mortality work alongside the living, cutting into the heart just as the chisel cuts the stone", "The narrator is literally a figure of Death", "The poem is set in the afterlife", "The stonecutter dies at the end",
      "The line personifies Death as a silent companion to the narrator's physical labour, linking the carving of the gravestone to the woman's inward dying of grief."),
    { q: "Which of these prescribed poems use direct address (apostrophe) to someone or something that cannot answer back? I. Night (Soyinka), addressed to Night itself. II. Once Upon a Time (Okara), addressed to the speaker's son. III. The Stone (Gibson), addressed to the grieving woman.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "Night addresses Night itself, and Once Upon a Time is framed as a father speaking to his son; The Stone is narrated to the reader, not addressed to the woman within the poem.", trap: "Being about a person is not the same as being addressed to that person; check who the poem's words are actually spoken to." },
    c("New Tongue by Elizabeth L. A. Kamara is primarily concerned with", "A younger generation adopting a new language and culture while breaking away from its heritage and elders", "A political revolution against colonial rule", "A love affair across two cultures", "The destruction caused by a civil war",
      "The poem presents a young generation whose new tongue, new dances and new ways mark their abandonment of traditional bonds with family and elders."),
    c("In New Tongue, the poem suggests that the divide between generations might only be bridged if the young can", "Combine traditional wisdom with modern knowledge", "Reject all modern influences completely", "Leave their homeland permanently", "Refuse to learn any new language",
      "The poem raises the question of whether the youth can unite traditional wisdom and modern knowledge, rather than abandoning heritage altogether."),
    c("Hearty Garlands by S.O.H. Afriyie-Vidza is written to", "Celebrate a person's long life, achievements and wisdom on turning eighty five", "Mourn a soldier killed in battle", "Criticise a corrupt ruler", "Describe a wedding ceremony",
      "The poem honours an elder who has reached eighty five years, reflecting the value many African societies place on age, wisdom and experience."),
    c("The Breast of the Sea (also known as The Breasts of the Sea) by Syl Cheney-Coker reflects on", "The violence of the twentieth century and the sea as a silent witness to war, slavery and pollution", "A peaceful fishing village", "A child's first encounter with the ocean", "A romance between two sailors",
      "The poem opens by recalling a bloody century and uses the sea as a witness to the Middle Passage, shipwrecks, war and environmental pollution."),
    c("Syl Cheney-Coker's The Breast of the Sea is especially critical of", "A self serving political and ruling elite, and humanity's destructiveness toward the environment", "Traditional African religion", "Modern medicine", "The institution of marriage",
      "The poem criticises a ruling class that serves itself while ordinary people, especially women and children, bear the cost of conflict and environmental harm.")
  ];

  // ---------- Prescribed prose (2026 syllabus) ----------
  Q.prescribed_prose = [
    c("So the Path Does Not Die was written by", "Pede Hollist", "Elma Shaw", "Susanne Bellefeuille", "Chimamanda Ngozi Adichie",
      "So the Path Does Not Die is a novel by the Sierra Leonean writer Pede Hollist."),
    c("The protagonist of So the Path Does Not Die is", "Finaba, called Fina", "Bendu Lewis", "Lucy Ferguson", "Isabelle Bourgeois",
      "The novel follows Finaba (Fina) through her search for happiness and belonging."),
    c("The novel So the Path Does Not Die opens with", "The night of Fina's aborted circumcision", "Fina's wedding day", "A civil war attack on Fina's village", "Fina's graduation from university",
      "The story begins on the night Fina's circumcision is stopped before completion, an event that shapes much of her later life."),
    c("So the Path Does Not Die follows Fina through which stages and settings?", "Her teenage years in Freetown, her twenties in the Washington area, and her eventual return to Sierra Leone", "Her childhood in London and old age in Freetown", "A single week in a Freetown hospital", "Her life entirely within a refugee camp",
      "The novel moves across Fina's teenage years in Freetown, Sierra Leone, her twenties in the Washington Metropolitan Area in the United States, and her return home."),
    c("On her return to Sierra Leone, Fina chooses to work as", "An advocate for children traumatised by the civil war", "A government minister", "A university lecturer", "A hospital surgeon",
      "Fina returns to Sierra Leone and takes up work helping children who were traumatised by the war."),
    c("A central tension in Fina's engagement to Cammy, her Trinidadian fiancé, concerns", "Their differing attitudes to circumcision and secrets from Fina's past", "A disagreement over where to live permanently", "Cammy's refusal to convert religion", "A rivalry between Cammy and Fina's brother",
      "Fina and Cammy, a urologist, differ over the practice of circumcision, and unresolved secrets from Fina's past threaten to disrupt their marriage plans."),
    { q: "Which of these are major themes of So the Path Does Not Die? I. Belonging and the search for home between two cultures. II. The trauma left by civil war. III. A murder mystery solved by the protagonist.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "The novel explores belonging, the immigrant condition, and war trauma; it is not structured as a murder mystery.", trap: "Do not invent a plot device such as a murder mystery that does not appear in the novel's actual story." },
    c("Redemption Road was written by", "Elma Shaw", "Pede Hollist", "Susanne Bellefeuille", "Buchi Emecheta",
      "Redemption Road is a novel by the Liberian writer Elma Shaw."),
    c("The protagonist of Redemption Road, Bendu Marie Lewis, works for", "Peace in Practice (PIP), an NGO that helps war victims", "A government ministry of justice", "A private hospital in Monrovia", "An international news agency",
      "Bendu co-directs Peace in Practice, an organisation that helps victims of the Liberian civil war rebuild their lives."),
    c("Bendu's torment in Redemption Road is reawakened when she", "Encounters Commander Cobra, now living under the name Moses Varney, her tormentor from Duluma camp", "Loses her job at the NGO", "Is accused of theft by her sister", "Discovers her mother has died",
      "A chance meeting with her former captor, Commander Cobra (Moses Varney), brings back nightmares of her time at Duluma camp."),
    c("When Bendu decides to pursue justice against Varney, he responds by", "Kidnapping her, assaulting her, and threatening to expose her own wartime secrets", "Reporting her to the police himself", "Apologising and compensating her", "Leaving the country immediately",
      "Varney kidnaps Bendu, takes her to a lagoon, assaults and threatens her, and vows to expose what she did during the war if she does not drop the case."),
    c("Bendu's eventual path to healing in Redemption Road comes through", "Disclosing her wartime secrets to her family and friends, and searching for the daughter she left behind", "Taking revenge on Varney herself", "Emigrating permanently and cutting ties with Liberia", "Winning a court case against the government",
      "Bendu's healing begins only when she tells her family and friends the full truth of her past, including the daughter she bore and left at Duluma camp, whom she later finds through the Red Cross."),
    { q: "Which of these are major themes of Redemption Road? I. Confronting the past as a path to healing. II. The limits of the justice system. III. A love story with a happy wedding as its central focus.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "The novel centres on trauma, confession, and the limits of justice after Liberia's civil war, rather than on a romantic wedding plot.", trap: "Reunion with family is a theme here, but do not mistake this for a romance novel ending in a wedding." },
    c("Path of Lucas: The Journey He Endured was written by", "Susanne Bellefeuille", "Elma Shaw", "Pede Hollist", "Elizabeth Kamara",
      "Path of Lucas is a novel by the Canadian writer Susanne Bellefeuille."),
    c("The novel Path of Lucas opens with", "Lucy Ferguson's car accident, after which her father Lucas tells his life story at her bedside", "Lucas's wedding to Isabelle", "A courtroom scene", "Lucas's death in old age",
      "Lucy's accident and coma frame the novel, as her father Lucas narrates his life hoping it will help bring her back to consciousness."),
    c("Lucas gives up his dream of becoming a mechanic because he", "Returns home to help his ailing father run the family farm", "Is drafted into the army", "Loses his savings in a business failure", "Is persuaded by Isabelle to study medicine instead",
      "Family duty draws Lucas back to the farm to care for his father, John, forcing him to set aside his own ambitions."),
    c("Isabelle, Lucas's wife in Path of Lucas, suffers from", "Psychotic depression and memory loss, which Lucas helps her recover from", "A terminal illness contracted at birth", "Blindness following an accident", "A gambling addiction",
      "While Lucas works away from home, Isabelle develops psychotic depression and loses her memory; Lucas later helps restore her memory through real world experiences."),
    c("A recurring pattern across the generations in Path of Lucas is", "Teenage pregnancy, echoed when Lucy becomes pregnant at sixteen just as Isabelle once did", "Each child becoming a doctor", "A family curse involving fire", "Every family member emigrating abroad",
      "Isabelle's own teenage pregnancy is echoed later when her daughter Lucy also becomes pregnant at sixteen, underlining the novel's theme of intergenerational repetition."),
    { q: "Which of these are major themes of Path of Lucas? I. Sacrifice and devotion to family across hardship. II. Mental illness and its effect on a family. III. A supernatural curse that destroys the family line.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "The novel is a realistic family saga centred on sacrifice, resilience and mental illness; it does not involve the supernatural.", trap: "Repeated family tragedy is not the same as a supernatural curse; keep to what the novel actually depicts." }
  ];

  Q.lekki = [
    c("Who wrote The Lekki Headmaster?", "Kabir Alabi Garba", "Lola Shoneyin", "Chinua Achebe", "Wole Soyinka",
      "The novel was written by Kabir Alabi Garba, a journalist and educator.", "Wrong options come from other authors. Link each name to its book.",
      [["The author of The Lekki Headmaster is", "Kabir Alabi Garba", "Chimamanda Adichie", "Buchi Emecheta", "Ayi Kwei Armah", "The Lekki Headmaster was written by Kabir Alabi Garba."]]),
    c("Where is The Lekki Headmaster mainly set?", "Stardom Schools in Lekki, Lagos", "A village school in Oyo", "A university in Ibadan", "A secondary school in Abuja",
      "The main setting is Stardom Schools, an elite private school in Lekki, Lagos State."),
    c("Who is the Managing Director of Stardom Schools?", "Mrs Ibidun Gloss", "Seri", "Mrs Ignatius", "Ummi",
      "Mrs Ibidun Gloss is the profit driven Managing Director of Stardom Schools.", "Seri is the principal's wife. Do not confuse the two."),
    c("Why does the principal announce his resignation at the start of the story?", "Pressure from his wife who has moved abroad", "He has been dismissed for fraud", "He wants to start a farm", "He has failed an inspection",
      "His wife, Seri, has already moved to the United Kingdom with their children and has pressed him to join them."),
    c("Which two students contest the prefect election?", "Banky and Tosh", "Nike and Kike", "Fafore and Audu", "Seri and Gloss",
      "Banky and Tosh, both in SSS 2, contest the election. Nike and Kike are the principal's children. Fafore and Audu are teachers."),
    { q: "Which of these are major themes of The Lekki Headmaster? I. The Japa syndrome and the brain drain. II. Corruption and bureaucracy. III. A search for a lost treasure.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "I and II are themes of the novel. A search for a lost treasure is not among them.", trap: "Wrong options often sound adventurous. Return to the themes you studied." },
    c("What does the principal finally decide about leaving the country?", "He chooses not to board the flight and returns to the school", "He joins his family in the United Kingdom", "He starts a new school abroad", "He resigns and enters politics",
      "After a nightmare at the airport, he decides not to board and returns to Stardom Schools on Monday.", "Re read the resolution of your copy and confirm this against the novel."),
    c("Which literary device is used when the novel recalls the principal's earlier career?", "Flashback", "Foreshadowing", "Onomatopoeia", "Oxymoron",
      "A flashback returns to earlier events, such as the principal's earlier career."),
    c("The movement of the twelve chapters from Dusk to Dawn is best described as", "Symbolism", "Euphemism", "Onomatopoeia", "Alliteration",
      "The movement from Dusk to Dawn symbolises the principal's journey from doubt to clear purpose.", null, null, "uni"),
    c("NOTE: The Lekki Headmaster does not appear in the 2026 JAMB prescribed texts list. Which statement is correct about using this topic for exam preparation?", "It is useful general practice, but the official 2026 prescribed prose texts are So the Path Does Not Die, Redemption Road and Path of Lucas", "It replaces all three official 2026 prose texts", "JAMB has confirmed it will be examined in 2026", "It was removed from all literature syllabuses permanently",
      "This novel was a prescribed text in an earlier JAMB cycle. It remains good practice material, but students preparing specifically for the 2026 exam should prioritise the current official prose texts.")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["literature"] = Q;
})();
