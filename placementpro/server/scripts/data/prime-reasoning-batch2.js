const { createMCQ } = require('../builder-utils');

const questions = [
  createMCQ({
    uid: 'tcs-prime-rea-008', subject: 'reasoning', topic: 'puzzles',
    subtopic: 'Floor Arrangement', difficulty: 'advanced',
    text: 'Five people A-E live on floors 1-5 (1=ground). A lives above B but below D. C lives on floor 5. E does not live on floor 4. B lives on an even-numbered floor. On which floor does A live?',
    options: ['Floor 3', 'Floor 2', 'Floor 4', 'Floor 1'], correct: 0,
    explanation: 'C=5. B on even: 2 or 4. B<A<D≤4 (since C=5). If B=4: A>4 impossible. So B=2. Then A∈{3,4}, D>A, D≤4. A=3, D=4. E=1 (remaining). E≠4 ✓. A = Floor 3.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-rea-009', subject: 'reasoning', topic: 'blood-relations',
    subtopic: 'Photograph Puzzle', difficulty: 'advanced',
    text: 'Pointing to a photograph, Arun says, "She is the daughter of the only son of my grandfather." How is the person related to Arun?',
    options: ['Sister', 'Cousin', 'Daughter', 'Mother'], correct: 0,
    explanation: 'Only son of Arun\'s grandfather = Arun\'s father. Daughter of Arun\'s father = Arun\'s sister.',
    estimatedSeconds: 40
  }),
  createMCQ({
    uid: 'tcs-prime-rea-010', subject: 'reasoning', topic: 'direction-sense',
    subtopic: 'Multiple Turns', difficulty: 'advanced',
    text: 'Rahul walks 5 km East, turns left and walks 3 km, then turns left and walks 5 km. How far and in which direction is he from the start?',
    options: ['3 km North', '5 km North', '3 km South', '5 km East'], correct: 0,
    explanation: '5 km East → turn left (North) → 3 km → turn left (West) → 5 km. East and West cancel (both 5 km). Net = 3 km North.',
    estimatedSeconds: 45
  }),
  createMCQ({
    uid: 'tcs-prime-rea-011', subject: 'reasoning', topic: 'coding-decoding',
    subtopic: 'Position Shift Code', difficulty: 'advanced',
    text: 'If CLOUD is coded as DMPVE and RIVER as SJWFS, how is BRAIN coded?',
    options: ['CSBJO', 'CQBHM', 'DSBJO', 'BQZHM'], correct: 0,
    explanation: 'Each letter +1: C→D, L→M, O→P, U→V, D→E ✓. R→S, I→J, V→W, E→F, R→S ✓. BRAIN: B→C, R→S, A→B, I→J, N→O = CSBJO.',
    estimatedSeconds: 50
  }),
  createMCQ({
    uid: 'tcs-prime-rea-012', subject: 'reasoning', topic: 'syllogisms',
    subtopic: 'Three-Statement Syllogism', difficulty: 'advanced',
    text: 'Statements: All cats are dogs. Some dogs are cows. No cow is a horse. Which conclusion definitely follows? I. Some cats are cows. II. Some dogs are not horses.',
    options: ['Only II', 'Only I', 'Both', 'Neither'], correct: 0,
    explanation: 'Cats⊂Dogs. Some dogs∩cows ≠ ∅. Cows∩horses = ∅. I: Cats may or may not overlap with cows — not definite. ✗. II: Those dogs that are cows cannot be horses (since no cow is horse). So some dogs (the cow ones) are definitely not horses. ✓.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-rea-013', subject: 'reasoning', topic: 'inequalities',
    subtopic: 'Coded Symbol Chain', difficulty: 'advanced',
    text: 'If @ means >, # means <, $ means ≥, % means ≤, * means =. Given: P $ Q, Q @ R, R * S, S # T. Which is true?',
    options: ['P > S', 'T > Q', 'S > P', 'R > T'], correct: 0,
    explanation: 'P≥Q, Q>R, R=S, S<T. Chain: P≥Q>R=S. So P>R=S → P>S ✓. T>S but T vs Q unknown. P>S is definitely true.',
    estimatedSeconds: 70
  }),
  createMCQ({
    uid: 'tcs-prime-rea-014', subject: 'reasoning', topic: 'venn-diagrams',
    subtopic: 'Three-Set Inclusion-Exclusion', difficulty: 'advanced',
    text: '100 students: 60 play cricket, 50 football, 40 hockey. 25 play cricket+football, 20 football+hockey, 15 cricket+hockey. 10 play all three. How many play exactly one sport?',
    options: ['50', '40', '60', '30'], correct: 0,
    explanation: 'Only cricket = 60-25-15+10 = 30. Only football = 50-25-20+10 = 15. Only hockey = 40-15-20+10 = 15. Wait: only C = C - (C∩F) - (C∩H) + (C∩F∩H) = 60-25-15+10=30. Only F = 50-25-20+10=15. Only H = 40-15-20+10=15. Exactly one = 30+15+15 = 60. Hmm wait let me recheck: |only C| = |C| - |C∩F| - |C∩H| + |C∩F∩H| = 60-25-15+10=30. |only F| = 50-25-20+10=15. |only H| = 40-15-20+10=15. Total exactly one = 30+15+15=60.',
    options: ['60', '50', '40', '30'], correct: 0,
    explanation: 'Only cricket=60-25-15+10=30. Only football=50-25-20+10=15. Only hockey=40-15-20+10=15. Exactly one sport=30+15+15=60.',
    estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-rea-015', subject: 'reasoning', topic: 'data-sufficiency',
    subtopic: 'Combined Sufficiency', difficulty: 'advanced',
    text: 'Is x > y? I: x² > y². II: x > 0. Which statement(s) are sufficient?',
    options: ['Both together sufficient', 'I alone', 'II alone', 'Neither sufficient'], correct: 0,
    explanation: 'I alone: x²>y² means |x|>|y|, but x=-3,y=2: x²=9>4, yet x<y. Insufficient. II alone: x>0 says nothing about y. Insufficient. Together: x>0 and |x|>|y|. If y≥0: x>y since both positive and |x|>|y|. If y<0: x>0>y. Either way x>y. Sufficient together.',
    estimatedSeconds: 90
  }),
  createMCQ({
    uid: 'tcs-prime-rea-016', subject: 'reasoning', topic: 'logical-deduction',
    subtopic: 'Schedule Deduction', difficulty: 'advanced',
    text: 'Five subjects taught Mon-Fri. English=Wednesday. Chemistry=Friday. Physics before Math before Chemistry. Biology after Math, not on Friday. When is Math taught?',
    options: ['Tuesday', 'Thursday', 'Monday', 'Wednesday'], correct: 0,
    explanation: 'Chem=Fri, Eng=Wed. Remaining: Mon,Tue,Thu for P,M,Bio. P<M (in weekday order). Bio>M, Bio≠Fri. If M=Thu: Bio must be after Thu but not Fri — impossible. If M=Tue: P=Mon, Bio=Thu ✓. If M=Mon: P before Mon — impossible. Math=Tuesday.',
    estimatedSeconds: 80
  }),
  createMCQ({
    uid: 'tcs-prime-rea-017', subject: 'reasoning', topic: 'statement-conclusion',
    subtopic: 'Converse Fallacy', difficulty: 'advanced',
    text: '"All employees who complete certification receive a bonus." I: Ram completed it, so he got a bonus. II: Shyam got a bonus, so he completed it. Which follows?',
    options: ['Only I', 'Only II', 'Both', 'Neither'], correct: 0,
    explanation: 'Statement: Cert → Bonus. I: Ram has cert → bonus (modus ponens) ✓. II: Shyam has bonus → cert? This is affirming the consequent (converse fallacy). Bonus could come from other sources. ✗. Only I follows.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-rea-018', subject: 'reasoning', topic: 'seating-arrangements',
    subtopic: 'Linear 7-Person', difficulty: 'advanced',
    text: 'Seven people P-V sit in a row. T is in position 4. Q is at position 2. P is at the left end. V is at the right end. S is immediately right of T. R is between Q and T. Where does U sit?',
    options: ['Position 6', 'Position 5', 'Position 3', 'Position 1'], correct: 0,
    explanation: 'P=1, Q=2, T=4, V=7, S=5 (right of T). R between Q(2) and T(4) → R=3. Remaining position 6 → U=6.',
    estimatedSeconds: 60
  }),
  createMCQ({
    uid: 'tcs-prime-rea-019', subject: 'reasoning', topic: 'analogies',
    subtopic: 'Tool-Object Relationship', difficulty: 'advanced',
    text: 'Telescope : Stars :: Microscope : ?',
    options: ['Microorganisms', 'Moon', 'Planets', 'Binoculars'], correct: 0,
    explanation: 'Telescope is used to observe distant large objects (stars). Microscope is used to observe tiny objects (microorganisms). Relationship: instrument → what it observes.',
    estimatedSeconds: 25
  }),
  createMCQ({
    uid: 'tcs-prime-rea-020', subject: 'reasoning', topic: 'odd-one-out',
    subtopic: 'Number Property', difficulty: 'advanced',
    text: 'Find the odd one out: 8, 27, 64, 100, 125, 216',
    options: ['100', '8', '27', '216'], correct: 0,
    explanation: '8=2³, 27=3³, 64=4³, 125=5³, 216=6³ are all perfect cubes. 100=10² is a perfect square, not a cube. 100 is the odd one out.',
    estimatedSeconds: 40
  }),
];

module.exports = questions;
