'use strict';
// Proof of concept of the riskiest component (DIP-16): server-side calculation
// of decision outcomes with protection against client tampering.
// Scope of the PoC: in-memory session store and an X-User-Id header instead of
// JWT. PostgreSQL storage and JWT/RBAC are planned in sprints S2-S3.
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const sim = require('./simulation');

function loadScenarios(dir = path.join(__dirname, '..', 'scenarios')) {
  const out = {};
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
    const s = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    out[s.id] = s;
  }
  return out;
}

function createApp({ scenarios = loadScenarios(), store = new Map() } = {}) {
  const app = express();
  app.use(express.json({ limit: '10kb' }));
  app.use(express.static(path.join(__dirname, '..', 'public'))); // demo page (MTR)

  // Stand-in for authentication: every API call must name its user.
  app.use('/api', (req, res, next) => {
    const userId = req.get('X-User-Id');
    if (!userId) return res.status(401).json({ error: 'unauthenticated' });
    req.userId = userId;
    next();
  });

  const onlyKeys = (body, allowed) => body && typeof body === 'object' && !Array.isArray(body)
    && Object.keys(body).every((k) => allowed.includes(k));
  const isMoney = (v) => Number.isInteger(v) && v >= 0 && v <= 100000000;

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  app.get('/api/v1/scenarios', (req, res) => {
    res.json(Object.values(scenarios).map((s) => ({ id: s.id, module: s.module, title: s.title })));
  });

  app.post('/api/v1/sessions', (req, res) => {
    const b = req.body;
    if (!onlyKeys(b, ['scenarioId', 'profile']) || !scenarios[b.scenarioId]) {
      return res.status(400).json({ error: 'invalid_request' });
    }
    const p = b.profile;
    if (!onlyKeys(p, ['income', 'expenses', 'savings', 'debt'])
      || !['income', 'expenses', 'savings', 'debt'].every((k) => isMoney(p[k]))) {
      return res.status(422).json({ error: 'invalid_profile' });
    }
    const scenario = scenarios[b.scenarioId];
    const session = {
      id: crypto.randomUUID(), userId: req.userId, scenarioId: scenario.id,
      profile: { ...p }, state: sim.initialState(p), currentStep: scenario.startStep,
      status: 'active', decisions: [],
    };
    store.set(session.id, session);
    res.status(201).json({ sessionId: session.id, state: session.state, step: sim.publicStep(scenario, session.currentStep) });
  });

  function ownSession(req, res) {
    const session = store.get(req.params.id);
    if (!session) { res.status(404).json({ error: 'not_found' }); return null; }
    if (session.userId !== req.userId) { res.status(403).json({ error: 'forbidden' }); return null; }
    return session;
  }

  // Resume a session after an app restart (FR-8).
  app.get('/api/v1/sessions/:id', (req, res) => {
    const session = ownSession(req, res);
    if (!session) return;
    const scenario = scenarios[session.scenarioId];
    res.json({
      sessionId: session.id, status: session.status, state: session.state,
      step: sim.publicStep(scenario, session.currentStep),
      result: session.status === 'finished' ? sim.summary(session) : null,
    });
  });

  // The client sends only its choice. Any other field (balance, points, ...) is rejected (NFR-4).
  app.post('/api/v1/sessions/:id/decisions', (req, res) => {
    const session = ownSession(req, res);
    if (!session) return;
    const b = req.body;
    if (!onlyKeys(b, ['stepId', 'optionId']) || typeof b.stepId !== 'string' || typeof b.optionId !== 'string') {
      return res.status(400).json({ error: 'only_step_and_option_allowed' });
    }
    const scenario = scenarios[session.scenarioId];
    const out = sim.decide(scenario, session, b.stepId, b.optionId);
    if (out.error) return res.status(out.status).json({ error: out.error });
    const d = out.decision;
    res.json({
      feedback: { good: d.good, points: d.points, error: d.error, why: d.why },
      state: session.state,
      step: sim.publicStep(scenario, session.currentStep),
      result: session.status === 'finished' ? sim.summary(session) : null,
    });
  });

  return app;
}

module.exports = { createApp, loadScenarios };
