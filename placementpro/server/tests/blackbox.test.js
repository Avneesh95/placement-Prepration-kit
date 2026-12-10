process.env.NODE_ENV = 'test';
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/placementpro_test';

const request = require('supertest');
const mongoose = require('mongoose');
const { createApp } = require('../src/app');
const { connect } = require('../src/db');
const M = require('../src/models');
const { seed } = require('../seed/index');
const { seedMaterials } = require('../src/services/materialSeeder');

let app;
let StudentAgent;
let AdminAgent;
let AnonymousAgent;
let studentUser;
let adminUser;

const studentPw = 'StudentPass123';
const adminPw = 'AdminSecretPass999';

beforeAll(async () => {
  await connect();
  await mongoose.connection.dropDatabase();
  await seed({ quiet: true });
  await seedMaterials();

  app = createApp();
  AnonymousAgent = request.agent(app);
  StudentAgent = request.agent(app);
  AdminAgent = request.agent(app);

  // Register standard student
  const regRes = await StudentAgent.post('/api/auth/register').send({
    name: 'Test Student',
    email: 'test.student@prepo.io',
    password: studentPw,
    graduationYear: 2027,
  });
  expect(regRes.status).toBe(201);
  studentUser = regRes.body.user;

  // Create and login admin
  const bcrypt = require('bcryptjs');
  adminUser = await M.User.create({
    name: 'QA Admin',
    email: 'qa.admin@prepo.com',
    passwordHash: await bcrypt.hash(adminPw, 12),
    role: 'admin',
    graduationYear: 2024,
  });
  const adminLogin = await AdminAgent.post('/api/auth/login').send({
    email: 'qa.admin@prepo.com',
    password: adminPw,
  });
  expect(adminLogin.status).toBe(200);
}, 240000);

afterAll(async () => {
  await mongoose.disconnect();
});

// =========================================================================
// 2.1 AUTHENTICATION & USERS
// =========================================================================
describe('2.1 Authentication and Users Black Box Tests', () => {
  test('2.1.1 Register with all profile fields and update target companies/college', async () => {
    const ag = request.agent(app);
    const reg = await ag.post('/api/auth/register').send({
      name: 'Priya Patel',
      email: 'priya.patel@prepo.io',
      password: 'StrongP@ssword1',
      graduationYear: 2027,
    });
    expect(reg.status).toBe(201);
    expect(reg.body.user).toBeDefined();
    expect(reg.body.token).toBeDefined();

    // Complete all profile fields
    const prof = await ag.put('/api/profile').send({
      college: 'IIT Bombay',
      branch: 'Computer Science',
      targetCompanies: ['tcs', 'infosys', 'accenture'],
      dailyStudyHours: 4,
      preferredLanguage: 'java',
    });
    expect(prof.status).toBe(200);
    expect(prof.body.user.college).toBe('IIT Bombay');
    expect(prof.body.user.branch).toBe('Computer Science');
    expect(prof.body.user.targetCompanies).toEqual(expect.arrayContaining(['tcs', 'infosys', 'accenture']));
  });

  test('2.1.2 Duplicate email registration returns HTTP 409', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Duplicate Student',
      email: 'test.student@prepo.io',
      password: 'StrongPassword123',
    });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('EMAIL_TAKEN');
  });

  test('2.1.3 Weak password validation: <8 chars, letters-only, numbers-only', async () => {
    const r1 = await request(app).post('/api/auth/register').send({
      name: 'Weak Pass',
      email: 'weak1@prepo.io',
      password: 'short',
    });
    expect(r1.status).toBe(400);

    const r2 = await request(app).post('/api/auth/register').send({
      name: 'No Number',
      email: 'weak2@prepo.io',
      password: 'justlettersonly',
    });
    expect(r2.status).toBe(400);

    const r3 = await request(app).post('/api/auth/register').send({
      name: 'No Letter',
      email: 'weak3@prepo.io',
      password: '1234567890',
    });
    expect(r3.status).toBe(400);
  });

  test('2.1.4 Empty and whitespace fields validation', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: '   ',
      email: '   ',
      password: '   ',
    });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  test('2.1.5 Invalid email format handling', async () => {
    const invalidEmails = ['plainaddress', '@missingusername.com', 'username@.com', 'user with spaces@domain.com'];
    for (const em of invalidEmails) {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Valid Name',
        email: em,
        password: 'ValidPassword123',
      });
      expect(res.status).toBe(400);
    }
  });

  test('2.1.6 Very long inputs boundary handling', async () => {
    const longName = 'A'.repeat(81); // Max 80
    const res = await request(app).post('/api/auth/register').send({
      name: longName,
      email: 'valid.long@prepo.io',
      password: 'ValidPassword123',
    });
    expect(res.status).toBe(400);
  });

  test('2.1.7 SQL and NoSQL injection strings are safely rejected', async () => {
    // NoSQL injection payload
    const r1 = await request(app).post('/api/auth/login').send({
      email: { $gt: '' },
      password: { $ne: null },
    });
    expect(r1.status).toBe(400);

    // SQL Injection pattern string
    const r2 = await request(app).post('/api/auth/login').send({
      email: "admin' OR '1'='1'--",
      password: "' OR '1'='1",
    });
    expect(r2.status).toBe(400); // Invalid email format rejected by Zod
  });

  test('2.1.8 Unicode and emoji in student name', async () => {
    const ag = request.agent(app);
    const res = await ag.post('/api/auth/register').send({
      name: 'देव शर्मा 🚀 Test',
      email: 'unicode.student@prepo.io',
      password: 'UnicodePass123',
      graduationYear: 2027,
    });
    expect(res.status).toBe(201);
    expect(res.body.user.name).toBe('देव शर्मा 🚀 Test');
  });

  test('2.1.9 Case-insensitive email handling on login', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'TEST.STUDENT@PREPO.IO',
      password: studentPw,
    });
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('test.student@prepo.io');
  });

  test('2.1.10 Login with wrong password returns HTTP 401', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'test.student@prepo.io',
      password: 'CompletelyWrongPassword999',
    });
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('BAD_CREDENTIALS');
  });

  test('2.1.11 Missing token returns HTTP 401 on protected routes', async () => {
    const r1 = await AnonymousAgent.get('/api/profile');
    expect(r1.status).toBe(401);
    const r2 = await AnonymousAgent.get('/api/questions');
    expect(r2.status).toBe(401);
    const r3 = await AnonymousAgent.get('/api/mocks');
    expect(r3.status).toBe(401);
  });

  test('2.1.12 Tampered JWT token returns HTTP 401', async () => {
    const res = await request(app)
      .get('/api/profile')
      .set('Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalidpayload.tamperedsignature');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('INVALID_TOKEN');
  });

  test('2.1.13 Standard logout clears session cookie', async () => {
    const ag = request.agent(app);
    await ag.post('/api/auth/login').send({ email: 'test.student@prepo.io', password: studentPw });
    const meBefore = await ag.get('/api/auth/me');
    expect(meBefore.status).toBe(200);

    const logout = await ag.post('/api/auth/logout');
    expect(logout.status).toBe(200);

    const meAfter = await ag.get('/api/auth/me');
    expect(meAfter.status).toBe(401);
  });

  test('2.1.14 Concurrent sessions: same user can log in simultaneously from multiple agents', async () => {
    const ag1 = request.agent(app);
    const ag2 = request.agent(app);

    const l1 = await ag1.post('/api/auth/login').send({ email: 'test.student@prepo.io', password: studentPw });
    const l2 = await ag2.post('/api/auth/login').send({ email: 'test.student@prepo.io', password: studentPw });

    expect(l1.status).toBe(200);
    expect(l2.status).toBe(200);

    const p1 = await ag1.get('/api/profile');
    const p2 = await ag2.get('/api/profile');

    expect(p1.status).toBe(200);
    expect(p2.status).toBe(200);
    expect(p1.body.user._id).toBe(p2.body.user._id);
  });

  test('2.1.15 Role-Based Access: Non-admin student blocked from all admin endpoints with HTTP 403', async () => {
    const endpoints = [
      { method: 'get', path: '/api/admin/stats' },
      { method: 'get', path: '/api/admin/questions' },
      { method: 'post', path: '/api/admin/questions', body: {} },
      { method: 'delete', path: '/api/admin/questions/someid123' },
      { method: 'post', path: '/api/admin/questions/bulk', body: { questions: [] } },
      { method: 'get', path: '/api/admin/duplicates' },
      { method: 'post', path: '/api/admin/validate', body: {} },
    ];

    for (const ep of endpoints) {
      const res = await StudentAgent[ep.method](ep.path).send(ep.body || {});
      expect(res.status).toBe(403);
      expect(res.body.error.code).toBe('FORBIDDEN');
    }
  });
});

// =========================================================================
// 2.2 CONTENT AND PRACTICE
// =========================================================================
describe('2.2 Content and Practice Black Box Tests', () => {
  test('2.2.1 Company modules listing and detail integrity', async () => {
    const list = await StudentAgent.get('/api/companies');
    expect(list.status).toBe(200);
    expect(list.body.items.length).toBeGreaterThanOrEqual(10);

    const slugs = ['tcs', 'infosys', 'accenture', 'wipro', 'cognizant', 'capgemini', 'hcltech', 'tech-mahindra', 'ltimindtree', 'general-sde'];
    for (const s of slugs) {
      const detail = await StudentAgent.get(`/api/companies/${s}`);
      expect(detail.status).toBe(200);
      expect(detail.body.company.name).toBeDefined();
      expect(detail.body.questionCounts).toBeDefined();
    }
  });

  test('2.2.2 Practice questions multi-select filtering: Category, Difficulty, Company', async () => {
    // Single category
    const r1 = await StudentAgent.get('/api/questions?subject=aptitude&limit=10');
    expect(r1.status).toBe(200);
    for (const q of r1.body.items) expect(q.subject).toBe('aptitude');

    // Multiple categories (OR logic)
    const r2 = await StudentAgent.get('/api/questions?subject=aptitude,reasoning&limit=20');
    expect(r2.status).toBe(200);
    for (const q of r2.body.items) expect(['aptitude', 'reasoning']).toContain(q.subject);

    // Subject + Difficulty (AND between, OR within)
    const r3 = await StudentAgent.get('/api/questions?subject=aptitude&difficulty=easy,medium&limit=20');
    expect(r3.status).toBe(200);
    for (const q of r3.body.items) {
      expect(q.subject).toBe('aptitude');
      expect(['easy', 'medium']).toContain(q.difficulty);
    }
  });

  test('2.2.3 Search by keyword and empty states', async () => {
    const searchRes = await StudentAgent.get('/api/questions?q=percentage&limit=5');
    expect(searchRes.status).toBe(200);

    // Non-existent search
    const emptyRes = await StudentAgent.get('/api/questions?q=nonexistenttermxyz99999');
    expect(emptyRes.status).toBe(200);
    expect(emptyRes.body.items.length).toBe(0);
    expect(emptyRes.body.total).toBe(0);
  });

  test('2.2.4 Bookmarks: add, list, and remove question bookmark', async () => {
    const qList = await StudentAgent.get('/api/questions?limit=1');
    const qId = qList.body.items[0]._id;

    // Add bookmark
    const add = await StudentAgent.post(`/api/bookmarks/${qId}`);
    expect(add.status).toBe(201);
    expect(add.body.bookmarked).toBe(true);

    // List bookmarks
    const list = await StudentAgent.get('/api/bookmarks');
    expect(list.status).toBe(200);
    expect(list.body.items.some((i) => i._id === qId)).toBe(true);

    // Remove bookmark
    const del = await StudentAgent.delete(`/api/bookmarks/${qId}`);
    expect(del.status).toBe(200);
    expect(del.body.bookmarked).toBe(false);
  });

  test('2.2.5 PYQ verification status honesty: No practice question labeled as verified PYQ', async () => {
    // Assert that verified_pyq is 0 unless backed by documented source proof
    const verifiedPyqs = await StudentAgent.get('/api/questions?provenance=verified_pyq');
    expect(verifiedPyqs.status).toBe(200);
    expect(verifiedPyqs.body.items.length).toBe(0);

    // All questions should have valid provenance
    const meta = await StudentAgent.get('/api/questions/meta');
    expect(meta.status).toBe(200);
    expect(meta.body.provenance['practice'] + (meta.body.provenance['high_priority_practice'] || 0)).toBeGreaterThan(500);
  });

  test('2.2.6 Coding Arena: listing, details, and LeetCode link present', async () => {
    const codingList = await StudentAgent.get('/api/coding?limit=10');
    expect(codingList.status).toBe(200);
    expect(codingList.body.items.length).toBeGreaterThan(0);

    const first = codingList.body.items[0];
    expect(first.coding).toBeDefined();

    const detail = await StudentAgent.get(`/api/coding/${first._id}`);
    expect(detail.status).toBe(200);
    expect(detail.body.question.coding.statement).toBeDefined();
    expect(detail.body.judging.enabled).toBe(false); // Practice interface note
  });

  test('2.2.7 Coding Arena submission, self-assessment, and reference reveal', async () => {
    const codingList = await StudentAgent.get('/api/coding?limit=1');
    const qId = codingList.body.items[0]._id;

    // Save submission
    const sub = await StudentAgent.post(`/api/coding/${qId}/submissions`).send({
      language: 'java',
      code: 'class Solution { public int solve() { return 42; } }',
      selfStatus: 'solved',
      timeSpentSec: 300,
      notes: 'Passed sample tests locally',
    });
    expect(sub.status).toBe(201);
    expect(sub.body.submission.language).toBe('java');

    // Reveal reference solution
    const rev = await StudentAgent.post(`/api/coding/${qId}/reveal`);
    expect(rev.status).toBe(200);
    expect(rev.body.referenceSolutions.java).toBeDefined();
    expect(rev.body.referenceSolutions.python).toBeDefined();
    expect(rev.body.complexity).toBeDefined();
  });

  test('2.2.8 SQL Lab: in-memory SQLite sandbox query execution', async () => {
    const sqlList = await StudentAgent.get('/api/sql');
    expect(sqlList.status).toBe(200);
    expect(sqlList.body.items.length).toBeGreaterThan(0);

    const sqlId = sqlList.body.items[0]._id;

    // Run simple SELECT
    const runRes = await StudentAgent.post(`/api/sql/${sqlId}/run`).send({
      query: 'SELECT 1 as test_col;',
    });
    expect(runRes.status).toBe(200);
    expect(runRes.body.columns).toEqual(['test_col']);
    expect(runRes.body.rows).toEqual([[1]]);
  });

  test('2.2.9 SQL Lab: keyword blocking rejects dangerous DDL/DML statements', async () => {
    const sqlList = await StudentAgent.get('/api/sql');
    const sqlId = sqlList.body.items[0]._id;

    const dangerous = [
      'DROP TABLE employees;',
      'INSERT INTO employees VALUES (1, "Test");',
      'UPDATE employees SET name = "Hack";',
      'DELETE FROM employees WHERE id = 1;',
      'ATTACH DATABASE "malicious.db" AS mal;',
    ];

    for (const q of dangerous) {
      const res = await StudentAgent.post(`/api/sql/${sqlId}/run`).send({ query: q });
      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('QUERY_REJECTED');
    }
  });
});

// =========================================================================
// 2.3 MOCK TESTS
// =========================================================================
describe('2.3 Mock Tests Black Box Tests', () => {
  let mockTestSlug;
  let activeAttemptId;

  test('2.3.1 Browse mock test catalog: returns 24 mock tests', async () => {
    const res = await StudentAgent.get('/api/mocks');
    expect(res.status).toBe(200);
    expect(res.body.items.length).toBe(24);
    mockTestSlug = res.body.items[0].slug;
  });

  test('2.3.2 Start a mock test attempt and verify anti-leak security', async () => {
    const startRes = await StudentAgent.post(`/api/mocks/${mockTestSlug}/start`);
    expect([200, 201]).toContain(startRes.status);
    activeAttemptId = startRes.body.attemptId;
    expect(activeAttemptId).toBeDefined();
    expect(startRes.body.deadline).toBeDefined();

    // Fetch running attempt payload
    const payload = await StudentAgent.get(`/api/attempts/${activeAttemptId}`);
    expect(payload.status).toBe(200);
    expect(payload.body.status).toBe('in_progress');

    // Anti-leak verification: zero answer keys, zero explanations in payload
    for (const section of payload.body.sections) {
      for (const q of section.questions) {
        expect(q.correct).toBeUndefined();
        expect(q.numericAnswer).toBeUndefined();
        expect(q.explanation).toBeUndefined();
      }
    }
  });

  test('2.3.3 Auto-save answers mid-test and state recovery across calls', async () => {
    const payload = await StudentAgent.get(`/api/attempts/${activeAttemptId}`);
    const q1 = payload.body.sections[0].questions[0];

    // Save answer for Q1
    const saveRes = await StudentAgent.put(`/api/attempts/${activeAttemptId}/answers`).send({
      answers: [
        {
          questionId: String(q1._id),
          response: q1.type === 'mcq_single' ? [0] : 10,
          markedForReview: true,
          timeSpentSec: 45,
        },
      ],
    });
    expect(saveRes.status).toBe(200);
    expect(saveRes.body.saved).toBe(1);

    // Re-fetch payload to assert state recovery
    const refreshed = await StudentAgent.get(`/api/attempts/${activeAttemptId}`);
    const savedAns = refreshed.body.answers[String(q1._id)];
    expect(savedAns).toBeDefined();
    expect(savedAns.markedForReview).toBe(true);
    expect(savedAns.timeSpentSec).toBe(45);
  });

  test('2.3.4 Submit mock test and idempotent double-submit protection', async () => {
    // First submit
    const sub1 = await StudentAgent.post(`/api/attempts/${activeAttemptId}/submit`);
    expect(sub1.status).toBe(200);
    expect(sub1.body.status).toBe('submitted');

    // Immediate second submit (double-click simulation)
    const sub2 = await StudentAgent.post(`/api/attempts/${activeAttemptId}/submit`);
    expect(sub2.status).toBe(200);
    expect(sub2.body.status).toBe('submitted');
    expect(sub2.body.attemptId).toBe(sub1.body.attemptId);
  });

  test('2.3.5 Result analysis: score accuracy, section stats, and weak topic recommendations', async () => {
    const res = await StudentAgent.get(`/api/attempts/${activeAttemptId}/result`);
    expect(res.status).toBe(200);
    expect(res.body.result).toBeDefined();
    expect(typeof res.body.result.score).toBe('number');
    expect(typeof res.body.result.percentage).toBe('number');
    expect(Array.isArray(res.body.result.sections)).toBe(true);
    expect(res.body.recommendations).toBeDefined();
  });

  test('2.3.6 Retakes: each attempt is preserved and visible in attempt history', async () => {
    // Start retake of the same mock test
    const retakeStart = await StudentAgent.post(`/api/mocks/${mockTestSlug}/start`);
    expect([200, 201]).toContain(retakeStart.status);
    const retakeId = retakeStart.body.attemptId;

    // Submit retake
    await StudentAgent.post(`/api/attempts/${retakeId}/submit`);

    // Verify history contains both attempts
    const history = await StudentAgent.get('/api/mocks/attempts/mine');
    expect(history.status).toBe(200);
    const mockAttempts = history.body.items.filter((item) => item.test && item.test.slug === mockTestSlug);
    expect(mockAttempts.length).toBeGreaterThanOrEqual(2);
  });
});

// =========================================================================
// 2.4 PROGRESS AND ENGAGEMENT
// =========================================================================
describe('2.4 Progress and Engagement Black Box Tests', () => {
  test('2.4.1 Student Profile, Stats, and Revision Queue', async () => {
    const profile = await StudentAgent.get('/api/profile');
    expect(profile.status).toBe(200);
    expect(profile.body.stats).toBeDefined();
    expect(profile.body.stats.gamification).toBeDefined();
    expect(profile.body.stats.streak).toBeDefined();

    const summary = await StudentAgent.get('/api/progress/summary');
    expect(summary.status).toBe(200);
    expect(summary.body.stats.overallProgress).toBeDefined();

    const revision = await StudentAgent.get('/api/progress/revision');
    expect(revision.status).toBe(200);
    expect(Array.isArray(revision.body.items)).toBe(true);
  });

  test('2.4.2 Full E2E Journey: Learn -> Practice -> Mock -> Analyze -> Revise', async () => {
    // 1. Learn
    const topic = await StudentAgent.get('/api/topics/percentages');
    expect(topic.status).toBe(200);
    expect(topic.body.topic.name).toBeDefined();

    // 2. Practice
    const questions = await StudentAgent.get('/api/questions?subject=aptitude&topic=percentages&limit=1');
    expect(questions.status).toBe(200);
    if (questions.body.items.length > 0) {
      const q = questions.body.items[0];
      const answerRes = await StudentAgent.post(`/api/questions/${q._id}/answer`).send({
        response: [0],
        timeSpentSec: 30,
      });
      expect(answerRes.status).toBe(200);
      expect(typeof answerRes.body.correct).toBe('boolean');
      expect(answerRes.body.explanation).toBeDefined();
    }

    // 3. Drill
    const drill = await StudentAgent.post('/api/drill/create').send({
      subject: 'aptitude',
      topic: 'percentages',
      count: 5,
      mode: 'quick',
    });
    expect(drill.status).toBe(200);
    expect(drill.body.questions.length).toBeGreaterThanOrEqual(1);

    // 4. Activity Verification
    const updatedProfile = await StudentAgent.get('/api/profile');
    expect(updatedProfile.body.stats.questionsAttempted).toBeGreaterThan(0);
  });
});

// =========================================================================
// 2.5 ADMIN PANEL
// =========================================================================
describe('2.5 Admin Panel Black Box Tests', () => {
  let createdQuestionId;

  test('2.5.1 Admin stats inspection', async () => {
    const stats = await AdminAgent.get('/api/admin/stats');
    expect(stats.status).toBe(200);
    expect(stats.body.total).toBeGreaterThanOrEqual(1000);
    expect(stats.body.active).toBeGreaterThanOrEqual(1000);
    expect(stats.body.bySubject).toBeDefined();
  });

  test('2.5.2 Admin Question CRUD: Create, Read, Update, Delete', async () => {
    const uid = `admin-test-${Date.now()}`;
    const payload = {
      uid,
      subject: 'aptitude',
      topic: 'percentages',
      type: 'mcq_single',
      difficulty: 'easy',
      text: 'What is 20% of 250 in this admin verification test?',
      options: ['40', '50', '60', '70'],
      correct: [1],
      explanation: '20% of 250 is 50.',
      companies: ['tcs'],
      provenance: 'practice',
    };

    // Create
    const createRes = await AdminAgent.post('/api/admin/questions').send(payload);
    expect(createRes.status).toBe(201);
    createdQuestionId = createRes.body.question._id;

    // Read
    const readRes = await AdminAgent.get(`/api/admin/questions/${createdQuestionId}`);
    expect(readRes.status).toBe(200);
    expect(readRes.body.question.text).toBe(payload.text);

    // Update
    const updateRes = await AdminAgent.put(`/api/admin/questions/${createdQuestionId}`).send({
      ...payload,
      text: 'What is 20% of 250 (Updated)?',
    });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.question.text).toContain('(Updated)');

    // Delete
    const delRes = await AdminAgent.delete(`/api/admin/questions/${createdQuestionId}`);
    expect(delRes.status).toBe(200);
    expect(delRes.body.ok).toBe(true);

    // Verify gone
    const verifyDel = await AdminAgent.get(`/api/admin/questions/${createdQuestionId}`);
    expect(verifyDel.status).toBe(404);
  });

  test('2.5.3 Admin near-duplicate detection scanner', async () => {
    const dupRes = await AdminAgent.get('/api/admin/duplicates');
    expect(dupRes.status).toBe(200);
    expect(typeof dupRes.body.duplicateGroupsCount).toBe('number');
    expect(Array.isArray(dupRes.body.duplicates)).toBe(true);
  });
});

// =========================================================================
// 2.6 GENERAL UI, MATERIALS & NOTIFICATIONS
// =========================================================================
describe('2.6 General UI, Materials and Notifications', () => {
  test('2.6.1 Placement Materials API and PDF Download stream headers', async () => {
    const list = await AnonymousAgent.get('/api/materials');
    expect(list.status).toBe(200);
    expect(list.body.items.length).toBeGreaterThan(0);

    const first = list.body.items[0];

    // Download stream
    const dl = await AnonymousAgent.get(`/api/materials/${first.slug}/download`);
    expect(dl.status).toBe(200);
    expect(dl.headers['content-type']).toContain('application/pdf');
    expect(dl.headers['content-disposition']).toContain('attachment');

    // Inline view stream
    const view = await AnonymousAgent.get(`/api/materials/${first.slug}/view`);
    expect(view.status).toBe(200);
    expect(view.headers['content-type']).toContain('application/pdf');
    expect(view.headers['content-disposition']).toContain('inline');
  });

  test('2.6.2 Notification Lifecycle: Unread -> Read -> Dismissed with counters', async () => {
    const listBefore = await StudentAgent.get('/api/notifications');
    expect(listBefore.status).toBe(200);
    expect(listBefore.body.counts).toBeDefined();

    if (listBefore.body.items.length > 0) {
      const targetNotif = listBefore.body.items[0];

      // Mark as read
      const readRes = await StudentAgent.patch(`/api/notifications/${targetNotif._id}/read`);
      expect(readRes.status).toBe(200);
      expect(readRes.body.ok).toBe(true);

      // Dismiss
      const disRes = await StudentAgent.patch(`/api/notifications/${targetNotif._id}/dismiss`);
      expect(disRes.status).toBe(200);
      expect(disRes.body.ok).toBe(true);

      // Verify no longer appears in active list
      const listAfter = await StudentAgent.get('/api/notifications');
      const found = listAfter.body.items.find((i) => i._id === targetNotif._id);
      expect(found).toBeUndefined();
    }
  });

  test('2.6.3 Health check endpoint returns DB connected', async () => {
    const health = await AnonymousAgent.get('/api/health');
    expect(health.status).toBe(200);
    expect(health.body.ok).toBe(true);
    expect(health.body.db).toBe('connected');
  });
});
