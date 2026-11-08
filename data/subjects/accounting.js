// Principles of Accounts: double entry, cash book, ledgers and trial balance, final accounts, depreciation and bank reconciliation.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["accounting"] = {
  topics: [
    {
      id: "doubleentry",
      title: "Double entry and the accounting equation",
      summary: "The accounting equation, the debit and credit rules, and how every transaction affects two accounts.",
      lesson: [
        { h: "The accounting equation" },
        { p: "Every business owns assets, owes liabilities and is financed in part by its owner. The accounting equation says Assets = Capital + Liabilities. Capital is therefore Assets − Liabilities. Every transaction changes at least two items, and the equation stays balanced after each one. For example, if a trader buys goods on credit, stock (an asset) rises and creditors (a liability) rise by the same amount." },
        { h: "Debit and credit rules" },
        { p: "Double entry means that every transaction is recorded twice: once as a debit and once as a credit of equal value. Debit the account that receives value, and credit the account that gives value. An increase in an asset or an expense is debited. An increase in a liability, in capital or in income is credited. A decrease does the opposite." },
        { table: { head: ["Account type", "Increase", "Decrease"], rows: [["Asset", "Debit", "Credit"], ["Expense", "Debit", "Credit"], ["Liability", "Credit", "Debit"], ["Capital", "Credit", "Debit"], ["Income", "Credit", "Debit"], ["Drawings", "Debit", "Credit"]] } },
        { formula: ["Assets = Capital + Liabilities", "Capital = Assets − Liabilities"] },
        { example: { q: "A trader pays ₦5,000 rent in cash. Which accounts are debited and credited?", steps: "Rent is an expense that has increased, so debit the rent account. Cash is an asset that has decreased, so credit the cash account.", a: "Debit rent ₦5,000 and credit cash ₦5,000." } },
        { tip: "Ask two questions for every entry: which account gains value (debit) and which account gives value (credit)? Drawings are a debit because they reduce the owner's claim." }
      ],
      fastTips: [
        "Assets and expenses are debited when they increase. Liabilities, capital and income are credited.",
        "Capital is assets minus liabilities. Do not add them.",
        "Drawings are a debit balance, never an expense of the business."
      ],
      questions: []
    },
    {
      id: "cashbook",
      title: "Cash book and petty cash",
      summary: "The two column and three column cash book, contra entries, discounts and the imprest system.",
      lesson: [
        { h: "The cash book" },
        { p: "The cash book records every receipt and payment of cash and of money through the bank. It is both a book of original entry and a ledger account. Receipts are entered on the debit side and payments on the credit side. A three column cash book has columns for discount, cash and bank on each side. A contra entry is where both sides of a transaction are in the cash book, such as when cash is paid into the bank. It is marked C and is entered on the debit side of bank and the credit side of cash." },
        { h: "Discounts" },
        { p: "Discount allowed is given by the business to customers who pay early. It is an expense and is entered on the debit side of the cash book. Discount received is given to the business by suppliers. It is a gain and is entered on the credit side. Cash discounts are posted in total at the end of the period, not one by one." },
        { h: "Petty cash" },
        { p: "Petty cash is a small amount of cash kept for minor expenses. Under the imprest system, the cashier gives the petty cashier a fixed sum, called the float. At the end of the period, the cashier refunds exactly what was spent, so that the float is restored to its original amount." },
        { table: { head: ["Item", "Side of the cash book"], rows: [["Cash sales", "Debit"], ["Payment to a supplier", "Credit"], ["Discount allowed", "Debit"], ["Discount received", "Credit"], ["Cash paid into bank (contra)", "Debit bank, credit cash"]] } },
        { example: { q: "The petty cashier started with a float of ₦20,000 and has ₦6,500 left at the end of the month. How much is the refund under the imprest system?", steps: "The amount spent is the float minus the cash left: 20,000 − 6,500 = 13,500. The refund restores the float.", a: "₦13,500." } },
        { tip: "Discount allowed is on the debit side and discount received is on the credit side of the cash book. Learn this with the words allowed and received in alphabetical order, A before R, debit before credit." }
      ],
      fastTips: [
        "Debit side is receipts. Credit side is payments.",
        "Imprest refund equals the amount spent, which is float minus cash left.",
        "A contra entry has both sides in the cash book."
      ],
      questions: []
    },
    {
      id: "ledgers",
      title: "Ledgers and the trial balance",
      summary: "Posting to ledgers, balancing accounts, drawing up a trial balance and the errors it cannot reveal.",
      lesson: [
        { h: "The ledger and balancing accounts" },
        { p: "The ledger is the book that holds all the accounts of a business. Entries from the books of original entry, such as the sales journal and the cash book, are posted to the ledger. To balance an account, add both sides, find the difference, and place it on the smaller side as the balancing figure. The balance carried down is placed on the opposite side below the total and carried forward to start the next period." },
        { h: "The trial balance" },
        { p: "A trial balance is a list of all the ledger balances on one date. Debit balances are in one column and credit balances in the other. If the books are correct, the two totals agree. Assets, expenses and drawings have debit balances. Liabilities, capital and income have credit balances. A balanced trial balance does not prove that every entry is right." },
        { ul: ["Error of omission: a transaction is left out completely.", "Error of commission: an entry is made in the wrong account of the right class.", "Error of principle: an entry is made in the wrong class of account.", "Error of original entry: a wrong figure is used in both accounts.", "Compensating errors: two errors of equal size cancel each other.", "Reversal of entries: the debit and the credit are swapped."] },
        { example: { q: "The trial balance debit total is ₦480,000 and the credit total is ₦465,000. What entry is needed in the suspense account?", steps: "The debit side is larger by 480,000 − 465,000 = 15,000. A suspense account is opened to hold the difference. A credit of 15,000 is needed to make both totals agree.", a: "A credit balance of ₦15,000 in suspense." } },
        { tip: "A trial balance only catches errors that make the two sides unequal. An error that is entered correctly on both sides, even in the wrong account, is not revealed." }
      ],
      fastTips: [
        "Debit balances: assets, expenses and drawings. Credit balances: liabilities, capital and income.",
        "A balanced trial balance does not prove that the books are free from error.",
        "A difference in the trial balance is placed in a suspense account until it is found."
      ],
      questions: []
    },
    {
      id: "finalaccounts",
      title: "Adjustments and simple final accounts",
      summary: "The trading account, profit and loss account and the common year end adjustments.",
      lesson: [
        { h: "Trading and profit and loss accounts" },
        { p: "The trading account finds the gross profit. Gross profit equals sales minus the cost of goods sold. The cost of goods sold is opening stock plus purchases minus closing stock. Carriage inwards is added to purchases. Returns inwards are deducted from sales and returns outwards from purchases. The profit and loss account begins with the gross profit, adds other income, and subtracts expenses to find the net profit." },
        { formula: ["Cost of goods sold = Opening stock + Purchases − Closing stock", "Gross profit = Sales − Cost of goods sold", "Net profit = Gross profit + Other income − Expenses"] },
        { h: "Adjustments" },
        { p: "At the end of the year, some items must be adjusted so that the accounts show the true position. An accrued expense is owed but unpaid, so it is added to the expense and shown as a current liability. A prepaid expense has been paid for a future period, so it is deducted from the expense and shown as a current asset. Bad debts are written off as an expense. A provision for doubtful debts is also charged as an expense and reduces debtors on the balance sheet." },
        { example: { q: "Sales are ₦900,000, opening stock ₦100,000, purchases ₦500,000 and closing stock ₦150,000. Find the gross profit.", steps: "Cost of goods sold = 100,000 + 500,000 − 150,000 = 450,000. Gross profit = 900,000 − 450,000 = 450,000.", a: "₦450,000." } },
        { tip: "In an adjustment question, ask whether the item is owed (accrued, add to expense) or paid ahead (prepaid, deduct from expense). Then place it on the balance sheet on the opposite side." }
      ],
      fastTips: [
        "Cost of goods sold uses closing stock with a minus sign.",
        "Accrued expense is added. Prepaid expense is deducted.",
        "Carriage inwards belongs in the trading account, carriage outwards in the profit and loss account."
      ],
      questions: []
    },
    {
      id: "depreciation",
      title: "Depreciation and bank reconciliation",
      summary: "Straight line and reducing balance depreciation, the disposal of assets, and reconciling the cash book with the bank statement.",
      lesson: [
        { h: "Depreciation" },
        { p: "Depreciation spreads the cost of a fixed asset over its useful life. With the straight line method, the same amount is charged each year. With the reducing balance method, a fixed percentage is applied to the net book value, so the charge falls each year. Net book value is cost minus accumulated depreciation. When an asset is sold, profit or loss on disposal is the sale price minus the net book value." },
        { formula: ["Straight line = (Cost − Residual value) ÷ Years of life", "Reducing balance = Rate × Net book value", "Profit on disposal = Sale price − Net book value"] },
        { h: "Bank reconciliation" },
        { p: "A bank reconciliation statement explains why the cash book balance and the bank statement balance differ. Common reasons are unpresented cheques, which have been written but not yet cleared, uncredited lodgements, which have been paid in but not yet shown by the bank, and bank charges or direct credits that are not yet in the cash book. Items missing from the cash book are corrected in the cash book first. Timing items are used to reconcile the bank statement." },
        { example: { q: "A machine costs ₦600,000 and has a residual value of ₦60,000 and a life of 6 years. Find the straight line depreciation for one year.", steps: "Depreciable amount = 600,000 − 60,000 = 540,000. Divide by 6 years: 540,000 ÷ 6 = 90,000.", a: "₦90,000 per year." } },
        { tip: "Subtract the residual value first when you use the straight line method. For reducing balance, the percentage is applied to net book value, not to cost, after the first year." }
      ],
      fastTips: [
        "Straight line: cost minus residual value, then divide by the number of years.",
        "Reducing balance uses the net book value each year, not the cost.",
        "Unpresented cheques and uncredited lodgements are timing differences."
      ],
      questions: []
    }
  ]
};
