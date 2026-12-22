# 4. Architecture description

Client-server. The Flutter client shows screens and sends the player's choice; the server owns all rules and numbers (ADR-001); scenarios are data (ADR-002); PostgreSQL stores users, sessions and decisions (ADR-003); JWT with roles (ADR-004).

## 4.1. Diagrams (sources and exports in diagrams/pa2)
| Diagram | File | Purpose | Alternative considered | Implementation |
|---|---|---|---|---|
| D1 Context | context.mmd | System boundary, actors | Bank API (out of scope) | REST over HTTPS |
| D2 Use cases | usecases.dot | Functional scope | Separate teacher web app | UC ↔ FR below |
| D3 Components | components.mmd | Logical decomposition | Microservices | src/server/src |
| D4 Sequence | sequence-decision.mmd | Submitting a decision | Client calculation | POST /api/v1/sessions/{id}/decisions |
| D5 State | session-state.mmd | Session life cycle | Free navigation between steps | session.status, 409 |
| D6 Domain classes | domain-class.mmd | Core concepts | Effects as code | scenarios/*.json |
| D7 ER | er.mmd | Data model v2 | Document DB | Migrations DIP-17 |
| D8 Deployment | deployment.mmd | Runtime nodes | PaaS outside Kazakhstan | docker-compose DIP-25 |

Render: `mmdc -i <file>.mmd -o <file>.png`; `dot -Tpng usecases.dot -o usecases.png`.

## 4.2. Traceability matrix
| Requirement | Use case | Component | Data | Test |
|---|---|---|---|---|
| FR-01, FR-20 | UC1 | Auth and RBAC | USERS (consent_at) | AT-01, AT-20 |
| FR-02 | UC1, UC7 | Auth and RBAC, routes | USERS.role, GROUP_MEMBERS | AT-02 |
| FR-04, FR-18 | UC3 | Simulation engine, scenario repository | SCENARIOS.definition | AT-04, AT-18 |
| FR-05 | UC4 | Finance formulas | fixtures | AT-05 |
| FR-07, FR-12 | UC4 | Simulation engine | DECISIONS.error_category | AT-07, AT-12 |
| FR-08 | UC5 | Session service | GAME_SESSIONS.state, current_step | AT-08 |
| FR-09, NFR-04 | UC4 | Routes, session service | DECISIONS.state_after | AT-09, NAT-04 |
| FR-11, FR-13 | UC7, UC8 | Analytics, CSV export | DECISIONS (aggregates) | AT-11, AT-13 |
| FR-16, FR-19 | UC2, UC6 | Routes, session service | PROFILES | AT-16, AT-19 |
| NFR-10 | all | Deployment D8 | db container in Kazakhstan | NAT-10 |
