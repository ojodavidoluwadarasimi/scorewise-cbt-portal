// Agricultural Science content: soil, crop production, livestock, farm tools and machines, agricultural economics.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["agriculture"] = {
  topics: [
    {
      id: "soil",
      title: "Soil and its management",
      summary: "How soil forms, its layers, texture, water and acidity, and how farmers protect and feed it.",
      lesson: [
        { h: "How soil forms and what it holds" },
        { p: "Soil forms when rock is broken down by weathering and mixed with rotting plant and animal matter. The broken rock is the parent material. The dark, rotted organic matter is humus, which holds water and plant food and helps the soil crumb together. A good agricultural soil is about half solid matter and half pore space, and the pores hold air and water." },
        { p: "A cut through the ground is a soil profile. The top layer, called the A horizon or topsoil, is rich in humus and roots. Below it is the B horizon or subsoil, where clay and minerals washed down from above collect. Under that is the C horizon, which is weathered parent rock, and below that is solid bedrock." },
        { h: "Texture and structure" },
        { p: "Texture depends on the sizes of the particles: sand is the coarsest, silt is in the middle and clay is the finest. Sandy soil drains fast but holds little water and few nutrients. Clay soil holds water and nutrients but drains badly and can become waterlogged. Loam is a mixture of the three and is best for most crops." },
        { table: { head: ["Soil", "Drainage", "Water holding", "Notes"], rows: [["Sandy", "Very fast", "Low", "Easy to till, loses nutrients by leaching"], ["Clayey", "Slow", "High", "Sticky when wet, hard when dry"], ["Loamy", "Moderate", "Moderate to good", "Best for most crops"]] } },
        { h: "Acidity, fertility and erosion" },
        { p: "Soil pH measures acidity. A pH below 7 is acidic and above 7 is alkaline. Most crops prefer a pH between 6 and 7. Farmers raise the pH of an acid soil by adding lime. Fertility is kept up by manure, compost, mulching, crop rotation, cover crops and fertiliser. Fertiliser labels such as NPK 15 15 15 show the percentage of nitrogen, phosphorus and potassium." },
        { p: "Erosion is the removal of topsoil by running water or wind. It begins as sheet erosion, where a thin layer is washed away evenly, then rill erosion with small channels, then gully erosion with deep channels. Control methods include contour ploughing, terracing, strip cropping, planting cover crops and keeping the land under mulch." },
        { example: { q: "A 50 kg bag of NPK 15 15 15 fertiliser is applied. How many kilograms of nitrogen does the bag contain?", steps: "The first number is the percentage of nitrogen, which is 15%. So the nitrogen is 15% of 50 kg, that is 15 ÷ 100 × 50 = 7.5 kg.", a: "7.5 kg of nitrogen." } },
        { tip: "Read soil questions by asking what changes: particle size, water, air or acidity. Each answer links to one of those four." }
      ],
      fastTips: [
        "Sand drains fast, clay holds water, loam is the balanced soil.",
        "Lime raises soil pH. Sulphur or acid forming fertilisers lower it.",
        "Sheet, rill, gully: the three stages of water erosion, from mild to severe."
      ],
      questions: []
    },
    {
      id: "crops",
      title: "Crop production",
      summary: "Propagation, planting distances, tillage systems, weeds and pests, and harvesting and yield.",
      lesson: [
        { h: "Propagation and planting" },
        { p: "Crops are grown from seeds or from vegetative parts. Maize, rice, beans and groundnut are grown from seed. Cassava is grown from stem cuttings, yam from tubers or sets, and plantain and banana from suckers. Vegetative propagation gives plants identical to the parent, while seeds can vary." },
        { p: "Plant population is the number of plants on a piece of land. It is controlled by spacing. If rows are 1 m apart and plants are 0.5 m apart within the row, each plant uses 0.5 square metres. One hectare is 10 000 square metres, so the population is 10 000 ÷ 0.5 = 20 000 plants per hectare." },
        { formula: ["Plants per hectare = 10 000 ÷ (row spacing × plant spacing), both in metres", "Yield per hectare = total harvest ÷ area in hectares", "Germination percentage = seeds germinated ÷ seeds planted × 100"] },
        { h: "Cropping systems" },
        { p: "In sole cropping one crop is grown alone. In mixed cropping two or more crops are grown together on the same land. Intercropping means growing them in rows between each other, such as maize and beans. Crop rotation means growing different crops on the same land in a planned order, which breaks pest cycles and spreads the demand for nutrients. Shifting cultivation and bush fallowing let the land rest and recover under natural vegetation." },
        { h: "Tillage, weeds and pests" },
        { p: "Primary tillage opens the land, for example by ploughing. Secondary tillage prepares the seedbed, for example by harrowing and ridging. Weeds compete with crops for light, water and nutrients, and they are controlled by hand weeding, hoeing, mulching, cover crops and herbicides. Pests such as stem borers, weevils and aphids are controlled by good timing, resistant varieties, crop rotation and approved pesticides used safely." },
        { table: { head: ["Crop", "Usual propagation", "Type"], rows: [["Maize", "Seed", "Cereal"], ["Cassava", "Stem cutting", "Root crop"], ["Yam", "Tuber or set", "Root crop"], ["Plantain", "Sucker", "Fruit crop"], ["Cocoa", "Seed or budding", "Cash crop"]] } },
        { example: { q: "A farmer plants maize on 2 hectares with rows 0.75 m apart and plants 0.4 m apart in the row. How many plants are on 1 hectare? Give a whole number below.", steps: "Area per plant = 0.75 × 0.4 = 0.3 square metres. Plants per hectare = 10 000 ÷ 0.3, which is about 33 333.", a: "About 33 333 plants per hectare." } },
        { tip: "In a spacing question, multiply the two distances first. Never divide 10 000 by one distance only." }
      ],
      fastTips: [
        "Plants per hectare is 10 000 divided by the area each plant takes.",
        "Cassava uses stem cuttings, yam uses sets, plantain uses suckers.",
        "Primary tillage opens the land. Secondary tillage prepares the seedbed."
      ],
      questions: []
    },
    {
      id: "livestock",
      title: "Livestock production and diseases",
      summary: "Classes of farm animals, feeding, gestation and incubation, and the diseases students must tell apart.",
      lesson: [
        { h: "Classes of livestock" },
        { p: "Ruminants such as cattle, sheep and goats chew the cud and have a stomach with four parts: the rumen, reticulum, omasum and abomasum. Non ruminants such as pigs and poultry have simple stomachs. Poultry includes chickens, ducks and turkeys. Layers are kept for eggs and broilers are kept for meat. A pullet comes into lay at around eighteen to twenty weeks." },
        { h: "Feeding and housing" },
        { p: "Animals need carbohydrates, proteins, fats, minerals, vitamins and water. Ruminants eat roughage such as pasture and hay, and are supplemented with concentrates. Poultry and pigs are fed on balanced compounded rations. Good housing gives shelter, ventilation, dry floors and easy cleaning." },
        { table: { head: ["Animal", "Gestation or incubation"], rows: [["Cattle", "About 280 days"], ["Goat and sheep", "About 150 days"], ["Pig", "About 114 days"], ["Rabbit", "About 31 days"], ["Chicken egg", "21 days"]] } },
        { h: "Common diseases" },
        { p: "Disease groups tell you the cause and the control. Viral diseases such as Newcastle disease, foot and mouth disease and fowl pox have no cure with antibiotics, so they are controlled by vaccination and good management. Bacterial diseases such as anthrax and brucellosis can be controlled by vaccination and treated with antibiotics. Coccidiosis and trypanosomiasis are caused by protozoa. Trypanosomiasis, called sleeping sickness in humans and nagana in cattle, is spread by the tsetse fly." },
        { table: { head: ["Disease", "Cause", "Main animal"], rows: [["Newcastle disease", "Virus", "Poultry"], ["Coccidiosis", "Protozoan", "Poultry"], ["Foot and mouth", "Virus", "Cattle, pigs"], ["Anthrax", "Bacterium", "Cattle, sheep"], ["Trypanosomiasis", "Protozoan", "Cattle"]] } },
        { example: { q: "A flock of 200 chicks eats 1 800 kg of feed and gains 900 kg in weight. What is the feed conversion ratio?", steps: "Feed conversion ratio = feed eaten ÷ weight gained = 1 800 ÷ 900 = 2.", a: "2, meaning 2 kg of feed for each kilogram of weight gained." } },
        { tip: "When a disease question names a virus, the answer is prevention by vaccination. Antibiotics do not kill viruses." }
      ],
      fastTips: [
        "Viral diseases are prevented by vaccination, not cured by antibiotics.",
        "Trypanosomiasis is spread by the tsetse fly and caused by a protozoan.",
        "A lower feed conversion ratio means the animal uses feed more efficiently."
      ],
      questions: []
    },
    {
      id: "tools",
      title: "Farm tools, machines and maintenance",
      summary: "Hand tools and their uses, tractors and implements, and how to care for them safely.",
      lesson: [
        { h: "Hand tools" },
        { p: "The cutlass is used for clearing bush and cutting stems. The hoe is used for weeding, making ridges and loosening soil. The spade and shovel lift and move soil, and the shovel is used more for loose materials such as sand and manure. The rake levels soil and gathers loose debris. The sickle cuts grain and grass, the secateurs prune branches, and the wheelbarrow carries loads." },
        { h: "Tractors and implements" },
        { p: "The tractor is the main source of farm power. Implements are attached to it. The plough is the main primary tillage tool, and the common kinds are the disc plough and the mouldboard plough. The harrow breaks lumps and levels the seedbed after ploughing. The ridger makes ridges, the planter or seed drill sows seed at an even depth and spacing, the sprayer applies chemicals and the combine harvester cuts, threshes and cleans grain in one pass." },
        { table: { head: ["Operation", "Tool or machine"], rows: [["Primary tillage", "Plough"], ["Secondary tillage", "Harrow"], ["Planting", "Planter or seed drill"], ["Harvesting grain", "Combine harvester"], ["Pruning", "Secateurs"]] } },
        { h: "Care and safety" },
        { p: "Daily and regular care keeps machines working and safe. Clean tools after use, sharpen blades, oil moving parts, grease bearings, check the oil, water and fuel levels and store implements under cover. Rust is prevented by drying and oiling metal parts. Safety rules include wearing protective clothing, keeping guards on moving parts, never refuelling a hot engine, keeping children away and storing chemicals in labelled containers." },
        { example: { q: "A tractor ploughs 0.8 hectares in one hour. How many hours does it need to plough a 14 hectare farm?", steps: "Time = area ÷ rate = 14 ÷ 0.8 = 17.5 hours.", a: "17.5 hours." } },
        { tip: "For tools, ask what the job is: cutting, digging, levelling or carrying. The job usually points to one tool." }
      ],
      fastTips: [
        "Plough first, harrow second, then ridge or plant.",
        "Oil moving parts and clean blades after use to prevent rust and wear.",
        "A rake levels. A hoe loosens. A spade lifts soil."
      ],
      questions: []
    },
    {
      id: "economics",
      title: "Agricultural economics and cooperatives",
      summary: "Farm records, costs and margins, land tenure, credit, extension and cooperative societies.",
      lesson: [
        { h: "Costs, revenue and profit" },
        { p: "Agricultural economics applies economic ideas to farming. A farm has fixed costs that do not change with output, such as rent, tax and the cost of buildings, and variable costs that change with output, such as seed, fertiliser, feed and wages for casual labour. Total revenue is the quantity sold multiplied by the price. Gross margin is total revenue minus total variable cost. Net farm income or profit is gross margin minus fixed costs." },
        { formula: ["Gross margin = total revenue " + "−" + " total variable cost", "Net farm income = gross margin " + "−" + " fixed cost", "Straight line depreciation = (cost " + "−" + " scrap value) ÷ useful life in years"] },
        { h: "Land, labour, capital and management" },
        { p: "The four factors of production on a farm are land, labour, capital and management. Land is acquired by inheritance, purchase, lease, gift or pledging. In many parts of Nigeria the Land Use Act of 1978 vests land in the state governor in trust for the people. Farm credit comes from commercial banks, the Bank of Agriculture, cooperative societies and personal savings." },
        { h: "Cooperative societies" },
        { p: "A cooperative society is a group of people who voluntarily combine their resources for the benefit of all members. The principle is one member, one vote, no matter how many shares each person holds. Types include the thrift and credit society, the marketing society, the consumer society and the multipurpose society. Cooperatives help farmers to buy inputs in bulk, to get credit and to sell produce at better prices." },
        { h: "Extension and records" },
        { p: "Agricultural extension officers carry research results and advice from institutions to farmers. Farm records such as the inventory, the cash book and the production record show whether the farm is making money, and they help in getting loans." },
        { example: { q: "A farmer sells 400 bags of maize at ₦25 000 per bag. Variable costs are ₦6 000 000 and fixed costs are ₦1 500 000. Find the gross margin and the net farm income.", steps: "Total revenue = 400 × 25 000 = ₦10 000 000. Gross margin = 10 000 000 − 6 000 000 = ₦4 000 000. Net farm income = 4 000 000 − 1 500 000 = ₦2 500 000.", a: "Gross margin ₦4 000 000 and net farm income ₦2 500 000." } },
        { tip: "Gross margin deducts only variable costs. Fixed costs come off after that, so net income is always smaller." }
      ],
      fastTips: [
        "Gross margin comes before fixed costs. Net income comes after them.",
        "In a cooperative every member has one vote.",
        "Depreciation subtracts scrap value before dividing by life."
      ],
      questions: []
    }
  ]
};
