const { createMCQ } = require('../builder-utils');

const questions = [
  createMCQ({
    uid: 'tcs-prime-cs-006',
    subject: 'cs',
    topic: 'java-basics',
    subtopic: 'Java Memory Model and volatile semantics',
    difficulty: 'advanced',
    text: 'In multi-threaded Java programming, which of the following guarantees does the \'volatile\' keyword provide for a primitive variable?',
    options: [
      'Visibility across threads and prevention of instruction reordering around the read/write (happens-before relationship), but NOT atomicity of compound operations like count++.',
      'Full mutual exclusion and atomicity for all operations including increment (count++).',
      'Locking of the object monitor associated with the variable during execution.',
      'Automatic offloading of the variable to GPU registers.'
    ],
    correct: 0,
    explanation: 'Concept: Java Memory Model (JMM) and volatile.\nDeclaring a variable `volatile` ensures:\n1. Visibility: Reads always read from main memory; writes write directly through to main memory.\n2. Ordering: It establishes a "happens-before" relationship by inserting memory barriers (LoadLoad, LoadStore, StoreStore, StoreLoad) that prevent the compiler and CPU from reordering instructions.\nHowever, `volatile` does NOT provide atomicity for non-atomic compound operations like `count++` (which consists of three bytecode instructions: read, modify, write). For atomicity, `AtomicInteger` or `synchronized` is required.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-cs-007',
    subject: 'cs',
    topic: 'collections',
    subtopic: 'HashMap Rehashing and Collision Resolution',
    difficulty: 'advanced',
    text: 'In Java 8 and later, what is the collision resolution mechanism in java.util.HashMap when the number of items in a single hash bucket exceeds the TREEIFY_THRESHOLD (8)?',
    options: [
      'The linked list in the bucket converts into a Red-Black Tree (TreeMap node), reducing lookup time from O(n) to O(log n), provided table capacity is at least 64.',
      'The entire HashMap immediately doubles in capacity and discards old entries.',
      'An open addressing secondary hash probe is executed until an empty slot is located.',
      'The HashMap throws a ConcurrentModificationException immediately.'
    ],
    correct: 0,
    explanation: 'Concept: Java 8 HashMap treeification.\nIn Java 8+, when a single bucket\'s collision chain reaches TREEIFY_THRESHOLD (8) and the table capacity is at least MIN_TREEIFY_CAPACITY (64), the linked list `Node<K,V>` chain is transformed into a balanced Red-Black Tree (`TreeNode<K,V>`).\nThis ensures worst-case search and insertion performance in that bucket improves from O(n) to O(log n), providing defense against hash collision DOS attacks.',
    estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-cs-008',
    subject: 'cs',
    topic: 'dbms',
    subtopic: 'Distributed Transactions and Two-Phase Commit',
    difficulty: 'advanced',
    text: 'In distributed database systems using the Two-Phase Commit (2PC) protocol, what fatal vulnerability exists if the coordinator crashes permanently after nodes have entered the PREPARE/VOTE phase?',
    options: [
      'Participant nodes that voted \'YES\' can become indefinitely blocked (locked in doubt) waiting for the global commit/abort decision.',
      'All database nodes immediately wipe their redo logs and rollback automatically without deadlock.',
      'The database switches to eventual consistency without any lingering table row locks.',
      'A new coordinator is automatically elected within zero milliseconds without network partition risk.'
    ],
    correct: 0,
    explanation: 'Concept: Two-Phase Commit (2PC) blocking vulnerability.\nIn 2PC, once a cohort/participant votes YES in Phase 1 (Prepare), it promises to either commit or abort according to the coordinator\'s decree. It holds resource locks.\nIf the coordinator crashes before broadcasting the global COMMIT or ABORT in Phase 2, participants cannot unilaterally make a decision: committing might violate consistency if another node aborted, and aborting might violate consistency if the coordinator already told another node to commit.\nThus, 2PC is a blocking protocol. 3PC (Three-Phase Commit) or Paxos/Raft consensus was developed to address this coordinator crash vulnerability.',
    estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-cs-009',
    subject: 'cs',
    topic: 'os',
    subtopic: 'Virtual Memory and Page Replacement',
    difficulty: 'advanced',
    text: 'What is Belady\'s Anomaly in operating system memory management?',
    options: [
      'The phenomenon where increasing the number of allocated page frames results in an increase (rather than decrease) in the number of page faults under the FIFO page replacement algorithm.',
      'The condition where a CPU thread consumes 100% of the cache due to false sharing in NUMA architectures.',
      'The deadlock scenario resulting from circular wait on unpaged kernel memory.',
      'The exponential degradation of disk I/O when swap space exceeds physical RAM.'
    ],
    correct: 0,
    explanation: 'Concept: Belady\'s Anomaly.\nDiscovered by László Bélády in 1969, Belady\'s Anomaly is the counter-intuitive observation that under certain reference strings, allocating more physical page frames can actually cause more page faults when using the FIFO (First-In, First-Out) page replacement algorithm.\nStack algorithms (such as LRU and Optimal) do not suffer from Belady\'s Anomaly because the set of pages in an n-frame allocation is always a strict subset of the pages in an (n+1)-frame allocation.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-cs-010',
    subject: 'cs',
    topic: 'networks',
    subtopic: 'TCP Congestion Control and Slow Start',
    difficulty: 'advanced',
    text: 'During TCP communication, what triggers the transition from the Slow Start phase to the Congestion Avoidance phase?',
    options: [
      'The Congestion Window (cwnd) reaches or exceeds the Slow Start Threshold (ssthresh).',
      'The sender receives an HTTP 429 Too Many Requests response header.',
      'The round-trip time (RTT) drops below 1 millisecond.',
      'The receiver buffer becomes 100% empty.'
    ],
    correct: 0,
    explanation: 'Concept: TCP Congestion Control (RFC 5681).\nIn TCP Slow Start, cwnd begins at an initial value (e.g. 1-10 MSS) and increases exponentially (doubling every RTT upon receipt of ACKs).\nOnce `cwnd >= ssthresh`, TCP transitions to Congestion Avoidance, where cwnd grows linearly (approximately 1 MSS per RTT) using Additive Increase Multiplicative Decrease (AIMD) to probe for available bandwidth safely.',
    estimatedSeconds: 65
  }),
  createMCQ({
    uid: 'tcs-prime-cs-011',
    subject: 'cs',
    topic: 'algorithms',
    subtopic: 'Graph Algorithms and Negative Cycles',
    difficulty: 'advanced',
    text: 'Which single-source shortest path algorithm correctly detects negative-weight cycles in a directed graph, and what is its standard time complexity for a graph with V vertices and E edges?',
    options: [
      'Bellman-Ford algorithm; O(V × E)',
      'Dijkstra\'s algorithm with binary heap; O(E log V)',
      'Floyd-Warshall algorithm; O(V²)',
      'Prim\'s algorithm with Fibonacci heap; O(V log V + E)'
    ],
    correct: 0,
    explanation: 'Concept: Shortest path in graphs with negative edge weights.\n- Bellman-Ford algorithm relaxes all E edges V-1 times. A V-th relaxation cycle will further decrease the distance of some vertex if and only if a reachable negative-weight cycle exists.\n- Time complexity is O(V × E).\n- Dijkstra\'s algorithm fails on graphs with negative edge weights because greedy selection assumes edge relaxation is monotonically non-decreasing.\n- Floyd-Warshall is all-pairs shortest path in O(V³).',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-cs-012',
    subject: 'cs',
    topic: 'data-structures',
    subtopic: 'Trie and Suffix Structures',
    difficulty: 'advanced',
    text: 'What is the optimal time complexity to search for a word of length L in a standard Trie data structure containing N words with alphabet size Σ?',
    options: ['O(L)', 'O(N × L)', 'O(log N + L)', 'O(L × log Σ)'],
    correct: 0,
    explanation: 'Concept: Trie search performance.\nIn a standard Trie, each node contains an array or pointer map of outgoing edges indexed directly by the alphabet character (e.g., `children[c - \'a\']`).\nTraversing each character of the search word takes O(1) pointer dereference time.\nTherefore, looking up whether a word of length L exists in the Trie takes strictly O(L) time, completely independent of the total number of words N stored in the Trie.',
    estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-cs-013',
    subject: 'cs',
    topic: 'c-programming',
    subtopic: 'Struct Padding and Data Alignment',
    difficulty: 'advanced',
    text: 'On a standard 64-bit architecture with 4-byte int, 8-byte pointer, and natural boundary alignment rules, what is sizeof(struct Node) in C?\n\n```c\nstruct Node {\n    char a;\n    int b;\n    char c;\n    double *ptr;\n};\n```',
    options: ['24 bytes', '14 bytes', '16 bytes', '32 bytes'],
    correct: 0,
    explanation: 'Concept: Structure padding and memory alignment.\nOn 64-bit systems:\n- `char a`: offset 0 (1 byte). 3 bytes padding added so `int b` aligns to a 4-byte multiple.\n- `int b`: offset 4 (4 bytes). Total so far = 8 bytes.\n- `char c`: offset 8 (1 byte). 7 bytes padding added so `double *ptr` (an 8-byte pointer) aligns to an 8-byte boundary.\n- `double *ptr`: offset 16 (8 bytes). Total = 24 bytes.\n- Largest member alignment requirement is 8 bytes (`double *ptr`). Since 24 is a multiple of 8, no tail padding is needed.\nTotal size = 24 bytes.',
    estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-cs-014',
    subject: 'cs',
    topic: 'exception-handling',
    subtopic: 'Java Exception Hierarchy and finally guarantees',
    difficulty: 'advanced',
    text: 'Consider the following Java code snippet:\n\n```java\npublic static int test() {\n    try {\n        return 10;\n    } finally {\n        return 20;\n    }\n}\n```\n\nWhat value is returned by the method `test()`?',
    options: [
      '20, because a return statement inside a finally block overrides any prior return statement or unhandled exception in the try/catch block.',
      '10, because the try block has already completed its return computation.',
      'A compilation error: unreachable code in finally block.',
      'An IllegalStateException is thrown at runtime.'
    ],
    correct: 0,
    explanation: 'Concept: Java try-finally return semantics.\nIn Java, the `finally` block is guaranteed to execute whenever control leaves the `try` block.\nIf the `finally` block executes a `return` (or throws an exception), it abruptly terminates and completely discards any pending return value or pending exception from the `try` block.\nTherefore, the method returns 20.\nNote: Writing `return` inside a `finally` block is an antipattern (flagged by linters/SonarQube) because it suppresses exceptions and alters program flow unexpectedly.',
    estimatedSeconds: 45
  }),
  createMCQ({
    uid: 'tcs-prime-cs-015',
    subject: 'cs',
    topic: 'complexity',
    subtopic: 'Amortized Complexity Analysis',
    difficulty: 'advanced',
    text: 'In dynamic array resizing (such as Java\'s `ArrayList` which grows by 1.5x, or C++ `std::vector` which grows by 2x when full), what is the amortized time complexity of N consecutive `add()` / `push_back()` operations?',
    options: [
      'O(1) amortized per operation; total O(N) for N operations.',
      'O(N) amortized per operation; total O(N²) for N operations.',
      'O(log N) amortized per operation.',
      'O(N log N) total operations.'
    ],
    correct: 0,
    explanation: 'Concept: Amortized complexity and accounting/potential method.\nWhile an occasional resizing step requires allocating a larger array and copying all k existing elements (taking O(k) work), resizing occurs exponentially less frequently as the array grows.\nSumming the copy work: 1 + 2 + 4 + 8 + ... + N = 2N - 1 = O(N) total copying work across all N insertions.\nDividing total work O(N) by N insertions yields O(1) amortized cost per operation.',
    estimatedSeconds: 55
  })
];

module.exports = questions;
