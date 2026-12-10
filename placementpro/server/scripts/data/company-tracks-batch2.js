const { createMCQ } = require('../builder-utils');

const questions = [
  // ── TCS Digital Track (Intermediate / Hard DSA, Aptitude, Advanced Technical) ──
  createMCQ({
    uid: 'tcs-digi-apt-003',
    companies: ['tcs'],
    targetRoles: ['tcs_digital'],
    subject: 'aptitude',
    topic: 'permutations-combinations',
    subtopic: 'Grid Paths with Obstacles',
    difficulty: 'hard',
    text: 'A robot is situated at top-left corner (0,0) of a 4x4 grid and can only move Right or Down. How many unique paths can it take to reach the bottom-right corner (3,3) without passing through the blocked cell at (1,1)?',
    options: ['14', '20', '12', '16'],
    correct: 0,
    explanation: 'Total paths in 4x4 grid from (0,0) to (3,3) without obstacles: needs 3 Down and 3 Right = 6!/(3!×3!) = 20.\nPaths passing through (1,1):\n- From (0,0) to (1,1): 1 Down, 1 Right = 2!/(1!×1!) = 2 paths.\n- From (1,1) to (3,3): 2 Down, 2 Right = 4!/(2!×2!) = 6 paths.\n- Paths through (1,1) = 2 × 6 = 12.\nNon-blocked paths = 20 - 12 = 14.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-digi-cs-003',
    companies: ['tcs'],
    targetRoles: ['tcs_digital'],
    subject: 'cs',
    topic: 'algorithms',
    subtopic: 'Dynamic Programming vs Greedy Choice',
    difficulty: 'hard',
    text: 'For the 0/1 Knapsack problem with N items and maximum weight W, why does a standard greedy approach by value-to-weight ratio fail to guarantee the optimal solution, whereas it guarantees optimality for Fractional Knapsack?',
    options: [
      'In 0/1 Knapsack, items cannot be broken, so greedy choice may leave empty unfillable capacity that could have been filled by a more valuable combination of smaller items.',
      'Greedy algorithms only work on tree-like graphs, not numerical values.',
      '0/1 Knapsack lacks optimal substructure.',
      'The value-to-weight ratio is non-linear in discrete problems.'
    ],
    correct: 0,
    explanation: 'Concept: Greedy choice property.\nIn Fractional Knapsack, you can take arbitrary fractions of items, so greedy ratio selection fills 100% of the knapsack capacity with maximum density value.\nIn 0/1 Knapsack, leaving behind empty weight space that cannot fit whole items causes the greedy solution to fall behind dynamic programming.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-digi-rea-003',
    companies: ['tcs'],
    targetRoles: ['tcs_digital'],
    subject: 'reasoning',
    topic: 'puzzles',
    subtopic: 'Binary Logic Truth-Tellers and Liars',
    difficulty: 'hard',
    text: 'On an island, inhabitants are either Knights (who always tell the truth) or Knaves (who always lie). A says: "At least one of us is a Knave." What are A and B?',
    options: [
      'A is a Knight and B is a Knave',
      'Both are Knaves',
      'Both are Knights',
      'A is a Knave and B is a Knight'
    ],
    correct: 0,
    explanation: 'Logical deduction:\nCase 1: Suppose A is a Knave (liar). Then A\'s statement "At least one of us is a Knave" must be FALSE. If it is false, neither of them is a Knave, meaning both are Knights. But that contradicts our assumption that A is a Knave!\nCase 2: Therefore, A must be a Knight (truth-teller). Since A is a Knight, A\'s statement is TRUE: "At least one of us is a Knave." Since A is a Knight, B must be the Knave.\nConclusion: A is a Knight and B is a Knave.',
    estimatedSeconds: 75
  }),

  // ── TCS Ninja Track (Foundational / Easy-Medium) ──
  createMCQ({
    uid: 'tcs-ninja-apt-003',
    companies: ['tcs'],
    targetRoles: ['tcs_ninja'],
    subject: 'aptitude',
    topic: 'profit-loss',
    subtopic: 'Successive Discounts',
    difficulty: 'easy',
    text: 'A merchant offers two successive discounts of 20% and 10% on an article marked at Rs. 1000. What is the final selling price?',
    options: ['Rs. 720', 'Rs. 700', 'Rs. 750', 'Rs. 680'],
    correct: 0,
    explanation: 'Step 1: First discount of 20% on 1000 = 1000 - 200 = Rs. 800.\nStep 2: Second discount of 10% on 800 = 800 - 80 = Rs. 720.\nShortcut: Equivalent discount = 20 + 10 - (20×10)/100 = 28%. Final SP = 1000 × (100 - 28)% = Rs. 720.',
    estimatedSeconds: 45
  }),
  createMCQ({
    uid: 'tcs-ninja-cs-003',
    companies: ['tcs'],
    targetRoles: ['tcs_ninja'],
    subject: 'cs',
    topic: 'java-basics',
    subtopic: 'String Immutability and String Pool',
    difficulty: 'easy',
    text: 'In Java, what is the output of the following comparison?\n\n```java\nString s1 = "Hello";\nString s2 = new String("Hello");\nSystem.out.println((s1 == s2) + " " + s1.equals(s2));\n```',
    options: ['false true', 'true true', 'false false', 'true false'],
    correct: 0,
    explanation: 'In Java:\n- `==` checks reference equality (memory address). `s1` refers to the String Constant Pool object, while `s2` refers to a newly allocated heap object, so `s1 == s2` is false.\n- `equals()` compares character sequence contents. Both contain "Hello", so `s1.equals(s2)` is true.\nOutput: false true.',
    estimatedSeconds: 40
  }),
  createMCQ({
    uid: 'tcs-ninja-eng-003',
    companies: ['tcs'],
    targetRoles: ['tcs_ninja'],
    subject: 'english',
    topic: 'articles',
    subtopic: 'Vowel Sound vs Letter',
    difficulty: 'easy',
    text: 'Choose the correct article for the blank: "She has been working as ________ European union policy consultant for over ________ year."',
    options: ['a, a', 'an, an', 'an, a', 'a, an'],
    correct: 0,
    explanation: 'Phonetic rule: Articles "a" and "an" are chosen based on pronunciation, not spelling.\n- "European" starts with a consonant \'Y\' sound (/jʊərəˈpiːən/), requiring "a".\n- "year" starts with a consonant \'Y\' glide (/jɪər/), requiring "a".\nThus, the correct pair is "a, a".',
    estimatedSeconds: 35
  }),

  // ── Infosys Track (Specialist Programmer & Systems Engineer) ──
  createMCQ({
    uid: 'infy-cs-003',
    companies: ['infosys'],
    targetRoles: ['infosys_sp'],
    subject: 'cs',
    topic: 'data-structures',
    subtopic: 'Disjoint Set Union (DSU) with Path Compression',
    difficulty: 'advanced',
    text: 'When implementing a Disjoint Set Union (DSU / Union-Find) structure with both union-by-rank and path compression heuristics, what is the amortized time complexity per operation for M operations on N elements?',
    options: [
      'O(α(N)), where α is the inverse Ackermann function, effectively constant (<= 4) for all practical values.',
      'O(log N)',
      'O(N log N)',
      'O(1) strict worst-case'
    ],
    correct: 0,
    explanation: 'Concept: Inverse Ackermann Function in DSU.\nTarjan (1975) proved that combining path compression (flattening tree pointers during find) with union-by-rank (attaching shorter tree under taller root) achieves an amortized bound of O(M × α(N)) for M operations on N elements.\nThe inverse Ackermann function α(N) grows so unimaginably slowly that α(10^80) < 5 (greater than the number of atoms in the observable universe).',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'infy-apt-003',
    companies: ['infosys'],
    targetRoles: ['infosys_se'],
    subject: 'aptitude',
    topic: 'time-work',
    subtopic: 'Man-Hours and Efficiency',
    difficulty: 'medium',
    text: 'If 15 programmers can write 45 modules in 12 days working 8 hours a day, how many days will 10 programmers take to write 60 modules working 9 hours a day?',
    options: ['21.33 days', '24 days', '18 days', '16 days'],
    correct: 0,
    explanation: 'Using the work formula: (M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2.\n(15 × 12 × 8) / 45 = (10 × D2 × 9) / 60.\nLeft side: (1440) / 45 = 32.\nRight side: (90 × D2) / 60 = 1.5 × D2.\n32 = 1.5 × D2  =>  D2 = 32 / 1.5 = 64/3 ≈ 21.33 days.',
    estimatedSeconds: 70
  }),

  // ── Capgemini Track (Exceller & Analyst) ──
  createMCQ({
    uid: 'capg-cs-003',
    companies: ['capgemini'],
    targetRoles: ['capgemini_exceller'],
    subject: 'cs',
    topic: 'c-programming',
    subtopic: 'Bitwise Operators and Masking',
    difficulty: 'hard',
    text: 'What does the C expression `(n & (n - 1)) == 0 && n > 0` evaluate to?',
    options: [
      'Returns 1 (true) if and only if n is a positive power of 2.',
      'Returns 1 if n is an odd number.',
      'Computes the greatest common divisor of n and n-1.',
      'Checks whether n has an even number of set bits.'
    ],
    correct: 0,
    explanation: 'Bitwise trick: `n & (n - 1)` clears the lowest set bit of n.\nIf n is a power of 2 (e.g. 8 = 1000 in binary), it has exactly one set bit. Clearing it produces 0.\nFor any non-power of 2 (e.g. 6 = 110 in binary), 6 & 5 = 110 & 101 = 100 != 0.\nCombined with `n > 0` (to exclude 0), this condition accurately checks whether n is an exact power of 2.',
    estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'capg-rea-003',
    companies: ['capgemini'],
    targetRoles: ['capgemini_analyst'],
    subject: 'reasoning',
    topic: 'coding-decoding',
    subtopic: 'Matrix Pattern and Letter Substitution',
    difficulty: 'medium',
    text: 'In a certain code, SYSTEM is written as SYSMET, and NEARER is written as AENRER. How is FRACTION written in that code?',
    options: ['CARFNOIT', 'CARFTION', 'ARFCNOIT', 'FRACNOIT'],
    correct: 0,
    explanation: 'Rule pattern: Divide the word into two equal halves and reverse each half.\n- SYSTEM (6 letters): SYS | TEM -> reversed: SYS | MET -> SYSMET.\n- NEARER (6 letters): NEA | RER -> reversed: AEN | RER -> AENRER.\n- FRACTION (8 letters): FRAC | TION -> reversed: CARF | NOIT -> CARFNOIT.',
    estimatedSeconds: 55
  }),

  // ── Accenture Track (ASE & FSE) ──
  createMCQ({
    uid: 'acc-cs-003',
    companies: ['accenture'],
    targetRoles: ['accenture_ase'],
    subject: 'cs',
    topic: 'dbms',
    subtopic: 'SQL Joins and NULL Handling',
    difficulty: 'medium',
    text: 'Table A has 4 rows with IDs: (1, 1, 2, NULL). Table B has 3 rows with IDs: (1, 2, NULL). How many rows will the query `SELECT * FROM A INNER JOIN B ON A.id = B.id` return?',
    options: ['3', '4', '5', '2'],
    correct: 0,
    explanation: 'Understanding SQL INNER JOIN with duplicates and NULLs:\n- ID 1 in A appears 2 times; ID 1 in B appears 1 time -> 2 × 1 = 2 rows.\n- ID 2 in A appears 1 time; ID 2 in B appears 1 time -> 1 × 1 = 1 row.\n- In SQL three-valued logic, `NULL = NULL` evaluates to UNKNOWN, not TRUE. Therefore, NULL rows never match in an equality join.\nTotal matched rows = 2 + 1 = 3.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'acc-apt-003',
    companies: ['accenture'],
    targetRoles: ['accenture_ase'],
    subject: 'aptitude',
    topic: 'speed-distance',
    subtopic: 'Circular Track Overlap',
    difficulty: 'hard',
    text: 'Two cyclists A and B start simultaneously from the same point on a 720m circular track in opposite directions at 9 m/s and 6 m/s. How many seconds elapse before they meet for the first time, and after how many total seconds do they meet at the starting point?',
    options: ['48 seconds; 240 seconds', '40 seconds; 120 seconds', '48 seconds; 180 seconds', '36 seconds; 240 seconds'],
    correct: 0,
    explanation: '1. First meeting anywhere on track (opposite direction):\nRelative speed = 9 + 6 = 15 m/s.\nTime = 720 / 15 = 48 seconds.\n2. Meeting at the starting point:\nTime for A to complete 1 lap = 720 / 9 = 80 s.\nTime for B to complete 1 lap = 720 / 6 = 120 s.\nLCM(80, 120) = 240 seconds.\nAnswer: 48 seconds and 240 seconds.',
    estimatedSeconds: 70
  }),

  // ── Wipro Track (Turbo & Elite NLTH) ──
  createMCQ({
    uid: 'wipro-cs-003',
    companies: ['wipro'],
    targetRoles: ['wipro_turbo'],
    subject: 'cs',
    topic: 'oop',
    subtopic: 'Diamond Problem and Default Interface Methods',
    difficulty: 'medium',
    text: 'How does Java 8 resolve the Diamond Problem when a class implements two interfaces that both provide a default method with the exact same signature?',
    options: [
      'The implementing class fails to compile unless it explicitly overrides the conflicting method and specifies which interface implementation to invoke (e.g. InterfaceA.super.method()).',
      'Java automatically picks the interface that was listed first in the \'implements\' clause.',
      'The JVM randomly chooses one implementation at class loading time.',
      'Both methods execute concurrently using virtual threads.'
    ],
    correct: 0,
    explanation: 'Java 8 multiple inheritance of behavior:\nWhen two interfaces define default methods with identical signatures, Java requires the implementing class to resolve the ambiguity manually by overriding the method.\nInside the override, the developer can provide new logic or delegate explicitly via `InterfaceA.super.methodName()`. Failing to override causes a compilation error.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'wipro-apt-003',
    companies: ['wipro'],
    targetRoles: ['wipro_nlth'],
    subject: 'aptitude',
    topic: 'ages',
    subtopic: 'Father and Son Age Problem',
    difficulty: 'easy',
    text: 'A father is 4 times as old as his son. In 20 years, he will be twice as old as his son. What is the present age of the father?',
    options: ['40 years', '36 years', '48 years', '32 years'],
    correct: 0,
    explanation: 'Let son\'s present age = s. Father\'s present age = 4s.\nIn 20 years: (4s + 20) = 2(s + 20).\n4s + 20 = 2s + 40  =>  2s = 20  =>  s = 10.\nFather\'s present age = 4 × 10 = 40 years.\nCheck: In 20 years, son is 30, father is 60 (exactly double).',
    estimatedSeconds: 45
  }),

  // ── Cognizant Track (GenC & GenC Elevate) ──
  createMCQ({
    uid: 'cog-cs-003',
    companies: ['cognizant'],
    targetRoles: ['cognizant_elevate'],
    subject: 'cs',
    topic: 'data-structures',
    subtopic: 'Stack Monotonic Pattern',
    difficulty: 'hard',
    text: 'In the Next Greater Element (NGE) algorithm using a monotonic stack on an array of size N, what is the total number of stack push and pop operations performed across the entire algorithm execution?',
    options: [
      'At most 2N operations (each element pushed at most once and popped at most once), resulting in O(N) overall time complexity.',
      'O(N²) operations in the worst-case of descending arrays.',
      'O(N log N) operations.',
      'O(1) operations.'
    ],
    correct: 0,
    explanation: 'Concept: Monotonic stack amortized efficiency.\nAlthough a nested while-loop pops elements from the stack, every array element is pushed onto the stack exactly once and popped at most once throughout the entire run.\nTotal pushes = N; total pops <= N.\nTherefore, the total operations <= 2N, guaranteeing strictly O(N) linear time complexity.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'cog-rea-003',
    companies: ['cognizant'],
    targetRoles: ['cognizant_genc'],
    subject: 'reasoning',
    topic: 'syllogisms',
    subtopic: 'Complementary Pairs Either-Or',
    difficulty: 'medium',
    text: 'Statements: Some phones are laptops. No laptop is a tablet.\nConclusions:\nI. Some phones are tablets.\nII. No phone is a tablet.\n\nWhich option correctly describes the relationship between the conclusions?',
    options: [
      'Either I or II follows',
      'Neither I nor II follows',
      'Only I follows',
      'Only II follows'
    ],
    correct: 0,
    explanation: 'Concept: Either-Or complementary pair in syllogisms.\nConditions for Either-Or:\n1. Both conclusions share the exact same subject and predicate ("phones" and "tablets").\n2. Both individual conclusions are uncertain / false on their own.\n3. They form a complementary pair: "Some" (particular affirmative, I) and "No" (universal negative, E).\nSince two disjoint sets cannot be both partially intersecting and completely disjoint at the same time, exactly one of them must hold true in any valid Venn interpretation.\nTherefore, Either I or II follows.',
    estimatedSeconds: 65
  })
];

module.exports = questions;
