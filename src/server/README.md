# Server: simulation service proof of concept (DIP-16)

The riskiest part of the project is the server-side calculation of decision
outcomes: the formulas must match the reference values, and the client must not
be able to change balances or points. This PoC checks both before the full
server is built.

## What is in the PoC

| Part | File | Requirements |
|---|---|---|
| Financial formulas (instalment, annuity, credit card, micro-loan, inflation, deposit, pyramid) | `src/finance.js` | FR-5, FR-18 |
| Scenario engine: applies the effect of a choice to the session state | `src/simulation.js` | FR-4, FR-7, FR-9 |
| Declarative scenario "End of the month" (same as the Flutter client and prototype s1) | `scenarios/end-of-month.json` | FR-4, FR-12 |
| REST API: start, decide, resume; only `{stepId, optionId}` accepted | `src/app.js`, `openapi.yaml` | FR-2, FR-8, FR-9, NFR-4 |
| Tests (Jest + Supertest) | `test/` | S1–S4 |
| Latency script | `scripts/measure-latency.js` | NFR-1 (indicative) |

Not in the PoC (planned): PostgreSQL storage (in-memory `Map` now), JWT and roles
(`X-User-Id` header now), Teacher Mode, Docker.

## Run

```bash
cd src/server
npm ci
npm test              # 29 tests
npm run coverage      # coverage report
npm start             # http://localhost:3000 (demo page)
node scripts/measure-latency.js 50 40
```

## Example

```bash
curl -s -X POST localhost:3000/api/v1/sessions \
  -H 'Content-Type: application/json' -H 'X-User-Id: student-1' \
  -d '{"scenarioId":"end-of-month","profile":{"income":150000,"expenses":100000,"savings":0,"debt":0}}'
# -> 201 {"sessionId":"…","state":{"balance":50000,"savings":0,"debt":0,"points":0},"step":{"id":"allocate",…}}

curl -s -X POST localhost:3000/api/v1/sessions/<id>/decisions \
  -H 'Content-Type: application/json' -H 'X-User-Id: student-1' \
  -d '{"stepId":"allocate","optionId":"save-10"}'
# -> 200 {"feedback":{"good":true,"points":10,…},"state":{"balance":45000,"savings":5000,"debt":0,"points":10},…}

curl -s -X POST localhost:3000/api/v1/sessions/<id>/decisions \
  -H 'Content-Type: application/json' -H 'X-User-Id: student-1' \
  -d '{"stepId":"phone-repair","optionId":"pay-own","balance":999999}'
# -> 400 {"error":"only_step_and_option_allowed"}
```
