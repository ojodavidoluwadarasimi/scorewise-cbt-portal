// History questions in JAMB style: who, which, what came first, statement questions, NOT questions and reworded variants.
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

  Q.earlystates = [
    c("The ruler of the Oyo Empire was called the", "Alaafin", "Oba", "Mai", "Sarki", "The Alaafin was the king of Oyo. The Oba ruled Benin, the Mai ruled Kanem Borno and the Sarki ruled the Hausa states.", "The titles are often swapped in options. Match each title with its state.",
      [["Which title belonged to the king of the Yoruba state of Oyo?", "Alaafin", "Mai", "Oba", "Sarki", "The king of Oyo was the Alaafin."], ["The Mai was the title of the ruler of", "Kanem Borno", "Oyo", "Benin", "Zazzau", "The Mai ruled Kanem Borno."]]),
    c("Which body checked the power of the Alaafin of Oyo?", "The Oyo Mesi", "The Uzama", "The Ogboni cult alone", "The Emirs council", "The Oyo Mesi, a council of seven nobles led by the Bashorun, checked the Alaafin. The Uzama belonged to Benin.", "Do not choose the Uzama. It was a Benin body of chiefs, not an Oyo one."),
    st("Which of these statements about Kanem Borno are correct? I. Its ruler was called the Mai. II. Mai Idris Alooma used firearms in his army. III. It was a Yoruba state.", ["I only", "I and II only", "II and III only", "I, II and III"], 1, "I and II are correct. Statement III is false, because Kanem Borno was around Lake Chad and was not a Yoruba state."),
    c("Which of these was NOT one of the seven true Hausa states?", "Oyo", "Kano", "Katsina", "Gobir", "The Hausa Bakwai are Kano, Katsina, Zazzau, Daura, Gobir, Rano and Biram. Oyo was a Yoruba state.", "In a NOT question, three options are true and one is false. Test each option.",
      [["Three of these were Hausa states. Pick the odd one out.", "Benin", "Zazzau", "Daura", "Rano", "Zazzau, Daura and Rano were Hausa states. Benin was in the south."], ["All of these belonged to the Hausa Bakwai EXCEPT", "Borno", "Biram", "Kano", "Katsina", "Biram, Kano and Katsina were Hausa states. Borno was a separate empire."]]),
    c("Oba Ewuare the Great is remembered for", "expanding Benin and building walls around its capital", "founding the Sokoto Caliphate", "leading the jihad in Gobir", "founding Old Oyo", "Ewuare, in the fifteenth century, expanded Benin and built walls and roads around the capital.", "Link each ruler to his own state before you read the options."),
    c("The first Oba of Benin, Eweka, was a descendant of", "Oranmiyan", "Usman dan Fodio", "Idris Alooma", "Muhammad Rumfa", "Eweka came from the line of Oranmiyan, the same figure linked with the founding of Oyo.", "Oranmiyan is linked with both Benin and Oyo in tradition."),
    c("Queen Amina is associated with which Hausa state?", "Zazzau", "Kano", "Katsina", "Gobir", "Queen Amina was a warrior ruler of Zazzau, which is also known as Zaria.", "Do not choose Kano. Muhammad Rumfa ruled Kano."),
    c("Which ruler strengthened Islam in Kano in the late fifteenth century?", "Muhammad Rumfa", "Oba Ewuare", "Aliyu Mai", "Alaafin Abiodun", "Muhammad Rumfa of Kano is known for strengthening Islam and improving the state.", "Match ruler to state. Rumfa belongs to Kano."),
    st("Which of these statements about Oyo is NOT correct? I. The Alaafin was checked by the Oyo Mesi. II. The empire was strong because of its cavalry. III. The capital was Ngazargamu.", ["I only", "II only", "III only", "I and II only"], 2, "Ngazargamu was a capital of Borno. The first two statements are true of Oyo, so III is the one that is not correct."),
    c("Which one of these ended the power of Old Oyo in the early nineteenth century?", "The revolt of Afonja and the Fulani wars", "The Berlin Conference", "The Aba Women's Riot", "The amalgamation of 1914", "The revolt of Afonja at Ilorin and the wars with the Fulani broke up the empire in the early nineteenth century.", "Check the dates. Berlin was 1884, the amalgamation was 1914 and the riot was 1929."),
    c("The British attacked Benin City in", "1897", "1914", "1861", "1960", "The British expedition against Benin took place in 1897, after a British party had been killed on its way to the city.", "Do not confuse the 1897 expedition with the 1914 amalgamation."),
    c("The Hausa king was called the", "Sarki", "Alaafin", "Oba", "Mai", "A Hausa king was a Sarki.", "Sarki, Alaafin, Oba and Mai belong to four different peoples.", null, "uni")
  ];

  Q.sokoto = [
    c("The jihad that created the Sokoto Caliphate began in", "1804", "1903", "1914", "1861", "Usman dan Fodio started the jihad in 1804. 1903 was the year the British conquered the caliphate.", "Do not pick 1903. That is the end, not the beginning.",
      [["In what year did Usman dan Fodio begin his jihad?", "1804", "1807", "1884", "1960", "The jihad began in 1804."], ["The Fulani jihad started in which year?", "1804", "1833", "1900", "1922", "The jihad was launched in 1804 after Usman dan Fodio left for Gudu."]]),
    c("Which Gobir ruler opposed Usman dan Fodio?", "Yunfa", "Bello", "Attahiru", "Rumfa", "Yunfa, the ruler of Gobir, turned against Usman dan Fodio and his followers.", "Attahiru was the Sultan who fought the British, not the one who fought Usman dan Fodio."),
    c("The first Sultan of Sokoto was", "Muhammad Bello", "Abdullahi dan Fodio", "Attahiru", "Yunfa", "Muhammad Bello, the son of Usman dan Fodio, became the first Sultan of Sokoto.", "Abdullahi ruled the western part from Gwandu."),
    c("Abdullahi dan Fodio governed which part of the caliphate?", "The western part from Gwandu", "The eastern part from Sokoto", "Borno", "Benin", "Abdullahi ruled the western part, with his capital at Gwandu.", "Bello ruled from Sokoto and Abdullahi from Gwandu. Keep the two apart."),
    st("Which of these were reasons for the jihad? I. Unfair taxes. II. Mixing Islam with local customs. III. Opposition to the British.", ["I only", "I and II only", "II and III only", "I, II and III"], 1, "The jihad of 1804 began before the British arrived in the north. III is false."),
    c("The title Amir al Muminin means", "Commander of the Faithful", "Chief of the Council", "King of the Hausa", "Governor of the Emirate", "Amir al Muminin is the title that was given to the leader of the caliphate.", "The word Amir alone means commander. Add the full phrase to the meaning."),
    c("Which of these did NOT happen in the Sokoto Caliphate?", "The Sultan was chosen by the British in 1804", "Emirs paid tribute to Sokoto", "Islamic law was applied", "Emirs were appointed by the Sultan", "The British were not in the north in 1804. The other statements describe the caliphate.", "Check the date. A British role in 1804 is impossible."),
    c("The Sokoto Caliphate was conquered by the British under", "Frederick Lugard", "George Goldie", "Flora Shaw", "Henry Venn", "Lugard captured Sokoto in 1903. Goldie led the Royal Niger Company.", "Do not mix the conquest with the 1914 amalgamation, which came later."),
    c("The Sultan who was defeated at Burmi in 1903 was", "Attahiru", "Bello", "Rumfa", "Yunfa", "Attahiru the Second was defeated at Burmi.", "Several names look alike. Link Attahiru with 1903."),
    c("After the British conquest, the Sultan and emirs", "were kept in place under indirect rule", "were all removed and killed", "became warrant chiefs", "moved to Lagos", "The British used the existing structure, the Sultan and the emirs, to rule indirectly.", "Warrant chiefs belong to the east, not the caliphate.", null, "uni")
  ];

  Q.slavetrade = [
    c("The British law that made the slave trade illegal for British ships was passed in", "1807", "1833", "1861", "1914", "The Slave Trade Act of 1807 banned the trade for British ships. Slavery itself was abolished in 1833.", "1807 and 1833 are two different laws.",
      [["In which year did Britain ban the slave trade for its ships?", "1807", "1822", "1884", "1960", "The ban came in 1807."], ["Slavery itself was abolished throughout the British empire in", "1833", "1807", "1861", "1900", "The Slavery Abolition Act of 1833 ended slavery. The 1807 act ended only the trade."]]),
    c("Freed captives were settled at", "Freetown", "Lagos", "Kano", "Calabar", "Freetown in Sierra Leone was founded as a home for freed captives.", "Liberia was a separate settlement for freed African Americans."),
    c("Liberia was founded in 1822 for", "freed African Americans", "freed Nigerians", "British traders", "Hausa farmers", "The American Colonization Society founded Liberia for freed African Americans.", "Do not mix Liberia with Sierra Leone, which the British set up."),
    st("Which of these was part of the triangular trade? I. Manufactured goods went from Europe to Africa. II. Captives went from Africa to the Americas. III. Sugar and cotton went from the Americas to Europe.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 3, "All three describe the legs of the triangular trade."),
    c("Which of these was a campaigner against the slave trade?", "William Wilberforce", "Frederick Lugard", "George Goldie", "Mungo Park", "Wilberforce campaigned in the British parliament. Lugard and Goldie were colonial figures, and Park was an explorer.", "Do not confuse the campaigner with the explorer."),
    c("After the abolition of the trade, European traders turned to", "palm oil and palm kernels", "gold only", "ivory only", "diamonds", "Palm oil and kernels were in demand in Europe, and this was called legitimate trade.", "Gold and ivory were traded before and after, but palm oil was the main new product."),
    c("Lagos became a British colony in", "1861", "1807", "1914", "1960", "Docemo signed a treaty of cession in 1861 and Lagos became a colony.", "1851 was the attack on Lagos. 1861 was the cession.",
      [["The Treaty of Cession that made Lagos a British colony was signed in", "1861", "1851", "1900", "1946", "Docemo signed in 1861."]]),
    c("Which of these was NOT an effect of the slave trade on West Africa?", "A rise in the population", "Loss of people", "Wars between communities", "Fear and insecurity", "The trade took people away and caused wars. It did not raise the population.", "In a NOT question, three effects are true and one is false."),
    c("The British navy squadron that patrolled the coast to stop slave ships was the", "West African Squadron", "Niger Squadron", "Lagos Squadron", "Atlantic Guard", "The Royal Navy used the West African Squadron to stop slave ships.", null),
    c("Which of these explorers studied the River Niger?", "Richard and John Lander", "William Wilberforce", "Frederick Lugard", "George Goldie", "The Lander brothers followed the Niger to its mouth in 1830.", "Do not choose the campaigner Wilberforce. He did not travel to Africa.", null, "uni")
  ];

  Q.colonial = [
    c("The amalgamation of Northern and Southern Nigeria took place in", "1914", "1900", "1906", "1922", "The amalgamation was carried out on 1 January 1914.", "1900 and 1906 are the dates of the separate protectorates.",
      [["The two protectorates were joined into one country in which year?", "1914", "1884", "1946", "1960", "They were joined in 1914."], ["Nigeria was formed as one country in", "1914", "1861", "1954", "1963", "The Northern and Southern Protectorates were amalgamated in 1914."]]),
    c("The first Governor General of Nigeria was", "Frederick Lugard", "Hugh Clifford", "Arthur Richards", "John Macpherson", "Lugard became the first Governor General in 1914. The others were later governors who gave their names to constitutions.", "The other three names belong to constitutions, not to the amalgamation."),
    c("Who suggested the name Nigeria?", "Flora Shaw", "Frederick Lugard", "George Goldie", "Herbert Macaulay", "Flora Shaw, a British journalist, suggested the name.", "Lugard was the first Governor General, not the one who named the country."),
    c("The system of indirect rule worked best in", "Northern Nigeria", "Eastern Nigeria", "Lagos Colony", "Calabar", "Northern Nigeria already had emirates with systems of taxes and courts.", "Indirect rule failed in the east, where there were no centralised chiefs."),
    c("The Aba Women's Riot took place in", "1929", "1914", "1946", "1960", "The riot of 1929 was linked to the warrant chiefs and to fear of taxation of women.", "Do not confuse the date with the 1914 amalgamation."),
    st("Why did indirect rule fail in the east? I. There were no kings with wide authority. II. Warrant chiefs were not respected. III. Eastern people had emirs.", ["I only", "I and II only", "II and III only", "I, II and III"], 1, "III is false, because the emirs belonged to the north. I and II explain the failure."),
    c("Which of these was NOT a reason for the amalgamation of 1914?", "To end British rule in Nigeria", "To reduce administrative costs", "To use the surplus of the south to cover the deficit of the north", "To make the work of the Governor easier", "Amalgamation was meant to make British rule cheaper and easier. It did not end British rule.", "A NOT question has one clear opposite to the reason."),
    c("The Royal Niger Company was led by", "George Goldie", "Flora Shaw", "Frederick Lugard", "Mungo Park", "Sir George Goldie led the company, which received its charter in 1886.", "The company belongs to the Niger trade, not to the Lagos colony."),
    c("The Southern Nigeria Protectorate was formed in", "1906", "1900", "1914", "1861", "In 1906 Lagos and the Niger Coast Protectorate were joined to form Southern Nigeria.", null),
    c("Native Authorities were used by the British to", "rule through traditional rulers", "train the army", "run the railways", "collect only import duties", "The Native Authority system was the working form of indirect rule.", null, null, "uni")
  ];

  Q.nationalism = [
    c("Which constitution introduced the elective principle in Nigeria?", "Clifford Constitution of 1922", "Richards Constitution of 1946", "Macpherson Constitution of 1951", "Lyttelton Constitution of 1954", "The Clifford Constitution gave four seats in the Legislative Council to elected members.", "Do not choose a later constitution. The elective principle began in 1922.",
      [["The first Nigerian constitution to allow some members to be elected was the", "Clifford Constitution of 1922", "Richards Constitution of 1946", "Lyttelton Constitution of 1954", "Independence Constitution of 1960", "The Clifford Constitution introduced elections."], ["Under the Clifford Constitution, elected seats were allocated to", "Lagos and Calabar", "Kano and Kaduna", "Ibadan and Enugu", "Sokoto and Maiduguri", "Three seats went to Lagos and one to Calabar."]]),
    c("Which constitution made Nigeria a federation?", "Lyttelton Constitution of 1954", "Clifford Constitution of 1922", "Richards Constitution of 1946", "Macpherson Constitution of 1951", "The Lyttelton Constitution of 1954 set up the federal system.", "Richards began regionalism. Lyttelton made it a federation."),
    c("The Richards Constitution of 1946 created", "regional houses of assembly", "a republic", "a federal police", "universal suffrage", "The north, west and east each got a regional house.", "Do not mix the regions of 1946 with the federation of 1954."),
    c("The first nationwide nationalist movement was the", "Nigerian Youth Movement", "Action Group", "NPC", "NCNC", "The Nigerian Youth Movement of 1934 attracted members from many parts of the country.", "The other three are political parties of the 1940s and 1950s."),
    c("The NCNC was formed in 1944 under the leadership of", "Herbert Macaulay and Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello", "Tafawa Balewa", "Macaulay was president and Azikiwe was general secretary.", "Awolowo started the Action Group in 1951."),
    c("The Action Group was founded by", "Obafemi Awolowo", "Nnamdi Azikiwe", "Ahmadu Bello", "Herbert Macaulay", "Awolowo founded the Action Group in 1951.", null),
    c("Nigeria became independent on", "1 October 1960", "1 January 1914", "1 October 1963", "15 January 1966", "Independence came on 1 October 1960. Republic status came in 1963.", "The 1963 date is for the republic, not independence.",
      [["The date of Nigeria's independence is", "1 October 1960", "1 October 1963", "1 January 1960", "29 May 1999", "Nigeria became independent on 1 October 1960."]]),
    c("The first Prime Minister of independent Nigeria was", "Abubakar Tafawa Balewa", "Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello", "Balewa was Prime Minister. Azikiwe became Governor General and then President.", "Do not choose Azikiwe. He held the ceremonial post."),
    st("Which statements about 1963 are correct? I. Nigeria became a republic. II. Nnamdi Azikiwe became the first President. III. Nigeria gained independence.", ["I only", "I and II only", "II and III only", "I, II and III"], 1, "Independence was in 1960. Statement III is not about 1963."),
    c("The First Republic ended with the", "military coup of January 1966", "Aba Women's Riot", "Berlin Conference", "Amalgamation of 1914", "The coup of January 1966 ended the First Republic.", null, null, "uni")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["history"] = Q;
})();
