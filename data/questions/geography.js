// Geography questions in JAMB style, with generators for map and population calculations.
(function () {
  var M = "−";
  function c(q, a, b, d, e, expl, trap, vs, level) {
    var o = { q: q, options: [a, b, d, e], answer: 0, explanation: expl };
    if (trap) o.trap = trap;
    if (level) o.level = level;
    if (vs) o.variants = vs.map(function (v) { return { q: v[0], options: [v[1], v[2], v[3], v[4]], answer: 0, explanation: v[5] }; });
    return o;
  }
  function st(q, opts, ans, expl, trap, level) { var o = { q: q, options: opts, answer: ans, explanation: expl }; if (trap) o.trap = trap; if (level) o.level = level; return o; }
  var Q = {};

  Q.mapscale = [
    { gen: function (R, S) { var d = R.pick([4, 6, 8, 12, 15]), km = d / 2;
        return { q: "On a map of scale 1 : 50 000, two towns are " + d + " cm apart. What is the actual distance between them?", correct: S.num(km, 2) + " km", wrong: S.distract(S.num(km, 2) + " km", [S.num(d * 5, 2) + " km", S.num(d * 50, 2) + " km", S.num(d / 5, 2) + " km", S.num(d * 0.05, 2) + " km"]),
          explanation: "1 cm on the map is 50 000 cm on the ground, which is 0.5 km. So " + d + " cm is " + d + " × 0.5 = " + S.num(km, 2) + " km.", steps: ["1 cm stands for 50 000 cm = 500 m = 0.5 km.", "Multiply by " + d + ".", "Distance = " + S.num(km, 2) + " km."], trap: "Change centimetres to kilometres carefully: divide by 100 000, not by 1 000." }; } },
    { gen: function (R, S) { var k = R.pick([2, 5, 10, 4]), n = k * 100000;
        return { q: "A map is drawn so that 1 cm represents " + k + " km. What is its representative fraction?", correct: "1 : " + S.comma(n), wrong: S.distract("1 : " + S.comma(n), ["1 : " + S.comma(k * 1000), "1 : " + S.comma(k * 10000), "1 : " + S.comma(k * 1000000), "1 : " + S.comma(k * 100)]),
          explanation: "1 km = 100 000 cm, so " + k + " km = " + S.comma(n) + " cm. The representative fraction is 1 : " + S.comma(n) + ".", steps: ["Change km to cm: " + k + " × 100 000.", "= " + S.comma(n) + " cm.", "RF = 1 : " + S.comma(n) + "."], trap: "There are 100 000 centimetres in a kilometre. Count the zeros." }; } },
    { gen: function (R, S) { var a = R.pick([8, 12, 20, 32]), area = a / 4;
        return { q: "On a map of scale 1 : 50 000, a farm covers " + a + " cm². What is its actual area in square kilometres?", correct: S.num(area, 2) + " km²", wrong: S.distract(S.num(area, 2) + " km²", [S.num(a / 2, 2) + " km²", S.num(a * 0.5, 2) + " km²", S.num(a * 25, 2) + " km²", S.num(a / 8, 2) + " km²"]),
          explanation: "1 cm is 0.5 km, so 1 cm² is 0.5 × 0.5 = 0.25 km². Then " + a + " × 0.25 = " + S.num(area, 2) + " km².", steps: ["Length scale: 1 cm = 0.5 km.", "Area scale: 1 cm² = 0.25 km².", a + " × 0.25 = " + S.num(area, 2) + " km²."], trap: "Area scales with the square of the length scale. Do not multiply by 0.5 only." }; } },
    { gen: function (R, S) { var b = R.pick([30, 45, 60, 75, 120, 150, 200, 240, 300, 330]), bb = b < 180 ? b + 180 : b - 180, f = function (x) { return String(x).padStart(3, "0") + "°"; };
        return { q: "The bearing of a school from a market is " + f(b) + ". What is the bearing of the market from the school?", correct: f(bb), wrong: S.distract(f(bb), [f(b), f((bb + 90) % 360), f((b + 90) % 360), f((bb + 270) % 360), f((360 - b) % 360)]),
          explanation: "A back bearing differs by 180°. " + (b < 180 ? f(b) + " + 180° = " + f(bb) : f(b) + " " + M + " 180° = " + f(bb)) + ".", steps: ["Back bearing = forward bearing ± 180°.", b < 180 ? "The bearing is below 180°, so add 180°." : "The bearing is above 180°, so subtract 180°.", "Answer: " + f(bb) + "."], trap: "Add 180° when the bearing is less than 180°, and subtract when it is more." }; } },
    { gen: function (R, S) { var d = R.pick([15, 30, 45, 60]), min = d * 4;
        return { q: "Two towns lie on the same line of latitude. The first is at longitude 3°E and the second is " + d + "° further east. By how many minutes is local time at the second town ahead of the first?", correct: min + " minutes", wrong: S.distract(min + " minutes", [d + " minutes", d * 15 + " minutes", d * 2 + " minutes", d * 60 + " minutes"]),
          explanation: "The Earth turns 360° in 24 hours, so 1° takes 4 minutes. " + d + "° × 4 = " + min + " minutes. Places to the east are ahead.", steps: ["15° equals 1 hour, so 1° equals 4 minutes.", d + " × 4 = " + min + " minutes.", "East means ahead in time."], trap: "Time is ahead going east and behind going west." }; } },
    c("On a topographical map, contour lines that are very close together show", "a steep slope", "a gentle slope", "a flat plain", "a river valley", "Close contours mean the height changes quickly over a short distance, which is a steep slope.", "Wide spacing means a gentle slope. Close spacing means a steep slope.",
      [["Contour lines spaced far apart on a map represent", "a gentle slope", "a steep slope", "a cliff", "a lake", "Large horizontal gaps for the same height change mean a gentle slope."]]),
    st("Which of the following statements about grid references are correct? I. Eastings are read before northings. II. A six figure reference locates a point more exactly than a four figure reference. III. Northings are the vertical grid lines.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Remember: along the corridor and then up the stairs. Eastings first, then northings. III is false because eastings are the vertical lines and northings are the horizontal lines.", "Eastings are the vertical lines that give an easting value. Do not reverse them."),
    c("Which of these is NOT a method of showing relief on a map?", "Compass rose", "Contours", "Spot heights", "Hachures", "A compass rose shows direction. Contours, spot heights and hachures show relief.", "In a NOT question, three options do the same job. Find the odd one.",
      [["Which of the following does NOT show height on a map?", "Scale line", "Spot height", "Contour", "Layer colouring", "A scale line shows distance. The others show height."]]),
    c("The line of 0° longitude passes through", "Greenwich", "Lagos", "Cairo", "Accra", "The prime meridian passes through Greenwich in London. Accra is close to it, but it is not on the line.", "Ghana lies near the prime meridian. The line is named after Greenwich."),
    c("A map has a scale of 1 : 100 000. Which statement is correct?", "It is a smaller scale than 1 : 50 000", "It is a larger scale than 1 : 50 000", "It shows more detail than 1 : 50 000", "1 cm represents 100 m", "The bigger the number after the colon, the smaller the scale. 1 : 100 000 shows less detail than 1 : 50 000, and 1 cm stands for 1 km.", "Large scale means large detail, which is a small number after the colon.", null, "uni"),
    c("The gradient of a slope that rises 100 m over a horizontal distance of 2 km is", "1 in 20", "1 in 2", "1 in 200", "1 in 50", "Convert both to metres. 2 km = 2 000 m. Gradient = 100 : 2 000 = 1 : 20.", "Use the same unit for the rise and the distance before you divide.")
  ];

  Q.weather = [
    { gen: function (R, S) { var T = R.pick([26, 28, 30, 32]), h = R.pick([1000, 2000, 3000, 4000]), t = T - 6.5 * h / 1000;
        return { q: "The temperature at sea level is " + T + " °C. If temperature falls by 6.5 °C for every 1 000 m of height, what is the temperature at " + S.comma(h) + " m above sea level?", correct: S.num(t, 1) + " °C", wrong: S.distract(S.num(t, 1) + " °C", [S.num(T - 6.5, 1) + " °C", S.num(T + 6.5 * h / 1000, 1) + " °C", S.num(T - h / 1000, 1) + " °C", S.num(t + 6.5, 1) + " °C"]),
          explanation: "The fall is 6.5 × " + h / 1000 + " = " + S.num(6.5 * h / 1000, 1) + " °C. So " + T + " " + M + " " + S.num(6.5 * h / 1000, 1) + " = " + S.num(t, 1) + " °C.", steps: ["Number of 1 000 m steps = " + h / 1000 + ".", "Total fall = 6.5 × " + h / 1000 + " = " + S.num(6.5 * h / 1000, 1) + " °C.", "Temperature = " + S.num(t, 1) + " °C."], trap: "The fall is for every 1 000 m. Multiply by the number of steps, not by the height in metres." }; } },
    { gen: function (R, S) { var mx = R.pick([34, 36, 38, 40]), mn = R.pick([20, 22, 24, 26]), r = mx - mn, mean = (mx + mn) / 2;
        return { q: "The highest temperature recorded in a day was " + mx + " °C and the lowest was " + mn + " °C. What is the diurnal range of temperature?", correct: r + " °C", wrong: S.distract(r + " °C", [mean + " °C", (mx + mn) + " °C", (r + 2) + " °C", (r - 2) + " °C"]),
          explanation: "Diurnal range is the highest minus the lowest in one day: " + mx + " " + M + " " + mn + " = " + r + " °C. The mean would be " + mean + " °C.", steps: ["Range = maximum " + M + " minimum.", mx + " " + M + " " + mn + " = " + r + " °C."], trap: "Range is a difference. The mean is the sum divided by two." }; } },
    c("The Harmattan in West Africa is", "a dry, dusty wind from the north east", "a wet wind from the south west", "a cold wind from the Atlantic", "a hot, wet wind from the Gulf of Guinea", "It blows from the Sahara in the dry season, roughly December to February, and carries dust. It is the north east trade wind in its dry form.", "South west winds from the Atlantic bring rain. The Harmattan is the opposite.",
      [["Which wind brings dust and low humidity to Nigeria between December and February?", "The Harmattan", "The south west monsoon", "The land breeze", "The sea breeze", "The Harmattan comes from the Sahara and is dry and dusty."]]),
    c("Rainfall that occurs when moist air is forced to rise over mountains is called", "relief rainfall", "convectional rainfall", "frontal rainfall", "cyclonic rainfall", "Moist air rising over high ground cools, condenses and falls as relief or orographic rain on the windward side.", "The leeward side is the rain shadow and is dry."),
    c("Which instrument is used to measure atmospheric pressure?", "Barometer", "Hygrometer", "Anemometer", "Rain gauge", "A barometer measures air pressure. A hygrometer measures humidity, an anemometer measures wind speed and a rain gauge measures rainfall.", "Match each instrument with what it measures."),
    st("Which of these statements about the Stevenson screen are correct? I. It is painted white. II. It has louvred sides for air circulation. III. It is placed in direct sunlight.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "The screen is white to reflect heat and louvred to let air pass. The thermometers must be shaded, so III is false.", "Instruments in a screen must be kept in the shade, not in the sun."),
    c("Isobars drawn close together on a weather map indicate", "strong winds", "calm weather", "heavy rainfall only", "high humidity", "Close isobars mean pressure changes quickly over a short distance, so the winds are strong.", "Isobars join places of equal pressure. Their spacing tells wind strength, as contours show slope."),
    c("The Intertropical Convergence Zone is where", "the north east and south west trade winds meet", "cold and warm ocean currents meet", "polar and temperate air meet", "the equator crosses the prime meridian", "The ITCZ, called the Intertropical Discontinuity in West Africa, is the zone where the tropical continental and tropical maritime air masses meet. Its movement north and south controls the seasons.", null),
    c("Which of these is NOT a form of precipitation?", "Dew point", "Hail", "Snow", "Drizzle", "Dew point is the temperature at which air becomes saturated. Hail, snow and drizzle are forms of precipitation.", "A NOT question tests definitions. Dew point is a temperature, not a form of rain.",
      [["Which of the following is NOT a form of precipitation?", "Humidity", "Sleet", "Rain", "Hail", "Humidity is the amount of water vapour in the air, not a form of falling water."]]),
    c("Compared with an area at the same latitude inland, a coastal area has", "a smaller annual range of temperature", "a larger annual range of temperature", "higher day temperatures", "lower humidity", "Water heats and cools slowly, so coasts have cooler summers, milder winters and a smaller range of temperature.", null, null, "uni")
  ];

  Q.landforms = [
    { gen: function (R, S) { var r = R.pick([100, 200, 250]), d = R.pick([2, 4, 6]), n = d * 1000 / r;
        return { q: "A road rises " + r + " m over a horizontal distance of " + d + " km. What is its gradient?", correct: "1 in " + S.num(n, 1), wrong: S.distract("1 in " + S.num(n, 1), ["1 in " + S.num(d, 1), "1 in " + S.num(n * 2, 1), "1 in " + S.num(n / 2, 1), "1 in " + S.num(r / d, 1)]),
          explanation: "Change " + d + " km to " + d * 1000 + " m. Gradient = " + r + " : " + d * 1000 + " = 1 : " + S.num(n, 1) + ".", steps: ["Convert the distance to metres: " + d * 1000 + " m.", "Divide: " + d * 1000 + " ÷ " + r + " = " + S.num(n, 1) + ".", "Gradient is 1 in " + S.num(n, 1) + "."], trap: "Always use the same units for the rise and the distance." }; } },
    c("Which of these is a metamorphic rock?", "Marble", "Granite", "Sandstone", "Basalt", "Marble forms when limestone is changed by heat and pressure. Granite and basalt are igneous and sandstone is sedimentary.", "Metamorphic rocks are changed rocks. Remember the pairs: limestone to marble, shale to slate."),
    c("Limestone changes to which metamorphic rock?", "Marble", "Slate", "Gneiss", "Quartzite", "Limestone becomes marble. Shale becomes slate, granite becomes gneiss and sandstone becomes quartzite.", "Learn the four pairs together.",
      [["Under heat and pressure, shale is changed into", "slate", "marble", "quartzite", "gneiss", "Shale becomes slate."]]),
    st("Which of these statements about igneous rocks are correct? I. They form from cooled magma or lava. II. Basalt is an extrusive igneous rock. III. Granite is formed at the surface from lava.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Igneous rocks come from cooled magma or lava. Basalt cools quickly at the surface. Granite cools slowly underground, so it is intrusive. III is false.", "Extrusive cools fast on the surface and has small crystals. Intrusive cools slowly and has large crystals."),
    c("Fossils are most likely to be found in", "sedimentary rocks", "igneous rocks", "metamorphic rocks", "volcanic ash only", "Sedimentary rocks form in layers, which can bury and keep the remains of living things. Heat in igneous and metamorphic rocks destroys them.", "Heat destroys fossils, so look for rocks made without great heat."),
    c("The landform created when a meander is cut off from a river is", "an oxbow lake", "a waterfall", "a delta", "a levee", "When the neck of a meander is cut through, the old loop is cut off and forms an oxbow lake.", null),
    c("Which of these is NOT a feature of the lower course of a river?", "Waterfall", "Delta", "Floodplain", "Meander", "Waterfalls and rapids are found in the upper course where the river flows over hard rock. Meanders, floodplains and deltas belong to the lower course.", "Match each feature with the course where the river has the energy to make it.",
      [["Which of these is NOT found in the lower course of a river?", "V shaped valley", "Meander", "Floodplain", "Delta", "The V shaped valley belongs to the upper course."]]),
    c("A large, flat topped area of land raised above the surrounding land is a", "plateau", "ridge", "basin", "valley", "A plateau is high, with steep sides and a flat top. The Jos Plateau in Nigeria is an example.", null),
    c("The breakdown of rock in place by temperature changes without movement is called", "weathering", "erosion", "transportation", "deposition", "Weathering is in place. Erosion involves movement by wind, water or ice.", "If the broken rock moves away, it is erosion. If it stays, it is weathering.",
      [["Rock that is broken down where it lies, with no movement of the pieces, has undergone", "weathering", "erosion", "deposition", "transportation", "Weathering takes place in situ. Erosion carries the material away."]]),
    c("Which of these landforms is formed by faulting?", "A rift valley", "A delta", "A sand dune", "An oxbow lake", "A rift valley forms when a block of land drops between two faults, as in the East African Rift Valley.", "Fold mountains come from compression. Rift valleys come from faulting.", null, "uni")
  ];

  Q.population = [
    { gen: function (R, S) { var p = R.pick([120000, 250000, 480000, 900000]), a = R.pick([50, 100, 200, 300]), d = p / a;
        return { q: "A district has " + S.comma(p) + " people living in an area of " + a + " km². What is the population density?", correct: S.comma(d) + " persons per km²", wrong: S.distract(S.comma(d) + " persons per km²", [S.comma(p * a) + " persons per km²", S.comma(d * 2) + " persons per km²", S.comma(d / 2) + " persons per km²", S.comma(p / 10 / a) + " persons per km²"]),
          explanation: "Density = population ÷ area = " + S.comma(p) + " ÷ " + a + " = " + S.comma(d) + " persons per km².", steps: ["Density = population ÷ area.", S.comma(p) + " ÷ " + a + ".", "= " + S.comma(d) + " persons per km²."], trap: "Divide the population by the area. Multiplying them has no meaning." }; } },
    { gen: function (R, S) { var b = R.pick([38, 42, 45, 50]), dth = R.pick([10, 12, 15, 18]), g = (b - dth) / 10;
        return { q: "A country has a birth rate of " + b + " per 1 000 and a death rate of " + dth + " per 1 000. Ignoring migration, what is its annual rate of natural increase?", correct: S.num(g, 1) + "%", wrong: S.distract(S.num(g, 1) + "%", [S.num(g * 10, 1) + "%", S.num((b + dth) / 10, 1) + "%", S.num((b - dth) / 100, 2) + "%", S.num(g + 1, 1) + "%"]),
          explanation: "Natural increase = birth rate " + M + " death rate = " + b + " " + M + " " + dth + " = " + (b - dth) + " per 1 000. As a percentage this is " + (b - dth) + " ÷ 10 = " + S.num(g, 1) + "%.", steps: ["Subtract: " + b + " " + M + " " + dth + " = " + (b - dth) + " per 1 000.", "Divide by 10 to change per 1 000 into a percentage.", "Answer: " + S.num(g, 1) + "%."], trap: "Per 1 000 becomes a percentage when you divide by 10." }; } },
    { gen: function (R, S) { var w = R.pick([500, 600, 800, 1000]), y = R.pick([200, 300, 400]), o = R.pick([50, 100, 150]), dr = (y + o) / w * 100;
        return { q: "In a population of working age " + w + " people, there are " + y + " children and " + o + " old people. What is the dependency ratio?", correct: S.num(dr, 1) + "%", wrong: S.distract(S.num(dr, 1) + "%", [S.num(w / (y + o) * 100, 1) + "%", S.num((y + o) / (w + y + o) * 100, 1) + "%", S.num(y / w * 100, 1) + "%", S.num(o / w * 100, 1) + "%"]),
          explanation: "Dependency ratio = (young + old) ÷ working age × 100 = (" + y + " + " + o + ") ÷ " + w + " × 100 = " + S.num(dr, 1) + "%.", steps: ["Dependants = " + y + " + " + o + " = " + (y + o) + ".", "Divide by the working age group: " + (y + o) + " ÷ " + w + ".", "Multiply by 100: " + S.num(dr, 1) + "%."], trap: "The dependants are divided by the working group, not by the whole population." }; } },
    c("A population pyramid with a wide base and a narrow top suggests", "a high birth rate and a short life expectancy", "a low birth rate and a long life expectancy", "a stable population", "an ageing population", "A wide base means many young people. A narrow top means few old people, which is typical of developing countries.", "Look at the base for birth rate and at the top for life expectancy."),
    c("A settlement in which houses are built close together around a central point is described as", "nucleated", "dispersed", "linear", "scattered", "Nucleated settlements are clustered. Dispersed settlements have houses far apart, and linear settlements stretch along a road or river.", null,
      [["Houses built in a long line along a road or river form a", "linear settlement", "nucleated settlement", "dispersed settlement", "dormitory settlement", "Linear settlements follow a line such as a road or river."]]),
    st("Which of these are push factors in rural to urban migration? I. Lack of jobs in the village. II. Poor social amenities. III. Better schools in the city.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Push factors are bad conditions at the place of origin. Better schools in the city are a pull factor, so III is wrong.", "Push drives people out of the origin. Pull attracts them to the destination."),
    c("Which of these is NOT a likely effect of rapid urbanisation?", "Reduction of pressure on housing", "Traffic congestion", "Growth of slums", "Pressure on water supply", "Rapid urbanisation raises housing demand, so reduced pressure on housing is not an effect.", "Check the direction in a NOT question. Urbanisation raises the pressure, not reduces it.",
      [["All of these result from rapid urban growth EXCEPT", "a fall in the demand for houses", "overcrowding", "pollution", "growth of informal settlements", "Urban growth raises demand for houses."]]),
    c("The site of a settlement refers to", "the actual land on which it is built", "its position relative to other places", "its population size", "its function", "Site is the ground the settlement stands on. Situation is its position compared with the surroundings.", "Site is the spot. Situation is the setting.", null, "uni"),
    c("A census is", "an official count of a country's population", "a record of births only", "a record of deaths only", "a survey of farm size", "A census counts all people at a given time and records details such as age, sex and occupation.", null)
  ];

  Q.nigeria = [
    c("The Niger and Benue rivers meet at", "Lokoja", "Onitsha", "Jebba", "Makurdi", "The confluence of the Niger and Benue is at Lokoja, in Kogi State.", "Makurdi is on the Benue and Onitsha is on the Niger. They are not the meeting point.",
      [["The meeting point of the River Niger and the River Benue is near", "Lokoja", "Lagos", "Kano", "Calabar", "The two rivers join at Lokoja."]]),
    c("Nigeria's highest mountain is", "Chappal Waddi", "Mount Cameroon", "Jos Plateau", "Obudu Plateau", "Chappal Waddi in Taraba State stands at about 2 419 m. Mount Cameroon is in Cameroon, and the Jos Plateau is a plateau.", null),
    c("Tin and columbite in Nigeria are mined mainly on the", "Jos Plateau", "Niger Delta", "Chad Basin", "Sokoto Plains", "Tin and columbite are found on the Jos Plateau.", null),
    c("Coal in Nigeria is found mainly around", "Enugu", "Sokoto", "Kano", "Lagos", "Coal was first mined at Enugu, which stands on the Udi Plateau coalfield.", null),
    c("Which of these crops is NOT grown mainly in the northern part of Nigeria?", "Cocoa", "Groundnut", "Millet", "Cotton", "Cocoa needs heavy rainfall and is grown in the south west. Groundnut, millet and cotton grow in the drier north.", "Link crops to rainfall: cocoa and oil palm to the south, groundnut, millet and cotton to the north.",
      [["Which of these crops is grown mainly in the south of Nigeria?", "Oil palm", "Groundnut", "Millet", "Sorghum", "Oil palm needs heavy rainfall and is grown in the south."]]),
    st("Which of the following statements about the Nigerian vegetation belts are correct? I. The mangrove forest is found along the coast. II. The Sudan savanna lies north of the Guinea savanna. III. The Sahel is the wettest belt.", ["I and II only", "II and III only", "I and III only", "I, II and III"], 0,
      "Vegetation changes from the coast northward: mangrove and rainforest, Guinea savanna, Sudan savanna and Sahel. The Sahel is the driest, so III is false.", "Rainfall decreases from south to north, so the northern belts are drier."),
    c("Petroleum was first discovered in commercial quantities in Nigeria at", "Oloibiri", "Warri", "Port Harcourt", "Bonny", "Oil was found in commercial quantity at Oloibiri in 1956, and exports began in 1958.", "Oloibiri, in the Niger Delta, is the answer. Port Harcourt is the major refinery city."),
    c("The dam on the River Niger that supplies hydroelectric power in Niger State is", "Kainji", "Shiroro", "Oyan", "Tiga", "Kainji Dam is on the River Niger. Shiroro is on the Kaduna River, and Tiga is on the Kano River.", "Identify the river each dam stands on.", null, "uni"),
    c("Which of these is a seaport in Nigeria?", "Apapa", "Kaduna", "Jos", "Ilorin", "Apapa and Tin Can Island in Lagos are major seaports. The other cities are inland.", null),
    c("The capital of Nigeria is", "Abuja", "Lagos", "Kaduna", "Ibadan", "Abuja became the capital in 1991, replacing Lagos.", "Lagos is the largest city, but it is not the capital.")
  ];

  Q.earthplanet = [
    c("The earth rotates on its own axis once approximately every", "24 hours", "365¼ days", "27 days", "30 days", "Rotation takes about 24 hours and causes day and night.", "365¼ days is the period of REVOLUTION, not rotation."),
    c("The earth's movement around the sun, taking about 365¼ days, is called", "revolution", "rotation", "longitude", "latitude", "Revolution is the earth's orbit around the sun, taking about one year.", null),
    c("Lines running parallel to the equator, used to measure position north or south, are called", "latitudes", "longitudes", "meridians", "contours", "Latitudes run parallel to the equator and measure north-south position.", "Meridians (longitudes) instead run from pole to pole."),
    st("Which of these is evidence that the earth is round? I. Ships disappear hull first over the horizon. II. Its shadow on the moon during a lunar eclipse is circular. III. All places on earth have the same local time.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. Local time differs by longitude, which is itself evidence of the earth's shape and rotation, not evidence of a round earth on its own."),
    c("A place at longitude 30°E is how many hours ahead of Greenwich (0°)?", "2 hours", "1 hour", "3 hours", "4 hours", "Time difference = 30 ÷ 15 = 2 hours, and since it is east of Greenwich, it is ahead.", "Always divide the longitude difference by 15 to get hours.", null, "uni")
  ];

  Q.denudation = [
    c("The breakdown of rock in place, without any movement, is called", "weathering", "erosion", "deposition", "transportation", "Weathering breaks rock down where it lies. Erosion involves removal and movement by an agent.", "If the question mentions movement, the answer is erosion, not weathering."),
    c("The peeling off of a rock's outer layers after repeated heating by day and cooling at night is called", "exfoliation", "carbonation", "oxidation", "frost shattering", "Exfoliation is caused by alternating heating and cooling of rock surfaces.", "Frost shattering instead involves water freezing and expanding in cracks."),
    c("Rainwater containing dissolved carbon dioxide dissolving limestone is an example of", "carbonation", "exfoliation", "frost shattering", "soil creep", "Carbonation is a chemical weathering process that dissolves limestone.", null),
    c("The very slow downslope movement of soil, often shown by tilted fences and trees, is called", "soil creep", "a landslide", "a mudflow", "erosion", "Soil creep is extremely slow mass movement, revealed over time by tilted objects on a slope.", "Landslides and mudflows are much faster forms of mass movement."),
    c("Deposition occurs mainly when a transporting agent", "loses energy (slows down)", "gains more energy", "freezes completely", "increases in volume", "Deposition happens when an agent like a river or wind can no longer carry its load because it has slowed down.", null, null, "uni")
  ];

  Q.volcanismearthquakes = [
    c("The point inside the earth where an earthquake's energy is released is called the", "focus", "epicentre", "crater", "vent", "The focus is the underground point of energy release.", "The epicentre is the point on the SURFACE directly above the focus, not underground."),
    c("The point on the earth's surface directly above an earthquake's focus is called the", "epicentre", "focus", "crater", "fault", "The epicentre lies on the surface directly above the focus and usually experiences the strongest shaking.", null),
    c("A volcano that has not erupted in a long time but could erupt again is described as", "dormant", "active", "extinct", "dead", "A dormant volcano is inactive for now but capable of erupting again.", "An extinct volcano is NOT expected to erupt again."),
    c("Magma rises to the surface of a volcano through its", "vent", "crater", "caldera", "fault", "The vent is the channel through which magma rises from the magma chamber to the crater.", null),
    c("Which of these is a well known active volcano near Nigeria's border?", "Mount Cameroon", "Mount Fuji", "Mount Vesuvius", "Mount Etna", "Mount Cameroon lies near Nigeria's eastern border and is a well known active volcano.", null, null, "uni")
  ];

  Q.waterbodies = [
    c("A warm ocean current flows", "from the tropics toward higher (polar) latitudes", "from the poles toward the tropics", "only along the equator", "only in the Pacific Ocean", "Warm currents, like the Gulf Stream, flow from low (tropical) latitudes toward higher latitudes.", "Cold currents flow the opposite way, from high latitudes toward the tropics."),
    c("A lake formed when a river meander is cut off is called a", "oxbow lake", "crater lake", "rift valley lake", "man-made lake", "An oxbow lake forms when a meander bend is cut off from the main river channel.", null),
    c("Kainji Lake, on the River Niger, is an example of a", "man-made (artificial) lake", "crater lake", "rift valley lake", "oxbow lake", "Kainji Lake formed behind the Kainji Dam, making it an artificial lake.", "Rift valley lakes, like Lake Tanganyika, form by faulting, not by damming."),
    st("Which of these describe the upper course of a river? I. Fast flow over a steep gradient. II. V-shaped valley. III. A flat flood plain and delta.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III describes the LOWER course, not the upper course."),
    c("The Benguela Current, which cools the coast of south west Africa, is an example of a", "cold current", "warm current", "tidal current", "river current", "The Benguela Current flows from colder southern latitudes toward the tropics, cooling the coast.", null, null, "uni")
  ];

  Q.vegetation = [
    c("The strongest single factor controlling the type of natural vegetation in an area is", "climate (especially rainfall)", "human population", "relief alone", "soil colour", "Climate, especially the amount and distribution of rainfall, is the main control on natural vegetation type.", null),
    c("The stable, mature plant community reached at the end of succession is called the", "climax vegetation", "pioneer vegetation", "secondary vegetation", "derived savanna", "Climax vegetation is the final, stable stage of vegetation succession.", "Pioneer plants, like lichens and mosses, are the FIRST stage, not the last."),
    st("Moving from the coast toward the Sahara, which is the correct order of vegetation zones? I. Mangrove swamp, rainforest, guinea savanna, sudan savanna, sahel savanna. II. Sahel savanna, sudan savanna, guinea savanna, rainforest, mangrove swamp. III. Rainforest, mangrove swamp, sahel savanna, guinea savanna, sudan savanna.", ["I only", "II only", "III only", "I and II only"], 0, "Only statement I gives the correct order from the wetter coast to the drier Sahara margin.", null),
    c("The spread of desert-like conditions, especially at the Sahel margin, is called", "desertification", "afforestation", "succession", "carbonation", "Desertification is the spread of desert-like conditions, often worsened by drought and overuse of land.", "Afforestation is the OPPOSITE process: planting new trees.", null, "uni")
  ];

  Q.soils = [
    c("The dark, humus-rich topsoil layer of a soil profile is called", "Horizon A", "Horizon B", "Horizon C", "Bedrock", "Horizon A is the topsoil, rich in organic matter (humus).", "Horizon B is the subsoil, below the topsoil."),
    c("A red, iron-rich tropical soil that hardens when exposed to air is called", "laterite", "alluvial soil", "forest (ferrallitic) soil", "ferruginous soil", "Laterite is red, rich in iron and aluminium oxides, and hardens on exposure to air.", null),
    c("Soil deposited by rivers along flood plains and deltas, usually very fertile, is called", "alluvial soil", "laterite", "ferruginous soil", "forest soil", "Alluvial soil is deposited by rivers and is among the most fertile soil types.", null),
    st("Which of these are factors of soil formation? I. Parent rock. II. Climate. III. The type of currency used locally.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is unrelated to soil formation; parent rock and climate are genuine factors.", null, "uni")
  ];

  Q.environmentalresources = [
    c("A resource that can be replenished naturally within a human timescale is called", "renewable", "non-renewable", "exhaustible", "fossil", "Renewable resources, like forests and fresh water, can be replaced naturally if used carefully.", "Non-renewable resources, like crude oil, cannot be replaced once used up."),
    c("Crude oil, coal and natural gas are examples of", "non-renewable resources", "renewable resources", "recyclable resources only", "biological resources", "These fossil fuels exist in fixed quantities and cannot be replaced once used up.", null),
    c("Planting new trees or replanting cleared areas is called", "afforestation", "deforestation", "desertification", "overgrazing", "Afforestation is the planting of new forests, a key conservation method.", "Deforestation is the OPPOSITE: clearing forest."),
    st("Which of these are commonly cited problems of environmental conservation? I. Poverty. II. Weak enforcement of laws. III. An excess of conservation funding everywhere.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false and is the opposite of a real problem; funding for conservation is usually limited, not excessive.", null, "uni")
  ];

  Q.environmentalhazards = [
    c("A sudden release of stress along a fault in the earth's crust causes", "an earthquake", "a flood", "a drought", "desertification", "Earthquakes result from a sudden release of built-up stress along a fault.", null),
    c("Which of these is a man-induced (human-caused) environmental hazard?", "Pollution from industrial waste", "A volcanic eruption", "An earthquake", "A naturally occurring drought", "Pollution results mainly from human activity, unlike volcanic eruptions and earthquakes, which are natural.", "Volcanic eruptions and earthquakes are NATURAL hazards, with physical, not human, triggers."),
    c("In a land ecosystem, green plants that make their own food through photosynthesis are called", "producers", "consumers", "decomposers", "predators", "Producers are green plants that make their own food, forming the base of the ecosystem.", null),
    c("Bacteria and fungi that break down dead matter and return nutrients to the soil are called", "decomposers", "producers", "consumers", "herbivores", "Decomposers break down dead organic matter, recycling nutrients back into the soil.", null, null, "uni")
  ];

  Q.economicactivities = [
    c("Farming, fishing and mining belong to which sector of economic activity?", "Primary", "Secondary", "Tertiary", "Quaternary", "Primary activities take raw materials directly from nature.", "Secondary activities process materials; tertiary activities provide services."),
    st("Which of these are factors of industrial location? I. Nearness to raw materials. II. Nearness to market. III. The phase of the moon.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is irrelevant; nearness to raw materials and markets are genuine factors of industrial location."),
    c("Which of these is a commonly cited problem of industrialization in tropical Africa?", "Unreliable power supply", "Abundant skilled labour everywhere", "Excess local demand for all goods", "Too much modern infrastructure", "Unreliable power supply is consistently cited as a major problem facing industrialization in tropical Africa.", "The other options describe the opposite of real, commonly cited problems."),
    c("Developing countries typically export mostly", "primary products (raw materials and agricultural produce)", "advanced manufactured goods", "digital services only", "nothing, since they mainly import", "Developing countries typically export primary products and import manufactured goods.", null, null, "uni")
  ];

  Q.settlement = [
    c("A settlement pattern where houses are grouped closely together around a central point is called", "nucleated", "dispersed", "linear", "isolated", "Nucleated settlements cluster around a central point such as a market or water source.", "Dispersed settlements instead spread far apart."),
    c("A settlement pattern where houses are built in a line along a road or river is called", "linear", "nucleated", "dispersed", "circular", "Linear settlements follow a line, such as a road, river or coastline.", null),
    st("Which of these are commonly cited problems of urban centres? I. Overcrowding. II. Traffic congestion. III. Abundant housing for everyone.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false and is the opposite of a real urban problem; housing shortage, not abundance, is the actual issue."),
    c("Rural areas mainly supply urban areas with", "food, raw materials and labour", "banking and higher education services", "manufactured goods", "administrative headquarters", "Rural areas supply food, raw materials, and labour (through migration) to urban centres.", "Urban areas instead supply rural areas with manufactured goods and services.", null, "uni")
  ];

  Q.surveying = [
    c("A survey method that measures distances directly on the ground using a chain or tape is called", "chain surveying", "prismatic compass surveying", "traverse surveying", "remote sensing", "Chain surveying uses direct ground measurement with a chain or tape.", "Prismatic compass surveying instead uses bearings and distances."),
    c("A traverse that returns to its starting point, allowing errors to be checked, is called", "a closed traverse", "an open traverse", "a chain traverse", "a remote traverse", "A closed traverse returns to the starting point, allowing errors to be detected and corrected.", "An open traverse does NOT return to the start, so errors are harder to detect."),
    c("Chain surveying divides an area into which shape, since it cannot be distorted once its sides are fixed?", "Triangles", "Squares", "Circles", "Pentagons", "A triangle cannot be distorted once its three sides are fixed, making it ideal for chain surveying.", null, null, "uni")
  ];

  Q.gis = [
    c("A computer-based system for capturing, storing, analysing and displaying geographically referenced data is called", "a Geographic Information System (GIS)", "a prismatic compass", "a seismograph", "a hygrometer", "GIS captures, stores, analyses and displays spatial (location-based) data.", null),
    c("Gathering data about the earth's surface from satellites or aircraft, without direct contact, is called", "remote sensing", "land surveying", "map digitizing", "map scanning", "Remote sensing gathers data without physical contact, using satellites or aircraft.", "Land surveying instead involves direct, ground-based measurement."),
    st("Which of these are commonly cited problems facing GIS use in Nigeria? I. High cost of hardware and software. II. Shortage of skilled personnel. III. An oversupply of trained GIS analysts.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false and is the opposite of a real problem; Nigeria generally faces a shortage, not an oversupply, of skilled GIS personnel.", null, "uni")
  ];

  Q.statsinterpretation = [
    c("A diagram best suited to showing how a total is divided into proportional shares is a", "pie chart", "line graph", "bar chart", "pictograph", "A pie chart shows how a whole total is divided into proportional slices.", "A line graph instead is best for showing a trend over time."),
    c("A pie chart slice has an angle of 72°. What percentage of the total does it represent?", "20 percent", "25 percent", "15 percent", "30 percent", "Percentage = (72 ÷ 360) × 100 = 20 percent.", "Always divide the slice's angle by 360, not by 100, before multiplying."),
    c("A diagram best suited to showing a trend or change over time, such as population growth over decades, is a", "line graph", "pie chart", "pictograph", "bar chart only", "A line graph is best for showing how a value changes over time.", "A pie chart instead shows how a total is divided into shares at one point in time."),
    c("Before computing or interpreting values from any chart, the first thing to check is", "its scale, units and what each axis or legend represents", "its colour scheme only", "the name of the person who drew it", "whether it is hand drawn or printed", "Checking the scale, units and legend first prevents misreading the values shown.", null, null, "uni")
  ];

  Q.mapreading = [
    c("Whether two points can be seen from one another, given the land between them, is called", "intervisibility", "a relief profile", "a traverse", "a bearing", "Intervisibility is whether two points can see each other, considering the land shape between them.", null),
    c("Two points are NOT intervisible when", "higher ground blocks the direct line of sight between them", "they are at the same height", "they are very close together", "a river flows between them", "If higher ground, like a hill, blocks the line of sight, the two points cannot see each other.", "A river between two points does not by itself block visibility the way higher ground does."),
    c("A relief profile is built by plotting", "the height of every contour a chosen line crosses", "only the highest contour on the map", "only the lowest contour on the map", "the colours used on the map", "A relief profile plots the height of each contour the chosen line crosses, then joins the points into a curve.", null, null, "uni")
  ];

  Q.nigeriaoutline = [
    c("Nigeria is divided into how many states, plus the Federal Capital Territory?", "36", "30", "40", "33", "Nigeria has 36 states plus the FCT, Abuja.", null),
    c("The Federal Capital Territory of Nigeria is", "Abuja", "Lagos", "Kaduna", "Kano", "Abuja has been Nigeria's capital since 1991.", "Lagos was the former capital, but it is not the current FCT."),
    st("Which of these are Nigeria's three largest ethnic groups? I. Hausa-Fulani. II. Yoruba. III. Igbo.", ["I only", "I and II only", "I, II and III", "III only"], 2, "Hausa-Fulani, Yoruba and Igbo are Nigeria's three largest ethnic groups, among over 250 groups overall."),
    c("Nigeria's north eastern neighbour, sharing Lake Chad, is", "Chad", "Benin Republic", "Niger Republic", "Cameroon", "Chad lies to Nigeria's north east, across Lake Chad.", "Niger Republic lies to the north, and Cameroon to the east.", null, "uni")
  ];

  Q.nigeriaeconomic = [
    c("A farming system in which a farmer abandons a plot entirely and clears new land elsewhere is called", "shifting cultivation", "bush fallowing", "mixed farming", "plantation agriculture", "Shifting cultivation involves abandoning old land entirely for new land.", "Bush fallowing instead returns to the same plots later in a planned rotation."),
    c("A farming system in which a farmer returns to the same plots in a planned rotation is called", "bush fallowing", "shifting cultivation", "irrigation farming", "mixed cropping", "Bush fallowing involves a planned return to the same land after a fallow period.", null),
    c("Nigeria's exports are dominated mainly by", "crude oil", "manufactured machinery", "refined petroleum imports", "digital services", "Crude oil dominates Nigeria's export earnings.", null),
    c("A major Nigerian manufacturing centre known especially for textiles and groundnut processing is", "Kano", "Enugu", "Port Harcourt", "Calabar", "Kano is known for textiles and groundnut processing.", "Port Harcourt is known mainly for petrochemicals, not textiles.", null, "uni")
  ];

  Q.ecowas = [
    c("ECOWAS was formed through the Treaty of Lagos in", "1975", "1963", "1960", "1999", "ECOWAS was founded in 1975 through the Treaty of Lagos.", null),
    c("A central objective of ECOWAS is to", "establish a common market with free movement of goods, services, capital and people", "end all trade between member states", "replace all member currencies with one currency immediately", "restrict travel between member states", "Free movement of goods, services, capital and people is a central ECOWAS objective.", "ECOWAS aims to INCREASE trade and movement, not end or restrict it."),
    st("Which of these are commonly cited problems of ECOWAS? I. Member countries often produce similar, competing goods. II. Weak regional infrastructure. III. All members share one official language.", ["I and II only", "I and III only", "II and III only", "I, II and III"], 0, "Statement III is false. ECOWAS members use different official languages, including English, French and Portuguese, which complicates cooperation.", null, "uni")
  ];

  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["geography"] = Q;
})();
