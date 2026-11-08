// Courses and their JAMB UTME subject combinations.
//
// Every candidate writes Use of English plus three other subjects, so English is added by the app.
// `fixed` lists the subjects that are compulsory for the course.
// `pick` lists groups where the candidate chooses `n` subjects from the `from` list.
//
// Source: 2026 combinations published by BusinessDay (a news site, not JAMB). Combinations can change,
// so the app tells students to confirm with the official JAMB brochure before registering.

var SW_SUBJECT_GROUPS = {
  socialArts: ["economics", "government", "history", "geography", "literature", "crk", "irk", "french"],
  arts: ["literature", "history", "crk", "irk", "french", "fine-art"],
  any: ["mathematics", "physics", "chemistry", "biology", "economics", "government", "history", "geography", "literature", "agriculture", "crk", "irk", "french", "fine-art", "commerce", "accounting"]
};

var SW_COURSES = [
  // Health and medical sciences
  { id: "medicine-and-surgery", name: "Medicine and Surgery", group: "Health sciences", fixed: ["biology", "physics", "chemistry"], pick: [] },
  { id: "nursing", name: "Nursing", group: "Health sciences", fixed: ["physics", "biology", "chemistry"], pick: [] },
  { id: "pharmacy", name: "Pharmacy", group: "Health sciences", fixed: ["biology", "physics", "chemistry"], pick: [] },
  { id: "biochemistry", name: "Biochemistry", group: "Health sciences", fixed: ["biology", "physics", "chemistry"], pick: [] },
  { id: "nutrition-and-dietetics", name: "Nutrition and Dietetics", group: "Health sciences", fixed: ["biology", "chemistry"], pick: [{ n: 1, from: ["physics", "agriculture", "mathematics"] }] },
  { id: "human-kinetics", name: "Human Kinetics and Health Education", group: "Health sciences", fixed: ["biology"], pick: [{ n: 2, from: ["chemistry", "physics", "mathematics"] }] },

  // Engineering and technology
  { id: "civil-engineering", name: "Civil Engineering", group: "Engineering and technology", fixed: ["mathematics", "physics", "chemistry"], pick: [] },
  { id: "electrical-engineering", name: "Electrical and Electronics Engineering", group: "Engineering and technology", fixed: ["mathematics", "physics", "chemistry"], pick: [] },
  { id: "mechanical-engineering", name: "Mechanical Engineering", group: "Engineering and technology", fixed: ["mathematics", "physics", "chemistry"], pick: [] },
  { id: "agricultural-engineering", name: "Agricultural Engineering", group: "Engineering and technology", fixed: ["mathematics", "physics", "chemistry"], pick: [] },
  { id: "computer-science", name: "Computer Science", group: "Engineering and technology", fixed: ["mathematics", "physics"], pick: [{ n: 1, from: ["biology", "chemistry", "agriculture", "economics", "geography"] }] },
  { id: "food-science", name: "Food Science and Technology", group: "Engineering and technology", fixed: ["chemistry", "biology"], pick: [{ n: 1, from: ["physics", "mathematics", "agriculture"] }] },

  // Environmental and applied sciences
  { id: "architecture", name: "Architecture", group: "Environmental sciences", fixed: ["physics", "mathematics"], pick: [{ n: 1, from: ["chemistry", "geography", "fine-art", "biology", "economics"] }] },
  { id: "estate-management", name: "Estate Management", group: "Environmental sciences", fixed: ["mathematics"], pick: [{ n: 2, from: ["economics", "chemistry", "physics", "biology", "geography"] }] },
  { id: "urban-planning", name: "Urban and Regional Planning", group: "Environmental sciences", fixed: ["mathematics", "geography"], pick: [{ n: 1, from: ["economics", "physics", "chemistry"] }] },
  { id: "surveying", name: "Surveying and Geoinformatics", group: "Environmental sciences", fixed: ["mathematics", "physics"], pick: [{ n: 1, from: ["chemistry", "geography", "biology", "economics"] }] },
  { id: "quantity-surveying", name: "Quantity Surveying", group: "Environmental sciences", fixed: ["mathematics", "physics"], pick: [{ n: 1, from: ["chemistry", "economics", "geography", "biology"] }] },
  { id: "geography-regional-planning", name: "Geography and Regional Planning", group: "Environmental sciences", fixed: ["geography"], pick: [{ n: 2, from: ["mathematics", "economics", "government"] }] },
  { id: "geology", name: "Geology", group: "Environmental sciences", fixed: ["geography", "mathematics"], pick: [{ n: 1, from: ["physics", "chemistry", "biology"] }] },
  { id: "environmental-management", name: "Environmental Management and Toxicology", group: "Environmental sciences", fixed: ["biology", "chemistry"], pick: [{ n: 1, from: ["physics", "mathematics", "geography"] }] },
  { id: "fisheries", name: "Fisheries and Aquaculture", group: "Environmental sciences", fixed: ["biology", "chemistry"], pick: [{ n: 1, from: ["physics", "agriculture", "geography"] }] },
  { id: "forestry", name: "Forestry and Wildlife Management", group: "Environmental sciences", fixed: ["biology", "chemistry"], pick: [{ n: 1, from: ["mathematics", "physics", "agriculture"] }] },
  { id: "home-economics", name: "Home Economics", group: "Environmental sciences", fixed: ["chemistry", "biology"], pick: [{ n: 1, from: ["agriculture", "economics", "mathematics"] }] },

  // Business and social sciences
  { id: "accounting", name: "Accounting", group: "Business and social sciences", fixed: ["mathematics", "economics"], pick: [{ n: 1, from: ["government", "history", "geography", "literature", "french", "crk", "irk"] }] },
  { id: "economics", name: "Economics", group: "Business and social sciences", fixed: ["mathematics", "economics"], pick: [{ n: 1, from: ["government", "history", "geography", "literature", "french", "crk", "irk"] }] },
  { id: "business-administration", name: "Business Administration", group: "Business and social sciences", fixed: ["mathematics", "economics"], pick: [{ n: 1, from: ["government", "history", "geography", "literature", "french", "crk", "irk"] }] },
  { id: "hospitality-tourism", name: "Hospitality and Tourism Management", group: "Business and social sciences", fixed: ["mathematics", "economics"], pick: [{ n: 1, from: ["government", "geography", "biology"] }] },
  { id: "political-science", name: "Political Science", group: "Business and social sciences", fixed: [], pick: [{ n: 1, from: ["government", "history"] }, { n: 2, from: ["economics", "geography", "literature"] }] },
  { id: "sociology", name: "Sociology", group: "Business and social sciences", fixed: [], pick: [{ n: 3, from: SW_SUBJECT_GROUPS.socialArts }] },
  { id: "sociology-anthropology", name: "Sociology and Anthropology", group: "Business and social sciences", fixed: [], pick: [{ n: 3, from: SW_SUBJECT_GROUPS.socialArts }] },
  { id: "psychology", name: "Psychology", group: "Business and social sciences", fixed: [], pick: [{ n: 3, from: SW_SUBJECT_GROUPS.socialArts }] },

  // Law, media and the arts
  { id: "law", name: "Law", group: "Law, media and arts", fixed: ["literature"], pick: [{ n: 2, from: ["economics", "government", "history"] }] },
  { id: "mass-communication", name: "Mass Communication", group: "Law, media and arts", fixed: ["literature"], pick: [{ n: 2, from: ["economics", "government", "history"] }] },
  { id: "english-literary-studies", name: "English and Literary Studies", group: "Law, media and arts", fixed: ["literature"], pick: [{ n: 2, from: ["crk", "irk", "government", "history", "economics"] }] },
  { id: "history-international-studies", name: "History and International Studies", group: "Law, media and arts", fixed: [], pick: [{ n: 1, from: ["history", "government"] }, { n: 2, from: SW_SUBJECT_GROUPS.socialArts }] },
  { id: "philosophy", name: "Philosophy", group: "Law, media and arts", fixed: [], pick: [{ n: 3, from: SW_SUBJECT_GROUPS.any }] },
  { id: "religious-studies", name: "Religious Studies", group: "Law, media and arts", fixed: [], pick: [{ n: 1, from: ["crk", "irk"] }, { n: 2, from: SW_SUBJECT_GROUPS.any }] },
  { id: "linguistics", name: "Linguistics", group: "Law, media and arts", fixed: [], pick: [{ n: 3, from: SW_SUBJECT_GROUPS.socialArts }] },
  { id: "theatre-arts", name: "Theatre Arts", group: "Law, media and arts", fixed: ["literature"], pick: [{ n: 2, from: SW_SUBJECT_GROUPS.any }] },
  { id: "music", name: "Music", group: "Law, media and arts", fixed: [], pick: [{ n: 3, from: SW_SUBJECT_GROUPS.arts }] },
  { id: "fine-applied-arts", name: "Fine and Applied Arts", group: "Law, media and arts", fixed: ["fine-art"], pick: [{ n: 2, from: ["history", "chemistry", "geography", "economics", "mathematics"] }] },
  { id: "french", name: "French", group: "Law, media and arts", fixed: ["french"], pick: [{ n: 2, from: SW_SUBJECT_GROUPS.socialArts }] },

  // Education
  { id: "education-biology", name: "Education and Biology", group: "Education", fixed: ["biology", "chemistry"], pick: [{ n: 1, from: ["physics", "mathematics"] }] },
  { id: "education-chemistry", name: "Education and Chemistry", group: "Education", fixed: ["chemistry", "biology"], pick: [{ n: 1, from: ["physics", "mathematics"] }] },
  { id: "education-physics", name: "Education and Physics", group: "Education", fixed: ["physics"], pick: [{ n: 1, from: ["mathematics", "chemistry"] }, { n: 1, from: ["biology", "agriculture"] }] },
  { id: "education-mathematics", name: "Education and Mathematics", group: "Education", fixed: ["mathematics"], pick: [{ n: 2, from: ["physics", "chemistry", "economics"] }] },
  { id: "education-english", name: "Education and English Language", group: "Education", fixed: ["literature"], pick: [{ n: 2, from: ["government", "history", "crk", "irk"] }] },
  { id: "education-economics", name: "Education and Economics", group: "Education", fixed: ["economics"], pick: [{ n: 2, from: ["mathematics", "government", "history", "geography"] }] },
  { id: "education-government", name: "Education and Government", group: "Education", fixed: ["government"], pick: [{ n: 2, from: ["economics", "history", "literature"] }] },
  { id: "education-political-science", name: "Education and Political Science", group: "Education", fixed: ["government"], pick: [{ n: 2, from: ["economics", "history", "literature"] }] }
];
