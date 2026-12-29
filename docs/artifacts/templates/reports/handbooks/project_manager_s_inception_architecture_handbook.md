# 📘 Project Manager’s Handbook: Inception & Strategic Architecture Analysis (Tier 0 Governance)

**Document Title:** Comprehensive Operating Manual & Concept Guide for Tier 0 Project Baselining  
**Document Code:** `SOP-PM-TIER0-2027-V2`  
**Governing Framework:** Governance Reporting Portal - Project Inception & Alignment Pipeline  
**Target Audience:** New & Senior Project Managers, Agile Coaches, Solution Architects, Engineering Managers  

---

## 1. Governance Overview & Core Philosophy

### 1.1 Why Tier 0 Inception Matters

In enterprise engineering, project failures rarely stem from syntax bugs or coding mistakes; they fail because of **unquantified architectural dependencies**, **miscalculated resource capacity**, **hidden technical debt**, and **misaligned financial expectations**.

The **Tier 0 Inception Phase** is designed to eliminate ambiguity before active sprint execution begins. It acts as the structural baseline for two downstream governance loops:
1. **Tier 1 Operational Telemetry:** Weekly sprint velocity, burndown, and defect tracking.
2. **Tier 2 Financial Governance:** Monthly Earned Value Management (EVM), capital expenditure tracking, and steering committee reporting.

```mermaid
flowchart TD
    subgraph Tier0["Tier 0: Strategic Alignment (Inception Phase)"]
        A1["Executive Strategy & Financials"] --> A2["Technical & SIAM Blueprint"]
        A2 --> A3["Capacity & RCI Analysis"]
        A3 --> A4["Risk & Quality Modeling"]
    end

    subgraph Tier1["Tier 1: Weekly Execution Telemetry"]
        B1["Sprint Velocity"] --> B2["Rework & Defect Metrics"]
        B2 --> B3["Weekly Burndown"]
    end

    subgraph Tier2["Tier 2: Governance & Capital Control"]
        C1["Monthly EVM Tracking"] --> C2["ASC 350-40 CapEx Audit"]
        C2 --> C3["CFO Steering Approval"]
    end

    Tier0 -->|Approved Baseline| Tier1
    Tier1 -->|Aggregated Data| Tier2
    Tier2 -.->|Variance Signals| Tier0
```

---

## 2. Concept Primer: Core Metrics & Jargon Explained

If you are new to the team or enterprise platform governance, review this section first. It breaks down the key financial, technical, and operational concepts used throughout the template.

### 2.1 Financial & Accounting Concepts

* **CapEx vs. OpEx (ASC 350-40 Compliance):**
  * **Capital Expenditures (CapEx):** Funds used to build new long-term assets or enhance existing software functionality. CapEx hits the balance sheet and depreciates over time (improving earnings metrics).
  * **Operating Expenses (OpEx):** Day-to-day operational costs (maintenance, initial research, spikes, training). OpEx immediately reduces current-period profits.
  * **Rule of Thumb:** Design and development work fall under CapEx once technological feasibility is established. Preliminary spikes and ongoing maintenance fall under OpEx.

* **Earned Value Management (EVM):**
  * A standard project management technique for measuring project performance and progress by comparing planned work against actual accomplishments and financial expenditure.

* **Risk-Adjusted Return on Technical Investment ( $RAROTI$ ):**
  * Measures the net financial yield of a technical project while penalizing the return for active unmitigated risks and historical execution variance.

### 2.2 Technical & Operational Concepts

* **Service Integration and Management (SIAM):**
  * A methodology for managing multi-source integration points (APIs, legacy databases, vendor services). It categorizes interfaces into maturity levels from Level 1 (Ad-Hoc/Unpredictable) to Level 5 (Optimizing/Self-Healing).

* **Resource Crunch Index ( $RCI$ ):**
  * A numerical indicator of resource overload. An $RCI$ above $1.00$ means demand exceeds standard work capacity (160 hours/month). An $RCI > 1.15$ signals burnout risk and execution bottlenecks.

* **Quality Guardrails ( $TDAR, RIP, OOS$ ):**
  * **$TDAR$ (Technical Debt Accumulation Rate):** Ratio of defect remediation costs relative to total codebase value.
  * **$RIP$ (Rework Injection Percentage):** Percentage of total sprint effort consumed by fixing past bugs instead of delivering new features.
  * **$OOS$ (Out-of-Sequence Work Ratio):** Amount of work built against incomplete, shifting, or unvalidated upstream dependencies.

* **Expected Monetary Value ( $EMV$ ) & Expected Value of Imperfect Information ( $EVII$ ):**
  * **$EMV$:** The financial cost of a risk, calculated as Probability $\times$ Impact.
  * **$EVII$:** The value of running a small, targeted prototype (an "Architectural Spike") to remove uncertainty before committing a large CapEx budget.

---

## 3. Detailed Guide: How to Fill Each Template Section

---

### Section 1: Executive Strategy & Business Case

#### 🎯 Section Goal
Connect your technical project to executive financial goals. You will collaborate with your Director, Solution Architect, and FinOps lead to fill out this section.

#### 📝 Step-by-Step Instructions

1. **Fill Out Metadata (Table 1.1):**
   * Assign the project ID (e.g., `PRJ-CLOUD-2026`).
   * Select the **Strategic Quadrant**:
     * *Strategic Star:* Core revenue generator or major modernization (High Growth / Strategic).
     * *High-Risk Innovator:* R&D / Experimental pilot.
     * *Operations Driver:* Efficiency, cost reduction, compliance upkeep.

2. **Draft Problem & Vision Statement (Section 1.2):**
   * *Current State:* Quantify the current operational pain point using hard numbers (e.g., "Legacy auth latency averages 320ms, causing 4.2% cart abandonment").
   * *Target State:* State the post-delivery reality with metrics (e.g., "Latency reduced to $\le 45\text{ms}$ at 100k TPS").

3. **Define Financial Baselines (Section 1.3):**
   * Obtain the total **Budget at Completion ( $BAC$ )** from FinOps.
   * Calculate the **CapEx / OpEx Split** based on work activity types.
   * Run the initial $EVM$ and $RAROTI$ baseline calculations using the formulas below.

#### 🧮 Equations & Formula Breakdown

##### 1. Earned Value Management ( $EVM$ ) Baseline

$$
EV = BAC \times \text{Progress}_{\text{percent}}
$$

$$
CPI = \frac{EV}{AC}, \quad SPI = \frac{EV}{PV}
$$

$$
EAC = \frac{BAC}{CPI}
$$

* **Variables Explained:**
  * $BAC$ (Budget at Completion): Total authorized project budget in dollars ( $USD$ ).
  * $EV$ (Earned Value): Value of work actually completed to date ( $USD$ ).
  * $AC$ (Actual Cost): Total funds spent to date ( $USD$ ).
  * $PV$ (Planned Value): Authorized budget assigned to scheduled work to date ( $USD$ ).
  * $CPI$ (Cost Performance Index): Efficiency metric ( $\ge 1.0$ means under budget; $< 1.0$ means over budget).
  * $SPI$ (Schedule Performance Index): Timeline metric ( $\ge 1.0$ means ahead of schedule; $< 1.0$ means behind schedule).
  * $EAC$ (Estimate at Completion): Projected final project cost based on current spending efficiency.

##### 2. Risk-Adjusted Return on Technical Investment ( $RAROTI$ )

$$
RAROTI = \frac{NPV_{\text{rem}} - \sum_{k=1}^{K} EMV_k}{\text{CapEx}_{\text{remaining}}} \times (1 - \sigma_{\text{execution}})
$$

* **Variables Explained:**
  * $NPV_{\text{rem}}$ (Remaining Net Present Value): Projected remaining net revenue/savings generated by the project ( $USD$ ).
  * $\sum EMV_k$: Sum of Expected Monetary Value of all unmitigated risks ( $USD$ ).
  * $\text{CapEx}_{\text{remaining}}$: Remaining capital funds to be spent ( $USD$ ).
  * $\sigma_{\text{execution}}$: Historical team velocity variance penalty coefficient (standard default = $0.08$ for $8\%$ ).

#### 💡 Concrete Worked Example: Section 1

### 1.1 Project Identification & Metadata
| Metadata Field | Input Value / Placeholder | Governance System Key |
| :--- | :--- | :--- |
| **Project / Program Name** | Cloud Core Platform Modernization | `project_id: PRJ-CLOUD-2026` |
| **Solution Architect** | Dr. Aris Thorne (`athorne@example.com`) | `architect_id: usr_9941a` |
| **Engineering Manager** | Sarah Jenkins (`sjenkins@example.com`) | `engineering_mgr_id: usr_3320b` |
| **Executive Sponsor(s)** | VP of Platform Engineering & FinOps Director | `executive_sponsors` |
| **Target Delivery Quarter** | Q1 2027 | `target_delivery_qtr` |
| **Strategic Quadrant** | Strategic Star | `strategic_alignment` |

### 1.2 Problem Statement & Business Value
- **Current State Challenge:** Legacy database monolith experiences peak processing latency of $\tau = 320\text{ms}$ and fails under spikes above $15,000 \text{ TPS}$, causing an estimated $\$2.1\text{M}$ annual loss in cloud over-provisioning and abandoned transactions.
- **Target State Vision:** Deploy a microservice-based multi-region architecture handling $\lambda = 100,000 \text{ TPS}$ with latency $\tau \le 45\text{ms}$.
- **Value Realization Target:** Expected 5-year $NPV = \$14,500,000$ with an initial baseline $RAROTI = 31.2\%$.

### 1.3 Financial & Accounting Baselines
- **Budget at Completion ( $BAC$ ):** $\$1,200,000$
- **Target CapEx / OpEx Split:** $75.1\%$ CapEx ( $\$901,200$ ) / $24.9\%$ OpEx ( $\$298,800$ ) compliant with ASC 350-40.
- **Corporate Management Reserve:** $\$150,000$ held centrally by CFO for $P_{80}$ confidence events.


---

### Section 2: Solution Architecture & Technical Design

#### 🎯 Section Goal
Document the technical layout, upstream/downstream dependencies, integration maturity, and system reliability metrics. Partner directly with your **Solution Architect (SA)** to construct this section.

#### 📝 Step-by-Step Instructions

1. **Include Architecture & Sequence Diagrams (Section 2.1):**
   * Require your SA to provide a C4/Mermaid context flowchart showing user actors, core microservices, databases, and external systems.
   * Include an explicit sequence diagram detailing the end-to-end request/response workflow.

2. **Evaluate SIAM Interface Maturity (Section 2.2):**
   * Identify all external services, APIs, and legacy databases your project reads from or writes to.
   * Rate each interface on the 5-point SIAM Maturity Scale:
     * *Level 1 (Ad-Hoc):* Manual, fragile, undocumented.
     * *Level 2 (Repeatable):* Basic documentation, manual integration testing.
     * *Level 3 (Managed):* OpenAPI contracts, versioned endpoints, published SLAs, automated testing.
     * *Level 4 (Quantitatively Managed):* Real-time metrics, automated backpressure throttling.
     * *Level 5 (Optimizing):* Dynamic failover, self-healing routing.
   * Define the target maturity level required before production release.

3. **Define Non-Functional Requirements (NFRs) & Reliability (Section 2.3):**
   * Establish throughput (TPS), latency percentiles ( $p_{50}, p_{99}$ ), and availability targets ( $A$ ).

#### 🧮 Equations & Formula Breakdown

##### System Operational Availability ( $A$ )

$$
A = \frac{MTBF}{MTBF + MTTR} \times 100\%
$$

* **Variables Explained:**
  * $MTBF$ (Mean Time Between Failures): Average operational run-time (hours) before a system failure occurs.
  * $MTTR$ (Mean Time To Repair): Average time (hours) required to restore full service after an outage.

* **Sample Calculation:**
  * If $MTBF = 720 \text{ hours}$ (30 days) and $MTTR = 0.0833 \text{ hours}$ (5 minutes):
  
    $$
    A = \frac{720}{720 + 0.0833} = \frac{720}{720.0833} \approx 99.988\%
    $$

#### 💡 Concrete Worked Example: Section 2

```mermaid
flowchart TD
    subgraph Clients["Client Layer"]
        MOB["Mobile App v2"]
        WEB["Web Portal"]
    end

    subgraph Boundary["Ingress & Identity"]
        GW["API Gateway (Envoy)"]
        AUTH["Auth Microservice"]
    end

    subgraph Core["PRJ-CLOUD-2026 Core Platform"]
        SVC["Account Aggregation Service"]
        CACHE[("Redis Session Cache")]
        DB[("Spanner Multi-Region DB")]
    end

    subgraph External["External Integrations"]
        LEGACY[("Legacy Mainframe DB2")]
        INFOSEC["Corporate OAuth Provider"]
    end

    MOB --> GW
    WEB --> GW
    GW --> AUTH
    AUTH --> INFOSEC
    GW --> SVC
    SVC --> CACHE
    SVC --> DB
    SVC -.->|"SIAM Level 2 Contract"| LEGACY
```

### 2.2 SIAM Interface Matrix
| Integration Point | Upstream / Downstream Target | Current SIAM Level | Target SIAM Level (1-5) | Protocol / Contract Standard | Target SLA |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **INT-01 (Mainframe)** | Legacy DB2 Mainframe | Level 1 (Ad-Hoc) | Level 3 (Managed) | gRPC / Protobuf v3 | $99.90\% \quad / \quad \le 120\text{ms}$ |
| **INT-02 (Identity)** | InfoSec OAuth Provider | Level 2 (Repeatable) | Level 4 (Quant. Managed) | REST / OAuth 2.0 | $99.99\% \quad / \quad \le 25\text{ms}$ |

### 2.3 Reliability Targets
- **Target Availability ( $A$ ):** $A \ge 99.99\%$ based on $MTBF \ge 720 \text{ hours}$ and $MTTR \le 0.072 \text{ hours}$ ( $4.3 \text{ min}$ ).
- **Throughput & Latency:** Peak $\lambda = 100,000 \text{ TPS}$; Latency $p_{50} \le 15\text{ms}$, $p_{99} \le 45\text{ms}$.


---

### Section 3: Engineering Execution & Delivery Strategy

#### 🎯 Section Goal
Ensure that the team has the necessary capacity and skills to deliver the scope without over-allocating key engineers.

#### 📝 Step-by-Step Instructions

1. **Calculate Resource Crunch Index ( $RCI$ ) (Section 3.1):**
   * List all engineering roles required for the project.
   * Determine required hours ( $\text{FTE}_{\text{demand}}$ ) vs. available standard hours ( $\text{FTE}_{\text{supply}}$, baseline = 160 hrs/month per FTE).
   * Apply the $RCI$ formula. If $RCI > 1.15$, flag a capacity breach and record a mitigation action (e.g., contract hiring, scope reduction).

2. **Set Up Story Point Estimation Rules (Section 3.2):**
   * Use the modified Fibonacci scale ( $1, 2, 3, 5, 8, 13, 21$ ).
   * Define a reference **2-Point Anchor Task** so the team has a shared baseline.
   * Apply the Composite Story Point formula to gauge task sizing.
   * Enforce the **13-Point Decomposition Rule:** Any story rated 13 points or higher carries excessive uncertainty and must be split into smaller 3- or 5-point tasks before entering a sprint.

3. **Construct Milestone Roadmap (Section 3.3):**
   * Build a Gantt chart using Mermaid to visualize delivery phases and governance gates.

#### 🧮 Equations & Formula Breakdown

##### 1. Resource Crunch Index ( $RCI$ )

$$
RCI_j = \frac{\text{FTE}_{\text{demand}, j}}{\text{FTE}_{\text{supply}, j}} = \frac{\text{Allocated Work Hours}}{\text{Standard Baseline Hours (160 hrs/mo)}}
$$

* **Variables Explained:**
  * $\text{FTE}_{\text{demand}, j}$: Total hours required from engineering discipline $j$ for the period.
  * $\text{FTE}_{\text{supply}, j}$: Available capacity in hours for discipline $j$ (where $1.0 \text{ FTE} = 160 \text{ hours/month}$ ).

##### 2. Composite Story Point Complexity Scoring

$$
\text{Story Points} = \left\lceil \alpha \cdot C + \beta \cdot V + \gamma \cdot U \right\rceil
$$

* **Variables Explained:**
  * $C$: Technical Complexity rating ( $1 \text{ to } 10$ ).
  * $V$: Work Volume rating ( $1 \text{ to } 10$ ).
  * $U$: Technical Uncertainty rating ( $1 \text{ to } 10$ ).
  * Weights: $\alpha = 0.4$ (Complexity weight), $\beta = 0.3$ (Volume weight), $\gamma = 0.3$ (Uncertainty weight).
  * $\left\lceil \dots \right\rceil$: Ceiling function (round up to the nearest Fibonacci number).

#### 💡 Concrete Worked Example: Section 3

### 3.1 Team Topology & Resource Crunch Planning
| Engineering Discipline | Required Hours | Available Capacity | Calculated $RCI$ | Status | Planned Mitigation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloud Architect** | 216 hrs | 160 hrs (1.0 FTE) | **1.35** | 🔴 Critical Breach | Contract 0.5 FTE external consultant |
| **Backend Engineer** | 480 hrs | 480 hrs (3.0 FTEs) | **1.00** | 🟢 Balanced | None required |
| **DevOps / SecOps** | 200 hrs | 160 hrs (1.0 FTE) | **1.25** | 🟡 Warning | Reallocate 40 hrs from shared platform pool |

### 3.2 Story Point Scale & Rules
- **Anchor Task (2 Points):** Adding a standard validated field to an existing API and updating table schema.
- **Decomposition Policy:** All tasks evaluated at $\ge 13$ points must be broken down during grooming before entering sprint planning.


```mermaid
gantt
    title PRJ-CLOUD-2026 Engineering Timeline
    dateFormat  YYYY-MM-DD
    section Phase 1: Inception
    Spikes & Feasibility Proofs     :done,    p1, 2026-10-01, 2026-11-01
    Gate 1 Inception Approval        :done,    g1, 2026-11-01, 2026-11-15
    section Phase 2: Core Build
    Database Migration Execution     :active,  p2a, 2026-11-15, 2027-01-15
    API & SIAM Adapter Construction  :active,  p2b, 2026-12-01, 2027-02-01
    section Phase 3: Hardening
    Chaos Engineering & Performance  :         p3, 2027-02-01, 2027-03-01
    Production Cutover (Gate 3)      :crit,    g3, 2027-03-01, 2027-03-15
```

---

### Section 4: Financial Modeling & Risk Architecture

#### 🎯 Section Goal
Replace subjective risk discussions ("High/Medium/Low") with quantitative financial models, and establish strict code quality limits for execution teams.

#### 📝 Step-by-Step Instructions

1. **Set Quality Threshold Baselines (Section 4.1):**
   * Enforce threshold limits for Technical Debt ( $TDAR$ ), Rework Injection ( $RIP$ ), and Out-of-Sequence work ( $OOS$ ).
   * Track these metrics during weekly Tier 1 sprint reviews.

2. **Quantify Risk Exposure via $EMV$ & $VaR_{95}$ (Section 4.2):**
   * List top technical, organizational, and vendor risks.
   * Assign a probability $P_k$ ( $0.0 \text{ to } 1.0$ ) and a financial impact $I_k$ ( $USD$ ).
   * Calculate $EMV_k = P_k \times I_k$.
   * Sum all $EMV$ values to ensure total monetary exposure does not exceed the corporate Management Reserve.

3. **Define Architectural Spikes ( $EVII$ ) (Section 4.3):**
   * Identify areas of high technical uncertainty.
   * Frame small exploratory R&D tasks (spikes) funded via OpEx.
   * Define clear **Adaptation Tipping Points (ATPs)**: measurable threshold conditions that dictate whether to proceed, pivot, or abandon an architectural path.

#### 🧮 Equations & Formula Breakdown

##### 1. Technical Debt Accumulation Rate ( $TDAR$ )

$$
TDAR = \frac{\text{Remediation Cost of System Defects}}{\text{Total Software Replacement Value}} \times 100\% \quad (\text{Target} < 15.0\%)
$$

##### 2. Rework Injection Percentage ( $RIP$ )

$$
RIP = \frac{\text{Story Points Spent on Bug Fixing}}{\text{Total Delivered Story Points}} \times 100\% \quad (\text{Target} < 15.0\%)
$$

##### 3. Out-of-Sequence Work Ratio ( $OOS$ )

$$
OOS = \frac{\text{Unplanned Task Executions}}{\text{Total Planned Tasks}} \times 100\% \quad (\text{Target} < 20.0\%)
$$

##### 4. Expected Monetary Value ( $EMV$ )

$$
EMV_k = P_k \times I_k
$$

$$
EMV_{\text{total}} = \sum_{k=1}^{K} (P_k \times I_k)
$$

* **Variables Explained:**
  * $P_k$: Estimated probability of risk event $k$ occurring ( $0.0 \le P_k \le 1.0$ ).
  * $I_k$: Monetary loss ( $USD$ ) if risk event $k$ occurs.
  * $EMV_{\text{total}}$: Aggregated expected risk loss across the project portfolio.

##### 5. Expected Value of Imperfect Information ( $EVII$ - Spikes)

$$
EVII = \text{EV}_{\text{with info}} - \text{EV}_{\text{prior}}
$$

Where:

$$
\text{EV}_{\text{prior}} = \max \left(0, \sum P_m \cdot V_m \right)
$$

$$
\text{EV}_{\text{with info}} = P(\text{Pass}) \cdot \max(0, V_{\text{success}}) + P(\text{Fail}) \cdot \text{Cost}_{\text{mitigated}} - \text{Cost}_{\text{spike}}
$$

* **Variables Explained:**
  * $\text{EV}_{\text{prior}}$: Baseline expected project value without performing a spike.
  * $\text{EV}_{\text{with info}}$: Expected value after spending money on a prototype spike to reduce uncertainty.
  * $\text{Cost}_{\text{spike}}$: The small OpEx allocation granted to run the prototype.

#### 💡 Concrete Worked Example: Section 4

### 4.1 Technical Debt & Quality Guardrails
- **Max Technical Debt Accumulation ( $TDAR$ ):** Threshold set to $< 12.5\%$.
- **Max Rework Injection Percentage ( $RIP$ ):** Threshold set to $< 10.0\%$ of sprint velocity.
- **Max Out-of-Sequence Work ( $OOS$ ):** Threshold set to $< 15.0\%$ of planned backlog execution.

### 4.2 Portfolio Risk Economics (EMV)
| Risk ID | Risk Description | Probability ( $P$ ) | Impact ( $I$ ) | Calculated $EMV$ | Planned Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RSK-M01** | Mainframe API contract breaking change | $0.40$ | $\$80,000$ | $\$32,000$ | Implement integration test suite in Sprint 1 |
| **RSK-M02** | Staging data migration schema mismatch | $0.25$ | $\$150,000$ | $\$37,500$ | Run dry-run migration spike in Sprint 2 |
| **RSK-M03** | Cloud infrastructure cost spike during backfill | $0.20$ | $\$100,000$ | $\$20,000$ | Enforce Spot Instance throttling policies |
| **TOTAL** | **Combined Exposure** | -- | -- | **$\$89,500$** | **Fully covered by $\$150,000$ Reserve** |

### 4.3 Real Options & Spike Economics
- **Spike Identifier:** `SPIKE-DB-01` (Spanner vs. DynamoDB Global Tables performance)
- **Allocated Budget:** $\$25,000$ (OpEx)
- **Adaptation Tipping Point (ATP):** If Spanner write latency exceeds $45\text{ms}$ under $50,000 \text{ TPS}$, pivot architecture to DynamoDB Global Tables within Sprint 3.


Table as follows explains how to use the Bayesian prior to determine the probability in both directions positive besides negative.

| Team Knowledge State | Probability ( $P$ ) | Theoretical Basis | PM Action |
| --- | --- | --- | --- |
| **Proven Pattern:** Team has built this exact integration before in this stack. | **$10\% \text{--} 25\%$** | Strong positive Bayesian prior | Skip spike; commit directly to sprint backlog. |
| **Unknown Territory:** Team lacks domain experience (your Mermaid scenario). | **$50\%$** | Principle of Indifference (Max Entropy) | Fund a **pure research gate** (e.g., 4 hrs) before committing build hours. |
| **Known Friction:** Senior engineer flags architectural or library incompatibility. | **$75\% \text{--} 85\%$** | Strong negative Bayesian prior | Fund a **proof-of-concept prototype** to validate the workaround before Gate 2.|


---

## 4. Master PM Execution Checklist & Readiness Audit

Use this checklist to perform a final self-audit before submitting your Tier 0 Document to the Architecture Review Board (ARB) and CFO Steering Committee.

```mermaid
flowchart LR
    C1["1. Financial Setup"] --> C2["2. Technical Audit"]
    C2 --> C3["3. Capacity Check"]
    C3 --> C4["4. Risk & Spikes"]
    C4 --> C5["5. Governance Gate"]

    subgraph Details["Checklist Requirements"]
        d1["• BAC & CapEx verified\n• RAROTI baseline set"]
        d2["• Context & Sequence diagrams\n• SIAM levels mapped"]
        d3["• RCI <= 1.15 for all roles\n• 13-pt rule enforced"]
        d4["• EMV calculated in $\$\n• Spike ATPs defined"]
        d5["• Sign-offs recorded\n• Baseline frozen"]
    end
```

### 📋 Quality Sign-Off Sheet

| Audit Requirement | Verification Rule | PM Status | Sign-off Initials |
| :--- | :--- | :--- | :--- |
| **Financial Accounting** | CapEx/OpEx split validated under ASC 350-40 rules with FinOps. | `[ Pass / Fail ]` | `_____` |
| **Architecture Completeness** | Mermaid diagrams (Context + Sequence) included and reviewed by SA. | `[ Pass / Fail ]` | `_____` |
| **SIAM Integration Levels** | All external dependencies assigned explicit current vs. target SIAM levels. | `[ Pass / Fail ]` | `_____` |
| **Resource Balancing** | No single discipline exceeds $RCI > 1.15$ without a documented mitigation plan. | `[ Pass / Fail ]` | `_____` |
| **Quantitative Risk** | Risks assigned numerical $EMV$ values; total $EMV \le \text{Management Reserve}$. | `[ Pass / Fail ]` | `_____` |
| **Spike Framing** | Spikes have pre-approved OpEx budgets and explicit Adaptation Tipping Points. | `[ Pass / Fail ]` | `_____` |

---

## 5. Document Control & Governance Maintenance

* **Standard Authority:** Governance Steering Committee & PMO Office.
* **Review Schedule:** Quarterly review for formula recalibration and metric updates.
* **Support Contact:** Direct questions or template feedback to `governance-pmo@example.com`.