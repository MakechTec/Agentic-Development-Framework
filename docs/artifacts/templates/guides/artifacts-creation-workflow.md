# Artifacts Creation Workflow #

## 1. Overview ##

The following is a step-by-step guide to creating and maintaining artifacts across all directories in
`docs/artifacts/templates/`: `anchor`, `flow`, `feed`, `public`, `backward`, `guides`, `instructions`,
`preferences`, `ready-to-use`, `reports`, and `scripts`. It explains what each directory and template is for, and how
to use them during project inception, execution, validation, and governance.

Unless noted otherwise, numbered artifact templates use six-digit zero-padded identifiers
(`000001`, `000002`, etc.) and should be formatted according to the
[Markdown Syntax Guide](./markdown-syntax-guide.md) and
[Mermaid Diagramming Guide](./mermaid-diagramming-guide.md).

### 1.1 Project Directory Structure ###

From the root directory of your project, follow this structure:

```text
project-root/
└── docs/                # Documentation for the project
    └── artifacts/
        ├── templates/   # Templates and guides for documentation artifacts (read-only, reference-only)
        ├── anchor/      # Anchor documentation synchronized with the source code (committed)
        ├── feed/        # Feed documentation for anchor and source code generation (temporary, not committed)
        ├── flow/        # Execution records: SPERs and TMERs (not committed)
        ├── public/      # Public documentation for external users (committed, except public/external)
        ├── backward/    # Legacy/unstructured documentation (not committed)
        └── reports/     # Governance handbooks and periodic reports (not committed)
```

`docs/artifacts/templates/` is read-only and should not be modified or added to the source code
repository—it exists purely for reference.

## 2. Anchor Artifacts ##

The `anchor` directory contains the current state of the project, and it is updated 
periodically to reflect changes in the components, architectural decisions, and any other
relevant information. Unlike `feed` and `flow`, `anchor` is added to the source code repository
so documentation stays in sync with the code and helps developers maintain existing design patterns
and architectural decisions.

### 2.1 `anchor/adrs/` ###

The `adrs` directory contains the Architectural Decision Records (ADRs) that document the 
decisions made during the development of the project. Each ADR is a Markdown file that 
describes a specific decision, its context, and its consequences.

- **ADR Index ([`README.md`](../anchor/adrs/README.md)):**
  - **What it is for:** Acts as the central index (`ADR-INDEX`) and reading guide for all project ADRs, tracking their decision area, status (`Proposed`, `Accepted`, etc.), target gate, driving source, recommended reading order, and traceability back to open decisions so none are dropped.
  - **How to use it:** Copy to `anchor/adrs/README.md`, populate the **Summary**, **Proposed ADR list** table, **Reading order**, and **Traceability to open decisions** table as ADRs are proposed or accepted, and link each row to its corresponding numbered ADR file.
- **ADR Template ([`ADR-000000-template.md`](../anchor/adrs/ADR-000000-template.md)):**
  - **What it is for:** Standardizes individual architectural decisions and their rationale.
  - **How to use it:** Copy and rename using a six-digit ID (e.g., `ADR-000001-runtime-selection.md`). Fill in the metadata header (`Created At`, `Last Updated`, `Author(s)`) and complete **Context** (problem and constraints), **Decision** (the chosen approach), and **Consequences** (trade-offs, risks, and follow-up impacts). Update `anchor/adrs/README.md` to reference it.

### 2.2 `anchor/components/` ###

The `components` directory contains the different components of the project, each with its 
own subdirectory or file documenting its current implementation state.

- **Component Template ([`COMPONENT-000000-template.md`](../anchor/components/COMPONENT-000000-template.md)):**
  - **What it is for:** Documents a specific system component's responsibilities, exposed interfaces, internal behavior, and integration points so developers and AI agents can understand and extend the system safely.
  - **How to use it:** Copy and number with six digits (e.g., `COMPONENT-000001-auth-service.md`), fill in the metadata header and **Summary** section (enriching with Markdown tables and Mermaid diagrams where useful), and keep it synchronized whenever a `SPEC` or code change alters the component.

### 2.3 `anchor/analysis/` ###

The `analysis` directory contains the general analysis of the project that explains the
reasoning for the feasibility of the project, the problem it solves, the detailed budget
justification, the expected outcomes, and the development plan. It is oriented to the 
technical audience, financial audience, and the business audience.

- **Analysis Index ([`README.md`](../anchor/analysis/README.md)):**
  - **What it is for:** Serves as the entry point (`ANALYSIS-INDEX`) for a multi-chapter project analysis paper, defining the decision horizon, overall purpose, ordered chapter links, a high-level decision synopsis (e.g., conditional go), and role-based reading paths (executives/investors, technical leadership, delivery teams).
  - **How to use it:** Copy to `anchor/analysis/README.md`, list all chapters in reading order in the **Index** section, summarize the headline recommendation in **Decision synopsis**, and map which chapters each audience should read in **How to read this paper**.
- **Analysis Chapter Template ([`CHAPTER-000000-template.md`](../anchor/analysis/CHAPTER-000000-template.md)):**
  - **What it is for:** Structures each self-contained chapter of the analysis paper (e.g., executive thesis, requirements, target architecture, delivery roadmap, economics, risk/governance, conclusions, appendices).
  - **How to use it:** Copy and number to match its filename and index entry (e.g., `CHAPTER-000001-executive-thesis.md`). Match the heading number to the filename number, and optionally add decimal subsections (`1.1`, `1.2`, etc.) for subtopics.

### 2.4 `anchor/stamats/` ###

The `stamats` directory contains the static test matrices that describe the minimal set of test
cases to be executed against real services (not mocks) to ensure the system works as expected for
implemented features and user contracts.

The acronym `stamats` stands for "Static Matrices" because they apply to the whole system and are
modified less frequently than `dynmats` (Dynamic Matrices). When a new execution of any static
matrix is performed, the results are stored in `flow/tmers` (Test Matrix Execution Records).

- **Static Acceptance Matrix Template ([`ACCMAT-000000-template.md`](../anchor/stamats/accmats/ACCMAT-000000-template.md)) in `anchor/stamats/accmats/`:**
  - **What it is for:** Validates end-user contracts, common user flows, and critical edge cases in a production-like environment using real external service connections (no mocks).
  - **How to use it:** Copy and number with six digits (e.g., `ACCMAT-000001.md`). Describe the scope in **Summary**, list test cases (`ACC-TC-00001`, etc.) with prerequisites, priority, and tags in **Test Matrix**, document environment setup in **Prerequisites**, and provide commands/steps in **Execution Instructions**. Promote stable user-facing cases from `feed/dynmats/` here once features stabilize.
- **Static Regression Matrix Template ([`REGMAT-000000-template.md`](../anchor/stamats/regmats/REGMAT-000000-template.md)) in `anchor/stamats/regmats/`:**
  - **What it is for:** Validates already-implemented features at a more technical and meticulous level (internal system state and internal flows) against real external services (no mocks) to catch regressions across changes.
  - **How to use it:** Copy and number with six digits (e.g., `REGMAT-000001.md`), populate **Summary**, **Test Matrix** (`REG-TC-00001`, etc.), **Prerequisites**, and **Execution Instructions**. Promote stable technical test cases from `feed/dynmats/intmats/` into `regmats/` as features mature.

## 3. Flow Artifacts ##

The `flow` directory contains the execution history of the project by storing SPERs
(Spec Execution Records) and TMERs (Test Matrix Execution Records). Each SPER or 
TMER file should reference the corresponding artifact in the `anchor` or `feed` directories.

This directory is not intended to be stored in the primary source code repository (see
[`.gitignore-example`](../.gitignore-example)); instead, it can be stored in a separate repository
or storage system that keeps the history of project execution.

### 3.1 `flow/spers/` ###

- **SPER Template ([`SPER-000000-template.md`](../flow/spers/SPER-000000-template.md)):**
  - **What it is for:** Records the actual execution outcomes of a `SPEC`—what was implemented, actual time/human-labor/AI-credit spend, how risks and uncertainties resolved, and how actual performance drifted from the `SPEC` forecast.
  - **How to use it:** Create one `SPER-XXXXXX.md` (matching its parent `SPEC`) after or during spec execution. Link the `Related SPEC`, fill in **1. Execution Summary** (scope and P10/P50/P90 financial validation), log per-task actuals (`Spent Hours`, `Spent Human Labor USD`, `Spent AI Credits`) and scenario slot classifications (`OPTIMISTIC`, `MOST_LIKELY`, `PESSIMISTIC`) in **2. Executed Task Matrix & Resource Utilization**, document mitigations and uncertainty outcomes in **3. Systemic Risk & Deep Uncertainty Resolution** and **4. Governance & Operational Protocols**, and compare forecasted vs. actual budgets using the Mermaid `xychart-beta` charts in **5. Performance Evaluation and Forecasting Drift**.

### 3.2 `flow/tmers/` ###

- **TMER Template ([`TMER-000000-template.md`](../flow/tmers/TMER-000000-template.md)):**
  - **What it is for:** Records the results of executing any static (`ACCMAT`, `REGMAT`) or dynamic (`INTMAT`, `UNITMAT`) test matrix, providing traceability for passes, failures, skipped cases, and component-level failure hotspots.
  - **How to use it:** Create a `TMER-XXXXXX.md` whenever a test matrix is run. Set metadata (`Related Test Matrix`, `Type of Execution` as `Manual` or `Automated`, `Type of Test` as `Acceptance`, `Integration`, `Performance`, `Security`, or `Regression`, `Executed By`, `Environment`, and `Implementation Status`), summarize counts and pie-chart proportions in **Execution Summary**, record each test case outcome (`SUCCESS`, `FAILED`, `NOT EXECUTED`) in **Detailed Test Results**, and plot component failures in **Failure Analysis**.

## 4. Feed Artifacts ##

The `feed` directory contains the planning, specification, research, dynamic test, and shared-memory
artifacts that serve as input for source code generation, test generation, and `anchor` updates.
These artifacts bridge human developers and AI code generation systems.

Similar to `flow`, the `feed` directory is not intended to be stored in the main source code
repository (see [`.gitignore-example`](../.gitignore-example)) and is instead kept externally or
discarded once consumed.

### 4.1 `feed/epics/` ###

- **Epic Template ([`EPIC-000000-template.md`](../feed/epics/EPIC-000000-template.md)):**
  - **What it is for:** Acts as the intermediate planning artifact between an inception blueprint (`INCEPCTION-...`) and individual stories, serving as the central vertex connecting a milestone's stories to their downstream `SPEC`, `SPER`, `INTMAT`, and `TMER` artifacts.
  - **How to use it:** Copy and number with six digits (e.g., `EPIC-000001-foundation.md`). Summarize prior work and codebase state in **1. Current Project Status**, define deliverable milestone(s) and story-point totals in **2. Milestone(s) to Deliver**, list and score decomposed stories ($C$, $V$, $U$, raw score, Fibonacci points using the [Story Points Scoring System](../reports/handbooks/story-points-scoring-system.md)) in **3. Engineering Execution**, and map each story to the exact artifacts it will generate in **4. Agentic Development Delivery Strategy**.

### 4.2 `feed/stories/` ###

- **Story Template ([`STORY-000000-template.md`](../feed/stories/STORY-000000-template.md)):**
  - **What it is for:** Lowest-complexity draft artifact capturing a user story or technical enabler (problem solved, target audience, expected outcomes). Stories are used to draft and refine `SPEC`s, trigger `SPIKE`s, or drive updates to `anchor` artifacts such as new `COMPONENT`s or `ADR`s.
  - **How to use it:** Copy and number with six digits (e.g., `STORY-000001-user-auth.md`), complete the metadata header, and write a clear **Summary** describing the need, audience, and expected outcome before expanding it into a `SPEC` or `SPIKE`.

### 4.3 `feed/specs/` ###

- **Specification Template ([`SPEC-000000-template.md`](../feed/specs/SPEC-000000-template.md)):**
  - **What it is for:** Detailed, self-contained engineering specification and probabilistic forecast for human-AI feature delivery. It defines task execution modes, dependency graphs, single-budget risks, and P10/P50/P90 forecasts across time, human labor, and AI credits. Executing a `SPEC` produces a `SPER` in `flow/spers/`.
  - **How to use it:** Copy and number with six digits (e.g., `SPEC-000001-feature-name.md`), following the [Specifications Forecasting Guide](./specifications-forecasting-guide.md) and [Risks Suggestions](./risks-suggestions.md):
    1. Fill **1.1 Scope & Context** with the engineering problem, architectural boundaries, and target state.
    2. Populate **2.1 Master Task Execution Matrix** with tasks (`T0001`, ...), mode (`AUT`, `AUG`, `HUM`), dependencies, base duration/compute/labor estimates, fractal probability/children ($P_f, N_c$), and stochastic loop interval/iterations ($T_l, N_i$), then mirror all dependencies in the Mermaid graph in **2.2 Task interdependencies Graph**.
    3. Declare unique **Additive** ($\Delta$) or **Multiplicative** ($\gamma$) risks—each targeting a single budget type (`Elapsed time`, `Human labor hours`, or `AI credits`)—in **3.1 Risk Identification Matrix**, and map risks N:N to affected tasks in **3.2 Associated Risk-Task Mapping**.
    4. Translate the task matrix, risks, and correlations into a JSON input for the [Monte Carlo Simulation CLI](../scripts/monte-carlos-simulation/README.md) and populate **1.2 Financial & Strategic Viability Metrics** and **4.3 Total Forecasted Budget To Completion** with the resulting P10/P50/P90 outputs.

### 4.4 `feed/spikes/` ###

- **Spike Template ([`SPIKE-000000-template.md`](../feed/spikes/SPIKE-000000-template.md)):**
  - **What it is for:** Time-boxed research artifact used to explore a specific problem, benchmark technology feasibility, brainstorm approaches, or test a hypothesis. Unlike `SPEC`s, spikes do not directly generate implementation or execution artifacts.
  - **How to use it:** Copy and number with six digits (e.g., `SPIKE-000001-kafka-latency.md`) and complete **Preface**, **1. Research Objectives & Questions**, **2. Research Methodology & Approach**, **3. Resulting Insights & Findings**, **4. Implications & Recommendations**, and **5. Conclusion** to inform future `SPEC`s or `ADR`s.

### 4.5 `feed/dynmats/` ###

The `dynmats` directory contains "Dynamic Matrices"—feature-specific test matrices covering
integration, unit, smoke, performance, and security validation. Unlike `stamats`, dynamic matrices
are updated and executed frequently during active feature development and feed into `flow/tmers/`.
Their outcomes help developers choose implementation approaches, refine `SPEC`s, or validate
hypotheses with a `SPIKE`.

- **Integration Matrix Template ([`INTMAT-000000-template.md`](../feed/dynmats/intmats/INTMAT-000000-template.md)) in `feed/dynmats/intmats/`:**
  - **What it is for:** Validates that one or more new developments integrate properly with the whole system and existing features across common and edge scenarios, often using logging and monitoring to verify internal states and flows.
  - **How to use it:** Copy and number with six digits (e.g., `INTMAT-000001.md`), summarize the developments under test, define `INT-TC-00001` test cases with prerequisites and priorities in **Test Matrix**, and specify setup and commands in **Prerequisites** and **Execution Instructions**. Run it to produce a `TMER`, and later promote enduring cases to `anchor/stamats/`.
- **Unitary Matrix Template ([`UNITMAT-000000-template.md`](../feed/dynmats/unitmats/UNITMAT-000000-template.md)) in `feed/dynmats/unitmats/`:**
  - **What it is for:** Validates isolated components and internal flows—using mocks where isolation is required (subject to project understandings in `preferences/understandings/`)—with detailed inspection of internal states.
  - **How to use it:** Copy and number with six digits (e.g., `UNITMAT-000001.md`), list `UNIT-TC-00001` test cases in **Test Matrix**, document mocks/setup in **Prerequisites**, and add runner commands in **Execution Instructions**.

## 5. Public Artifacts ##

The `public` directory contains artifacts intended to be shared with external stakeholders,
such as system usage guides, developer onboarding guides, and interface contracts. These artifacts
allow external consumers and integrators to interact with the system without exposing internal
implementation details. Non-external `public` artifacts are committed to the source repository.

### 5.1 `public/contracts/` ###

- **External Interface Contract Template ([`CONTRACT-000000-template.md`](../public/contracts/CONTRACT-000000-template.md)):**
  - **What it is for:** Defines an External System Interface Specification (ISIS) for external partners or systems integrating at the API boundary without exposing internal databases or topologies.
  - **How to use it:** Copy and number with six digits (e.g., `CONTRACT-000001-ingestion-api.md`), document target endpoints and sandbox/production URLs in **System Integration Overview**, and fill **1. Security & Authentication Policy**, **2. Request Contract Specification** (mandatory headers and JSON payload examples), **3. Response Schema & HTTP Status Codes**, and **4. Rate Limits & Reliability Policies** (throttling, timeouts, retry/backoff).

### 5.2 `public/developer/` ###

- **Developer Guide Template ([`DEV-GUIDE-000000-template.md`](../public/developer/DEV-GUIDE-000000-template.md)):**
  - **What it is for:** Provides an architecture and engineering onboarding blueprint for developers working on or integrating with the project.
  - **How to use it:** Copy and number with six digits (e.g., `DEV-GUIDE-000001.md`) and populate **1. Executive Context & Financial Guardrails**, **2. Architectural Design Patterns & Principles**, **3. Directory & Repository Structure**, **4. Exposed Interfaces & API Contracts**, **5. Risk-Based Decision Matrix & Deep Uncertainty Mitigation**, and **6. Developer Onboarding & Quickstart** (prerequisites, local run, test verification).

### 5.3 `public/user/` ###

- **Usage Guide Template ([`USAGE-GUIDE-000000-template.md`](../public/user/USAGE-GUIDE-000000-template.md)):**
  - **What it is for:** Provides an end-user operational manual explaining system capabilities, onboarding setup, day-one workflows, boundaries, and support escalation.
  - **How to use it:** Copy and number with six digits (e.g., `USAGE-GUIDE-000001.md`) and complete **1. System Overview & Value Proposition**, **2. Prerequisites & Onboarding Setup**, **3. Core Operational Workflows (Day-One Execution)**, **4. Risk Management, Fallbacks & Operational Boundaries**, and **5. Performance Tracking & Continuous Improvement**.

### 5.4 `public/external/` ###

The `public/external` directory contains any external third-party artifacts used in the project,
such as vendor documentation, external API specs, or library references. It is excluded from the
source code repository in [`.gitignore-example`](../.gitignore-example).

## 6. Backward Artifacts (`backward/`) ##

The `backward` directory holds legacy or unstructured documentation and notes that do not yet
conform to any standard template, preserving backward compatibility until they can be migrated.
It is excluded from the source code repository in [`.gitignore-example`](../.gitignore-example).

- **Unstructured Documentation Example ([`unstructured-documentation.md`](../backward/unstructured-documentation.md)):**
  - **What it is for:** Illustrates how free-form legacy notes or pre-template documents are parked in `backward/`.
  - **How to use it:** Place existing unformatted project notes or legacy documentation into `docs/artifacts/backward/` as-is, then incrementally migrate relevant facts into structured `anchor/`, `feed/`, or `public/` templates.

## 7. Guides (`guides/`) ##

The `guides` directory provides cross-cutting standards, authoring workflows, and forecasting
methodologies referenced by all other templates.

- **[`artifacts-creation-workflow.md`](./artifacts-creation-workflow.md):** This guide; defines the canonical `docs/artifacts/` directory structure, maps every template directory, and explains when and how to create each artifact.
- **[`markdown-syntax-guide.md`](./markdown-syntax-guide.md):** Establishes Markdown formatting standards (heading hierarchy, text emphasis, table alignment, GFM callouts, fenced code blocks, checklists, and relative links).
- **[`mermaid-diagramming-guide.md`](./mermaid-diagramming-guide.md):** Documents Mermaid diagram types (`flowchart`, `sequenceDiagram`, `gantt`, `pie`, `xychart-beta`, `quadrantChart`, etc.) and syntax/style rules for embedding diagrams-as-code.
- **[`risks-suggestions.md`](./risks-suggestions.md):** Provides a quick step-by-step checklist for brainstorming task-derived and context-derived risks, deduplicating them, linking them to affected tasks, and computing their inputs for a `SPEC`.
- **[`specifications-forecasting-guide.md`](./specifications-forecasting-guide.md):** Detailed companion manual for filling `SPEC-000000-template.md`, covering evidence-based `P10`/`P50`/`P90` estimation, fractal/stochastic inputs, task interdependency graphs, three-dimension budgets, risk interaction profiles, and quantitative risk modifiers ($\Delta$, $\gamma$, $N_i$, $T_l$).

## 8. Instructions (`instructions/`) ##

The `instructions` directory stores role definitions and behavioral rules used to prime AI models
(or team contributors) during development and governance sessions, often referenced from
`preferences/understandings/`.

- **Senior Developer Instructions ([`senior-developer.md`](../instructions/senior-developer.md)):**
  - **What it is for:** Defines the AI Senior Software Developer persona (specialized in JVM/Java 17 and Gradle) with strict rules on reading documentation, following template conventions, keeping `anchor` synchronized, creating `SPER`/`TMER` records, stopping on contradictions, avoiding reflection in production code, and running the Monte Carlo simulation CLI for `SPEC` forecasts.
  - **How to use it:** Supply as session/system instructions or reference it in `UND-XXXXXX.md` when delegating implementation, testing, or `SPEC`/`SPER` tasks to an AI coding agent.
- **Tech Lead & Business Administrator Instructions ([`tech-lead-business-administrator.md`](../instructions/tech-lead-business-administrator.md)):**
  - **What it is for:** Defines the Tech Lead and Business Administrator persona responsible for overseeing both technical architecture/delivery and business/financial governance.
  - **How to use it:** Supply as role context when an AI agent or contributor is reviewing cross-functional trade-offs, budgets, or governance artifacts.

## 9. Preferences (`preferences/`) ##

The `preferences` directory serves as persistent shared memory across AI sessions so project-wide
numeric baselines and working conventions remain consistent.

- **Facts Template ([`FACT-000000-template.md`](../preferences/facts/FACT-000000-template.md)) in `preferences/facts/`:**
  - **What it is for:** Stores concrete, dynamic key-value facts shared across AI sessions (e.g., senior developer hourly cost, AI credit-to-USD conversion rate, average spec/sper credit costs, repository languages, last anchor update timestamp).
  - **How to use it:** Copy and number with six digits (e.g., `FACT-000001.md`), populate the `Key | Value` table with current project parameters, read it when starting AI-assisted planning or `SPEC`/`SPER` authoring, and update values whenever rates, stack details, or anchor timestamps change.
- **Understandings Template ([`UND-000000-template.md`](../preferences/understandings/UND-000000-template.md)) in `preferences/understandings/`:**
  - **What it is for:** Stores semantic rules and team conventions across AI sessions (e.g., avoiding mocks when possible, keeping `anchor` updated when `SPEC`s change key components, which role prompt in `instructions/` the AI should adopt).
  - **How to use it:** Copy and number with six digits (e.g., `UND-000001.md`), list each standing convention as a row in the **Understandings** table, and review or append entries whenever team agreements evolve.

## 10. Ready-to-Use Prompts (`ready-to-use/`) ##

The `ready-to-use` directory contains parameterized, repeatable prompt templates (`{{Parameter}}`)
designed to run standardized AI workflows on demand.

- **RTU Base Template ([`RTU-000000-template.md`](../ready-to-use/RTU-000000-template.md)):**
  - **What it is for:** Provides the reusable structure for creating new parameterized AI prompt artifacts.
  - **How to use it:** Copy and number with six digits (e.g., `RTU-000002-my-task.md`). Declare configurable inputs under **Parameters**, write prompt instructions referencing those inputs with `{{Parameter}}` placeholders under **Description** (or **Task**), and document step-by-step execution under **Usage**.
- **Update Anchor Documentation Prompt ([`RTU-000001-update-anchor-documentation.md`](../ready-to-use/RTU-000001-update-anchor-documentation.md)):**
  - **What it is for:** Automates synchronizing `anchor` documentation (`components/`, `adrs/`, and `stamats/`) after implementation cycles.
  - **How to use it:** Fill the `Subprojects` parameter with the codebase directories to inspect (e.g., `bootstrap/`, `modules/`, `libraries/`) and pass the prompt to an AI model. The AI reads recent `SPER` and `TMER` records plus the listed subprojects, updates changed `COMPONENT` and `ADR` files, and promotes stable test cases from `feed/dynmats/` into `anchor/stamats/regmats/` and `anchor/stamats/accmats/`.

## 11. Reports (`reports/`) ##

The `reports` directory provides a tiered project inception and operational governance reporting
framework (designed for a structured governance reporting pipeline and excluded from the main source repo
via [`.gitignore-example`](../.gitignore-example)). It is organized into `handbooks/` (SOPs and
scoring guides) and `history/` (the report templates by governance tier).

### 11.1 `reports/handbooks/` ###

Each handbook explains the philosophy, formulas, Mermaid models, worked examples, and audit
checklists needed to complete its corresponding report template:

- **[`project_manager_s_inception_architecture_handbook.md`](../reports/handbooks/project_manager_s_inception_architecture_handbook.md):** Tier 0 SOP explaining ASC 350-40 CapEx/OpEx rules, EVM, $RAROTI$, SIAM maturity levels (1–5), $RCI$, $TDAR$/$RIP$/$OOS$, $EMV$, $EVII$ spikes, and section-by-section instructions for completing the Inception Blueprint.
- **[`engineering_manager_handbook_weekly_reporting.md`](../reports/handbooks/engineering_manager_handbook_weekly_reporting.md):** Tier 1 SOP explaining how to pull sprint metrics and calculate Net Effective Work ($\Delta W_{\text{eff}}$), $NVR$, $RIP$, $OOS$, Constraint Friction Index ($CFI_w$), $CER$, and automated governance escalation flags.
- **[`senior_manager_handbook_monthly_governance.md`](../reports/handbooks/senior_manager_handbook_monthly_governance.md):** Tier 2 SOP explaining monthly EVM ($CV$, $SV$, $CPI$, $SPI$, $EAC$, $VAC$, $TCPI$), Bowtie/SIAM dependency analysis, PERT/SCRA task cruciality, $RCI$, Scope Gold-Plating ($SGP$), and $EMV$ risk logs.
- **[`director_handbook_quarterly_strategy.md`](../reports/handbooks/director_handbook_quarterly_strategy.md):** Tier 3 SOP explaining quarterly portfolio governance, sunk-cost-free $NPV_{\text{rem}}$, $RAROTI$, Portfolio $VaR_{95}$, $TDAR$, Real Options (Scale, Stage, Pivot, Abandon), $EVII$, and Adaptation Tipping Points (ATPs).
- **[`story-points-scoring-system.md`](../reports/handbooks/story-points-scoring-system.md):** Reference guide for relative story-point estimation using the modified Fibonacci sequence (`1, 2, 3, 5, 8, 13, 21`) across Complexity, Volume, and Uncertainty, including anchor-story calibration and splitting rules for `13+` items (used in `EPIC`s and Inception blueprints).

### 11.2 `reports/history/` ###

Report templates are split into four subdirectories corresponding to governance tiers:

- **Tier 0 — Inception Blueprint ([`INCEPCTION-000000-PROJECT-000000.md`](../reports/history/inception/INCEPCTION-000000-PROJECT-000000.md)) in `reports/history/inception/`:**
  - **What it is for:** Establishes the full project baseline before active sprint execution—business case, CapEx/OpEx budgets, system context and sequence diagrams, SIAM target levels, NFRs, $RCI$ capacity plan, story-point rules, Gantt roadmap, $EMV$/$VaR_{95}$ risks, $EVII$ spikes, and Architecture/SecOps/FinOps sign-offs.
  - **How to use it:** Copy and rename with the inception and project IDs before decomposing work into `EPIC`s (`feed/epics/`). Follow `project_manager_s_inception_architecture_handbook.md` to populate every section and freeze the baseline upon sign-off.
- **Tier 1 — Weekly Status Report ([`WR-PROJECT-000000-YYYY-MM-DD.md`](../reports/history/weekly/WR-PROJECT-000000-YYYY-MM-DD.md)) in `reports/history/weekly/`:**
  - **What it is for:** Captures weekly sprint telemetry for Senior Management—health status, narrative summary, net work vs. rework dynamics, flow pipeline, blocker friction ($CFI_w$), risk mitigation compliance ($CER$), threshold alerts, and escalation requests.
  - **How to use it:** Copy weekly using the project code and report date (e.g., `WR-PROJ01-2026-11-20.md`) and fill it following `engineering_manager_handbook_weekly_reporting.md`.
- **Tier 2 — Monthly Governance Report ([`MR-PROJECT-000000-YYYY-MM-DD.md`](../reports/history/monthly/MR-PROJECT-000000-YYYY-MM-DD.md)) in `reports/history/monthly/`:**
  - **What it is for:** Summarizes monthly program alignment for Directors—stage-gate status, PSS–PDS system maturity alignment, bowtie risk models, $EMV$/$VAC$/$EAC$ financials, PERT/SCRA schedules, FTE capacity health, and Director decision requests.
  - **How to use it:** Copy monthly using the project code and date and complete it using `senior_manager_handbook_monthly_governance.md`.
- **Tier 3 — Quarterly Executive Report ([`QR-PROJECT-000000-YYYY-MM-DD.md`](../reports/history/quarterly/QR-PROJECT-000000-YYYY-MM-DD.md)) in `reports/history/quarterly/`:**
  - **What it is for:** Reports quarterly portfolio capital allocation and strategic value realization to the C-Suite and Board ($NPV_{\text{rem}}$, $RAROTI$, $VaR_{95}$, $TDAR$, strategic quadrant, Real Options/ATPs, $EVII$, and executive sign-offs).
  - **How to use it:** Copy quarterly using the project code and date and complete it following `director_handbook_quarterly_strategy.md`.

## 12. Scripts (`scripts/`) ##

The `scripts` directory contains automation tools that support artifact generation and forecasting.

### 12.1 Artifacts Directory Structure Initializer (`init-artifacts-structure.js`) ###

- **Artifacts Structure Initializer ([`init-artifacts-structure.js`](../scripts/init-artifacts-structure.js)) in `scripts/`:**
  - **What it is for:** A dependency-free Node.js (v18+) script that verifies the expected `<root>/docs/artifacts/` directory hierarchy (`anchor/`, `flow/`, `feed/`, `public/`, `backward/`, `reports/`, and their subdirectories) and creates any missing empty directories without touching `templates/`.
  - **How to use it:**
    1. From the project root, run `node docs/artifacts/templates/scripts/init-artifacts-structure.js` to check and initialize `<cwd>/docs/artifacts/`.
    2. Optionally pass an explicit target project root path: `node docs/artifacts/templates/scripts/init-artifacts-structure.js /path/to/project-root`.
    3. Review the `[created]` / `[exists]` summary output to confirm all 25 artifact subdirectories are in place.

### 12.2 Monte Carlo Simulation CLI (`monte-carlos-simulation/`) ###

- **Monte Carlo Simulation CLI ([`monte-carlos-simulation/README.md`](../scripts/monte-carlos-simulation/README.md)) in `scripts/monte-carlos-simulation/`:**
  - **What it is for:** A dependency-free Node.js (v18+) CLI (`monte-carlo-simulation.js`, contract `4.0.0`) that runs probabilistic schedule and cost simulations for a `SPEC`, outputting `p10`, `p50`, `p90`, `min`, `max`, and `mean` statistics for `elapsedHours`, `laborHours`, `aiCredits`, and monetary costs.
  - **How to use it:**
    1. Translate the `SPEC` task matrix (optimistic/mostLikely/pessimistic estimates, `dependsOn`, `fractal`, `loop`), single-budget risks (`additive` or `multipliers`), cost rates, and optional disjoint `riskOccurrencePair` correlations into a JSON file following [`examples/ai-client-forecast.json`](../scripts/monte-carlos-simulation/examples/ai-client-forecast.json) and [`README.md`](../scripts/monte-carlos-simulation/README.md).
    2. Run `node monte-carlo-simulation.js <input.json> <output.json>` from `scripts/monte-carlos-simulation/`.
    3. Use the simulated `p10`, `p50`, and `p90` metrics to populate Sections 1.2 and 4.3 of the `SPEC`.

## 13. Root Template Files ##

At the root of `docs/artifacts/templates/`, two reference files govern the template collection itself:

- **[`.gitignore-example`](../.gitignore-example):** Sample `.gitignore` entries showing which `docs/artifacts/` directories (`feed`, `flow`, `templates`, `public/external`, `backward`, `reports`) should be excluded from the project's source code repository so only `anchor` and non-external `public` artifacts are version-controlled alongside code. Copy the relevant entries into your project's `.gitignore`.
- **[`README.md`](../README.md):** Tracks the current template suite version and release notes summarizing template additions and structural changes.