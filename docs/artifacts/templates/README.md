# Documentation Artifacts — Provider-Agnostic Agentic Framework

**Version:** `1.3.5`

## 1. Vision

**Documentation Artifacts** is a full agentic software engineering and governance framework designed to be completely **agnostic to any agent provider, model provider, and MCP provider**.

Rather than coupling team workflows to a proprietary platform, IDE plugin, or vendor-specific orchestration runtime, the entire development lifecycle—from executive inception and probabilistic forecasting to code generation, testing, and architectural synchronization—is driven by **plain Markdown artifacts**, **Mermaid diagrams-as-code**, **parameterized prompt workflows**, and **dependency-free CLI scripts**.

Because all state, context, roles, and execution records live in structured, versionable text files:

* **Zero Agent Lock-In:** Works identically with any coding agent, CLI assistant, IDE copilot, or human developer.
* **Zero Model Lock-In:** Prompts, specs, shared memory (`preferences/`), and role personas (`instructions/`) transfer cleanly across any LLM provider or model generation.
* **Zero MCP / Tooling Lock-In:** External integrations and protocols remain optional accelerators rather than hard dependencies; every workflow can be executed directly over the filesystem and standard CLI tools.
* **Code-Synchronized Truth:** Strict separation between **persistent codebase documentation** and **ephemeral local development artifacts** prevents repository bloat while keeping architecture, decisions, and user contracts permanently aligned with the source code.

---

## 2. Framework Summary

### 2.1 Persistent vs. Ephemeral Artifact Lifecycle

The framework separates artifacts by durability and scope (see [`.gitignore-example`](./.gitignore-example)):

| Directory | Lifecycle | Committed to Codebase | Purpose |
| :--- | :---: | :---: | :--- |
| **`anchor/`** | **Persistent** | **Yes** | Living technical truth synchronized with source code: ADRs, component descriptors, feasibility analysis, static acceptance/regression test matrices (`stamats/`), and release notes. |
| **`public/`** | **Persistent** *(except `public/external/`)* | **Yes** | External-facing API contracts, developer onboarding blueprints, and end-user operational manuals. (`public/external/` holds third-party references and is excluded.) |
| **`feed/`** | **Ephemeral** | No | Local planning and AI context inputs (`epics/`, `stories/`, `specs/`, `spikes/`, `dynmats/`). Consumed during active development and deleted once changes are consolidated into `anchor/`. |
| **`flow/`** | **Ephemeral** | No | Execution records (`spers/`, `tmers/`) capturing actual time/labor/AI-credit spend, forecasting drift, implementation decisions, and test outcomes. Kept locally or archived externally. |
| **`reports/`** | **Externalized** | No | Multi-tier governance handbooks and periodic executive/management reports (Inception, Weekly, Monthly, Quarterly). |
| **`backward/`** | **Ephemeral** | No | Staging area for legacy or unstructured documentation pending migration into standard templates. |
| **`templates/`** | **Reference (Read-Only)** | No | This framework suite—guides, templates, role instructions, shared-memory templates, Ready-to-Use (RTU) prompts, and utility scripts. |

```mermaid
flowchart LR
    subgraph Gov["Governance & Strategy (reports/)"]
        T0["Tier 0: Inception"]
        T123["Tier 1–3: Weekly / Monthly / Quarterly"]
    end

    subgraph Ephemeral["Ephemeral Local Agentic Cycle (gitignored)"]
        PREF["Preferences & Role Instructions"]
        FEED["feed/: Epics, Stories, Specs, Spikes, Dynmats"]
        MC["Monte Carlo CLI Forecast"]
        FLOW["flow/: SPERs & TMERs"]
    end

    subgraph Persistent["Persistent Repository Truth (committed)"]
        CODE["Source Code"]
        ANCHOR["anchor/: ADRs, Components, Analysis, Stamats, Releases"]
        PUBLIC["public/: Contracts, Dev Guides, User Guides"]
    end

    T0 --> FEED
    PREF --> FEED
    FEED <--> MC
    FEED --> CODE
    CODE --> FLOW
    FLOW -->|"RTU-000001 Sync & Cleanup"| ANCHOR
    ANCHOR --> PUBLIC
    FLOW -.-> T123
    ANCHOR -.->|"Context for next cycle"| FEED
```

### 2.2 Roles Involved Across the Framework

Every artifact aligns with specific human and AI personas across strategic governance, technical leadership, and local engineering delivery:

| Role | Primary Artifacts | Core Responsibilities |
| :--- | :--- | :--- |
| **Director / VP / C-Suite & Portfolio Strategist** | `reports/history/quarterly/` (`QR`), `anchor/analysis/` | Quarterly capital allocation ( $NPV_{\text{rem}}$, $RAROTI$, $VaR_{95}$, $TDAR$ ), Real Options, and strategic feasibility sign-off. |
| **Senior Engineering Manager / Program Manager** | `reports/history/monthly/` (`MR`), `reports/handbooks/` | Monthly Earned Value Management ( $CPI$, $SPI$, $EAC$, $VAC$ ), SIAM dependency alignment, and risk economics ( $EMV$ ). |
| **Project Manager / Solution Architect** | `reports/history/inception/` (`INCEPCTION`), `anchor/analysis/`, `anchor/adrs/` | Tier 0 project baselining, CapEx/OpEx budgets, SIAM targets, capacity planning ( $RCI$ ), and story-point calibration. |
| **Engineering Manager / Scrum Master** | `reports/history/weekly/` (`WR`), `feed/epics/` | Weekly sprint telemetry, net effective work, rework velocity, blocker friction ( $CFI_w$ ), and escalations. |
| **Tech Lead & Business Administrator** | `instructions/tech-lead-business-administrator.md`, `feed/epics/`, `feed/specs/`, `anchor/adrs/` | Bridges architecture and business governance; decomposes milestones into epics/stories, reviews ADRs, and validates probabilistic budgets. |
| **Senior Software Developer (Human or AI Agent)** | `instructions/senior-developer.md`, `feed/`, `flow/`, `preferences/`, `ready-to-use/`, `anchor/` | Executes local agentic cycles (`EPIC` → `STORY`/`SPEC`/`SPIKE`/`dynmats` → code → `SPER`/`TMER`), runs Monte Carlo forecasts, and synchronizes `anchor/` and `public/` before cleaning up ephemeral files. |
| **External Integrators, Onboarding Devs & End Users** | `public/contracts/`, `public/developer/`, `public/user/` | Consume API boundaries, architecture onboarding guides, and day-one operational manuals without internal implementation exposure. |

### 2.3 Core Agentic Mechanics

* **Probabilistic Human-AI Forecasting:** `SPEC` templates estimate tasks across three independent budgets (**Elapsed Time**, **Human Labor**, and **AI Credits**), modeling execution modes (`AUT`, `AUG`, `HUM`), fractal decomposition, stochastic feedback loops, and N:N risk modifiers via the dependency-free [Monte Carlo Simulation CLI](./scripts/monte-carlos-simulation/README.md).
* **Cross-Session Shared Memory:** `preferences/facts/` (concrete key-value parameters such as labor rates, credit conversion rates, and stack metadata) and `preferences/understandings/` (standing engineering conventions) preserve continuity across AI sessions and providers.
* **Repeatable Prompt Workflows (RTUs):** Parameterized prompts in `ready-to-use/` standardize end-to-end epic execution ([`RTU-000002`](./ready-to-use/RTU-000002-epic-workflow.md)) and post-implementation consolidation from ephemeral `feed/` + `flow/` records into persistent `anchor/` + `public/` docs ([`RTU-000001`](./ready-to-use/RTU-000001-update-anchor-documentation.md)).

### 2.4 Quick Start

1. **Initialize the artifact directory tree** from your target project root (requires Node.js 18+):

```bash
node docs/artifacts/templates/scripts/init-artifacts-structure.js
```

2. **Configure `.gitignore`** using [`.gitignore-example`](./.gitignore-example) so ephemeral directories (`feed/`, `flow/`, `templates/`, `public/external/`, `backward/`, `reports/`) stay out of the primary source repository while `anchor/` and non-external `public/` remain version-controlled.
3. **Seed shared memory & persona rules** by copying [`FACT-000000-template.md`](./preferences/facts/FACT-000000-template.md) and [`UND-000000-template.md`](./preferences/understandings/UND-000000-template.md) and referencing an agent persona from [`instructions/`](./instructions/senior-developer.md).
4. **Run a local agentic cycle** following [`artifacts-creation-workflow.md`](./guides/artifacts-creation-workflow.md) and [`RTU-000002-epic-workflow.md`](./ready-to-use/RTU-000002-epic-workflow.md), then synchronize persistent docs and clean up local `feed/` and `flow/` files with [`RTU-000001-update-anchor-documentation.md`](./ready-to-use/RTU-000001-update-anchor-documentation.md).

---

## 3. Table of Contents

### 3.1 Guides & Cross-Cutting Standards (`guides/`)

| Guide | Purpose |
| :--- | :--- |
| [Artifacts Creation Workflow](./guides/artifacts-creation-workflow.md) | Master step-by-step handbook covering the directory structure and usage of every artifact type. |
| [Markdown Syntax Guide](./guides/markdown-syntax-guide.md) | Heading hierarchy, tables, GFM callouts, code blocks, lists, and link standards. |
| [Mermaid Diagramming Guide](./guides/mermaid-diagramming-guide.md) | Supported Mermaid diagram types and diagrams-as-code formatting conventions. |
| [Specifications Forecasting Guide](./guides/specifications-forecasting-guide.md) | Evidence-based `P10`/`P50`/`P90` estimation, three-dimension budgets, dependency graphs, and risk quantification for `SPEC`s. |
| [Risks Suggestions](./guides/risks-suggestions.md) | Step-by-step checklist for identifying, deduplicating, and mapping task and contextual risks. |

### 3.2 Persistent Codebase Templates (`anchor/` & `public/`)

#### Anchor Artifacts (`anchor/` — Committed)

| Template | Purpose |
| :--- | :--- |
| [ADR Index (`anchor/adrs/README.md`)](./anchor/adrs/README.md) | Central index, reading order, and open-decision traceability for all ADRs. |
| [ADR Template (`ADR-000000`)](./anchor/adrs/ADR-000000-template.md) | Individual Architectural Decision Record (Context, Decision, Consequences). |
| [Component Template (`COMPONENT-000000`)](./anchor/components/COMPONENT-000000-template.md) | Living component descriptor documenting responsibilities, interfaces, and behavior. |
| [Analysis Index (`anchor/analysis/README.md`)](./anchor/analysis/README.md) | Entry point, decision synopsis, and role-based reading paths for multi-chapter feasibility papers. |
| [Analysis Chapter Template (`CHAPTER-000000`)](./anchor/analysis/CHAPTER-000000-template.md) | Numbered chapter structure for technical, financial, and business analysis. |
| [Static Acceptance Matrix (`ACCMAT-000000`)](./anchor/stamats/accmats/ACCMAT-000000-template.md) | End-user contract validation against real services (no mocks). |
| [Static Regression Matrix (`REGMAT-000000`)](./anchor/stamats/regmats/REGMAT-000000-template.md) | System-wide technical regression validation against real services (no mocks). |
| [Release Notes Template (`RELEASE-NOTES-V0.0.0`)](./anchor/versioning/RELEASE-NOTES-V0.0.0.md) | Standardized version changelog summarizing code and anchor updates per release. |

#### Public Artifacts (`public/` — Committed, except `public/external/`)

| Template | Purpose |
| :--- | :--- |
| [External Interface Contract (`CONTRACT-000000`)](./public/contracts/CONTRACT-000000-template.md) | External System Interface Specification (security, request/response schemas, rate limits, retries). |
| [Developer Guide (`DEV-GUIDE-000000`)](./public/developer/DEV-GUIDE-000000-template.md) | Architecture patterns, repository layout, exposed APIs, and local onboarding quickstart. |
| [User Usage Guide (`USAGE-GUIDE-000000`)](./public/user/USAGE-GUIDE-000000-template.md) | End-user operational manual covering onboarding, day-one workflows, and operational boundaries. |

### 3.3 Ephemeral Local Development Templates (`feed/`, `flow/`, `backward/`)

#### Feed Artifacts (`feed/` — Ephemeral Inputs, Gitignored)

| Template | Purpose |
| :--- | :--- |
| [Epic Template (`EPIC-000000`)](./feed/epics/EPIC-000000-template.md) | Milestone vertex linking inception baselines to scored stories and downstream agentic artifacts. |
| [Story Template (`STORY-000000`)](./feed/stories/STORY-000000-template.md) | Lightweight user story or technical enabler draft feeding into `SPEC`s or `SPIKE`s. |
| [Specification Template (`SPEC-000000`)](./feed/specs/SPEC-000000-template.md) | Self-contained engineering spec with task execution matrix, DAG, risk register, and Monte Carlo P10/P50/P90 forecasts. |
| [Spike Template (`SPIKE-000000`)](./feed/spikes/SPIKE-000000-template.md) | Time-boxed research and feasibility study informing future `SPEC`s or `ADR`s. |
| [Integration Test Matrix (`INTMAT-000000`)](./feed/dynmats/intmats/INTMAT-000000-template.md) | Feature-level dynamic integration test matrix executed during active development. |
| [Unitary Test Matrix (`UNITMAT-000000`)](./feed/dynmats/unitmats/UNITMAT-000000-template.md) | Isolated component/unit dynamic test matrix. |

#### Flow Artifacts (`flow/` — Ephemeral Execution History, Gitignored)

| Template | Purpose |
| :--- | :--- |
| [Spec Execution Record (`SPER-000000`)](./flow/spers/SPER-000000-template.md) | Actual execution outcomes, time/labor/AI-credit spend, risk resolutions, and forecasting drift against a `SPEC`. |
| [Test Matrix Execution Record (`TMER-000000`)](./flow/tmers/TMER-000000-template.md) | Execution results, pass/fail summaries, and component failure analysis for static or dynamic test matrices. |

#### Backward Compatibility (`backward/` — Gitignored)

| Template | Purpose |
| :--- | :--- |
| [Unstructured Documentation Example](./backward/unstructured-documentation.md) | Parking format for legacy or free-form notes before migrating into structured artifacts. |

### 3.4 Agentic Enablement (`instructions/`, `preferences/`, `ready-to-use/`)

| Artifact | Category | Purpose |
| :--- | :---: | :--- |
| [Senior Developer Persona](./instructions/senior-developer.md) | `instructions/` | Behavioral rules, artifact conventions, coding standards, and forecasting workflow for an AI or human senior developer. |
| [Tech Lead & Business Administrator Persona](./instructions/tech-lead-business-administrator.md) | `instructions/` | Cross-functional technical architecture and business governance persona. |
| [Facts Template (`FACT-000000`)](./preferences/facts/FACT-000000-template.md) | `preferences/` | Shared key-value memory for project rates, AI credit conversions, stack info, and anchor timestamps. |
| [Understandings Template (`UND-000000`)](./preferences/understandings/UND-000000-template.md) | `preferences/` | Shared semantic memory for standing team agreements and preferred agent rules. |
| [RTU Base Template (`RTU-000000`)](./ready-to-use/RTU-000000-template.md) | `ready-to-use/` | Base format for creating new parameterized (`{{Parameter}}`) AI workflow prompts. |
| [Update Anchor Documentation (`RTU-000001`)](./ready-to-use/RTU-000001-update-anchor-documentation.md) | `ready-to-use/` | Consolidates `feed/` + `flow/` + source code into `anchor/` and `public/`, updates release notes, and prompts ephemeral cleanup. |
| [Epic Workflow (`RTU-000002`)](./ready-to-use/RTU-000002-epic-workflow.md) | `ready-to-use/` | Drives an end-to-end local epic cycle across stories, specs, spikes, dynamic test matrices, SPERs, and TMERs. |

### 3.5 Governance Handbooks & Tiered Reporting (`reports/` — Gitignored)

#### Handbooks (`reports/handbooks/`)

| Handbook | Governance Tier | Target Audience |
| :--- | :---: | :--- |
| [Project Manager's Inception & Architecture Handbook](./reports/handbooks/project_manager_s_inception_architecture_handbook.md) | Tier 0 | Project Managers, Solution Architects, Engineering Managers |
| [Engineering Manager's Weekly Reporting Handbook](./reports/handbooks/engineering_manager_handbook_weekly_reporting.md) | Tier 1 | Engineering Managers, Project Managers, Scrum Masters, Tech Leads |
| [Senior Manager's Monthly Governance Handbook](./reports/handbooks/senior_manager_handbook_monthly_governance.md) | Tier 2 | Senior Engineering Managers, Delivery Directors, Program Managers |
| [Director's Quarterly Strategy Handbook](./reports/handbooks/director_handbook_quarterly_strategy.md) | Tier 3 | Directors of Technology, VPs of Engineering, Portfolio Strategists, C-Suite |
| [Story Points Scoring System](./reports/handbooks/story-points-scoring-system.md) | Cross-Tier | Relative Fibonacci estimation (`1–21`) across Complexity, Volume, and Uncertainty |

#### Report Templates (`reports/history/`)

| Template | Governance Tier | Cadence |
| :--- | :---: | :---: |
| [Inception Blueprint (`INCEPCTION-000000-PROJECT-000000`)](./reports/history/inception/INCEPCTION-000000-PROJECT-000000.md) | Tier 0 | Project Start (Baseline) |
| [Weekly Status Report (`WR-PROJECT-000000-YYYY-MM-DD`)](./reports/history/weekly/WR-PROJECT-000000-YYYY-MM-DD.md) | Tier 1 | Weekly |
| [Monthly Governance Report (`MR-PROJECT-000000-YYYY-MM-DD`)](./reports/history/monthly/MR-PROJECT-000000-YYYY-MM-DD.md) | Tier 2 | Monthly |
| [Quarterly Executive Report (`QR-PROJECT-000000-YYYY-MM-DD`)](./reports/history/quarterly/QR-PROJECT-000000-YYYY-MM-DD.md) | Tier 3 | Quarterly |

### 3.6 Automation Scripts & Reference Files (`scripts/` & Root)

| File | Purpose |
| :--- | :--- |
| [Artifacts Directory Initializer (`init-artifacts-structure.js`)](./scripts/init-artifacts-structure.js) | Dependency-free Node.js script that creates the full `docs/artifacts/` directory tree in a target project. |
| [Monte Carlo Simulation CLI (`monte-carlos-simulation/README.md`)](./scripts/monte-carlos-simulation/README.md) | Dependency-free Node.js CLI (contract `4.0.0`) generating P10/P50/P90 schedule, labor, AI-credit, and cost forecasts for `SPEC`s. |
| [Example Forecast Input (`ai-client-forecast.json`)](./scripts/monte-carlos-simulation/examples/ai-client-forecast.json) | Sample JSON input demonstrating tasks, dependencies, fractal/loop configs, risks, and pairwise correlations. |
| [`.gitignore-example`](./.gitignore-example) | Reference `.gitignore` rules separating persistent (`anchor/`, `public/`) from ephemeral (`feed/`, `flow/`, `reports/`, `backward/`, `templates/`) artifacts. |

---

## 4. Version

**Current:** 1.3.6

## 5. Release Notes


### Release Version: 1.3.6

| Feature | Description |
| :--- | :--- |
| Sanitization | Sanitization for real data |


### Release Version: 1.3.5

| Feature | Description |
| :--- | :--- |
| Updated the RTUs | Updated the RTU for the epic workflow and the anchor artifact update |

### Release Version: 1.3.4

| Feature | Description |
| :--- | :--- |
| Added the initializer script | Helps to create the empty directories structure for the documentation artifacts |
| Added the release notes template | Provides a standardized format for documenting changes in each release |

### Release Version: 1.3.3

| Feature | Description |
| :--- | :--- |
| Added the Epic template | Added the epic as an intermediate artifact between the inception report and the stories that will be used now as the vertex to create a set of other related artifacts like spec, sper, intmat, etc. |

### Release Version: 1.3.2

| Feature | Description |
| :--- | :--- |
| Changed the filenames | Changed the file names to six-digits |
| Added the preferences with facts and understandings | Shared memory to store facts and understandings |
| Inception handbook and template | Differences in the handbook vs template |

### Release Version: 1.3.1

| Feature | Description |
| :--- | :--- |
| Inception Handbook | Modified the handbook content |
| Fix LaTeX `( $` spaces | Added one space between `($` to be `( $` |

### Release Version: 1.3.0

| Feature | Description |
| :--- | :--- |
| Inception Template & Handbook | Added the inception template that helps to describe the project proposal with financial baselines, engineering strategy and technical solution |

### Release Version: 1.2.0

| Feature | Description |
| :--- | :--- |
| Report Templates | Weekly, Monthly and Quarterly Report templates to cover the different target audiences of the project |
| Handbooks | Handbooks with instructions about how to fill the different sections, how to make the calculations and how to draw diagrams |

