# AI use log

Tool: Claude (Anthropic), chat interface. The last column names the team member responsible for reviewing the part and explaining it.

| Date | Assignment | Prompt (summary of the key request) | Output | Responsible member |
|---|---|---|---|---|
| Oct 2026 | Pre-defence 1 | Update README and defence script to the actual state of the project | Commits 66535e9 (DIP-11), e12e2f9 (DIP-12) | Samandar, Zhalgas |
| 20.12.2026 | PA1 | "Here is our capstone assignment; use our diploma project, GitHub and YouTrack; write the report for two people, at most 10 pages" → later: official format (Times New Roman 12, black text, line spacing) and English | PA1 report (Word) assembled from docs/01–12 | Both |
| 21.12.2026 | PA2 | "Now do the second assignment correctly so that it meets all requirements; the diploma files are already in the chat" | PoC in src/server (code, tests, OpenAPI, latency script); diagrams/pa2; docs/pa2; mockup screenshots; PA2 report (Word) | Zhalgas (src/server, ADRs, plan, risks), Samandar (SRS, UX, verification plan) |
| 22.12.2026 | PA2 | "Make the missing parts; there is no supervisor feedback yet, just write about that" | Updated supervisor feedback record, backlog (DIP-33), AI log and PA2 report | Zhalgas |
| 27.12.2026 | MTR | "Do the midterm review assignment right now" | Demonstration page src/server/public, its test, MTR progress report, burndown chart, revised plan | Zhalgas (demo page), both (report) |

Rule: the responsible member runs the tests and must be able to explain the generated part (risk R10).
