'use strict';
// API tests of the PoC. Each test names the requirement it checks.
const request = require('supertest');
const { createApp } = require('../src/app');

const profile = { income: 150000, expenses: 100000, savings: 0, debt: 0 }; // free = 50 000
const asUser = (r, id = 'student-1') => r.set('X-User-Id', id);

async function start(app, p = profile, user) {
  const res = await asUser(request(app).post('/api/v1/sessions'), user).send({ scenarioId: 'end-of-month', profile: p });
  expect(res.status).toBe(201);
  return res.body;
}
const decide = (app, id, body, user) => asUser(request(app).post(`/api/v1/sessions/${id}/decisions`), user).send(body);

describe('session flow (FR-4, FR-7, FR-9)', () => {
  test('start: state is computed by the server from the profile', async () => {
    const app = createApp();
    const s = await start(app);
    expect(s.state).toEqual({ balance: 50000, savings: 0, debt: 0, points: 0 });
    expect(s.step.id).toBe('allocate');
    expect(s.step.options.map((o) => o.id)).toEqual(['spend-all', 'save-10', 'keep-on-card']);
    // Effects and scores are not exposed to the client.
    expect(s.step.options[0]).not.toHaveProperty('effect');
    expect(s.step.options[0]).not.toHaveProperty('points');
  });

  test('good path: save 10%, then pay the repair from own money', async () => {
    const app = createApp();
    const s = await start(app);
    let r = await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10' });
    expect(r.status).toBe(200);
    expect(r.body.state).toEqual({ balance: 45000, savings: 5000, debt: 0, points: 10 });
    expect(r.body.feedback.good).toBe(true);
    expect(r.body.feedback.why.length).toBeGreaterThan(0); // FR-7
    r = await decide(app, s.sessionId, { stepId: 'phone-repair', optionId: 'pay-own' });
    // 18 000: 5 000 from savings, 13 000 from the card
    expect(r.body.state).toEqual({ balance: 32000, savings: 0, debt: 0, points: 18 });
    expect(r.body.step).toBeNull();
    expect(r.body.result).toEqual({ state: r.body.state, goodDecisions: 2, totalDecisions: 2, errors: [] });
  });

  test('micro-loan adds principal plus interest computed by the finance module (1 620)', async () => {
    const app = createApp();
    const s = await start(app);
    await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'spend-all' });
    const r = await decide(app, s.sessionId, { stepId: 'phone-repair', optionId: 'micro-loan' });
    expect(r.body.state).toEqual({ balance: 0, savings: 0, debt: 19620, points: -15 });
    expect(r.body.result.errors).toEqual(['no_reserve', 'unjustified_borrowing']); // FR-12
  });

  test('"0%" instalment adds the full price as debt', async () => {
    const app = createApp();
    const s = await start(app);
    await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'keep-on-card' });
    const r = await decide(app, s.sessionId, { stepId: 'phone-repair', optionId: 'installment' });
    expect(r.body.state).toEqual({ balance: 50000, savings: 0, debt: 18000, points: -1 });
  });

  test('paying with too little money turns the shortfall into debt', async () => {
    const app = createApp();
    const s = await start(app, { income: 110000, expenses: 100000, savings: 2000, debt: 0 }); // free = 10 000
    await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'keep-on-card' });
    const r = await decide(app, s.sessionId, { stepId: 'phone-repair', optionId: 'pay-own' });
    expect(r.body.state).toEqual({ balance: 0, savings: 0, debt: 6000, points: 10 });
  });
});

describe('protection against client tampering (NFR-4)', () => {
  test('a decision that carries a balance is rejected and the state does not change', async () => {
    const app = createApp();
    const s = await start(app);
    const r = await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10', balance: 999999 });
    expect(r.status).toBe(400);
    const g = await asUser(request(app).get(`/api/v1/sessions/${s.sessionId}`));
    expect(g.body.state).toEqual({ balance: 50000, savings: 0, debt: 0, points: 0 });
  });

  test('points sent by the client are rejected', async () => {
    const app = createApp();
    const s = await start(app);
    const r = await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10', points: 100 });
    expect(r.status).toBe(400);
  });

  test('replaying an old step is rejected (409)', async () => {
    const app = createApp();
    const s = await start(app);
    await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10' });
    const r = await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10' });
    expect(r.status).toBe(409);
  });

  test('unknown option is rejected (400)', async () => {
    const app = createApp();
    const s = await start(app);
    expect((await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'win-lottery' })).status).toBe(400);
  });

  test('a finished session accepts no more decisions (409)', async () => {
    const app = createApp();
    const s = await start(app);
    await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10' });
    await decide(app, s.sessionId, { stepId: 'phone-repair', optionId: 'pay-own' });
    expect((await decide(app, s.sessionId, { stepId: 'phone-repair', optionId: 'pay-own' })).status).toBe(409);
  });

  test('invalid profile values are rejected (422)', async () => {
    const app = createApp();
    const r = await asUser(request(app).post('/api/v1/sessions')).send({ scenarioId: 'end-of-month', profile: { ...profile, income: -5 } });
    expect(r.status).toBe(422);
  });
});

describe('access and resume (FR-2, FR-8)', () => {
  test('request without a user is rejected (401)', async () => {
    const r = await request(createApp()).get('/api/v1/scenarios');
    expect(r.status).toBe(401);
  });

  test("another user's session is forbidden (403)", async () => {
    const app = createApp();
    const s = await start(app, profile, 'student-1');
    const r = await asUser(request(app).get(`/api/v1/sessions/${s.sessionId}`), 'student-2');
    expect(r.status).toBe(403);
    const d = await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10' }, 'student-2');
    expect(d.status).toBe(403);
  });

  test('session resumes from the same step after a restart of the client', async () => {
    const app = createApp();
    const s = await start(app);
    await decide(app, s.sessionId, { stepId: 'allocate', optionId: 'save-10' });
    const g = await asUser(request(app).get(`/api/v1/sessions/${s.sessionId}`));
    expect(g.status).toBe(200);
    expect(g.body.status).toBe('active');
    expect(g.body.step.id).toBe('phone-repair');
    expect(g.body.state.savings).toBe(5000);
  });

  test('unknown session returns 404', async () => {
    const r = await asUser(request(createApp()).get('/api/v1/sessions/nope'));
    expect(r.status).toBe(404);
  });

  test('scenario list is available to an authenticated user', async () => {
    const r = await asUser(request(createApp()).get('/api/v1/scenarios'));
    expect(r.body).toEqual([{ id: 'end-of-month', module: 'budget', title: expect.any(String) }]);
  });
});

describe('demo page (MTR)', () => {
  test('is served without a user and does not open the API', async () => {
    const app = createApp();
    const page = await request(app).get('/');
    expect(page.status).toBe(200);
    expect(page.text).toContain('Конец месяца');
    expect((await request(app).get('/api/v1/scenarios')).status).toBe(401);
  });
});
