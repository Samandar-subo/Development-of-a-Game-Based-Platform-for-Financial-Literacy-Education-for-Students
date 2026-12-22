# 2. Product backlog (W5–W10)

Ordered by priority and dependency. Task board: YouTrack project DIP. Hours are most-likely estimates (see 07_project_plan.md).

| ID | Item | Requirements | Priority | Owner | Sprint | Hours | Depends on |
|---|---|---|---|---|---|---|---|
| DIP-16 | PoC: simulation service, finance formulas, anti-tampering tests | FR-05, 07, 08, 09, 12; NFR-04 | Must | Zhalgas | PA2 | done | — |
| DIP-33 | PA2 package: SRS, standards check, architecture, ADRs, plan, risks | Process | Must | Both | PA2 | done | DIP-16 |
| DIP-3 | Interviews with 3–5 users, protocol | Evidence (PA1) | Must | Both | S1 | 8 | — |
| DIP-12 | Supervisor feedback round on PA2 package | Process | Must | Both | S1 | 4 | — |
| DIP-17 | PostgreSQL schema and migrations (ER v2) | FR-08, 16, 20 | Must | Zhalgas | S1 | 10 | DIP-16 |
| DIP-18 | Persist sessions and decisions in PostgreSQL (transaction per decision) | FR-08, 09 | Must | Zhalgas | S1 | 10 | DIP-17 |
| DIP-19 | Registration, login, consent, bcrypt, JWT | FR-01, 20; NFR-03 | Must | Zhalgas | S1 | 12 | DIP-17 |
| DIP-20 | Flutter API client and secure token storage | FR-01, 09; NFR-03 | Must | Samandar | S1 | 10 | OpenAPI |
| DIP-21 | Login, registration and onboarding through the API | FR-01, 16, 17, 20 | Must | Samandar | S1 | 6 | DIP-19, 20 |
| DIP-22 | Roles and access rules (RBAC) | FR-02 | Must | Zhalgas | S2 | 6 | DIP-19 |
| DIP-23 | Scenario content: Budget #2, Loans ×2, Fraud ×1 (JSON) and new effect types | FR-04, 05, 06, 18 | Must | Samandar (content), Zhalgas (effects) | S2 | 18 | DIP-16 |
| DIP-24 | Server-driven scenario screen and session resume in Flutter | FR-04, 07, 08, 10 | Must | Samandar | S2 | 14 | DIP-18, 20 |
| DIP-25 | CI (GitHub Actions) and Docker Compose | NFR-02, 09 | Must | Zhalgas | S2 | 6 | DIP-18 |
| DIP-26 | Reference values checked by a finance consultant | FR-05, 18 | Must | Zhalgas | S2 | 2 | consultant |
| DIP-27 | Teacher Mode API: group statistics, mistake categories | FR-11, 12 | Should | Zhalgas | S3 | 9 | DIP-22 |
| DIP-28 | Teacher Mode screen and CSV export | FR-11, 13 | Should | Samandar | S3 | 8 | DIP-27 |
| DIP-29 | Load test (k6) and security tests | NFR-01, 03, 04 | Must | Zhalgas (load), Samandar (security) | S3 | 7 | DIP-25 |
| DIP-30 | Pilot: preparation, sessions, SUS, analysis | NFR-06; M3–M5 | Must | Samandar, Zhalgas | S3 | 14 | DIP-24 |
| DIP-31 | Client widget tests at 360 and 430 px | NFR-07; FR-03, 17 | Must | Samandar | S3 | 6 | DIP-24 |
| DIP-32 | Final documentation and demo | All | Must | Both | S3 | 12 | all |
