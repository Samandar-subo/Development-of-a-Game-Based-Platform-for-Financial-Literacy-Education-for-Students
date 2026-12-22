# 3. Standards check

## 3.1. ISO/IEC/IEEE 29148:2018 — characteristics of requirements
| Characteristic | Applied | Example / gap |
|---|---|---|
| Necessary | Each requirement traces to a need (survey, literature, supervisor) or a law | FR-20 ← Law 94-V |
| Unambiguous | One "shall" per requirement; glossary in 01_srs.md | FR-04 vs FR-18 conflict resolved |
| Verifiable | Measurable acceptance criterion and test ID for every Must/Should | NFR-06 verifiable only in the pilot |
| Singular | Combined requirements split | FR-10 kept: one screen, one test |
| Feasible | Must set fits capacity (07_project_plan.md) | FR-11/13 are Should |
| Traceable | Matrix in 04_architecture.md | Updated in every PR that changes a requirement |
| Complete / consistent | Must set = MVP from PA1 | Checked manually against the client |

Information items of clause 9.6 used: purpose and scope, stakeholders, definitions, functional and quality requirements, constraints, verification. Not applicable: operational concept for multiple sites, transition requirements.

## 3.2. ISO/IEC/IEEE 42010:2022 — architecture description
| Element | In the project |
|---|---|
| Stakeholders and concerns | Student (feedback, correct numbers, privacy); teacher (group mistakes without private data); administrator (content without new builds); developers (testability); supervisor (traceability); university (Law 94-V) |
| Viewpoints / views | Context D1, functional D2, logical D3 and D6, information D7, behaviour D4 and D5, deployment D8 |
| Correspondences | Traceability matrix in 04_architecture.md |
| Rationale | ADR-001…004 |

## 3.3. National requirements
| Source | Applies? | Consequence | Status |
|---|---|---|---|
| Law of RK No. 94-V "On Personal Data and Their Protection", art. 12(2): storage in a database on the territory of Kazakhstan; consent of the subject | Yes: e-mails and finance figures of students | FR-20, NFR-10, risk R06 | Pending supervisor confirmation |
| Digital Code of RK (in force 12.07.2026), refers personal data to Law 94-V | Indirectly | No new requirement found | Pending supervisor confirmation |
| University documentation rules (AITU diploma guidelines) | Yes | Report and repository structure | Confirm with supervisor |
