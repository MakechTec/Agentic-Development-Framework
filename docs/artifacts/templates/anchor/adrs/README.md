# ADR-INDEX: [Descriptive title] #

* **Created At:** [YYYY-MM-DD]
* **Last Updated:** [YYYY-MM-DD]
* **Author(s):** [Name / Role]

----

## Summary ##

[More detailed description]

## Proposed ADR list
Here is the same table structure with mock information and four rows only:

| ADR | Title | Decision area | Status | Target gate | Driving source |
| --- | --- | --- | --- | --- | --- |
| [ADR-0001](ADR-0001-example-runtime.md) | Example runtime and framework selection | Foundation | Proposed | MVP-0 | D-01 |
| [ADR-0002](ADR-0002-example-architecture.md) | Example modular architecture | Architecture style | Accepted | MVP-0 | SPEC-0001 |
| [ADR-0003](ADR-0003-example-provider-strategy.md) | Example provider integration strategy | Model integration | Proposed | MVP-1 | SPEC-0006 |
| [ADR-0004](ADR-0004-example-security-model.md) | Example local tool security model | Security | Proposed | MVP-1 | SPEC-0004 |

## Reading order

Here is the same numbered-list structure with mock information and six rows:

1. Begin with ADR-0001 and ADR-0002 to establish the mock runtime and foundational architecture for the project.
2. Resolve ADR-0003 early because the mock event channel and direct service calls may require different integration approaches.
3. Use ADR-0004 through ADR-0006 to define the mock provider, tool discovery, and local execution strategy for MVP-1.
4. Finalize ADR-0007 through ADR-0009 to complete the mock persistence, CLI, and orchestration contracts.
5. Address ADR-0010 and ADR-0011 to cover mock observability, identity, and authorization requirements before production readiness.
6. Apply ADR-0012 to govern how the mock decisions are organized, reviewed, and promoted through source control.

## Traceability to open decisions (Appendix B)

Here is the same table structure with mock information and six rows:

| Open decision | Covered by |
| --- | --- |
| D-01 Mock runtime configuration | ADR-0001 |
| D-02 Mock service communication | ADR-0002 |
| D-03 Mock provider integration | ADR-0003 |
| D-04 Mock tool execution policy | ADR-0004 |
| D-05 Mock data retention rules | Tracked, not yet an ADR — add before MVP-2 exit |
| D-06 Mock telemetry and reporting policy | ADR-0005 (partial) |

Items not yet covered by a numbered ADR are called out above so they are not silently dropped from the backlog.

