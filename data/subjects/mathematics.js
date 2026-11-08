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
    }
  ]
};
