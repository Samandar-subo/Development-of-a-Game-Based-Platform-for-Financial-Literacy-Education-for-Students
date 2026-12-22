# AI use log

Tool: Claude (Anthropic), chat interface. Every AI-produced part was reviewed by the team member who owns it (see the AI Use Statement in each PA report).

| Date | Assignment | Prompt (summary of the key request) | Output | Owner who reviewed |
|---|---|---|---|---|
| Oct 2026 | Pre-defence 1 | Update README and defence script to the actual state of the project | Commits 66535e9 (DIP-11), e12e2f9 (DIP-12) | Samandar, Zhalgas |
| 20.12.2026 | PA1 | "Here is our capstone assignment; use our diploma project, GitHub and YouTrack; write the report for two people, at most 10 pages" → later: official format (Times New Roman 12, black text, line spacing) and English | PA1 report (Word) assembled from docs/01–12 | Both |
| 21.12.2026 | PA2 | "Now do the second assignment correctly so that it meets all requirements; the diploma files are already in the chat" | PoC in src/server (code, tests, OpenAPI, latency script); diagrams/pa2; docs/pa2; mockup screenshots; PA2 report (Word) | Zhalgas (src/server, ADRs, plan, risks), Samandar (SRS, UX, verification plan) |

Rules followed: no personal data or secrets in prompts; generated code is merged only after the owner runs the tests and can explain it (risk R10).
