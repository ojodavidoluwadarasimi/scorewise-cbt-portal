// Literature in English questions in JAMB style: devices, point of view, stage terms, poetry, genres and a set text.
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
      "The night hums like a person, which is personification, and a thousand secrets is an exaggeration, which is hyperbole.", "One line can carry more than one device.", null, "uni")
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
      "Mood belongs to the reader's feeling. Tone belongs to the writer's attitude.", "Tone is the writer's attitude. Mood is the reader's feeling.")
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
      "Dialogue is a conversation between two or more characters.", "Read the word NOT. Find the one that needs more than one speaker.")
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
      "Hummed like a hive is a simile. Every stall was a bright small moon is a metaphor.", "Check each line alone for like or as.", null, "uni")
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
      "A realistic work shows ordinary life as it is.", null, null, "uni")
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
      "The movement from Dusk to Dawn symbolises the principal's journey from doubt to clear purpose.", null, null, "uni")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["literature"] = Q;
})();
