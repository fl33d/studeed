const bank = [{ "id": "U01H-01", "unit": "U01H", "topic": "Rounding & error intervals", "q": "A measurement is 6.4 cm to the nearest 0.1 cm. State the error interval for x.", "a": ["6.35≤x<6.45", "6.35 ≤ x < 6.45"], "options": ["6.35 ≤ x < 6.45", "6.35 < x ≤ 6.45", "6.3 ≤ x < 6.5", "6.4 ≤ x < 6.5"], "hint": "Use half of 0.1 on either side of 6.4.", "why": "1) Half the rounding step is 0.05. 2) Lower bound = 6.35 and is included. 3) 6.45 rounds to 6.5, so x < 6.45.", "mistake": "Including the upper bound is wrong: 6.45 rounds to 6.5.", "correctOption": 0 }, { "id": "U01H-02", "unit": "U01H", "topic": "Estimating", "q": "Estimate (19.8 × 0.49) ÷ 5.1 by rounding each number to 1 significant figure.", "a": ["2", "2.0"], "options": ["2", "0.2", "20", "200"], "hint": "Round to 20, 0.5 and 5 before calculating.", "why": "1) 19.8 ≈ 20, 0.49 ≈ 0.5, 5.1 ≈ 5. 2) (20 × 0.5) ÷ 5 = 2.", "mistake": "Do not round 0.49 down to 0.4 at 1 significant figure.", "correctOption": 0 }, { "id": "U01H-03", "unit": "U01H", "topic": "HCF & LCM · prime factors / Venn diagrams", "q": "Build prime factor trees for 36 and 90, then use a prime-factor Venn diagram to find their HCF and LCM.", "a": ["HCF 18; LCM 180", "18 and 180", "HCF=18, LCM=180"], "options": ["HCF 18; LCM 180", "HCF 6; LCM 540", "HCF 9; LCM 360", "HCF 18; LCM 90"], "hint": "Write 36 = 2² × 3² and 90 = 2 × 3² × 5. Put shared primes in the overlap; place any extra factors in their own circle.", "why": "1) Factor trees give 36 = 2 × 2 × 3 × 3 and 90 = 2 × 3 × 3 × 5. 2) In the Venn diagram, the overlap contains 2 × 3 × 3; the 36-only region contains 2 and the 90-only region contains 5. 3) HCF = overlap = 18. 4) LCM = every factor in the diagram = 2 × 3 × 3 × 2 × 5 = 180.", "mistake": "For HCF, multiply only the overlap. For LCM, multiply every prime factor in the whole Venn diagram.", "correctOption": 0 }, { "id": "U01H-04", "unit": "U01H", "topic": "Decimal calculations", "q": "Calculate (7.2 − 1.85) × 0.4.", "a": ["2.14"], "options": ["2.14", "2.86", "21.4", "0.214"], "hint": "Evaluate the bracket first, then multiply by 0.4.", "why": "1) 7.20 − 1.85 = 5.35. 2) 5.35 × 0.4 = 21.4 ÷ 10 = 2.14.", "mistake": "Align decimal points and do not multiply before evaluating the bracket.", "correctOption": 0 }, { "id": "U01H-05", "unit": "U01H", "topic": "Fraction calculations", "q": "Work out 3/4 ÷ 5/8. Give the simplest form.", "a": ["6/5", "1.2", "1 1/5"], "options": ["6/5", "15/32", "5/6", "3/10"], "hint": "Keep the first fraction and multiply by the reciprocal of the second.", "why": "1) 3/4 ÷ 5/8 = 3/4 × 8/5. 2) Cancel 8 with 4 to get 2. 3) Result = 6/5.", "mistake": "Do not divide numerators and denominators separately.", "correctOption": 0 }, { "id": "U01H-06", "unit": "U01H", "topic": "Recurring decimals", "q": "Convert 0.272727… (27 recurring) into a fraction in simplest form.", "a": ["3/11", "27/99"], "options": ["3/11", "27/100", "27/90", "11/3"], "hint": "Let x = 0.2727… and multiply by 100 so the repeating block lines up.", "why": "1) x = 0.2727…; 100x = 27.2727… . 2) Subtract: 99x = 27. 3) x = 27/99 = 3/11.", "mistake": "Using 10x does not line up the two-digit recurring block.", "correctOption": 0 }, { "id": "U01H-07", "unit": "U01H", "topic": "Fractional indices", "q": "Evaluate 32^(3/5).", "a": ["8"], "options": ["8", "4", "16", "32"], "hint": "The denominator 5 means fifth root; numerator 3 means cube.", "why": "1) 32^(1/5) = 2. 2) 32^(3/5) = 2³ = 8.", "mistake": "A fractional index represents a root and a power, not multiplication by the fraction.", "correctOption": 0 }, { "id": "U01H-08", "unit": "U01H", "topic": "Negative indices & index laws", "q": "Simplify (2⁻³ × 2⁵) ÷ 2. Give a positive index.", "a": ["2", "2^1", "2¹"], "options": ["2", "1/2", "4", "8"], "hint": "Add powers when multiplying the same base; subtract when dividing.", "why": "1) 2⁻³ × 2⁵ = 2². 2) 2² ÷ 2¹ = 2¹ = 2.", "mistake": "Do not add powers when dividing. Remember 2⁰ = 1.", "correctOption": 0 }, { "id": "U01H-09", "unit": "U01H", "topic": "Standard form · multiplication & division", "q": "Calculate [(4.5 × 10⁶) × (2 × 10⁻³)] ÷ (3 × 10²). Give standard form.", "a": ["3 × 10¹", "3x10^1", "30"], "options": ["3 × 10¹", "3 × 10⁻¹", "3 × 10⁵", "30 × 10¹"], "hint": "Calculate the front numbers, then add/subtract the powers of 10.", "why": "1) (4.5 × 2) ÷ 3 = 3. 2) 10⁶ × 10⁻³ ÷ 10² = 10¹. 3) Result = 3 × 10¹.", "mistake": "The front number in standard form must be at least 1 and less than 10.", "correctOption": 0 }, { "id": "U01H-10", "unit": "U01H", "topic": "Standard form · addition & subtraction", "q": "A sensor records 5.6 × 10⁶ readings and removes 3.2 × 10⁵ faulty readings. How many remain, in standard form?", "a": ["5.28 × 10⁶", "5.28x10^6"], "options": ["5.28 × 10⁶", "2.4 × 10⁶", "5.28 × 10⁵", "8.8 × 10⁶"], "hint": "Write both values with the same power of 10 before subtracting.", "why": "1) 3.2 × 10⁵ = 0.32 × 10⁶. 2) 5.6 × 10⁶ − 0.32 × 10⁶ = 5.28 × 10⁶.", "mistake": "You cannot subtract the powers when adding or subtracting; match the powers first.", "correctOption": 0 }, { "id": "U02H-01", "unit": "U02H", "topic": "Expanding triple brackets", "q": "Expand and simplify (x + 1)(x + 2)(x − 3).", "a": ["x^3-7x-6", "x³ − 7x − 6"], "options": ["x³ − 7x − 6", "x³ + 7x + 6", "x³ − 5x − 6", "x³ − 7x + 6"], "hint": "Expand two brackets first, then multiply the result by the third.", "why": "1) (x + 1)(x + 2) = x² + 3x + 2. 2) Multiply by x − 3 and collect terms: x³ − 7x − 6.", "mistake": "Multiply every term in the quadratic by both terms in the final bracket.", "correctOption": 0 }, { "id": "U02H-02", "unit": "U02H", "topic": "Factorising quadratics · a = 1", "q": "Factorise x² − 2x − 15.", "a": ["(x-5)(x+3)", "(x + 3)(x − 5)"], "options": ["(x − 5)(x + 3)", "(x − 3)(x + 5)", "(x − 15)(x + 1)", "(x + 5)(x + 3)"], "hint": "Find two numbers that multiply to −15 and add to −2.", "why": "1) The numbers are −5 and +3. 2) Write (x − 5)(x + 3).", "mistake": "The factors must multiply to the constant and add to the middle coefficient.", "correctOption": 0 }, { "id": "U02H-03", "unit": "U02H", "topic": "Factorising quadratics · a > 1", "q": "Factorise 6x² + 11x + 3.", "a": ["(3x+1)(2x+3)", "(2x+3)(3x+1)"], "options": ["(3x + 1)(2x + 3)", "(6x + 1)(x + 3)", "(3x + 3)(2x + 1)", "(2x − 1)(3x − 3)"], "hint": "Check the cross-products add to 11x.", "why": "1) Try (3x + 1)(2x + 3). 2) Cross terms 9x + 2x = 11x. 3) The product matches.", "mistake": "For a > 1, do not assume both brackets start with x.", "correctOption": 0 }, { "id": "U02H-04", "unit": "U02H", "topic": "Difference of two squares", "q": "Factorise fully 25x² − 49.", "a": ["(5x-7)(5x+7)", "(5x + 7)(5x − 7)"], "options": ["(5x − 7)(5x + 7)", "(5x − 7)²", "(25x − 7)(x + 7)", "(5x + 7)²"], "hint": "Use A² − B² = (A − B)(A + B).", "why": "1) 25x² = (5x)² and 49 = 7². 2) Result = (5x − 7)(5x + 7).", "mistake": "This identity applies to a difference of squares, not a sum.", "correctOption": 0 }, { "id": "U02H-05", "unit": "U02H", "topic": "Algebraic fractions · simplifying", "q": "Simplify (12x²y)/(18xy²).", "a": ["2x/(3y)", "2x ÷ 3y"], "options": ["2x/(3y)", "2x/(3y²)", "3x/(2y)", "2xy/3"], "hint": "Cancel common numerical and algebraic factors.", "why": "1) 12/18 = 2/3. 2) x²/x = x. 3) y/y² = 1/y. 4) Result = 2x/(3y).", "mistake": "Only common factors can be cancelled, not separate terms in a sum.", "correctOption": 0 }, { "id": "U02H-06", "unit": "U02H", "topic": "Algebraic fractions · multiplying", "q": "Simplify (3x/4) × (8x²/9y).", "a": ["2x^3/(3y)", "2x³/(3y)"], "options": ["2x³/(3y)", "2x²/(3y)", "8x³/(9y)", "2x³/3y²"], "hint": "Multiply numerators and denominators, then cancel.", "why": "1) (3x × 8x²)/(4 × 9y) = 24x³/36y. 2) Divide 24 and 36 by 12. 3) Result = 2x³/(3y).", "mistake": "Remember x × x² = x³.", "correctOption": 0 }, { "id": "U02H-07", "unit": "U02H", "topic": "Algebraic fractions · dividing", "q": "Simplify (5x/6) ÷ (10x²/9y).", "a": ["3y/(4x)", "3y ÷ 4x"], "options": ["3y/(4x)", "4x/(3y)", "3x/(4y)", "5y/(6x)"], "hint": "Keep the first fraction and multiply by the reciprocal of the second.", "why": "1) (5x/6) × (9y/10x²). 2) Reduce 45/60 to 3/4 and cancel one x. 3) Result = 3y/(4x).", "mistake": "Flip the second fraction, not the first.", "correctOption": 0 }, { "id": "U02H-08", "unit": "U02H", "topic": "Algebraic fractions · addition & subtraction", "q": "Simplify 2/(x + 1) − 1/(x − 1).", "a": ["(x-3)/(x^2-1)", "(x − 3)/(x² − 1)"], "options": ["(x − 3)/(x² − 1)", "(x + 3)/(x² − 1)", "1/(2x)", "(x − 1)/(x + 1)"], "hint": "Use the common denominator (x + 1)(x − 1).", "why": "1) Denominator = x² − 1. 2) Numerator = 2(x − 1) − (x + 1) = x − 3. 3) Result = (x − 3)/(x² − 1).", "mistake": "Do not add or subtract denominators; combine numerators over a common denominator.", "correctOption": 0 }, { "id": "U02H-09", "unit": "U02H", "topic": "Rearranging formulae · subject appears twice", "q": "Make x the subject of y = (3x + 2)/(x − 1).", "a": ["x=(y+2)/(y-3)", "(y + 2)/(y − 3)"], "options": ["x = (y + 2)/(y − 3)", "x = (y − 2)/(y + 3)", "x = (3y + 2)/(y − 1)", "x = (y − 1)/(y + 2)"], "hint": "Multiply by x − 1, then collect every x term on one side.", "why": "1) y(x − 1) = 3x + 2. 2) yx − y = 3x + 2. 3) x(y − 3) = y + 2. 4) x = (y + 2)/(y − 3).", "mistake": "Keep the −y term when expanding y(x − 1); factor x only after collecting.", "correctOption": 0 }, { "id": "U03H-01", "unit": "U03H", "topic": "Simplifying surds", "q": "Simplify √72 − √18.", "a": ["3√2"], "options": ["3√2", "9√2", "3√6", "√54"], "hint": "Extract square factors from 72 and 18.", "why": "1) √72 = 6√2. 2) √18 = 3√2. 3) Result = 3√2.", "mistake": "Only like surds can be collected; do not subtract inside the roots.", "correctOption": 0 }, { "id": "U03H-02", "unit": "U03H", "topic": "Surd arithmetic · addition & subtraction", "q": "Simplify 3√5 + 2√20 − √45.", "a": ["4√5"], "options": ["4√5", "6√5", "8√5", "4√10"], "hint": "Simplify √20 and √45 before collecting terms.", "why": "1) √20 = 2√5 and √45 = 3√5. 2) 3√5 + 4√5 − 3√5 = 4√5.", "mistake": "Simplify first; unlike surds cannot be added directly.", "correctOption": 0 }, { "id": "U03H-03", "unit": "U03H", "topic": "Surd arithmetic · multiplication", "q": "Evaluate √6 × √24.", "a": ["12"], "options": ["12", "6", "12√2", "144"], "hint": "Combine the roots into one square root.", "why": "1) √6 × √24 = √144. 2) √144 = 12.", "mistake": "√a × √b = √(ab), not √(a + b).", "correctOption": 0 }, { "id": "U03H-04", "unit": "U03H", "topic": "Surd arithmetic · division", "q": "Simplify √75 ÷ √3.", "a": ["5"], "options": ["5", "25", "5√3", "√72"], "hint": "Combine the roots using √a ÷ √b = √(a/b).", "why": "1) √75 ÷ √3 = √25. 2) √25 = 5.", "mistake": "Finish by simplifying the square root.", "correctOption": 0 }, { "id": "U03H-05", "unit": "U03H", "topic": "Expanding brackets with surds", "q": "Expand and simplify (√3 + 2)(√3 − 1).", "a": ["1+√3"], "options": ["1 + √3", "5 − √3", "1 − √3", "3 + √3"], "hint": "Multiply every term in the first bracket by both terms in the second.", "why": "1) √3 × √3 = 3. 2) Cross terms = −√3 + 2√3 = √3. 3) Last term = −2. 4) Result = 1 + √3.", "mistake": "Do not leave √3 × √3 as 3√3.", "correctOption": 0 }, { "id": "U03H-06", "unit": "U03H", "topic": "Rationalising · single surd denominator", "q": "Rationalise 5/√3.", "a": ["5√3/3"], "options": ["5√3/3", "5/3√3", "√15/3", "5√3"], "hint": "Multiply top and bottom by √3.", "why": "1) (5/√3) × (√3/√3) = 5√3/3. 2) Denominator is now 3.", "mistake": "Multiply both numerator and denominator by the same factor.", "correctOption": 0 }, { "id": "U03H-07", "unit": "U03H", "topic": "Rationalising · conjugates", "q": "Rationalise 1/(3 + √2).", "a": ["(3-√2)/7"], "options": ["(3 − √2)/7", "(3 + √2)/7", "(3 − √2)/11", "1/(7 + √2)"], "hint": "Multiply top and bottom by the conjugate 3 − √2.", "why": "1) Multiply by (3 − √2)/(3 − √2). 2) Denominator = 9 − 2 = 7. 3) Numerator = 3 − √2. 4) Result = (3 − √2)/7.", "mistake": "Use the opposite sign in the conjugate to create a difference of squares.", "correctOption": 0 }, { "id": "U03H-08", "unit": "U03H", "topic": "Rationalising · conjugates", "q": "Rationalise 2/(√5 − 1).", "a": ["(√5+1)/2"], "options": ["(√5 + 1)/2", "(√5 − 1)/2", "(√5 + 1)/4", "2√5 − 2"], "hint": "Multiply by the conjugate √5 + 1, then simplify.", "why": "1) Denominator = 5 − 1 = 4. 2) Numerator = 2√5 + 2. 3) Divide top and bottom by 2: (√5 + 1)/2.", "mistake": "Simplify the final fraction after rationalising.", "correctOption": 0 }, { "id": "U04H-01", "unit": "U04H", "topic": "Linear equations · unknowns both sides", "q": "Solve 4(2x − 3) = 5x + 9.", "a": ["7", "x=7"], "options": ["7", "3", "−7", "21"], "hint": "Expand, collect x terms on one side, then solve.", "why": "1) 8x − 12 = 5x + 9. 2) 3x − 12 = 9. 3) 3x = 21. 4) x = 7.", "mistake": "Expand every term and change the operation correctly when moving terms.", "correctOption": 0 }, { "id": "U04H-02", "unit": "U04H", "topic": "Forming & solving worded equations", "q": "A rectangle has perimeter 50 cm. Its length is 5 cm greater than its width. Find the width.", "a": ["10", "10 cm"], "options": ["10 cm", "5 cm", "15 cm", "20 cm"], "hint": "Let width = w and length = w + 5. Use P = 2l + 2w.", "why": "1) 2w + 2(w + 5) = 50. 2) 4w + 10 = 50. 3) 4w = 40. 4) w = 10 cm.", "mistake": "'5 cm greater' means add 5, not multiply by 5.", "correctOption": 0 }, { "id": "U04H-03", "unit": "U04H", "topic": "Linear inequalities", "q": "Solve 7 − 3x < 16.", "a": ["x>-3", "x > −3"], "options": ["x > −3", "x < −3", "x > 3", "x < 3"], "hint": "Subtract 7, then divide by −3 and reverse the sign.", "why": "1) −3x < 9. 2) Divide by −3 and reverse < to >. 3) x > −3.", "mistake": "Always reverse the inequality when dividing by a negative.", "correctOption": 0 }, { "id": "U04H-04", "unit": "U04H", "topic": "Compound inequalities", "q": "Solve −2 ≤ (3x + 1)/5 < 4.", "a": ["-11/3≤x<19/3", "−11/3 ≤ x < 19/3"], "options": ["−11/3 ≤ x < 19/3", "−11/3 < x ≤ 19/3", "−3 ≤ x < 6", "−11 ≤ x < 19"], "hint": "Apply every operation to all three parts of the inequality.", "why": "1) −10 ≤ 3x + 1 < 20. 2) −11 ≤ 3x < 19. 3) Divide by 3: −11/3 ≤ x < 19/3.", "mistake": "Keep the lower inclusive sign and upper strict sign; operate on all three parts.", "correctOption": 0 }, { "id": "U04H-05", "unit": "U04H", "topic": "Quadratics · factorising a = 1", "q": "Solve x² − 9x + 20 = 0 by factorising.", "a": ["4,5", "5,4", "x=4,x=5"], "options": ["x = 4 or x = 5", "x = −4 or x = −5", "x = 2 or x = 10", "x = −2 or x = −10"], "hint": "Find two numbers that multiply to 20 and add to −9.", "why": "1) x² − 9x + 20 = (x − 4)(x − 5). 2) x = 4 or x = 5.", "mistake": "After factorising, set each bracket to zero and solve both equations.", "correctOption": 0 }, { "id": "U04H-06", "unit": "U04H", "topic": "Quadratics · factorising a > 1", "q": "Solve 2x² + x − 6 = 0 by factorising.", "a": ["-2,1.5", "1.5,-2", "x=-2,x=1.5"], "options": ["x = −2 or x = 1.5", "x = 2 or x = −1.5", "x = −3 or x = 2", "x = 3 or x = −2"], "hint": "Factorise into two brackets, then set each bracket equal to zero.", "why": "1) (2x − 3)(x + 2) = 0. 2) 2x − 3 = 0 gives 1.5. 3) x + 2 = 0 gives −2.", "mistake": "From 2x − 3 = 0, divide by 2: x = 3/2, not 3.", "correctOption": 0 }, { "id": "U04H-07", "unit": "U04H", "topic": "Quadratic formula · 2 decimal places", "q": "Use the quadratic formula to solve 2x² + 3x − 4 = 0. Give both answers to 2 d.p.", "a": ["0.85,-2.35", "-2.35,0.85", "0.85 and -2.35"], "options": ["x = 0.85 or x = −2.35", "x = 0.35 or x = −2.85", "x = 2.35 or x = −0.85", "x = 1.70 or x = −4.70"], "hint": "Use a = 2, b = 3 and c = −4; round only at the end.", "why": "1) b² − 4ac = 41. 2) x = (−3 ± √41)/4. 3) Roots ≈ 0.8508 and −2.3508. 4) To 2 d.p.: 0.85 and −2.35.", "mistake": "The negative c makes −4ac positive. Do not round √41 early.", "correctOption": 0 }, { "id": "U04H-08", "unit": "U04H", "topic": "Quadratic formula · exact surd form", "q": "Solve 3x² − 2x − 7 = 0 using the quadratic formula. Give exact surd answers.", "a": ["(1+√22)/3 and (1-√22)/3", "(1 ± √22)/3"], "options": ["x = (1 ± √22)/3", "x = (−1 ± √22)/3", "x = (1 ± √11)/3", "x = (2 ± √22)/3"], "hint": "Use a = 3, b = −2 and c = −7, then simplify √88.", "why": "1) x = (2 ± √88)/6. 2) √88 = 2√22. 3) Divide top and bottom by 2: x = (1 ± √22)/3.", "mistake": "Because b = −2, −b = +2. Keep both roots and simplify the common factor.", "correctOption": 0 }];
const cards = [{ "id": "U01H-C01", "unit": "U01H", "topic": "Rounding & bounds", "front": "A value is 4.7 to the nearest 0.1. What is its error interval?", "back": "4.65 ≤ x < 4.75. The lower bound is included; the upper bound rounds to 4.8." }, { "id": "U01H-C02", "unit": "U01H", "topic": "Estimation & HCF/LCM", "front": "How do you estimate calculations and find HCF/LCM with prime-factor Venn diagrams?", "back": "Round to 1 s.f. for estimates. HCF: multiply shared lowest powers; LCM: multiply all highest powers." }, { "id": "U01H-C03", "unit": "U01H", "topic": "Recurring decimals", "front": "How do you convert 0.363636… into a fraction?", "back": "Let x = 0.3636…; 100x − x = 36, so x = 36/99 = 4/11." }, { "id": "U01H-C04", "unit": "U01H", "topic": "Indices", "front": "How do negative, fractional and combined indices work?", "back": "a⁻ⁿ = 1/aⁿ; a^(m/n) = (ⁿ√a)^m. Multiply same bases: add powers; divide: subtract." }, { "id": "U01H-C06", "unit": "U01H", "topic": "Standard form", "front": "What rules apply to standard-form calculations?", "back": "Multiply/divide the numbers and add/subtract powers. For +/−, match powers first." }, { "id": "U02H-C01", "unit": "U02H", "topic": "Triple brackets", "front": "How do you expand three brackets reliably?", "back": "Expand two brackets, simplify, then multiply the result by the third bracket." }, { "id": "U02H-C02", "unit": "U02H", "topic": "Factorising quadratics", "front": "How do you factorise ax² + bx + c when a may exceed 1?", "back": "Find factors that reproduce ax² and c; check cross-terms add to bx." }, { "id": "U02H-C03", "unit": "U02H", "topic": "Difference of squares", "front": "How do you factorise quadratics and a difference of two squares?", "back": "Find factors whose cross-terms give bx (including a > 1). A² − B² = (A − B)(A + B)." }, { "id": "U02H-C05", "unit": "U02H", "topic": "Algebraic fractions & rearranging", "front": "How do you operate with algebraic fractions and rearrange a formula with x twice?", "back": "Common denominator for +/−; multiply across; use reciprocal for ÷. Clear denominators, collect x, factorise." }, { "id": "U03H-C01", "unit": "U03H", "topic": "Surd arithmetic", "front": "How do you simplify and combine surds?", "back": "Extract square factors, then collect like surds. √a × √b = √ab; √a/√b = √(a/b)." }, { "id": "U03H-C02", "unit": "U03H", "topic": "Expanding surds", "front": "How do you expand (√a + b)(√a − c)?", "back": "Multiply each term; use √a × √a = a, then collect the surd terms." }, { "id": "U03H-C03", "unit": "U03H", "topic": "Rationalising", "front": "How do you rationalise a denominator containing a surd?", "back": "For √a, multiply by √a. For a + √b, multiply by its conjugate a − √b." }, { "id": "U04H-C01", "unit": "U04H", "topic": "Linear equations", "front": "How do you solve an equation with x on both sides?", "back": "Expand brackets, collect x terms on one side, constants on the other, then divide." }, { "id": "U04H-C02", "unit": "U04H", "topic": "Inequalities", "front": "What happens when you divide an inequality by a negative?", "back": "Reverse the inequality sign. Apply operations to every part of a compound inequality." }, { "id": "U04H-C03", "unit": "U04H", "topic": "Quadratic factorising", "front": "How do you solve a factorised quadratic?", "back": "Set each bracket equal to zero and solve each linear equation separately." }, { "id": "U04H-C04", "unit": "U04H", "topic": "Quadratic formula", "front": "State the quadratic formula.", "back": "x = (−b ± √(b² − 4ac))/(2a). Keep both roots; round only at the end." }];
const $ = (id) => document.getElementById(id);
const read = (key, fallback) => { try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
}
catch {
    return fallback;
} };
let state = read("studeed-progress", { version: 2, answered: 0, correct: 0, done: [] });
if (!state || state.version !== 2) {
    state = { version: 2, answered: Number(state?.answered) || 0, correct: Number(state?.correct) || 0, done: [] };
    localStorage.setItem("studeed-progress", JSON.stringify(state));
}
if (!Array.isArray(state.done))
    state.done = [];
let recall = read("studeed-flashcards", { version: 2, known: [], reviewed: [] });
if (!recall || recall.version !== 2) {
    recall = { version: 2, known: [], reviewed: [], previousKnown: Array.isArray(recall?.known) ? recall.known.length : 0, previousReviewed: Array.isArray(recall?.reviewed) ? recall.reviewed.length : 0 };
    localStorage.setItem("studeed-flashcards", JSON.stringify(recall));
}
if (!Array.isArray(recall.known))
    recall.known = [];
if (!Array.isArray(recall.reviewed))
    recall.reviewed = [];
let queue = [], index = 0, locked = false, attemptsForQuestion = 0, cardIndex = 0, revealed = false, selectedChoice = null;
function save() { state.version = 2; localStorage.setItem("studeed-progress", JSON.stringify(state)); renderStats(); }
function renderStats() {
    const completed = bank.filter(q => state.done.includes(q.id)).length;
    const answered = $("answered"), correct = $("correct"), accuracy = $("accuracy");
    if (answered)
        answered.textContent = String(state.answered);
    if (correct)
        correct.textContent = String(state.correct);
    if (accuracy)
        accuracy.textContent = state.answered ? Math.round(state.correct / state.answered * 100) + "%" : "—";
    $("topiccount").textContent = completed + " / " + bank.length;
    $("progressfill").style.width = Math.min(completed / bank.length * 100, 100) + "%";
    $("progressnote").textContent = completed >= bank.length ? "All 35 questions completed." : completed ? completed + " of " + bank.length + " questions completed." : "0 of 35 questions completed.";
    const drawerCompleted = $("drawerCompleted"), drawerProgressFill = $("drawerProgressFill");
    if (drawerCompleted)
        drawerCompleted.textContent = completed + " / " + bank.length;
    if (drawerProgressFill)
        drawerProgressFill.style.width = (completed / bank.length * 100) + "%";
    const totals = { U01H: 10, U02H: 9, U03H: 8, U04H: 8 };
    Object.keys(totals).forEach(unit => {
        const done = bank.filter(q => q.unit === unit && state.done.includes(q.id)).length;
        const count = document.querySelector(`[data-unit-count="${unit}"]`);
        const fill = document.querySelector(`[data-unit-fill="${unit}"]`);
        const label = document.querySelector(`[data-unit-label="${unit}"]`);
        const drawerCount = $("drawer" + unit), drawerFill = $("drawer" + unit + "Fill");
        if (count)
            count.textContent = done + " / " + totals[unit];
        if (fill)
            fill.style.width = (done / totals[unit] * 100) + "%";
        if (label)
            label.innerHTML = done === totals[unit] ? "Completed <span aria-hidden='true'>✓</span>" : done ? "Continue unit <span aria-hidden='true'>↗</span>" : "Begin unit <span aria-hidden='true'>↗</span>";
        if (drawerCount)
            drawerCount.textContent = done + " / " + totals[unit];
        if (drawerFill)
            drawerFill.style.width = (done / totals[unit] * 100) + "%";
    });
}
function setDockExpanded(expanded) {
    const app = $("studeedApp");
    const toggle = $("dockToggle");
    const scrim = $("dockScrim");
    app.classList.toggle("dock-expanded", expanded);
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "Collapse navigation" : "Expand navigation");
    toggle.title = expanded ? "Collapse navigation" : "Expand navigation";
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    scrim.hidden = !(expanded && mobile);
}
function setDrawerOpen(open) {
    const app = $("studeedApp");
    const drawer = $("workspaceDrawer");
    const toggle = $("drawerToggle");
    const scrim = $("drawerScrim");
    const returnFocus = drawer.contains(document.activeElement);
    app.classList.toggle("drawer-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close study context" : "Open study context");
    scrim.hidden = !open;
    if (open)
        $("drawerClose").focus();
    else if (returnFocus)
        toggle.focus();
}
function syncDrawerPanel(name) {
    const titles = { home: "Your progress", practice: "Practice options", flashcards: "Your recall", "exam-prep": "Study resources", live: "Tutoring" };
    const title = $("drawerTitle");
    if (title)
        title.textContent = titles[name] || "Study context";
    document.querySelectorAll("[data-drawer-panel]").forEach(panel => {
        panel.hidden = panel.dataset.drawerPanel !== name;
    });
}
function showView(name) {
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === name));
    document.querySelectorAll("button[data-view]").forEach(b => {
        const active = b.dataset.view === name;
        b.classList.toggle("active", active);
        if (active)
            b.setAttribute("aria-current", "page");
        else
            b.removeAttribute("aria-current");
    });
    const labels = { home: "Overview", practice: "Practice", "exam-prep": "Study resources", live: "Tutoring", flashcards: "Flashcards" };
    $("crumb").textContent = labels[name] || "Studeed";
    syncDrawerPanel(name);
    setDrawerOpen(false);
    if (window.matchMedia("(max-width: 760px)").matches)
        setDockExpanded(false);
    if (name === "flashcards")
        renderCard();
    if (name === "live")
        renderLiveLanding();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
$("dockToggle").addEventListener("click", () => setDockExpanded(!$("studeedApp").classList.contains("dock-expanded")));
$("dockScrim").addEventListener("click", () => setDockExpanded(false));
$("drawerToggle").addEventListener("click", () => setDrawerOpen(!$("studeedApp").classList.contains("drawer-open")));
$("drawerClose").addEventListener("click", () => setDrawerOpen(false));
$("drawerScrim").addEventListener("click", () => setDrawerOpen(false));
$("openPracticeOptions").addEventListener("click", () => setDrawerOpen(true));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        if ($("studeedApp").classList.contains("drawer-open"))
            setDrawerOpen(false);
        if ($("studeedApp").classList.contains("dock-expanded"))
            setDockExpanded(false);
    }
});
document.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => showView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => showView(b.dataset.goto)));
syncDrawerPanel("home");
renderStats();
document.querySelectorAll(".subject").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".subject").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    const subject = b.dataset.subject;
    if (subject === "maths") {
        $("subjectnote").textContent = "Choose one of the four units below, or start a mixed Higher Tier set.";
        document.querySelector(".unit-path-section")?.scrollIntoView({ block: "start" });
        return;
    }
    const sections = Array.from(document.querySelectorAll("#exam-prep .exam-section"));
    const target = sections.find(section => {
        const heading = section.querySelector("h2")?.textContent?.toLowerCase() || "";
        return subject === "english" ? heading.includes("english") : heading.includes("combined science");
    });
    const label = subject === "english" ? "English" : "Combined Science";
    $("subjectnote").textContent = label + " starter resources are available in Study resources. These are examples, not a complete course.";
    showView("exam-prep");
    if (target)
        target.scrollIntoView({ block: "start" });
}));
function setMathText(el, value) { el.replaceChildren(); const parts = String(value).split(/([A-Za-z0-9]+\/[A-Za-z0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g); for (const part of parts) {
    const match = part.match(/^([A-Za-z0-9]+)\/([A-Za-z0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/);
    if (!match) {
        el.append(document.createTextNode(part));
        continue;
    }
    const frac = document.createElement("span");
    frac.className = "frac";
    const top = document.createElement("span");
    top.className = "frac-top";
    top.textContent = match[1];
    const line = document.createElement("span");
    line.className = "frac-line";
    const bottom = document.createElement("span");
    bottom.className = "frac-bottom";
    bottom.textContent = match[2];
    frac.append(top, line, bottom);
    el.append(frac);
} }
function normal(s) { return s.toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => String("⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))).replace(/[⁻−]/g, "-").replace(/⁺/g, "+").replace(/[\s£,]/g, "").replace(/[×·]/g, "x").replace(/\*+/g, "x").replace(/\^/g, ""); }
let activeUnit = "mixed";
function start(unit = "mixed") {
    activeUnit = unit;
    queue = bank.map((q, i) => ({ q, i })).filter(({ q }) => unit === "mixed" || q.unit === unit).map(({ i }) => i).sort(() => Math.random() - .5);
    index = 0;
    if ($("unitfilter"))
        $("unitfilter").value = unit;
    $("sessionlabel").textContent = unit === "mixed" ? "higher tier · mixed practice" : unit + " · focused practice";
    showView("practice");
    showQuestion();
}
$("startfiltered").addEventListener("click", () => start($("unitfilter").value));
document.querySelectorAll("[data-start-unit]").forEach(button => button.addEventListener("click", () => { const unit = button.dataset.startUnit; if (unit === "U01H" || unit === "U02H" || unit === "U03H" || unit === "U04H")
    start(unit); }));
function showQuestion() {
    locked = false;
    attemptsForQuestion = 0;
    selectedChoice = null;
    const item = bank[queue[index]];
    $("qtopic").textContent = item.unit + " · " + item.topic;
    $("qcode").textContent = item.id;
    setMathText($("prompt"), item.q);
    $("qnumber").textContent = "question " + (index + 1) + " of " + queue.length;
    $("sessionfill").style.width = (index / queue.length * 100) + "%";
    $("answer").value = "";
    $("answer").disabled = false;
    $("hint").classList.remove("show");
    setMathText($("hint"), item.hint);
    $("feedback").className = "feedback";
    $("feedback").replaceChildren();
    $("next").style.display = "none";
    $("hintbtn").style.display = "";
    $("answerform").querySelector('button[type="submit"]').textContent = "Check answer";
    $("choices").replaceChildren();
    item.options.forEach((option, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "choice";
        const letter = document.createElement("span");
        letter.className = "choice-letter";
        letter.textContent = String.fromCharCode(65 + i);
        const label = document.createElement("span");
        setMathText(label, option);
        b.append(letter, label);
        b.addEventListener("click", () => { document.querySelectorAll(".choice").forEach(x => x.classList.remove("selected")); b.classList.add("selected"); selectedChoice = i; $("answer").value = option; });
        $("choices").append(b);
    });
    $("answer").focus();
}
$("answer").addEventListener("input", () => { selectedChoice = null; document.querySelectorAll(".choice").forEach(x => x.classList.remove("selected")); });
$("numpad").addEventListener("click", e => { const b = e.target.closest("[data-key]"); if (!b || $("answer").disabled)
    return; const input = $("answer"), key = b.dataset.key, start = input.selectionStart ?? input.value.length, end = input.selectionEnd ?? input.value.length; let next = start; if (key === "clear") {
    input.value = "";
    next = 0;
}
else if (key === "backspace") {
    if (start === end && start > 0)
        input.value = input.value.slice(0, start - 1) + input.value.slice(end);
    else
        input.value = input.value.slice(0, start) + input.value.slice(end);
    next = Math.max(0, start - 1);
}
else {
    const insert = key === "()" ? "()" : key;
    input.value = input.value.slice(0, start) + insert + input.value.slice(end);
    next = start + (key === "()" ? 1 : insert.length);
} input.focus(); input.setSelectionRange(next, next); selectedChoice = null; document.querySelectorAll(".choice").forEach(x => x.classList.remove("selected")); });
$("start").addEventListener("click", () => start());
$("answerform").addEventListener("submit", e => {
    e.preventDefault();
    if (locked)
        return;
    const item = bank[queue[index]], v = normal($("answer").value);
    if (!v) {
        $("answer").focus();
        return;
    }
    const ok = selectedChoice !== null ? selectedChoice === item.correctOption : item.a.some(a => normal(a) === v);
    attemptsForQuestion++;
    if (!ok && attemptsForQuestion === 1) {
        $("feedback").className = "feedback show retry";
        $("feedback").innerHTML = "<strong>Not quite — have another go.</strong><p>You have another attempt. Try a hint or check the method you used.</p>";
        $("answerform").querySelector('button[type="submit"]').textContent = "Try again";
        $("answer").focus();
        return;
    }
    locked = true;
    state.answered++;
    if (ok)
        state.correct++;
    if (!state.done.includes(item.id))
        state.done.push(item.id);
    save();
    $("answer").disabled = true;
    $("hintbtn").style.display = "none";
    $("feedback").className = "feedback show " + (ok ? "good" : "bad");
    $("feedback").innerHTML = "<strong>" + (ok ? (attemptsForQuestion === 1 ? "Correct." : "Correct — nice recovery.") : "Let's work through it.") + "</strong><p class='worked-solution'></p><p class='mistake-warning'><strong>Common mistake: </strong><span></span></p>";
    setMathText($("feedback").querySelector(".worked-solution"), item.why);
    setMathText($("feedback").querySelector(".mistake-warning span"), item.mistake);
    $("next").style.display = "inline-block";
    $("next").textContent = index === queue.length - 1 ? "Finish session ✓" : "Next question →";
});
$("hintbtn").addEventListener("click", () => $("hint").classList.toggle("show"));
$("next").addEventListener("click", () => { if (index < queue.length - 1) {
    index++;
    showQuestion();
}
else {
    showView("home");
    $("progressnote").textContent = "Session complete.";
    renderStats();
} });
function renderCard() {
    const c = cards[cardIndex];
    $("cardtopic").textContent = c.unit + " · " + c.topic;
    $("cardposition").textContent = (cardIndex + 1) + " / " + cards.length;
    $("cardfill").style.width = ((cardIndex + 1) / cards.length * 100) + "%";
    $("cardlabel").textContent = revealed ? "answer · take a moment to understand" : "prompt · tap to reveal";
    setMathText($("cardtext"), revealed ? c.back : c.front);
    $("cardhint").textContent = revealed ? "tap again or choose how well you remembered" : "think of the rule before flipping";
    $("flip").textContent = revealed ? "hide answer" : "reveal answer";
    $("stilllearning").textContent = cards.length - recall.known.length;
    $("remembered").textContent = recall.known.length;
    $("reviewed").textContent = recall.reviewed.length;
    $("deckcount").textContent = cards.length + " cards";
}
function flipCard() { revealed = !revealed; renderCard(); }
$("flashcard").addEventListener("click", flipCard);
$("flip").addEventListener("click", flipCard);
function rateCard(known) {
    const cardId = cards[cardIndex].id;
    if (!recall.reviewed.includes(cardId))
        recall.reviewed.push(cardId);
    if (known) {
        if (!recall.known.includes(cardId))
            recall.known.push(cardId);
    }
    else {
        recall.known = recall.known.filter(x => x !== cardId);
    }
    recall.version = 2;
    localStorage.setItem("studeed-flashcards", JSON.stringify(recall));
    cardIndex = (cardIndex + 1) % cards.length;
    revealed = false;
    renderCard();
}
$("known").addEventListener("click", () => rateCard(true));
$("again").addEventListener("click", () => rateCard(false));
const todayLabel = $("today");
if (todayLabel)
    todayLabel.textContent = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
// Year 10 exam-prep interactions; progress remains local like the rest of Studeed.
const examPrepKey = "studeed-exam-prep-v1";
let examPrepState = read(examPrepKey, {});
document.querySelectorAll("[data-reveal]").forEach(button => {
    button.addEventListener("click", () => {
        const panel = $(button.dataset.reveal);
        if (!panel)
            return;
        panel.classList.toggle("show");
        button.textContent = panel.classList.contains("show") ? "Hide worked answer" : "Show worked answer";
    });
});
document.querySelectorAll("[data-exam-task]").forEach(box => {
    const key = box.dataset.examTask;
    box.checked = !!examPrepState[key];
    box.addEventListener("change", () => {
        examPrepState[key] = box.checked;
        localStorage.setItem(examPrepKey, JSON.stringify(examPrepState));
    });
});
renderStats();
renderCard();
const liveQuestions = [
    { id: "arith-01", topic: "Arithmetic & place value", tag: "Arithmetic", prompt: "Work out 4,205 + 3,078.", answers: ["7283", "7,283"], displayAnswer: "7,283", hint: "Add the hundreds, tens and units carefully, keeping the place-value columns aligned.", explanation: "4,205 + 3,078 = 7,283." },
    { id: "arith-02", topic: "Arithmetic & place value", tag: "Arithmetic", prompt: "Round 0.006482 to 2 significant figures.", answers: ["0.0065", "6.5e-3"], displayAnswer: "0.0065", hint: "The first two significant digits are 6 and 4. Look at the next digit to decide whether to round.", explanation: "The first two significant digits are 6 and 4. The next digit is 8, so 4 rounds up to 5: 0.0065." },
    { id: "indices-01", topic: "Indices & roots", tag: "Indices", prompt: "Simplify 3⁴ × 3². Give your answer as a single power.", answers: ["3^6", "3⁶"], displayAnswer: "3⁶", hint: "When multiplying powers with the same base, add the indices.", explanation: "3⁴ × 3² = 3⁽⁴⁺²⁾ = 3⁶." },
    { id: "indices-02", topic: "Indices & roots", tag: "Indices", prompt: "Work out √144 + √25.", answers: ["17"], displayAnswer: "17", hint: "Find each square root separately, then add the results.", explanation: "√144 = 12 and √25 = 5, so 12 + 5 = 17." },
    { id: "factors-01", topic: "Factors, multiples & primes", tag: "Factors & primes", prompt: "Write 84 as a product of prime factors, using index notation where needed.", answers: ["2^2x3x7", "2²×3×7", "2^2*3*7"], displayAnswer: "2² × 3 × 7", hint: "Divide by the smallest prime number repeatedly. Group repeated prime factors as powers.", explanation: "84 = 2 × 2 × 3 × 7 = 2² × 3 × 7." },
    { id: "factors-02", topic: "Factors, multiples & primes", tag: "Factors & primes", prompt: "Find the highest common factor (HCF) of 24 and 36.", answers: ["12"], displayAnswer: "12", hint: "List the factors of both numbers, or use prime factorisation. Choose the greatest factor they share.", explanation: "The common factors include 1, 2, 3, 4, 6 and 12. The highest is 12." },
    { id: "algebra-01", topic: "Algebra: simplifying expressions", tag: "Algebra", prompt: "Simplify 5a + 3b − 2a + 4b.", answers: ["3a+7b", "7b+3a"], displayAnswer: "3a + 7b", hint: "Collect like terms: group the a terms together and the b terms together.", explanation: "5a − 2a = 3a and 3b + 4b = 7b, so the expression is 3a + 7b." },
    { id: "algebra-02", topic: "Algebra: substitution", tag: "Algebra", prompt: "When x = 4, work out 3x² − 2x.", answers: ["40"], displayAnswer: "40", hint: "Substitute 4 wherever you see x. Calculate the power before multiplying.", explanation: "3 × 4² − 2 × 4 = 3 × 16 − 8 = 48 − 8 = 40." },
    { id: "graphs-01", topic: "Tables, charts & scatter graphs", tag: "Graphs", prompt: "A scatter graph has points that trend downwards from left to right. What type of correlation does this show?", answers: ["negative correlation", "negative"], displayAnswer: "Negative correlation", hint: "Think about what happens to y as x increases.", explanation: "A downward trend means y generally decreases as x increases, which is negative correlation." },
    { id: "graphs-02", topic: "Tables, charts & scatter graphs", tag: "Graphs", prompt: "A line of best fit is y = 3x + 1. Estimate y when x = 4.", answers: ["13"], displayAnswer: "13", hint: "Substitute x = 4 into the line of best fit.", explanation: "y = 3(4) + 1 = 12 + 1 = 13." }
];
const liveStorageKey = "studeed-live-session-v1";
let liveState = read(liveStorageKey, null);
if (liveState && (!Array.isArray(liveState.order) || !liveState.records || liveState.version !== 1))
    liveState = null;
function saveLiveState() {
    if (!liveState)
        return;
    try {
        localStorage.setItem(liveStorageKey, JSON.stringify(liveState));
        $("liveSaveStatus").textContent = "Saved on this device";
    }
    catch {
        $("liveSaveStatus").textContent = "Could not save — check browser storage";
    }
    renderLiveStats();
}
function liveRecord(question) {
    if (!liveState)
        return { answer: "", working: "", confidence: null, checked: false, correct: false };
    if (!liveState.records[question.id])
        liveState.records[question.id] = { answer: "", working: "", confidence: null, checked: false, correct: false };
    return liveState.records[question.id];
}
function renderLiveStats() {
    if (!liveState)
        return;
    const records = Object.values(liveState.records);
    const checked = records.filter(record => record.checked);
    $("liveAnswered").textContent = String(checked.length);
    $("liveSecure").textContent = String(checked.filter(record => record.confidence === "secure").length);
    $("liveReview").textContent = String(checked.filter(record => record.confidence === "review").length);
    $("liveHelp").textContent = String(checked.filter(record => record.confidence === "help").length);
    $("liveProgressFill").style.width = (checked.length / liveState.order.length * 100) + "%";
}
function renderLiveLanding() {
    const resumable = !!liveState && !liveState.completedAt && liveState.index < liveState.order.length;
    $("liveTutorPanel").hidden = Boolean(liveState && !resumable);
    $("liveEmpty").hidden = !!(liveState && liveState.completedAt);
    $("liveActive").hidden = true;
    $("liveSummary").hidden = !(liveState && liveState.completedAt);
    $("liveResume").hidden = !resumable;
    if (liveState && liveState.completedAt)
        renderLiveSummary();
}
function startLiveSession() {
    liveState = { version: 1, order: liveQuestions.map(question => question.id), index: 0, records: {}, startedAt: new Date().toISOString() };
    saveLiveState();
    renderLiveQuestion();
}
function resumeLiveSession() { if (liveState)
    renderLiveQuestion(); }
function renderLiveQuestion() {
    if (!liveState)
        return;
    $("liveTutorPanel").hidden = true;
    const question = liveQuestions.find(item => item.id === liveState?.order[liveState.index]);
    if (!question) {
        finishLiveSession();
        return;
    }
    const record = liveRecord(question);
    $("liveEmpty").hidden = true;
    $("liveActive").hidden = false;
    $("liveSummary").hidden = true;
    $("livePosition").textContent = "Question " + (liveState.index + 1) + " of " + liveState.order.length;
    $("liveTopicLabel").textContent = question.topic;
    $("liveTag").textContent = question.tag;
    $("livePrompt").textContent = question.prompt;
    $("liveAnswer").value = record.answer;
    $("liveWorking").value = record.working;
    $("liveConfidenceLabel").textContent = record.confidence === "secure" ? "Confident" : record.confidence === "review" ? "A bit unsure" : record.confidence === "help" ? "Need help" : "Not rated yet";
    document.querySelectorAll(".live-confidence button").forEach(button => button.classList.toggle("selected", (button).dataset.liveConfidence === record.confidence));
    $("liveHint").textContent = question.hint;
    $("liveHint").hidden = true;
    $("liveHintToggle").textContent = "Show a hint";
    $("liveFeedback").hidden = !record.checked;
    $("liveFeedback").className = "live-feedback" + (record.correct ? "" : " wrong");
    $("liveResultTitle").textContent = record.correct ? "Correct — good work." : "Not quite. Review the method below.";
    $("liveExplanation").textContent = record.checked ? question.explanation : "";
    $("liveCorrectAnswer").textContent = record.checked ? "Answer: " + question.displayAnswer : "";
    $("liveNext").hidden = !record.checked;
    $("liveNext").textContent = liveState.index === liveState.order.length - 1 ? "Finish session →" : "Next question →";
    $("liveQuestionTutorReply").hidden = true;
    $("liveAskAboutQuestion").disabled = false;
    $("liveCheck").hidden = record.checked;
    $("liveSaveStatus").textContent = "Saved on this device";
    renderLiveStats();
}
function setLiveConfidence(status) {
    if (!liveState)
        return;
    const question = liveQuestions.find(item => item.id === liveState?.order[liveState.index]);
    if (!question)
        return;
    const record = liveRecord(question);
    if (status === "secure")
        record.confidence = record.checked && !record.correct ? "help" : "secure";
    else if (status === "review")
        record.confidence = "review";
    else if (status === "help")
        record.confidence = "help";
    else
        return;
    saveLiveState();
    renderLiveQuestion();
}
function checkLiveAnswer() {
    if (!liveState)
        return;
    const question = liveQuestions.find(item => item.id === liveState?.order[liveState.index]);
    if (!question)
        return;
    const answer = String($("liveAnswer").value || "").trim();
    if (!answer) {
        $("liveAnswer").focus();
        return;
    }
    const record = liveRecord(question);
    record.answer = answer;
    record.working = String($("liveWorking").value || "");
    record.checked = true;
    record.correct = question.answers.some(expected => normal(expected) === normal(answer));
    if (!record.confidence)
        record.confidence = record.correct ? "review" : "help";
    if (!record.correct)
        record.confidence = "help";
    saveLiveState();
    renderLiveQuestion();
}
function finishLiveSession() {
    if (!liveState)
        return;
    liveState.completedAt = new Date().toISOString();
    saveLiveState();
    renderLiveLanding();
}
function nextLiveQuestion() {
    if (!liveState)
        return;
    if (liveState.index < liveState.order.length - 1) {
        liveState.index++;
        saveLiveState();
        renderLiveQuestion();
    }
    else
        finishLiveSession();
}
function renderLiveSummary() {
    if (!liveState)
        return;
    const records = Object.values(liveState.records);
    const secure = records.filter(record => record.confidence === "secure").length;
    const review = records.filter(record => record.confidence === "review").length;
    const help = records.filter(record => record.confidence === "help").length;
    $("liveSummarySecure").textContent = String(secure);
    $("liveSummaryReview").textContent = String(review);
    $("liveSummaryHelp").textContent = String(help);
    const helpTopics = liveState.order.map(id => {
        const question = liveQuestions.find(item => item.id === id);
        const record = liveState?.records[id];
        return question && record && record.confidence === "help" ? question.topic : "";
    }).filter(Boolean);
    const uniqueHelpTopics = Array.from(new Set(helpTopics));
    $("liveNeedHelp").replaceChildren();
    if (uniqueHelpTopics.length)
        uniqueHelpTopics.forEach(topic => { const item = document.createElement("li"); item.textContent = topic; $("liveNeedHelp").append(item); });
    else {
        const item = document.createElement("li");
        item.textContent = "No topics marked as needing help.";
        $("liveNeedHelp").append(item);
    }
    const reviewTopics = Array.from(new Set(liveState.order.map(id => {
        const question = liveQuestions.find(item => item.id === id);
        const record = liveState?.records[id];
        return question && record && record.confidence === "review" ? question.topic : "";
    }).filter(Boolean)));
    $("liveReviewNote").textContent = reviewTopics.length ? "Worth another look: " + reviewTopics.join(", ") + "." : "No topics marked as unsure.";
    $("liveSummaryIntro").textContent = "You checked " + records.filter(record => record.checked).length + " of " + liveState.order.length + " questions. This report reflects your answers and confidence choices.";
    $("liveEmpty").hidden = true;
    $("liveActive").hidden = true;
    $("liveSummary").hidden = false;
}
$("liveStart").addEventListener("click", startLiveSession);
$("liveResume").addEventListener("click", resumeLiveSession);
$("liveRestart").addEventListener("click", startLiveSession);
$("liveAnswer").addEventListener("input", () => {
    if (!liveState)
        return;
    const question = liveQuestions.find(item => item.id === liveState?.order[liveState.index]);
    if (!question)
        return;
    const record = liveRecord(question);
    record.answer = String($("liveAnswer").value || "");
    record.checked = false;
    $("liveFeedback").hidden = true;
    $("liveCheck").hidden = false;
    $("liveNext").hidden = true;
    saveLiveState();
});
$("liveWorking").addEventListener("input", () => {
    if (!liveState)
        return;
    const question = liveQuestions.find(item => item.id === liveState?.order[liveState.index]);
    if (!question)
        return;
    liveRecord(question).working = String($("liveWorking").value || "");
    saveLiveState();
});
document.querySelectorAll("[data-live-confidence]").forEach(button => button.addEventListener("click", () => setLiveConfidence(button.dataset.liveConfidence || "")));
$("liveHintToggle").addEventListener("click", () => {
    const hint = $("liveHint");
    hint.hidden = !hint.hidden;
    $("liveHintToggle").textContent = hint.hidden ? "Show a hint" : "Hide hint";
});
$("liveCheck").addEventListener("click", checkLiveAnswer);
async function checkTutorStatus() {
    try {
        const response = await fetch("/api/health", { method: "GET", credentials: "same-origin", cache: "no-store" });
        if (!response.ok)
            throw new Error("not available");
        const data = await response.json();
        if (!data.ok || data.aiBindingConfigured !== true)
            throw new Error("not ready");
        $("liveAiStatus").textContent = "Tutor available";
        $("liveAiStatus").className = "live-ai-status ready";
        $("drawerTutorStatus").textContent = "Available";
    }
    catch {
        $("liveAiStatus").textContent = "Tutor unavailable";
        $("liveAiStatus").className = "live-ai-status offline";
        $("drawerTutorStatus").textContent = "Unavailable";
    }
}
function appendTutorInline(parent, raw) {
    const token = /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_|\x60([^\x60]+)\x60)/g;
    let last = 0;
    let match;
    while ((match = token.exec(raw))) {
        if (match.index > last)
            parent.append(document.createTextNode(raw.slice(last, match.index)));
        let node;
        if (match[2] && match[3]) {
            const url = new URL(match[3]);
            node = document.createElement("a");
            node.setAttribute("href", url.href);
            node.setAttribute("target", "_blank");
            node.setAttribute("rel", "noopener noreferrer");
            node.textContent = match[2];
        }
        else if (match[4] || match[5]) {
            node = document.createElement("strong");
            node.textContent = match[4] || match[5];
        }
        else if (match[6] || match[7]) {
            node = document.createElement("em");
            node.textContent = match[6] || match[7];
        }
        else {
            node = document.createElement("code");
            node.textContent = match[8];
        }
        parent.append(node);
        last = token.lastIndex;
    }
    if (last < raw.length)
        parent.append(document.createTextNode(raw.slice(last)));
}
function renderTutorMarkdown(target, markdown) {
    target.classList.add("tutor-markdown");
    target.replaceChildren();
    const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
    let paragraph = [];
    let list = null;
    let listType = "";
    const flushParagraph = () => { if (!paragraph.length)
        return; const p = document.createElement("p"); appendTutorInline(p, paragraph.join(" ").trim()); target.append(p); paragraph = []; };
    const closeList = () => { list = null; listType = ""; };
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) {
            flushParagraph();
            closeList();
            continue;
        }
        const heading = /^(#{1,3})\s+(.+)$/.exec(trimmed);
        if (heading) {
            flushParagraph();
            closeList();
            const h = document.createElement("h" + heading[1].length);
            appendTutorInline(h, heading[2]);
            target.append(h);
            continue;
        }
        if (/^([-*_])\1\1+\s*$/.test(trimmed)) {
            flushParagraph();
            closeList();
            target.append(document.createElement("hr"));
            continue;
        }
        const quote = /^>\s?(.*)$/.exec(trimmed);
        if (quote) {
            flushParagraph();
            closeList();
            const b = document.createElement("blockquote");
            appendTutorInline(b, quote[1]);
            target.append(b);
            continue;
        }
        const unordered = /^(?:[-*+]|\u2022)\s+(.+)$/.exec(trimmed);
        const ordered = /^\d+[.)]\s+(.+)$/.exec(trimmed);
        if (unordered || ordered) {
            flushParagraph();
            const type = ordered ? "ol" : "ul";
            if (!list || listType !== type) {
                closeList();
                list = document.createElement(type);
                listType = type;
                target.append(list);
            }
            const li = document.createElement("li");
            appendTutorInline(li, (unordered || ordered)[1]);
            list.append(li);
            continue;
        }
        closeList();
        paragraph.push(trimmed);
    }
    flushParagraph();
}
async function requestTutor(payload, replyBoxId, replyTextId, title) {
    const button = $("liveTutorAsk");
    if (button && replyBoxId === "liveTutorReply") {
        button.disabled = true;
        button.textContent = "Thinking…";
    }
    const askButton = $("liveAskAboutQuestion");
    if (askButton && replyBoxId === "liveQuestionTutorReply") {
        askButton.disabled = true;
        askButton.textContent = "Thinking…";
    }
    const box = $(replyBoxId);
    const out = $(replyTextId);
    box.hidden = false;
    out.textContent = "Thinking through your question…";
    try {
        const response = await fetch("/api/tutor", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
        const result = await response.json();
        if (!response.ok)
            throw new Error(result.error || "Your tutor is not available right now.");
        renderTutorMarkdown(out, String(result.reply || "I could not produce a response. Try asking in a different way."));
        box.querySelector("strong").textContent = title;
    }
    catch (error) {
        out.textContent = error instanceof Error ? error.message : "Your tutor could not connect. Your saved work is safe.";
        box.querySelector("strong").textContent = "Connection issue";
    }
    finally {
        if (button && replyBoxId === "liveTutorReply") {
            button.disabled = false;
            button.textContent = "Ask your tutor →";
        }
        if (askButton && replyBoxId === "liveQuestionTutorReply") {
            askButton.disabled = false;
            askButton.textContent = "Ask your tutor for a hint about this question";
        }
    }
}
$("liveTutorAsk").addEventListener("click", () => {
    const question = String($("liveTutorQuestion").value || "").trim();
    if (!question) {
        $("liveTutorQuestion").focus();
        return;
    }
    requestTutor({ subject: String($("liveTutorSubject").value), topic: String($("liveTutorTopic").value || "").trim(), question, answer: "", working: String($("liveTutorAttempt").value || "").trim(), action: "coach" }, "liveTutorReply", "liveTutorReplyText", "Your tutor");
});
$("liveAskAboutQuestion").addEventListener("click", () => {
    if (!liveState)
        return;
    const question = liveQuestions.find(item => item.id === liveState?.order[liveState.index]);
    if (!question)
        return;
    const record = liveRecord(question);
    requestTutor({ subject: "Maths", topic: question.topic, question: question.prompt, answer: record.answer, working: record.working, action: "hint" }, "liveQuestionTutorReply", "liveQuestionTutorText", "Your tutor");
});
checkTutorStatus();
$("liveNext").addEventListener("click", nextLiveQuestion);
renderLiveLanding();
