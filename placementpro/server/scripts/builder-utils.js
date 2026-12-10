const fs = require('fs');
const path = require('path');

console.log('Building Advanced Placement Question Banks...');

const tcsDir = path.join(__dirname, '..', 'seed', 'tcs');
const infosysDir = path.join(__dirname, '..', 'seed', 'infosys');
const capgeminiDir = path.join(__dirname, '..', 'seed', 'capgemini');
const accentureDir = path.join(__dirname, '..', 'seed', 'accenture');
const wiproDir = path.join(__dirname, '..', 'seed', 'wipro');
const cognizantDir = path.join(__dirname, '..', 'seed', 'cognizant');
const generalDir = path.join(__dirname, '..', 'seed', 'general');

[tcsDir, infosysDir, capgeminiDir, accentureDir, wiproDir, cognizantDir, generalDir].forEach((d) => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// Helper to create an MCQ question
function createMCQ({
  uid,
  companies = ['tcs'],
  targetRoles = ['tcs_prime'],
  subject,
  topic,
  subtopic,
  difficulty = 'advanced',
  text,
  options,
  correct, // index 0-3
  explanation,
  estimatedSeconds = 90,
  marks = 2,
  negativeMarks = 0.5,
  provenance = 'high_priority_practice',
  verificationStatus = 'original',
  sourceTitle = 'Original high-priority practice question created for HelloPrep Placement Preparation',
  tags = []
}) {
  return {
    uid,
    companies,
    targetRoles,
    subject,
    topic,
    subtopic,
    difficulty,
    type: 'mcq_single',
    text,
    options,
    correct: [correct],
    explanation,
    estimatedSeconds,
    marks,
    negativeMarks,
    provenance,
    verificationStatus,
    sourceTitle,
    tags: tags.length ? tags : [topic, difficulty, ...targetRoles]
  };
}

// Helper to create a Coding problem
function createCodingProblem({
  uid,
  companies = ['tcs'],
  targetRoles = ['tcs_prime'],
  topic,
  subtopic,
  difficulty = 'advanced',
  title,
  statement,
  constraints,
  inputFormat,
  outputFormat,
  examples,
  hints,
  edgeCases,
  complexity,
  javaSolution,
  pythonSolution,
  testCases,
  estimatedSeconds = 1200
}) {
  return {
    uid,
    companies,
    targetRoles,
    subject: 'coding',
    topic,
    subtopic,
    difficulty,
    type: 'coding',
    text: `${title}: ${statement.split('.')[0]}.`,
    explanation: `Optimal solution for ${title} using ${topic.replace(/-/g, ' ')}. ${complexity}`,
    estimatedSeconds,
    provenance: 'high_priority_practice',
    verificationStatus: 'original',
    sourceTitle: 'Original coding challenge created for HelloPrep Placement Preparation',
    marks: 5,
    negativeMarks: 0,
    tags: [topic, difficulty, 'coding', ...targetRoles],
    coding: {
      statement,
      constraints,
      inputFormat,
      outputFormat,
      examples,
      hints,
      edgeCases,
      complexity,
      referenceSolutions: {
        java: javaSolution,
        python: pythonSolution
      },
      testCases,
      top100: true
    }
  };
}

module.exports = {
  createMCQ,
  createCodingProblem,
  tcsDir,
  infosysDir,
  capgeminiDir,
  accentureDir,
  wiproDir,
  cognizantDir,
  generalDir
};
