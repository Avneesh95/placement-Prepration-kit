const { createMCQ } = require('../builder-utils');

const companyTrackQuestions = [
  // TCS DIGITAL
  createMCQ({
    uid: 'tcs-digi-quant-001',
    companies: ['tcs'],
    targetRoles: ['tcs_digital'],
    subject: 'aptitude',
    topic: 'number-series',
    subtopic: 'Two-tier Alternating Difference Series',
    difficulty: 'hard',
    text: 'Find the next term in the series: 7, 13, 27, 53, 97, 167, ?',
    options: ['271', '269', '283', '255'],
    correct: 0,
    explanation: 'Concept: Second differences of a sequence.\nSeries: 7, 13, 27, 53, 97, 167\nFirst differences:\n13 - 7 = 6\n27 - 13 = 14\n53 - 27 = 26\n97 - 53 = 44\n167 - 97 = 70\nSecond differences:\n14 - 6 = 8\n26 - 14 = 12\n44 - 26 = 18\n70 - 44 = 26\nThird differences:\n12 - 8 = 4\n18 - 12 = 6\n26 - 18 = 8\nNext third difference is 10.\nNext second difference = 26 + 10 = 36.\nNext first difference = 70 + 36 = 104.\nNext term = 167 + 104 = 271.\nShortcut: 7 + sum of differences yields 271.',
    estimatedSeconds: 85
  }),
  createMCQ({
    uid: 'tcs-digi-tech-001',
    companies: ['tcs'],
    targetRoles: ['tcs_digital'],
    subject: 'cs',
    topic: 'algorithms',
    subtopic: 'Greedy vs Dynamic Programming Activity Selection',
    difficulty: 'hard',
    text: 'Why does the Greedy choice strategy (selecting activities sorted by finish time) yield an optimal solution for the Activity Selection Problem with identical weights, but fails if each activity has an arbitrary associated profit?',
    options: [
      'Sorting by finish time maximizes the remaining time for subsequent non-overlapping activities, satisfying the greedy-choice property; variable profits violate the optimal substructure of local greedy choices and require dynamic programming.',
      'Greedy choice property requires exponential time when profits are non-uniform.',
      'Dynamic programming cannot solve the unweighted Activity Selection problem.',
      'Finish times in weighted intervals cannot be sorted in polynomial time.'
    ],
    correct: 0,
    explanation: 'Concept: Greedy choice property and Weighted Interval Scheduling.\nIn unweighted activity selection, choosing the earliest ending activity leaves maximum available time for future choices (matroid / exchange property).\nWhen activities have arbitrary weights (profits), a single high-profit activity may conflict with multiple short activities that finish early, making the local earliest-finish choice sub-optimal. The Weighted Interval Scheduling problem requires DP with binary search (O(N log N)).',
    estimatedSeconds: 75
  }),

  // TCS NINJA
  createMCQ({
    uid: 'tcs-ninja-quant-001',
    companies: ['tcs'],
    targetRoles: ['tcs_ninja'],
    subject: 'aptitude',
    topic: 'percentages',
    subtopic: 'Basic Price and Consumption Inversion',
    difficulty: 'easy',
    text: 'If the price of petrol increases by 25%, by what percentage must a car owner reduce petrol consumption so that the overall expenditure remains unchanged?',
    options: ['20%', '25%', '16.67%', '15%'],
    correct: 0,
    explanation: 'Concept: Invariant product rule (Price × Consumption = Expenditure).\nLet original Price = 100, Consumption = 100, Expenditure = 10,000.\nNew Price = 125.\nNew Consumption = 10,000 / 125 = 80.\nPercentage reduction = (100 - 80) / 100 × 100% = 20%.\nShortcut: R / (100 + R) × 100% = 25 / 125 × 100% = 1/5 × 100% = 20%.',
    estimatedSeconds: 45
  }),
  createMCQ({
    uid: 'tcs-ninja-rea-001',
    companies: ['tcs'],
    targetRoles: ['tcs_ninja'],
    subject: 'reasoning',
    topic: 'coding-decoding',
    subtopic: 'Letter Shift by Constant Offset',
    difficulty: 'easy',
    text: 'In a certain code language, "SYSTEM" is coded as "TZTUFN". How will "MEMORY" be coded in that same language?',
    options: ['NFNPSZ', 'NFNPQZ', 'NEMPPS', 'NFNPTZ'],
    correct: 0,
    explanation: 'Concept: Constant positional shift (+1).\nS (+1) -> T\nY (+1) -> Z\nS (+1) -> T\nT (+1) -> U\nE (+1) -> F\nM (+1) -> N\nApplying +1 to MEMORY:\nM (+1) -> N\nE (+1) -> F\nM (+1) -> N\nO (+1) -> P\nR (+1) -> S\nY (+1) -> Z\nCode: NFNPSZ.',
    estimatedSeconds: 40
  }),

  // INFOSYS (Specialist Programmer & Systems Engineer)
  createMCQ({
    uid: 'infy-sp-cs-001',
    companies: ['infosys'],
    targetRoles: ['infosys_sp'],
    subject: 'cs',
    topic: 'data-structures',
    subtopic: 'Disjoint Set Union (Union-Find) with Rank and Path Compression',
    difficulty: 'advanced',
    text: 'What is the amortized time complexity per operation for M union/find operations on N elements when implementing Disjoint Set Union (DSU) with both Path Compression and Union by Rank?',
    options: ['O(α(N)), where α is the inverse Ackermann function', 'O(log N)', 'O(1) strictly', 'O(log* N)'],
    correct: 0,
    explanation: 'Concept: Tarjan\'s bound for DSU.\nUsing both path compression and union by rank guarantees that a sequence of M operations on N elements takes O(M × α(N)) time.\nThe amortized complexity per operation is O(α(N)), where α(N) is the inverse Ackermann function, which grows so slowly that α(N) ≤ 4 for all practical values of N up to the number of atoms in the universe.',
    estimatedSeconds: 65
  }),
  createMCQ({
    uid: 'infy-se-quant-001',
    companies: ['infosys'],
    targetRoles: ['infosys_se'],
    subject: 'aptitude',
    topic: 'clocks-calendars',
    subtopic: 'Angle Between Clock Hands',
    difficulty: 'medium',
    text: 'What is the exact acute angle between the hour hand and the minute hand of a clock at 3:40?',
    options: ['130°', '120°', '140°', '135°'],
    correct: 0,
    explanation: 'Concept: Angular position formula: Angle = |30H - 5.5M|\nHere H = 3, M = 40.\nStep 1: 30 × 3 = 90°.\nStep 2: 5.5 × 40 = 220°.\nStep 3: |90 - 220| = |-130| = 130°.\nAcute angle is 130°.',
    estimatedSeconds: 50
  }),

  // CAPGEMINI EXCELLER
  createMCQ({
    uid: 'capg-exc-tech-001',
    companies: ['capgemini'],
    targetRoles: ['capgemini_exceller'],
    subject: 'cs',
    topic: 'java-basics',
    subtopic: 'String Immobility and String Pool',
    difficulty: 'medium',
    text: 'Consider the following Java code:\nString s1 = "Placement";\nString s2 = new String("Placement");\nString s3 = s2.intern();\nSystem.out.println((s1 == s2) + " " + (s1 == s3));\nWhat will be printed?',
    options: ['false true', 'true true', 'false false', 'true false'],
    correct: 0,
    explanation: 'Concept: Java String Pool and intern() method.\n1. `s1` is a string literal placed in the String Constant Pool.\n2. `s2` is created using `new String(...)`, creating a new distinct object on the heap outside the pool. Therefore `s1 == s2` is false (different references).\n3. `s2.intern()` searches the pool for a string with value "Placement" and returns the canonical pool reference, which is `s1`. Hence `s3` refers to `s1`.\n4. Therefore `s1 == s3` is true.\nOutput: `false true`.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'capg-exc-rea-001',
    companies: ['capgemini'],
    targetRoles: ['capgemini_exceller'],
    subject: 'reasoning',
    topic: 'non-verbal',
    subtopic: 'Rotational Symmetry & Grid Pattern',
    difficulty: 'medium',
    text: 'In a 3x3 symbol transformation puzzle, every figure is rotated 90 degrees clockwise and its internal shading is inverted at each consecutive horizontal step. If the first box contains an unshaded arrow pointing North, what does the third box in the same row contain?',
    options: ['An unshaded arrow pointing South', 'A shaded arrow pointing South', 'An unshaded arrow pointing East', 'A shaded arrow pointing West'],
    correct: 0,
    explanation: 'Concept: Multi-step geometric transformation.\nInitial: Unshaded arrow pointing North.\nStep 1 (Box 2): Rotated 90° clockwise -> points East; shading inverted -> Shaded arrow pointing East.\nStep 2 (Box 3): Rotated another 90° clockwise -> points South; shading inverted back -> Unshaded arrow pointing South.\nResult: An unshaded arrow pointing South.',
    estimatedSeconds: 55
  }),

  // ACCENTURE
  createMCQ({
    uid: 'acc-ase-tech-001',
    companies: ['accenture'],
    targetRoles: ['accenture_ase'],
    subject: 'cs',
    topic: 'algorithms',
    subtopic: 'Bit Manipulation for Power of Two',
    difficulty: 'medium',
    text: 'Which C expression evaluates to true (non-zero) if and only if positive integer n is an exact power of two?',
    options: ['(n > 0) && ((n & (n - 1)) == 0)', '(n > 0) && ((n | (n - 1)) == 0)', '(n & (n + 1)) == 0', 'n ^ (n - 1) == 0'],
    correct: 0,
    explanation: 'Concept: Brian Kernighan bitwise trick.\nIf n is a power of 2, its binary representation has exactly one bit set (e.g. 8 is 1000_2).\nn - 1 turns that bit off and turns all trailing zeros into ones (7 is 0111_2).\nTaking the bitwise AND: `n & (n - 1)` equals 0 (1000 & 0111 = 0000).\nFor any non-power of two with multiple set bits, `n & (n - 1)` will still have remaining set bits and thus not equal 0.\nCombined with `n > 0` to exclude zero, `(n > 0) && ((n & (n - 1)) == 0)` accurately checks powers of two.',
    estimatedSeconds: 50
  }),

  // WIPRO
  createMCQ({
    uid: 'wipro-turbo-quant-001',
    companies: ['wipro'],
    targetRoles: ['wipro_turbo'],
    subject: 'aptitude',
    topic: 'ratio-proportion',
    subtopic: 'Proportional Coins in a Bag',
    difficulty: 'medium',
    text: 'A bag contains 50p, 25p, and 10p coins in the ratio 5 : 9 : 4, amounting to a total value of Rs. 206. Find the number of 50p coins in the bag.',
    options: ['200', '180', '250', '360'],
    correct: 0,
    explanation: 'Concept: Coin value conversion to rupees.\nLet number of coins be 5x, 9x, and 4x.\nValue of 50p coins = 5x × 0.50 = 2.5x rupees.\nValue of 25p coins = 9x × 0.25 = 2.25x rupees.\nValue of 10p coins = 4x × 0.10 = 0.40x rupees.\nTotal value = 2.5x + 2.25x + 0.40x = 5.15x rupees.\nGiven total value = Rs. 206.\n5.15x = 206 => x = 206 / 5.15 = 40.\nNumber of 50p coins = 5x = 5 × 40 = 200.',
    estimatedSeconds: 65
  }),

  // COGNIZANT
  createMCQ({
    uid: 'cog-elevate-tech-001',
    companies: ['cognizant'],
    targetRoles: ['cognizant_elevate'],
    subject: 'cs',
    topic: 'dbms',
    subtopic: 'Clustered vs Non-Clustered Indexes',
    difficulty: 'medium',
    text: 'In relational database management systems, what is the primary structural difference between a clustered index and a non-clustered index on a table?',
    options: [
      'A clustered index dictates the physical storage order of the actual data rows on disk, so a table can have only one clustered index; non-clustered indexes store pointers/row locators and a table can have multiple.',
      'A clustered index stores data in RAM whereas non-clustered indexes are written to disk.',
      'A clustered index can only be created on foreign keys whereas non-clustered indexes are created on primary keys.',
      'A non-clustered index reorders table rows physically every time an insert occurs.'
    ],
    correct: 0,
    explanation: 'Concept: Relational indexing mechanics.\nA clustered index sorts and stores the actual data rows in the table at the leaf level based on its key values. Because physical rows can only be sorted in one order, there can be only one clustered index per table.\nA non-clustered index is a separate B-tree structure whose leaf nodes contain index key values and row pointers (bookmarks or primary key references) pointing to the actual data location.',
    estimatedSeconds: 60
  })
];

module.exports = companyTrackQuestions;
