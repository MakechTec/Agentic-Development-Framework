# EPIC-000000: Title of the Epic #

* **Created At:** [YYYY-MM-DD]
* **Last Updated:** [YYYY-MM-DD]
* **Author(s):** [Name / Role]

----

## 1. Current Project Status

All the information about the prior work done, the current codebase status, available resources, documentation, tools, and any other relevant information that can help the team put hands on the project and develop new features or fix bugs.

## 2. Milestone(s) to Deliver

A table with the compromised milestone (ideally) or milestones (if the epic is too big or there is a technical dependency that requires to split the epic into multiple milestones).

> The following is a table with mock data to illustrate the expected format. Please replace it with the actual data for your epic.
> As mentioned before, the epic ideally will compromise a single milestone. But if the epic is too big or there is a technical dependency that requires to split the epic into multiple milestones, please add more rows to the table.

| Milestone ID | Milestone / Epic Title | Decomposed Stories | Exact Story Point Sum | Target Execution Window | Primary Deliverable Gate |
| --- | --- | --- | --- | --- | --- |
| **EPIC-000000-M-000001** | Layer 0 Foundation & End-to-End Walking Skeleton | 5 (`STORY-000001`–`STORY-000005`) | **26** | `YYYY-MM-DD` – `YYYY-MM-DD` | Working end-to-end sample request flow across core service modules |



## 3. Engineering Execution

### 3.1 Backlog & Roadmap

Add here the user stories to explain the work to do in the epic.

> The following is a table with mock data to illustrate the expected format. Please replace it with the actual data for your epic.

| Story ID | User Story / Technical Enabler | $C$ (1–10) | $V$ (1–10) | $U$ (1–10) | Raw Score | Fibonacci Points |
| --- | --- | --- | --- | --- | --- | --- |
| **STORY-000001** | **Agentic Workspace & Linter Setup:** Initialize `anchor/` (ADRs, component descriptors), `feed/` (specs, stories), and `flow/` (execution logs) directories, and configure standard static-analysis rules. | 2 | 4 | 2 | $2.6$ | **3** |
| **STORY-000002** | **Core Event Queue Module:** Implement a standalone event-queue package with inbound/outbound queues, retry handling, and dead-letter routing for failed messages. | 7 | 6 | 5 | $6.1$ | **8** |
| **STORY-000003** | **Configuration Loader Module:** Implement an environment-aware configuration loader supporting `dev`/`test`/`prod` profiles and schema validation at startup. | 5 | 5 | 4 | $4.7$ | **5** |
| **STORY-000004** | **Build Pipeline, Dependency Wiring & Service Bootstrap:** Configure semantic-versioned module dependencies, build/test tasks, and the application startup lifecycle. | 5 | 5 | 4 | $4.7$ | **5** |
| **STORY-000005** | **End-to-End Walking Skeleton:** Wire stub modules (`API Entrypoint`, `Order Router`, `Persistence Adapter`, `Output Formatter`, `Observability`) to verify end-to-end JSON request routing from entrypoint to sample output. | 5 | 6 | 3 | $4.7$ | **5** |
| **TOTAL** | **EPIC-000001 Sum (5 Stories)** | -- | -- | -- | -- | **26** |

## 4. Agentic Development Delivery Strategy

> The following information about the story content is a mock data to illustrate the expected format. Please replace it with the actual data for your epic.

**STORY-000001: Agentic Workspace & Linter Setup**

|Story ID   |Artifact Type   | Purpose  |
|---|---|---|
|STORY-000001 | SPEC| A file to describe each sub-task to update the artifacts documentation to adapt the repository for Agentic Development |
|STORY-000001 | SPER    | After the work is done, a SPER file to explain the work done following the SPEC file, relate the decisions made, and pinpoint any challenge found |


**STORY-000002: Core Event Queue Module**

|Story ID   |Artifact Type   | Purpose  |
|---|---|---|
|STORY-000002 | SPEC| A file to describe each sub-task to implement the standalone event-queue module |
|STORY-000002 | SPER    | After the work is done, a SPER file to explain the work done following the SPEC file, relate the decisions made, and pinpoint any challenge found |
|STORY-000002 | INTMAT| A file to describe the test cases in the integration matrix to verify the correctness of the implemented module |
|STORY-000002 | TMER | After the integration tests are done, a Test Matrix Execution Record (TMER) file to explain the results, the execution of the test cases, and any challenge found |
