Capstone Project (CP 2026), 6B06102 Software Engineering

**MTR. Midterm Review: Progress Report**

**Development of a Game-Based Platform for Financial Literacy Education for Students**

| **Team**         | Samandar Babakhanov (SE-2411): Flutter client, game content, UX, pilot; Zhalgas Telman (SE-2411): server, database, simulation and finance formulas, tests, deployment |
|------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Supervisor**   | Gulnur Serikovna Shuteyeva                                                                                                                                             |
| **University**   | Astana IT University                                                                                                                                                   |
| **Repository**   | <https://github.com/Samandar-subo/Development-of-a-Game-Based-Platform-for-Financial-Literacy-Education-for-Students>                                                  |
| **Git tag**      | mtr: <https://github.com/Samandar-subo/Development-of-a-Game-Based-Platform-for-Financial-Literacy-Education-for-Students/tree/mtr>                                    |
| **Task tracker** | https://financialiteracygame.youtrack.cloud/projects/DIP                                                                                                               |
| **Status date**  | 27 December 2026 (week 5)                                                                                                                                              |

# 1. Summary

One core scenario, "End of the month", works end to end: a student enters income and expenses, makes two decisions, sees the consequences calculated by the server with an explanation, and receives a final result. All 29 automated server tests pass. The project is behind the PA2 plan: none of the sprint S1 tasks is completed yet. Section 5 shows the variance and the revised scope.

# 2. Core scenario demonstration

**How to run:** cd src/server && npm ci && npm start, then open http://localhost:3000.

*Table 1. Demonstration steps*

| **\#** | **Action**                                                           | **What it shows**                                                                                      |
|--------|----------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|
| 1      | Enter income 150 000, expenses 100 000, savings 0, debt 0 KZT; start | The server validates the profile and computes the free amount, 50 000 KZT (FR-16)                      |
| 2      | Choose "save 10%"                                                    | Balance 45 000, savings 5 000, +10 points and an explanation (FR-04, FR-07, FR-09)                     |
| 3      | Reload the page                                                      | The session continues from the same step with the same state (FR-08, server memory)                    |
| 4      | Pay 18 000 KZT for the phone repair from own money                   | 5 000 is taken from savings and 13 000 from the card: balance 32 000, 18 points, 2 good decisions of 2 |
| 5      | Start again and choose "spend all", then the micro-loan              | Debt 19 620 KZT = 18 000 + 1 620 interest; two mistakes are classified (FR-12)                         |
| 6      | Run npm test                                                         | 29 tests pass, including rejection of a changed balance (NFR-04)                                       |



*Figure 1. Core scenario: input, second step after a page reload, final result*

**Limits of the prototype.** The browser page is a thin demonstration client for the API. The Flutter client already has login, onboarding, home and scenario screens, but it still calculates locally; it will use the API after DIP-20 and DIP-24. Sessions are kept in server memory and are lost when the server restarts (DIP-18). An X-User-Id header replaces real authentication (DIP-19).

*Table 2. Must requirements (13 in the MVP)*

| **State**                                 | **Count** | **Requirements**                                                                                             |
|-------------------------------------------|-----------|--------------------------------------------------------------------------------------------------------------|
| Criterion met at server level             | 3         | FR-05 (8 of 8 reference calculations), FR-07, FR-09                                                          |
| Partly implemented                        | 5         | FR-02 (ownership check only), FR-04 and FR-18 (1 scenario), FR-08 (in memory), FR-16 (validated, not stored) |
| Partly implemented, client or points only | 2         | FR-03 (home screen in Flutter), FR-10 (points without progress)                                              |
| Not started                               | 3         | FR-01, FR-06, FR-20                                                                                          |

Counting a met requirement as 1 and a partly implemented one as 0.5, the readiness of the Must scope is (3 + 7 × 0.5) / 13 = 50%. This is the team's estimate; it does not mean that half of the planned hours are spent.

# 3. Initial test results

*Table 3. Automated tests (npm run coverage, 27.12.2026)*

| **Group**                                     | **Tests** | **Result**                 |
|-----------------------------------------------|-----------|----------------------------|
| Finance formulas against reference values     | 8         | All match within tolerance |
| Validation of formula inputs                  | 4         | Pass                       |
| API: scenario flow, tampering, access, resume | 16        | Pass                       |
| Demonstration page                            | 1         | Pass                       |
| Total                                         | 29        | 29 passed                  |
| Server statement coverage                     | —         | 97% (target ≥ 70%)         |

The full scenario was also run in a real browser (Chrome) against the running server: start, decision, page reload, second decision, final result. The repository also contains 9 Flutter widget tests; they were not rerun for this report.

# 4. Technical decisions

| **Decision**                                         | **Why**                                                         | **Trade-off**                                     |
|------------------------------------------------------|-----------------------------------------------------------------|---------------------------------------------------|
| The server calculates outcomes (ADR-001)             | The client cannot change balance or points; formulas exist once | A network connection is needed for every decision |
| Scenarios are JSON data with typed effects (ADR-002) | New content without changing the engine                         | A new effect type needs code and tests            |
| Pure functions for formulas and effects              | Can be tested without a server or a database                    | State must be passed explicitly                   |
| Request accepts only stepId and optionId             | Extra fields return 400; a repeated step returns 409            | The client must follow the contract strictly      |

# 5. Progress against the plan

Baseline: PA2 plan, 162 h of work for W5–W10. Sprint S1 (W5–W6) contains 60 h; a linear schedule gives 30 h by the end of W5. Earned value counts only completed tasks (0/100 rule), using the board state on 27.12.2026.

*Table 4. Progress metrics at the status date*

| **Metric**                         | **Value**              | **Explanation**                                                             |
|------------------------------------|------------------------|-----------------------------------------------------------------------------|
| Planned value (PV), end of W5      | 30 h                   | Half of sprint S1                                                           |
| Earned value (EV)                  | 0 h                    | DIP-3 and DIP-12 are in progress; DIP-17 to DIP-21 are open                 |
| Schedule variance (EV − PV)        | −30 h                  | About one team-week behind                                                  |
| Velocity, sprint S1 so far         | 0 h                    | No S1 task completed                                                        |
| Velocity, PA2 iteration            | 1 task closed (DIP-16) | DIP-33 is still in progress on the board; these tasks had no hour estimate  |
| Actual cost (AC) and cost variance | Not available          | Spent time was not logged in YouTrack, so CV = EV − AC cannot be calculated |
| Direct money cost                  | 0 KZT planned to date  | Hosting is planned only for the pilot (R06)                                 |



*Figure 2. Burndown chart for W5–W10*

**Corrective actions.** Each member logs spent hours in YouTrack for every task, so that cost variance can be reported from W6. The task DIP-18 is done directly after the schema (DIP-17), because the mobile scenario screen depends on it.

**Revised scope.** Teacher Mode and CSV export (DIP-27, DIP-28: 17 h, priority Should) move out of the MVP. The remaining work is 145 h; the capacity of W6–W10 is 5 × 30 = 150 h, which leaves a reserve of 5 h.

*Table 5. Revised schedule*

| **Weeks** | **Work**                                                                                                           | **Hours** | **Milestone**                                      |
|-----------|--------------------------------------------------------------------------------------------------------------------|-----------|----------------------------------------------------|
| W6–W7     | DIP-3, 12, 17, 18, 19, 20, 21: database, login with consent, API client                                            | 60        | M1: login from the app; sessions survive a restart |
| W8–W9     | DIP-22 to DIP-26: roles, five scenarios, server-driven screen, CI; DIP-29, DIP-31: load, security and widget tests | 59        | M2: MVP playable from the app; tests pass          |
| W10       | DIP-30, DIP-32: pilot, final documents                                                                             | 26        | M3: pilot results and final package                |

The reserve is small. If M1 is not reached by the end of W7, the second Loans scenario is postponed.

# 6. Repository, task board and risks

The board contains 33 tasks. On 27.12.2026, 8 are done, 2 are in verification, 6 are in progress and 17 are open. By that date 20 pull requests had been merged; pull requests \#18, \#19 and \#20 were approved by the teammate. The demonstration page is delivered in branch DIP-34-mtr-demo.

*Table 6. Updated risks (changes since PA2)*

| **ID** | **Risk**                                   | **P, %: was → now** | **Impact, h** | **Owner** | **Response**                                                    |
|--------|--------------------------------------------|---------------------|---------------|-----------|-----------------------------------------------------------------|
| R01    | Client–server integration takes longer     | 40 → 60             | 24            | Both      | API contract first; connect one screen before the others        |
| R04    | Fewer than 20 pilot participants           | 50 → 60             | 6             | Samandar  | Agree on a group with the supervisor by W8                      |
| R08    | A member is unavailable for 1–2 weeks      | 25 → 35             | 20            | Both      | Small pull requests; review by the teammate                     |
| R09    | User interviews are not held               | 30 → 60             | 4             | Both      | Hold the interviews in W6 (DIP-3)                               |
| R13    | New: schedule slip because S1 started late | 70                  | 15            | Both      | Teacher Mode removed from the MVP; weekly check of the burndown |
| R14    | New: spent time is not logged              | 50                  | 2             | Both      | Log hours when a task is closed                                 |

Probabilities and impacts are team estimates. The other risks of the PA2 register are unchanged.

# 7. Individual contribution

| **Member**          | **Contribution**                                                                                                                                                                       | **Technical decisions to explain**                                                               |
|---------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------|
| Samandar Babakhanov | Flutter client (login, onboarding, home, scenario screen) and widget tests; clickable prototype; requirements; student survey; comparison of systems; review and merge of PRs \#18–#20 | Scenario structure and content; onboarding data; why the client must stop calculating locally    |
| Zhalgas Telman      | Server prototype and tests (AI-assisted); reference calculations; literature review; architecture documents (AI-assisted); demonstration page (AI-assisted); review of earlier PRs     | Server-side calculation; request validation; formulas; session state; planned move to PostgreSQL |

Commits on main, without merges: Samandar 24, Zhalgas 15, Claude 2 (git shortlog -sn --no-merges).

# 8. AI Use Statement

| **Tool**           | **Purpose**     | **Parts of the work**                                                                                                                        |
|--------------------|-----------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| Claude (Anthropic) | Code generation | Server prototype in src/server with tests and OpenAPI; demonstration page src/server/public/index.html and its test                          |
| Claude (Anthropic) | Documents       | Text, tables, burndown chart and revised plan of this report; PA2 documents and diagrams; entries in the task board created from the backlog |

Key prompts are kept in docs/ai-log.md. AI tools are not used while answering questions at the review.
