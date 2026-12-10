const { createMCQ } = require('../builder-utils');

const primeVerbalQuestions = [
  createMCQ({
    uid: 'tcs-prime-verb-001',
    subject: 'english',
    topic: 'para-jumbles',
    subtopic: 'Mandatory Pairs and Cohesive Discourse',
    difficulty: 'advanced',
    text: 'Arrange the following sentences in a coherent logical paragraph:\n(A) Consequently, latency budgets once measured in hundreds of milliseconds are now restricted to single-digit thresholds.\n(B) Modern financial trading and distributed telemetry demand real-time ingestion pipelines that process millions of events per second.\n(C) To satisfy these stringent constraints, engineering teams increasingly bypass interpreted runtimes in favor of zero-overhead systems languages.\n(D) Under such rigorous architectures, garbage collection pauses that halt execution can precipitate catastrophic financial or operational losses.',
    options: ['B - A - D - C', 'B - D - C - A', 'C - B - A - D', 'D - B - A - C'],
    correct: 0,
    explanation: 'Concept: Para Jumble ordering with causal connectors.\n1. Sentence (B) introduces the broad operational domain and context ("Modern financial trading... demand real-time ingestion..."). It functions as the opening statement.\n2. Sentence (A) establishes the direct consequence of these extreme throughput demands ("Consequently, latency budgets once measured in hundreds of milliseconds...").\n3. Sentence (D) elaborates on the specific technical vulnerabilities under these microsecond latency budgets ("Under such rigorous architectures, garbage collection pauses...").\n4. Sentence (C) provides the engineering solution to the problem identified in D ("To satisfy these stringent constraints, engineering teams increasingly bypass interpreted runtimes...").\nTherefore, the sequence B - A - D - C forms a coherent argument.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-verb-002',
    subject: 'english',
    topic: 'sentence-correction',
    subtopic: 'Subjunctive Mood and Parallelism',
    difficulty: 'advanced',
    text: 'Identify the grammatically correct version of the sentence:\n"The chief technology officer insisted that every microservice was independently deployable and had its own dedicated persistence store."',
    options: [
      'The chief technology officer insisted that every microservice be independently deployable and have its own dedicated persistence store.',
      'The chief technology officer insisted that every microservice was independently deployable and have its own dedicated persistence store.',
      'The chief technology officer insisted that every microservice is independently deployable and having its own dedicated persistence store.',
      'The chief technology officer insisted that every microservice should be independently deployable and had its own dedicated persistence store.'
    ],
    correct: 0,
    explanation: 'Concept: Mandative Subjunctive Mood.\nVerbs of demand, recommendation, or requirement (such as insist, recommend, demand, mandate, suggest) require the subjunctive mood in the subsequent "that" clause.\nThe subjunctive form uses the bare base form of the verb without inflections (be, have, run, go), regardless of the tense of the main verb.\n"Insisted that every microservice be [not was/is] independently deployable and have [not had/having] its own dedicated persistence store."\nParallel structure requires: "be ... and have ...".',
    estimatedSeconds: 75
  }),
  createMCQ({
    uid: 'tcs-prime-verb-003',
    subject: 'english',
    topic: 'critical-reasoning',
    subtopic: 'Implicit Premise and Argument Evaluation',
    difficulty: 'advanced',
    text: 'Read the passage:\n"Algorithmic code-generation systems trained on open-source repositories often replicate subtle concurrency bugs and unpatched security vulnerabilities. Because junior developers rely heavily on these automated assistants to produce boilerplate code, enterprise software quality will inevitably decline unless senior architects conduct manual line-by-line code audits."\nWhich of the following is an unstated assumption on which the argument depends?',
    options: [
      'Automated static analysis tools and unit tests cannot reliably intercept all such AI-replicated concurrency and security flaws before production deployment.',
      'Junior developers spend more than half their daily working hours using automated code assistants.',
      'Senior architects are compensated at significantly higher rates than junior software engineers.',
      'Open-source repositories contain a higher proportion of defects than proprietary enterprise codebases.'
    ],
    correct: 0,
    explanation: 'Concept: Finding the necessary unstated assumption.\nThe author concludes that software quality will inevitably decline UNLESS senior architects conduct manual line-by-line audits.\nNegation Test: Suppose automated static analysis tools and unit tests CAN reliably catch all AI-replicated flaws before deployment. Then manual line-by-line audits by senior architects would NOT be mandatory to prevent the decline in quality, and the conclusion collapses.\nTherefore, the argument fundamentally assumes that automated testing mechanisms alone are insufficient to catch these subtle bugs.',
    estimatedSeconds: 95
  }),
  createMCQ({
    uid: 'tcs-prime-verb-004',
    subject: 'english',
    topic: 'vocabulary',
    subtopic: 'Contextual Word Choice and Connotation',
    difficulty: 'advanced',
    text: 'Choose the word that most accurately completes the sentence in an academic/technical context:\n"The senior database administrator remained ________ in her refusal to permit non-indexed wildcard queries on the production customer table, recognizing that even a single full-table scan could paralyze the transactional cluster."',
    options: ['adamant', 'vacillating', 'complaisant', 'diffident'],
    correct: 0,
    explanation: 'Concept: Vocabulary in context.\n- "Adamant" means refusing to be persuaded or to change one\'s mind; unyielding and firm.\n- "Vacillating" means wavering or indecisive (opposite of what is needed).\n- "Complaisant" means overly eager to please or agreeable (would permit the query).\n- "Diffident" means shy or lacking self-confidence.\nThe context emphasizes an uncompromising stance to protect cluster stability, making "adamant" the only correct choice.',
    estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-verb-005',
    subject: 'english',
    topic: 'error-spotting',
    subtopic: 'Dangling Modifiers and Inverted Syntax',
    difficulty: 'advanced',
    text: 'Find the sentence that contains a grammatical error:',
    options: [
      'Having refactored the legacy authentication module, the memory leak was completely eliminated by the engineering team.',
      'Having refactored the legacy authentication module, the engineering team completely eliminated the memory leak.',
      'Hardly had the deployment pipeline finished when the monitoring system alerted the on-call engineer.',
      'Not only did the database migration succeed, but the query latency also dropped by half.'
    ],
    correct: 0,
    explanation: 'Concept: Dangling participle modifier error.\nIn sentence A, the introductory participial phrase "Having refactored the legacy authentication module" must grammatically modify the subject that immediately follows the comma.\nAs written, "the memory leak" follows the comma, implying that the memory leak itself refactored the authentication module, which is nonsensical.\nSentence B correctly attributes the action to "the engineering team". Therefore, sentence A contains the grammatical error.',
    estimatedSeconds: 70
  })
];

module.exports = primeVerbalQuestions;
