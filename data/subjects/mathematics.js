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
        "n(A ∪ B) = n(A) + n(B) minus n(A ∩ B).",
        "A set with n elements has 2ⁿ subsets and 2ⁿ minus 1 proper subsets."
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
        "The nth term uses n minus 1 in both Tn formulas.",
        "The sum to infinity of a GP exists only when r is between minus 1 and 1."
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
        "det = ad minus bc, so multiply the main diagonal and subtract the other diagonal.",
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
          "p": "The mean is the sum of the values divided by how many there are. The median is the middle value after the data is arranged in order. The mode is the value that appears most often. The range is the highest value minus the lowest value, and it measures how spread out the data is."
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
        "Mean times the number of values gives the total.",
        "Sort the data before you pick the median.",
        "With an even number of values, the median is the mean of the two middle values."
      ],
      "questions": []
    }
  ]
};

        
        
