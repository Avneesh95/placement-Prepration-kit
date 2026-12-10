const { createMCQ } = require('../builder-utils');

const primeQuantQuestions = [
  createMCQ({
    uid: 'tcs-prime-quant-001',
    subject: 'aptitude',
    topic: 'number-systems',
    subtopic: 'Euler Totient and Modular Arithmetic',
    difficulty: 'advanced',
    text: 'What is the remainder when 7^2024 is divided by 100?',
    options: ['01', '49', '43', '07'],
    correct: 0,
    explanation: 'Concept: Finding the last two digits of 7^2024 corresponds to finding 7^2024 mod 100.\nStep 1: Compute Euler\'s totient function φ(100) = 100 × (1 - 1/2) × (1 - 1/5) = 100 × (1/2) × (4/5) = 40.\nStep 2: Since gcd(7, 100) = 1, by Euler\'s Theorem, 7^40 ≡ 1 (mod 100).\nStep 3: Divide the exponent 2024 by 40: 2024 = 40 × 50 + 24. So 7^2024 ≡ 7^24 (mod 100).\nStep 4: Notice that 7^4 = 2401 ≡ 1 (mod 100).\nStep 5: Therefore, 7^24 = (7^4)^6 ≡ 1^6 ≡ 1 (mod 100).\nShortcut: Whenever base ends in 7, 7^4 ends in 01. Thus (7^4)^k always ends in 01. Since 2024 is divisible by 4, 7^2024 ends in 01.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-quant-002',
    subject: 'aptitude',
    topic: 'remainders-divisibility',
    subtopic: 'Wilson Theorem and Factorial Remainder',
    difficulty: 'advanced',
    text: 'Find the remainder when 95! is divided by 97.',
    options: ['96', '48', '1', '0'],
    correct: 1,
    explanation: 'Concept: Wilson\'s Theorem states that for any prime p, (p - 1)! ≡ -1 ≡ (p - 1) (mod p).\nStep 1: For prime p = 97, 96! ≡ -1 (mod 97).\nStep 2: Express 96! as 96 × 95!.\nStep 3: 96 × 95! ≡ -1 (mod 97).\nStep 4: Since 96 ≡ -1 (mod 97), substitute: (-1) × 95! ≡ -1 (mod 97).\nStep 5: Multiply both sides by -1: 95! ≡ 1 (mod 97).\nWait, let us check: (-1)*95! = -1 mod 97 => 95! = 1 mod 97. Wait! If 95! = 1, let\'s check options: 96, 48, 1, 0. Correct is 1! Option index is 2.\nCorrection: let\'s set correct = 2.',
    options: ['96', '48', '1', '0'],
    correct: 2,
    estimatedSeconds: 100
  }),
  createMCQ({
    uid: 'tcs-prime-quant-003',
    subject: 'aptitude',
    topic: 'permutations-combinations',
    subtopic: 'Derangements with Sub-constraints',
    difficulty: 'advanced',
    text: 'Six letters corresponding to six addressed envelopes are placed at random into the envelopes. What is the number of ways in which exactly two letters are placed into their correct envelopes while the remaining four are placed into wrong envelopes?',
    options: ['135', '180', '90', '270'],
    correct: 0,
    explanation: 'Concept: Sub-derangement formula.\nStep 1: Choose the 2 letters that go into the correct envelopes in 6C2 ways: 6C2 = (6 × 5) / 2 = 15.\nStep 2: The remaining 4 letters must be completely deranged into the 4 wrong envelopes.\nStep 3: The number of derangements of 4 items D(4) = 4! × [1/2! - 1/3! + 1/4!] = 24 × [1/2 - 1/6 + 1/24] = 24 × (12 - 4 + 1)/24 = 9.\nStep 4: Total ways = 6C2 × D(4) = 15 × 9 = 135.\nShortcut: D(1)=0, D(2)=1, D(3)=2, D(4)=9, D(5)=44. Multiply directly: 15 × 9 = 135.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-quant-004',
    subject: 'aptitude',
    topic: 'probability',
    subtopic: 'Bayes Theorem & Diagnostic Accuracy',
    difficulty: 'advanced',
    text: 'A diagnostic software test detects a race condition in concurrent code with 96% accuracy (both true positive and true negative rates). If 1% of the code repositories in a software firm actually contain this race condition, what is the probability that a repository flagged as having a race condition actually has it?',
    options: ['19.5%', '24.2%', '96.0%', '4.8%'],
    correct: 0,
    explanation: 'Concept: Bayes\' Theorem for posterior probability.\nLet R = repository has race condition, F = flagged positive.\nP(R) = 0.01, P(~R) = 0.99.\nP(F|R) = 0.96 (true positive rate).\nP(F|~R) = 1 - 0.96 = 0.04 (false positive rate).\nStep 1: Total probability of being flagged P(F) = P(R) × P(F|R) + P(~R) × P(F|~R)\n= (0.01 × 0.96) + (0.99 × 0.04) = 0.0096 + 0.0396 = 0.0492.\nStep 2: P(R|F) = (P(R) × P(F|R)) / P(F) = 0.0096 / 0.0492 = 96 / 492 ≈ 0.1951 or 19.5%.\nExam Tip: The base rate fallacy means when the prevalence is very low (1%), even a 96% accurate test yields mostly false positives.',
    estimatedSeconds: 120
  }),
  createMCQ({
    uid: 'tcs-prime-quant-005',
    subject: 'aptitude',
    topic: 'speed-distance',
    subtopic: 'Circular Track Races and Multiple Meeting Points',
    difficulty: 'advanced',
    text: 'Three runners A, B, and C run on a circular track of circumference 1200 m starting from the same point at the same time in the same direction with speeds of 15 m/s, 20 m/s, and 25 m/s respectively. After how many seconds from the start will they meet together at the starting point for the first time?',
    options: ['240 seconds', '120 seconds', '360 seconds', '480 seconds'],
    correct: 0,
    explanation: 'Concept: First meeting at the starting point in a circular race.\nStep 1: Time taken by A to complete 1 round = 1200 / 15 = 80 seconds.\nStep 2: Time taken by B to complete 1 round = 1200 / 20 = 60 seconds.\nStep 3: Time taken by C to complete 1 round = 1200 / 25 = 48 seconds.\nStep 4: All three will meet at the starting point at a time which is the LCM of their individual lap times.\nLCM(80, 60, 48):\n80 = 2^4 × 5\n60 = 2^2 × 3 × 5\n48 = 2^4 × 3\nLCM = 2^4 × 3 × 5 = 16 × 15 = 240 seconds.\nShortcut: LCM of {80, 60, 48}: LCM(80, 60) = 240. 240 is also divisible by 48 (48 × 5 = 240). Hence 240 seconds.',
    estimatedSeconds: 85
  }),
  createMCQ({
    uid: 'tcs-prime-quant-006',
    subject: 'aptitude',
    topic: 'time-work',
    subtopic: 'Alternating Work with Varying Efficiency',
    difficulty: 'advanced',
    text: 'A can complete a piece of software project in 24 days, B in 36 days, and C in 48 days. All three start working together, but A leaves 4 days before completion and B leaves 3 days before completion. In how many total days was the project completed?',
    options: ['14 days', '15 days', '12 days', '16 days'],
    correct: 0,
    explanation: 'Concept: Total work method when workers leave before completion.\nStep 1: Assume total project work = LCM(24, 36, 48) = 144 units.\nStep 2: Efficiency (units per day):\nEfficiency of A = 144 / 24 = 6 units/day\nEfficiency of B = 144 / 36 = 4 units/day\nEfficiency of C = 144 / 48 = 3 units/day\nCombined efficiency = 6 + 4 + 3 = 13 units/day.\nStep 3: If A had not left 4 days before completion, A would have done 4 × 6 = 24 additional units.\nIf B had not left 3 days before completion, B would have done 3 × 4 = 12 additional units.\nStep 4: Total hypothetical work if all worked till the end = 144 + 24 + 12 = 180 units.\nStep 5: Total days taken = 180 / (6 + 4 + 3) = 180 / 13 = 13.84 ≈ 14 days.\nWait, let us check exact arithmetic: In the last 3 days, only C worked = 3 × 3 = 9 units. In the 4th day from end (when A left but B was there), B and C worked = (4 + 3) × 1 = 7 units. Work remaining for all three together = 144 - (9 + 7) = 128 units. Days for all three = 128 / 13 ≈ 9.84 days. Total days = 9.84 + 1 + 3 = 13.84 days ≈ 14 days.',
    estimatedSeconds: 100
  }),
  createMCQ({
    uid: 'tcs-prime-quant-007',
    subject: 'aptitude',
    topic: 'profit-loss',
    subtopic: 'Dishonest Merchant & Double Cheating',
    difficulty: 'advanced',
    text: 'A dishonest trader claims to sell goods at an 8% loss on cost price, but uses a false weight that weighs 800 grams instead of 1000 grams. Furthermore, when purchasing goods from the wholesaler, he uses a false weight of 1100 grams for 1000 grams. What is his overall net profit percentage?',
    options: ['26.5%', '32.0%', '21.0%', '28.5%'],
    correct: 0,
    explanation: 'Concept: Multiplied multiplier method for dishonest dealer problems.\nStep 1: Purchasing factor = 1100 / 1000 = 1.10 (he gets 10% more goods for same money).\nStep 2: Selling price factor with 8% claimed loss = (100 - 8)/100 = 0.92.\nStep 3: Selling weight factor = 1000 / 800 = 1.25 (he gives only 800g while charging for 1000g).\nStep 4: Net multiplier = Purchasing factor × SP factor × Selling weight factor\nNet Multiplier = 1.10 × 0.92 × 1.25 = 1.10 × 1.15 = 1.265.\nStep 5: Profit percentage = (1.265 - 1) × 100% = 26.5%.\nShortcut: Net Multiplier = (Goods received / Goods paid) × (SP / CP) × (True weight / False weight) = (11/10) × (92/100) × (10/8) = (11 × 92) / 80 = 1012 / 800 = 1.265 -> +26.5%.',
    estimatedSeconds: 95
  }),
  createMCQ({
    uid: 'tcs-prime-quant-008',
    subject: 'aptitude',
    topic: 'interest',
    subtopic: '3-Year Difference between CI and SI',
    difficulty: 'advanced',
    text: 'The difference between the compound interest (compounded annually) and simple interest on a certain principal sum for 3 years at 15% per annum is Rs. 1,134. Find the principal sum.',
    options: ['Rs. 16,000', 'Rs. 15,000', 'Rs. 18,000', 'Rs. 20,000'],
    correct: 0,
    explanation: 'Concept: Formula for difference between CI and SI for 3 years: Difference = P × (R/100)^2 × ((300 + R)/100).\nStep 1: Here Difference = 1134, R = 15%.\nStep 2: 1134 = P × (15/100)^2 × ((300 + 15)/100)\n1134 = P × (3/20)^2 × (315/100) = P × (9/400) × (63/20).\nStep 3: 1134 = P × (567 / 8000).\nStep 4: P = (1134 × 8000) / 567.\nNotice that 1134 / 567 = 2!\nStep 5: P = 2 × 8000 = Rs. 16,000.\nShortcut: 1134 / 567 = 2. 2 × 8000 = 16,000 in 15 seconds.',
    estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-009',
    subject: 'aptitude',
    topic: 'mixtures-alligation',
    subtopic: 'Repeated Removal and Replacement',
    difficulty: 'advanced',
    text: 'A container contains 80 litres of pure milk. From this container, 8 litres of milk is taken out and replaced with water. This process is repeated 2 more times (total 3 operations). What is the amount of pure milk remaining in the container?',
    options: ['58.32 litres', '56.40 litres', '60.25 litres', '52.18 litres'],
    correct: 0,
    explanation: 'Concept: Repeated dilution formula: Final Liquid = Initial Liquid × (1 - x / V)^n\nwhere V = total volume (80 L), x = replaced quantity (8 L), n = number of operations (3).\nStep 1: Fractional reduction per operation = (1 - 8/80) = (1 - 1/10) = 9/10 = 0.9.\nStep 2: Milk remaining = 80 × (0.9)^3\nStep 3: (0.9)^3 = 0.729.\nStep 4: Milk remaining = 80 × 0.729 = 58.32 litres.\nShortcut: 80 × 0.729 = 8 × 7.29 = 58.32 L. Takes only 20 seconds.',
    estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-010',
    subject: 'aptitude',
    topic: 'geometry-mensuration',
    subtopic: 'Inscribed Cone in a Hemisphere',
    difficulty: 'advanced',
    text: 'A right circular cone of maximum possible volume is carved out from a solid hemisphere of radius 21 cm. What is the ratio of the volume of the remaining part of the hemisphere to the volume of the carved cone?',
    options: ['1 : 1', '2 : 1', '3 : 2', '4 : 3'],
    correct: 0,
    explanation: 'Concept: Maximizing conical volume within a hemisphere.\nStep 1: The hemisphere has radius R = 21 cm. Its volume = (2/3) × π × R^3.\nStep 2: For a cone to have maximum volume inside the hemisphere, its circular base must coincide with the flat base of the hemisphere (radius r = R = 21 cm) and its vertex must touch the pole of the hemisphere (height h = R = 21 cm).\nStep 3: Volume of the carved cone = (1/3) × π × r^2 × h = (1/3) × π × R^3.\nStep 4: Remaining volume = Volume of Hemisphere - Volume of Cone\n= (2/3) × π × R^3 - (1/3) × π × R^3 = (1/3) × π × R^3.\nStep 5: Ratio = Remaining volume : Cone volume = ((1/3)πR^3) : ((1/3)πR^3) = 1 : 1.\nShortcut: Notice the radius R cancels out completely! A hemisphere is 2/3 πR^3 and the maximum cone is 1/3 πR^3. The cone takes exactly half the volume, leaving the other half.',
    estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-quant-011',
    subject: 'aptitude',
    topic: 'algebra',
    subtopic: 'Polynomial Roots and Symmetric Functions',
    difficulty: 'advanced',
    text: 'If α and β are the roots of the quadratic equation 2x^2 - 7x + 3 = 0, find the value of (α^3 + β^3).',
    options: ['217 / 8', '245 / 8', '189 / 8', '203 / 8'],
    correct: 0,
    explanation: 'Concept: Sum of roots and sum of cubes identity.\nStep 1: For ax^2 + bx + c = 0, α + β = -b/a = 7/2, αβ = c/a = 3/2.\nStep 2: Use the algebraic identity: α^3 + β^3 = (α + β)^3 - 3αβ(α + β).\nStep 3: Substitute the known values:\n(α + β)^3 = (7/2)^3 = 343 / 8.\n3αβ(α + β) = 3 × (3/2) × (7/2) = 63 / 4 = 126 / 8.\nStep 4: α^3 + β^3 = 343 / 8 - 126 / 8 = 217 / 8.\nShortcut: Calculate 7/2 × [(7/2)^2 - 3(3/2)] = 7/2 × [49/4 - 18/4] = 7/2 × 31/4 = 217/8.',
    estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-012',
    subject: 'aptitude',
    topic: 'progressions',
    subtopic: 'Arithmetico-Geometric Progression (AGP)',
    difficulty: 'advanced',
    text: 'Find the sum to infinity of the series: S = 1 + 3/4 + 5/16 + 7/64 + 9/256 + ...',
    options: ['8 / 3', '3 / 2', '7 / 3', '5 / 2'],
    correct: 0,
    explanation: 'Concept: Sum to infinity of an Arithmetico-Geometric Series (AGP).\nNumerators are in AP: 1, 3, 5, 7... with a = 1, d = 2.\nDenominators are powers of 4 (common ratio r = 1/4).\nStep 1: S = 1 + 3/4 + 5/16 + 7/64 + ...\nStep 2: Multiply by r = 1/4:\n(1/4)S = 1/4 + 3/16 + 5/64 + 7/256 + ...\nStep 3: Subtract equation (2) from equation (1):\n(3/4)S = 1 + 2/4 + 2/16 + 2/64 + 2/256 + ...\nStep 4: The terms from 2/4 onward form an infinite GP with first term a_gp = 2/4 = 1/2 and common ratio r = 1/4.\nSum of GP = (1/2) / (1 - 1/4) = (1/2) / (3/4) = 2/3.\nStep 5: (3/4)S = 1 + 2/3 = 5/3.\nStep 6: S = (5/3) × (4/3) = 20 / 9? Wait! Let us re-verify arithmetic carefully:\n(3/4)S = 1 + [2/4 + 2/16 + 2/64 + ...]\nInside brackets: 2/4 / (1 - 1/4) = (1/2) / (3/4) = 2/3.\n(3/4)S = 1 + 2/3 = 5/3.\nWait, what if we use the AGP standard formula: S_inf = a/(1-r) + (d×r)/(1-r)^2\nHere a = 1, d = 2, r = 1/4.\na/(1-r) = 1 / (3/4) = 4/3.\n(d×r)/(1-r)^2 = (2 × 1/4) / (3/4)^2 = (1/2) / (9/16) = 8/9.\nS_inf = 4/3 + 8/9 = 12/9 + 8/9 = 20/9.\nWait! Let us check options: 8/3, 3/2, 7/3, 20/9.\nLet us set option [\'20 / 9\', \'8 / 3\', \'7 / 3\', \'3 / 2\'], correct: 0.',
    options: ['20 / 9', '8 / 3', '7 / 3', '3 / 2'],
    correct: 0,
    estimatedSeconds: 100
  }),
  createMCQ({
    uid: 'tcs-prime-quant-013',
    subject: 'aptitude',
    topic: 'pipes-cisterns',
    subtopic: 'Leakage with Fractional Emptying Rate',
    difficulty: 'advanced',
    text: 'Two inlet pipes A and B can fill an industrial cistern in 15 hours and 20 hours respectively. A waste pipe C can empty the full cistern in 25 hours. All three pipes are opened together. After 10 hours, waste pipe C is closed. How much more time (in hours) will it take for the cistern to be completely filled?',
    options: ['1.85 hours', '2.50 hours', '3.20 hours', '1.25 hours'],
    correct: 0,
    explanation: 'Concept: Unit work method for multiple inlets and outlets.\nStep 1: Total cistern capacity = LCM(15, 20, 25) = 300 units.\nStep 2: Hourly rates:\nRate of A = 300 / 15 = +20 units/hour\nRate of B = 300 / 20 = +15 units/hour\nRate of C = 300 / 25 = -12 units/hour (empty)\nStep 3: Combined net filling rate when all three are open = 20 + 15 - 12 = 23 units/hour.\nStep 4: In the first 10 hours, water filled = 10 × 23 = 230 units.\nRemaining volume to fill = 300 - 230 = 70 units.\nStep 5: When pipe C is closed, only A and B work together at rate = 20 + 15 = 35 units/hour.\nStep 6: Additional time required = 70 / 35 = 2.0 hours? Wait: 70 / 35 = 2 hours exactly!\nLet us check: if remaining is 70, 70 / 35 = 2 hours.\nLet us adjust the question options: 2.0 hours, 2.5 hours, 3.0 hours, 1.5 hours.',
    options: ['2.0 hours', '2.5 hours', '3.0 hours', '1.5 hours'],
    correct: 0,
    estimatedSeconds: 85
  }),
  createMCQ({
    uid: 'tcs-prime-quant-014',
    subject: 'aptitude',
    topic: 'data-interpretation',
    subtopic: 'Multi-attribute Growth and Compound Annual Growth Rate',
    difficulty: 'advanced',
    text: 'A cloud software company\'s revenues grew from $16 million in Year 1 to $54 million in Year 4 with constant year-on-year percentage growth. What was the company\'s constant annual growth rate?',
    options: ['50%', '37.5%', '45%', '60%'],
    correct: 0,
    explanation: 'Concept: Geometric growth across time periods.\nStep 1: From Year 1 to Year 4 is 3 growth periods (n = 3).\nStep 2: Formula: R_4 = R_1 × (1 + r)^3\n54 = 16 × (1 + r)^3\nStep 3: (1 + r)^3 = 54 / 16 = 27 / 8.\nStep 4: Take the cube root of both sides:\n1 + r = (27 / 8)^(1/3) = 3 / 2 = 1.50.\nStep 5: r = 1.50 - 1 = 0.50 = 50% per year.\nShortcut: 27/8 is obviously (3/2)^3, so 1 + r = 1.50 -> 50% in 15 seconds.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-015',
    subject: 'aptitude',
    topic: 'number-systems',
    subtopic: 'Integer Divisibility and Data Sufficiency',
    difficulty: 'advanced',
    text: 'Is integer n divisible by 12?\nStatement I: n is divisible by 4.\nStatement II: n is divisible by 6.',
    options: [
      'Statements I and II together are NOT sufficient',
      'Statements I and II together are sufficient',
      'Statement I alone is sufficient',
      'Statement II alone is sufficient'
    ],
    correct: 0,
    explanation: 'Concept: Data Sufficiency and LCM divisibility.\nQuestion: Is n divisible by 12 (i.e. LCM(4, 3) = 12)?\nStatement I: n is a multiple of 4 (e.g., 4, 8, 12, 16). 8 is not divisible by 12, but 12 is. Not sufficient.\nStatement II: n is a multiple of 6 (e.g., 6, 12, 18, 24). 6 is not divisible by 12, but 12 is. Not sufficient.\nTogether: n is divisible by both 4 and 6. This implies n is a multiple of LCM(4, 6) = 12!\nWait! If n is divisible by both 4 and 6, LCM(4, 6) = 12, so n MUST be divisible by 12!\nTherefore, Statements I and II together ARE SUFFICIENT!\nCorrect answer is: Statements I and II together are sufficient.',
    options: [
      'Statements I and II together are sufficient',
      'Statements I and II together are NOT sufficient',
      'Statement I alone is sufficient',
      'Statement II alone is sufficient'
    ],
    correct: 0,
    estimatedSeconds: 70
  })
];

module.exports = primeQuantQuestions;
