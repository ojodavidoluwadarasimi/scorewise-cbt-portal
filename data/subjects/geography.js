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
    },
    {
      id: "earthplanet",
      title: "The earth as a planet",
      summary: "The solar system, rotation and revolution, the earth's shape and size, latitudes and longitudes, and how they relate to time.",
      lesson: [
        { h: "The solar system" },
        { p: "The sun sits at the centre of the solar system, and the planets orbit it in order of distance: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Earth is the third planet from the sun and the only one known to support life." },
        { h: "Rotation and revolution" },
        { p: "Rotation is the spin of the earth on its own axis, which takes about 24 hours and causes day and night, as well as the apparent rising and setting of the sun in the east and west. Revolution is the earth's movement around the sun, which takes about 365¼ days (one year) and, combined with the tilt of the earth's axis (about 23½°), causes the seasons." },
        { h: "Shape and size of the earth" },
        { p: "The earth is an oblate spheroid, a sphere slightly flattened at the poles and bulging at the equator. Evidence for its shape and size includes photographs from space, the circular shadow it casts on the moon during a lunar eclipse, ships disappearing hull first over the horizon, and the fact that travelling continuously in one direction eventually returns a person to the starting point." },
        { h: "Latitudes and longitudes" },
        { p: "A latitude is an imaginary line running east to west, parallel to the equator (0°), used to measure position north or south; it ranges from 0° at the equator to 90° at the poles. A longitude (meridian) is an imaginary line running from the North Pole to the South Pole, used to measure position east or west of the Greenwich (Prime) Meridian, which is 0°; longitudes range from 0° to 180° east and 0° to 180° west." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 240\" class=\"dg\" role=\"img\" aria-label=\"Latitude and longitude on the globe\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"232\" rx=\"10\" class=\"dg-box\"/><ellipse cx=\"180\" cy=\"120\" rx=\"130\" ry=\"108\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><ellipse cx=\"180\" cy=\"120\" rx=\"130\" ry=\"26\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.4\"/><ellipse cx=\"180\" cy=\"75\" rx=\"112\" ry=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><ellipse cx=\"180\" cy=\"165\" rx=\"112\" ry=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"180\" y1=\"12\" x2=\"180\" y2=\"228\" stroke=\"var(--accent)\" stroke-width=\"2.4\"/><path d=\"M 80 22 Q 180 120 80 218\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><path d=\"M 280 22 Q 180 120 280 218\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><circle cx=\"180\" cy=\"12\" r=\"4\" fill=\"currentColor\"/><text x=\"296\" y=\"128\" class=\"dg-t dg-b\">Equator</text><text x=\"190\" y=\"22\" class=\"dg-t dg-b\">N. Pole</text><text x=\"190\" y=\"235\" class=\"dg-t\">Prime meridian</text></svg>", caption: "Parallels of latitude run east-west around the globe (the equator is 0°); meridians of longitude run pole to pole (Greenwich is 0°)." } },
        { h: "Latitude, longitude, distance and time" },
        { p: "Latitude is used to calculate distance, since each degree of latitude represents a fixed ground distance (about 111 km). Longitude is used to calculate time, because the earth rotates 360° in 24 hours, meaning 15° of longitude equals 1 hour. Places east of Greenwich are ahead in time; places west are behind." },
        { formula: ["Distance along a meridian (degrees of latitude) = difference in latitude (°) × 111 km", "Time difference = difference in longitude (°) ÷ 15", "Local time = GMT + (longitude ÷ 15) if east of Greenwich; GMT − (longitude ÷ 15) if west"] },
        { example: { q: "A place is located at longitude 45°E. If it is 12 noon at Greenwich (0°), what is the local time at this place?", steps: "Time difference = 45 ÷ 15 = 3 hours. Since the place is east of Greenwich, it is ahead, so add 3 hours to 12 noon.", a: "3:00 pm." } },
        { tip: "East of Greenwich means it is LATER (add hours). West of Greenwich means it is EARLIER (subtract hours). 'East is least, west is best' is a common wrong mnemonic, so always reason it through: the sun rises in the east, so eastern places see noon first." }
      ],
      fastTips: [
        "Rotation (24 hours) causes day and night. Revolution (365¼ days) plus the earth's tilt causes the seasons.",
        "Latitude (parallel to the equator) is used for distance; longitude (meridian through the poles) is used for time.",
        "15° of longitude equals 1 hour of time difference; places east of Greenwich are ahead."
      ],
      questions: []
    },
    {
      id: "denudation",
      title: "Denudation processes in the tropics",
      summary: "Weathering, erosion, mass movement and deposition, the agents involved, and the landforms each produces.",
      lesson: [
        { h: "What is denudation?" },
        { p: "Denudation is the general wearing down and lowering of the earth's surface. It includes weathering (breakdown in place), erosion (removal and transport by an agent), mass movement (downslope movement under gravity) and deposition (the laying down of transported material)." },
        { h: "Agents of denudation" },
        { table: { head: ["Agent", "Typical landform produced"], rows: [["Water (rivers, rain)", "V-shaped valleys, waterfalls, meanders, flood plains"], ["Wind", "Sand dunes, ventifacts, deflation hollows (mainly in deserts)"], ["Waves (the sea)", "Cliffs, wave-cut platforms, caves, arches, stacks, beaches, spits"]] } },
        { h: "Weathering" },
        { p: "Weathering breaks rock down where it lies, without movement. Physical (mechanical) weathering includes exfoliation (outer rock layers peel off from repeated heating and cooling) and frost shattering (water freezes and expands in cracks). Chemical weathering includes carbonation (rainwater with dissolved carbon dioxide dissolves limestone) and oxidation (iron minerals rust and crumble). Biological weathering occurs when plant roots or burrowing animals break rock apart." },
        { h: "Mass movement" },
        { p: "Mass movement is the downslope movement of weathered material under gravity, without a transporting agent like water or wind doing the carrying. Types include soil creep (very slow movement, shown by tilted fences and trees), landslides (rapid movement of a large mass of rock or soil, often after heavy rain), and mudflows (fast moving mixtures of soil and water)." },
        { h: "Deposition" },
        { p: "Deposition is the dropping of material that an agent can no longer carry, usually because its energy (speed) has fallen. Rivers deposit at the point where they slow down, such as on the inside of a meander bend or where they enter the sea (forming a delta); wind deposits sand to form dunes when it loses speed; the sea deposits material to form beaches and spits." },
        { tip: "Weathering never involves movement. The moment material is carried away, you are dealing with erosion, mass movement, or deposition instead." }
      ],
      fastTips: [
        "Weathering breaks rock down in place; erosion removes and transports it; deposition lays it back down.",
        "Exfoliation and frost shattering are physical weathering; carbonation and oxidation are chemical weathering.",
        "Mass movement, like soil creep and landslides, moves material downhill under gravity alone, without wind, water or ice doing the carrying."
      ],
      questions: []
    },
    {
      id: "volcanismearthquakes",
      title: "Volcanism and earthquakes",
      summary: "How volcanic eruptions and earthquakes happen, the landforms they produce, and major world examples.",
      lesson: [
        { h: "Volcanism" },
        { p: "Volcanism occurs when magma (molten rock) from deep within the earth forces its way up through a weak point in the crust, called a vent, and erupts onto the surface as lava. Repeated eruptions build up a volcanic cone, with a crater (a bowl-shaped depression) at its summit." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Cross section of a volcano\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><path d=\"M 60 190 L 170 60 L 190 60 L 300 190 Z\" fill=\"var(--brand-soft)\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M 170 60 Q 180 48 190 60 L 184 76 L 176 76 Z\" fill=\"var(--accent)\" opacity=\"0.6\"/><line x1=\"180\" y1=\"190\" x2=\"180\" y2=\"76\" stroke=\"var(--accent)\" stroke-width=\"3\"/><ellipse cx=\"180\" cy=\"196\" rx=\"60\" ry=\"14\" fill=\"var(--accent)\" opacity=\"0.3\"/><text x=\"198\" y=\"50\" class=\"dg-t dg-b\">Crater</text><text x=\"230\" y=\"130\" class=\"dg-t\">Vent</text><text x=\"95\" y=\"205\" class=\"dg-t\">Magma chamber</text></svg>", caption: "A volcanic cone: magma rises through the vent and erupts at the crater; below lies the magma chamber." } },
        { h: "Types of volcanoes and volcanic landforms" },
        { ul: ["Active volcanoes: erupt regularly or have erupted recently.", "Dormant volcanoes: have not erupted in a long time but could erupt again.", "Extinct volcanoes: are not expected to erupt again."] },
        { p: "Besides the cone itself, volcanic activity produces landforms such as lava plateaus (from widespread lava flows), calderas (very large craters formed when a volcano's summit collapses), and hot springs or geysers where groundwater is heated by residual magma." },
        { h: "Earthquakes" },
        { p: "An earthquake is a sudden shaking of the ground caused by a rapid release of energy, usually along a fault where rock has been under stress. The point inside the earth where the energy is released is the focus; the point on the surface directly above it is the epicentre, which usually experiences the strongest shaking. Earthquakes are measured using a seismograph and their magnitude is commonly reported on the Richter scale." },
        { h: "Major examples" },
        { p: "Well known volcanic regions include Mount Cameroon (near Nigeria's eastern border), Mount Vesuvius and Mount Etna in Italy, and Mount Fuji in Japan. Major earthquake-prone regions lie along the Pacific \"Ring of Fire\" (including Japan, Chile and the western United States) and along plate boundaries such as Turkey and Haiti, which have experienced destructive earthquakes." },
        { tip: "Focus is UNDERGROUND, where the energy is released. Epicentre is on the SURFACE, directly above the focus. This pair is a frequent exam question." }
      ],
      fastTips: [
        "Active volcanoes erupt regularly; dormant ones could erupt again; extinct ones are not expected to erupt again.",
        "The focus is underground where an earthquake's energy is released; the epicentre is the point on the surface directly above it.",
        "Mount Cameroon, near Nigeria, is a well known active volcano in the region."
      ],
      questions: []
    },
    {
      id: "waterbodies",
      title: "Water bodies: oceans, seas, currents, lakes and rivers",
      summary: "The characteristics and uses of oceans and seas, ocean currents, types of lakes, and the stages of a river's course.",
      lesson: [
        { h: "Oceans and seas" },
        { p: "An ocean is a very large body of salt water, such as the Atlantic, Pacific, Indian, Arctic and Southern Oceans. A sea is generally smaller and often partly enclosed by land, such as the Mediterranean Sea or the Red Sea. Both are used for fishing, transport and trade, mineral extraction (such as offshore oil), tourism, and as a source of rainfall-bearing moisture." },
        { h: "Ocean currents" },
        { p: "An ocean current is a large scale movement of seawater in a fairly constant direction. A warm current flows from low (tropical) latitudes toward higher latitudes and raises the temperature of coasts it passes, such as the Gulf Stream, which warms Western Europe. A cold current flows from high (polar) latitudes toward the equator and cools the coasts it passes, such as the Benguela Current off south west Africa. Currents are caused mainly by prevailing winds, the earth's rotation (Coriolis effect), and differences in water density and temperature." },
        { h: "Lakes" },
        { table: { head: ["Type of lake", "How it forms"], rows: [["Crater lake", "Water collects in an extinct volcano's crater"], ["Rift valley lake", "Water fills a valley formed by faulting, such as Lake Tanganyika"], ["Oxbow lake", "A river meander is cut off, leaving a curved lake"], ["Man-made (artificial) lake", "Formed behind a dam, such as Kainji Lake on the Niger"]] } },
        { p: "Lakes are used for fishing, irrigation, water supply, hydro-electric power generation, and transport." },
        { h: "The stages of a river's course" },
        { p: "A river's long profile is commonly divided into three stages. In the upper course, the river flows fast over a steep gradient, cutting downward to form a V-shaped valley, with rapids and waterfalls common. In the middle course, the gradient is gentler and the river begins to swing side to side, forming meanders. In the lower course, the land is nearly flat, the river deposits sediment, and features such as flood plains, levees, oxbow lakes and a delta (such as the Niger Delta) form near the river's mouth." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 200\" class=\"dg\" role=\"img\" aria-label=\"River long profile from source to mouth\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"192\" rx=\"10\" class=\"dg-box\"/><path d=\"M 30 40 Q 120 60 160 110 Q 220 150 330 170\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.6\"/><text x=\"25\" y=\"32\" class=\"dg-t dg-b\">Source</text><text x=\"120\" y=\"95\" class=\"dg-t\">Upper course</text><text x=\"175\" y=\"138\" class=\"dg-t\">Middle course</text><text x=\"245\" y=\"186\" class=\"dg-t\">Lower course / Mouth</text></svg>", caption: "A river's long profile: steep and fast in the upper course, gentler with meanders in the middle course, flat with deposition near the mouth." } },
        { tip: "Warm currents flow FROM the tropics TOWARD the poles. Cold currents flow the opposite way, from the poles toward the tropics." }
      ],
      fastTips: [
        "A warm current raises coastal temperatures (like the Gulf Stream); a cold current lowers them (like the Benguela Current).",
        "Rift valley lakes form by faulting; crater lakes form in extinct volcanoes; oxbow lakes form when a meander is cut off.",
        "Upper course: V-shaped valley and waterfalls. Middle course: meanders. Lower course: flood plain and delta."
      ],
      questions: []
    },
    {
      id: "vegetation",
      title: "Vegetation",
      summary: "The factors controlling plant growth, succession, the major vegetation types, and the impact and importance of vegetation.",
      lesson: [
        { h: "Factors controlling the growth of plants" },
        { ul: ["Climate: rainfall amount and distribution, and temperature, are the strongest influences", "Soil: its depth, fertility and drainage", "Relief: altitude and slope affect temperature and drainage", "Human activities: farming, logging, grazing and burning"] },
        { h: "Vegetation succession" },
        { p: "Succession is the gradual, orderly change of plant communities in an area over time, starting from bare ground (pioneer plants such as lichens and mosses) and progressing through stages (such as grasses, then shrubs) until a stable, mature plant community (the climax vegetation) is reached, which remains unless disturbed." },
        { h: "Major vegetation types and their distribution" },
        { table: { head: ["Zone (coast to desert)", "Characteristics"], rows: [["Mangrove swamp forest", "Found along tidal coasts and river mouths; trees with stilt/prop roots tolerant of salt water"], ["Tropical rainforest", "Found in areas of heavy, well distributed rainfall; tall, dense, broad-leaved evergreen trees in distinct layers (canopy, understorey)"], ["Guinea savanna", "Tall grass with scattered deciduous trees; found where rainfall is moderate and seasonal"], ["Sudan savanna", "Shorter grass and thorny, scattered trees; found where rainfall is lower"], ["Sahel savanna", "Short grass and sparse, hardy shrubs; found at the desert margin with very low rainfall"]] } },
        { h: "Impact of human activities on vegetation" },
        { p: "Deforestation (clearing of forest for farming, logging or settlement), bush burning, overgrazing and desertification (the spread of desert-like conditions, especially at the sahel margin) have reduced natural vegetation cover in many areas, while some efforts, such as afforestation (planting new forests) and shelterbelts, try to restore or protect it." },
        { h: "Importance of vegetation" },
        { ul: ["Provides timber, fuelwood and other forest products", "Protects soil from erosion and helps retain soil moisture", "Influences rainfall and local climate", "Provides habitat for wildlife and supports biodiversity", "Supports grazing for livestock and other economic activities"] },
        { tip: "Vegetation zones in West Africa change with rainfall, not just distance from the equator: more rain supports forest, less rain supports savanna, and least rain supports sahel vegetation or desert." }
      ],
      fastTips: [
        "Climate, especially rainfall, is the strongest single factor controlling the type of natural vegetation in an area.",
        "From the coast moving north: mangrove swamp, rainforest, guinea savanna, sudan savanna, sahel savanna, in order of falling rainfall.",
        "Succession ends at a stable climax vegetation, reached through a series of earlier stages starting from bare ground."
      ],
      questions: []
    },
    {
      id: "soils",
      title: "Soils",
      summary: "What soil is, its properties, how it forms, the soil profile, tropical soil types, and the impact of human activities on soil.",
      lesson: [
        { h: "Definition and properties" },
        { p: "Soil is the loose layer of weathered rock material and organic matter (humus) on the earth's surface in which plants grow. Its key properties include texture (the proportion of sand, silt and clay particles), structure (how particles clump together), colour (often related to organic matter and drainage), drainage, and fertility (its ability to supply nutrients to plants)." },
        { h: "Factors of soil formation" },
        { ul: ["Parent rock: supplies the minerals that weather into soil", "Climate: rainfall and temperature control the speed and type of weathering", "Living organisms: plants and animals add organic matter and mix the soil", "Relief: slope affects drainage and the depth of soil that can accumulate", "Time: soil formation is a slow process, so older land surfaces tend to have deeper, more developed soils"] },
        { h: "The soil profile" },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Soil profile showing horizons\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><rect x=\"55\" y=\"22\" width=\"230\" height=\"38\" fill=\"var(--brand-soft)\" stroke=\"currentColor\"/><text x=\"46\" y=\"46\" class=\"dg-s\" text-anchor=\"end\">Horizon A</text><rect x=\"55\" y=\"60\" width=\"230\" height=\"48\" fill=\"var(--accent)\" opacity=\"0.32\" stroke=\"currentColor\"/><text x=\"46\" y=\"88\" class=\"dg-s\" text-anchor=\"end\">Horizon B</text><rect x=\"55\" y=\"108\" width=\"230\" height=\"52\" fill=\"currentColor\" opacity=\"0.18\" stroke=\"currentColor\"/><text x=\"46\" y=\"138\" class=\"dg-s\" text-anchor=\"end\">Horizon C</text><rect x=\"55\" y=\"160\" width=\"230\" height=\"30\" fill=\"currentColor\" opacity=\"0.4\" stroke=\"currentColor\"/><text x=\"46\" y=\"179\" class=\"dg-s\" text-anchor=\"end\">Bedrock</text><text x=\"292\" y=\"44\" class=\"dg-t dg-b\">Topsoil (humus-rich)</text><text x=\"292\" y=\"87\" class=\"dg-t dg-b\">Subsoil</text><text x=\"292\" y=\"137\" class=\"dg-t dg-b\">Weathered rock</text><text x=\"292\" y=\"178\" class=\"dg-t dg-b\">Parent rock</text></svg>", caption: "A soil profile: Horizon A (dark, humus-rich topsoil), Horizon B (subsoil with less organic matter), Horizon C (weathered parent rock), above the solid bedrock." } },
        { h: "Tropical soil types" },
        { table: { head: ["Soil type", "Key feature"], rows: [["Laterite", "Red soil, rich in iron and aluminium oxides, common in the tropics; hardens on exposure to air"], ["Ferruginous soil", "Iron-rich soil of the savanna, usually less leached than forest soils"], ["Forest (ferrallitic) soil", "Deeply weathered and heavily leached soil of the rainforest, often low in nutrients despite lush vegetation"], ["Alluvial soil", "Fertile soil deposited by rivers along flood plains and deltas"]] } },
        { h: "Distribution and uses of soils" },
        { p: "Laterite and ferruginous soils are common across the savanna and are used for grain farming and grazing. Forest soils support tree crops once cleared, though their fertility drops quickly without careful management. Alluvial soils along river valleys, such as parts of the Niger Delta and the Benue valley, are especially fertile and valued for farming." },
        { h: "Human impact on soils" },
        { p: "Overcultivation, overgrazing, bush burning, and poor irrigation (which can cause salinization) deplete soil fertility and increase erosion. Good practices such as crop rotation, the use of fertilisers and manure, terracing on slopes, and afforestation help conserve soil." },
        { tip: "A is the dark TOPsoil (most fertile, where roots feed), B is the subsoil, and C is weathered rock just above the solid bedrock. Learn this order from top to bottom." }
      ],
      fastTips: [
        "The soil profile from top to bottom is Horizon A (topsoil), Horizon B (subsoil), Horizon C (weathered rock), then bedrock.",
        "Laterite is a red, iron-rich tropical soil that hardens when exposed to air.",
        "Alluvial soils, deposited by rivers, are among the most fertile soils, found on flood plains and in deltas."
      ],
      questions: []
    },
    {
      id: "environmentalresources",
      title: "Environmental resources and conservation",
      summary: "Types of environmental resources, renewable versus non-renewable resources, and the need, methods and problems of conservation.",
      lesson: [
        { h: "Environmental resources" },
        { p: "An environmental resource is anything in the natural environment that is useful to people, such as soil, water, forests, minerals, wildlife and the air itself. Resources are broadly grouped by whether they can be replaced." },
        { table: { head: ["Type", "Meaning", "Examples"], rows: [["Renewable", "Can be replenished naturally within a human timescale, if used carefully", "Forests, fresh water, wildlife, soil fertility, solar and wind energy"], ["Non-renewable", "Exist in a fixed, limited quantity and cannot be replaced once used up (or take millions of years to form)", "Crude oil, coal, natural gas, metallic minerals"]] } },
        { h: "The need for environmental conservation" },
        { p: "Conservation is needed to ensure resources remain available for future generations, to protect ecosystems and biodiversity, to prevent irreversible damage such as species extinction or desertification, and to maintain the services (clean air, water, fertile soil) that support human life and the economy." },
        { h: "Methods of conservation" },
        { ul: ["Afforestation and reforestation (planting new trees or replanting cleared areas)", "Crop rotation and controlled grazing to protect soil fertility", "Establishing game reserves and national parks to protect wildlife", "Regulating fishing and mining to prevent overexploitation", "Recycling and reducing waste of non-renewable resources", "Education and legislation to control harmful practices such as bush burning and illegal logging"] },
        { h: "Problems of conservation" },
        { ul: ["Poverty, which pushes people to exploit resources unsustainably for immediate survival", "Weak enforcement of environmental laws", "Rapid population growth increasing pressure on resources", "Conflict between conservation goals and demand for land, timber or minerals for development", "Limited funding and public awareness"] },
        { tip: "A resource is renewable if nature can replace it faster than, or at the same rate as, people use it up. If people use it faster than nature can replace it, even a 'renewable' resource like a forest can effectively run out." }
      ],
      fastTips: [
        "Renewable resources (forests, water, soil fertility) can be replenished; non-renewable resources (oil, coal, minerals) cannot.",
        "Afforestation, crop rotation, and protected reserves are classic conservation methods.",
        "Poverty and weak law enforcement are the most commonly cited obstacles to conservation in developing countries."
      ],
      questions: []
    },
    {
      id: "environmentalhazards",
      title: "Environmental hazards and ecosystem interaction",
      summary: "Natural and man-induced environmental hazards, their prevention and control, and how the components of a land ecosystem interact.",
      lesson: [
        { h: "Natural environmental hazards" },
        { table: { head: ["Hazard", "Cause"], rows: [["Flood", "Heavy or prolonged rainfall, or rivers overflowing their banks"], ["Drought", "Prolonged absence of rainfall"], ["Earthquake", "Sudden release of stress along a fault in the earth's crust"], ["Volcanic eruption", "Magma forcing its way to the surface"], ["Landslide", "Mass movement of saturated soil or rock down a slope"], ["Desertification", "Advance of desert-like conditions, often worsened by drought and overuse of land"]] } },
        { h: "Man-induced (human-caused) hazards" },
        { p: "These include pollution (air, water and land), caused by industrial waste, oil spillage, and improper refuse disposal; deforestation, which worsens soil erosion and flooding; and some fires and landslides that result from poor land use and construction practices." },
        { h: "Major areas affected and their effects" },
        { p: "In Nigeria, flooding is common in the Niger-Benue valleys and low lying coastal areas; desertification affects the far north (the sahel region); gully erosion is severe in parts of the south east, such as Anambra and Imo States; and oil pollution affects the Niger Delta. Effects of these hazards include loss of life and property, displacement of people, destruction of farmland and infrastructure, and long term damage to ecosystems." },
        { h: "Prevention and control" },
        { ul: ["Flood: building dams and drainage channels, discouraging building on flood plains", "Drought and desertification: afforestation (shelterbelts), irrigation, and water conservation", "Erosion: terracing, contour ploughing, and avoiding bush burning", "Pollution: proper waste treatment, regulation of industrial discharge, and environmental monitoring", "Earthquakes and landslides: building codes suited to the risk, and avoiding construction on unstable slopes"] },
        { h: "The land ecosystem and its components" },
        { p: "An ecosystem is a community of living things (plants and animals) interacting with each other and with their non-living environment (soil, water, air, sunlight) in a given area. Its components are producers (green plants, which make their own food through photosynthesis), consumers (animals that feed on plants or other animals), and decomposers (bacteria and fungi that break down dead matter and return nutrients to the soil)." },
        { h: "Environmental balance and human effects" },
        { p: "Environmental balance (ecological balance) is the natural, stable relationship among the components of an ecosystem, where energy and nutrients cycle steadily and no single part overwhelms the others. Human activities such as deforestation, overgrazing, pollution and overhunting can upset this balance, for example by removing predators (causing one species to multiply uncontrollably) or stripping vegetation (causing soil erosion and loss of habitat)." },
        { tip: "A 'natural' hazard has a purely physical trigger (rain, magma, tectonic stress). A 'man-induced' hazard results mainly from human action (pollution, deforestation, poor construction). Some hazards, like some floods and landslides, can have both natural and human-worsened causes." }
      ],
      fastTips: [
        "Flooding, drought, earthquakes and volcanic eruptions are natural hazards; pollution and deforestation-driven erosion are mainly man-induced.",
        "An ecosystem's three components are producers (plants), consumers (animals) and decomposers (bacteria and fungi).",
        "Removing one part of an ecosystem, such as predators or vegetation, can upset the whole system's environmental balance."
      ],
      questions: []
    },
    {
      id: "economicactivities",
      title: "Selected economic activities",
      summary: "Types of economic activities, agriculture, manufacturing industries, transportation and communication, world trade, and tourism.",
      lesson: [
        { h: "Types of economic activities" },
        { table: { head: ["Sector", "Examples"], rows: [["Primary", "Farming, fishing, forestry, mining"], ["Secondary", "Manufacturing and processing (turning raw materials into goods)"], ["Tertiary", "Services such as trade, transport, banking and tourism"]] } },
        { h: "Agriculture as an economic activity" },
        { p: "Agriculture is important because it provides food, employs a large share of the population, supplies raw materials to industry, and earns foreign exchange through export crops. Problems of agriculture include dependence on rainfall, small and fragmented farm holdings, poor storage leading to post-harvest losses, limited access to credit and modern inputs, and poor rural infrastructure." },
        { h: "Manufacturing industries" },
        { p: "Industries can be classified as light industries (producing smaller, often consumer goods, such as textiles or food processing) or heavy industries (producing large scale goods such as steel, cement or machinery), and as agro-based industries (using farm produce as raw material) or mineral-based industries (using mined materials)." },
        { h: "Factors of industrial location" },
        { ul: ["Nearness to raw materials", "Nearness to market", "Availability of power and water", "Availability of labour and capital", "Good transport links", "Government policy, such as incentives or restrictions"] },
        { h: "Socio-economic importance and problems of manufacturing" },
        { p: "Manufacturing creates jobs, adds value to raw materials before sale, reduces dependence on imports, and can stimulate related industries. Problems of industrialization in tropical Africa include unreliable power supply, poor transport and infrastructure, shortage of skilled labour and capital, a small local market for some goods, and heavy dependence on imported machinery." },
        { h: "Transportation and communication" },
        { p: "Modes of transportation include road, rail, water (river and sea) and air, while communication includes telecommunications, postal services and the internet. Transportation is economically important because it moves raw materials to factories and finished goods to markets, links producers to consumers, and supports trade and tourism. Problems of transportation in tropical Africa include poor road maintenance, limited rail networks, seasonal flooding that cuts off roads, and high cost of modern infrastructure." },
        { h: "World trade" },
        { p: "World trade is shaped by differences in resources, climate and level of development between countries, leading developing countries to export mostly primary products (raw materials, agricultural produce) and import mostly manufactured goods, while developed countries do the reverse. Major traded commodities include crude oil, agricultural produce (such as cocoa and coffee), minerals, and manufactured goods, moving along established routes between producing and consuming regions." },
        { h: "Tourism" },
        { p: "Tourism is an economic activity based on people travelling to see or experience places, such as natural scenery, wildlife, historical sites, beaches and cultural festivals. It earns foreign exchange, creates jobs, and encourages infrastructure development. Problems of tourism include poor infrastructure (roads, hotels), insecurity, inadequate marketing and promotion, and poor maintenance of tourist sites; solutions include investment in infrastructure, better security, training in hospitality, and promotion of tourist destinations." },
        { tip: "When asked to classify an economic activity, first decide its sector: primary (taking from nature), secondary (making things), or tertiary (providing a service)." }
      ],
      fastTips: [
        "Primary activities take from nature; secondary activities process or manufacture; tertiary activities provide services.",
        "Nearness to raw materials, nearness to market, and availability of power are the most frequently tested factors of industrial location.",
        "Developing countries typically export primary products and import manufactured goods, while developed countries do the reverse."
      ],
      questions: []
    },
    {
      id: "settlement",
      title: "Settlement",
      summary: "Types and patterns of settlement, the classification and functions of rural and urban settlements, factors of location, problems, and their interrelationship.",
      lesson: [
        { h: "Types and patterns of settlement" },
        { ul: ["Nucleated: houses grouped closely together around a central point, such as a market, water source or road junction.", "Dispersed (scattered): houses spread far apart, each usually standing on its own farmland.", "Linear: houses built in a line along a road, river or coastline."] },
        { h: "Rural and urban settlements" },
        { p: "A rural settlement is typically small, with a population mainly engaged in farming or other primary activities, simple services, and close knit community ties. An urban settlement (town or city) is larger, has a population mainly engaged in secondary and tertiary activities, more developed infrastructure and services, and greater population density." },
        { h: "Functions of settlements" },
        { table: { head: ["Function", "Example"], rows: [["Agricultural/market", "A village serving as a local farm produce market"], ["Administrative", "A state or local government headquarters"], ["Commercial/trade", "A town that is a major trading centre, such as Onitsha"], ["Industrial", "A town built around manufacturing, such as Aba"], ["Religious", "A town known as a centre of pilgrimage or religious significance"], ["Educational", "A town known for its universities, such as Ile-Ife or Nsukka"], ["Port/transport", "A coastal city that is a major port, such as Lagos or Port Harcourt"]] } },
        { h: "Factors of settlement location" },
        { ul: ["Availability of water supply", "Fertile land for farming", "Favourable relief (flat, well-drained land)", "Defence (historically, hills or river bends offering protection)", "Nearness to trade routes or a river crossing", "Availability of building materials and other resources"] },
        { h: "Problems of urban centres" },
        { ul: ["Overcrowding and housing shortage", "Traffic congestion", "Poor waste disposal and pollution", "Unemployment and rising crime", "Inadequate infrastructure (water, electricity, drainage) for the growing population"] },
        { h: "Interrelationship between rural and urban settlements" },
        { p: "Rural and urban settlements depend on each other: rural areas supply food, raw materials and labour (through rural-urban migration) to towns, while urban areas supply rural areas with manufactured goods, services (health, education, banking), markets for farm produce, and administrative support. This exchange links the two types of settlement into one interdependent system." },
        { tip: "If a question asks for a settlement's FUNCTION, think about what economic activity or service it is mainly known for, not just its size or shape." }
      ],
      fastTips: [
        "Nucleated settlements cluster together; dispersed settlements spread apart; linear settlements follow a line such as a road or river.",
        "Rural settlements are mainly primary-activity based; urban settlements are mainly secondary and tertiary-activity based, with more infrastructure.",
        "Rural and urban areas depend on each other: rural supplies food and labour, urban supplies goods, services and markets."
      ],
      questions: []
    },
    {
      id: "surveying",
      title: "Elementary surveying",
      summary: "Chain surveying and prismatic compass surveying, and the open and closed traverse.",
      lesson: [
        { h: "What is surveying?" },
        { p: "Surveying is the measurement and recording of the positions, distances and features of points on the ground, used to produce maps and plans. Two basic elementary methods are chain surveying and prismatic compass surveying." },
        { h: "Chain surveying" },
        { p: "Chain surveying measures distances directly on the ground using a chain or tape, and is suited to small, fairly flat, open areas with few obstacles. The area is divided into triangles using straight survey lines (chain lines), since a triangle is the only shape that cannot be distorted once its three sides are fixed. Offsets (short perpendicular measurements) are taken from the chain lines to record the position of nearby features, such as buildings or trees." },
        { h: "Prismatic compass surveying (traverse surveying)" },
        { p: "Prismatic compass surveying uses a compass to measure the bearing (direction) of each survey line, combined with a measured distance, to fix the position of a series of points. This method is called traverse surveying, and it is more suited to surveying along a route, such as a road or river, or where chain surveying alone would be difficult." },
        { h: "Open and closed traverse" },
        { table: { head: ["Type", "Meaning"], rows: [["Closed traverse", "The survey lines return to the starting point (or a known point), forming a closed shape, allowing errors to be checked and corrected"], ["Open traverse", "The survey lines do NOT return to the starting point; often used for routes like roads or rivers, but errors are harder to detect and correct since there is no closing check"]] } },
        { h: "Comparing the two techniques" },
        { p: "Chain surveying needs no special instrument beyond a chain or tape and is simple, but is limited to small, fairly flat areas. Prismatic compass (traverse) surveying can cover larger and more irregular areas and routes, and a closed traverse allows errors to be detected, but a compass can be affected by magnetic disturbances such as nearby iron objects." },
        { tip: "A CLOSED traverse lets you check for error because it returns to its start; an OPEN traverse has no such check, so small errors can go unnoticed and add up." }
      ],
      fastTips: [
        "Chain surveying uses direct ground measurement and triangles; it suits small, flat, open areas.",
        "Prismatic compass (traverse) surveying uses bearings and distances; it suits larger areas and routes.",
        "A closed traverse returns to its starting point, allowing errors to be checked; an open traverse does not."
      ],
      questions: []
    },
    {
      id: "gis",
      title: "Geographic Information System (GIS)",
      summary: "The meaning, components, data sources, applications and problems of GIS, including expressing location with coordinates.",
      lesson: [
        { h: "Meaning and uses of GIS" },
        { p: "A Geographic Information System (GIS) is a computer-based system designed to capture, store, manage, analyse and display geographically referenced (spatial) data, allowing patterns and relationships in the data to be seen and studied, usually through layered digital maps." },
        { h: "Basic concepts and components" },
        { p: "GIS works with data linked to a specific location, commonly expressed using coordinates such as latitude and longitude, or postal codes (zip codes). Its main components are hardware (computers and devices), software (the GIS programs), data (the spatial information itself), people (trained users and analysts), and methods (the procedures for using the system)." },
        { h: "Sources of GIS data" },
        { ul: ["Land surveying: ground-based measurement of features and positions", "Remote sensing: gathering data about the earth's surface from satellites or aircraft, without direct contact", "Map digitizing: converting existing paper maps into digital form", "Map scanning: creating a digital image of an existing map"] },
        { h: "Applications of GIS" },
        { table: { head: ["Area of use", "Example application"], rows: [["Defence", "Planning military operations and monitoring borders"], ["Agriculture", "Mapping soil types, crop monitoring, and planning irrigation"], ["Rural development", "Planning the location of roads, schools and clinics"], ["Urban planning", "Zoning, traffic management and utility mapping"], ["Disaster management", "Mapping flood plains and tracking hazards"]] } },
        { h: "Problems with GIS in Nigeria" },
        { ul: ["High cost of hardware, software and training", "Shortage of skilled personnel", "Inadequate and outdated base data for many areas", "Poor and unreliable electricity and internet infrastructure", "Low awareness and slow adoption by government agencies"] },
        { tip: "Remote sensing means gathering data WITHOUT physical contact with the area (from satellites or aircraft). Land surveying, by contrast, means measuring directly on the ground." }
      ],
      fastTips: [
        "GIS captures, stores, analyses and displays data tied to a specific location, often shown as layered digital maps.",
        "GIS data sources include land surveying, remote sensing, map digitizing and map scanning.",
        "High cost, shortage of skilled personnel, and poor infrastructure are the main problems facing GIS use in Nigeria."
      ],
      questions: []
    },
    {
      id: "statsinterpretation",
      title: "Interpretation of statistical data, maps and diagrams",
      summary: "Reading and computing information from tables, bar charts, pie charts, line graphs and simple statistical diagrams.",
      lesson: [
        { h: "Why geographers use statistical tools" },
        { p: "Geographers often present data, such as rainfall figures, population counts or crop output, as tables, charts and diagrams, since these make large amounts of information easier to compare, describe and interpret quickly." },
        { h: "Common diagram types" },
        { table: { head: ["Diagram", "Best used for"], rows: [["Bar chart", "Comparing values across categories, such as rainfall by month"], ["Pie chart", "Showing how a total is divided into proportional shares, such as land use types"], ["Line graph", "Showing a trend or change over time, such as population growth over decades"], ["Pictograph", "Using simple pictures or symbols to represent quantities"]] } },
        { h: "Computing quantitative information" },
        { p: "To read a pie chart's share as a percentage, measure the angle of that slice (out of 360°) and divide by 360, then multiply by 100. To compute a simple average from a table, add all the values and divide by the number of items." },
        { formula: ["Percentage share of a pie chart slice = (angle of slice ÷ 360°) × 100", "Average = sum of all values ÷ number of values"] },
        { example: { q: "A pie chart shows that a 90° slice represents the share of land used for cocoa farming out of the total land use. What percentage of the land is used for cocoa?", steps: "Percentage = (90 ÷ 360) × 100 = 25.", a: "25 percent of the land." } },
        { h: "Interpreting the data" },
        { p: "When interpreting a diagram, always check what the axes or legend represent, note the units used, and describe the overall pattern (rising, falling, highest, lowest) before drawing a conclusion, rather than just reading off individual figures." },
        { tip: "Before computing anything from a chart, always check its scale, units and what one unit or one degree represents. Many errors come from skipping this step." }
      ],
      fastTips: [
        "Bar charts compare categories; pie charts show proportional shares; line graphs show trends over time.",
        "A pie chart slice's percentage share = (its angle ÷ 360°) × 100.",
        "Always check a diagram's axes, legend and units before reading or computing values from it."
      ],
      questions: []
    },
    {
      id: "mapreading",
      title: "Map reading and interpretation",
      summary: "Types and uses of maps, drawing a relief profile, intervisibility, and identifying physical and human features on topographical maps.",
      lesson: [
        { h: "Types and uses of maps" },
        { table: { head: ["Type of map", "Main use"], rows: [["Topographical map", "Shows relief, drainage, settlements and other features of an area in detail"], ["Political map", "Shows boundaries of countries, states or regions"], ["Physical map", "Shows natural features such as relief, rivers and vegetation"], ["Thematic map", "Shows a specific theme, such as population density or rainfall"]] } },
        { h: "Relief and the profile diagram" },
        { p: "A relief (cross-section) profile is a side-on drawing of the shape of the land along a chosen line on a map, built by transferring the height of each contour line the chosen line crosses onto a graph, then joining the points with a smooth curve. It shows hills, valleys and slopes more clearly than the contour lines alone." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 200\" class=\"dg\" role=\"img\" aria-label=\"Relief profile drawn from contour lines\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"192\" rx=\"10\" class=\"dg-box\"/><line x1=\"40\" y1=\"170\" x2=\"330\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 40 170 L 90 150 L 140 90 L 190 60 L 240 100 L 290 150 L 330 170\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.4\"/><text x=\"160\" y=\"48\" class=\"dg-t dg-b\">Summit</text><text x=\"26\" y=\"186\" class=\"dg-t\">A</text><text x=\"320\" y=\"186\" class=\"dg-t\">B</text></svg>", caption: "A relief profile from point A to point B, built by plotting each contour height the line crosses." } },
        { h: "Intervisibility" },
        { p: "Intervisibility is whether two points can be seen from one another, given the shape of the land between them. Two points are intervisible if no higher ground (such as a hill) lies directly on the line of sight between them; they are NOT intervisible if a hill or ridge blocks the view. This is checked by drawing a straight line between the two points on the map and comparing the heights of any high ground that the line crosses." },
        { h: "Physical and human features on topographical maps" },
        { p: "Physical features include relief (shown by contours and spot heights), rivers and other drainage, and vegetation (shown by conventional symbols). Human features include settlements, roads and railways, farmland, administrative boundaries, and other built structures, usually shown with a standard set of map symbols explained in the map's key (legend)." },
        { tip: "To check intervisibility quickly, draw the relief profile between the two points, then draw a straight sight line between them on that profile. If the ground profile rises above the sight line anywhere in between, the points are NOT intervisible." }
      ],
      fastTips: [
        "A relief profile is built by plotting the height of every contour a chosen line crosses, then joining the points into a smooth curve.",
        "Two points are intervisible only if no higher ground blocks the direct line of sight between them.",
        "A topographical map's key (legend) explains the symbols used for both physical features (rivers, relief) and human features (roads, settlements)."
      ],
      questions: []
    },
    {
      id: "nigeriaoutline",
      title: "Broad outline of Nigeria",
      summary: "Nigeria's location, size, political divisions, ethnic groups, population pattern, migration, and the uses and conservation of natural resources.",
      lesson: [
        { h: "Location, size and political divisions" },
        { p: "Nigeria lies in West Africa on the Gulf of Guinea, roughly between latitudes 4°N and 14°N and longitudes 3°E and 15°E, covering an area of about 923,768 square kilometres. It is divided into 36 states and the Federal Capital Territory, Abuja, which has been the capital since 1991, grouped into six geopolitical zones: North West, North East, North Central, South West, South South and South East." },
        { h: "Boundaries and neighbours" },
        { p: "Nigeria shares borders with Benin Republic to the west, Niger Republic to the north, Chad to the north east (across Lake Chad), and Cameroon to the east, with the Atlantic Ocean (Gulf of Guinea) to the south." },
        { h: "Ethnic groups and their distribution" },
        { p: "Nigeria has over 250 ethnic groups. The three largest are the Hausa-Fulani, concentrated mainly in the north; the Yoruba, concentrated mainly in the south west; and the Igbo, concentrated mainly in the south east. Numerous other groups, sometimes called minority groups, are found across the country, including the Ijaw, Kanuri, Ibibio, Tiv, Edo, Nupe and Fulani (pastoralist) communities, among many others." },
        { h: "Physical setting and its effect on human activities" },
        { p: "Nigeria's relief, climate, vegetation and drainage shape human activity: the fertile river valleys and plains support farming, the savanna north supports livestock rearing and grain farming, the forested south supports tree crop farming and timber, and the coastline and rivers support fishing, trade and transport. Mineral resources such as crude oil in the Niger Delta and tin on the Jos Plateau have shaped settlement and economic activity in those areas." },
        { h: "Pattern of population distribution and migration" },
        { p: "Population is unevenly distributed, with denser settlement around the south west (Lagos and its region), the south east, and parts of the north around Kano, generally following areas of fertile land, trade activity, and urban opportunity, while some middle belt and far northern areas are more sparsely settled. Migration within Nigeria includes rural-to-urban movement, driven by push factors (poor services, unemployment, insecurity in rural areas) and pull factors (jobs, schools, better infrastructure in cities), as well as seasonal movement, such as pastoralist herding and farm labour migration." },
        { h: "Natural resources: types, distribution, uses and conservation" },
        { p: "Nigeria's natural resources include crude oil and natural gas (Niger Delta), tin and columbite (Jos Plateau), coal (Enugu), limestone (several states), iron ore (Itakpe), and agricultural resources such as cocoa, oil palm, groundnut and cotton. These resources are used for export earnings, raw materials for industry, energy, and local livelihoods. Conservation measures include regulating mining and oil extraction, afforestation to counter deforestation linked to resource extraction, and pollution control, especially in the oil-producing Niger Delta." },
        { tip: "When a question asks for Nigeria's political divisions, remember: 36 states plus the Federal Capital Territory, Abuja, usually grouped into six geopolitical zones." }
      ],
      fastTips: [
        "Nigeria has 36 states plus the FCT, Abuja, grouped into six geopolitical zones.",
        "The three largest ethnic groups are Hausa-Fulani (north), Yoruba (south west) and Igbo (south east), among 250+ ethnic groups overall.",
        "Population is denser in the south west, south east and around Kano, and sparser in parts of the middle belt and far north."
      ],
      questions: []
    },
    {
      id: "nigeriaeconomic",
      title: "Economic and human geography of Nigeria",
      summary: "Nigeria's farming systems, manufacturing, transport and communication, trade, and tourism.",
      lesson: [
        { h: "Farming systems in Nigeria" },
        { table: { head: ["System", "Key feature"], rows: [["Shifting cultivation", "A plot is farmed for a few years then abandoned to regain fertility, while a new plot is cleared"], ["Bush fallowing", "Similar to shifting cultivation, but the farmer returns to the same plots in a planned rotation"], ["Mixed farming", "Crop growing combined with livestock rearing on the same farm"], ["Mixed cropping", "Growing more than one crop on the same piece of land at the same time"], ["Plantation agriculture", "Large scale, often mechanised cultivation of a single cash crop, such as oil palm or rubber estates"], ["Irrigation farming", "Farming using artificially supplied water, common in the drier north, such as around Lake Chad and the Hadejia-Nguru wetlands"]] } },
        { h: "Crops produced and problems encountered" },
        { p: "Nigeria produces food crops such as yam, cassava, maize, rice and millet, and cash crops such as cocoa (south west), oil palm (south), rubber (south), groundnut and cotton (north). Problems include dependence on rainfall, pests and diseases, poor storage and processing facilities, fragmented land holdings, and low mechanisation." },
        { h: "Manufacturing industries" },
        { p: "Major manufacturing centres include Lagos (varied light industries, food processing, textiles), Kano (textiles, groundnut processing), Port Harcourt and Warri (petrochemicals), Aba (light manufacturing and crafts), and Enugu (coal-related and other industries). Factors of industrial location include nearness to raw materials and markets, availability of power, labour and capital, and transport links. Problems associated with these industries include unreliable power supply, poor transport infrastructure, high production costs, and heavy reliance on imported machinery." },
        { h: "Transportation and communication" },
        { p: "Transport and communication are closely related, since both move goods, people or information between places; good transport (roads, railways, waterways, air routes) supports trade, while communication (telecommunications, postal services, the internet) supports coordination of that trade and daily life. Road transport carries the bulk of Nigeria's goods and passengers, rail is more limited, water transport is important along the coast and the Niger-Benue system, and air transport links major cities. Each mode has advantages (road: flexible, reaches most areas; rail: cheap for bulk, heavy goods; water: cheap for bulk, limited to navigable routes; air: fast, but costly) and disadvantages accordingly." },
        { h: "Regional and international trade" },
        { p: "Nigeria trades regionally with other West African countries, especially under ECOWAS, exchanging agricultural produce, manufactured goods and livestock, and internationally, where crude oil dominates exports, alongside some agricultural produce such as cocoa, while imports are mainly manufactured goods, machinery, and refined petroleum products." },
        { h: "Tourism in Nigeria" },
        { p: "Tourist attractions include natural sites (such as the Obudu Mountain Resort, Yankari Game Reserve, and the Olumo Rock), historical and cultural sites (such as the Osun-Osogbo Sacred Grove and ancient city walls), and festivals (such as Durbar festivals and masquerade festivals). Tourism is important for foreign exchange, employment and infrastructure development, but faces problems such as poor access roads, insecurity in some regions, inadequate hotel and visitor facilities, and weak promotion; solutions include infrastructure investment, improved security, and stronger marketing of destinations." },
        { tip: "Do not confuse shifting cultivation (farmer abandons the land entirely for new land) with bush fallowing (farmer returns to the same land later in a planned cycle)." }
      ],
      fastTips: [
        "Shifting cultivation abandons old land for new; bush fallowing returns to the same land in a planned rotation.",
        "Lagos, Kano, Port Harcourt/Warri, Aba and Enugu are Nigeria's major manufacturing centres, each with its own specialty.",
        "Crude oil dominates Nigeria's exports; manufactured goods and machinery dominate its imports."
      ],
      questions: []
    },
    {
      id: "ecowas",
      title: "ECOWAS",
      summary: "The meaning, objectives, member states, advantages, disadvantages, problems and solutions of the Economic Community of West African States.",
      lesson: [
        { h: "Meaning and purpose" },
        { p: "ECOWAS (Economic Community of West African States) is a regional organisation of West African countries formed through the Treaty of Lagos in 1975, aimed mainly at promoting economic cooperation and integration among its member states." },
        { h: "Objectives" },
        { ul: ["Promote economic cooperation and integration among member states", "Establish a common market with free movement of goods, services, capital and people", "Encourage regional self-reliance and reduce dependence on non-African trade partners", "Promote peace, security and political stability in the sub-region", "Harmonise policies in areas such as agriculture, industry and monetary matters"] },
        { h: "Member states" },
        { p: "ECOWAS membership has included countries such as Nigeria, Ghana, Benin Republic, Togo, Cote d'Ivoire, Senegal, Mali, Burkina Faso, Niger Republic, Guinea, Guinea-Bissau, Sierra Leone, Liberia, The Gambia, Cabo Verde, and others across West Africa, making it one of the region's most significant economic blocs." },
        { h: "Advantages of ECOWAS" },
        { ul: ["Wider market for goods produced by member states", "Free movement of people, encouraging trade, labour mobility and tourism", "Joint efforts on peacekeeping and regional security, such as past ECOMOG interventions", "Shared infrastructure projects, such as regional roads and power pools", "Greater bargaining power for the region in international trade and diplomacy"] },
        { h: "Disadvantages and problems" },
        { ul: ["Member countries often produce similar goods, limiting the benefits of trade between them", "Weak infrastructure (roads, power, telecommunications) across the region limits actual integration", "Differences in official languages (English, French, Portuguese) and currencies complicate cooperation", "Political instability and occasional conflict in some member states disrupt cooperation", "Free movement of people has sometimes raised security concerns, such as cross-border crime"] },
        { h: "Prospects and solutions" },
        { p: "Proposed solutions to these problems include diversifying member economies so they produce complementary rather than competing goods, investing in regional infrastructure, working toward a single regional currency, strengthening regional security cooperation, and deepening political commitment to the free trade and movement provisions members have already agreed to." },
        { tip: "ECOWAS was founded in 1975 by the Treaty of Lagos. If a question gives another date or treaty name for ECOWAS, it is incorrect." }
      ],
      fastTips: [
        "ECOWAS was formed in 1975 through the Treaty of Lagos, mainly for West African economic cooperation and integration.",
        "Free movement of goods, services, capital and people is one of its central objectives.",
        "Similar economies among members, weak infrastructure, and differing languages and currencies are its most cited problems."
      ],
      questions: []
    }
  ]
};
