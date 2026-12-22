# 5. Proof of concept (DIP-16)

**Riskiest assumption:** the server can compute decision outcomes exactly as the reference values require, reject client tampering and answer fast enough.

Code, run instructions and API examples: [src/server/README.md](../../src/server/README.md); contract: [src/server/openapi.yaml](../../src/server/openapi.yaml).

| Check | Result (21.12.2026) |
|---|---|
| Tests (Jest + Supertest) | 28/28 pass (12 finance, 16 API) |
| Reference values | 8/8 fixtures match exactly |
| Tampering | extra field → 400, state unchanged; replay → 409; finished → 409; other user → 403 |
| Resume | GET /sessions/{id} returns same step and state |
| Coverage | statements 97.1%, branches 92.8%, functions 97.4%, lines 98.6% |
| Latency (indicative) | 50 concurrent clients, 6 000 requests, 3 runs: median 19–34 ms, p95 33–59 ms, max 425–639 ms |

Latency conditions: server and clients in one Node.js 22 process, 2-vCPU VM, loopback, in-memory store; no PostgreSQL, TLS or mobile network. The real NFR-01 test is NAT-01 (k6, Docker stand, S3).

Not in the PoC: PostgreSQL (DIP-18), JWT and roles (DIP-19, DIP-22), Teacher Mode, Docker.
