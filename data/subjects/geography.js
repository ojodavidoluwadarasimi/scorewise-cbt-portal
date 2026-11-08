// Geography content: maps and scale, weather and climate, rocks and landforms, population and settlement, Nigerian regions and resources.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["geography"] = {
  topics: [
    {
      id: "mapscale",
      title: "Maps, scale and bearings",
      summary: "Scale, distance and area on a map, bearings, grid references and contour lines.",
      lesson: [
        { h: "Scale" },
        { p: "Scale tells you how much the map has been shrunk. It can be a statement such as 1 cm to 2 km, a representative fraction such as 1:50 000, or a line scale. A representative fraction has no units. In 1:50 000, one unit on the map stands for 50 000 of the same unit on the ground, so 1 cm stands for 50 000 cm, which is 500 m." },
        { formula: ["Ground distance = map distance × scale number", "100 000 cm = 1 km", "Area scale: multiply by the scale factor twice (for example 1:50 000 gives 1 cm² = 0.25 km²)"] },
        { example: { q: "The scale of a map is 1:50 000. Two towns are 8 cm apart on the map. How far apart are they on the ground?", steps: "Ground distance = 8 × 50 000 = 400 000 cm. Divide by 100 000 to change to km.", a: "4 km." } },
        { h: "Bearings and direction" },
        { p: "A bearing is an angle measured clockwise from north and written with three figures, such as 045° or 270°. North is 000°, east is 090°, south is 180° and west is 270°. North east is 045°, south east is 135°, south west is 225° and north west is 315°. The back bearing is the bearing of the first place from the second place. Add 180° if the bearing is less than 180°, and subtract 180° if it is more." },
        { h: "Grid references and contours" },
        { p: "A grid reference gives a place by its eastings first, the vertical lines read from left to right, and then its northings, the horizontal lines read from bottom to top. Remember: along the corridor, then up the stairs." },
        { p: "Contour lines join places of equal height above sea level. When contours are close together the slope is steep. When they are far apart the slope is gentle. Closed contours with the highest value in the middle show a hill. A V shape pointing to the higher ground shows a valley, while a V pointing to the lower ground shows a spur. Gradient is the vertical rise divided by the horizontal distance, and it is written as 1 in n." },
        { table: { head: ["Feature", "Contour pattern"], rows: [["Steep slope", "Lines very close together"], ["Gentle slope", "Lines far apart"], ["Plateau", "Lines close at the edge and widely spaced on top"], ["Hill", "Closed rings with the highest value at the centre"]] } },
        { tip: "Always change the answer into the unit the question asks for. Most lost marks come from forgetting that 100 000 cm is 1 km." }
      ],
      fastTips: [
        "Write the scale number first, then multiply, then change cm to km by dividing by 100 000.",
        "For area on a map, square the scale factor. A 1:50 000 map shrinks length by 50 000, so area is shrunk by 2 500 000 000.",
        "Eastings come before northings in every grid reference.",
        "A bearing always has three figures and is always measured clockwise from north."
      ],
      questions: []
    },
    {
      id: "weather",
      title: "Weather and climate",
      summary: "Elements of weather, instruments, rainfall types, air masses and the climates of Nigeria.",
      lesson: [
        { h: "Weather and climate" },
        { p: "Weather is the condition of the atmosphere at a place over a short time, such as a day. Climate is the average weather of a place over a long period, usually at least thirty years. The main elements are temperature, rainfall, pressure, humidity, wind and sunshine." },
        { table: { head: ["Element", "Instrument"], rows: [["Maximum and minimum temperature", "Six's thermometer, kept in a Stevenson screen"], ["Rainfall", "Rain gauge"], ["Air pressure", "Barometer"], ["Humidity", "Hygrometer, or wet and dry bulb thermometers"], ["Wind speed", "Anemometer"], ["Wind direction", "Wind vane"]] } },
        { p: "The Stevenson screen is a white, louvred wooden box. It is white to reflect sunlight, and louvred so that air can pass through while the sun's rays and rain stay out." },
        { h: "Types of rainfall" },
        { ul: ["Convectional rainfall: the ground is heated, warm moist air rises, cools and forms heavy rain, usually in the afternoon. It is common near the equator.", "Relief or orographic rainfall: moist air is forced up a mountain, cools and drops rain on the windward side. The leeward side is dry and is called the rain shadow.", "Frontal or cyclonic rainfall: warm air meets cold air and is forced to rise over it."] },
        { h: "Winds and the Nigerian climate" },
        { p: "Nigeria has two main winds. The south west monsoon is warm, moist and comes from the Atlantic Ocean. It brings the rainy season. The north east trade wind is hot, dry and dusty and comes from the Sahara. It brings the harmattan, from about December to February. The meeting zone of the two air masses is the Inter Tropical Convergence Zone, which moves north and south with the overhead sun. Rain falls where it is overhead, so the south gets a long rainy season and the far north a short one." },
        { formula: ["Mean daily temperature = (maximum + minimum) ÷ 2", "Daily range = maximum − minimum", "Temperature at height = ground temperature − (height × rate of fall)"] },
        { example: { q: "The ground temperature is 30 °C. If the temperature falls by 6.5 °C for every 1000 m, find the temperature at 2000 m.", steps: "Fall for 2000 m = 2 × 6.5 = 13 °C. Subtract from 30.", a: "17 °C." } },
        { tip: "Temperature falls as you go up, so the answer at a height must be lower than the ground temperature. If it is higher, you added instead of subtracted." }
      ],
      fastTips: [
        "Match each instrument with its element before the exam. Matching questions repeat every year.",
        "Rain falls on the windward side of a mountain. The leeward side is the rain shadow.",
        "Harmattan is dry and dusty and comes from the north east. Monsoon is wet and comes from the south west."
      ],
      questions: []
    },
    {
      id: "landforms",
      title: "Rocks and landforms",
      summary: "Rock types, weathering, rivers, folding, faulting and volcanoes.",
      lesson: [
        { h: "The three rock groups" },
        { table: { head: ["Group", "How it forms", "Examples"], rows: [["Igneous", "Cooling of molten rock", "Granite and gabbro (intrusive), basalt (extrusive)"], ["Sedimentary", "Layers of sediment pressed together", "Sandstone, limestone, shale, clay, coal"], ["Metamorphic", "Heat and pressure change old rocks", "Marble, slate, quartzite, gneiss"]] } },
        { p: "Learn the changes: limestone becomes marble, shale or clay becomes slate, sandstone becomes quartzite and granite becomes gneiss. Sedimentary rocks are the only group that contains fossils, and they are formed in layers called beds." },
        { h: "Weathering" },
        { p: "Weathering is the breaking down of rock where it lies, without any movement. Physical weathering includes exfoliation, where the outer layers of a rock peel off after repeated heating by day and cooling at night, and frost shattering, where water freezes in cracks. Chemical weathering includes carbonation, where rain water with dissolved carbon dioxide dissolves limestone. Erosion is different, because it involves movement by a river, wind, ice or the sea." },
        { h: "Rivers" },
        { p: "A river erodes by hydraulic action, abrasion, attrition and solution. In the upper course it cuts a V shaped valley, with rapids and waterfalls. In the middle course it forms meanders. In the lower course the land is flat and the river deposits sediment to form a flood plain, levees, oxbow lakes and a delta. The Niger Delta is a large example." },
        { h: "Earth movements and volcanoes" },
        { p: "Folding bends layers of rock to form fold mountains such as the Alps and the Himalayas. Faulting breaks the rock. A block that sinks between two faults forms a rift valley, and a block left standing forms a block mountain, also called a horst. A volcano is formed when magma reaches the surface and builds a cone with a crater. Mount Cameroon is a volcano near the Nigerian border." },
        { example: { q: "Which rock is formed when limestone is changed by heat and pressure?", steps: "Limestone is sedimentary. Heat and pressure change it, so the new rock is metamorphic. The metamorphic form of limestone is marble.", a: "Marble." } },
        { tip: "Weathering happens in place. If a question mentions movement, the answer involves erosion or transport." }
      ],
      fastTips: [
        "Igneous means cooled from melted rock, sedimentary means layers, and metamorphic means changed.",
        "Fossils are found only in sedimentary rocks.",
        "Rift valleys form by sinking between faults, and fold mountains form by bending."
      ],
      questions: []
    },
    {
      id: "population",
      title: "Population and settlement",
      summary: "Density, birth and death rates, dependency ratio, migration and settlement patterns.",
      lesson: [
        { h: "Measuring population" },
        { p: "Population density is the number of people living in each square kilometre. Birth rate and death rate are counted per thousand people in a year. The natural increase is the birth rate minus the death rate, and to change it to a percentage you divide by ten." },
        { formula: ["Density = population ÷ area (km²)", "Natural increase (per 1000) = birth rate − death rate", "Dependency ratio = (young + old) ÷ working age population × 100"] },
        { p: "The working age group is usually taken as 15 to 64 years. The young are those under 15, and the old are those aged 65 and above. A high dependency ratio means that a small working population supports many dependants." },
        { example: { q: "A region has 600 000 people and an area of 1 200 km². Find its population density.", steps: "Density = 600 000 ÷ 1 200 = 500.", a: "500 persons per km²." } },
        { h: "Migration" },
        { p: "Migration is the movement of people from one place to another. Push factors drive people out of a place, such as unemployment, poor soil, flooding and insecurity. Pull factors attract people to a place, such as jobs, schools, hospitals and good roads. Rural to urban migration is the movement from villages to towns. It makes cities grow fast and can leave rural areas short of young workers." },
        { h: "Settlement patterns" },
        { ul: ["Nucleated: houses grouped closely together around a centre such as a market or a river crossing.", "Dispersed: houses spread far apart, with each farm standing alone.", "Linear: houses built in a line along a road, a river or a coast."] },
        { p: "The site of a settlement is the actual land on which it is built. The situation is its position in relation to the surrounding area. Settlements grow where there is water, fertile land, defence, trade routes and safe ground. Lagos is the largest city in Nigeria, and it grew because of its harbour and its trade." },
        { tip: "In dependency questions, add the young and the old, then divide by the working group. The working group is never added to the top." }
      ],
      fastTips: [
        "Density uses area in km². Check the units in the question before you divide.",
        "Natural increase uses birth rate minus death rate. It does not include migration.",
        "Push factors are at the place of origin, and pull factors are at the destination."
      ],
      questions: []
    },
    {
      id: "nigeria",
      title: "Nigerian regions and resources",
      summary: "Position, relief, rivers, vegetation zones, resources and ports of Nigeria.",
      lesson: [
        { h: "Position and neighbours" },
        { p: "Nigeria lies in West Africa, on the Gulf of Guinea, which is part of the Atlantic Ocean. It is bordered by Benin on the west, Niger on the north, Chad on the north east and Cameroon on the east. Abuja is the capital, and it has been the seat of government since 1991. The country has a long coastline in the south." },
        { h: "Relief and rivers" },
        { p: "The land rises from the coastal plain in the south to highlands such as the Jos Plateau in the centre and the Adamawa Highlands in the east. The Niger and the Benue are the two main rivers. They meet at Lokoja and flow south through the Niger Delta into the Atlantic. Lake Chad lies in the north east and is shared with Chad, Cameroon and Niger. Kainji Dam is built on the Niger, and Shiroro Dam is built on the Kaduna River." },
        { h: "Vegetation zones" },
        { p: "Vegetation changes with rainfall. Moving from the coast to the north, the main zones are mangrove swamp forest, tropical rainforest, guinea savanna, sudan savanna and sahel savanna. Trees get shorter and grass takes over as the rainfall gets less." },
        { h: "Resources" },
        { table: { head: ["Resource", "Where it is found"], rows: [["Crude oil and natural gas", "Niger Delta and the offshore area"], ["Tin and columbite", "Jos Plateau"], ["Coal", "Enugu"], ["Limestone", "Nkalagu, Ewekoro and Ashaka"], ["Iron ore", "Itakpe in Kogi State"], ["Cocoa", "South west, such as Ondo and Oyo"], ["Groundnut and cotton", "Northern savanna"], ["Oil palm", "South east and the south"]] } },
        { p: "The main sea ports are Apapa and Tin Can Island in Lagos, Port Harcourt, Onne and Calabar." },
        { example: { q: "Where are tin and columbite mined in Nigeria?", steps: "The question asks for the main mining area. Tin ore is found in the Younger Granites of the Jos Plateau.", a: "The Jos Plateau." } },
        { tip: "Link each resource to its place with one picture in your head, such as coal and Enugu, tin and Jos, oil and the Delta." }
      ],
      fastTips: [
        "The Niger and Benue meet at Lokoja. Say it three times and you will not forget.",
        "Vegetation zones follow rainfall: rainforest in the wet south and savanna in the drier north.",
        "Crude oil is mainly in the Niger Delta, tin in Jos, coal in Enugu."
      ],
      questions: []
    }
  ]
};
