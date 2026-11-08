// Principles of Accounts questions in JAMB style, with generators that use new figures each time.
(function () {
  var M = "−", N = "₦";
  function c(q, a, b, d, e, expl, trap, vs, level) {
    var o = { q: q, options: [a, b, d, e], answer: 0, explanation: expl };
    if (trap) o.trap = trap;
    if (level) o.level = level;
    if (vs) o.variants = vs.map(function (v) { return { q: v[0], options: [v[1], v[2], v[3], v[4]], answer: 0, explanation: v[5] }; });
    return o;
  }
  function money(S, x) { return (x < 0 ? M : "") + N + S.comma(Math.abs(x)); }
  var Q = {};

  Q.doubleentry = [
    { gen: function (R, S) { var A = R.pick([500000, 800000, 1200000, 2000000]), L = R.pick([100000, 150000, 300000, 400000]), cap = A - L;
        return { q: "A business has assets of " + money(S, A) + " and liabilities of " + money(S, L) + ". Find the capital of the owner.", correct: money(S, cap), wrong: S.distract(money(S, cap), [money(S, A + L), money(S, L), money(S, A), money(S, cap + L / 2), money(S, cap + 50000)]),
          explanation: "Capital = Assets " + M + " Liabilities = " + S.comma(A) + " " + M + " " + S.comma(L) + " = " + S.comma(cap) + ".", steps: ["Write Assets = Capital + Liabilities.", "Capital = Assets " + M + " Liabilities.", S.comma(A) + " " + M + " " + S.comma(L) + " = " + S.comma(cap) + "."], trap: "Capital is not assets plus liabilities. Liabilities belong to outsiders, so they are taken away." }; } },
    c("A trader buys goods on credit from Ade. Which accounts are debited and credited?", "Debit purchases, credit Ade", "Debit Ade, credit purchases", "Debit cash, credit Ade", "Debit purchases, credit cash",
      "Goods are received, so purchases is debited. Ade has given value on credit, so Ade's account is credited.", "On credit means no cash moves, so cash is not involved.",
      [["Goods are bought on credit from Musa. The correct double entry is", "Debit purchases and credit Musa", "Debit Musa and credit purchases", "Debit stock and credit cash", "Debit cash and credit purchases", "Purchases gains value so it is debited. Musa is a creditor, so his account is credited."]]),
    c("Which of the following has a credit balance in the trial balance?", "Capital", "Rent paid", "Drawings", "Motor van",
      "Capital is a claim of the owner on the business and has a credit balance.", "Assets, expenses and drawings have debit balances."),
    c("The owner takes goods for private use. The entry is", "Debit drawings, credit purchases", "Debit purchases, credit drawings", "Debit drawings, credit capital", "Debit sales, credit drawings",
      "Drawings increase, which is a debit. Goods taken out reduce purchases, which is a credit."),
    c("A transaction that increases an asset and increases a liability at the same time is", "Buying a machine on credit", "Paying a creditor in cash", "Receiving cash from a debtor", "Withdrawing cash for private use",
      "A machine on credit raises assets and creditors together. The others change only one side or reduce an item.", "Check each option for what happens to assets and to liabilities."),
    { q: "Which of these statements about double entry are correct? I. Every transaction has a debit and a credit of equal value. II. An increase in an expense is credited. III. An increase in income is credited.", options: ["I and III only", "I and II only", "II and III only", "I, II and III"], answer: 0, explanation: "I and III are correct. An increase in an expense is debited, so II is false.", trap: "Expenses behave like assets. They are debited when they increase." },
    c("Which of the following is NOT an asset of a business?", "Amount owed to a supplier", "Stock of goods", "Cash at bank", "Money owed by a customer",
      "Money owed to a supplier is a liability. The others are assets.", "Read NOT. Amounts the business owes are liabilities."),
    c("Total assets are ₦2,400,000 and capital is ₦1,500,000. The liabilities are", "₦900,000", "₦3,900,000", "₦1,500,000", "₦2,400,000",
      "Liabilities = Assets minus Capital = 2,400,000 minus 1,500,000 = 900,000.", null, null, "uni")
  ];

  Q.cashbook = [
    { gen: function (R, S) { var F = R.pick([20000, 30000, 50000]), L = R.pick([4500, 6000, 8500, 12000]), sp = F - L;
        return { q: "A petty cashier started the month with a float of " + money(S, F) + " and has " + money(S, L) + " left at the end. How much will the cashier refund under the imprest system?", correct: money(S, sp), wrong: S.distract(money(S, sp), [money(S, L), money(S, F), money(S, F + L), money(S, sp + 5000), money(S, sp + 1000)]),
          explanation: "The refund equals the amount spent. Spent = Float " + M + " Cash left = " + S.comma(F) + " " + M + " " + S.comma(L) + " = " + S.comma(sp) + ".", steps: ["Spent = float minus cash left.", S.comma(F) + " " + M + " " + S.comma(L) + " = " + S.comma(sp) + ".", "The refund restores the float, so it equals " + S.comma(sp) + "."], trap: "The refund is what was spent, not what is left." }; } },
    c("Discount allowed is entered on which side of the cash book?", "Debit", "Credit", "Either side", "It is not entered in the cash book",
      "Discount allowed is an expense and appears on the debit side of the discount column.", "Discount received is on the credit side."),
    c("When cash is paid into the bank, a contra entry is recorded as", "Debit bank, credit cash", "Debit cash, credit bank", "Debit sales, credit bank", "Debit bank, credit capital",
      "The bank gains value so it is debited. Cash gives value so it is credited."),
    c("The cash book is described as", "A book of original entry and a ledger account", "Only a ledger account", "Only a book of original entry", "A statement of the trial balance",
      "The cash book is both a book of original entry and a ledger account for cash and bank."),
    c("A customer owes ₦40,000 and pays ₦38,000 in full settlement. In the cash book, the entry is", "Cash ₦38,000 and discount allowed ₦2,000 on the debit side", "Cash ₦38,000 and discount received ₦2,000 on the credit side", "Cash ₦40,000 on the debit side only", "Discount allowed ₦38,000 on the debit side",
      "The business receives ₦38,000 and gives the customer ₦2,000 as discount allowed. Both go on the debit side.", "Allowed means the business gave it, which is an expense."),
    { q: "Which of these are features of the imprest system? I. A fixed float is kept. II. The refund equals the amount spent. III. The float changes every month.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "I and II are correct. The float stays fixed, so III is false.", trap: "Under the imprest system the float never changes." },
    c("Which of the following is NOT recorded in a cash book?", "Goods bought on credit", "Cash sales", "Payment to a creditor by cheque", "Cash paid into the bank",
      "Goods bought on credit involve no cash or bank movement, so they are not recorded in the cash book."),
    c("The three columns on each side of a three column cash book are", "Discount, cash and bank", "Date, folio and details", "Debit, credit and balance", "Cash, stock and bank",
      "A three column cash book has discount, cash and bank columns on each side.", null, null, "uni")
  ];

  Q.ledgers = [
    { gen: function (R, S) { var d = R.pick([480000, 620000, 750000, 910000]), diff = R.pick([5000, 12000, 15000, 25000]), cr = d - diff;
        return { q: "The debit column of a trial balance totals " + money(S, d) + " and the credit column totals " + money(S, cr) + ". What entry would be placed in the suspense account to make them agree?", correct: "A credit of " + money(S, diff), wrong: S.distract("A credit of " + money(S, diff), ["A debit of " + money(S, diff), "A credit of " + money(S, d), "A debit of " + money(S, cr), "A credit of " + money(S, diff * 2)]),
          explanation: "The debit side exceeds the credit side by " + S.comma(d) + " " + M + " " + S.comma(cr) + " = " + S.comma(diff) + ". The credit side needs " + S.comma(diff) + " more, so a credit of " + S.comma(diff) + " goes in suspense.", steps: ["Find the difference: " + S.comma(d) + " " + M + " " + S.comma(cr) + " = " + S.comma(diff) + ".", "The larger side is the debit side.", "Place the difference on the smaller side, the credit side."], trap: "The balancing figure goes on the side that is smaller, not the side that is larger." }; } },
    c("Which of the following errors is NOT revealed by a trial balance?", "An error of commission", "Entering a debit with no credit", "A wrong total in the sales account", "Posting a credit twice",
      "An error of commission is made in the wrong account of the same class, so both sides are still equal. The other errors make the totals unequal.", "Errors that keep debits and credits equal cannot be found by a trial balance.",
      [["Which error would NOT cause the trial balance to disagree?", "Posting the sale to the wrong customer's account", "Posting a debit twice", "Forgetting to post the credit side", "Adding a ledger account wrongly", "Posting to the wrong customer's account keeps both sides equal, so it is not revealed."]]),
    c("Which of these has a debit balance?", "Drawings", "Creditors", "Capital", "Sales",
      "Drawings are a debit balance. Creditors, capital and sales are credit balances.", "Memory aid: assets, expenses and drawings are debit."),
    c("A transaction is left out of the books entirely. This is an error of", "Omission", "Commission", "Principle", "Original entry",
      "Leaving out a transaction completely is an error of omission."),
    c("The purchase of office furniture is entered as a purchase of goods. This is an error of", "Principle", "Omission", "Commission", "Reversal",
      "Furniture is a fixed asset, not a purchase of goods. This is the wrong class of account, so it is an error of principle."),
    { q: "Which of these are errors not revealed by a trial balance? I. Compensating errors. II. Error of original entry. III. A missing credit entry.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "I and II keep both sides equal. A missing credit makes the totals unequal, so III is revealed.", trap: "Ask whether the two sides remain equal after the error." },
    c("When an account is balanced, the balancing figure is placed on", "The side with the smaller total", "The side with the larger total", "The credit side always", "The debit side always",
      "The balancing figure makes the smaller side equal to the larger side before totals are drawn."),
    c("A trial balance can be defined as", "A list of ledger balances on one date", "A summary of all transactions in a year", "A statement of profit", "A list of all debtors only",
      "A trial balance lists all debit and credit balances at one date to test the arithmetic accuracy.", null, null, "uni")
  ];

  Q.finalaccounts = [
    { gen: function (R, S) { var os = R.pick([100000, 150000, 200000]), pu = R.pick([400000, 500000, 650000]), cs = R.pick([80000, 120000, 250000]), sa = pu + os - cs + R.pick([150000, 250000, 300000]), cogs = os + pu - cs, gp = sa - cogs;
        return { q: "A trader has opening stock " + money(S, os) + ", purchases " + money(S, pu) + ", closing stock " + money(S, cs) + " and sales " + money(S, sa) + ". Find the gross profit.", correct: money(S, gp), wrong: S.distract(money(S, gp), [money(S, sa - (os + pu + cs)), money(S, sa - pu), money(S, sa - (os + pu)), money(S, gp + 20000), money(S, gp - 20000)]),
          explanation: "Cost of goods sold = " + S.comma(os) + " + " + S.comma(pu) + " " + M + " " + S.comma(cs) + " = " + S.comma(cogs) + ". Gross profit = " + S.comma(sa) + " " + M + " " + S.comma(cogs) + " = " + S.comma(gp) + ".", steps: ["Cost of goods sold = opening stock + purchases " + M + " closing stock = " + S.comma(cogs) + ".", "Gross profit = sales " + M + " cost of goods sold.", S.comma(sa) + " " + M + " " + S.comma(cogs) + " = " + S.comma(gp) + "."], trap: "Closing stock is subtracted. Adding it is the most common slip." }; } },
    { gen: function (R, S) { var rent = R.pick([120000, 180000, 240000]), acc = R.pick([10000, 20000, 30000]), paid = rent - acc,
        right = money(S, rent);
        return { q: "Rent paid during the year was " + money(S, paid) + ". Rent of " + money(S, acc) + " is still owing at the year end. What is the rent expense in the profit and loss account?", correct: right, wrong: S.distract(right, [money(S, paid), money(S, paid - acc), money(S, rent + acc), money(S, acc)]),
          explanation: "An accrued expense is added to the amount paid. " + S.comma(paid) + " + " + S.comma(acc) + " = " + S.comma(rent) + ".", steps: ["The rent owing is an accrued expense.", "Add it to the cash paid: " + S.comma(paid) + " + " + S.comma(acc) + ".", "The expense for the year is " + S.comma(rent) + "."], trap: "An amount owing is added. An amount paid in advance is deducted." }; } },
    c("A prepaid expense is shown on the balance sheet as", "A current asset", "A current liability", "A fixed asset", "Capital",
      "A prepaid expense has been paid in advance, so the business has a right to future benefit. It is a current asset.", "Accrued means owed, which is a current liability."),
    c("Carriage inwards is treated as", "An addition to purchases in the trading account", "An expense in the profit and loss account", "A deduction from sales", "A current liability",
      "Carriage inwards is part of the cost of getting goods to the business, so it is added to purchases.", "Carriage outwards belongs to the profit and loss account."),
    c("Gross profit is calculated as", "Sales minus cost of goods sold", "Sales minus all expenses", "Purchases minus sales", "Net profit plus drawings",
      "Gross profit is the difference between sales and the cost of the goods sold."),
    { q: "Which of these statements are correct? I. Bad debts are an expense. II. Returns inwards are deducted from sales. III. Closing stock is added to opening stock to find the cost of goods sold.", options: ["I and II only", "II and III only", "I and III only", "I, II and III"], answer: 0, explanation: "I and II are correct. Closing stock is deducted, so III is false.", trap: "Closing stock reduces the cost of goods sold because those goods are still unsold." },
    c("Which of the following is NOT recorded in the trading account?", "Rent and rates", "Opening stock", "Purchases", "Returns inwards",
      "Rent and rates are expenses of the profit and loss account. The trading account deals with stock, purchases and sales."),
    c("Net profit is found by", "Adding other income to gross profit and deducting expenses", "Deducting purchases from sales", "Adding drawings to gross profit", "Adding expenses to gross profit",
      "Net profit = gross profit + other income − expenses.", null, null, "uni")
  ];

  Q.depreciation = [
    { gen: function (R, S) { var cost = R.pick([600000, 900000, 1200000, 1500000]), yrs = R.pick([4, 5, 6]), res = cost * R.pick([0.05, 0.1]) , dep = (cost - res) / yrs;
        return { q: "A machine costing " + money(S, cost) + " has a residual value of " + money(S, res) + " and a useful life of " + yrs + " years. Find the annual depreciation by the straight line method.", correct: money(S, dep), wrong: S.distract(money(S, dep), [money(S, cost / yrs), money(S, (cost + res) / yrs), money(S, res / yrs), money(S, dep + 10000), money(S, cost - res)]),
          explanation: "Depreciable amount = " + S.comma(cost) + " " + M + " " + S.comma(res) + " = " + S.comma(cost - res) + ". Divided by " + yrs + " years gives " + S.comma(dep) + " a year.", steps: ["Find the depreciable amount: cost minus residual value = " + S.comma(cost - res) + ".", "Divide by the life of " + yrs + " years.", S.comma(cost - res) + " ÷ " + yrs + " = " + S.comma(dep) + "."], trap: "Take away the residual value before dividing. Dividing the cost alone gives a larger answer." }; } },
    { gen: function (R, S) { var cost = R.pick([500000, 800000, 1000000]), rate = R.pick([10, 20, 25]), y1 = cost * rate / 100, nbv = cost - y1, y2 = nbv * rate / 100;
        return { q: "An asset costing " + money(S, cost) + " is depreciated at " + rate + "% a year on the reducing balance method. Find the depreciation charge for the second year.", correct: money(S, y2), wrong: S.distract(money(S, y2), [money(S, y1), money(S, y1 * 2), money(S, nbv), money(S, y2 + y1)]),
          explanation: "Year 1 charge = " + rate + "% of " + S.comma(cost) + " = " + S.comma(y1) + ". Net book value = " + S.comma(nbv) + ". Year 2 charge = " + rate + "% of " + S.comma(nbv) + " = " + S.comma(y2) + ".", steps: ["Year 1 charge = " + S.comma(y1) + ".", "Net book value after year 1 = " + S.comma(nbv) + ".", "Year 2 charge = " + rate + "% of " + S.comma(nbv) + " = " + S.comma(y2) + "."], trap: "Apply the rate to the net book value in year 2, not to the original cost." }; } },
    { gen: function (R, S) { var cost = R.pick([400000, 600000, 800000]), acc = R.pick([160000, 240000, 300000]), nbv = cost - acc, sp = nbv + R.pick([20000, 40000, 60000]), pr = sp - nbv;
        return { q: "A van bought for " + money(S, cost) + " has accumulated depreciation of " + money(S, acc) + " and is sold for " + money(S, sp) + ". Find the profit on disposal.", correct: money(S, pr), wrong: S.distract(money(S, pr), [money(S, sp - cost), money(S, sp), money(S, acc), money(S, pr + 10000), money(S, nbv)]),
          explanation: "Net book value = " + S.comma(cost) + " " + M + " " + S.comma(acc) + " = " + S.comma(nbv) + ". Profit = " + S.comma(sp) + " " + M + " " + S.comma(nbv) + " = " + S.comma(pr) + ".", steps: ["Net book value = cost " + M + " accumulated depreciation = " + S.comma(nbv) + ".", "Profit = sale price " + M + " net book value.", S.comma(sp) + " " + M + " " + S.comma(nbv) + " = " + S.comma(pr) + "."], trap: "Compare the sale price with the net book value, not with the original cost." }; } },
    c("An unpresented cheque is one that", "Has been written but not yet cleared by the bank", "Has been paid in but not yet credited", "Was returned unpaid", "Was cancelled by the bank",
      "An unpresented cheque is a payment recorded in the cash book that the bank has not yet processed.", "An uncredited lodgement is the receipt equivalent."),
    c("In a bank reconciliation, bank charges shown only on the bank statement should first be", "Entered in the cash book", "Added to the bank statement balance", "Ignored until next year", "Treated as an unpresented cheque",
      "Items known to the bank but missing from the cash book, such as bank charges, are first recorded in the cash book."),
    c("Which of the following is NOT a reason why the cash book and bank statement balances differ?", "A depreciation charge on a van", "Unpresented cheques", "Uncredited lodgements", "Bank charges",
      "Depreciation does not involve the bank. The other three cause differences."),
    { q: "Which statements about depreciation are correct? I. It spreads the cost of an asset over its life. II. It is a cash payment each year. III. Reducing balance gives a falling charge each year.", options: ["I and III only", "I and II only", "II and III only", "I, II and III"], answer: 0, explanation: "I and III are correct. Depreciation is a non cash charge, so II is false.", trap: "No cash leaves the business when depreciation is charged." },
    c("The straight line method charges", "The same amount each year", "A falling amount each year", "A rising amount each year", "The whole cost in the first year",
      "The straight line method spreads the depreciable amount equally over the years.", null, null, "uni")
  ];

  // Additional verified foundational practice items to complete the JAMB level pool.
  Q.doubleentry.push({ q: 'The basic accounting equation is', options: ['Assets = Capital + Liabilities', 'Assets = Expenses + Income', 'Capital = Assets + Drawings', 'Liabilities = Assets + Income'], answer: 0, explanation: 'The accounting equation states that assets are financed by the owner capital and liabilities.', level: "jamb" });
  Q.cashbook.push({ q: 'An increase in an asset is normally recorded on the', options: ['debit side', 'credit side', 'balance column only', 'narration line'], answer: 0, explanation: 'Under double entry, increases in assets are generally debited while decreases are credited.', level: "jamb" });
  Q.ledgers.push({ q: 'A source document for a credit purchase is commonly a', options: ['supplier invoice', 'receipt issued to customer', 'bank statement only', 'petty cash voucher'], answer: 0, explanation: 'A supplier invoice records goods or services supplied on credit and supports the purchase entry.', level: "jamb" });
  Q.finalaccounts.push({ q: 'A trial balance is prepared mainly to test the', options: ['arithmetical agreement of ledger balances', 'profitability of the business', 'market value of assets', 'cash flow forecast'], answer: 0, explanation: 'A trial balance checks whether total debit balances equal total credit balances, although it cannot detect every accounting error.', level: "jamb" });
  Q.depreciation.push({ q: 'The amount invested by the owner in a business is called', options: ['capital', 'revenue', 'expense', 'drawings'], answer: 0, explanation: 'Capital represents the owner investment in the business and forms part of the owner equity.', level: "jamb" });
  window.JAMB_QUESTIONS = window.JAMB_QUESTIONS || {};
  window.JAMB_QUESTIONS["accounting"] = Q;
})();
