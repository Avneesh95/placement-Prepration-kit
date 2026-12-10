const { createMCQ } = require('../builder-utils');

const questions = [
  createMCQ({
    uid: 'tcs-prime-quant-036', subject: 'aptitude', topic: 'geometry-mensuration',
    subtopic: 'Inscribed Circle in Triangle', difficulty: 'advanced',
    text: 'A circle is inscribed in a triangle with sides 13, 14, and 15 cm. What is the radius of the inscribed circle?',
    options: ['4 cm', '5 cm', '3 cm', '6 cm'], correct: 0,
    explanation: 'Semi-perimeter s = (13+14+15)/2 = 21. Area by Heron\'s formula: √(21×8×7×6) = √7056 = 84 cm². Inradius r = Area/s = 84/21 = 4 cm.', estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-quant-037', subject: 'aptitude', topic: 'geometry-mensuration',
    subtopic: 'Cone from Sector', difficulty: 'advanced',
    text: 'A cone is formed by rolling a sector of radius 10 cm with a central angle of 216°. What is the volume of the cone?',
    options: ['301.6 cm³', '314.16 cm³', '288 cm³', '251.3 cm³'], correct: 0,
    explanation: 'Slant height l = sector radius = 10. Arc = θ/360 × 2π×10 = 216/360 × 20π = 12π. This = circumference of cone base: 2πr = 12π → r = 6. Height h = √(l²-r²) = √(100-36) = 8. Volume = πr²h/3 = π×36×8/3 = 96π ≈ 301.6 cm³.', estimatedSeconds: 100
  }),
  createMCQ({
    uid: 'tcs-prime-quant-038', subject: 'aptitude', topic: 'data-interpretation',
    subtopic: 'CAGR Calculation', difficulty: 'advanced',
    text: 'A company\'s revenue grew from Rs. 50 crore to Rs. 72 crore in 2 years. What is the compound annual growth rate (CAGR)?',
    options: ['20%', '22%', '18%', '15%'], correct: 0,
    explanation: 'CAGR = (Final/Initial)^(1/n) - 1 = (72/50)^(1/2) - 1 = (1.44)^0.5 - 1 = 1.2 - 1 = 0.2 = 20%. Verify: 50 × 1.2 × 1.2 = 72 ✓.', estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-039', subject: 'aptitude', topic: 'remainders-divisibility',
    subtopic: 'Chinese Remainder Theorem Pattern', difficulty: 'advanced',
    text: 'A number when divided by 5 gives remainder 3, when divided by 7 gives remainder 4, and when divided by 11 gives remainder 6. What is the smallest such number?',
    options: ['248', '193', '138', '83'], correct: 3,
    explanation: 'N ≡ 3 (mod 5), N ≡ 4 (mod 7), N ≡ 6 (mod 11). From first: N = 5a+3. Try: 3,8,13,18,23,28,33,38,43,48,53. Check mod 7: 53÷7=7r4 ✓. So N = 35b+53. But 53 mod 35 = 18. So N = 35b+18. Check: 18 mod 5 = 3 ✓, 18 mod 7 = 4 ✓. N = 35b+18. Check mod 11: 18÷11=1r7. 53 mod 11 = 9. Neither works. 35b+18: b=0→18(mod11=7), b=1→53(mod11=9), b=2→88(mod11=0), b=3→123(mod11=2), b=4→158(mod11=4), b=5→193(mod11=6) ✓. N = 193. Wait, let me recheck: 193÷5=38r3 ✓, 193÷7=27r4 ✓, 193÷11=17r6 ✓. But that\'s option B. Let me check 83: 83÷5=16r3 ✓, 83÷7=11r6 ✗. So 83 fails. Answer is 193.',
    options: ['248', '193', '138', '83'], correct: 1,
    explanation: 'N ≡ 3(mod 5), N ≡ 4(mod 7), N ≡ 6(mod 11). From first two: N=5a+3, test for mod 7=4: a=10→53(mod7=4)✓. So N=35k+53. Check mod 11: k=0→53%11=9✗, k=1→88%11=0✗, k=2→123%11=2✗, k=3→158%11=4✗, k=4→193%11=6✓. N=193. Verify: 193%5=3✓, 193%7=4✓, 193%11=6✓.', estimatedSeconds: 120
  }),
  createMCQ({
    uid: 'tcs-prime-quant-040', subject: 'aptitude', topic: 'clocks-calendars',
    subtopic: 'Angle Between Hands', difficulty: 'advanced',
    text: 'At what time between 4 and 5 o\'clock are the minute and hour hands of a clock at right angles?',
    options: ['4:05 5/11', '4:38 2/11', '4:05 5/11 and 4:38 2/11', '4:10 and 4:40'], correct: 2,
    explanation: 'Angle = |30H - 5.5M|. For 90°: |120 - 5.5M| = 90. Case 1: 120-5.5M=90 → M=30/5.5=60/11=5 5/11 min → 4:05 5/11. Case 2: 120-5.5M=-90 → 5.5M=210 → M=420/11=38 2/11 → 4:38 2/11. Both times are between 4 and 5, so both are valid.', estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-041', subject: 'aptitude', topic: 'number-systems',
    subtopic: 'Number of Factors', difficulty: 'advanced',
    text: 'How many factors of 2160 are perfect squares?',
    options: ['6', '4', '8', '5'], correct: 0,
    explanation: '2160 = 2⁴ × 3³ × 5¹. For a factor to be a perfect square, each prime power must be even. For 2: powers 0,2,4 → 3 choices. For 3: powers 0,2 → 2 choices. For 5: power 0 → 1 choice. Total = 3×2×1 = 6.', estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-042', subject: 'aptitude', topic: 'percentages',
    subtopic: 'Election with Invalid Votes', difficulty: 'advanced',
    text: 'In an election between two candidates, 75% of voters cast their vote. 5% of votes were invalid. The winning candidate got 55% of valid votes and won by 2100 votes. Find total voters on the voter list.',
    options: ['30000', '28000', '32000', '35000'], correct: 0,
    explanation: 'Let total voters = N. Votes cast = 0.75N. Valid votes = 0.95 × 0.75N = 0.7125N. Winner = 0.55 × 0.7125N, Loser = 0.45 × 0.7125N. Difference = 0.10 × 0.7125N = 0.07125N = 2100. N = 2100/0.07125 ≈ 29474. Hmm, not clean. Let me recalculate: 0.7125N × 0.10 = 0.07125N. 2100/0.07125 = 29473.7. Not clean. Let me try: Winner gets 54%, loser 46%, diff=8%. 0.7125N×0.08=0.057N=2100. N=36842. Still not clean. Try: 56% vs 44%, diff 12%. 0.7125N×0.12=0.0855N=2100. N≈24561. Not clean either. Let me change: 80% turnout, 5% invalid, 60% vs 40% valid. Valid = 0.76N. Diff = 0.20×0.76N = 0.152N = 2100. N ≈ 13816. Not clean. OK let me use specific round numbers. Total voters = 30000. Cast = 75% = 22500. Valid = 95% = 21375. Winner = 55% = 11756.25. Not integer. Let me adjust: 20000 voters. Cast=15000. Valid=14250. 55%=7837.5. Not clean. Try 40000: cast=30000, valid=28500, 55%=15675, 45%=12825, diff=2850. So if diff=2850, N=40000. Let me use diff=2850.',
    text: 'In an election, 75% of voters cast their vote and 5% of votes were invalid. The winner got 55% of valid votes and won by 2850 votes. Find total registered voters.',
    options: ['40000', '35000', '38000', '42000'], correct: 0,
    explanation: 'Let N = total voters. Cast = 0.75N. Valid = 0.95 × 0.75N = 0.7125N. Winner margin = (55%-45%) of valid = 10% of 0.7125N = 0.07125N = 2850. N = 2850/0.07125 = 40000.', estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-quant-043', subject: 'aptitude', topic: 'partnership',
    subtopic: 'Time-Weighted Investment', difficulty: 'advanced',
    text: 'A starts a business with Rs. 40000. After 3 months B joins with Rs. 60000. After 6 months from start, C joins with Rs. 80000. At the end of the year, the total profit is Rs. 37500. Find C\'s share.',
    options: ['Rs. 12000', 'Rs. 10000', 'Rs. 15000', 'Rs. 8000'], correct: 0,
    explanation: 'A invests 40000 for 12 months = 480000. B invests 60000 for 9 months = 540000. C invests 80000 for 6 months = 480000. Ratio = 480:540:480 = 8:9:8. C\'s share = 8/25 × 37500 = Rs. 12000.', estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-044', subject: 'aptitude', topic: 'approximation-simplification',
    subtopic: 'Large Expression Approximation', difficulty: 'advanced',
    text: 'What is the approximate value of √(3968.009) + √(624.998)?',
    options: ['88', '86', '90', '84'], correct: 0,
    explanation: '√3968 ≈ √3969 = 63 (since 63²=3969). √625 = 25. Sum ≈ 63 + 25 = 88.', estimatedSeconds: 45
  }),
  createMCQ({
    uid: 'tcs-prime-quant-045', subject: 'aptitude', topic: 'speed-distance',
    subtopic: 'Relative Speed Same Direction Overtaking', difficulty: 'advanced',
    text: 'A train 150m long passes a man walking at 6 km/h in the same direction in 15 seconds. Find the speed of the train.',
    options: ['42 km/h', '36 km/h', '54 km/h', '48 km/h'], correct: 0,
    explanation: 'Relative speed = 150/15 = 10 m/s = 36 km/h (same direction). Man speed = 6 km/h. Train speed = 36 + 6 = 42 km/h.', estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-quant-046', subject: 'aptitude', topic: 'interest',
    subtopic: 'Effective Rate with Half-Yearly Compounding', difficulty: 'advanced',
    text: 'Find the effective annual rate if the nominal rate is 10% compounded half-yearly.',
    options: ['10.25%', '10%', '10.5%', '11%'], correct: 0,
    explanation: 'Half-yearly rate = 10/2 = 5%. Effective rate = (1+0.05)² - 1 = 1.1025 - 1 = 0.1025 = 10.25%.', estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-quant-047', subject: 'aptitude', topic: 'time-work',
    subtopic: 'Man-Days Concept', difficulty: 'advanced',
    text: '12 men can complete a work in 18 days. After 6 days, 4 more men join. In how many more days will the remaining work be completed?',
    options: ['9 days', '10 days', '8 days', '12 days'], correct: 0,
    explanation: 'Total work = 12 × 18 = 216 man-days. Work done in 6 days = 12 × 6 = 72. Remaining = 144. Now 16 men work. Days = 144/16 = 9 days.', estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-048', subject: 'aptitude', topic: 'probability',
    subtopic: 'At Least One Event', difficulty: 'advanced',
    text: 'A bag contains 5 red and 3 blue balls. If 3 balls are drawn at random, what is the probability that at least one is blue?',
    options: ['23/28', '5/28', '15/28', '13/28'], correct: 0,
    explanation: 'P(at least 1 blue) = 1 - P(all red) = 1 - C(5,3)/C(8,3) = 1 - 10/56 = 1 - 5/28 = 23/28.', estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-049', subject: 'aptitude', topic: 'permutations-combinations',
    subtopic: 'Word Arrangement with Repeated Letters', difficulty: 'advanced',
    text: 'How many distinct arrangements can be made using all the letters of the word MISSISSIPPI?',
    options: ['34650', '39916800', '69300', '11550'], correct: 0,
    explanation: 'MISSISSIPPI: M=1, I=4, S=4, P=2. Total = 11 letters. Arrangements = 11!/(4!×4!×2!) = 39916800/(24×24×2) = 39916800/1152 = 34650.', estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-050', subject: 'aptitude', topic: 'algebra',
    subtopic: 'Quadratic Roots Relation', difficulty: 'advanced',
    text: 'If α and β are roots of x² - 5x + 6 = 0, find the value of α³ + β³.',
    options: ['35', '63', '27', '45'], correct: 0,
    explanation: 'Sum = α+β = 5, Product = αβ = 6. α³+β³ = (α+β)³ - 3αβ(α+β) = 125 - 3×6×5 = 125 - 90 = 35.', estimatedSeconds: 60
  }),
];

module.exports = questions;
