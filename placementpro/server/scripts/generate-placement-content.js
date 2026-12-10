const fs = require('fs');
const path = require('path');

const primeQuant1 = require('./data/prime-quant');
const primeQuant2 = require('./data/prime-quant-batch2');
const primeQuant3 = require('./data/prime-quant-batch3');
const primeQuant4 = require('./data/prime-quant-batch4');
const primeQuant = [...primeQuant1, ...primeQuant2, ...primeQuant3, ...primeQuant4];

const primeReasoning1 = require('./data/prime-reasoning');
const primeReasoning2 = require('./data/prime-reasoning-batch2');
const primeReasoning3 = require('./data/prime-reasoning-batch3');
const primeReasoning = [...primeReasoning1, ...primeReasoning2, ...primeReasoning3];

const primeVerbal1 = require('./data/prime-verbal');
const primeVerbal2 = require('./data/prime-verbal-batch2');
const primeVerbal = [...primeVerbal1, ...primeVerbal2];

const primeTechnical1 = require('./data/prime-technical');
const primeTechnical2 = require('./data/prime-technical-batch2');
const primeTechnical = [...primeTechnical1, ...primeTechnical2];

const primeCoding1 = require('./data/prime-coding');
const primeCoding2 = require('./data/prime-coding-batch2');
const primeCoding = [...primeCoding1, ...primeCoding2];

const companyTracks1 = require('./data/company-tracks');
const companyTracks2 = require('./data/company-tracks-batch2');
const medAptitude = require('./data/medium-aptitude-batch');
const hardAptitude = require('./data/hard-aptitude-batch');
const companyTracks = [...companyTracks1, ...companyTracks2];

const {
  tcsDir,
  infosysDir,
  capgeminiDir,
  accentureDir,
  wiproDir,
  cognizantDir,
  generalDir
} = require('./builder-utils');

console.log('Writing seed files...');

// 1. TCS Prime files
fs.writeFileSync(path.join(tcsDir, 'prime_quant.json'), JSON.stringify(primeQuant, null, 2), 'utf8');
console.log(`Wrote ${primeQuant.length} TCS Prime Quant questions.`);

fs.writeFileSync(path.join(tcsDir, 'prime_reasoning.json'), JSON.stringify(primeReasoning, null, 2), 'utf8');
console.log(`Wrote ${primeReasoning.length} TCS Prime Reasoning questions.`);

fs.writeFileSync(path.join(tcsDir, 'prime_verbal.json'), JSON.stringify(primeVerbal, null, 2), 'utf8');
console.log(`Wrote ${primeVerbal.length} TCS Prime Verbal questions.`);

fs.writeFileSync(path.join(tcsDir, 'prime_technical.json'), JSON.stringify(primeTechnical, null, 2), 'utf8');
console.log(`Wrote ${primeTechnical.length} TCS Prime Technical questions.`);

// 2. Company specific tracks
const tcsDigiNinja = companyTracks.filter((q) => q.companies.includes('tcs'));
fs.writeFileSync(path.join(tcsDir, 'digital_ninja.json'), JSON.stringify(tcsDigiNinja, null, 2), 'utf8');
console.log(`Wrote ${tcsDigiNinja.length} TCS Digital & Ninja questions.`);

const infyQs = companyTracks.filter((q) => q.companies.includes('infosys'));
fs.writeFileSync(path.join(infosysDir, 'sp_se.json'), JSON.stringify(infyQs, null, 2), 'utf8');
console.log(`Wrote ${infyQs.length} Infosys questions.`);

const capgQs = companyTracks.filter((q) => q.companies.includes('capgemini'));
fs.writeFileSync(path.join(capgeminiDir, 'exceller.json'), JSON.stringify(capgQs, null, 2), 'utf8');
console.log(`Wrote ${capgQs.length} Capgemini questions.`);

const accQs = companyTracks.filter((q) => q.companies.includes('accenture'));
fs.writeFileSync(path.join(accentureDir, 'ase.json'), JSON.stringify(accQs, null, 2), 'utf8');
console.log(`Wrote ${accQs.length} Accenture questions.`);

const wiproQs = companyTracks.filter((q) => q.companies.includes('wipro'));
fs.writeFileSync(path.join(wiproDir, 'turbo.json'), JSON.stringify(wiproQs, null, 2), 'utf8');
console.log(`Wrote ${wiproQs.length} Wipro questions.`);

const cogQs = companyTracks.filter((q) => q.companies.includes('cognizant'));
fs.writeFileSync(path.join(cognizantDir, 'elevate.json'), JSON.stringify(cogQs, null, 2), 'utf8');
console.log(`Wrote ${cogQs.length} Cognizant questions.`);

// 2b. General multi-company medium & hard aptitude batches (stored once to avoid duplicate UIDs)
fs.writeFileSync(path.join(generalDir, 'aptitude_medium.json'), JSON.stringify(medAptitude, null, 2), 'utf8');
console.log(`Wrote ${medAptitude.length} Medium Aptitude questions.`);

fs.writeFileSync(path.join(generalDir, 'aptitude_hard.json'), JSON.stringify(hardAptitude, null, 2), 'utf8');
console.log(`Wrote ${hardAptitude.length} Hard Aptitude questions.`);

// 3. Merge new coding challenges into server/seed/general/coding.json idempotently
const codingJsonPath = path.join(generalDir, 'coding.json');
let existingCoding = [];
if (fs.existsSync(codingJsonPath)) {
  try {
    existingCoding = JSON.parse(fs.readFileSync(codingJsonPath, 'utf8'));
  } catch (err) {
    console.error('Error reading coding.json', err);
  }
}
const codingByUid = new Map(existingCoding.map((q) => [q.uid, q]));
for (const q of primeCoding) {
  codingByUid.set(q.uid, q);
}
const finalCoding = Array.from(codingByUid.values());
fs.writeFileSync(codingJsonPath, JSON.stringify(finalCoding, null, 2), 'utf8');
console.log(`Updated coding.json with ${finalCoding.length} total coding problems (added ${primeCoding.length} advanced TCS Prime/Digital problems).`);

console.log('All placement files successfully written.');
