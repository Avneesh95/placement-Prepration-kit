const { createMCQ } = require('../builder-utils');

const questions = [
  createMCQ({
    uid: 'tcs-prime-quant-016', subject: 'aptitude', topic: 'percentages',
    subtopic: 'Successive Percentage Change', difficulty: 'advanced',
    text: 'The price of a laptop increases by 20%, then decreases by 15%, and then increases by 10%. What is the net percentage change in price?',
    options: ['12.2%', '15%', '11.2%', '13.5%'], correct: 0,
    explanation: 'Let original = 100. After +20%: 120. After -15%: 120×0.85=102. After +10%: 102×1.10=112.2. Net change = 12.2%. Shortcut: successive formula: 20+(-15)+(20)(-15)/100 = 2%. Then 2+10+(2)(10)/100 = 12.2%.', estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-quant-017', subject: 'aptitude', topic: 'profit-loss',
    subtopic: 'Two Articles Equal SP', difficulty: 'advanced',
    text: 'A man sells two laptops at Rs. 48000 each. On one he gains 20% and on the other he loses 20%. What is the overall gain or loss percentage?',
    options: ['4% loss', '2% loss', 'No profit no loss', '4% gain'], correct: 0,
    explanation: 'SP of each = 48000. CP₁ = 48000/1.20 = 40000. CP₂ = 48000/0.80 = 60000. Total CP = 100000, Total SP = 96000. Loss = 4000. Loss% = 4%. Shortcut: equal SP with x% profit and x% loss always gives x²/100 = 4% loss.', estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-018', subject: 'aptitude', topic: 'profit-loss',
    subtopic: 'Dishonest Dealer False Weight + Impurity', difficulty: 'advanced',
    text: 'A dishonest dealer sells goods at cost price but uses a weight of 840g instead of 1000g. He also mixes 20% free impurity. What is his actual profit percentage?',
    options: ['48.81%', '42.86%', '38.1%', '52.5%'], correct: 0,
    explanation: 'He gives 840g but 20% is impurity, so real goods = 840×0.8 = 672g. Customer pays for 1000g. Profit% = (1000-672)/672 × 100 = 328/672 × 100 ≈ 48.81%.', estimatedSeconds: 100
  }),
  createMCQ({
    uid: 'tcs-prime-quant-019', subject: 'aptitude', topic: 'ratio-proportion',
    subtopic: 'Chain Ratio with Changes', difficulty: 'advanced',
    text: 'A, B and C share profits in ratio 3:5:7. If A\'s share increases by 20%, B\'s decreases by 10%, and C\'s is unchanged, what is the new ratio?',
    options: ['36:45:70', '18:25:35', '12:15:7', '72:90:140'], correct: 0,
    explanation: 'Original: 3x, 5x, 7x. New: 3x×1.2=3.6x, 5x×0.9=4.5x, 7x. Ratio = 3.6:4.5:7. Multiply by 10: 36:45:70. GCD=1, simplest form.', estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-020', subject: 'aptitude', topic: 'averages',
    subtopic: 'Removal Effect on Average', difficulty: 'advanced',
    text: 'The average weight of 40 students is 50 kg. Five students with weights 45, 48, 52, 47, and 43 kg leave. What is the new average weight of the remaining 35 students (to 2 decimal places)?',
    options: ['50.43 kg', '49.57 kg', '51.29 kg', '50.00 kg'], correct: 0,
    explanation: 'Total = 40×50 = 2000 kg. Removed = 45+48+52+47+43 = 235 kg. Remaining = 1765 kg. New avg = 1765/35 = 50.43 kg. Average increased because those who left had avg 47 < class avg 50.', estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-quant-021', subject: 'aptitude', topic: 'time-work',
    subtopic: 'Alternate Day Working', difficulty: 'advanced',
    text: 'A can complete a job in 20 days, B in 30 days, C in 60 days. They work on alternate days: A on Day 1, B on Day 2, C on Day 3, and so on. On which day is the work completed?',
    options: ['Day 30', 'Day 33', 'Day 36', 'Day 27'], correct: 0,
    explanation: 'Total work = LCM(20,30,60) = 60 units. A=3/day, B=2/day, C=1/day. Per 3-day cycle: 3+2+1=6 units. 10 cycles = 30 days = 60 units exactly. Work finishes on Day 30.', estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-022', subject: 'aptitude', topic: 'pipes-cisterns',
    subtopic: 'Three Pipes Opened Then Closed', difficulty: 'advanced',
    text: 'Pipes A and B fill a tank in 12 and 15 hours. Drain C empties it in 20 hours. All three open together. After 4 hours C is closed. How much more time to fill the remaining tank?',
    options: ['4 hours', '3 hours', '5 hours', '6 hours'], correct: 0,
    explanation: 'Capacity = LCM(12,15,20) = 60. A=5, B=4, C=-3 units/hr. First 4 hrs: (5+4-3)×4 = 24 units. Remaining = 36. A+B rate = 9. Time = 36/9 = 4 hours.', estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-quant-023', subject: 'aptitude', topic: 'speed-distance',
    subtopic: 'Bird Between Two Trains', difficulty: 'advanced',
    text: 'Two trains start from stations 300 km apart towards each other at 60 km/h and 40 km/h. A bird at 80 km/h flies back and forth between them until they meet. Total distance by the bird?',
    options: ['240 km', '200 km', '300 km', '160 km'], correct: 0,
    explanation: 'Relative speed = 60+40 = 100 km/h. Time to meet = 300/100 = 3 hours. Bird flies at 80 km/h for 3 hours = 240 km. No need to track individual trips.', estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-024', subject: 'aptitude', topic: 'speed-distance',
    subtopic: 'Average Speed Three Equal Segments', difficulty: 'advanced',
    text: 'A person covers the first 1/3 distance at 20 km/h, next 1/3 at 30 km/h, last 1/3 at 60 km/h. What is the average speed?',
    options: ['30 km/h', '36.67 km/h', '33.33 km/h', '40 km/h'], correct: 0,
    explanation: 'Let total = 3d. Times: d/20 + d/30 + d/60 = d(3+2+1)/60 = d/10. Avg speed = 3d/(d/10) = 30 km/h. Formula: 3abc/(ab+bc+ca) = 3×20×30×60/3600 = 30.', estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-quant-025', subject: 'aptitude', topic: 'boats-streams',
    subtopic: 'Round Trip Time Comparison', difficulty: 'advanced',
    text: 'A boat takes 3 hours downstream and 5 hours upstream over the same distance. If stream speed is 4 km/h, find the one-way distance.',
    options: ['60 km', '48 km', '30 km', '40 km'], correct: 0,
    explanation: 'Let boat speed = b. Downstream = b+4, Upstream = b-4. Same distance: 3(b+4) = 5(b-4). 3b+12 = 5b-20. 2b = 32. b = 16. Distance = 3×(16+4) = 60 km.', estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-026', subject: 'aptitude', topic: 'interest',
    subtopic: 'CI-SI Difference 3 Years', difficulty: 'advanced',
    text: 'The difference between CI and SI on Rs. 10000 for 3 years at 10% per annum is:',
    options: ['Rs. 310', 'Rs. 331', 'Rs. 300', 'Rs. 210'], correct: 0,
    explanation: 'SI = 10000×10×3/100 = 3000. CI = 10000[(1.1)³-1] = 10000×0.331 = 3310. Diff = 310. Formula: P(R/100)²(3+R/100) = 10000×0.01×3.1 = 310.', estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-027', subject: 'aptitude', topic: 'number-series',
    subtopic: 'Multiplicative Pattern', difficulty: 'advanced',
    text: 'What comes next: 2, 3, 8, 27, 112, ?',
    options: ['565', '448', '560', '567'], correct: 0,
    explanation: 'Pattern: term × n + n. 2×1+1=3. 3×2+2=8. 8×3+3=27. 27×4+4=112. 112×5+5=565. Each term = prev × position + position.', estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-quant-028', subject: 'aptitude', topic: 'hcf-lcm',
    subtopic: 'Product Property', difficulty: 'advanced',
    text: 'LCM of two numbers is 360 and HCF is 12. If one number is 36, find the other.',
    options: ['120', '180', '72', '90'], correct: 0,
    explanation: 'a × b = HCF × LCM. 36 × b = 12 × 360 = 4320. b = 4320/36 = 120. Verify: HCF(36,120) = 12 ✓, LCM = 360 ✓.', estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-quant-029', subject: 'aptitude', topic: 'ages',
    subtopic: 'Ratio with Past Sum', difficulty: 'advanced',
    text: 'Present ages of A, B, C are in ratio 4:7:9. Eight years ago their sum was 56. Find C\'s present age.',
    options: ['36 years', '28 years', '32 years', '24 years'], correct: 0,
    explanation: 'Ages = 4x, 7x, 9x. Eight years ago: (4x-8)+(7x-8)+(9x-8) = 56. 20x-24 = 56. x = 4. C = 36.', estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-030', subject: 'aptitude', topic: 'permutations-combinations',
    subtopic: 'Circular Arrangement Constraint', difficulty: 'advanced',
    text: '8 people sit around a circular table. In how many ways can they sit if two particular persons must sit together?',
    options: ['1440', '720', '5040', '2880'], correct: 0,
    explanation: 'Bundle 2 persons as 1 unit → 7 entities in circle = 6! = 720. Internal arrangement = 2! = 2. Total = 720 × 2 = 1440.', estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-031', subject: 'aptitude', topic: 'probability',
    subtopic: 'Cards Without Replacement', difficulty: 'advanced',
    text: 'Two cards drawn without replacement from a 52-card deck. Probability both are aces?',
    options: ['1/221', '1/169', '1/13', '4/663'], correct: 0,
    explanation: 'P = (4/52)×(3/51) = 12/2652 = 1/221. Or C(4,2)/C(52,2) = 6/1326 = 1/221.', estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-032', subject: 'aptitude', topic: 'mixtures-alligation',
    subtopic: 'Repeated Dilution', difficulty: 'advanced',
    text: 'A container has 80 litres of milk. 8 litres removed and replaced with water, done 4 times total. How much milk remains?',
    options: ['52.49 litres', '58.32 litres', '51.2 litres', '54.6 litres'], correct: 0,
    explanation: 'Formula: Final = Init × (1 - removed/total)^n = 80 × (1-8/80)^4 = 80 × (0.9)^4 = 80 × 0.6561 = 52.488 ≈ 52.49 litres.', estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-quant-033', subject: 'aptitude', topic: 'algebra',
    subtopic: 'Symmetric Functions', difficulty: 'advanced',
    text: 'If x + 1/x = 5, find x⁴ + 1/x⁴.',
    options: ['527', '529', '623', '621'], correct: 0,
    explanation: 'x+1/x=5. Square: x²+1/x²+2=25 → x²+1/x²=23. Square again: x⁴+1/x⁴+2=529 → x⁴+1/x⁴=527.', estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-034', subject: 'aptitude', topic: 'trains',
    subtopic: 'Opposite Direction Crossing', difficulty: 'advanced',
    text: 'Trains of 200m and 300m run in opposite directions at 54 km/h and 72 km/h. Time to cross each other?',
    options: ['14.28 sec', '12 sec', '16 sec', '10 sec'], correct: 0,
    explanation: 'Total distance = 500m. Relative speed = 126 km/h = 35 m/s. Time = 500/35 = 100/7 ≈ 14.28 seconds.', estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-quant-035', subject: 'aptitude', topic: 'progressions',
    subtopic: 'Sum of AP with Conditions', difficulty: 'advanced',
    text: 'The sum of first 15 terms of an AP is 600. If the common difference is 5, find the first term.',
    options: ['5', '10', '15', '20'], correct: 0,
    explanation: 'S₁₅ = 15/2 × [2a + 14d] = 600. 15/2 × [2a + 70] = 600. 2a + 70 = 80. 2a = 10. a = 5. Verify: S = 15/2 × (10+70) = 15/2 × 80 = 600 ✓.', estimatedSeconds: 60
  }),
];

module.exports = questions;
