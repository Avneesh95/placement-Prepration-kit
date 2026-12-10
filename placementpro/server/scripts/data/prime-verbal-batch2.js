const { createMCQ } = require('../builder-utils');

const questions = [
  createMCQ({
    uid: 'tcs-prime-eng-006',
    subject: 'english',
    topic: 'sentence-correction',
    subtopic: 'Parallelism and Inversion',
    difficulty: 'advanced',
    text: 'Identify the grammatically correct sentence among the given options:\n\nA. Not only did the senior architect design the high-throughput microservice, but he also configured the distributed Kafka clusters.\nB. Not only the senior architect designed the high-throughput microservice, but also configured the distributed Kafka clusters.\nC. Not only did the senior architect designed the high-throughput microservice, but also he configured the distributed Kafka clusters.\nD. The senior architect not only designed the high-throughput microservice, but also configuring the distributed Kafka clusters.',
    options: [
      'Not only did the senior architect design the high-throughput microservice, but he also configured the distributed Kafka clusters.',
      'Not only the senior architect designed the high-throughput microservice, but also configured the distributed Kafka clusters.',
      'Not only did the senior architect designed the high-throughput microservice, but also he configured the distributed Kafka clusters.',
      'The senior architect not only designed the high-throughput microservice, but also configuring the distributed Kafka clusters.'
    ],
    correct: 0,
    explanation: 'Concept: Inversion with negative correlative conjunctions ("Not only... but also...").\nWhen a sentence begins with "Not only", negative inversion is required in the first clause ("did the senior architect design" using auxiliary "did" + base verb "design"). Furthermore, the second clause must maintain structural parallelism ("but he also configured").\nIn Option B, inversion is missing after initial "Not only".\nIn Option C, "did... designed" is an ungrammatical double past tense.\nIn Option D, the verb forms "designed" and "configuring" are not parallel.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-eng-007',
    subject: 'english',
    topic: 'critical-reasoning',
    subtopic: 'Strengthening the Argument',
    difficulty: 'advanced',
    text: 'A financial analytics firm transitioned from on-premise relational databases to an in-memory NoSQL cluster and observed an 80% decrease in transaction processing latency. The CTO concluded that the in-memory architecture was entirely responsible for this performance improvement.\n\nWhich of the following, if true, most strongly strengthens the CTO\'s conclusion?',
    options: [
      'Concurrent read and write workloads remained virtually unchanged before and after the database migration.',
      'The company upgraded its internal network switches to 100 Gbps at the exact time of the database migration.',
      'Several database queries were heavily refactored and simplified during the migration process.',
      'The engineering team doubled in size during the six months preceding the database migration.'
    ],
    correct: 0,
    explanation: 'Concept: Strengthening a causal argument by ruling out confounding variables.\nThe CTO concludes that A (in-memory architecture) caused B (latency drop).\nTo strengthen this causal claim, we must show that other potential confounding factors (workload volume, query complexity, network bandwidth) did not cause the drop.\nOption A establishes that the transaction volume and concurrency were invariant, eliminating load variation as an alternative explanation.\nOptions B and C present confounding alternative causes (network upgrade, query refactoring) which actually weaken the conclusion.\nOption D is completely irrelevant to runtime database latency.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-eng-008',
    subject: 'english',
    topic: 'para-jumbles',
    subtopic: 'Cohesion and Discourse Markers',
    difficulty: 'advanced',
    text: 'Rearrange the following sentences into a coherent, logical paragraph:\n\n1. Consequently, garbage collection pauses became unpredictable, severely breaching Service Level Objectives.\n2. In high-frequency trading engines, memory allocation must be strictly deterministic.\n3. To mitigate this hazard, the development team transitioned entirely to off-heap memory buffers and zero-copy data structures.\n4. However, naive reliance on heap-allocated objects led to uncontrolled generational fragmentation.',
    options: ['2-4-1-3', '2-1-4-3', '4-1-2-3', '2-3-4-1'],
    correct: 0,
    explanation: 'Concept: Logical progression from premise to conflict to consequence to resolution.\nSentence 2 states the fundamental requirement/premise ("In high-frequency trading... memory allocation must be deterministic").\nSentence 4 introduces the counterpoint/problem using the contrast marker "However" ("However, naive reliance on heap-allocated objects led to... fragmentation").\nSentence 1 details the direct consequence using "Consequently" ("Consequently, garbage collection pauses became unpredictable...").\nSentence 3 provides the corrective action/resolution ("To mitigate this hazard, the development team transitioned...").\nThus, the only logically sound and cohesive sequence is 2-4-1-3.',
    estimatedSeconds: 85
  }),
  createMCQ({
    uid: 'tcs-prime-eng-009',
    subject: 'english',
    topic: 'vocabulary',
    subtopic: 'Contextual Nuance and Collocation',
    difficulty: 'advanced',
    text: 'Select the word that best completes the sentence:\n\n"The lead cryptographer was known for her ________ style; she never made assertions without exhaustive formal verification and mathematical proofs."',
    options: ['punctilious', 'meretricious', 'specious', 'facetious'],
    correct: 0,
    explanation: 'Vocabulary analysis:\n- "punctilious": showing great attention to detail, correct behavior, or exact formal methodology. Fits the context of requiring exhaustive formal verification and rigorous mathematical proofs.\n- "meretricious": apparently attractive but having no real value or integrity.\n- "specious": superficially plausible, but actually wrong or misleading.\n- "facetious": treating serious issues with deliberately inappropriate humor.',
    estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-eng-010',
    subject: 'english',
    topic: 'error-spotting',
    subtopic: 'Conditional Inversion and Subjunctive Mood',
    difficulty: 'advanced',
    text: 'Find the section containing an error in the sentence below:\n\n"Had the contingency disaster recovery plan [A] / been executed prompt [B] / upon server failure, the data loss [C] / would have been substantially mitigated [D]."',
    options: ['B', 'A', 'C', 'D'],
    correct: 0,
    explanation: 'Grammar analysis:\nSection B contains an adjective "prompt" where an adverb of manner "promptly" is grammatically required to modify the passive verb phrase "been executed".\nThe correct phrasing is: "been executed promptly upon server failure".\nSections A, C, and D are fully correct: "Had... been executed" is the correct inverted third conditional form paired with "would have been mitigated".',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-eng-011',
    subject: 'english',
    topic: 'subject-verb-agreement',
    subtopic: 'Parenthetical Interruptions and Compound Subjects',
    difficulty: 'advanced',
    text: 'Choose the sentence with correct subject-verb agreement:\n\nA. The container orchestrator, along with several distributed telemetry sidecars, are scheduled to restart at midnight.\nB. The container orchestrator, along with several distributed telemetry sidecars, is scheduled to restart at midnight.\nC. The container orchestrator, along with several distributed telemetry sidecars, were scheduled to restart at midnight.\nD. The container orchestrator, along with several distributed telemetry sidecars, have been scheduled to restart at midnight.',
    options: [
      'The container orchestrator, along with several distributed telemetry sidecars, is scheduled to restart at midnight.',
      'The container orchestrator, along with several distributed telemetry sidecars, are scheduled to restart at midnight.',
      'The container orchestrator, along with several distributed telemetry sidecars, were scheduled to restart at midnight.',
      'The container orchestrator, along with several distributed telemetry sidecars, have been scheduled to restart at midnight.'
    ],
    correct: 0,
    explanation: 'Concept: Quasi-coordinators ("along with", "as well as", "together with", "in addition to").\nParenthetical phrases introduced by "along with" do not alter the grammatical number of the primary subject.\nThe true subject is singular: "The container orchestrator".\nTherefore, the singular verb "is scheduled" is strictly required.\nOptions B, C, and D mistakenly treat the subject as plural ("are", "were", "have been").',
    estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-eng-012',
    subject: 'english',
    topic: 'reading-comprehension',
    subtopic: 'Inference and Author Tone',
    difficulty: 'advanced',
    text: 'Read the short excerpt:\n"While artificial intelligence has dramatically lowered the marginal cost of code generation, it has simultaneously inflated the cognitive tax of software verification. Engineers no longer spend hours drafting syntax; instead, they spend days auditing subtly flawed synthetic logic that masquerades as idiomatic solutions."\n\nWhat is the primary inference regarding AI code generation supported by the passage?',
    options: [
      'The technological bottleneck has shifted from authoring code to validating syntactically plausible but logically suspect artifacts.',
      'AI tools have doubled software development timelines due to systematic compiler errors.',
      'Software engineers are rapidly becoming redundant as synthetic code generation achieves flawless idiomatic maturity.',
      'Cognitive load on developers has decreased proportionally to the decrease in code authoring duration.'
    ],
    correct: 0,
    explanation: 'Passage breakdown:\nThe text explicitly contrasts the cheapness of generation with the heightened cost of verification ("inflated the cognitive tax of software verification"). It notes that engineers now spend days auditing "subtly flawed synthetic logic that masquerades as idiomatic solutions".\nOption A directly captures this shift from authoring to validation of superficially plausible code.\nOption B contradicts the passage (the flaws are subtle and logic-based, not blatant compiler errors).\nOption C directly contradicts the author\'s point that human auditing has become more demanding.\nOption D asserts an inverse of what the author states.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-eng-013',
    subject: 'english',
    topic: 'idioms-phrases',
    subtopic: 'Corporate and Technical Idiomatic Usage',
    difficulty: 'advanced',
    text: 'What does the idiom "boil the ocean" mean in a technical project planning context?',
    options: [
      'Attempting an impossibly comprehensive or overly ambitious task instead of focusing on iterative value.',
      'Heating cloud data centers excessively through unoptimized batch processing.',
      'Conducting rigorous security red-teaming across every public IP address.',
      'Replicating entire operational databases across global geo-distributed regions.'
    ],
    correct: 0,
    explanation: 'Idiomatic meaning:\n"To boil the ocean" is an established business and engineering idiom meaning to waste effort on an impossibly enormous, over-engineered, or impractical scope when a targeted, incremental solution is required.',
    estimatedSeconds: 45
  }),
  createMCQ({
    uid: 'tcs-prime-eng-014',
    subject: 'english',
    topic: 'cloze-test',
    subtopic: 'Structural Precision in Passage Completion',
    difficulty: 'advanced',
    text: 'Fill in the blank with the most contextually appropriate phrase:\n\n"The audit uncovered that despite repeated warnings, cryptographic keys were stored in plaintext in version control; ________, the company suffered an extensive zero-day exfiltration."',
    options: ['as a direct consequence', 'on the other hand', 'in spite of this', 'for instance'],
    correct: 0,
    explanation: 'Contextual marker analysis:\nThe second clause describes the inevitable negative outcome (zero-day exfiltration) resulting directly from the reckless condition described in the first clause (keys stored in plaintext in git).\nA causal connector indicating direct result is required: "as a direct consequence".\n"on the other hand" and "in spite of this" signal contrast or concession, which is illogical here.\n"for instance" introduces an illustrative example, not a causal outcome.',
    estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-eng-015',
    subject: 'english',
    topic: 'one-word-substitution',
    subtopic: 'Terminology and Etymology',
    difficulty: 'advanced',
    text: 'What is the term for "the practice of claiming to have higher moral standards or more noble beliefs than is the case"?',
    options: ['hypocrisy', 'pedantry', 'chauvinism', 'dogmatism'],
    correct: 0,
    explanation: 'Definitions:\n- "hypocrisy": the practice of claiming to possess moral standards or beliefs to which one\'s own behavior does not conform.\n- "pedantry": excessive concern with minor details, rules, or displaying academic learning.\n- "chauvinism": exaggerated or aggressive patriotism or belief in national/group superiority.\n- "dogmatism": the tendency to lay down principles as incontrovertibly true without consideration of evidence or others\' opinions.',
    estimatedSeconds: 40
  })
];

module.exports = questions;
