# 1. Software requirements specification (SRS) — version 2.0 (PA2)

Structure follows ISO/IEC/IEEE 29148:2018, clause 9.6, in shortened form.

## 1.1. Purpose and scope
A mobile game (Flutter) in which a student enters their own monthly finances and plays branching scenarios; outcomes are calculated by a server (Node.js, PostgreSQL); a teacher sees group statistics. Real money operations, bank integration, multiplayer and store publishing are out of scope.

## 1.2. Stakeholders
Student, teacher, administrator, supervisor and committee, university as personal data operator, development team.

## 1.3. Definitions
- **Free amount** — income minus mandatory expenses, not less than 0.
- **Reserve target** — three months of mandatory expenses.
- **Session** — one play-through of one scenario by one user; states Active, Finished, Abandoned.
- **Effect** — typed change of the session state defined for an option (spend_free, save_percent_of_free, pay_from_own, micro_loan, add_debt, none).

## 1.4. Functional requirements
| ID | Requirement | Priority | Acceptance criterion | Test | Status |
|---|---|---|---|---|---|
| FR-01 | Register and log in with e-mail and password | Must | A user registers and logs in; a wrong password is rejected with a clear message | AT-01 | Planned S1 |
| FR-02 | Roles: student, teacher, administrator; access only to own data | Must | A student cannot open Teacher Mode; a request for another user's data returns 403 | AT-02 | PoC: ownership 403 ✓; roles S2 |
| FR-03 | Home screen with modules and progress | Must | Available modules and the progress of each are shown | AT-03 | Client UI exists; test S3 |
| FR-04 | Personal Budget module with branching scenarios | Must | ≥ 2 scenarios; each decision changes the balance | AT-04 | PoC: 1 scenario ✓; 2nd S2 |
| FR-05 | Loans and Instalments module | Must | Overpayment and repayment values equal the reference values in tests/fixtures (±1 KZT / ±1 month) | AT-05 | PoC: 8/8 fixtures ✓ |
| FR-06 | At least one fraud-recognition scenario | Must | The student chooses a reaction and receives an explanation | AT-06 | Planned S2 |
| FR-07 | Educational feedback after every decision | Must | Every accepted decision returns a non-empty "what happened and why" text | AT-07 | PoC ✓ |
| FR-08 | Save a game session and resume it | Must | After an app restart the session continues from the same step with the same state | AT-08 | PoC (in memory) ✓; PostgreSQL S1 |
| FR-09 | Outcomes are calculated on the server | Must | The client sends only {stepId, optionId}; the server returns the state | AT-09 | PoC ✓ |
| FR-10 | Points and progress per module | Must | Points are added by the server; progress is shown in percent | AT-10 | PoC: points ✓; progress S2 |
| FR-11 | Teacher Mode: group statistics | Should | The teacher sees group averages and typical mistakes, without individual income or expense values | AT-11 | Planned S3 |
| FR-12 | Classification of mistakes | Should | Every wrong option maps to one category (e.g. no_reserve) | AT-12 | PoC ✓ |
| FR-13 | Export of the group report to CSV | Should | The file opens in a spreadsheet and has one row per student code | AT-13 | Planned S3 |
| FR-14 | Achievements and ranking | Could | Post-MVP | — | Out of course scope |
| FR-15 | Savings and Inflation, Taxes and Investments modules | Could | Post-MVP (scenario exists in prototype) | — | Out of course scope |
| FR-16 | Input of personal finances: income, expenses, savings, debts | Must | Values are validated (integers ≥ 0) and saved; free amount = income − expenses | AT-16 | PoC validation ✓; client UI ✓ |
| FR-17 | Avatar and in-game name | Should | The user picks an avatar and a name; both are shown on Home and Profile | AT-17 | Client UI ✓; test S3 |
| FR-18 | MVP scenario set: Budget 2, Loans 2, Fraud 1 | Must | All 5 scenarios can be completed; every calculation matches a fixture | AT-18 | PoC: 1 of 5 ✓ |
| FR-19 | Personal plan: reserve target and progress | Should | Home shows free amount, reserve target (3 months of expenses) and percent saved | AT-19 | Client UI ✓; server S2 |
| FR-20 | Consent to personal data processing at registration | Must | Registration is impossible without consent; the consent date is stored | AT-20 | Planned S1 (new) |

## 1.5. Non-functional requirements (ISO/IEC 25010:2023)
| ID | Characteristic | Measurable criterion | Priority | Test | Status |
|---|---|---|---|---|---|
| NFR-01 | Performance efficiency | p95 response time of scenario API ≤ 500 ms with 50 concurrent users for 5 min on the Docker test stand | Must | NAT-01 (k6) | PoC indicative: p95 33–59 ms ✓ |
| NFR-02 | Portability | Android and iOS builds from one Flutter codebase | Must | NAT-02 (CI build) | Android ✓; iOS S3 |
| NFR-03 | Security | Passwords hashed with bcrypt; tokens stored in secure storage; parameterised SQL only; HTTPS on the stand | Must | NAT-03 | Planned S1–S3 |
| NFR-04 | Security (integrity) | The client cannot change balance or points: extra fields → 400, replay → 409, state unchanged | Must | NAT-04 | PoC ✓ |
| NFR-05 | Reliability | A decision repeated after a network drop does not apply twice | Should | NAT-05 | PoC: replay 409 ✓ |
| NFR-06 | Usability | Mean SUS score in the pilot ≥ 68 | Should | NAT-06 (SUS) | Pilot S3 |
| NFR-07 | Usability (layout) | No overflow or clipped text on screen widths 360–430 px | Must | NAT-07 (widget tests) | Planned S3 |
| NFR-08 | Maintainability | Statement coverage of server core logic ≥ 70% | Should | NAT-08 (jest --coverage) | PoC 97% ✓ |
| NFR-09 | Deployability | Server and database start with one command: docker compose up | Should | NAT-09 | Planned S2 |
| NFR-10 | Legal compliance (Law 94-V) | Personal data of pilot users is stored in a database located in Kazakhstan; only e-mail, name code and finance figures are collected; consent is recorded | Must | NAT-10 (checklist) | Planned S1–S3 (new) |

## 1.6. Constraints
- Law of the Republic of Kazakhstan No. 94-V: consent, minimal data, storage in Kazakhstan (FR-20, NFR-10).
- Client platform: Flutter; server: Node.js 22, PostgreSQL 16 (ADR-001…004).
- Team of two; course capacity 150 h per student; MVP by the end of W8.

## 1.7. Change log
| Version | Date | Change |
|---|---|---|
| 1.0 | 20.10.2026 | FR-1…FR-19, NFR-1…NFR-9 (docs/06_requirements.md) |
| 2.0 | 21.12.2026 | Two-digit IDs; FR-04 2 Budget scenarios; FR-18 narrowed to the 5 MVP scenarios; FR-11 without individual income figures; new FR-20 (consent) and NFR-10 (data localisation); test IDs added |
