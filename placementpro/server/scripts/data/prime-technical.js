const { createMCQ } = require('../builder-utils');

const primeTechnicalQuestions = [
  createMCQ({
    uid: 'tcs-prime-tech-001',
    subject: 'cs',
    topic: 'java-basics',
    subtopic: 'Polymorphism and Static vs Dynamic Binding',
    difficulty: 'advanced',
    text: 'What will be the exact console output of the following Java program?\n\nclass Parent {\n    static void display() { System.out.print("P_STATIC "); }\n    void print() { System.out.print("P_INSTANCE "); }\n}\nclass Child extends Parent {\n    static void display() { System.out.print("C_STATIC "); }\n    void print() { System.out.print("C_INSTANCE "); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Parent obj = new Child();\n        obj.display();\n        obj.print();\n    }\n}',
    options: [
      'P_STATIC C_INSTANCE ',
      'C_STATIC C_INSTANCE ',
      'P_STATIC P_INSTANCE ',
      'Compilation Error'
    ],
    correct: 0,
    explanation: 'Concept: Method Hiding vs Method Overriding in Java.\n1. `display()` is a `static` method. In Java, static methods are not overridden dynamically; they are hidden and bound at compile time based on the reference type.\nSince `obj` is declared as type `Parent`, `obj.display()` calls `Parent.display()`, printing `P_STATIC `.\n2. `print()` is an instance method. Instance methods use dynamic method dispatch (virtual invocation) at runtime based on the actual object instance on the heap (`new Child()`).\nTherefore, `obj.print()` resolves to `Child.print()`, printing `C_INSTANCE `.\nResult: `P_STATIC C_INSTANCE `.',
    estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-tech-002',
    subject: 'cs',
    topic: 'c-programming',
    subtopic: 'Pointer Arithmetic and Dereference Precedence',
    difficulty: 'advanced',
    text: 'What is the output of the following C code snippet?\n\n#include <stdio.h>\nint main() {\n    int arr[] = {10, 20, 30, 40, 50};\n    int *ptr = arr;\n    int val = *ptr++;\n    printf("%d %d", val, *ptr);\n    return 0;\n}',
    options: ['10 20', '20 20', '11 20', '10 30'],
    correct: 0,
    explanation: 'Concept: Precedence and associativity of postfix increment `++` versus dereference `*`.\n1. The postfix `++` operator has higher precedence than the unary dereference `*` operator.\n2. Therefore, `*ptr++` is parsed as `*(ptr++)`.\n3. The postfix increment increments the pointer `ptr` so that it points to `arr[1]` (which is 20).\n4. However, the result of the postfix expression `ptr++` evaluates to the ORIGINAL address (pointing to `arr[0]`).\n5. Dereferencing that original address gives 10. Thus `val = 10`.\n6. After the statement completes, `ptr` points to 20. Hence `*ptr` evaluates to 20.\nOutput is `10 20`.',
    estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-tech-003',
    subject: 'cs',
    topic: 'complexity',
    subtopic: 'Master Theorem for Recurrence Relations',
    difficulty: 'advanced',
    text: 'Consider an algorithm whose divide-and-conquer runtime recurrence is given by:\nT(n) = 8T(n/2) + Θ(n^3)\nWhat is the tight asymptotic time complexity of this algorithm?',
    options: [
      'Θ(n^3 log n)',
      'Θ(n^3)',
      'Θ(n^(log_2 8)) = Θ(n^3)',
      'Θ(n^2 log n)'
    ],
    correct: 0,
    explanation: 'Concept: Master Theorem Case 2.\nGeneral form: T(n) = aT(n/b) + f(n)\nHere a = 8, b = 2, f(n) = n^3.\nCalculate n^(log_b a) = n^(log_2 8) = n^3.\nCompare f(n) with n^(log_b a):\nf(n) = Θ(n^3) and n^(log_b a) = n^3.\nSince f(n) = Θ(n^(log_b a)), Case 2 of the Master Theorem applies!\nCase 2 states that if f(n) = Θ(n^(log_b a) × log^k n) where k = 0, then T(n) = Θ(n^(log_b a) × log^(k+1) n).\nHere k = 0, so T(n) = Θ(n^3 × log n).\nResult: Θ(n^3 log n).',
    estimatedSeconds: 85
  }),
  createMCQ({
    uid: 'tcs-prime-tech-004',
    subject: 'cs',
    topic: 'data-structures',
    subtopic: 'Binary Search Tree Deletion and Inorder Successor',
    difficulty: 'advanced',
    text: 'In a Binary Search Tree (BST) containing distinct integers, a node with two children is to be deleted. Which of the following statements is ALWAYS true regarding its inorder successor?',
    options: [
      'The inorder successor has at most one child and that child (if it exists) must be a right child.',
      'The inorder successor is always a leaf node with zero children.',
      'The inorder successor may have both left and right children.',
      'The inorder successor has at most one child and that child (if it exists) must be a left child.'
    ],
    correct: 0,
    explanation: 'Concept: Properties of BST inorder successor.\n1. The inorder successor of a node with two children is the minimum node in its right subtree.\n2. To find the minimum in the right subtree, one traverses left until no further left child exists.\n3. Because it is the minimum node in that subtree, it CANNOT have a left child (if it had a left child, that left child would be smaller, contradicting minimality).\n4. However, it may possess a right child.\n5. Therefore, the inorder successor has at most one child, and any existing child must be a right child.',
    estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-tech-005',
    subject: 'cs',
    topic: 'dbms',
    subtopic: 'Transaction Isolation Levels and Anomalies',
    difficulty: 'advanced',
    text: 'Which transaction isolation level in ANSI/ISO SQL prevents Dirty Reads and Non-Repeatable Reads, but may still permit Phantom Reads?',
    options: [
      'Repeatable Read',
      'Read Committed',
      'Read Uncommitted',
      'Serializable'
    ],
    correct: 0,
    explanation: 'Concept: ANSI SQL Isolation Levels & Concurrency Anomalies.\n1. Read Uncommitted: Permits Dirty Read, Non-Repeatable Read, Phantom Read.\n2. Read Committed: Prevents Dirty Read; permits Non-Repeatable Read and Phantom Read.\n3. Repeatable Read: Prevents Dirty Read and Non-Repeatable Read; permits Phantom Read (in standard ANSI SQL).\n4. Serializable: Prevents all three anomalies (Dirty Read, Non-Repeatable Read, and Phantom Read).\nTherefore, "Repeatable Read" is the exact level described.',
    estimatedSeconds: 65
  })
];

module.exports = primeTechnicalQuestions;
