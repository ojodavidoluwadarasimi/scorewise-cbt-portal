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

  Q.landpeoples = [
    c("The far north of the Nigeria area is best suited to", "cattle rearing and grain farming", "oil palm farming", "fishing and canoe building", "cocoa farming", "The savanna and semi-desert north suited cattle rearing and grains such as millet and guinea corn.", "Do not pick oil palm or cocoa. Those suit the forest south."),
    c("Which zone is most associated with mangrove swamp and creeks?", "The coast and delta", "The far north", "The middle belt", "The forest south alone", "The coast and delta zone has mangrove swamp and creeks, good for fishing and canoe transport.", null),
    st("Which of these helped to connect the different peoples of the Nigeria area before colonial rule? I. Trade routes between zones. II. Intermarriage. III. A single shared language.", ["I only", "I and II only", "II and III only", "I, II and III"], 1, "There was no single shared language among the peoples. I and II describe real links."),
    c("The Niger-Benue confluence lies within which zone?", "The middle belt", "The far north", "The coast", "The forest south alone", "The confluence area, with its grassland and river valleys, lies in the middle belt.", "Do not confuse the confluence with the coastal creeks.", null, "uni")
  ];

  Q.statesformation = [
    c("The Nupe kingdom was ruled by the", "Etsu Nupe", "Atta", "Obong", "Olu", "The Etsu Nupe ruled the Nupe kingdom on the Niger.", "The Atta ruled Igala, the Obong ruled the Efik and the Olu ruled Warri."),
    c("The Igala kingdom, at the Niger-Benue confluence, was ruled by the", "Atta", "Etsu", "Oba", "Alaafin", "The Atta was the ruler of the Igala kingdom.", null),
    c("Which of these peoples is usually described as non-centralised, governed by elders and age grades rather than one king?", "The Tiv", "The Nupe", "The Jukun", "The Igala", "The Tiv were organised around extended family and clan heads rather than a single ruler.", "Nupe, Jukun and Igala were centralised kingdoms with a single ruler."),
    st("Which of these statements about Igbo political organisation is correct? I. Most Igbo communities had no single king. II. Villages were run by councils of elders and age grades. III. The Igbo had an emperor like the Alaafin.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. The Igbo had no central emperor; I and II correctly describe their system."),
    c("The Efik trading city states around Calabar were led by the", "Obong", "Atta", "Etsu", "Oba", "The Obong led the Efik trading states at Calabar.", "Do not confuse the Obong with the Oba of Benin."),
    c("Niger Delta states such as Bonny and Kalabari were organised around", "canoe houses", "emirates", "age grade councils only", "a single empire", "Canoe houses, trading and defence units, organised Delta states such as Bonny and Kalabari.", null),
    c("The Itsekiri kingdom of Warri was ruled by the", "Olu", "Obong", "Atta", "Etsu", "The Olu ruled the Itsekiri kingdom of Warri.", null, null, "uni")
  ];

  Q.economicactivities = [
    c("Which crop was most associated with farming in the forest south?", "Yam", "Guinea corn", "Millet", "Groundnuts", "Yam farming, along with oil palm, was central to the economy of the forest south.", "Guinea corn, millet and groundnuts were northern crops."),
    c("Indigo dyeing was especially associated with which city?", "Kano", "Benin", "Calabar", "Warri", "Kano became well known for its indigo dyeing industry.", null),
    st("How did states grow powerful through trade? I. By taxing goods passing through their territory. II. By ignoring trade routes completely. III. By using trade wealth to build armies.", ["I only", "I and III only", "II and III only", "I, II and III"], 1, "Statement II is false, since states depended on controlling, not ignoring, trade routes."),
    c("Trans-Saharan trade mainly exchanged West African goods such as gold and kola nuts for", "salt and horses from the north", "cocoa from the Americas", "rice from Asia", "machinery from Europe", "Salt and horses moved south across the Sahara in exchange for goods such as gold and kola nuts.", "Cocoa, Asian rice and European machinery belong to much later trade patterns.", null, "uni")
  ];

  Q.externalinfluences = [
    c("The Tuaregs were important in trans-Saharan trade mainly as", "guides and carriers across the desert", "coastal fishermen", "palm oil producers", "Christian missionaries", "The Tuaregs guided and carried goods across the Sahara, linking North Africa with Kanem Borno and the Hausa states.", null),
    c("Which European nation was first to trade on the West African coast?", "Portugal", "Britain", "France", "Germany", "The Portuguese reached the coast from the late fifteenth century, before other European nations.", "Britain, France and Germany followed later."),
    c("Islam reached the Nigeria area mainly through", "trans-Saharan trade and Arab/North African contact", "British colonial policy", "Portuguese missionaries", "the Berlin Conference", "Islam spread south across the Sahara through trade contact with North Africa and Arab traders.", null),
    st("Which of these resulted from trans-Saharan trade and contact with North Africa? I. The spread of Islam. II. Arabic literacy in some states. III. The start of the Atlantic slave trade.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "The Atlantic slave trade came from European sea trade, not trans-Saharan contact, so III is false.", null, "uni")
  ];

  Q.yorubawars = [
    c("The collapse of Old Oyo was triggered partly by the revolt of", "Afonja at Ilorin", "Kurunmi at Ijaye", "Ojukwu", "Lugard", "Afonja's revolt at Ilorin against the Alaafin helped bring about the collapse of Old Oyo.", "Kurunmi belongs to the later Yoruba wars, not the fall of Old Oyo itself."),
    c("After the fall of Old Oyo, Ilorin became", "a Fulani emirate under the Sokoto Caliphate", "a new Yoruba capital", "a British colony", "an Efik trading state", "Ilorin fell under Fulani control and became an emirate linked to Sokoto.", null),
    c("The long war between Ibadan and the Ekitiparapo alliance was known as the", "Kiriji war", "Civil War", "Aba Women's Riot", "Jihad of 1804", "The Kiriji war was fought mainly between Ibadan and the Ekitiparapo alliance.", "Do not confuse this with the much later Nigerian Civil War."),
    st("What role did the British play in the 1886 peace treaty? I. They helped negotiate peace to secure trade routes. II. The treaty ended the Kiriji war. III. The treaty reduced British influence in Yorubaland.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. British influence actually increased after the treaty, not reduced."),
    c("New Oyo was founded by Oyo refugees after", "the fall of Old Oyo", "the Berlin Conference", "the amalgamation of 1914", "the Aba Women's Riot", "Refugees from the collapsed Old Oyo moved south and founded New Oyo.", null, null, "uni")
  ];

  Q.nupeigboefik = [
    c("In the nineteenth century, the Nupe kingdom became closely linked to the", "Sokoto Caliphate", "Oyo Empire", "Efik trading houses", "Niger Delta canoe houses", "Nupe came under strong Fulani influence and became an emirate linked to the Sokoto Caliphate.", null),
    c("The Ekpe society among the Efik mainly served to", "regulate trade and settle disputes among trading houses", "rule as a central monarchy", "collect colonial taxes", "lead the jihad", "Ekpe, a powerful secret society, helped regulate Efik trade and settle disputes.", "Ekpe was not a colonial institution; it predated and continued alongside colonial rule."),
    st("Which of these describes Igbo trade links with neighbours in the nineteenth century? I. Trade in palm produce and craft goods. II. Links to the wider region through delta ports like Bonny and Calabar. III. Rule by a single Igbo emperor over all neighbours.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false, since the Igbo had no single central ruler."),
    c("Nupe power in the nineteenth century rested partly on its", "cavalry and control of Niger river trade", "control of the Suez Canal", "Atlantic slave trade monopoly", "position in the Niger Delta", "Nupe's cavalry and its control of trade along the Niger helped extend its influence.", null, null, "uni")
  ];

  Q.europeanpenetration = [
    c("The course of the River Niger to its mouth was confirmed in 1830 by", "Richard and John Lander", "Mungo Park", "Frederick Lugard", "George Goldie", "The Lander brothers traced the Niger to its mouth in the Niger Delta in 1830.", "Mungo Park explored the upper Niger earlier but did not trace it to its mouth."),
    c("The main commodity of legitimate trade that replaced the slave trade economy was", "palm oil and palm kernels", "cocoa", "diamonds", "rubber only", "Palm oil and kernels, needed in Europe for soap and lubrication, became the main legitimate trade good.", null),
    c("Britain appointed a consul for the Bights of Benin and Biafra from", "1849", "1807", "1884", "1914", "The consul, appointed from 1849, protected British traders and extended influence over coastal rulers.", "Do not confuse 1849 with 1807, the year of the Slave Trade Act."),
    st("Which of these were effects of the West African Squadron's patrols? I. Interception of slave ships. II. Freed captives settled at Freetown. III. Immediate end of the slave trade worldwide.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false, since the slave trade continued in some areas despite the patrols.", null, "uni")
  ];

  Q.britishconquest = [
    c("The British bombardment of Lagos, which removed Kosoko, took place in", "1851", "1861", "1897", "1903", "The 1851 bombardment removed Kosoko and restored Akitoye.", "Do not confuse 1851 with 1861, the year of formal annexation."),
    c("Lagos was formally annexed as a British colony in", "1861", "1851", "1897", "1914", "Oba Docemo signed a treaty of cession in 1861, formally making Lagos a colony.", null,
      [["The Treaty of Cession for Lagos was signed in", "1861", "1851", "1906", "1914", "Docemo signed the treaty in 1861."]]),
    c("The Benin expedition that destroyed Benin's independence took place in", "1897", "1861", "1914", "1929", "British forces destroyed the kingdom's independence in the 1897 expedition.", "Do not mix 1897 with the later amalgamation of 1914."),
    c("The Sokoto Caliphate's conquest was completed in 1903 with the defeat of", "Attahiru at Burmi", "Ewuare at Benin", "Afonja at Ilorin", "Ojukwu at Biafra", "Lugard's forces defeated the Sultan Attahiru at Burmi in 1903.", null),
    st("What pushed Britain from informal influence toward full conquest from the 1880s? I. Rivalry with other European powers in the scramble for Africa. II. A wish to secure trade routes and raw materials. III. A sudden end of all African resistance.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false, since resistance such as Benin's and Sokoto's continued until they were defeated.", null, "uni")
  ];

  Q.colonialeconomy = [
    c("Direct taxation under colonial rule mainly forced many people into", "wage labour or cash crop farming", "full self sufficiency", "the civil service only", "the Royal Niger Company", "Since tax had to be paid in cash, many were pushed into wage labour or growing cash crops to raise money.", null),
    c("Colonial railways in Nigeria were built mainly to", "move cash crops and minerals to the coast for export", "connect every village for its own sake", "support local manufacturing", "train the army", "Railways were designed to move export goods from producing areas to the ports.", "This was an export focused system, not one built for general local benefit."),
    c("Mining of tin on the Jos Plateau and coal at Enugu mainly served to", "supply raw materials for British industry", "build local Nigerian factories", "fund the Aba Women's Riot", "support the Sokoto Caliphate", "Colonial mining was aimed at supplying raw materials needed by industry in Britain.", null),
    st("Which of these describe colonial banking in Nigeria? I. The Bank of British West Africa mainly served European firms. II. African owned businesses received strong banking support. III. Banking mainly served the colonial government and traders.", ["I and III only", "I and II only", "II and III only", "I, II and III"], 0, "Statement II is false, since African businesses received little banking support under colonial rule.", null, "uni")
  ];

  Q.socialdevelopment = [
    c("Western education in colonial Nigeria was mainly spread by", "Christian missions", "the Royal Niger Company", "the Sokoto Caliphate", "Native Authorities alone", "Christian missions led the building of schools alongside their churches.", null),
    c("Western education spread unevenly between north and south mainly because", "missionary activity was restricted in the north to protect Islamic institutions", "the north rejected all forms of schooling", "the south had no churches", "the north had more missionaries than the south", "Colonial policy limited missionary and school expansion in the north, so schools grew faster in the south.", null),
    c("Improvement unions in colonial towns were mainly", "home town or ethnic associations supporting their members", "branches of the colonial civil service", "military regiments", "religious orders only", "Improvement unions supported members, funded scholarships and promoted home area development.", "These were voluntary associations, not formal colonial institutions."),
    st("Which of these were effects of urbanization under colonial rule? I. Growth of towns such as Lagos and Port Harcourt. II. Mixing of different ethnic groups in new urban settings. III. Immediate disappearance of rural communities.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false, since rural communities continued to exist alongside the growth of towns.", null, "uni")
  ];

  Q.firstrepublic = [
    c("The 1962 census was cancelled mainly because", "regions disputed its figures", "Britain refused to recognise independence", "the military seized power", "the figures favoured no region", "The 1962 census was cancelled after regions disputed its figures, since population affected representation and revenue.", null),
    c("Nigeria became a republic, with Azikiwe as the first President, in", "1963", "1960", "1966", "1979", "Nigeria adopted a republican constitution in 1963, with Nnamdi Azikiwe as President.", "Do not confuse 1963 with 1960, the year of independence."),
    c("The Action Group crisis of the early 1960s was mainly a split between", "Obafemi Awolowo and Samuel Akintola", "Azikiwe and Balewa", "Gowon and Ironsi", "Bello and Attahiru", "The Action Group split into rival factions led by Awolowo and Akintola.", null),
    c("The first military coup in Nigeria took place on", "15 January 1966", "1 October 1960", "1 January 1914", "29 May 1999", "The coup of 15 January 1966 killed the Prime Minister and some regional leaders.", "Do not confuse this with the July 1966 counter coup."),
    st("What followed the January 1966 coup? I. General Ironsi became head of state. II. His unification decree provoked a counter coup. III. Nigeria immediately became a republic.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false, since Nigeria had already become a republic in 1963, before these events.", null, "uni")
  ];

  Q.civilwar = [
    c("The Republic of Biafra was declared by", "Odumegwu Ojukwu", "Yakubu Gowon", "Johnson Aguiyi-Ironsi", "Obafemi Awolowo", "Ojukwu, the eastern military governor, declared Biafra's secession on 30 May 1967.", null),
    c("The Nigerian Civil War ended in", "January 1970", "May 1967", "July 1966", "January 1966", "The war ended in January 1970 with Biafra's surrender.", "Do not confuse the end of the war with the 1967 declaration of secession."),
    c("Gowon's policy at the end of the civil war was known as", "no victor, no vanquished", "unification decree", "war against indiscipline", "structural adjustment", "Gowon declared a policy of no victor, no vanquished at the war's end.", null),
    st("What were remote causes of the Nigerian Civil War? I. Long standing regional and ethnic tensions. II. Pogroms against easterners after the 1966 coups. III. The 1990 release of Nelson Mandela.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false and unrelated; it concerns South Africa decades later.", null, "uni")
  ];

  Q.gowonmurtala = [
    c("Yakubu Gowon's government created how many states in 1967?", "Twelve", "Six", "Nineteen", "Thirty six", "Gowon's government created twelve states in 1967, reducing the power of the old regions.", null),
    c("Murtala Mohammed was assassinated in", "February 1976", "July 1975", "January 1966", "October 1979", "Murtala was killed in a failed coup attempt in February 1976, after about six months in office.", "Do not confuse this with the July 1975 coup that brought him to power."),
    c("Who completed the transition to civilian rule after Murtala's assassination?", "Olusegun Obasanjo", "Yakubu Gowon", "Shehu Shagari", "Ibrahim Babangida", "Obasanjo, Murtala's deputy, continued the programme and handed over to Shagari in 1979.", null),
    st("What led to Gowon's overthrow in July 1975? I. Failure to hand over power as promised. II. Accusations of corruption and indiscipline. III. Defeat in the civil war.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. Gowon's government had won the civil war in 1970, years before his 1975 overthrow.", null, "uni")
  ];

  Q.secondrepublic = [
    c("The Second Republic began on 1 October 1979 under", "Shehu Shagari", "Olusegun Obasanjo", "Murtala Mohammed", "Muhammadu Buhari", "Shagari of the NPN was sworn in as President, beginning the Second Republic.", null),
    c("The Second Republic introduced which system of government?", "An executive presidency", "A parliamentary system", "Military rule", "A one party state", "The Second Republic replaced the parliamentary First Republic with an executive presidency.", "Do not confuse this with the parliamentary system of the First Republic."),
    c("The Second Republic was ended by a military coup on", "31 December 1983", "1 October 1979", "15 January 1966", "29 May 1999", "Muhammadu Buhari's military takeover on 31 December 1983 ended the Second Republic.", null),
    st("What challenges faced the Second Republic? I. Allegations of corruption. II. Declining oil prices. III. A long and peaceful single term with no disputes.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. The 1983 elections were marked by serious irregularities and violence.", null, "uni")
  ];

  Q.buharitoabacha = [
    c("Muhammadu Buhari's regime (1983-1985) is remembered for the", "War Against Indiscipline", "Structural Adjustment Programme", "annulment of the 12 June election", "Truth and Reconciliation Commission", "Buhari's government ran the War Against Indiscipline and pursued strict economic measures.", "The Structural Adjustment Programme belongs to Babangida, not Buhari."),
    c("The 12 June 1993 presidential election, believed won by Moshood Abiola, was annulled by", "Ibrahim Babangida", "Muhammadu Buhari", "Sani Abacha", "Ernest Shonekan", "Babangida annulled the election, triggering a major political crisis.", null),
    c("The Interim National Government of 1993 was headed by", "Ernest Shonekan", "Ibrahim Babangida", "Sani Abacha", "Muhammadu Buhari", "Shonekan headed the brief Interim National Government after Babangida stepped aside.", null),
    c("Sani Abacha's regime ended with his", "sudden death in June 1998", "resignation in 1993", "defeat in an election", "overthrow in a coup", "Abacha's rule ended with his sudden death in June 1998.", "He was not overthrown; his death itself ended the regime."),
    st("Which of these happened under the Abacha regime? I. Detention of Moshood Abiola. II. Execution of Ken Saro-Wiwa and others in 1995. III. The 12 June election was annulled under Abacha.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. The 12 June 1993 election was annulled by Babangida, before Abacha came to power.", null, "uni")
  ];

  Q.fourthrepublic = [
    c("Abdulsalami Abubakar took over as head of state after", "the sudden death of Sani Abacha in June 1998", "the overthrow of Babangida", "the 1983 coup", "the 1966 coup", "Abdulsalami took over following Abacha's sudden death in June 1998.", null),
    c("Moshood Abiola died", "in detention in July 1998", "as President in 1999", "at the Battle of Adwa", "during the civil war", "Abiola died in detention in July 1998, before his release could be completed.", null),
    c("Olusegun Obasanjo was sworn in as President of the Fourth Republic on", "29 May 1999", "1 October 1979", "1 October 1960", "31 December 1983", "Obasanjo was sworn in on 29 May 1999, beginning the Fourth Republic.", "Do not confuse this with 1979, when he first handed over power as a military head of state."),
    st("What made the Abdulsalami Abubakar transition different from Babangida's? I. It was swift. II. It was completed successfully. III. It was disrupted by an annulled election.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false and describes Babangida's transition, not Abdulsalami's, which was completed.", null, "uni")
  ];

  Q.nigeriainternational = [
    c("ECOWAS was founded in", "1975", "1963", "1971", "1960", "The Economic Community of West African States was founded in 1975, with Nigeria playing a leading role.", null),
    c("Nigeria was a founding member of the OAU in", "1963", "1975", "2002", "1971", "Nigeria helped found the Organisation of African Unity in 1963.", "The OAU became the African Union in 2002, a separate date."),
    c("Nigeria joined OPEC in", "1971", "1960", "1963", "1998", "Nigeria joined OPEC in 1971, reflecting its status as a major oil producer.", null),
    c("Nigeria was suspended from the Commonwealth between 1995 and 1999 mainly over", "human rights concerns under the Abacha regime", "its membership of OPEC", "the civil war", "the 1914 amalgamation", "Nigeria's suspension followed human rights concerns under Abacha, including the execution of Ken Saro-Wiwa.", null, null, "uni")
  ];

  Q.islamicreform = [
    c("Seku Ahmadu's jihad in the Macina region was centred at", "Hamdallahi", "Sokoto", "Segu", "Kankan", "Seku Ahmadu established the Macina Caliphate with its capital at Hamdallahi.", null),
    c("Al-Hajj Umar Tal built the", "Tukulor Empire", "Sokoto Caliphate", "Mandinka Empire", "Macina Caliphate", "Al-Hajj Umar, linked to the Tijaniyya brotherhood, built the Tukulor Empire.", "Do not confuse this with Samori Toure's Mandinka Empire."),
    c("Samori Toure was eventually captured by the French in", "1898", "1804", "1884", "1960", "Samori resisted French expansion for years before his capture in 1898.", null),
    st("What connects the jihads of Usman dan Fodio, Seku Ahmadu and Al-Hajj Umar? I. All aimed to purify Islamic practice. II. All built states under Islamic law. III. All were directly led by the same single person.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false, since each movement was led independently by a different leader.", null, "uni")
  ];

  Q.sierraleoneliberia = [
    c("Sierra Leone became a British Crown colony from", "1808", "1787", "1822", "1847", "Sierra Leone became a British Crown colony from 1808, after earlier settlement from 1787.", null),
    c("Liberia declared independence, becoming Africa's first modern republic, in", "1847", "1808", "1787", "1822", "Liberia, founded in 1822, declared independence in 1847.", "Do not confuse 1822, its founding, with 1847, its independence."),
    c("Samuel Ajayi Crowther is remembered as", "a freed Yoruba slave who became the first African Anglican bishop", "the founder of Liberia", "a Zulu military leader", "a leader of the Sokoto jihad", "Crowther, a freed Yoruba slave, became the first African bishop of the Anglican church.", null),
    st("What role did Sierra Leone play in spreading Christianity in West Africa? I. It served as a base for missionaries like Crowther. II. Freetown gave freed slaves education and Christian teaching. III. Sierra Leone was founded for freed African Americans.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. Sierra Leone was founded for Africans freed from the slave trade, not for freed African Americans, who settled Liberia instead.", null, "uni")
  ];

  Q.egyptmohammedali = [
    c("Mohammed Ali rose to power in Egypt in the early nineteenth century, promoting especially", "cotton cultivation for export", "palm oil production", "the Sokoto jihad", "the Mfecane", "Mohammed Ali's reforms included major changes to agriculture, promoting cotton cultivation for export.", null),
    c("Khedive Ismail supported the completion of the", "Suez Canal", "Berlin Conference", "Royal Niger Company charter", "West African Squadron", "Ismail supported the completion of the Suez Canal in 1869, financed through heavy foreign borrowing.", null),
    c("Egypt sold its shares in the Suez Canal Company to Britain in", "1875", "1869", "1882", "1840", "Due to mounting debt, Egypt sold its canal shares to Britain in 1875.", "Do not confuse 1875 with 1869, the year the canal was completed."),
    c("Britain occupied Egypt militarily in", "1882", "1875", "1840", "1869", "Britain occupied Egypt in 1882, following financial crisis and the Urabi revolt.", null, null, "uni")
  ];

  Q.ethiopia = [
    c("Theodore II was crowned emperor of Ethiopia in", "1855", "1889", "1896", "1868", "Theodore II was crowned in 1855 and worked to unify Ethiopia under central control.", null),
    c("Menelik II became emperor of Ethiopia in", "1889", "1855", "1868", "1896", "Menelik II became emperor in 1889 and continued strengthening the Ethiopian state.", null),
    c("At the Battle of Adwa in 1896, Ethiopian forces defeated", "Italy", "Britain", "France", "Portugal", "Ethiopian forces under Menelik II decisively defeated Italy at Adwa in 1896.", "Do not confuse Italy's defeat with other European powers in Africa."),
    st("Why is the Battle of Adwa historically significant? I. It forced Italy to recognise Ethiopian independence. II. It made Ethiopia one of the few African states to resist colonisation. III. It ended the Era of the Princes.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. The Era of the Princes ended earlier, before Theodore II's reign, not because of Adwa.", null, "uni")
  ];

  Q.mfecanetrek = [
    c("Shaka built the Zulu kingdom into a powerful state using", "the short stabbing spear and disciplined regiments", "firearms bought from the Portuguese", "an alliance with the Boers", "Islamic law", "Shaka's military innovations included the short stabbing spear and tightly disciplined impis.", null),
    c("The Mfecane was a period of", "widespread upheaval, warfare and migration in southern Africa", "peaceful trade expansion", "Islamic reform in West Africa", "Egyptian modernisation", "The Mfecane caused major population displacement and the formation of new states like the Sotho kingdom.", null),
    c("The Great Trek was driven mainly by Boer dissatisfaction with", "British rule, including the abolition of slavery in 1833", "Zulu military expansion alone", "French colonial policy", "Egyptian taxation", "Boers grew unhappy with British land and labour policies, including the 1833 abolition of slavery, leading to the Trek.", "The Mfecane was driven by Zulu expansion; the Great Trek was a separate, Boer-led movement."),
    st("What resulted from the Great Trek? I. Boers founded new republics like the Orange Free State and the Transvaal. II. Further conflict with African communities over land. III. Immediate end of all frontier wars.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false, since Boer expansion brought further conflict rather than ending frontier wars.", null, "uni")
  ];

  Q.newimperialism = [
    c("The Berlin Conference, which set rules for European claims to African territory, was held in", "1884 to 1885", "1896", "1898", "1914", "The Berlin Conference of 1884 to 1885 agreed rules including the principle of effective occupation.", null),
    c("The principle of effective occupation, agreed at Berlin, required a European power to", "show real, practical control over a claimed territory", "gain approval from African rulers", "wait fifty years before claiming territory", "share territory equally with rivals", "A power had to demonstrate actual control for its claim to be recognised by other European powers.", null),
    c("Which African state successfully resisted European occupation during the scramble for Africa?", "Ethiopia", "Benin", "Sokoto Caliphate", "Egypt", "Ethiopia, defeating Italy at Adwa in 1896, was the clearest example of successful resistance.", "Benin, Sokoto and Egypt were all eventually brought under European control."),
    st("Who attended the Berlin Conference of 1884 to 1885? I. Major European powers such as Britain, France and Germany. II. African representatives from the territories being discussed. III. Representatives sent to agree rules for recognising claims.", ["I and III only", "I and II only", "II and III only", "I, II and III"], 0, "Statement II is false. No African representatives attended, even though the conference shaped the continent's future borders.", null, "uni")
  ];

  Q.colonialpatterns = [
    c("The British colonial method of ruling through existing traditional rulers was called", "indirect rule", "assimilation", "direct rule", "effective occupation", "Indirect rule, governing through existing traditional rulers, was the British approach where suitable.", "Assimilation was the French approach, not the British one."),
    c("The French colonial policy that aimed to make subjects culturally French was called", "assimilation", "indirect rule", "effective occupation", "the Mfecane", "French policy favoured assimilation and direct, centralised administration.", null),
    c("Which colonial power held onto its African colonies until the mid 1970s?", "Portugal", "Britain", "Germany", "Belgium", "Portugal resisted granting independence to colonies such as Angola and Mozambique until the mid 1970s.", "Germany lost its colonies much earlier, after the First World War."),
    st("Which of these describes Belgian rule in the Congo? I. It was notoriously exploitative. II. It focused heavily on resource extraction. III. It was based on the British model of indirect rule.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. Belgian rule was distinct from British indirect rule and was especially harsh.", null, "uni")
  ];

  Q.decolonization = [
    c("Which factor from the two World Wars encouraged African nationalism?", "African soldiers returned with new political awareness", "Colonial economies became stronger than ever", "European powers gained more prestige", "Colonial taxation ended completely", "Soldiers who served in the wars returned with new political awareness and organisational experience.", null),
    c("In Algeria and Kenya, independence was mainly achieved through", "prolonged armed struggle", "peaceful constitutional conferences alone", "a single election", "the Berlin Conference", "Colonial powers were especially reluctant to grant independence in these territories, leading to armed struggle.", "Much of British West Africa instead used constitutional negotiation."),
    st("What contributed to African discontent with colonial rule? I. Forced labour and heavy taxation. II. Racial discrimination. III. Full political participation for Africans.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. Africans had limited, not full, political participation under colonial rule, which itself fuelled discontent.", null, "uni")
  ];

  Q.apartheid = [
    c("Apartheid was formally introduced after the National Party won the South African election in", "1948", "1960", "1990", "1994", "The National Party's 1948 election victory formally introduced apartheid.", null),
    c("The Sharpeville massacre, a turning point toward more active resistance, occurred in", "1960", "1948", "1990", "1994", "The Sharpeville massacre of 1960 marked a shift toward more active, sometimes armed, resistance.", null),
    c("Nelson Mandela was released from prison in", "1990", "1948", "1960", "1994", "Mandela was released in 1990, as apartheid began to be dismantled.", "Do not confuse his release in 1990 with his becoming President in 1994."),
    c("South Africa held its first fully democratic elections in", "1994", "1990", "1960", "1948", "The 1994 elections, won by Mandela, marked the end of apartheid rule.", null),
    st("Which laws enforced apartheid? I. The Population Registration Act. II. The Group Areas Act. III. Universal suffrage for all races.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. Apartheid denied universal suffrage to the black majority rather than granting it.", null, "uni")
  ];

  Q.nationbuilding = [
    c("Colonial era borders contributed to later problems mainly by", "being drawn without regard to ethnic and historical boundaries", "uniting all African peoples perfectly", "ending all inter-state rivalry", "matching every ethnic group exactly", "Borders split related groups or joined rival groups within one country, feeding later disputes.", null),
    c("Boko Haram's activities in the Lake Chad region are an example of", "terrorism threatening regional security", "a colonial era policy", "a nineteenth century jihad", "a Commonwealth initiative", "Boko Haram represents a modern security threat in the Lake Chad region.", "Do not confuse this modern group with the earlier nineteenth century jihads."),
    st("What does neo-colonialism describe? I. Continued outside economic influence after independence. II. Direct colonial rule continuing unchanged. III. Influence through control of trade and finance.", ["I and III only", "I and II only", "II and III only", "I, II and III"], 0, "Statement II is false. Neo-colonialism refers to influence after formal independence, not a continuation of direct colonial rule.", null, "uni")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["history"] = Q;
})();
