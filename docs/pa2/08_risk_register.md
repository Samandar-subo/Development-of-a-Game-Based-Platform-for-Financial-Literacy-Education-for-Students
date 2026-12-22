# 8. Risk register (W5–W10)

Exposure = probability × impact (hours). Direct costs in KZT are estimates until a quote is received.

| ID | Risk | P, % | Impact, h | Exposure, h | Direct cost, KZT | Owner | Response type | Response | Trigger |
|---|---|---|---|---|---|---|---|---|---|
| R01 | Integration of client and server in S2 takes longer than planned | 40 | 24 | 9.6 | 0 | Both | Mitigate | OpenAPI contract first; weekly integration demo; cut Should items FR-11/FR-13 if S2 slips | S2 burndown > 20% behind on day 7 |
| R02 | API contract mismatch between Flutter client and server | 30 | 10 | 3.0 | 0 | Zhalgas | Mitigate | openapi.yaml is the single contract; contract tests in CI; client mock from the same file | Client gets 4xx on a valid flow |
| R03 | Consultant finds errors in reference formulas | 20 | 8 | 1.6 | 0 | Zhalgas | Mitigate | Formulas isolated in finance.js with 12 tests, so a fix is local; consultant review in S2 | Consultant comment on a fixture |
| R04 | Fewer than 20 pilot participants | 50 | 6 | 3.0 | 0 | Samandar | Mitigate / accept | Book a group with the supervisor by W7; two sessions; if n < 20, report descriptive statistics only | Fewer than 20 confirmed by W8 |
| R05 | iOS build cannot be verified (no Mac in the team) | 60 | 6 | 3.6 | CI minutes, if any | Samandar | Accept / mitigate | Build iOS in GitHub Actions macOS runner or on a borrowed Mac; demo on Android | No iOS build by W9 |
| R06 | Hosting cost: server and database must be hosted in Kazakhstan for the pilot (Law 94-V) | 70 | 4 | 2.8 | ≈ 15 000–30 000, estimate | Zhalgas | Accept / mitigate | Ask the university for a server first; otherwise the cheapest Kazakhstan VPS for W8–W10 only; budget cap agreed in the team | No hosting decision by W7 |
| R07 | Personal-data incident or non-compliance (real names or finance data leak) | 10 | 16 | 1.6 | possible fine | Both | Avoid | Collect e-mail and student code only; consent; no data in the repository; HTTPS; delete pilot data after analysis | Any personal data found in a commit or log |
| R08 | A team member is unavailable for 1–2 weeks (exams, illness) | 25 | 20 | 5.0 | 0 | Both | Mitigate | Every PR reviewed by the teammate; README per module; tasks can be reassigned in YouTrack | Member absent > 5 days |
| R09 | User interviews from PA1 are still not held | 30 | 4 | 1.2 | 0 | Both | Avoid | Interviews fixed in S1 (DIP-3) with dates in YouTrack | DIP-3 not done by end of W6 |
| R10 | AI-generated code is not understood by its owner and cannot be explained | 20 | 6 | 1.2 | 0 | Both | Avoid | Code walkthrough of src/server before merge; owner rewrites parts he cannot explain | Owner cannot explain a module in walkthrough |
| R11 | Breaking change or vulnerability in npm or Flutter dependencies | 20 | 4 | 0.8 | 0 | Zhalgas | Mitigate | Lockfiles committed; npm audit and flutter analyze in CI | CI audit failure |
| R12 | Scope creep from supervisor or pilot feedback | 30 | 10 | 3.0 | 0 | Samandar | Mitigate | Changes go through YouTrack with priority; new Must items replace existing ones | New request after W8 |

Total exposure: 36.4 h. Reserve 18 h + 17 h of removable Should items (DIP-27, DIP-28) = 35 h; if more is needed, FR-17 and FR-19 polish (Should) is postponed.
