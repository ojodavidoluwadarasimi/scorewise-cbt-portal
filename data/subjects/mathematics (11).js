// Mathematics lessons. The practice questions live in data/questions/mathematics.js.
window.JAMB_CONTENT = window.JAMB_CONTENT || {};
window.JAMB_CONTENT["mathematics"] = {
  "topics": [
    {
      "id": "indices",
      "title": "Indices",
      "summary": "Laws of indices, zero and negative powers, and fractional powers.",
      "lesson": [
        {
          "h": "What an index is"
        },
        {
          "p": "An index, or power, tells you how many times to multiply a number by itself. In 2⁵ the base is 2 and the index is 5, so 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. Indices appear in almost every JAMB Mathematics paper, often inside questions about equations and simplification, so the laws are worth knowing by heart."
        },
        {
          "h": "The laws of indices"
        },
        {
          "formula": [
            "aᵐ × aⁿ = aᵐ⁺ⁿ",
            "aᵐ ÷ aⁿ = aᵐ⁻ⁿ",
            "(aᵐ)ⁿ = aᵐⁿ",
            "a⁰ = 1",
            "a⁻ⁿ = 1/aⁿ",
            "a^(1/n) = the nth root of a",
            "a^(m/n) = (the nth root of a) raised to the power m"
          ]
        },
        {
          "p": "The first three laws only work when the bases are the same. To multiply 2³ by 3³ you cannot add the indices. Instead, multiply the bases first: 2³ × 3³ = 6³."
        },
        {
          "h": "Fractional and negative powers"
        },
        {
          "p": "A fractional index means a root. The bottom number of the fraction is the root and the top number is the power. A negative index means take the reciprocal, then use the positive power. Do the root first, because it makes the numbers smaller."
        },
        {
          "example": {
            "q": "Evaluate 16^(3/4).",
            "steps": "The root is 4, so find the fourth root of 16, which is 2. Then raise it to the power 3: 2³ = 8.",
            "a": "8"
          }
        },
        {
          "example": {
            "q": "Solve 3^(x − 1) = 81.",
            "steps": "Write 81 as 3⁴. Then x − 1 = 4, so x = 5.",
            "a": "x = 5"
          }
        },
        {
          "tip": "In equations with an unknown index, write both sides with the same base, then compare the indices. This works for most JAMB index questions."
        }
      ],
      "fastTips": [
        "Learn the powers of 2, 3 and 5 up to at least 2¹⁰, 3⁵ and 5⁴. They appear again and again.",
        "For fractional powers, take the root first and the power second to keep numbers small.",
        "Never add indices when the bases are different. Check the bases before you use a law."
      ]
    },
    {
      "id": "quadratics",
      "title": "Quadratic equations",
      "summary": "Factorising, the formula, sum and product of roots, and forming equations.",
      "lesson": [
        {
          "h": "What a quadratic equation is"
        },
        {
          "p": "A quadratic equation has the form ax² + bx + c = 0, where a is not zero. It can have two answers, called roots. JAMB asks about quadratics in several ways: solving them, using the sum and product of the roots, and forming a new equation from given roots."
        },
        {
          "h": "Solving by factorising"
        },
        {
          "p": "Find two numbers that multiply to give c and add to give b when a is 1. Then write the brackets and set each bracket equal to zero. If there is no common factor to pull out, or the numbers are not neat, use the formula instead."
        },
        {
          "formula": [
            "x = (−b ± √(b² − 4ac)) / 2a",
            "Discriminant D = b² − 4ac",
            "Sum of roots = −b/a",
            "Product of roots = c/a",
            "Equation from roots: x² − (sum)x + (product) = 0"
          ]
        },
        {
          "p": "The discriminant tells you what kind of roots you have. If D is positive there are two different real roots. If D is zero the two roots are equal. If D is negative there are no real roots."
        },
        {
          "example": {
            "q": "Solve x² − 5x + 6 = 0.",
            "steps": "We need two numbers that multiply to 6 and add to −5. They are −2 and −3. So (x − 2)(x − 3) = 0. Set each bracket to zero: x − 2 = 0 or x − 3 = 0.",
            "a": "x = 2 or x = 3"
          }
        },
        {
          "example": {
            "q": "Form the equation whose roots are 4 and −1.",
            "steps": "Sum of roots = 4 + (−1) = 3. Product of roots = 4 × (−1) = −4. The equation is x² − 3x − 4 = 0.",
            "a": "x² − 3x − 4 = 0"
          }
        },
        {
          "tip": "When one root is given, put it straight into the equation and solve for the unknown. This is much faster than finding both roots."
        }
      ],
      "fastTips": [
        "Check your factors by expanding the brackets. It takes ten seconds and catches sign errors.",
        "For forming equations, use sum and product. Do not multiply out brackets from scratch.",
        "Take the sign of the middle term seriously: the sum of roots is −b/a, not b/a."
      ]
    },
    {
      "id": "percentages",
      "title": "Percentages and ratio",
      "summary": "Percentage change, discounts, sharing in a ratio and simple interest.",
      "lesson": [
        {
          "h": "Percentages"
        },
        {
          "table": {
            "head": [
              "Quantity",
              "Formula"
            ],
            "rows": [
              [
                "Percentage of a number",
                "(p/100) × N"
              ],
              [
                "Percentage change",
                "(change/original) × 100"
              ],
              [
                "Simple interest",
                "I = PRT/100"
              ],
              [
                "Compound amount",
                "A = P(1 + R/100)ⁿ"
              ]
            ]
          }
        },
        {
          "p": "A percentage is a fraction out of 100. To find a percentage of a number, change the percentage to a decimal and multiply. For example 15% of 240 is 0.15 × 240 = 36. To find a percentage change, use the formula below and always divide by the starting value, not the new value."
        },
        {
          "formula": [
            "Percentage change = (change ÷ original) × 100",
            "New value after an increase of p% = original × (1 + p/100)",
            "New value after a decrease of p% = original × (1 − p/100)",
            "Simple interest I = PRT / 100"
          ]
        },
        {
          "h": "Working backwards"
        },
        {
          "p": "If a price after a 20% discount is given, the new price is 80% of the original. So divide the new price by 0.8 to get the original. Never add 20% back onto the new price, because 20% of the new price is smaller than 20% of the old price."
        },
        {
          "h": "Ratio"
        },
        {
          "p": "To share an amount in a ratio, add the parts to get the total number of parts. Divide the amount by the total parts to get the value of one part, then multiply by each ratio number. To combine two ratios that share a term, make the shared term equal in both."
        },
        {
          "example": {
            "q": "Share ₦720 in the ratio 2 : 3 : 4.",
            "steps": "Total parts = 2 + 3 + 4 = 9. One part = 720 ÷ 9 = ₦80. The shares are 2 × 80 = ₦160, 3 × 80 = ₦240 and 4 × 80 = ₦320.",
            "a": "₦160, ₦240 and ₦320"
          }
        },
        {
          "tip": "In percentage questions, ask yourself: percent of what? The base is almost always the original amount."
        }
      ],
      "fastTips": [
        "To get 10% of any number, move the decimal point one place left. Build 5%, 15% and 20% from that.",
        "A discount of 20% leaves 80% to pay. Use the leftover percentage and save a step.",
        "For simple interest, write down P, R and T with units before you multiply."
      ]
    },
    {
      "id": "logarithms",
      "title": "Logarithms",
      "summary": "The meaning of a logarithm, the three laws and changing between forms.",
      "lesson": [
        {
          "h": "What a logarithm means"
        },
        {
          "p": "A logarithm answers the question: what power do I raise the base to in order to get this number? We write log₂ 8 = 3 because 2³ = 8. The two forms say the same thing: if aˣ = N, then log_a N = x. When no base is written, JAMB usually means base 10."
        },
        {
          "h": "The laws of logarithms"
        },
        {
          "formula": [
            "log(AB) = log A + log B",
            "log(A/B) = log A − log B",
            "log(Aⁿ) = n log A",
            "log_a a = 1 and log_a 1 = 0",
            "log_a N = log N / log a"
          ]
        },
        {
          "p": "These laws only work when the bases are the same. Notice that log A + log B is not the same as log(A + B). There is no law for adding numbers inside a logarithm."
        },
        {
          "h": "Solving equations"
        },
        {
          "p": "To solve log₂ x = 4, change it to index form: x = 2⁴ = 16. To solve an equation like 3ˣ = 20, take logs of both sides and bring the power down in front."
        },
        {
          "example": {
            "q": "Evaluate log₂ 32.",
            "steps": "Ask: 2 to what power gives 32? 2⁵ = 32.",
            "a": "5"
          }
        },
        {
          "example": {
            "q": "Given log 2 = 0.3010, find log 8.",
            "steps": "8 = 2³, so log 8 = 3 × log 2 = 3 × 0.3010 = 0.9030.",
            "a": "0.9030"
          }
        },
        {
          "tip": "Most log questions are solved by writing every number as a power of one base. Learn the powers of 2, 3 and 5 so you can do this quickly."
        }
      ],
      "fastTips": [
        "Turn a log equation into index form first. It removes the log and leaves a simple power.",
        "Write numbers as powers of one base such as 2 or 3, then apply the laws.",
        "log A + log B means multiply inside, and log A − log B means divide inside."
      ]
    },
    {
      "id": "probability",
      "title": "Probability",
      "summary": "Basic probability, complements, independent events and selection without replacement.",
      "lesson": [
        {
          "h": "The basic idea"
        },
        {
          "p": "Probability measures how likely an event is. It is always a number from 0 to 1. Zero means impossible and 1 means certain. For equally likely outcomes, probability is the number of favourable outcomes divided by the total number of outcomes."
        },
        {
          "formula": [
            "P(E) = favourable outcomes / total outcomes",
            "P(not E) = 1 − P(E)",
            "P(A or B) = P(A) + P(B) for events that cannot happen together",
            "P(A and B) = P(A) × P(B) for independent events"
          ]
        },
        {
          "h": "Independent events and no replacement"
        },
        {
          "p": "Two events are independent when one does not change the other, such as two coin tosses. Multiply their probabilities to find the chance of both happening. When items are picked without replacement, the total changes after each pick, so the second fraction must use the new numbers."
        },
        {
          "h": "Using a table of outcomes"
        },
        {
          "p": "For two coins, list the outcomes: HH, HT, TH and TT. There are four equally likely outcomes, so the probability of two heads is 1/4. Listing outcomes is the safest method when the question is short."
        },
        {
          "example": {
            "q": "A bag has 3 red and 2 blue balls. Two are picked without replacement. Find the probability that both are red.",
            "steps": "The first ball is red with probability 3/5. Then 2 red balls remain among 4, so the second is red with probability 2/4. Multiply: 3/5 × 2/4 = 6/20 = 3/10.",
            "a": "3/10"
          }
        },
        {
          "tip": "Check that your probability is not bigger than 1. If it is, you have added when you should have multiplied, or the other way round."
        }
      ],
      "fastTips": [
        "Use the word AND to multiply and the word OR to add (for events that cannot happen together).",
        "When items are not replaced, reduce the total by one for the second pick.",
        "If finding the event is hard, find the probability of it not happening and subtract from 1."
      ]
    },
    {
      "id": "surds",
      "title": "Surds",
      "summary": "Simplifying roots, operations with surds and rationalising denominators.",
      "lesson": [
        {
          "h": "What a surd is"
        },
        {
          "p": "A surd is a root that cannot be written as an exact fraction. √2, √3 and √7 are surds because their decimals never end and never repeat. √16 is not a surd because it equals 4, and √(1/4) is not a surd because it equals 1/2. JAMB often tests whether you can tell the two apart, and then asks you to simplify or combine them without a calculator."
        },
        {
          "h": "The two rules you need"
        },
        {
          "formula": [
            "√a × √b = √(ab)",
            "√a ÷ √b = √(a/b)",
            "√(k²m) = k√m",
            "(√a)² = a",
            "(a + √b)(a − √b) = a² − b"
          ]
        },
        {
          "p": "The first rule lets you pull a perfect square out of a root. To simplify √72, find the biggest perfect square that divides 72, which is 36. Then √72 = √36 × √2 = 6√2. A common slip is to use a smaller square such as 4 and stop at 2√18, which is not fully simplified."
        },
        {
          "h": "Adding and subtracting surds"
        },
        {
          "p": "You can only add or subtract surds that have the same root, in the same way that you can only add like terms in algebra. So 3√2 + 5√2 = 8√2, but 3√2 + 5√3 cannot be joined. When a question looks impossible, simplify every surd first. Often the roots then become the same."
        },
        {
          "example": {
            "q": "Simplify √50 + √18 − √8.",
            "steps": "Simplify each root: √50 = 5√2, √18 = 3√2 and √8 = 2√2. Now combine: 5√2 + 3√2 − 2√2 = 6√2.",
            "a": "6√2"
          }
        },
        {
          "h": "Rationalising the denominator"
        },
        {
          "p": "Rationalising means removing the surd from the bottom of a fraction. If the bottom is a single surd, multiply top and bottom by that surd. If the bottom has two terms such as √a + √b, multiply top and bottom by the conjugate √a − √b. The bottom then becomes a − b, which has no surd."
        },
        {
          "example": {
            "q": "Rationalise 1/(√7 − √3).",
            "steps": "Multiply top and bottom by the conjugate (√7 + √3). The bottom becomes 7 − 3 = 4. The top becomes √7 + √3.",
            "a": "(√7 + √3)/4"
          }
        },
        {
          "example": {
            "q": "Expand (√5 + √3)².",
            "steps": "Use (a + b)² = a² + 2ab + b². Then 5 + 2√15 + 3 = 8 + 2√15. The middle term does not disappear, because √5 × √3 = √15.",
            "a": "8 + 2√15"
          }
        },
        {
          "tip": "When the question says \"fully simplified\" or \"in the form a√b\", the largest square factor is the whole trick. Test 4, 9, 16, 25, 36, 49 in turn."
        }
      ],
      "fastTips": [
        "Pull out the biggest perfect square: 8 = 4 × 2, 12 = 4 × 3, 18 = 9 × 2, 20 = 4 × 5, 27 = 9 × 3, 32 = 16 × 2, 45 = 9 × 5, 50 = 25 × 2, 75 = 25 × 3.",
        "To add surds, simplify first. Only identical roots can be added.",
        "For a bottom with two terms, use the conjugate and the difference of two squares."
      ],
      "questions": []
    },
    {
      "id": "bases",
      "title": "Number Bases",
      "summary": "Converting between bases, and adding, subtracting and multiplying in base two, five and eight.",
      "lesson": [
        {
          "h": "What a base means"
        },
        {
          "table": {
            "head": [
              "Base",
              "Place values from the right",
              "Digits used"
            ],
            "rows": [
              [
                "2",
                "1, 2, 4, 8, 16",
                "0, 1"
              ],
              [
                "5",
                "1, 5, 25, 125",
                "0 to 4"
              ],
              [
                "8",
                "1, 8, 64, 512",
                "0 to 7"
              ],
              [
                "10",
                "1, 10, 100, 1000",
                "0 to 9"
              ]
            ]
          }
        },
        {
          "p": "We normally count in base ten, where each place is worth ten times the place to its right. In base two the places are worth 1, 2, 4, 8, 16 and so on. In base five they are worth 1, 5, 25, 125. The small number written below a numeral tells you the base, so 1011₂ is a base two number. The digits used are always smaller than the base. Base two uses only 0 and 1, and base eight uses 0 to 7."
        },
        {
          "h": "Converting to base ten"
        },
        {
          "p": "Multiply each digit by its place value and add. This works for every base and is the safest first step in any question."
        },
        {
          "formula": [
            "1011₂ = 1 × 8 + 0 × 4 + 1 × 2 + 1 × 1 = 11",
            "34₅ = 3 × 5 + 4 = 19"
          ]
        },
        {
          "example": {
            "q": "Express 34₅ in base ten.",
            "steps": "The digit 3 is in the fives place and 4 is in the units place. So 3 × 5 + 4 × 1 = 15 + 4 = 19.",
            "a": "19"
          }
        },
        {
          "h": "Converting from base ten"
        },
        {
          "p": "Worked table for 45 in base 2. Read the remainders from the bottom upward."
        },
        {
          "table": {
            "head": [
              "Step",
              "Division",
              "Quotient",
              "Remainder"
            ],
            "rows": [
              [
                "1",
                "45 ÷ 2",
                "22",
                "1"
              ],
              [
                "2",
                "22 ÷ 2",
                "11",
                "0"
              ],
              [
                "3",
                "11 ÷ 2",
                "5",
                "1"
              ],
              [
                "4",
                "5 ÷ 2",
                "2",
                "1"
              ],
              [
                "5",
                "2 ÷ 2",
                "1",
                "0"
              ],
              [
                "6",
                "1 ÷ 2",
                "0",
                "1"
              ]
            ],
            "foot": [
              "",
              "",
              "",
              "Read upward: 101101₂"
            ]
          }
        },
        {
          "p": "Divide the number by the new base again and again, writing down each remainder, until the quotient is zero. Then read the remainders from the last one to the first one. For 25 in base two: 25 ÷ 2 gives 12 remainder 1, then 6 remainder 0, then 3 remainder 0, then 1 remainder 1, then 0 remainder 1. Reading upward gives 11001₂."
        },
        {
          "example": {
            "q": "Express 32 in base five.",
            "steps": "32 ÷ 5 = 6 remainder 2. 6 ÷ 5 = 1 remainder 1. 1 ÷ 5 = 0 remainder 1. Read the remainders upward: 112.",
            "a": "112₅"
          }
        },
        {
          "h": "Working in a base"
        },
        {
          "p": "For addition, subtraction and multiplication the easiest method is to convert both numbers to base ten, do the calculation, and convert the answer back to the required base. It takes longer to write but it avoids mistakes with carrying and borrowing. When a question asks you to find an unknown base b, write each number as a sum of powers of b and solve the equation."
        },
        {
          "example": {
            "q": "If 25 in base b equals 17 in base ten, find b.",
            "steps": "25 in base b is 2b + 5. So 2b + 5 = 17, which gives b = 6.",
            "a": "6"
          }
        },
        {
          "tip": "Check that the base you find is bigger than every digit in the question. A base can never be smaller than or equal to its largest digit."
        }
      ],
      "fastTips": [
        "To base ten: multiply each digit by its place value and add.",
        "From base ten: divide repeatedly and read the remainders from the last to the first.",
        "For unknown bases, write each number as digits times powers of b, then solve the equation."
      ],
      "questions": []
    },
    {
      "id": "sets",
      "title": "Sets",
      "summary": "Set notation, union, intersection, complement and two set problems with Venn diagrams.",
      "lesson": [
        {
          "h": "The language of sets"
        },
        {
          "diagram": {
            "src": "assets/images/venn2sets.svg",
            "alt": "Venn diagram of two sets A and B showing A only, A and B together, B only, and neither",
            "caption": "Venn diagram of two sets"
          }
        },
        {
          "p": "A set is a collection of objects, called elements, written inside curly brackets. The union A ∪ B holds everything that is in A or in B. The intersection A ∩ B holds only what is in both. The complement A′ holds everything in the universal set that is not in A. The symbol n(A) means the number of elements in A, and { } or ∅ is the empty set."
        },
        {
          "h": "Subsets"
        },
        {
          "p": "B is a subset of A when every element of B is also in A. A set with n elements has 2ⁿ subsets. This count includes the empty set and the set itself. A proper subset is any subset except the set itself, so the number of proper subsets is 2ⁿ − 1."
        },
        {
          "formula": [
            "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
            "n(A′) = n(U) − n(A)",
            "Number of subsets = 2ⁿ"
          ]
        },
        {
          "example": {
            "q": "How many subsets does {a, b, c, d} have?",
            "steps": "The set has 4 elements, so the number of subsets is 2⁴ = 16.",
            "a": "16"
          }
        },
        {
          "h": "Two set problems"
        },
        {
          "p": "Most JAMB set questions describe a class or group where some people do one thing, some do another, and some do both. Draw two overlapping circles inside a rectangle for the universal set. Fill in the overlap first, because it is the number that is counted twice. Then subtract it from each circle to get the parts that belong to only one set. The numbers in all the regions must add up to the total in the rectangle."
        },
        {
          "example": {
            "q": "In a class of 40, 25 study Physics, 20 study Chemistry and 8 study both. How many study neither?",
            "steps": "Students in at least one subject = 25 + 20 − 8 = 37. Neither = 40 − 37 = 3.",
            "a": "3"
          }
        },
        {
          "tip": "Always subtract the overlap once. If your total is larger than the class size, you have counted the overlap twice."
        }
      ],
      "fastTips": [
        "Fill in the overlap of the Venn diagram first, then work outward.",
        "n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
        "A set with n elements has 2ⁿ subsets and 2ⁿ − 1 proper subsets."
      ],
      "questions": []
    },
    {
      "id": "progressions",
      "title": "Arithmetic and Geometric Progressions",
      "summary": "The nth term and sum of an AP and a GP, and the sum to infinity of a GP.",
      "lesson": [
        {
          "h": "Arithmetic progression"
        },
        {
          "p": "An arithmetic progression, or AP, adds the same number each time. That number is the common difference d. The sequence 2, 5, 8, 11 has first term a = 2 and d = 3. The nth term and the sum of the first n terms are given by these formulas."
        },
        {
          "formula": [
            "Tn = a + (n − 1)d",
            "Sn = (n/2)(2a + (n − 1)d)"
          ]
        },
        {
          "example": {
            "q": "Find the 10th term of the AP 3, 7, 11, ...",
            "steps": "a = 3 and d = 4. T10 = 3 + 9 × 4 = 39.",
            "a": "39"
          }
        },
        {
          "h": "Geometric progression"
        },
        {
          "p": "A geometric progression, or GP, multiplies by the same number each time. That number is the common ratio r, found by dividing any term by the term before it. The sequence 2, 6, 18, 54 has a = 2 and r = 3."
        },
        {
          "formula": [
            "Tn = arⁿ⁻¹",
            "Sn = a(rⁿ − 1) ÷ (r − 1)",
            "S∞ = a ÷ (1 − r), only when r is between −1 and 1"
          ]
        },
        {
          "example": {
            "q": "Find the sum to infinity of 8, 4, 2, ...",
            "steps": "a = 8 and r = 1/2. S∞ = 8 ÷ (1 − 1/2) = 16.",
            "a": "16"
          }
        },
        {
          "h": "Finding the first term and the difference"
        },
        {
          "p": "When two terms are given, subtract them. If the 3rd term is 8 and the 7th term is 20, there are 4 steps between them, so 4d = 12 and d = 3. Then go back from the 3rd term to the first: a = 8 − 2 × 3 = 2. For three consecutive terms of a GP, the ratio is constant, so a middle term squared equals the product of its two neighbours."
        },
        {
          "tip": "In the nth term formula use n − 1, not n. The first term has had nothing added or multiplied yet."
        }
      ],
      "fastTips": [
        "AP: add d each time. GP: multiply by r each time.",
        "The nth term uses n − 1 in both Tn formulas.",
        "The sum to infinity of a GP exists only when r is between −1 and 1, so |r| < 1."
      ],
      "questions": []
    },
    {
      "id": "matrices",
      "title": "Matrices and Determinants",
      "summary": "Adding, multiplying and inverting 2 by 2 matrices, and using the determinant.",
      "lesson": [
        {
          "h": "Adding and scaling"
        },
        {
          "matrix": [
            {
              "label": "A",
              "data": [
                [
                  "1",
                  "2"
                ],
                [
                  "0",
                  "1"
                ]
              ]
            },
            {
              "label": "B",
              "data": [
                [
                  "3",
                  "0"
                ],
                [
                  "1",
                  "2"
                ]
              ]
            }
          ]
        },
        {
          "eq": [
            "det A = bar[a b; c d]",
            "= ad − bc"
          ]
        },
        {
          "p": "A matrix is a rectangle of numbers arranged in rows and columns. Two matrices of the same size are added by adding the entries in the same positions. To multiply a matrix by a number, multiply every entry. In these notes a 2 by 2 matrix is written as [a b; c d], with the first row a b and the second row c d."
        },
        {
          "h": "The determinant and the inverse"
        },
        {
          "p": "The determinant of [a b; c d] is ad − bc. If the determinant is zero the matrix is called singular and it has no inverse. Otherwise the inverse is found by swapping a and d, changing the signs of b and c, and dividing every entry by the determinant."
        },
        {
          "formula": [
            "det [a b; c d] = ad − bc",
            "Inverse = (1 ÷ (ad − bc)) × [d −b; −c a]"
          ]
        },
        {
          "example": {
            "q": "Find the inverse of [2 1; 1 1].",
            "steps": "The determinant is 2 × 1 − 1 × 1 = 1. Swap 2 and 1, and change the signs of the other two entries. The inverse is [1 −1; −1 2].",
            "a": "[1 −1; −1 2]"
          }
        },
        {
          "h": "Multiplying matrices"
        },
        {
          "p": "To multiply two matrices, take each row of the first and combine it with each column of the second. Multiply the matching entries and add them. The entry in row 1 and column 2 of the product uses row 1 of the first matrix and column 2 of the second matrix. Unlike ordinary numbers, the order matters, so A × B is usually not equal to B × A."
        },
        {
          "example": {
            "q": "Find [1 2; 0 1] × [3 0; 1 2].",
            "steps": "Row 1 with column 1: 1 × 3 + 2 × 1 = 5. Row 1 with column 2: 1 × 0 + 2 × 2 = 4. Row 2 with column 1: 0 × 3 + 1 × 1 = 1. Row 2 with column 2: 0 × 0 + 1 × 2 = 2.",
            "a": "[5 4; 1 2]"
          }
        },
        {
          "tip": "A question that says a matrix is singular is telling you that the determinant equals zero. Write the determinant and set it to zero."
        }
      ],
      "fastTips": [
        "det = ad − bc, so multiply the main diagonal and subtract the other diagonal.",
        "Inverse: swap a and d, change the signs of b and c, divide by the determinant.",
        "Singular means determinant zero, and a singular matrix has no inverse."
      ],
      "questions": []
    },
    {
      "id": "trigonometry",
      "title": "Trigonometry",
      "summary": "Sine, cosine and tangent in right angled triangles, special angles and angles of elevation.",
      "lesson": [
        {
          "h": "The three ratios"
        },
        {
          "diagram": {
            "src": "assets/images/trig_triangle.svg",
            "alt": "Right angled triangle with the hypotenuse, opposite and adjacent sides labelled from the angle theta",
            "caption": "The three sides of a right angled triangle"
          }
        },
        {
          "table": {
            "head": [
              "Angle",
              "sin",
              "cos",
              "tan"
            ],
            "rows": [
              [
                "30°",
                "1/2",
                "√3/2",
                "√3/3"
              ],
              [
                "45°",
                "√2/2",
                "√2/2",
                "1"
              ],
              [
                "60°",
                "√3/2",
                "1/2",
                "√3"
              ]
            ]
          }
        },
        {
          "p": "In a right angled triangle, label the sides from the angle θ you are working with. The hypotenuse is the longest side. The opposite side faces θ, and the adjacent side touches θ. The three ratios compare these sides."
        },
        {
          "formula": [
            "sin θ = opposite ÷ hypotenuse",
            "cos θ = adjacent ÷ hypotenuse",
            "tan θ = opposite ÷ adjacent",
            "sin²θ + cos²θ = 1"
          ]
        },
        {
          "h": "Special angles"
        },
        {
          "p": "You should know the exact values for 30°, 45° and 60° without a calculator. They come from two triangles. The first has sides 1, 1 and √2 with angles 45°, 45° and 90°. The second has sides 1, √3 and 2 with angles 30°, 60° and 90°. From them: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, cos 30° = √3/2, cos 60° = 1/2, tan 30° = √3/3, tan 45° = 1 and tan 60° = √3."
        },
        {
          "diagram": {
            "src": "assets/images/trig_special.svg",
            "alt": "The 30, 60, 90 triangle with sides 1, root 3 and 2 and the 45, 45, 90 triangle with sides 1, 1 and root 2",
            "caption": "The two triangles that give the exact values"
          }
        },
        {
          "example": {
            "q": "A right angled triangle has hypotenuse 10 cm and an angle of 30°. Find the side opposite the 30° angle.",
            "steps": "opposite = 10 × sin 30° = 10 × 1/2 = 5.",
            "a": "5 cm"
          }
        },
        {
          "h": "Angles of elevation"
        },
        {
          "p": "The angle of elevation is the angle above the horizontal when you look up at something. Draw a right angled triangle with the height as the vertical side and the distance along the ground as the horizontal side. Because those two sides are the opposite and the adjacent, tan is usually the ratio you need."
        },
        {
          "example": {
            "q": "A tower is 20 m high. A point on the ground is 20 m from its foot. Find the angle of elevation of the top.",
            "steps": "tan θ = 20 ÷ 20 = 1, so θ = 45°.",
            "a": "45°"
          }
        },
        {
          "h": "Bearings and the triangle rules"
        },
        {
          "p": "A bearing is an angle measured clockwise from North and written with three figures, so 62° is written 062°. For triangles that are not right angled, the sine rule and the cosine rule connect the sides and angles."
        },
        {
          "diagram": {
            "src": "assets/images/trig_bearings.svg",
            "alt": "Compass diagram showing a bearing of 062 degrees measured clockwise from North",
            "caption": "A bearing is measured clockwise from North"
          }
        },
        {
          "diagram": {
            "src": "assets/images/trig_rules.svg",
            "alt": "Triangle ABC with sides a, b and c opposite the angles A, B and C",
            "caption": "Label each side with the angle opposite to it"
          }
        },
        {
          "h": "Signs and graphs"
        },
        {
          "p": "Between 0° and 360° the sign of each ratio depends on the quadrant. The graphs of sine and cosine repeat every 360° and stay between −1 and 1."
        },
        {
          "diagram": {
            "src": "assets/images/trig_cast.svg",
            "alt": "Quadrant diagram showing which ratios are positive: All, Sin, Tan, Cos",
            "caption": "Which ratios are positive in each quadrant"
          }
        },
        {
          "diagram": {
            "src": "assets/images/trig_graphs.svg",
            "alt": "Graphs of sine and cosine from 0 to 360 degrees",
            "caption": "Graphs of sin x and cos x"
          }
        },
        {
          "tip": "Mark the opposite, adjacent and hypotenuse on your sketch before you pick sine, cosine or tangent. Most errors come from choosing the wrong side."
        }
      ],
      "fastTips": [
        "Remember SOH CAH TOA: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent.",
        "sin 30° = 1/2, sin 60° = √3/2 and tan 45° = 1.",
        "For angles of elevation, draw the triangle first and label its sides."
      ],
      "questions": []
    },
    {
      "id": "calculus",
      "title": "Differentiation and Integration",
      "summary": "Differentiating powers of x, finding gradients and stationary points, and basic integration.",
      "lesson": [
        {
          "h": "Differentiation"
        },
        {
          "p": "Differentiation finds the gradient of a curve at any point. For a term axⁿ, multiply the power by the number in front and reduce the power by 1. A constant disappears. So the derivative of 3x⁴ is 12x³, the derivative of 4x is 4, and the derivative of 7 is 0."
        },
        {
          "formula": [
            "d/dx (axⁿ) = naxⁿ⁻¹",
            "d/dx (constant) = 0"
          ]
        },
        {
          "example": {
            "q": "Find dy/dx if y = x³ − 4x + 7.",
            "steps": "Differentiate each term: x³ gives 3x², 4x gives 4, and 7 gives 0. So dy/dx = 3x² − 4.",
            "a": "3x² − 4"
          }
        },
        {
          "h": "Gradients and stationary points"
        },
        {
          "p": "To find the gradient of a curve at a point, differentiate and then substitute the x value of the point. A stationary point is where the gradient is zero. Set dy/dx equal to zero and solve for x. For y = x² − 6x + 5 the derivative is 2x − 6, so the stationary point is at x = 3."
        },
        {
          "h": "Integration"
        },
        {
          "p": "Integration is the reverse of differentiation. Increase the power by 1 and divide by the new power. For an indefinite integral add the constant of integration K. For a definite integral, substitute the upper limit, then subtract the value at the lower limit. No constant is needed because it cancels."
        },
        {
          "formula": [
            "The integral of axⁿ is a xⁿ⁺¹ ÷ (n + 1) + K"
          ]
        },
        {
          "example": {
            "q": "Evaluate the integral of 3x² from 0 to 2.",
            "steps": "The integral of 3x² is x³. At x = 2 the value is 8, and at x = 0 it is 0. So the answer is 8 − 0 = 8.",
            "a": "8"
          }
        },
        {
          "tip": "Differentiation lowers the power by 1, integration raises it by 1. If your answer moves the wrong way, you have used the wrong rule."
        }
      ],
      "fastTips": [
        "Differentiate: multiply by the power, then reduce the power by 1.",
        "Stationary points are found by setting dy/dx equal to zero.",
        "Indefinite integrals need the constant K, but definite integrals do not."
      ],
      "questions": []
    },
    {
      "id": "statistics",
      "title": "Statistics",
      "summary": "Mean, median, mode and range, and working backward from a given mean.",
      "lesson": [
        {
          "h": "The averages"
        },
        {
          "table": {
            "head": [
              "x",
              "f",
              "fx"
            ],
            "rows": [
              [
                "1",
                "3",
                "3"
              ],
              [
                "2",
                "5",
                "10"
              ],
              [
                "3",
                "2",
                "6"
              ],
              [
                "Total",
                "10",
                "19"
              ]
            ]
          }
        },
        {
          "eq": [
            "Mean = Σfx/Σf",
            "= 19/10",
            "= 1.9"
          ]
        },
        {
          "p": "The mean is the sum of the values divided by how many there are. The median is the middle value after the data is arranged in order. The mode is the value that appears most often. The range = highest value − lowest value, and it measures how spread out the data is."
        },
        {
          "formula": [
            "Mean = sum of values ÷ number of values",
            "Range = highest − lowest"
          ]
        },
        {
          "example": {
            "q": "Find the mean of 4, 6, 8, 10, 12.",
            "steps": "The sum is 40 and there are 5 values. So the mean is 40 ÷ 5 = 8.",
            "a": "8"
          }
        },
        {
          "h": "Finding the median"
        },
        {
          "p": "First arrange the data in order. With an odd number of values, the median is the middle one, which is the ((n + 1) ÷ 2)th term. With an even number of values, take the mean of the two middle ones. For 3, 5, 7, 9, 11, 13 there are 6 values, so the median is (7 + 9) ÷ 2 = 8."
        },
        {
          "h": "Working backward from the mean"
        },
        {
          "p": "Many JAMB questions give the mean and ask for a missing value. Multiply the mean by the number of values to get the total, then subtract the values you know. If the mean of 3, x, 9 and 5 is 6, then the total is 4 × 6 = 24. Since 3 + 9 + 5 = 17, we get x = 7. When a new value is added to a set, find the old total, add the new value, and divide by the new count."
        },
        {
          "example": {
            "q": "The mean of 4 numbers is 10. A fifth number 20 is added. Find the new mean.",
            "steps": "Old total = 40. New total = 60 for 5 values. New mean = 12.",
            "a": "12"
          }
        },
        {
          "tip": "Never average two averages directly. Convert each mean back to a total first, then divide by the combined count."
        }
      ],
      "fastTips": [
        "Mean × number of values = total, so Σfx = mean × Σf.",
        "Sort the data before you pick the median.",
        "With an even number of values, the median is the mean of the two middle values."
      ],
      "questions": []
    },
    {
      "id": "binaryops",
      "title": "Binary Operations",
      "summary": "Rules that combine two numbers, with identity, inverse, closure, commutativity, associativity and distributivity.",
      "lesson": [
        {
          "h": "What a binary operation is"
        },
        {
          "p": "A binary operation combines two elements of a set to give one element. Addition and multiplication are binary operations. In JAMB the operation is often a new symbol such as * or ⊕, defined by a rule. For example x * y = 2x + y means: double the first number and add the second. To evaluate 3 * 4, replace x with 3 and y with 4, which gives 2(3) + 4 = 10."
        },
        {
          "eq": [
            "x * y = 2x + y",
            "3 * 4 = 2(3) + 4",
            "= 10"
          ]
        },
        {
          "h": "Identity and inverse"
        },
        {
          "p": "The identity element e leaves every element unchanged: x * e = x. The inverse of x is the element x' that gives the identity: x * x' = e. Always find the identity first, because the inverse depends on it."
        },
        {
          "eq": [
            "Rule: x * y = x + y − 3",
            "Identity: x + e − 3 = x, so e = 3",
            "Inverse of 5: 5 + x' − 3 = 3, so x' = 1"
          ]
        },
        {
          "h": "Properties to test"
        },
        {
          "table": {
            "head": [
              "Property",
              "Meaning",
              "Test"
            ],
            "rows": [
              [
                "Closure",
                "The result stays in the set",
                "Check that every result is a member"
              ],
              [
                "Commutative",
                "Order does not matter",
                "Is x * y = y * x?"
              ],
              [
                "Associative",
                "Grouping does not matter",
                "Is (x * y) * z = x * (y * z)?"
              ],
              [
                "Distributive",
                "One operation spreads over another",
                "Is x * (y ⊕ z) = (x * y) ⊕ (x * z)?"
              ]
            ]
          }
        },
        {
          "p": "To show a property fails, one counterexample is enough. To show it holds, you must prove it for general letters. Subtraction and division are not commutative, since 5 − 3 is not 3 − 5."
        },
        {
          "example": {
            "q": "The operation * is defined by x * y = x + y − 2. Find the identity element.",
            "steps": "The identity e satisfies x * e = x. So x + e − 2 = x. Cancel x from both sides to get e − 2 = 0, so e = 2.",
            "a": "2"
          }
        },
        {
          "tip": "Never assume the identity is 0 or 1. Solve x * e = x using the given rule."
        }
      ],
      "fastTips": [
        "Find the identity first, then the inverse.",
        "One counterexample disproves a property, but a proof needs general letters.",
        "Replace x with the first number and y with the second, in that order."
      ],
      "questions": []
    },
    {
      "id": "coordinates",
      "title": "Coordinate Geometry",
      "summary": "Distance, midpoint, gradient, equations of lines, and parallel and perpendicular lines.",
      "lesson": [
        {
          "h": "Distance, midpoint and gradient"
        },
        {
          "p": "For two points (x₁, y₁) and (x₂, y₂) the same three ideas appear in almost every question. Keep the formulas together so that you can compare them."
        },
        {
          "table": {
            "head": [
              "Quantity",
              "Formula"
            ],
            "rows": [
              [
                "Distance",
                "√((x₂ − x₁)² + (y₂ − y₁)²)"
              ],
              [
                "Midpoint",
                "((x₁ + x₂)/2, (y₁ + y₂)/2)"
              ],
              [
                "Gradient",
                "(y₂ − y₁)/(x₂ − x₁)"
              ]
            ]
          }
        },
        {
          "diagram": {
            "src": "assets/images/coord_gradient.svg",
            "alt": "A line through two points showing the run and the rise",
            "caption": "Gradient is rise over run"
          }
        },
        {
          "diagram": {
            "src": "assets/images/coord_distance.svg",
            "alt": "Right angled triangle between two points used to find the distance",
            "caption": "Distance between two points"
          }
        },
        {
          "h": "Equation of a straight line"
        },
        {
          "p": "Choose the form that matches the information you are given."
        },
        {
          "table": {
            "head": [
              "Form",
              "Equation",
              "Use when"
            ],
            "rows": [
              [
                "Gradient and intercept",
                "y = mx + c",
                "You know m and c"
              ],
              [
                "Point and gradient",
                "y − y₁ = m(x − x₁)",
                "You know a point and m"
              ],
              [
                "Two points",
                "(y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁)",
                "You know two points"
              ],
              [
                "General",
                "ax + by + c = 0",
                "Final answer in a fixed layout"
              ]
            ]
          }
        },
        {
          "h": "Parallel and perpendicular lines"
        },
        {
          "p": "Parallel lines have equal gradients: m₁ = m₂. Perpendicular lines have gradients with product −1: m₁ × m₂ = −1. So if one gradient is 2/3, the perpendicular gradient is −3/2."
        },
        {
          "diagram": {
            "src": "assets/images/coord_parallel_perp.svg",
            "alt": "Parallel lines with equal gradients and perpendicular lines with gradients multiplying to minus 1",
            "caption": "Parallel and perpendicular lines"
          }
        },
        {
          "example": {
            "q": "Find the equation of the line through (1, 2) with gradient 3.",
            "steps": "Use y − y₁ = m(x − x₁). So y − 2 = 3(x − 1). Expand: y − 2 = 3x − 3, so y = 3x − 1.",
            "a": "y = 3x − 1"
          }
        },
        {
          "tip": "To find where a line meets the x axis put y = 0. To find where it meets the y axis put x = 0."
        }
      ],
      "fastTips": [
        "Parallel lines share the same gradient.",
        "For perpendicular lines flip the gradient and change its sign.",
        "Add coordinates and halve for the midpoint, subtract for the gradient."
      ],
      "questions": []
    },
    {
      "id": "inequalities",
      "title": "Inequalities",
      "summary": "Solving linear and quadratic inequalities and reading the solution on a number line or graph.",
      "lesson": [
        {
          "h": "Linear inequalities"
        },
        {
          "p": "An inequality is solved like an equation, with one important difference. When you multiply or divide both sides by a negative number, the inequality sign reverses. Adding or subtracting any number never reverses the sign."
        },
        {
          "eq": [
            "5 − 2x > 1",
            "−2x > −4",
            "x < 2"
          ]
        },
        {
          "p": "The sign reversed at the last step because we divided by −2. On a number line, an open circle shows that the end value is not included (< or >) and a closed circle shows that it is included (≤ or ≥)."
        },
        {
          "h": "Quadratic inequalities"
        },
        {
          "p": "First solve the matching equation to find the roots. Then test the sign of the expression in each region. For a quadratic with a positive x² term, the expression is negative between the roots and positive outside them."
        },
        {
          "table": {
            "head": [
              "Inequality",
              "Answer for roots p and q, with p less than q"
            ],
            "rows": [
              [
                "(x − p)(x − q) < 0",
                "p < x < q"
              ],
              [
                "(x − p)(x − q) ≤ 0",
                "p ≤ x ≤ q"
              ],
              [
                "(x − p)(x − q) > 0",
                "x < p or x > q"
              ],
              [
                "(x − p)(x − q) ≥ 0",
                "x ≤ p or x ≥ q"
              ]
            ]
          }
        },
        {
          "h": "Combined inequalities"
        },
        {
          "p": "When two conditions must both be true, find the overlap of the two solutions. For example x > 4 and x ≤ 6 combine as 4 < x ≤ 6."
        },
        {
          "example": {
            "q": "Solve x² − 5x + 6 < 0.",
            "steps": "Factorise: (x − 2)(x − 3) < 0. The roots are 2 and 3. A positive quadratic is negative between its roots, so 2 < x < 3.",
            "a": "2 < x < 3"
          }
        },
        {
          "tip": "Test one value in your final answer. If it makes the original inequality true, your region is correct."
        }
      ],
      "fastTips": [
        "Reverse the sign only when you multiply or divide by a negative number.",
        "Less than zero means between the roots, greater than zero means outside them.",
        "An open circle excludes the end value and a closed circle includes it."
      ],
      "questions": []
    },
    {
      "id": "mensuration",
      "title": "Mensuration",
      "summary": "Perimeters, areas, arcs, sectors, surface areas, volumes and distances on the earth.",
      "lesson": [
        {
          "h": "Plane shapes"
        },
        {
          "table": {
            "head": [
              "Shape",
              "Area",
              "Perimeter"
            ],
            "rows": [
              [
                "Rectangle",
                "l × w",
                "2(l + w)"
              ],
              [
                "Triangle",
                "½ × base × height",
                "Sum of the sides"
              ],
              [
                "Parallelogram",
                "base × height",
                "2(a + b)"
              ],
              [
                "Trapezium",
                "½(a + b)h",
                "Sum of the sides"
              ],
              [
                "Circle",
                "πr²",
                "2πr"
              ]
            ]
          }
        },
        {
          "diagram": {
            "src": "assets/images/mens_trapezium.svg",
            "alt": "Trapezium with parallel sides a and b and height h",
            "caption": "Trapezium"
          }
        },
        {
          "h": "Arcs and sectors"
        },
        {
          "p": "A sector is a fraction of a circle. The fraction is the angle at the centre divided by 360°. Use the same fraction for the arc length and for the area."
        },
        {
          "diagram": {
            "src": "assets/images/mens_sector.svg",
            "alt": "Circle with a shaded sector of angle theta and radius r",
            "caption": "Arc and sector"
          }
        },
        {
          "eq": [
            "Arc length = (θ/360) × 2πr",
            "Sector area = (θ/360) × πr²"
          ]
        },
        {
          "h": "Solids"
        },
        {
          "table": {
            "head": [
              "Solid",
              "Volume",
              "Surface area"
            ],
            "rows": [
              [
                "Cuboid",
                "lwh",
                "2(lw + lh + wh)"
              ],
              [
                "Cylinder",
                "πr²h",
                "2πr² + 2πrh"
              ],
              [
                "Cone",
                "⅓πr²h",
                "πr² + πrl"
              ],
              [
                "Sphere",
                "(4/3)πr³",
                "4πr²"
              ],
              [
                "Prism",
                "Area of cross section × length",
                "Sum of all faces"
              ]
            ]
          }
        },
        {
          "diagram": {
            "src": "assets/images/mens_cylinder.svg",
            "alt": "Cylinder with radius r and height h",
            "caption": "Cylinder"
          }
        },
        {
          "diagram": {
            "src": "assets/images/mens_cone.svg",
            "alt": "Cone with radius r, height h and slant height l",
            "caption": "Cone"
          }
        },
        {
          "diagram": {
            "src": "assets/images/mens_sphere.svg",
            "alt": "Sphere with radius r",
            "caption": "Sphere"
          }
        },
        {
          "h": "The earth as a sphere"
        },
        {
          "p": "Along a line of longitude, or along the equator, the distance between two points is an arc of a great circle. Distance = (θ/360) × 2πR, where θ is the angle between the two points. Along a parallel of latitude the circle is smaller and its radius is R cos(latitude)."
        },
        {
          "diagram": {
            "src": "assets/images/mens_earth.svg",
            "alt": "Cross section of the earth showing two towns A and B on a line of longitude with the angle theta between them",
            "caption": "Distance along a line of longitude"
          }
        },
        {
          "example": {
            "q": "Find the area of a sector of angle 90° in a circle of radius 14 cm. (Take π = 22/7)",
            "steps": "Area = (90/360) × (22/7) × 14². This is ¼ × (22/7) × 196 = ¼ × 616 = 154.",
            "a": "154 cm²"
          }
        },
        {
          "tip": "Check the units. Lengths are in cm, areas in cm² and volumes in cm³."
        }
      ],
      "fastTips": [
        "A sector or arc is the fraction θ/360 of the whole circle.",
        "Surface area uses square units and volume uses cubic units.",
        "Use the perpendicular height, never the slanting side, in area formulas."
      ],
      "questions": []
    },
    {
      "id": "permutations",
      "title": "Permutation and Combination",
      "summary": "Counting arrangements and selections, including repeated objects and circular arrangements.",
      "lesson": [
        {
          "h": "Factorials and the two formulas"
        },
        {
          "p": "The factorial n! means n × (n − 1) × ... × 1. So 5! = 120. A permutation counts arrangements, where order matters. A combination counts selections, where order does not matter."
        },
        {
          "table": {
            "head": [
              "Idea",
              "Formula",
              "Example"
            ],
            "rows": [
              [
                "Permutation",
                "nPr = n!/(n − r)!",
                "5P2 = 20"
              ],
              [
                "Combination",
                "nCr = n!/(r!(n − r)!)",
                "5C2 = 10"
              ],
              [
                "Circular arrangement",
                "(n − 1)!",
                "4 people: 6 ways"
              ],
              [
                "Repeated objects",
                "n!/(p! q! ...)",
                "BANANA: 60"
              ]
            ]
          }
        },
        {
          "h": "Choosing between them"
        },
        {
          "p": "Ask yourself: if I swap two items, do I get a different result? A different race finishing order counts as new, so use a permutation. The same team in a different order is the same team, so use a combination."
        },
        {
          "h": "Common patterns"
        },
        {
          "p": "When two people must stand together, treat them as one block, arrange the blocks, then multiply by 2 for the order inside the block. When a committee has conditions, choose each group separately and multiply."
        },
        {
          "eq": [
            "Committee of 3 from 5 men and 4 women, with 2 men and 1 woman",
            "= 5C2 × 4C1",
            "= 10 × 4",
            "= 40"
          ]
        },
        {
          "example": {
            "q": "In how many ways can the letters of the word LEVEL be arranged?",
            "steps": "There are 5 letters. L appears twice and E appears twice. The number of arrangements is 5!/(2! × 2!) = 120/4 = 30.",
            "a": "30"
          }
        },
        {
          "tip": "Use the word AND to multiply and the word OR to add."
        }
      ],
      "fastTips": [
        "Order matters for a permutation but not for a combination.",
        "Divide by the factorial of each repeated letter.",
        "Around a circle use (n − 1)!, because rotating everyone gives the same seating."
      ],
      "questions": []
    },
    {
      "id": "polynomials",
      "title": "Polynomials",
      "summary": "Operations on polynomials, the remainder and factor theorems, roots, change of subject and simultaneous equations.",
      "lesson": [
        {
          "h": "Operations and factorisation"
        },
        {
          "p": "A polynomial is an expression such as x³ + 2x² − 5x + 6. Its degree is the highest power of x. To multiply, multiply every term by every term and collect like terms. Learn these factorisation patterns."
        },
        {
          "table": {
            "head": [
              "Pattern",
              "Factorised form"
            ],
            "rows": [
              [
                "Difference of two squares",
                "a² − b² = (a − b)(a + b)"
              ],
              [
                "Perfect square",
                "a² + 2ab + b² = (a + b)²"
              ],
              [
                "Sum of two cubes",
                "a³ + b³ = (a + b)(a² − ab + b²)"
              ],
              [
                "Difference of two cubes",
                "a³ − b³ = (a − b)(a² + ab + b²)"
              ]
            ]
          }
        },
        {
          "h": "Remainder and factor theorems"
        },
        {
          "p": "When f(x) is divided by (x − k), the remainder is f(k). If f(k) = 0 then (x − k) is a factor. To factorise a cubic, test small values such as 1, −1, 2 and −2 until one gives zero."
        },
        {
          "eq": [
            "f(x) = x³ − 6x² + 11x − 6",
            "f(1) = 1 − 6 + 11 − 6 = 0",
            "So (x − 1) is a factor"
          ]
        },
        {
          "h": "Change of subject and simultaneous equations"
        },
        {
          "p": "To change the subject, undo the operations in reverse order. For one linear and one quadratic equation, substitute the linear equation into the quadratic, solve for x, then find y from the linear equation."
        },
        {
          "example": {
            "q": "Find the remainder when x³ + 2x − 1 is divided by (x − 2).",
            "steps": "By the remainder theorem the remainder is f(2). So f(2) = 8 + 4 − 1 = 11.",
            "a": "11"
          }
        },
        {
          "tip": "For a divisor (x + 3) substitute x = −3. The sign flips."
        }
      ],
      "fastTips": [
        "The remainder on dividing by (x − k) is f(k).",
        "A factor means the remainder is zero.",
        "For simultaneous equations substitute the linear equation into the quadratic."
      ],
      "questions": []
    },
    {
      "id": "variation",
      "title": "Variation",
      "summary": "Direct, inverse, joint and partial variation, and percentage changes in variables.",
      "lesson": [
        {
          "h": "The four types"
        },
        {
          "p": "Variation questions follow one routine. Write the law with a constant k, use the first set of values to find k, then use k with the second set of values."
        },
        {
          "table": {
            "head": [
              "Type",
              "Statement",
              "Equation"
            ],
            "rows": [
              [
                "Direct",
                "y varies as x",
                "y = kx"
              ],
              [
                "Inverse",
                "y varies inversely as x",
                "y = k/x"
              ],
              [
                "Joint",
                "y varies as x and z",
                "y = kxz"
              ],
              [
                "Partial",
                "y is partly constant, partly varies as x",
                "y = a + bx"
              ]
            ]
          }
        },
        {
          "h": "A full worked routine"
        },
        {
          "eq": [
            "y varies inversely as x",
            "y = k/x",
            "6 = k/4, so k = 24",
            "When x = 8, y = 24/8 = 3"
          ]
        },
        {
          "h": "Percentage change in variation"
        },
        {
          "p": "If y varies as x² and x increases by 10%, the new x is 1.1 times the old one. The new y is 1.1² = 1.21 times the old one, which is a 21% increase. Always work with the multiplying factor, then change back to a percentage."
        },
        {
          "example": {
            "q": "y varies directly as x. When x = 3, y = 12. Find y when x = 5.",
            "steps": "y = kx. From 12 = 3k we get k = 4. So y = 4 × 5 = 20.",
            "a": "20"
          }
        },
        {
          "tip": "A phrase like varies as the square of x means y = kx². A phrase like inversely as the square of x means y = k/x²."
        }
      ],
      "fastTips": [
        "Always find the constant k first.",
        "For percentage changes use the multiplying factor, not the percentage itself.",
        "Partial variation needs two equations to find a and b."
      ],
      "questions": []
    },
    {
      "id": "fractions",
      "title": "Fractions, Decimals and Approximations",
      "summary": "Operations on fractions and decimals, significant figures, percentage error, VAT, profit and loss, and standard form.",
      "lesson": [
        {
          "h": "Fractions and decimals"
        },
        {
          "p": "To add or subtract fractions, change them to equivalent fractions with a common denominator. To multiply, multiply the tops and the bottoms. To divide, turn the second fraction upside down and multiply. For decimals, ignore the points, calculate with whole numbers, then place the point so that the answer has as many decimal places as the numbers had together."
        },
        {
          "eq": [
            "2/3 + 3/4 = 8/12 + 9/12",
            "= 17/12",
            "= 1 5/12"
          ]
        },
        {
          "h": "Approximations"
        },
        {
          "table": {
            "head": [
              "Rounding",
              "Rule",
              "Example"
            ],
            "rows": [
              [
                "Decimal places",
                "Count after the decimal point",
                "3.4567 to 2 d.p. is 3.46"
              ],
              [
                "Significant figures",
                "Count from the first non zero digit",
                "0.004567 to 2 s.f. is 0.0046"
              ],
              [
                "Standard form",
                "A × 10^n with 1 ≤ A < 10",
                "45000 = 4.5 × 10^(4)"
              ]
            ]
          }
        },
        {
          "h": "Errors, profit and tax"
        },
        {
          "p": "Percentage error = (error ÷ true value) × 100. Profit percent = (profit ÷ cost price) × 100. VAT is a percentage added to the price before tax, so total price = price × (1 + VAT rate)."
        },
        {
          "eq": [
            "Profit percent = (selling price − cost price)/cost price × 100",
            "Total with VAT = price × 1.075 for VAT at 7.5%"
          ]
        },
        {
          "example": {
            "q": "Express 0.004567 correct to 2 significant figures.",
            "steps": "The first non zero digit is 4. Keep two significant figures: 4 and 5. The next digit is 6, which rounds the 5 up to 6. So the answer is 0.0046.",
            "a": "0.0046"
          }
        },
        {
          "tip": "Zeros before the first non zero digit are never significant figures."
        }
      ],
      "fastTips": [
        "Significant figures start at the first non zero digit.",
        "Percentage error uses the true value as the divisor.",
        "Profit percent uses the cost price as the divisor."
      ],
      "questions": []
    },
    {
      "id": "euclidean",
      "title": "Euclidean Geometry",
      "summary": "Angle properties, polygons, circle theorems and basic constructions.",
      "lesson": [
        {
          "h": "Angles and lines"
        },
        {
          "p": "Angles on a straight line add up to 180°. Angles around a point add up to 360°. Where a transversal crosses parallel lines, alternate angles are equal, corresponding angles are equal, and interior angles on the same side add up to 180°. An exterior angle of a triangle equals the sum of the two opposite interior angles."
        },
        {
          "diagram": {
            "src": "assets/images/parallel_lines.svg",
            "alt": "Two parallel lines cut by a transversal showing alternate and interior angles",
            "caption": "Angles between parallel lines"
          }
        },
        {
          "h": "Polygons"
        },
        {
          "table": {
            "head": [
              "Sides",
              "Name",
              "Sum of interior angles",
              "Each angle if regular"
            ],
            "rows": [
              [
                "3",
                "Triangle",
                "180°",
                "60°"
              ],
              [
                "4",
                "Quadrilateral",
                "360°",
                "90°"
              ],
              [
                "5",
                "Pentagon",
                "540°",
                "108°"
              ],
              [
                "6",
                "Hexagon",
                "720°",
                "120°"
              ],
              [
                "8",
                "Octagon",
                "1080°",
                "135°"
              ]
            ]
          }
        },
        {
          "p": "The exterior angles of any polygon add up to 360°. For a regular polygon each exterior angle is 360°/n."
        },
        {
          "h": "Circle theorems"
        },
        {
          "table": {
            "head": [
              "Theorem",
              "Statement"
            ],
            "rows": [
              [
                "Angle at the centre",
                "Twice the angle at the circumference on the same arc"
              ],
              [
                "Angle in a semicircle",
                "90°"
              ],
              [
                "Cyclic quadrilateral",
                "Opposite angles add up to 180°"
              ],
              [
                "Same arc",
                "Angles in the same segment are equal"
              ],
              [
                "Tangent and radius",
                "They meet at 90°"
              ],
              [
                "Intersecting chords",
                "AE × EB = CE × ED"
              ]
            ]
          }
        },
        {
          "p": "Constructions use a pair of compasses and a ruler. A 60° angle comes from an equilateral triangle. Bisecting 60° gives 30° and bisecting 90° gives 45°. A 75° angle is made by constructing 60°, then adding half of the 30° gap up to 90°."
        },
        {
          "diagram": {
            "src": "assets/images/circle_centre.svg",
            "alt": "Circle with the angle at the centre equal to twice the angle at the circumference",
            "caption": "Angle at the centre"
          }
        },
        {
          "diagram": {
            "src": "assets/images/circle_semicircle.svg",
            "alt": "Triangle in a semicircle with a right angle at the circumference",
            "caption": "Angle in a semicircle"
          }
        },
        {
          "diagram": {
            "src": "assets/images/circle_cyclic.svg",
            "alt": "Cyclic quadrilateral ABCD with opposite angles adding to 180 degrees",
            "caption": "Cyclic quadrilateral"
          }
        },
        {
          "diagram": {
            "src": "assets/images/circle_segment.svg",
            "alt": "Two angles in the same segment standing on the same chord",
            "caption": "Angles in the same segment"
          }
        },
        {
          "diagram": {
            "src": "assets/images/circle_tangent.svg",
            "alt": "Tangent touching a circle at T and meeting the radius at a right angle",
            "caption": "Tangent and radius"
          }
        },
        {
          "diagram": {
            "src": "assets/images/circle_chords.svg",
            "alt": "Two chords crossing inside a circle at E",
            "caption": "Intersecting chords"
          }
        },
        {
          "example": {
            "q": "ABCD is a cyclic quadrilateral with angle ABC = 100°. Find angle ADC.",
            "steps": "Opposite angles of a cyclic quadrilateral add up to 180°. So angle ADC = 180° − 100° = 80°.",
            "a": "80°"
          }
        },
        {
          "tip": "Name the theorem you use in each line of working. It keeps the reasoning clear."
        }
      ],
      "fastTips": [
        "Opposite angles of a cyclic quadrilateral add up to 180°.",
        "The angle at the centre is double the angle at the circumference.",
        "Exterior angles of any polygon add up to 360°."
      ],
      "questions": []
    },
    {
      "id": "loci",
      "title": "Loci",
      "summary": "Paths of points that follow a rule, using circles, bisectors and parallel lines.",
      "lesson": [
        {
          "h": "What a locus is"
        },
        {
          "p": "A locus is the set of all points that obey a rule. If a point moves so that it stays 4 cm from a fixed point, its locus is a circle of radius 4 cm. A locus can be a line, a pair of lines, a circle or a region."
        },
        {
          "h": "The four standard loci"
        },
        {
          "table": {
            "head": [
              "Rule",
              "Locus",
              "How to draw it"
            ],
            "rows": [
              [
                "A fixed distance from a point",
                "A circle",
                "Compasses at the point"
              ],
              [
                "Equidistant from two points A and B",
                "Perpendicular bisector of AB",
                "Arcs of equal radius from A and B"
              ],
              [
                "Equidistant from two crossing lines",
                "Angle bisectors",
                "Bisect each pair of angles"
              ],
              [
                "A fixed distance from a line",
                "Two parallel lines",
                "Mark the distance on each side"
              ]
            ]
          }
        },
        {
          "diagram": {
            "src": "assets/images/loci_circle.svg",
            "alt": "Circle of radius r around a fixed point P",
            "caption": "A fixed distance from a point"
          }
        },
        {
          "diagram": {
            "src": "assets/images/loci_bisector.svg",
            "alt": "Perpendicular bisector of AB with point P equally far from A and B",
            "caption": "Equidistant from two points"
          }
        },
        {
          "diagram": {
            "src": "assets/images/loci_anglebisector.svg",
            "alt": "Two crossing lines with their angle bisectors drawn dashed",
            "caption": "Equidistant from two crossing lines"
          }
        },
        {
          "diagram": {
            "src": "assets/images/loci_parallel.svg",
            "alt": "Two panels: lines at a fixed distance from a line, and the line halfway between two parallel lines",
            "caption": "Loci with parallel lines"
          }
        },
        {
          "h": "Combining loci"
        },
        {
          "p": "Many questions ask where two rules are true together. Draw each locus on the same diagram and find where they cross. For example, points 4 cm from A and 5 cm from B are where two circles meet. Two circles can meet at no point, one point or two points."
        },
        {
          "example": {
            "q": "What is the locus of points equidistant from two parallel lines?",
            "steps": "Every point halfway between the two parallel lines is the same distance from both. These points form a line parallel to both lines, halfway between them.",
            "a": "A parallel line halfway between them"
          }
        },
        {
          "tip": "Draw each condition lightly first, then shade or mark the part that satisfies all of them."
        }
      ],
      "fastTips": [
        "Equidistant from two points gives a perpendicular bisector.",
        "Equidistant from two crossing lines gives the angle bisectors.",
        "A fixed distance from a line gives two parallel lines, one on each side."
      ],
      "questions": []
    },
    {
      "id": "datarep",
      "title": "Representation of Data",
      "summary": "Reading frequency tables, histograms, bar charts and pie charts.",
      "lesson": [
        {
          "h": "Frequency distribution tables"
        },
        {
          "p": "A frequency table lists each value or class with the number of times it occurs. The total frequency is the number of items. To find how many items are at least a given value, add the frequencies from that value upward. For grouped data the modal class is the class with the largest frequency."
        },
        {
          "table": {
            "head": [
              "Score (x)",
              "Frequency (f)",
              "Cumulative frequency"
            ],
            "rows": [
              [
                "1",
                "3",
                "3"
              ],
              [
                "2",
                "5",
                "8"
              ],
              [
                "3",
                "6",
                "14"
              ],
              [
                "4",
                "2",
                "16"
              ]
            ]
          }
        },
        {
          "h": "Charts"
        },
        {
          "table": {
            "head": [
              "Chart",
              "How it is drawn",
              "How to read it"
            ],
            "rows": [
              [
                "Bar chart",
                "Separate bars with gaps",
                "Height shows the frequency"
              ],
              [
                "Histogram",
                "Touching bars for continuous classes",
                "Height shows frequency when class widths are equal"
              ],
              [
                "Pie chart",
                "A circle divided into sectors",
                "Angle shows the share of the total"
              ]
            ]
          }
        },
        {
          "h": "Pie chart calculations"
        },
        {
          "p": "To draw a pie chart, find each angle with (frequency ÷ total) × 360°. To read one, divide the sector angle by 360° and multiply by the total."
        },
        {
          "eq": [
            "Angle = (f/total) × 360°",
            "Football: (5/40) × 360° = 45°"
          ]
        },
        {
          "example": {
            "q": "A sector of 90° on a pie chart stands for 15 students. How many students are there altogether?",
            "steps": "The full circle is 360°, which is 4 times 90°. So the total is 4 × 15 = 60.",
            "a": "60"
          }
        },
        {
          "tip": "Check your work: the angles of a pie chart must add up to 360° and the frequencies to the total."
        }
      ],
      "fastTips": [
        "Pie chart angle = (frequency ÷ total) × 360°.",
        "Add the frequencies from the value upward for at least questions.",
        "The modal class has the highest frequency."
      ],
      "questions": []
    }
  ]
};
