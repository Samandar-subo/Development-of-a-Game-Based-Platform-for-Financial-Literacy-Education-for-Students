# 6. Verification and evaluation plan (v2)

Replaces docs/08_verification_plan.md for the course; reference values stay in tests/fixtures/calculations.json.

## 6.1. Test plan
| Level | What | Tool / when | Tests |
|---|---|---|---|
| Unit (server) | Formulas, effects, validation | Jest, every PR | AT-05, AT-18, NAT-08 |
| API / integration | Auth, roles, sessions, decisions, resume, Teacher Mode | Jest + Supertest, PostgreSQL test DB | AT-01, 02, 04, 06–13, 16, 19, 20 |
| Security | Tampering, other user's data, SQL injection, bcrypt, HTTPS | Supertest + checklist, S3 | NAT-03, NAT-04, NAT-10 |
| Client widget | Screens at 360 and 430 px | flutter test, every PR | AT-03, AT-17, NAT-07 |
| End-to-end | 5 MVP scenarios app → DB | Manual script, Android, S2–S3 | AT-18 |
| Performance | 50 VUs, 5 min | k6, Docker stand, S3 | NAT-01 |
| Pilot | Completion, SUS, knowledge gain | W10 | NAT-06, M3–M5 |

## 6.2. Metrics
| ID | Metric | Conditions | Target |
|---|---|---|---|
| M1 | Passing API integration tests | CI on final tag | 100% |
| M2 | Statement coverage of server core | jest --coverage | ≥ 70% |
| M3 | Started scenarios completed in pilot | session log | ≥ 80% |
| M4 | Mean SUS | standard 10-item SUS after play | ≥ 68 |
| M5 | Knowledge gain, game group vs baseline group | 10-question pre/post test fixed before pilot | difference > 0 |
| M6 | p95 scenario API latency | k6, 50 VUs, 5 min, Docker, PostgreSQL | ≤ 500 ms |
| M7 | Reference calculations matching | all fixtures | 100% |

## 6.3. Baseline
Standard financial literacy test with short reading material, no scenarios, no feedback, same time (20 min).

## 6.4. Evaluation protocol (fixed before data collection)
1. Informed consent; participant codes S-01…; no names stored.
2. Pre-test, 10 questions (question set and answer key committed before the pilot).
3. Assignment to game or baseline group by alternating order.
4. Game group: 20 min of MVP scenarios; baseline: 20 min reading and standard test.
5. Post-test (same questions, new order); SUS for the game group.
6. Analysis: mean gain per group; Mann–Whitney U; effect size; "preliminary" if n < 20.
