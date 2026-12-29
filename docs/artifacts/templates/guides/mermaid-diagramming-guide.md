# Mermaid Diagramming Guide: Overview & Standards

## 1. Introduction & Core Concept

**Mermaid** is a JavaScript-based diagramming and charting tool that renders markdown-inspired text definitions into dynamic visual diagrams.

By treating **"Diagrams as Code,"** Mermaid allows you to embed architectural drawings, data visualizers, and process flows directly alongside project code and documentation.

### Key Benefits

* **Version Control:** Text-based diagrams can be tracked, diffed, and reviewed in Git.
* **Maintainability:** Refactor structures, update workflows, or fix typos without editing raster images.
* **Integration:** Native support across GitHub, GitLab, Notion, Azure DevOps, Obsidian, and major documentation engines.

---

## 2. Declarative Visual Languages

While Mermaid is one of the most versatile diagram-as-code languages, it belongs to an ecosystem of specialized visual modeling languages:

| Language | Primary Focus | Best Used For |
| --- | --- | --- |
| **Mermaid** | All-in-one general diagramming | Documentation, flowcharts, timelines, multi-type graphs |
| **Vega / Vega-Lite** | Advanced data visualization | Complex statistical charts, dynamic heatmaps, data science |
| **PlantUML** | Technical design & UML | Enterprise software design, legacy UML specs, deployment models |
| **D2** | Software architecture | Modern layout engine for backend & infrastructure topology |
| **Graphviz (DOT)** | Graph theory & networks | Graph algorithms, automatic hierarchical layout graphs |

---

## 3. Supported Diagram Types

Mermaid supports **30+ diagram types**, categorized below by domain and use case:

```
                        ┌──────────────────────────────────────────┐
                        │          MERMAID DIAGRAM TYPES           │
                        └────────────────────┬─────────────────────┘
                                             │
      ┌──────────────────┬───────────────────┼───────────────────┬──────────────────┐
      ▼                  ▼                   ▼                   ▼                  ▼
┌───────────┐      ┌───────────┐       ┌───────────┐       ┌───────────┐      ┌───────────┐
│   DATA    │      │ SOFTWARE  │       │ PROCESSES │       │  PROJECT  │      │ STRATEGY  │
│  VISUALS  │      │   & ERD   │       │ & SYSTEMS │       │ PLANNING  │      │ & PARAMS  │
└───────────┘      └───────────┘       └───────────┘       └───────────┘      └───────────┘

```

### Data Visualizations & Charts

* **`pie` (Pie Chart):** Proportional distribution of single-variable data.
* **`xychart-beta` (Bar & Line Charts):** Standard 2D Cartesian charts supporting categorical and numerical data series.
* **`quadrantChart` (Quadrant Chart):** 2x2 grid matrix mapping items across two axes (e.g., Risk vs. Value).
* **`radar` (Radar Chart):** Multivariate performance profiles across multiple metrics.
* **`sankey` (Sankey Diagram):** Proportional volume transfer and flow allocations between states.
* **`treemap` (Treemap):** Nested rectangular hierarchies representing relative weights.

### Software Architecture & Data Modeling

* **`flowchart` / `graph` (Flowchart):** Directional logic, decision trees, and system step flows.
* **`classDiagram` (Class Diagram):** Object-oriented structural models, interfaces, and inheritance relationships.
* **`erDiagram` (Entity-Relationship Diagram):** Relational database schemas and cardinalities.
* **`C4Context` / `C4Container` (C4 Architecture):** Multi-tiered software architecture mapping (Context, Container, Component).
* **`architecture` (Infrastructure Diagram):** Cloud services, networking topology, and system hardware components.
* **`block` (Block Diagram):** Structural block layouts and physical/logical groupings.
* **`requirementDiagram` (Requirement Diagram):** Formal spec requirements paired with system test verifications.

### System Processes & Interactions

* **`sequenceDiagram` (Sequence Diagram):** Synchronous/asynchronous participant messaging sequence over time.
* **`zenuml` (ZenUML):** Expressive, code-structured sequence notation.
* **`stateDiagram` (State Machine):** Finite state transitions, actions, and system states.
* **`eventmodeling` (Event Modeling):** Slice-based event-driven workflow mapping UI inputs, commands, and read models.
* **`journey` (User Journey Map):** Step-by-step customer touchpoints paired with satisfaction indicators.

### Project Planning & Knowledge Management

* **`gantt` (Gantt Chart):** Project schedules, work breakdown structures (WBS), and milestones.
* **`kanban` (Kanban Board):** Task lifecycle tracking organized across status columns.
* **`mindmap` (Mindmap):** Tree-structured visual brainstorming and concept mapping.
* **`timeline` (Timeline):** Sequential chronology and milestone histories.
* **`treeView` (Tree View):** Directory trees and file structural paths.

### Engineering Operations & Technical Analysis

* **`gitGraph` (Git Graph):** Branching strategies, commits, tags, and pull request merges.
* **`ishikawa` / `fishbone` (Fishbone Diagram):** Root-cause failure analysis and effect attribution.
* **`venn` (Venn Diagram):** Overlapping dynamic set interrelationships.
* **`wardley` (Wardley Map):** Value chain mapping against evolutionary lifecycle stages.
* **`packet` (Packet Diagram):** Bit and byte offset mapping for protocol headers.
* **`railroad` (Railroad Diagram):** Formal grammar syntax visualizers (EBNF/PEG).
* **`cynefin` (Cynefin Framework):** Domain categorization for problem-solving strategies.

---

## 4. Documentation Syntax Quickstart

To include a Mermaid diagram in your Markdown documentation, place the code inside a code block marked with `mermaid`:

```markdown
    ```mermaid
    pie title Project Allocation
        "Development" : 45
        "Testing" : 25
        "Documentation" : 20
        "Operations" : 10
    ```

```

### Example 1: Bar & Line Chart (`xychart-beta`)

```markdown
    ```mermaid
    xychart-beta
        title "Monthly Server Traffic (2026)"
        x-axis [Jan, Feb, Mar, Apr, May, Jun]
        y-axis "Requests (Thousands)" 0 --> 100
        bar [45, 55, 65, 80, 85, 90]
        line [30, 40, 50, 70, 75, 85]
    ```

```

### Example 2: Process Flowchart (`flowchart`)

```markdown
    ```mermaid
    flowchart LR
        A[Client Request] --> B{Valid Payload?}
        B -- Yes --> C[Process Transaction]
        B -- No --> D[Return 400 Error]
        C --> E[Write to Database]
    ```

```

---

## 5. Style & Documentation Standards

To keep documentation clean, consistent, and easy to read across teams, follow these rules when writing Mermaid code:

1. **Use Explicit Direction:** For flowcharts, explicitly state layout directions: `TD`/`TB` (Top-Down) or `LR` (Left-to-Right).
2. **Assign Clear Node IDs:** Separate node identifiers from their display labels.
* *Good:* `db_main[(Primary Database)]`
* *Avoid:* `PrimaryDatabase[(Primary Database)]`


3. **Keep Diagrams Focused:** Avoid packing too much detail into a single diagram. Break large architectures into smaller diagrams using C4 models or separate sub-graphs.
4. **Prefer Code Formatting:** Keep line lengths readable and indent nested logic (such as subgraphs or state blocks) consistently.