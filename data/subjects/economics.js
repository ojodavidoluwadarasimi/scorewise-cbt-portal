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
    }
  ]
};
