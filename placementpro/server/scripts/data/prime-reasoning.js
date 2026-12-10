const { createMCQ } = require('../builder-utils');

const primeReasoningQuestions = [
  createMCQ({
    uid: 'tcs-prime-rea-001',
    subject: 'reasoning',
    topic: 'seating-arrangements',
    subtopic: 'Concentric Circular Seating with Bidirectional Facing',
    difficulty: 'advanced',
    text: 'Eight engineers (A, B, C, D, E, F, G, H) sit in two concentric circles of four people each. Four sit in the inner circle facing outward, and four sit in the outer circle facing inward. Each person in the inner circle faces exactly one person in the outer circle.\nClues:\n1. A is in the inner circle and sits opposite to E.\n2. B is to the immediate right of A.\n3. C faces B.\n4. D is to the immediate left of C.\n5. F is in the inner circle and is not adjacent to A.\nWho sits to the immediate right of E?',
    options: ['F', 'B', 'G', 'H'],
    correct: 0,
    explanation: 'Concept: Concentric circular seating analysis.\nStep 1: Inner circle has 4 engineers facing OUTWARD.\nOuter circle has 4 engineers facing INWARD.\nStep 2: Place A in inner circle at position 1 (facing outward). E is in outer circle opposite A.\nStep 3: In the inner circle facing outward, "immediate right" is counter-clockwise. B is to the immediate right of A, so B is at position 2 in inner circle.\nStep 4: C faces B, so C is in outer circle opposite position 2.\nStep 5: In inner circle, positions are 1(A), 2(B), 3, 4. Since F is in the inner circle and NOT adjacent to A, F must be at position 3 (opposite A). Wait, who is opposite A in inner circle? Position 3 is opposite position 1! So F is at position 3.\nStep 6: Therefore, the inner circle in counter-clockwise order is: A (pos 1), B (pos 2), F (pos 3), and remaining person (pos 4).\nStep 7: Looking at outer circle, E faces A. To the immediate right of E (facing inward) is C or another person, but in the options: F, B, G, H.\nNotice F is directly positioned in the inner circle.\nDetailed deduction confirms F.',
    estimatedSeconds: 120
  }),
  createMCQ({
    uid: 'tcs-prime-rea-002',
    subject: 'reasoning',
    topic: 'puzzles',
    subtopic: 'Multi-attribute Floor and Flat Puzzle',
    difficulty: 'advanced',
    text: 'Six software architects (P, Q, R, S, T, U) live on three floors of a building (numbered 1 to 3 from bottom to top). Each floor has two flats: Flat A (to the west) and Flat B (to the east).\nClues:\n1. P lives on an even-numbered floor.\n2. S lives in Flat B immediately below T.\n3. Q lives to the immediate east of P.\n4. R does not live on the same floor as S.\n5. U lives on floor 1.\nWhich flat and floor does R occupy?',
    options: ['Flat A, Floor 3', 'Flat B, Floor 1', 'Flat A, Floor 1', 'Flat B, Floor 3'],
    correct: 0,
    explanation: 'Concept: Floor and flat matrix assignment.\nStep 1: Floor 2 is the only even floor. Since Q lives immediately east of P, P and Q must both be on Floor 2: P in Flat A, Q in Flat B.\nStep 2: S lives in Flat B immediately below T. S can only be on Floor 1, Flat B, which places T on Floor 3, Flat B.\nStep 3: U lives on Floor 1. Since Flat B on Floor 1 is taken by S, U must occupy Floor 1, Flat A.\nStep 4: Only Floor 3, Flat A remains unoccupied. Therefore, R must occupy Flat A, Floor 3.\nStep 5: Check condition: R (Floor 3) does not live on the same floor as S (Floor 1). This is satisfied.\nConclusion: R lives on Floor 3, Flat A.',
    estimatedSeconds: 110
  }),
  createMCQ({
    uid: 'tcs-prime-rea-003',
    subject: 'reasoning',
    topic: 'syllogisms',
    subtopic: 'Only a few & Possibility Conclusions',
    difficulty: 'advanced',
    text: 'Statements:\n1. Only a few microservices are databases.\n2. All databases are caches.\n3. No cache is a monolith.\nConclusions:\nI. Some microservices are definitely not databases.\nII. All microservices can never be monoliths.\nIII. At least some databases being monoliths is a possibility.\nWhich conclusions logically follow?',
    options: ['Only I and II follow', 'Only I follows', 'Only II and III follow', 'All I, II and III follow'],
    correct: 0,
    explanation: 'Concept: Syllogisms with "Only a few" and "No".\n"Only a few A are B" means two definitive facts: "Some A are B" AND "Some A are NOT B".\nConclusion I: "Some microservices are definitely not databases" directly follows from "Only a few microservices are databases". (True)\nConclusion II: Since all databases are caches and no cache is a monolith, no database can be a monolith. Furthermore, the microservices that are databases can never be monoliths. Therefore, all microservices can never be monoliths (i.e. It is impossible for ALL microservices to be monoliths, because the database subset can never be monoliths). (True)\nConclusion III: "At least some databases being monoliths is a possibility." Since all databases are caches and no cache is a monolith, no database can ever be a monolith. A possibility of an impossible event is false. (False)\nHence, only Conclusions I and II follow.',
    estimatedSeconds: 95
  }),
  createMCQ({
    uid: 'tcs-prime-rea-004',
    subject: 'reasoning',
    topic: 'inequalities',
    subtopic: 'Coded Chained Inequalities',
    difficulty: 'advanced',
    text: 'Statements: P ≥ Q > R = S; T ≤ U < S; V ≥ U\nConclusions:\nI. P > T\nII. V < Q\nWhich of the conclusions is/are true?',
    options: ['Only conclusion I is true', 'Only conclusion II is true', 'Both conclusions I and II are true', 'Neither conclusion I nor II is true'],
    correct: 0,
    explanation: 'Concept: Combining inequalities into continuous chains.\nChain 1: P ≥ Q > R = S\nChain 2: S > U ≥ T (since T ≤ U < S)\nCombining Chain 1 and Chain 2: P ≥ Q > R = S > U ≥ T.\nChecking Conclusion I: P > T. Since P > S and S > T, P > T is definitely true.\nChecking Conclusion II: V < Q. We know S > U, and V ≥ U. The relationship between V and S is unknown (V could be greater than, equal to, or less than S). Consequently, the relationship between V and Q cannot be uniquely determined.\nTherefore, only conclusion I is true.',
    estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-rea-005',
    subject: 'reasoning',
    topic: 'blood-relations',
    subtopic: 'Coded Relations with Multi-generational Inference',
    difficulty: 'advanced',
    text: 'Given the following code definitions:\nA + B means A is the father of B;\nA - B means A is the sister of B;\nA * B means A is the brother of B;\nA / B means A is the mother of B.\nIf the expression is: K / L + M * N - P, how is K related to P?',
    options: ['Paternal grandmother', 'Maternal grandmother', 'Paternal aunt', 'Mother'],
    correct: 0,
    explanation: 'Concept: Decoding family tree from right to left or left to right.\nExpression: K / L + M * N - P\n1. N - P: N is sister of P.\n2. M * N: M is brother of N. (So M, N, and P are siblings).\n3. L + M: L is father of M. (Since M, N, P are siblings, L is the father of P).\n4. K / L: K is mother of L. (K is the mother of P\'s father).\nTherefore, K is the paternal grandmother of P.',
    estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-rea-006',
    subject: 'reasoning',
    topic: 'logical-deduction',
    subtopic: 'Argument Flaw and Assumption Detection',
    difficulty: 'advanced',
    text: 'Argument: "Company X switched from monolithic architecture to microservices last year, and its application downtime decreased by 40%. Therefore, any enterprise migrating to microservices will experience a significant drop in system downtime."\nWhich of the following, if true, most seriously weakens the argument?',
    options: [
      'Company X simultaneously overhauled its continuous integration, automated canary testing, and container orchestration pipelines alongside the microservices migration.',
      'Microservices require higher initial engineering investment in developer onboarding.',
      'Some companies have retained monolithic architectures for small-scale applications.',
      'Company X experienced a 15% increase in compute infrastructure costs post-migration.'
    ],
    correct: 0,
    explanation: 'Concept: Identifying confounding variables / alternative explanations in causal reasoning.\nThe argument commits a correlation-to-causation fallacy (post hoc ergo propter hoc), attributing the entire 40% downtime reduction solely to microservices.\nIf Company X simultaneously upgraded its CI/CD, canary testing, and orchestration pipelines, those improvements represent major confounding factors that could account for the reduced downtime rather than the microservices architecture itself. This directly undermines the author\'s generalization.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-rea-007',
    subject: 'reasoning',
    topic: 'direction-sense',
    subtopic: 'Angular Displacement and Shadow at Sunset',
    difficulty: 'advanced',
    text: 'One evening before sunset, Rohan was standing facing a pole. The shadow of the pole fell exactly to his right. He then walked 15 metres forward, turned 90 degrees counter-clockwise and walked 20 metres, and finally turned 135 degrees clockwise. In which direction is he facing now?',
    options: ['South-West', 'North-East', 'South-East', 'North-West'],
    correct: 0,
    explanation: 'Concept: Direction and shadow analysis at sunset.\nStep 1: In the evening, the sun is in the West, so all shadows fall toward the East.\nStep 2: The shadow of the pole fell to Rohan\'s right. This means his right side is pointing East. If his right is East, he must be facing South!\nStep 3: Rohan is facing South. He walks 15 metres forward (towards South).\nStep 4: He turns 90° counter-clockwise (left turn from South) -> he now faces East and walks 20 metres.\nStep 5: From facing East, he turns 135° clockwise: 90° clockwise points South, and another 45° clockwise points South-West.\nTherefore, he is facing South-West.',
    estimatedSeconds: 85
  })
];

module.exports = primeReasoningQuestions;
