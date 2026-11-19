// Economics content: demand and supply, elasticity, national income and money, banking and public finance, the Nigerian economy.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["economics"] = {
  topics: [
    {
      id: "demandsupply",
      title: "Demand and supply",
      summary: "The laws of demand and supply, what shifts the curves, and how price settles at equilibrium.",
      lesson: [
        { h: "The law of demand" },
        { p: "Demand is the quantity of a good that buyers are willing and able to buy at a given price in a given period. The law of demand says that, other things remaining the same, a fall in price raises the quantity demanded and a rise in price lowers it. On a graph, the demand curve slopes downward from left to right." },
        { p: "A change in the price of the good itself causes a movement along the same curve. A change in anything else shifts the whole curve. The usual shifters are income, the price of related goods, taste, population and expectations about future prices." },
        { table: { head: ["Event", "Effect on demand for rice"], rows: [["Income of buyers rises", "Demand shifts right (rice is a normal good)"], ["Price of a substitute such as yam rises", "Demand for rice shifts right"], ["Price of a complement such as stew rises", "Demand for rice shifts left"], ["Price of rice itself falls", "Movement along the curve, quantity demanded rises"]] } },
        { h: "The law of supply" },
        { p: "Supply is the quantity that sellers are willing to offer at each price. The law of supply says that a higher price raises the quantity supplied, so the supply curve slopes upward. Supply shifts when the cost of production changes, when technology improves, when taxes or subsidies change, or when the number of sellers changes." },
        { h: "Equilibrium" },
        { p: "The market is in equilibrium where demand equals supply. At a price above equilibrium there is a surplus, so sellers cut prices. At a price below equilibrium there is a shortage, so prices rise. A government price ceiling set below equilibrium creates a shortage. A price floor set above equilibrium creates a surplus." },
        { formula: ["Equilibrium: Qd = Qs", "Surplus = Qs " + "−" + " Qd (at a price above equilibrium)", "Shortage = Qd " + "−" + " Qs (at a price below equilibrium)"] },
        { example: { q: "Demand is Qd = 100 − 2P and supply is Qs = 20 + 2P. Find the equilibrium price and quantity.", steps: "At equilibrium Qd = Qs, so 100 − 2P = 20 + 2P. Then 80 = 4P and P = 20. Put P = 20 in the demand equation: Qd = 100 − 40 = 60.", a: "Price 20 and quantity 60." } },
        { tip: "In a shift question, ask first: did the price of the good itself change, or something else? Price of the good itself means movement along the curve. Anything else means a shift." }
      ],
      fastTips: [
        "Draw the two curves in the margin. Most shift questions become obvious from a quick sketch.",
        "A change in the price of the good moves you along the curve. Any other cause shifts the curve.",
        "A ceiling below equilibrium leads to a shortage. A floor above equilibrium leads to a surplus."
      ],
      questions: []
    },
    {
      id: "elasticity",
      title: "Elasticity",
      summary: "How strongly quantity responds to price and income, how to calculate it, and what it means for sellers.",
      lesson: [
        { h: "Price elasticity of demand" },
        { p: "Price elasticity of demand (PED) measures how much the quantity demanded changes when price changes. It is the percentage change in quantity demanded divided by the percentage change in price. The sign is usually ignored, so we report the size." },
        { formula: ["PED = % change in quantity demanded ÷ % change in price", "% change = (change ÷ original value) × 100"] },
        { table: { head: ["Value of PED", "Name", "Meaning"], rows: [["Greater than 1", "Elastic", "Quantity changes by a bigger percentage than price"], ["Less than 1", "Inelastic", "Quantity changes by a smaller percentage than price"], ["Equal to 1", "Unitary", "Both change by the same percentage"], ["Zero", "Perfectly inelastic", "Quantity does not change at all"]] } },
        { h: "What decides elasticity" },
        { ul: ["Availability of substitutes: many substitutes make demand elastic.", "Necessity or luxury: necessities such as salt are inelastic.", "Share of income: a tiny cost such as a match box is inelastic.", "Time: demand is more elastic over a long period."] },
        { h: "Elasticity and revenue" },
        { p: "If demand is elastic, a price cut raises total revenue, because the rise in quantity is bigger than the fall in price. If demand is inelastic, a price rise raises total revenue. This is why governments tax goods with inelastic demand, such as fuel, tobacco and alcohol, to raise money." },
        { example: { q: "When the price of a drink rises from ₦100 to ₦120, the quantity demanded falls from 500 to 400 bottles. Find the PED.", steps: "Percentage change in price = 20 ÷ 100 × 100 = 20 percent. Percentage change in quantity = 100 ÷ 500 × 100 = 20 percent. PED = 20 ÷ 20 = 1.", a: "PED = 1, so demand is unitary elastic." } },
        { h: "Other elasticities" },
        { p: "Income elasticity of demand is the percentage change in quantity demanded divided by the percentage change in income. It is positive for normal goods and negative for inferior goods such as cheap garri when incomes rise. Cross elasticity is positive for substitutes and negative for complements." },
        { tip: "Always divide the change by the ORIGINAL value, not the new one. This is the most common slip in elasticity calculations." }
      ],
      fastTips: [
        "Divide each change by the original value, then divide the quantity percentage by the price percentage.",
        "Elastic means PED is more than 1. A price cut then raises total revenue.",
        "Cross elasticity: positive for substitutes, negative for complements."
      ],
      questions: []
    },
    {
      id: "nationalincome",
      title: "National income and money",
      summary: "Measuring output with GDP and GNP, per capita income, and the functions and forms of money.",
      lesson: [
        { h: "Measuring national income" },
        { p: "National income measures the total value of goods and services produced by a country in a year. Gross Domestic Product (GDP) counts what is produced inside the country, whether by citizens or foreigners. Gross National Product (GNP) counts what is produced by the citizens of the country, wherever they are in the world." },
        { formula: ["GNP = GDP + net income from abroad", "Net income from abroad = income earned abroad by citizens − income earned at home by foreigners", "NNP (national income) = GNP − depreciation", "Per capita income = national income ÷ population"] },
        { p: "Only final goods are counted. Counting flour and then the bread made from it would count the flour twice, which is called double counting. Real GDP is corrected for price changes, while nominal GDP is not." },
        { example: { q: "A country has GDP of ₦50 billion. Its citizens earn ₦8 billion abroad and foreigners earn ₦5 billion at home. Depreciation is ₦4 billion. Find GNP and NNP.", steps: "Net income from abroad = 8 − 5 = 3. GNP = 50 + 3 = 53 billion. NNP = 53 − 4 = 49 billion.", a: "GNP is ₦53 billion and NNP is ₦49 billion." } },
        { h: "Money" },
        { p: "Money is anything generally accepted as payment for goods and services and for settling debts. It has four main functions: a medium of exchange, a unit of account, a store of value and a standard of deferred payment. Money solved the problem of barter, which needs a double coincidence of wants." },
        { table: { head: ["Function", "Meaning"], rows: [["Medium of exchange", "Used to buy and sell without barter"], ["Unit of account", "Used to measure and compare values"], ["Store of value", "Keeps purchasing power for the future"], ["Standard of deferred payment", "Allows debts to be settled later"]] } },
        { p: "Good money is acceptable, portable, durable, divisible, scarce and stable in value. Inflation is a general and continuous rise in prices, which reduces the value of money." },
        { tip: "If a question mentions 'income earned abroad' or 'foreigners at home', it is asking you to move between GDP and GNP." }
      ],
      fastTips: [
        "GNP equals GDP plus net income from abroad. Take away depreciation to get NNP.",
        "Only final goods count. Intermediate goods would be double counted.",
        "Learn the four functions of money. Standard of deferred payment is the one students forget."
      ],
      questions: []
    },
    {
      id: "banking",
      title: "Banking and public finance",
      summary: "Central and commercial banks, how banks create credit, taxation and government spending.",
      lesson: [
        { h: "Banks" },
        { p: "A central bank is the bank of the government and of other banks. In Nigeria this is the Central Bank of Nigeria (CBN). It issues currency, controls the money supply, acts as banker and lender of last resort to the commercial banks, and manages the exchange rate. Commercial banks accept deposits, give loans, and provide services such as transfers and cards." },
        { p: "Banks keep only a part of deposits as cash reserves. The rest is lent, and loans are deposited again in the banking system, so deposits grow. This is called credit creation." },
        { formula: ["Money multiplier = 1 ÷ reserve ratio", "Maximum total deposits = initial deposit × money multiplier"] },
        { example: { q: "A bank receives a new deposit of ₦200,000 and must keep 20 percent as reserve. What is the maximum total deposit the banking system can create?", steps: "Multiplier = 1 ÷ 0.2 = 5. Total deposits = 200,000 × 5 = 1,000,000.", a: "₦1,000,000 in total deposits." } },
        { h: "Monetary policy" },
        { p: "The central bank controls money through the cash reserve ratio, the interest rate it charges, and open market operations, which means buying or selling government securities. To fight inflation it raises interest rates or sells securities, which reduces the money supply." },
        { h: "Public finance" },
        { p: "Governments raise revenue from taxes, oil earnings, fees and borrowing. A direct tax is paid by the person it is placed on, such as personal income tax. An indirect tax is passed on to the consumer, such as Value Added Tax (VAT). A progressive tax takes a higher percentage from those with higher incomes. A regressive tax takes a larger share from low incomes." },
        { table: { head: ["Type", "Example", "Effect"], rows: [["Direct", "Income tax, company tax", "Paid by the earner"], ["Indirect", "VAT, import duty", "Passed on in prices"], ["Progressive", "Graded income tax", "Rate rises with income"]] } },
        { tip: "In credit creation questions, always find the multiplier first by dividing 1 by the reserve ratio written as a decimal." }
      ],
      fastTips: [
        "Money multiplier equals 1 divided by the reserve ratio. A 20 percent ratio gives a multiplier of 5.",
        "To reduce inflation, the central bank raises interest rates or sells securities.",
        "Direct taxes are paid by the person taxed. Indirect taxes are passed on to consumers."
      ],
      questions: []
    },
    {
      id: "nigeria",
      title: "The Nigerian economy and international bodies",
      summary: "Agriculture, oil, industry and trade in Nigeria, and the roles of OPEC and ECOWAS.",
      lesson: [
        { h: "Sectors of the economy" },
        { p: "Production is divided into primary, secondary and tertiary sectors. The primary sector takes materials from nature, such as farming, fishing, mining and oil drilling. The secondary sector changes materials into other goods, such as manufacturing and construction. The tertiary sector provides services, such as banking, transport and teaching." },
        { table: { head: ["Sector", "Examples"], rows: [["Primary", "Farming, fishing, crude oil extraction"], ["Secondary", "Cement making, textile, building"], ["Tertiary", "Banking, trade, education, health"]] } },
        { p: "Agriculture employs a large share of Nigerians. Major crops include cocoa, groundnut, oil palm, cotton, rubber, yam, cassava and maize. Crude oil is the main source of government revenue and foreign exchange. Dependence on one export makes the economy exposed when world oil prices fall." },
        { h: "Problems of the economy" },
        { ul: ["Over dependence on crude oil", "Poor infrastructure such as power and roads", "Low industrial capacity and high import bills", "Unemployment and inflation", "Corruption and weak savings"] },
        { h: "Trade and international bodies" },
        { p: "Visible trade is the trade in goods and invisible trade is the trade in services such as shipping and tourism. The balance of trade is the difference between the value of visible exports and imports. The balance of payments is a wider record that includes services, income and capital movements." },
        { p: "The Organisation of the Petroleum Exporting Countries (OPEC) is a group of oil exporting countries that coordinates oil policy and production levels. Nigeria joined OPEC in 1971. The Economic Community of West African States (ECOWAS) was formed in 1975 through the Treaty of Lagos to promote economic integration among West African countries, including trade and free movement of people." },
        { example: { q: "Nigeria exports goods worth ₦8 trillion and imports goods worth ₦6 trillion. What is the balance of trade?", steps: "Balance of trade = exports minus imports of goods = 8 − 6 = 2 trillion. Exports are higher, so it is a surplus.", a: "A surplus of ₦2 trillion." } },
        { tip: "A balance of trade only counts goods. If services are included in the question, you are in the balance of payments." }
      ],
      fastTips: [
        "Primary takes from nature, secondary makes things, tertiary gives services.",
        "Balance of trade counts goods only. Balance of payments includes services and capital.",
        "OPEC is about oil policy. ECOWAS is about West African economic integration."
      ],
      questions: []
    },
    {
      id: "econscience",
      title: "Economics as a science",
      summary: "The basic concepts economics is built on, the central economic problem, and the production possibility frontier.",
      lesson: [
        { h: "Basic concepts" },
        { p: "Wants are the things people desire; they are unlimited. Resources to satisfy wants are limited, and this gap is called scarcity. Because of scarcity, every choice to use a resource one way means giving up the next best alternative use, called opportunity cost. A scale of preference is a list of wants ranked in the order a person intends to satisfy them, given a limited income. Rationality means people try to get the greatest satisfaction from the resources available to them." },
        { h: "The economic problem" },
        { p: "Every society must decide what to produce, how to produce it, and for whom to produce it. Efficiency of resource use means getting the maximum possible output from the resources available, with no waste." },
        { h: "The production possibility frontier" },
        { p: "The production possibility frontier (PPF) is a curve showing the maximum combinations of two goods an economy can produce with its resources and technology fully and efficiently employed. A point inside the curve shows resources are underused or inefficiently used. A point on the curve shows full and efficient use. A point outside the curve is currently unattainable, unless resources increase or technology improves, which shifts the whole curve outward." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Production possibility frontier\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 55 40 Q 100 150 300 182\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.4\"/><circle cx=\"150\" cy=\"150\" r=\"4\" fill=\"var(--accent)\"/><circle cx=\"195\" cy=\"125\" r=\"4\" fill=\"currentColor\"/><circle cx=\"230\" cy=\"80\" r=\"4\" fill=\"currentColor\" opacity=\"0.35\"/><text x=\"34\" y=\"18\" class=\"dg-t dg-b\">Good Y</text><text x=\"296\" y=\"205\" class=\"dg-t dg-b\">Good X</text><text x=\"118\" y=\"170\" class=\"dg-t\">A</text><text x=\"200\" y=\"118\" class=\"dg-t\">B</text><text x=\"236\" y=\"75\" class=\"dg-t\">C</text></svg>", caption: "Point A: inside, resources underused. Point B: on the curve, efficient. Point C: outside, currently unattainable." } },
        { example: { q: "What happens to a production possibility frontier when a country discovers more oil reserves or gets better technology?", steps: "More resources or better technology raise the maximum amount a country can produce, so the whole curve moves further from the origin.", a: "The PPF shifts outward, showing an increase in the economy's productive capacity." } },
        { tip: "A point inside the PPF is NOT 'bad' output, it just means some resources are idle or badly used. Only a point outside is currently impossible." }
      ],
      fastTips: [
        "Scarcity plus unlimited wants is the root of every economic problem.",
        "Opportunity cost is the next best alternative given up, not just 'what you give up'.",
        "A point inside the PPF means underused resources. On the curve means efficient. Outside means unattainable for now."
      ],
      questions: []
    },
    {
      id: "factorsofproduction",
      title: "Factors of production and their theories",
      summary: "Land, labour, capital and entrepreneur, their rewards, the marginal productivity and liquidity preference theories, and unemployment.",
      lesson: [
        { h: "The four factors and their rewards" },
        { table: { head: ["Factor", "Reward"], rows: [["Land (and other natural resources)", "Rent"], ["Labour", "Wages"], ["Capital", "Interest"], ["Entrepreneur", "Profit"]] } },
        { h: "Determination of wages, interest and profit" },
        { p: "The marginal productivity theory of wages states that, under competition, a firm hires workers up to the point where the wage paid equals the value added by the last worker employed (the marginal revenue product of labour). Interest is explained by the liquidity preference theory, proposed by Keynes, which says the rate of interest is the reward for giving up liquidity (holding money is convenient, so lenders must be paid to part with it), and it is determined where the demand for money equals the supply of money. Profit rewards the entrepreneur for risk bearing, organisation and innovation." },
        { h: "Factor mobility" },
        { p: "Occupational mobility is the ease with which a factor can move from one job or use to another. Geographical mobility is the ease of moving from one place to another. Capital and entrepreneurship are generally more mobile than land, which is fixed in place, and labour, which is slowed by skills, family ties and cost of moving." },
        { h: "Unemployment and its solutions" },
        { p: "Structural unemployment occurs when the skills of workers no longer match the jobs available. Frictional unemployment is short term, while workers move between jobs. Seasonal unemployment follows the farming or tourist calendar. Cyclical unemployment follows a slump in the whole economy. Disguised unemployment occurs when more people work on a job than are really needed, as in some family farms, so removing some would not reduce output." },
        { ul: ["Solutions: skills training suited to the job market", "Encouraging small and medium enterprises", "Attracting investment to create jobs", "Providing accurate labour market information", "Diversifying the economy away from one dominant sector"] },
        { tip: "Match each type of unemployment to its cause: structural = skills mismatch, frictional = short term job search, seasonal = time of year, cyclical = whole economy slump, disguised = too many hands on one job." }
      ],
      fastTips: [
        "Rent, wages, interest and profit reward land, labour, capital and the entrepreneur in that order.",
        "The liquidity preference theory explains interest as the reward for giving up liquidity; it was proposed by Keynes.",
        "Disguised unemployment means output would not fall even if some workers were removed."
      ],
      questions: []
    },
    {
      id: "agriculture",
      title: "Agriculture in Nigeria",
      summary: "The types and role of agriculture in Nigeria, its problems, instability of agricultural incomes, and government policies.",
      lesson: [
        { h: "Types and features of agriculture" },
        { p: "Subsistence agriculture is small scale farming mainly to feed the farmer's own household, using simple tools and little or no modern input. Commercial agriculture is larger scale, mechanised, and produces mainly for sale, including cash crops grown for export." },
        { h: "The role of agriculture in economic development" },
        { ul: ["Provides food for the population", "Supplies raw materials to industry, such as cotton for textiles and cocoa for processing", "Employs a large share of the labour force", "Earns foreign exchange through export crops", "Provides a market for goods made by other sectors"] },
        { h: "Problems of agriculture in Nigeria" },
        { ul: ["Over reliance on rainfall and simple tools", "Land tenure problems, such as fragmented plots and difficulty acquiring large farmland", "Poor rural infrastructure, roads and storage, leading to high post harvest losses", "Low access to credit and improved inputs", "Pests, diseases and poor extension services", "Rural to urban migration, which reduces the farming workforce"] },
        { h: "Instability of agricultural incomes" },
        { p: "Agricultural incomes are unstable because output depends heavily on weather, pests and the farming season, and because world prices for export crops rise and fall with world supply and demand, which the individual farmer cannot control. Perishability also forces farmers to sell quickly, sometimes at low prices, since many crops cannot be stored for long." },
        { h: "Agricultural policies" },
        { p: "Nigerian governments have tried policies such as agricultural development programmes, the Green Revolution, the Agricultural Credit Guarantee Scheme Fund, fertiliser subsidies, and more recently the Anchor Borrowers' Programme, aimed at raising output, improving access to credit and inputs, and encouraging local processing instead of raw export." },
        { tip: "Instability of agricultural income has two separate causes: natural ones, like weather and pests, and market ones, like world price swings for export crops. Be ready to distinguish them." }
      ],
      fastTips: [
        "Subsistence agriculture feeds the household. Commercial agriculture produces mainly for sale.",
        "Agricultural incomes are unstable mainly because of weather dependence, perishability, and swings in world export prices.",
        "Poor rural infrastructure and land tenure problems are the most frequently tested problems of Nigerian agriculture."
      ],
      questions: []
    },
    {
      id: "businessorg",
      title: "Business organizations",
      summary: "Types of private business organizations, factors determining the size of firms, funding and privatization or commercialization.",
      lesson: [
        { h: "Types of private business organizations" },
        { table: { head: ["Type", "Key feature"], rows: [["Sole proprietorship", "One owner, unlimited liability, easy to set up"], ["Partnership", "Two or more owners sharing profit and liability"], ["Private limited liability company", "Shares not sold to the public, liability limited to shares held"], ["Public limited liability company", "Shares sold to the public on the stock exchange"], ["Cooperative society", "Owned and run by members for their mutual benefit"]] } },
        { h: "Factors determining the size of firms" },
        { ul: ["The size of the market for the product", "The amount of capital available", "The scale of economies of scale available in that industry", "Government policy, such as licensing or regulation", "Availability of managerial and technical skill"] },
        { h: "Funding and management problems of private enterprises" },
        { p: "Sole proprietorships and partnerships often struggle to raise large amounts of capital, since they cannot sell shares to the public, and they face unlimited liability, meaning the owner's personal property can be seized to pay business debts. Limited liability companies can raise more capital by selling shares, and owners only risk what they invested, but they face more regulation and must share control with other shareholders." },
        { h: "Privatization and commercialization" },
        { p: "Privatization is the transfer of ownership of a government owned enterprise to private individuals or companies. Commercialization means running a government owned enterprise on a profit making, business-like basis, while government keeps ownership. Both are meant to solve the problems of public enterprises." },
        { h: "Public enterprises and their problems" },
        { ul: ["Often inefficient and poorly managed", "Subject to political interference in appointments and decisions", "Frequently run at a loss, draining public funds", "Overstaffed, with low worker motivation", "Prices sometimes kept artificially low for political reasons, reducing revenue"] },
        { example: { q: "Why might the government choose commercialization instead of privatization for a struggling public enterprise?", steps: "Commercialization lets government keep ownership (useful for a strategic service) while forcing the enterprise to operate efficiently and charge economic prices, unlike full privatization, which gives up ownership entirely.", a: "It keeps strategic ownership in government hands while still fixing the inefficiency problem through business-like operation." } },
        { tip: "Do not confuse the two: privatization changes WHO owns the business. Commercialization changes HOW it is run, while ownership stays with government." }
      ],
      fastTips: [
        "Sole proprietorships and partnerships carry unlimited liability; limited liability companies limit the owner's risk to their shares.",
        "Privatization transfers ownership. Commercialization keeps ownership but runs the business for profit.",
        "Public enterprises commonly suffer inefficiency, political interference and losses."
      ],
      questions: []
    },
    {
      id: "growthdevelopment",
      title: "Economic growth and development",
      summary: "The difference between growth and development, indicators, factors affecting them, development planning, and Nigeria's development problems.",
      lesson: [
        { h: "Meaning and scope" },
        { p: "Economic growth is a sustained rise in a country's real national income or output over time, usually measured by the growth rate of real GDP. Economic development is a wider idea, meaning growth plus real improvements in living standards, such as better health, education, reduced poverty and inequality, and more choices for people. A country can grow without developing, if the extra income is not shared or used to improve people's lives." },
        { h: "Indicators of growth and development" },
        { ul: ["Real GDP and its growth rate (mainly growth)", "Per capita income", "Literacy rate and school enrolment", "Life expectancy and infant mortality", "The Human Development Index (HDI), which combines income, education and health", "Access to clean water, electricity and healthcare"] },
        { h: "Factors affecting growth and development" },
        { ul: ["Quantity and quality of natural resources", "Capital accumulation and investment", "Level of technology", "Size and skill of the labour force", "Political stability and good governance", "Infrastructure such as power, roads and communication"] },
        { h: "Development planning in Nigeria" },
        { p: "Development planning means setting out, in advance, the targets, policies and resources needed to achieve growth and development over a set period, such as Nigeria's past National Development Plans and more recent medium term plans. Planning tries to direct scarce resources toward priority sectors rather than leaving outcomes purely to chance." },
        { h: "Problems of development in Nigeria" },
        { ul: ["Over dependence on crude oil revenue", "Poor and inconsistent policy implementation", "Weak infrastructure, especially power supply", "High population growth outpacing resources", "Corruption and weak institutions", "Low savings and investment rates"] },
        { tip: "If a question asks for the DIFFERENCE between growth and development, always mention that growth is about the size of output, while development includes quality of life improvements." }
      ],
      fastTips: [
        "Growth means a bigger output. Development means growth plus a real improvement in people's lives.",
        "The Human Development Index combines income, education and health into one measure of development.",
        "Over dependence on oil revenue is the most frequently tested problem of Nigeria's development."
      ],
      questions: []
    },
    {
      id: "econsystems",
      title: "Economic systems",
      summary: "The free enterprise, centrally planned and mixed economic systems, how each solves the basic economic problems, and recent Nigerian reforms.",
      lesson: [
        { h: "Types and characteristics" },
        { table: { head: ["System", "Key feature"], rows: [["Free enterprise (capitalism)", "Private ownership, prices set by market forces, minimal government role"], ["Centrally planned (socialism/communism)", "State owns resources, government decides what, how and for whom to produce"], ["Mixed economy", "Both private and government ownership; markets operate but government also intervenes"]] } },
        { h: "Solutions to economic problems under each system" },
        { p: "In a free enterprise system, prices answer what, how and for whom to produce: goods that are profitable get produced, the cheapest method wins, and goods go to those who can pay. In a centrally planned system, a government planning body decides these questions directly. In a mixed economy, the market handles most decisions, but government corrects market failures, provides public goods, and redistributes income through taxes and spending. Nigeria operates a mixed economy." },
        { h: "Contemporary issues in economic systems" },
        { p: "Deregulation is the removal or reduction of government rules controlling an industry, such as the partial deregulation of the downstream oil sector, meant to let market forces set prices and attract private investment. Banking sector consolidation refers to reforms, such as the 2004-2005 recapitalisation, that forced banks to merge or raise more capital to become stronger and more stable. Cash policy reform refers to Central Bank of Nigeria policies limiting cash withdrawals and encouraging a cashless economy, aimed at reducing the cost of cash handling and improving monetary policy control." },
        { example: { q: "Why might a government deregulate an industry that it used to control tightly?", steps: "Deregulation removes rules that may have kept prices artificially low or blocked new investors, so market forces can set prices and attract the private capital needed to expand or modernise the industry.", a: "To let market forces and private investment improve efficiency and supply in that industry." } },
        { tip: "Mixed economy is almost always the correct answer for Nigeria's economic system, since both private and public enterprises operate alongside market forces and government intervention." }
      ],
      fastTips: [
        "Free enterprise: market decides. Centrally planned: government decides. Mixed: both.",
        "Nigeria runs a mixed economy, combining private enterprise with government intervention.",
        "Deregulation, banking consolidation and cash policy reform are current Nigerian economic reform issues."
      ],
      questions: []
    },
    {
      id: "financialinstitutions",
      title: "Financial institutions",
      summary: "The types and functions of financial institutions, monetary policy instruments, the money and capital markets, and the challenges they face.",
      lesson: [
        { h: "Types and functions of financial institutions" },
        { table: { head: ["Institution", "Function"], rows: [["Central bank (CBN)", "Issues currency, regulates banks, controls money supply, lender of last resort"], ["Deposit money (commercial) banks", "Accept deposits, give loans, create credit"], ["Merchant banks", "Serve businesses with large loans, corporate finance and advisory services"], ["Mortgage banks", "Specialise in housing loans"], ["Insurance companies", "Pool risk and pay out on claims, also invest premiums collected"], ["Building societies/cooperatives", "Mobilise savings, give loans to members"]] } },
        { h: "Deposit money banks and the creation of money" },
        { p: "Commercial banks create money through credit creation: a bank keeps only a fraction of deposits as cash reserve and lends out the rest, and these loans return to the banking system as new deposits, which can again be partly lent out, expanding the total money supply by a multiple of the original deposit." },
        { h: "Monetary policy and its instruments" },
        { table: { head: ["Instrument", "How it works"], rows: [["Cash reserve ratio", "Raising it forces banks to keep more cash idle, reducing lending"], ["Monetary policy rate (interest rate)", "Raising it makes borrowing more costly, reducing demand for loans"], ["Open market operations", "Selling securities mops up cash from banks, reducing money supply"], ["Liquidity ratio", "Minimum liquid assets banks must hold, limiting risky lending"]] } },
        { h: "The money market and capital market" },
        { p: "The money market deals in short term borrowing and lending, such as treasury bills and commercial paper, usually for less than a year. The capital market deals in long term funds, such as shares and government or company bonds, usually for more than a year, and in Nigeria it is organised through the Nigerian Exchange." },
        { h: "Financial sector regulations and challenges" },
        { p: "Regulators such as the Central Bank of Nigeria (for banks), the Securities and Exchange Commission (for the capital market) and the National Insurance Commission (for insurance) set rules to protect depositors and investors and keep the system stable. Nigerian financial institutions face challenges such as weak capital bases, fraud, poor loan recovery, and public distrust after bank failures." },
        { tip: "Money market = short term funds. Capital market = long term funds. This single distinction answers most exam questions on the two markets." }
      ],
      fastTips: [
        "The central bank issues currency and acts as lender of last resort to commercial banks.",
        "Money market deals in short term funds; capital market deals in long term funds.",
        "Raising the cash reserve ratio, the interest rate, or selling securities all reduce the money supply."
      ],
      questions: []
    },
    {
      id: "industryindustrialization",
      title: "Industry and industrialization",
      summary: "Location and localization of industry, industrialization strategies, and the problems facing industrialization in Nigeria.",
      lesson: [
        { h: "Location and localization of industry" },
        { p: "Location of industry refers to where a single firm chooses to site its factory. Localization of industry refers to the concentration of many firms in the same industry in one area, such as a cluster of textile mills in one town, often because they share access to the same raw materials, skilled labour, or market." },
        { h: "Factors influencing location and localization" },
        { ul: ["Nearness to raw materials, especially for heavy or perishable inputs", "Nearness to the market for the finished product", "Availability of power, water and other infrastructure", "Availability of labour with the right skills", "Government incentives, such as tax holidays in certain zones", "Transport links, such as to a port or railway"] },
        { h: "Industrialization and economic development" },
        { p: "Industrialization is the process of building up manufacturing and processing activity in an economy. It supports development by adding value to raw materials before export, creating jobs, reducing import dependence, and encouraging the transfer of new skills and technology." },
        { h: "Strategies for industrialization in Nigeria" },
        { ul: ["Import substitution: producing locally what was formerly imported", "Export promotion: building industries aimed at selling abroad", "Establishing industrial estates and free trade zones", "Encouraging small and medium scale enterprises", "Local content policies requiring use of Nigerian inputs and labour"] },
        { h: "Problems of industrialization in Nigeria" },
        { ul: ["Unreliable power supply raising production costs", "Poor transport infrastructure", "Limited access to affordable credit", "Overdependence on imported machinery and spare parts", "Small and fragmented local market for some goods", "Policy inconsistency and multiple taxation"] },
        { tip: "Localization is about MANY firms clustering together. Location is about where ONE firm sites itself. Keep the two apart in exam options." }
      ],
      fastTips: [
        "Location is about one firm's site. Localization is about many firms of the same industry clustering together.",
        "Import substitution and export promotion are the two main industrialization strategies.",
        "Unreliable power supply is consistently cited as the leading problem of industrialization in Nigeria."
      ],
      questions: []
    },
    {
      id: "internationalorgs",
      title: "International economic organizations",
      summary: "The roles of major international economic organizations and their relevance to the Nigerian economy.",
      lesson: [
        { h: "West African and African bodies" },
        { p: "ECOWAS (Economic Community of West African States), formed in 1975, promotes trade and free movement of people, goods and capital among West African states. The African Union (AU), successor to the Organisation of African Unity, promotes political and economic cooperation and integration across Africa, including initiatives like the African Continental Free Trade Area." },
        { h: "Global financial and trade bodies" },
        { table: { head: ["Body", "Main role"], rows: [["IMF (International Monetary Fund)", "Promotes monetary cooperation and gives short term financial assistance to countries with balance of payments problems"], ["World Bank / IBRD", "Gives long term loans and advice for development projects"], ["WTO (World Trade Organization)", "Sets rules for international trade and settles trade disputes between members"], ["ADB (African Development Bank)", "Funds development projects across Africa"], ["UNCTAD", "Promotes trade and investment especially for developing countries"]] } },
        { h: "European and other bodies" },
        { p: "The European Union (EU) is an economic and political union of European countries with a single market and, for many members, a single currency. The OECD (Organisation for Economic Co-operation and Development) brings together mostly advanced economies to coordinate economic policy and share data. The ECA (Economic Commission for Africa) is a United Nations body that supports Africa's economic and social development." },
        { h: "Relevance to Nigeria" },
        { p: "Nigeria uses ECOWAS and the AU to expand regional trade and attract investment, borrows from the IMF and World Bank for balance of payments support and development projects, and follows WTO rules in its international trade. Membership gives Nigeria access to finance, technical advice and a say in shaping international economic rules, though it also means Nigeria must meet conditions these bodies attach to loans and agreements." },
        { tip: "Separate short term financial rescue (IMF) from long term development loans (World Bank). This distinction is commonly tested." }
      ],
      fastTips: [
        "The IMF gives short term balance of payments support; the World Bank gives long term development loans.",
        "ECOWAS, founded 1975, focuses on West African economic integration; the AU covers the whole continent.",
        "The WTO sets and enforces the rules of international trade between member countries."
      ],
      questions: []
    },
    {
      id: "internationaltrade",
      title: "International trade",
      summary: "The basis for international trade, exchange rates, the composition and direction of Nigeria's foreign trade, and balance of payments problems.",
      lesson: [
        { h: "Basis for international trade" },
        { p: "Countries trade because they have different resources, climates and skills, so no country can produce everything it needs efficiently. The theory of absolute advantage says a country should specialise in and export the good it can produce more efficiently (using fewer resources) than another country. The theory of comparative advantage, a more complete explanation, says a country should specialise in the good it produces at the lowest opportunity cost, even if another country is better at producing everything, because both countries can still gain from trading." },
        { example: { q: "Country A can produce either 10 units of cloth or 5 units of wine with its resources. Country B can produce either 6 units of cloth or 6 units of wine. Who has comparative advantage in wine?", steps: "Country A gives up 2 units of cloth for every unit of wine (10/5). Country B gives up 1 unit of cloth for every unit of wine (6/6). Country B's opportunity cost of wine is lower.", a: "Country B has comparative advantage in wine, since it gives up less cloth to produce it." } },
        { h: "Composition and direction of Nigeria's foreign trade" },
        { p: "Nigeria's exports are dominated by crude oil and petroleum products, with smaller shares from cocoa, other agricultural produce and some manufactured goods. Nigeria's imports are mostly manufactured goods, machinery, refined petroleum products and food items. Major trading partners include countries in Europe, Asia (especially China and India) and the United States, alongside growing trade within ECOWAS." },
        { h: "Exchange rates" },
        { p: "An exchange rate is the price of one currency in terms of another. Under a fixed exchange rate, government or the central bank sets the rate and defends it. Under a floating exchange rate, the rate is determined by the demand for and supply of the currency in the foreign exchange market. A managed float allows the rate to move but with central bank intervention to limit sharp swings." },
        { h: "Balance of trade and balance of payments" },
        { p: "The balance of trade is the difference between the value of visible exports and visible imports. The balance of payments is a wider record covering trade in goods, services, income flows and capital movements. A persistent deficit can be corrected by devaluation (making exports cheaper and imports dearer), import restrictions, export promotion, or seeking foreign loans and aid." },
        { tip: "In comparative advantage questions, always compare the opportunity cost of producing ONE good in terms of the other, not just the raw output numbers." }
      ],
      fastTips: [
        "Comparative advantage is based on lower opportunity cost, not just being better at producing everything.",
        "Balance of trade covers only goods. Balance of payments covers goods, services, income and capital.",
        "Devaluation makes a country's exports cheaper abroad and its imports more expensive at home."
      ],
      questions: []
    },
    {
      id: "marketstructures",
      title: "Market structures",
      summary: "Perfect competition and imperfect markets (monopoly and monopolistic competition), their equilibrium conditions, and break-even and shut-down analysis.",
      lesson: [
        { h: "Perfectly competitive market" },
        { p: "A perfectly competitive market has many small buyers and sellers, a homogeneous (identical) product, free entry and exit, and perfect information. No single firm can influence price, so each firm is a price taker, facing a perfectly horizontal demand curve equal to its average revenue (AR) and marginal revenue (MR). A firm maximises profit where marginal cost (MC) equals marginal revenue (MR)." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Perfect competition equilibrium\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"110\" x2=\"320\" y2=\"110\" stroke=\"var(--brand)\" stroke-width=\"2.4\"/><path d=\"M 70 185 Q 160 120 260 40\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\"/><line x1=\"196\" y1=\"110\" x2=\"196\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><circle cx=\"196\" cy=\"110\" r=\"3.5\" fill=\"currentColor\"/><text x=\"300\" y=\"103\" class=\"dg-t dg-b\">P = AR = MR</text><text x=\"262\" y=\"35\" class=\"dg-t dg-b\">MC</text><text x=\"186\" y=\"205\" class=\"dg-t\">Qe</text></svg>", caption: "Perfect competition: the firm is a price taker, so AR = MR, and output is fixed where MC = MR." } },
        { h: "Monopoly and discriminatory monopoly" },
        { p: "A monopoly is a market with a single seller of a product with no close substitutes, protected by barriers to entry. The monopolist's demand curve slopes downward, so marginal revenue falls faster than average revenue (price). The firm maximises profit where MC = MR, then reads the price off the demand curve at that output, usually earning supernormal (above normal) profit in both the short run and the long run, since barriers block new firms from entering to compete the profit away. Discriminatory monopoly occurs when the same monopolist charges different prices to different groups of buyers for the same good, based on their different willingness or ability to pay." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Monopoly equilibrium\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 60 50 L 310 170\" stroke=\"var(--brand)\" stroke-width=\"2.2\" fill=\"none\"/><path d=\"M 60 50 L 185 170\" stroke=\"var(--brand)\" stroke-width=\"2.2\" stroke-dasharray=\"5 4\" fill=\"none\"/><path d=\"M 80 185 Q 170 120 280 60\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\"/><rect x=\"110\" y=\"78\" width=\"60\" height=\"34\" fill=\"var(--accent)\" opacity=\"0.25\"/><line x1=\"140\" y1=\"78\" x2=\"140\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"290\" y=\"165\" class=\"dg-t dg-b\">AR(D)</text><text x=\"190\" y=\"175\" class=\"dg-t dg-b\">MR</text><text x=\"282\" y=\"55\" class=\"dg-t dg-b\">MC</text><text x=\"112\" y=\"72\" class=\"dg-s\">Supernormal profit</text><text x=\"130\" y=\"205\" class=\"dg-t\">Qm</text></svg>", caption: "Monopoly: output is set where MC = MR, but price is read off the demand (AR) curve above that point, leaving a supernormal profit." } },
        { h: "Monopolistic competition" },
        { p: "Monopolistic competition has many sellers of a slightly differentiated product, such as branded soap or restaurants, with easy entry and exit but each firm having some control over its own price because of its brand or features. In the short run firms may earn supernormal profit, but easy entry of new firms in the long run competes this away, leaving only normal profit." },
        { h: "Break-even and shut-down analysis" },
        { p: "A firm breaks even where total revenue equals total cost (normal profit only, zero economic profit). In the short run, a firm should keep producing as long as price covers average variable cost, even if it is not covering all fixed cost, since it is still contributing something toward fixed cost. If price falls below average variable cost, the firm should shut down immediately, since producing would lose even more than its fixed cost alone." },
        { tip: "The shut-down rule is one of the most tested ideas here: below average variable cost, stop producing; between average variable cost and average total cost, keep producing at a loss in the short run." }
      ],
      fastTips: [
        "Perfect competition: AR = MR, a horizontal demand curve, firm is a price taker.",
        "Monopoly: MC = MR decides output, but price is read off the downward sloping demand (AR) curve above MR.",
        "Shut down if price falls below average variable cost; otherwise keep producing even at a short run loss."
      ],
      questions: []
    },
    {
      id: "methodstools",
      title: "Methods and tools of economic analysis",
      summary: "Tables, charts and graphs, measures of central tendency and dispersion, and the inductive, deductive, positive and normative approaches.",
      lesson: [
        { h: "Basic tools: tables, charts and graphs" },
        { p: "Economists present data in tables for exact figures, bar charts and pie charts for comparing categories, and line graphs for showing trends over time, such as how price changes affect quantity demanded. Interpreting a graph correctly, reading the right axis and the right curve, is a core examined skill." },
        { h: "Measures of central tendency" },
        { table: { head: ["Measure", "Meaning"], rows: [["Mean", "Sum of all values divided by the number of values"], ["Median", "The middle value when data is arranged in order"], ["Mode", "The value that occurs most often"]] } },
        { example: { q: "Find the mean, median and mode of: 4, 6, 6, 8, 10, 6, 12.", steps: "Mean = (4+6+6+8+10+6+12) ÷ 7 = 52 ÷ 7 ≈ 7.43. Arranged in order: 4, 6, 6, 6, 8, 10, 12, so the median (middle value) is 6. The mode, the most frequent value, is 6.", a: "Mean ≈ 7.43, median = 6, mode = 6." } },
        { h: "Measures of dispersion" },
        { p: "Range is the difference between the highest and lowest values. Variance measures, on average, how far values are spread from the mean, found by averaging the squared differences from the mean. Standard deviation is the square root of the variance, and is easier to interpret because it is in the same unit as the original data." },
        { formula: ["Range = highest value − lowest value", "Variance = average of (each value − mean)²", "Standard deviation = √variance"] },
        { h: "Merits of these tools" },
        { p: "These tools simplify large amounts of data into a form that is easy to compare and interpret, and they allow economists to describe a typical value (central tendency) as well as how spread out or consistent the data is (dispersion)." },
        { h: "Scientific approach: inductive and deductive methods" },
        { p: "The inductive method starts from specific observations and builds up a general conclusion or theory. The deductive method starts from a general theory or assumption and works down to predict specific outcomes, which can then be tested against real data." },
        { h: "Positive and normative reasoning" },
        { p: "Positive statements describe what is, and can be tested as true or false against facts, such as 'Nigeria's inflation rate rose last year'. Normative statements describe what ought to be, based on value judgements, such as 'government should reduce taxes', and cannot be proved true or false by facts alone." },
        { tip: "A quick test for positive versus normative: if the statement contains words like 'should', 'ought' or 'better', it is normative. If it can be checked against data, it is positive." }
      ],
      fastTips: [
        "Mean, median and mode are measures of central tendency; range, variance and standard deviation are measures of dispersion.",
        "Standard deviation is simply the square root of the variance.",
        "Positive statements can be tested as fact; normative statements involve value judgement, such as 'should' or 'ought'."
      ],
      questions: []
    },
    {
      id: "moneyinflation",
      title: "Money and inflation",
      summary: "Types and functions of money, the quantity theory of money, inflation and deflation, and the consumer price index.",
      lesson: [
        { h: "Types, characteristics and functions of money" },
        { p: "Money includes coins and notes (legal tender) and bank deposits that can be transferred by cheque or transfer. Good money should be generally acceptable, portable, durable, divisible, scarce enough to hold value, and stable in value. Its four functions are a medium of exchange, a unit of account, a store of value and a standard of deferred payment." },
        { h: "Demand for and supply of money" },
        { p: "People demand money to hold for three main reasons: the transactions motive, to pay for everyday purchases, the precautionary motive, to cover unexpected expenses, and the speculative motive, to take advantage of expected changes in the price of financial assets. The supply of money is controlled mainly by the central bank, through currency issue and its influence over bank lending." },
        { h: "The quantity theory of money (Fisher equation)" },
        { p: "The quantity theory of money states that the general price level is determined by the amount of money in circulation, relative to the output of goods and services. Fisher's equation expresses this as MV = PT, where M is the money supply, V is the velocity of circulation (how often money changes hands), P is the general price level, and T is the total number of transactions. If M rises while V and T stay the same, P must rise, that is, prices rise." },
        { formula: ["MV = PT", "M = money supply, V = velocity of circulation, P = price level, T = volume of transactions"] },
        { h: "The value of money and the price level" },
        { p: "The value of money is what it can buy; it moves inversely with the price level. When the price level rises, the same amount of money buys less, so the value of money falls." },
        { h: "Inflation" },
        { p: "Inflation is a general and persistent rise in the price level over time. Demand-pull inflation happens when total demand in the economy outruns the economy's capacity to supply goods. Cost-push inflation happens when rising costs, such as wages or imported raw materials, push up prices. Effects of inflation include falling real value of savings, reduced purchasing power for people on fixed incomes, and, if too severe, loss of confidence in the currency. Inflation can be controlled through tight monetary policy (raising interest rates, reducing money supply) and tight fiscal policy (cutting government spending or raising taxes)." },
        { h: "Deflation" },
        { p: "Deflation is a general and persistent fall in the price level over time, the opposite of inflation. It can be caused by a sharp fall in total demand or an oversupply of goods. While it raises the real value of money, prolonged deflation can discourage spending (as buyers wait for even lower prices), reduce profits and raise unemployment, so governments often try to control it with expansionary monetary and fiscal policy." },
        { h: "The consumer price index (CPI)" },
        { p: "The CPI measures the average change in prices of a fixed basket of goods and services bought by a typical household, compared to a base year." },
        { example: { q: "The cost of a fixed basket of goods was ₦40,000 in the base year and is ₦46,000 this year. Calculate the CPI for this year.", steps: "CPI = (cost this year ÷ cost in base year) × 100 = (46,000 ÷ 40,000) × 100 = 115.", a: "CPI = 115, meaning prices have risen by 15 percent since the base year." } },
        { tip: "MV = PT: if you are given any three values, you can always solve for the fourth by simple division." }
      ],
      fastTips: [
        "Fisher's equation is MV = PT. A rise in money supply (M), with V and T unchanged, raises prices (P).",
        "Demand-pull inflation comes from excess demand; cost-push inflation comes from rising production costs.",
        "CPI = (cost of the basket this year ÷ cost in the base year) × 100."
      ],
      questions: []
    },
    {
      id: "incomedetermination",
      title: "National income: circular flow, multiplier and equilibrium",
      summary: "The circular flow of income in two and three sector models, consumption, investment and savings, and the multiplier.",
      lesson: [
        { h: "The circular flow of income" },
        { p: "In the simplest two-sector model, households supply land, labour, capital and enterprise to firms and receive income (rent, wages, interest, profit) in return; households then spend this income buying goods and services from firms, so income flows in a circle between the two sectors. The three-sector model adds government, which collects taxes from households and firms and in turn spends on public goods and transfer payments, injecting money back into the flow." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 230\" class=\"dg\" role=\"img\" aria-label=\"Circular flow of income, three sector model\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"222\" rx=\"10\" class=\"dg-box\"/><rect x=\"26\" y=\"24\" width=\"110\" height=\"54\" rx=\"8\" class=\"dg-c1\"/><text x=\"81\" y=\"55\" class=\"dg-t dg-b\" text-anchor=\"middle\">Households</text><rect x=\"224\" y=\"24\" width=\"110\" height=\"54\" rx=\"8\" class=\"dg-c2\"/><text x=\"279\" y=\"55\" class=\"dg-t dg-b\" text-anchor=\"middle\">Firms</text><rect x=\"125\" y=\"150\" width=\"110\" height=\"54\" rx=\"8\" class=\"dg-tri\"/><text x=\"180\" y=\"181\" class=\"dg-t dg-b\" text-anchor=\"middle\">Government</text><line x1=\"136\" y1=\"38\" x2=\"224\" y2=\"38\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"180\" y=\"32\" class=\"dg-s\" text-anchor=\"middle\">Factor services</text><line x1=\"224\" y1=\"64\" x2=\"136\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"1.6\"/><text x=\"180\" y=\"80\" class=\"dg-s\" text-anchor=\"middle\">Income: rent, wages, interest, profit</text><line x1=\"110\" y1=\"78\" x2=\"155\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"80\" y=\"115\" class=\"dg-s\">Taxes</text><line x1=\"150\" y1=\"150\" x2=\"105\" y2=\"78\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"50\" y=\"135\" class=\"dg-s\">Transfers</text><line x1=\"250\" y1=\"78\" x2=\"210\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"270\" y=\"115\" class=\"dg-s\">Taxes</text><line x1=\"205\" y1=\"150\" x2=\"245\" y2=\"78\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><text x=\"285\" y=\"140\" class=\"dg-s\">Subsidies</text></svg>", caption: "The three-sector circular flow: households and firms exchange factor services for income, and both pay taxes to, and receive transfers or subsidies from, government." } },
        { h: "Consumption, investment and savings" },
        { p: "Consumption is household spending on goods and services for current use. Savings is the part of income not spent on consumption. Investment is spending by firms on capital goods, such as machinery and buildings, meant to produce more in the future. In equilibrium, planned savings equals planned investment." },
        { h: "The multiplier" },
        { p: "The multiplier shows how an initial change in spending (an injection, such as new investment) leads to an even bigger final change in national income, because one person's spending becomes another person's income, which is partly spent again, and so on. It depends on the marginal propensity to consume (MPC), the fraction of extra income that is spent rather than saved." },
        { formula: ["Multiplier (k) = 1 ÷ (1 − MPC)", "MPC + MPS = 1", "Change in income = k × change in injection"] },
        { example: { q: "If the marginal propensity to consume is 0.75, and government increases spending by ₦20 billion, find the multiplier and the total change in national income.", steps: "Multiplier = 1 ÷ (1 − 0.75) = 1 ÷ 0.25 = 4. Change in income = 4 × 20 billion = 80 billion.", a: "The multiplier is 4, and national income rises by ₦80 billion in total." } },
        { tip: "A higher MPC (people spend more of each extra naira) means a bigger multiplier, since more of each round of income gets re-spent." }
      ],
      fastTips: [
        "In the three-sector model, taxes flow from households and firms to government; transfers and subsidies flow back.",
        "The multiplier equals 1 divided by (1 minus the marginal propensity to consume).",
        "In equilibrium, planned savings equals planned investment."
      ],
      questions: []
    },
    {
      id: "naturalresources",
      title: "Natural resources and the Nigerian economy",
      summary: "The contribution of oil and non-oil sectors, the roles of NNPC and OPEC, upstream and downstream activities, and environmental effects.",
      lesson: [
        { h: "Contribution of oil and non-oil sectors" },
        { p: "The oil sector supplies the bulk of government revenue and foreign exchange earnings, but employs a relatively small share of the workforce directly. The non-oil sector, including agriculture, trade, and services, employs far more people and contributes a larger share of real GDP, even though it earns less foreign exchange than oil." },
        { h: "Development of major natural resources" },
        { p: "Nigeria has developed petroleum (mainly in the Niger Delta), natural gas, and solid minerals such as coal (Enugu), tin and columbite (Jos Plateau), gold, limestone (used for cement), and some diamond and timber resources, though solid minerals remain far less developed than petroleum." },
        { h: "Linkage effects" },
        { p: "A linkage effect is the way one industry's growth stimulates related industries. A backward linkage occurs when an industry's demand for inputs stimulates suppliers, such as oil drilling stimulating equipment and engineering services. A forward linkage occurs when an industry's output becomes an input for another, such as crude oil supplying refineries and petrochemical plants." },
        { h: "The role of NNPC and OPEC" },
        { p: "The Nigerian National Petroleum Company (NNPC, formerly a corporation) manages Nigeria's interests in the oil industry, including joint ventures with international oil companies. OPEC (Organization of Petroleum Exporting Countries), which Nigeria joined in 1971, coordinates oil production quotas among member countries to help stabilise world oil prices." },
        { h: "Upstream and downstream activities" },
        { p: "Upstream activities cover exploration and production, finding and extracting crude oil and gas. Downstream activities cover refining crude oil into usable products, such as petrol, diesel and kerosene, along with their distribution and marketing." },
        { h: "Environmental effects and their control" },
        { p: "Oil exploitation has caused oil spills, gas flaring, water and land pollution in the Niger Delta, damaging farmland and fishing grounds. Control measures include stricter environmental regulation, gas flare-out policies, and compensation or clean-up programmes for affected communities." },
        { tip: "Upstream = finding and producing crude. Downstream = refining and selling fuel products. Many questions simply test which word goes with which activity." }
      ],
      fastTips: [
        "The oil sector earns most foreign exchange, but the non-oil sector employs far more Nigerians.",
        "Upstream means exploration and production; downstream means refining and distribution.",
        "NNPC manages Nigeria's oil interests; OPEC, joined in 1971, coordinates production among oil exporting countries."
      ],
      questions: []
    },
    {
      id: "population",
      title: "Population",
      summary: "Population theories, census importance and problems, population policy, and the size, growth, structure and distribution of population.",
      lesson: [
        { h: "Meaning and theories of population" },
        { p: "Population refers to the total number of people living in a given area at a given time. The Malthusian theory, by Thomas Malthus, argued that population grows geometrically (1, 2, 4, 8...) while food supply grows only arithmetically (1, 2, 3, 4...), so population tends to outrun food supply unless checked by famine, disease, war, or moral restraint. Critics note this theory has not matched reality in many countries because of improvements in agricultural technology." },
        { h: "Relevance of population theories to Nigeria" },
        { p: "Nigeria's rapid population growth, alongside relatively slow growth in food production and infrastructure, is sometimes discussed in Malthusian terms, raising concerns about food security, unemployment and pressure on social services, though better farming technology can and does raise food supply faster than Malthus assumed." },
        { h: "Size, growth and composition: overpopulation, underpopulation and optimum population" },
        { p: "A country is overpopulated when its population is too large for its resources to support a comfortable standard of living. It is underpopulated when its population is too small to fully use its available resources efficiently. Optimum population is the population size that gives the highest output or income per person, given the resources and technology available; both overpopulation and underpopulation lead to a lower income per person than the optimum." },
        { h: "Determinants of size, composition and growth" },
        { ul: ["Birth rate (number of births per 1,000 people per year)", "Death rate (number of deaths per 1,000 people per year)", "Net migration (people entering minus people leaving)", "Age and sex structure of the population"] },
        { formula: ["Natural increase rate = birth rate − death rate"] },
        { h: "Census: importance and problems" },
        { p: "A census is an official count of a country's population, usually including details such as age, sex and location. It is important for planning schools, hospitals, infrastructure, and for allocating political representation and revenue. Problems with census taking in Nigeria include undercounting or overcounting for political and funding reasons, poor record keeping, difficulty reaching remote areas, and public distrust of the exercise." },
        { h: "Population policy and economic development" },
        { p: "A population policy sets government goals and measures affecting population size, growth or distribution, such as family planning programmes, spacing of births, and awareness campaigns, aimed at matching population growth with the growth of resources and services needed to support a reasonable standard of living." },
        { h: "Structure and distribution of population" },
        { p: "Population structure refers to the breakdown of a population by age and sex, often shown using a population pyramid; Nigeria's structure is typically broad at the base, showing a young, fast growing population. Distribution refers to how population is spread across regions, with Nigeria's population more concentrated in the south and in urban centres than in some northern rural areas." },
        { tip: "A census dispute in Nigeria is almost always about political representation or revenue allocation, since both depend on population figures." }
      ],
      fastTips: [
        "Malthus: population grows geometrically, food supply grows arithmetically, hence pressure on resources.",
        "Optimum population gives the highest income per person; both overpopulation and underpopulation give less.",
        "Natural increase rate equals the birth rate minus the death rate."
      ],
      questions: []
    },
    {
      id: "publicfinance",
      title: "Public finance",
      summary: "Fiscal policy, government budgets and debt, taxation principles and incidence, revenue allocation, sources of revenue, and the effects of public expenditure.",
      lesson: [
        { h: "Meaning and objectives of public finance" },
        { p: "Public finance is the study of how government raises revenue and spends it. Its objectives include funding public goods and services, promoting economic stability and growth, reducing inequality through redistribution, and correcting market failures." },
        { h: "Fiscal policy and its instruments" },
        { p: "Fiscal policy is the use of government spending and taxation to influence the economy. An expansionary fiscal policy (more spending, lower taxes) is used to stimulate a sluggish economy. A contractionary fiscal policy (less spending, higher taxes) is used to cool down an overheating economy or reduce inflation." },
        { h: "Government budget and public debt" },
        { table: { head: ["Budget type", "Meaning"], rows: [["Balanced budget", "Revenue equals expenditure"], ["Surplus budget", "Revenue is greater than expenditure"], ["Deficit budget", "Expenditure is greater than revenue"]] } },
        { p: "A deficit must be financed, usually by borrowing, which creates public debt. Domestic debt is owed to lenders within the country; external debt is owed to foreign lenders or institutions. Heavy public debt can crowd out private investment and burden future taxpayers with repayment." },
        { h: "Principles of taxation and tax incidence" },
        { ul: ["Equity: tax should be fair, often meaning those with more income pay more", "Certainty: taxpayers should know how much, when and how to pay", "Convenience: tax should be collected in a manner and at a time convenient to the payer", "Economy: the cost of collecting the tax should be low compared to revenue raised"] },
        { p: "Tax incidence refers to who actually bears the final burden of a tax, which may differ from who legally pays it; for example, a seller may legally remit a sales tax, but pass some or all of its cost on to buyers through higher prices, so part of the incidence falls on consumers." },
        { h: "Sources of government revenue" },
        { ul: ["Taxes (direct and indirect)", "Royalties, such as from oil and mineral extraction", "Rents from government property", "Grants and aid from other governments or international bodies", "Fees, fines and licences"] },
        { h: "Revenue allocation and resource control in Nigeria" },
        { p: "Revenue allocation is the sharing of government revenue among the federal, state and local governments, guided by a sharing formula that considers factors such as population, equality of states, and derivation (the share returned to the state where the revenue, such as oil, was generated). Resource control debates in Nigeria concern how much derivation revenue oil producing states should keep, which has been a source of political tension, especially from the Niger Delta region." },
        { h: "Effects of public expenditure" },
        { p: "Public expenditure on infrastructure, education and health can raise productivity and living standards. However, excessive or poorly targeted spending can cause inflation (if it raises demand faster than supply can respond), crowd out private investment, or worsen public debt if not matched by adequate revenue." },
        { example: { q: "A government budgets ₦12 trillion in expenditure and expects ₦9 trillion in revenue. What type of budget is this, and by how much?", steps: "Expenditure (12 trillion) is greater than revenue (9 trillion), which is the definition of a deficit budget. The deficit is 12 − 9 = 3 trillion.", a: "A deficit budget of ₦3 trillion." } },
        { tip: "Tax incidence questions test WHO ends up bearing the cost, which is not always the same as who is legally billed for the tax." }
      ],
      fastTips: [
        "A deficit budget means expenditure exceeds revenue; it must be financed by borrowing, adding to public debt.",
        "Equity, certainty, convenience and economy are the four classic principles of taxation.",
        "Derivation is the share of revenue returned to the state where it was generated, central to Nigeria's resource control debates."
      ],
      questions: []
    },
    {
      id: "consumerbehaviour",
      title: "The theory of consumer behaviour",
      summary: "Utility concepts, the law of diminishing marginal utility, consumer surplus, and consumer equilibrium using indifference curves and the budget line.",
      lesson: [
        { h: "Utility concepts" },
        { p: "Utility is the satisfaction a consumer gets from consuming a good or service. Total utility is the overall satisfaction from all units consumed. Marginal utility is the extra satisfaction from consuming one more unit. Average utility is total utility divided by the number of units consumed. Cardinal utility assumes satisfaction can be measured in numbers (utils); ordinal utility assumes a consumer can only rank bundles of goods as more or less preferred, without assigning exact numbers." },
        { h: "The law of diminishing marginal utility and the law of demand" },
        { p: "The law of diminishing marginal utility states that as a person consumes more units of a good, the extra satisfaction from each additional unit eventually falls. This underlies the law of demand: because marginal utility falls as more is consumed, a consumer will only buy more units if the price falls, matching the lower extra satisfaction they provide." },
        { example: { q: "A consumer's total utility from eating oranges is 10, 18, 24, 28 and 30 utils for the 1st to 5th orange. Find the marginal utility of the 4th orange.", steps: "Marginal utility of the 4th orange = total utility of 4 oranges minus total utility of 3 oranges = 28 − 24 = 4.", a: "Marginal utility of the 4th orange = 4 utils." } },
        { h: "Consumer surplus" },
        { p: "Consumer surplus is the difference between what a consumer is willing to pay for a good and what they actually pay. It is used in real life to show the extra value or gain consumers receive from being able to buy a good at the market price rather than at the higher price some would have paid." },
        { h: "Indifference curve and the budget line" },
        { p: "An indifference curve shows all the combinations of two goods that give a consumer the same total satisfaction, so the consumer is indifferent between any point on the curve. It slopes downward and is convex to the origin. The budget line shows all the combinations of two goods a consumer can afford, given their income and the prices of the goods; it is a straight line whose slope reflects the ratio of the two prices." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Indifference curve and budget line\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 70 60 Q 150 120 290 160\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\"/><line x1=\"65\" y1=\"35\" x2=\"300\" y2=\"180\" stroke=\"var(--brand)\" stroke-width=\"2.2\"/><circle cx=\"176\" cy=\"104\" r=\"4\" fill=\"currentColor\"/><text x=\"292\" y=\"150\" class=\"dg-t dg-b\">Indifference curve</text><text x=\"250\" y=\"175\" class=\"dg-t dg-b\">Budget line</text><text x=\"184\" y=\"98\" class=\"dg-t\">E</text><text x=\"34\" y=\"18\" class=\"dg-t\">Good Y</text><text x=\"296\" y=\"205\" class=\"dg-t\">Good X</text></svg>", caption: "Consumer equilibrium, E, is where the budget line is tangent to (just touches) the highest attainable indifference curve." } },
        { h: "Consumer equilibrium and effects of a shift in the budget line" },
        { p: "Consumer equilibrium occurs where the budget line is tangent to the highest indifference curve the consumer can reach, so no other affordable combination gives more satisfaction. If income rises, the budget line shifts outward, parallel to itself (if prices stay the same), letting the consumer reach a higher indifference curve. If the price of one good falls, the budget line pivots outward on that good's axis." },
        { h: "Income and substitution effects" },
        { p: "A fall in the price of a good has two effects: the substitution effect, where the now relatively cheaper good is bought more as consumers switch away from substitutes, and the income effect, where the price fall effectively raises the consumer's real income, which (for a normal good) also raises the quantity bought." },
        { tip: "Consumer equilibrium is always where the budget line just touches (is tangent to) an indifference curve, never where it crosses two curves." }
      ],
      fastTips: [
        "Marginal utility is the extra satisfaction from one more unit; total utility is the sum for all units consumed.",
        "Consumer equilibrium is where the budget line is tangent to the highest reachable indifference curve.",
        "A price fall has both a substitution effect and an income effect on quantity demanded."
      ],
      questions: []
    },
    {
      id: "theorydemand",
      title: "The theory of demand",
      summary: "Demand schedules and curves, change in quantity demanded versus change in demand, types of demand, and elasticity of demand.",
      lesson: [
        { h: "Meaning, determinants and demand schedules" },
        { p: "Demand is the quantity of a good buyers are willing and able to purchase at given prices over a period. A demand schedule is a table showing quantity demanded at different prices; plotting it gives the demand curve. Determinants of demand include the price of the good, income, prices of related goods, tastes, population, and expectations about future prices." },
        { h: "Change in quantity demanded versus change in demand" },
        { p: "A change in quantity demanded is caused only by a change in the price of the good itself, shown as a movement along the same demand curve. A change in demand is caused by any other determinant (income, tastes, related prices, and so on), shown as a shift of the entire demand curve to a new position." },
        { h: "Types of demand" },
        { table: { head: ["Type", "Meaning"], rows: [["Composite demand", "A good is demanded for more than one use, such as maize for food and for animal feed"], ["Derived demand", "Demand for a good arises from demand for another good it helps produce, such as demand for cement because of demand for buildings"], ["Competitive demand", "Demand for substitute goods, where buying one reduces the need to buy the other, such as tea and coffee"], ["Joint demand", "Goods demanded together because they are used together, such as bread and butter"]] } },
        { h: "Elasticity of demand: types, determinants and measurement" },
        { p: "Price elasticity of demand measures how much quantity demanded responds to a price change. Income elasticity of demand measures how much quantity demanded responds to a change in income. Cross elasticity of demand measures how much the quantity demanded of one good responds to a change in the price of another good." },
        { formula: ["Price elasticity of demand = % change in quantity demanded ÷ % change in price", "Income elasticity of demand = % change in quantity demanded ÷ % change in income", "Cross elasticity of demand = % change in quantity demanded of good A ÷ % change in price of good B"] },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Elastic versus inelastic demand\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"75\" x2=\"330\" y2=\"75\" stroke=\"currentColor\" stroke-dasharray=\"4 3\" stroke-width=\"1\"/><line x1=\"50\" y1=\"140\" x2=\"330\" y2=\"140\" stroke=\"currentColor\" stroke-dasharray=\"4 3\" stroke-width=\"1\"/><path d=\"M 95 40 L 150 185\" stroke=\"var(--brand)\" stroke-width=\"2.4\" fill=\"none\"/><path d=\"M 65 55 L 310 165\" stroke=\"var(--accent)\" stroke-width=\"2.4\" fill=\"none\"/><text x=\"40\" y=\"72\" class=\"dg-t\">P2</text><text x=\"40\" y=\"144\" class=\"dg-t\">P1</text><text x=\"150\" y=\"35\" class=\"dg-t dg-b\">Dinelastic</text><text x=\"250\" y=\"155\" class=\"dg-t dg-b\">Delastic</text></svg>", caption: "For the same price change (P1 to P2), the steep curve (inelastic) shows a small change in quantity, while the flat curve (elastic) shows a large change in quantity." } },
        { h: "Importance of elasticity to consumers, producers and government" },
        { p: "Producers use elasticity to decide pricing: cutting price raises revenue only if demand is elastic. Government uses elasticity to choose which goods to tax heavily (goods with inelastic demand, since quantity bought changes little, protecting tax revenue) and to predict the effect of price controls. Consumers are affected because inelastic demand for necessities means price rises hit their budgets hard, since they cannot easily cut back." },
        { tip: "A steep demand curve is inelastic (quantity barely changes with price). A flatter demand curve is elastic (quantity changes a lot)." }
      ],
      fastTips: [
        "Change in quantity demanded: movement along the curve, caused only by the good's own price. Change in demand: a shift, caused by anything else.",
        "Composite demand = one good, several uses. Derived demand = demand because of another good. Joint demand = goods used together.",
        "Governments prefer to tax goods with inelastic demand, since the quantity bought changes little even as price (and tax) rises."
      ],
      questions: []
    },
    {
      id: "pricedetermination",
      title: "The theory of price determination",
      summary: "How equilibrium price and quantity are set, price legislation, the functions of the price system, and simple linear demand and supply equations.",
      lesson: [
        { h: "The concepts of market and price" },
        { p: "A market is any arrangement that brings buyers and sellers of a good together, whether a physical location or an online platform. Price is the amount of money a buyer must give up to obtain a unit of a good." },
        { h: "Equilibrium price and quantity in product and factor markets" },
        { p: "In a product market, equilibrium price and quantity occur where the quantity demanded equals the quantity supplied. In a factor market, such as the labour market, the same idea applies: the equilibrium wage is where the quantity of labour demanded by firms equals the quantity supplied by workers." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Equilibrium price and quantity, with a demand shift\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"35\" x2=\"310\" y2=\"175\" stroke=\"var(--brand)\" stroke-width=\"2.2\"/><line x1=\"110\" y1=\"35\" x2=\"330\" y2=\"160\" stroke=\"var(--brand)\" stroke-width=\"2.2\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"175\" x2=\"310\" y2=\"35\" stroke=\"var(--accent)\" stroke-width=\"2.4\"/><line x1=\"195\" y1=\"102\" x2=\"195\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><circle cx=\"195\" cy=\"102\" r=\"3.5\" fill=\"currentColor\"/><line x1=\"236\" y1=\"88\" x2=\"236\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><circle cx=\"236\" cy=\"88\" r=\"3.5\" fill=\"currentColor\"/><text x=\"298\" y=\"30\" class=\"dg-t dg-b\">S</text><text x=\"298\" y=\"180\" class=\"dg-t dg-b\">D</text><text x=\"320\" y=\"155\" class=\"dg-t dg-b\">D1</text><text x=\"200\" y=\"96\" class=\"dg-t\">E</text><text x=\"244\" y=\"82\" class=\"dg-t\">E1</text></svg>", caption: "An increase in demand (D shifts to D1) raises both the equilibrium price and quantity, from E to E1." } },
        { h: "Price legislation and its effects" },
        { p: "A maximum (ceiling) price is a legal price set below equilibrium to protect buyers, such as a price control on a staple food, but it tends to cause a shortage, since quantity demanded exceeds quantity supplied at that price, often leading to black markets. A minimum (floor) price is a legal price set above equilibrium to protect sellers, such as a minimum wage or minimum crop price, but it tends to cause a surplus, since quantity supplied exceeds quantity demanded." },
        { h: "Functions of the price system" },
        { ul: ["Rations scarce goods among competing buyers", "Signals producers what to produce more or less of", "Allocates resources to their most valued uses", "Determines how income is distributed, since prices determine factor rewards"] },
        { h: "Effects of changes in supply and demand on equilibrium" },
        { table: { head: ["Change", "Effect on price", "Effect on quantity"], rows: [["Demand increases", "Rises", "Rises"], ["Demand decreases", "Falls", "Falls"], ["Supply increases", "Falls", "Rises"], ["Supply decreases", "Rises", "Falls"]] } },
        { h: "Simple linear equations of demand and supply" },
        { example: { q: "Demand is Qd = 120 − 3P and supply is Qs = 30 + 2P. Find the equilibrium price and quantity.", steps: "At equilibrium, Qd = Qs: 120 − 3P = 30 + 2P. So 90 = 5P, giving P = 18. Substitute into demand: Qd = 120 − 3(18) = 120 − 54 = 66.", a: "Equilibrium price = 18, equilibrium quantity = 66." } },
        { tip: "A floor (minimum) price causes a SURPLUS. A ceiling (maximum) price causes a SHORTAGE. Students often mix these two up." }
      ],
      fastTips: [
        "Equilibrium is where quantity demanded equals quantity supplied, in both product and factor markets.",
        "A price ceiling below equilibrium causes a shortage; a price floor above equilibrium causes a surplus.",
        "To solve linear demand and supply equations, set Qd = Qs and solve for P, then substitute back for Q."
      ],
      questions: []
    },
    {
      id: "theoryproduction",
      title: "The theory of production",
      summary: "Total, average and marginal product, the law of variable proportion, producer equilibrium, production functions and returns to scale.",
      lesson: [
        { h: "Concepts of production: TP, AP and MP" },
        { p: "Total product (TP) is the total output produced using a given amount of inputs. Average product (AP) is total product divided by the number of units of the variable input (usually labour) used. Marginal product (MP) is the extra output produced by adding one more unit of the variable input." },
        { formula: ["AP = TP ÷ number of units of variable input", "MP = change in TP ÷ change in the variable input"] },
        { h: "The law of variable proportion" },
        { p: "This law, also called the law of diminishing returns, states that as more units of a variable input (such as labour) are added to a fixed input (such as land or capital), output at first rises at an increasing rate (increasing returns), then rises at a decreasing rate (diminishing returns), and may eventually fall (negative returns) if too many workers are crowded onto a fixed amount of land or machinery." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"TP, AP and MP curves, law of variable proportion\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 60 180 C 120 70, 200 55, 250 65 C 290 72, 310 100, 320 130\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.2\"/><path d=\"M 60 175 C 130 110, 210 95, 260 110 C 290 120, 310 140, 325 165\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M 60 160 C 110 70, 150 70, 190 110 C 230 150, 270 175, 320 188\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\"0.6\"/><line x1=\"245\" y1=\"20\" x2=\"245\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\"0.6\"/><text x=\"95\" y=\"202\" class=\"dg-s\">Stage I</text><text x=\"185\" y=\"202\" class=\"dg-s\">Stage II</text><text x=\"275\" y=\"202\" class=\"dg-s\">Stage III</text><text x=\"250\" y=\"60\" class=\"dg-t dg-b\">TP</text><text x=\"266\" y=\"112\" class=\"dg-t dg-b\">AP</text><text x=\"290\" y=\"182\" class=\"dg-t dg-b\">MP</text></svg>", caption: "Stage I: increasing returns (TP, AP and MP all rising). Stage II: diminishing returns (TP still rising, AP and MP falling). Stage III: MP turns negative, so TP falls." } },
        { h: "Division of labour and specialization" },
        { p: "Division of labour means breaking production into separate tasks, each done by a different worker, allowing specialization. Benefits include greater speed and skill from repetition, time saved from not switching tasks, and the chance to use specialised machinery, though it can also make work monotonous and workers dependent on each other." },
        { h: "Factors affecting productivity" },
        { ul: ["Skill and training level of the workforce", "Quality and amount of capital equipment available", "Division of labour and specialization", "Working conditions and worker motivation", "Level of technology used"] },
        { h: "Producer equilibrium: isoquant and isocost" },
        { p: "An isoquant shows all combinations of two inputs (typically labour and capital) that produce the same level of output. An isocost line shows all combinations of two inputs a firm can afford for a given total cost, given their prices. A producer reaches equilibrium, the least cost combination of inputs for that output, where the isoquant is tangent to the isocost line." },
        { h: "Production functions and returns to scale" },
        { p: "A production function shows the relationship between the quantity of inputs used and the quantity of output produced. Returns to scale describe what happens to output when ALL inputs are increased in the same proportion: increasing returns to scale (output rises by more than the inputs), constant returns to scale (output rises by the same proportion), or decreasing returns to scale (output rises by less than the inputs)." },
        { h: "Economies and diseconomies of scale" },
        { p: "Internal economies of scale are cost advantages a firm gains as it grows larger, such as buying raw materials in bulk at a discount, or spreading fixed costs over more output. External economies of scale are cost advantages a firm gains from the growth of the whole industry in its area, such as a pool of skilled local labour or specialised local suppliers. Beyond a certain size, diseconomies of scale, such as management and communication difficulties, can raise average costs again." },
        { tip: "Returns to scale is about changing ALL inputs together. The law of variable proportion is about changing only ONE input while others are fixed. Keep the two ideas separate." }
      ],
      fastTips: [
        "Law of variable proportion: increasing returns, then diminishing returns, then possibly negative returns, as one variable input rises.",
        "Producer equilibrium is where the isoquant is tangent to the isocost line, giving the least cost input combination.",
        "Internal economies of scale come from a firm's own growth; external economies come from the growth of the whole industry."
      ],
      questions: []
    },
    {
      id: "theorysupply",
      title: "The theory of supply",
      summary: "Supply schedules and curves, change in quantity supplied versus change in supply, types of supply, and elasticity of supply.",
      lesson: [
        { h: "Meaning, determinants and supply schedules" },
        { p: "Supply is the quantity of a good sellers are willing and able to offer for sale at given prices over a period. A supply schedule is a table showing quantity supplied at different prices; plotting it gives the supply curve, which slopes upward. Determinants of supply include the price of the good, cost of production, technology, taxes and subsidies, the price of related goods a firm could produce instead, and the number of sellers in the market." },
        { h: "Change in quantity supplied versus change in supply" },
        { p: "A change in quantity supplied is caused only by a change in the price of the good itself, shown as a movement along the same supply curve. A change in supply is caused by any other determinant (cost of production, technology, taxes, and so on), shown as a shift of the entire supply curve." },
        { h: "Types of supply" },
        { table: { head: ["Type", "Meaning"], rows: [["Joint/complementary supply", "Producing one good automatically produces another, such as beef and hide from cattle"], ["Composite supply", "A need can be met by more than one source, such as electricity from the grid or from a generator"], ["Competitive supply", "Resources used for one good could instead have produced another, such as land for cocoa instead of rubber"]] } },
        { h: "Elasticity of supply: determinants, measurement and applications" },
        { p: "Price elasticity of supply measures how much the quantity supplied responds to a change in price." },
        { formula: ["Price elasticity of supply = % change in quantity supplied ÷ % change in price"] },
        { p: "Supply tends to be more elastic when producers can easily increase output, such as when there is spare production capacity, stocks of the good can be held, or production can be increased quickly; it is more inelastic when production takes a long time to adjust, such as for agricultural crops with a fixed growing season, or where capacity is already fully used." },
        { example: { q: "The price of a good rises from ₦50 to ₦60, and quantity supplied rises from 200 to 260 units. Find the price elasticity of supply.", steps: "Percentage change in price = 10 ÷ 50 × 100 = 20 percent. Percentage change in quantity supplied = 60 ÷ 200 × 100 = 30 percent. Elasticity of supply = 30 ÷ 20 = 1.5.", a: "Elasticity of supply = 1.5, so supply is elastic." } },
        { h: "Applications" },
        { p: "Elasticity of supply helps explain why prices of agricultural goods swing more sharply than manufactured goods when demand changes suddenly, since farm supply is slow (inelastic) to adjust within a season, while factories can often raise output (elastic) more quickly." },
        { tip: "Elasticity of supply above 1 is elastic; below 1 is inelastic; exactly 1 is unitary, following the same naming rule as demand elasticity." }
      ],
      fastTips: [
        "Change in quantity supplied: movement along the curve, from the good's own price. Change in supply: a shift, from any other cause.",
        "Joint supply means two products come from one process, like beef and hide from cattle.",
        "Supply is usually more elastic when producers can quickly adjust output, and more inelastic when production takes time, as with crops."
      ],
      questions: []
    },
    {
      id: "costsrevenue",
      title: "Theory of costs and revenue",
      summary: "Economists' and accountants' notions of cost, fixed, variable and marginal costs, short and long run cost curves, and total, average and marginal revenue.",
      lesson: [
        { h: "Accountants' and economists' notions of cost" },
        { p: "Accountants count only explicit costs, actual money payments made for inputs, such as wages, rent and raw materials. Economists also include implicit costs, the opportunity cost of resources the owner provides and does not pay for directly, such as the income the owner gave up by not working elsewhere, or the return foregone on capital invested in the business. Economic cost is therefore explicit cost plus implicit cost, which is why economic profit is usually lower than accounting profit for the same firm." },
        { h: "The concepts of cost" },
        { table: { head: ["Cost", "Meaning"], rows: [["Fixed cost (FC)", "Does not change with output, such as rent, paid even at zero output"], ["Variable cost (VC)", "Changes directly with output, such as raw materials and casual labour"], ["Total cost (TC)", "TC = FC + VC"], ["Average cost (AC)", "AC = TC ÷ output"], ["Marginal cost (MC)", "The extra cost of producing one more unit"]] } },
        { h: "Short run and long run cost curves" },
        { p: "In the short run, at least one input (usually capital, such as the factory building) is fixed, so average fixed cost falls continuously as output rises (since the same fixed cost is spread over more units), while average variable cost and average total cost are typically U-shaped, falling at first as efficiency improves, then rising as the law of variable proportion sets in. Marginal cost is also U-shaped and cuts both the average variable cost curve and the average total cost curve at their lowest points. In the long run, all inputs are variable, so there is no fixed cost, and the long run average cost curve traces out the lowest possible cost for each output level across all possible plant sizes." },
        { diagram: { svg: "<svg viewBox=\"0 0 360 220\" class=\"dg\" role=\"img\" aria-label=\"Short run cost curves\"><rect x=\"4\" y=\"4\" width=\"352\" height=\"212\" rx=\"10\" class=\"dg-box\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 65 50 Q 220 110 320 170\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" opacity=\"0.8\"/><path d=\"M 65 160 Q 150 90 220 92 Q 280 95 320 150\" fill=\"none\" stroke=\"var(--brand)\" stroke-width=\"2.2\"/><path d=\"M 65 120 Q 160 68 235 72 Q 290 76 320 115\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.2\"/><path d=\"M 70 185 Q 160 55 260 50 Q 300 48 320 75\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/><text x=\"290\" y=\"165\" class=\"dg-t\">AFC</text><text x=\"296\" y=\"145\" class=\"dg-t dg-b\">AVC</text><text x=\"296\" y=\"108\" class=\"dg-t dg-b\">AC</text><text x=\"296\" y=\"68\" class=\"dg-t dg-b\">MC</text></svg>", caption: "AFC falls continuously. AVC and AC are U-shaped. MC is U-shaped and cuts both AVC and AC at their lowest points." } },
        { h: "The concepts of revenue" },
        { table: { head: ["Revenue", "Meaning"], rows: [["Total revenue (TR)", "TR = price × quantity sold"], ["Average revenue (AR)", "AR = TR ÷ quantity sold; equals price per unit"], ["Marginal revenue (MR)", "The extra revenue from selling one more unit"]] } },
        { p: "In perfect competition, price is constant for the firm, so AR = MR = price, a horizontal line. Under imperfect competition, such as monopoly, price falls as more is sold, so the AR (demand) curve slopes downward and MR falls faster than AR (price), lying below it." },
        { h: "The relationship between marginal cost and the supply curve" },
        { p: "In perfect competition, a firm's short run supply curve is the rising portion of its marginal cost curve that lies above the average variable cost curve, since the firm maximises profit by producing where price equals marginal cost, and will not supply at all once price falls below average variable cost." },
        { example: { q: "A firm's total cost is ₦500,000 at zero output and ₦900,000 when producing 200 units. Find the fixed cost, the variable cost at 200 units, and the average cost at 200 units.", steps: "Fixed cost = total cost at zero output = ₦500,000. Variable cost at 200 units = total cost minus fixed cost = 900,000 − 500,000 = ₦400,000. Average cost at 200 units = total cost ÷ output = 900,000 ÷ 200 = ₦4,500.", a: "Fixed cost = ₦500,000, variable cost at 200 units = ₦400,000, average cost at 200 units = ₦4,500." } },
        { tip: "Marginal cost always cuts average variable cost and average total cost exactly at their lowest points. If a graph shows MC crossing AC anywhere else, it is drawn wrong." }
      ],
      fastTips: [
        "Economic cost includes implicit cost (opportunity cost); accounting cost counts only explicit money payments.",
        "AFC always falls; AVC and AC are U-shaped; MC is U-shaped and cuts both AVC and AC at their minimum points.",
        "In perfect competition, AR = MR = price (a horizontal line); in monopoly, MR lies below the downward sloping AR curve."
      ],
      questions: []
    }
  ]
};
