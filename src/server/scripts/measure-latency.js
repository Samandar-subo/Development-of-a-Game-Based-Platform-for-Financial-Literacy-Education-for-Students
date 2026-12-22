'use strict';
// Indicative latency of the decision endpoint (NFR-1 precursor).
// Usage: node scripts/measure-latency.js [concurrency] [sessionsPerWorker]
// Runs an in-process server on a random port, loopback only, in-memory store.
const { createApp } = require('../src/app');

const concurrency = Number(process.argv[2]) || 50;
const perWorker = Number(process.argv[3]) || 40;

async function main() {
  const server = createApp().listen(0);
  const base = `http://127.0.0.1:${server.address().port}/api/v1`;
  const headers = { 'Content-Type': 'application/json', 'X-User-Id': 'load' };
  const times = [];
  const post = async (url, body) => {
    const t0 = process.hrtime.bigint();
    const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    const json = await res.json();
    times.push(Number(process.hrtime.bigint() - t0) / 1e6);
    if (!res.ok) throw new Error(`${res.status} ${JSON.stringify(json)}`);
    return json;
  };
  const worker = async () => {
    for (let i = 0; i < perWorker; i++) {
      const s = await post(`${base}/sessions`, { scenarioId: 'end-of-month', profile: { income: 150000, expenses: 100000, savings: 0, debt: 0 } });
      await post(`${base}/sessions/${s.sessionId}/decisions`, { stepId: 'allocate', optionId: 'save-10' });
      await post(`${base}/sessions/${s.sessionId}/decisions`, { stepId: 'phone-repair', optionId: 'pay-own' });
    }
  };
  const t0 = Date.now();
  await Promise.all(Array.from({ length: concurrency }, worker));
  const wall = (Date.now() - t0) / 1000;
  server.close();
  times.sort((a, b) => a - b);
  const q = (p) => times[Math.min(times.length - 1, Math.floor(p * times.length))].toFixed(1);
  console.log(JSON.stringify({ concurrency, requests: times.length, wallSeconds: wall, medianMs: q(0.5), p95Ms: q(0.95), maxMs: times[times.length - 1].toFixed(1), node: process.version }));
}
main().catch((e) => { console.error(e); process.exit(1); });
