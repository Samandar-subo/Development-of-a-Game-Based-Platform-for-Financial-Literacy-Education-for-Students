# 7. Project plan (W5–W10)

Capacity: 150 h per student over 10 weeks ≈ 15 h/week; W5–W10 = 90 h per student, 180 h per team.

## 7.1. Effort estimate (hours; O / M / P, PERT E = (O + 4M + P) / 6)
| Task | Samandar (M) | Zhalgas (M) | O / M / P | PERT E |
|---|---|---|---|---|
| DIP-3 Interviews | 4 | 4 | 6 / 8 / 13 | 8.5 |
| DIP-12 Supervisor feedback | 2 | 2 | 3 / 4 / 6 | 4.2 |
| DIP-17 Schema and migrations | — | 10 | 7 / 10 / 16 | 10.5 |
| DIP-18 Session persistence | — | 10 | 7 / 10 / 16 | 10.5 |
| DIP-19 Auth, consent, JWT | — | 12 | 8 / 12 / 19 | 12.5 |
| DIP-20 Flutter API client | 10 | — | 7 / 10 / 16 | 10.5 |
| DIP-21 Auth and onboarding via API | 6 | — | 4 / 6 / 10 | 6.3 |
| DIP-22 RBAC | — | 6 | 4 / 6 / 10 | 6.3 |
| DIP-23 Scenario content and effects | 10 | 8 | 13 / 18 / 29 | 19.0 |
| DIP-24 Server-driven scenario screen | 14 | — | 10 / 14 / 22 | 14.7 |
| DIP-25 CI and Docker Compose | — | 6 | 4 / 6 / 10 | 6.3 |
| DIP-26 Consultant check | — | 2 | 1 / 2 / 3 | 2.0 |
| DIP-27 Teacher Mode API | — | 9 | 6 / 9 / 14 | 9.3 |
| DIP-28 Teacher Mode screen, CSV | 8 | — | 6 / 8 / 13 | 8.5 |
| DIP-29 Load and security tests | 3 | 4 | 5 / 7 / 11 | 7.3 |
| DIP-30 Pilot | 10 | 4 | 10 / 14 / 22 | 14.7 |
| DIP-31 Widget tests | 6 | — | 4 / 6 / 10 | 6.3 |
| DIP-32 Final docs and demo | 6 | 6 | 8 / 12 / 19 | 12.5 |
| **Total** | **79** | **83** | **162** | |
| Reserve | 11 | 7 | 18 | |

## 7.2. Sprints and milestones
| Sprint | Weeks | Goal | Items | Milestone / exit criterion |
|---|---|---|---|---|
| S1 | W5–W6 | Persistent server core and connected login | DIP-3, DIP-12, DIP-17, DIP-18, DIP-19, DIP-20, DIP-21 | M1: a student registers with consent, logs in from the app; sessions survive a server restart |
| S2 | W7–W8 | MVP scenarios end to end | DIP-22, DIP-23, DIP-24, DIP-25, DIP-26 | M2 (MVP): 5 scenarios playable from the app with server calculation; CI green; docker compose up works |
| S3 | W9–W10 | Teacher Mode, quality checks, pilot | DIP-27, DIP-28, DIP-29, DIP-30, DIP-31, DIP-32 | M3 (W9): feature freeze, load and security tests pass; M4 (W10): pilot results, final package |

## 7.3. Dependencies
- DIP-17 → DIP-18, DIP-19; DIP-19 + DIP-20 → DIP-21; DIP-18 + DIP-20 → DIP-24 → DIP-30.
- Critical path: DIP-17 → DIP-18 → DIP-24 → DIP-30.
- External: finance consultant (DIP-26), student group for the pilot, hosting in Kazakhstan (R06).

## 7.4. Responsibilities
Samandar: client, scenario content, UX, pilot. Zhalgas: server, database, formulas, CI, deployment. Every PR is reviewed by the other member.
