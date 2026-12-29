Use this guide to forecast the values in [SPEC-0000-template.md](../feed/specs/SPEC-000000-template.md). A forecast is an informed estimate, not a claim of precision. Base each material estimate on comparable project outcomes, current external conditions, and the judgment of people who understand the work. Record the assumptions and confidence behind each estimate so they can be reviewed when new evidence emerges.

## 1. Forecasting Approach

Build forecasts in two stages. First, estimate the baseline characteristics of each task in the Master Task Execution Matrix. Then, identify and quantify risks separately so that risk exposure does not obscure the baseline estimate.

Use the following evidence in both stages:

1. **Project-management experience:** Review actual effort, wait time, rework, defect rates, handoffs, and dependencies from comparable completed work. Favor recent work completed by the same team with a similar technology stack. Explicitly adjust evidence that is older or less comparable.
2. **External-factor analysis:** Consider vendor reliability and rate limits, technology maturity, regulatory and security constraints, team availability, release windows, market deadlines, and environment stability. Identify whether each factor affects effort, timing, compute consumption, or the likelihood of rework.
3. **Documented expert intuition:** When evidence is incomplete, consult the delivery lead and relevant subject-matter experts. Use their understanding of novelty, hidden complexity, organizational friction, and likely failure modes to define a credible range rather than false precision. Record the rationale and confidence level.

### 1.1 Scenario Values

Use the evidence above to set optimistic (`P10`), most likely (`P50`), and pessimistic (`P90`) values. `P50` is the outcome considered most plausible. `P10` and `P90` represent credible favorable and adverse conditions; they should not be arbitrary percentage adjustments to `P50`.

Apply the same evidence sources and assumptions consistently throughout the Master Task Execution Matrix.

## 2. Task Forecasting

Complete the Master Task Execution Matrix before creating the task interdependencies graph. For each task, forecast the following inputs.

### 2.1 Task-Specific Forecasting Inputs

- **Fractal component:** Estimate the probability that the task must be decomposed and the expected number of child tasks. Draw on comparable work packages, known unknowns, architectural novelty, and the team's delivery experience. Use architectural judgment to account for complexity that historical data does not capture.
- **Stochastic component:** Estimate the feedback-loop interval and the number of iterations from historical review, test, and deployment cycles. Adjust for vendor behavior, changing requirements, environment instability, and release constraints. Where no relevant history exists, document the expert rationale for the estimate.
- **Execution mode:** Select `AUT`, `AUG`, or `HUM` according to the human decision-making, review, and accountability required. Consider prior automation reliability, task criticality, stakeholder constraints, and the delivery team's assessment of where automation is appropriate.

### 2.2 Task Interdependencies Graph

Section 2.2 of the SPEC visualizes the `Dependent Tasks` column in the Master Task Execution Matrix. Create the graph after drafting the matrix, then keep both artifacts synchronized.

1. Add each task once as a graph node, using its task ID and a concise description.
2. For every task with dependencies, add a directed edge from each prerequisite to that task. For example, if `T0004` depends on `T0002` and `T0003`, add `T0002 --> T0004` and `T0003 --> T0004`.
3. Use project-management experience to separate genuine prerequisites from work that can proceed in parallel. A prerequisite is a deliverable, decision, approval, or resource constraint that must be resolved before the successor can reliably progress.
4. Account for external factors that create or remove dependencies, such as vendor integrations, compliance approvals, shared environments, release calendars, and third-party delivery dates. Describe material conditional dependencies in the task description or graph notes.
5. Use delivery-team intuition to identify hidden handoffs, feedback loops, and likely bottlenecks. The graph must not contain accidental cycles. If a reciprocal relationship is real, represent the validation or rework work as separate tasks so that the execution order remains clear.

After every task change, validate that every dependency in the matrix has one graph edge, every graph edge is supported by a matrix dependency, and all task IDs match exactly. Use the graph to identify long dependency chains, high-fan-in tasks, and shared bottlenecks when setting `P90` duration and rework assumptions.

## 3. Task Budget Framework

Forecast each task across three budget dimensions. This keeps time, human labor, and AI consumption visible as separate drivers of project viability.

### 3.1 Time: Lifecycle and Deployment Schedule

Time includes sprint velocity, pipeline execution duration, and time to market. In technology projects, delays often arise from knock-on interactions: an early delay in data preparation or backend structure can become a later bottleneck. Use a monitor-and-adapt approach rather than relying only on a fixed, predict-then-act schedule.

### 3.2 Human Labor: Cognitive Delivery Capacity

Human labor covers the specialized work of architects, developers, data scientists, and QA engineers. It is often the primary cost driver for engineering delivery. Consider internal amplifiers such as technical debt, limited team maturity, and weak quality practices, because they can reduce productivity and increase rework.

### 3.3 AI Credits: Compute and AI-Service Consumption

AI credits cover token consumption, API calls, and compute hours for machine-learning workloads and AI-assisted delivery. Forecast the expected usage as well as the risk of unexpected scaling. For example, inefficient automation loops, model hallucinations, or increased demand can rapidly consume available credits.

### 3.4 Three-Scenario Budget View

For each task, use the evidence from Section 1 to forecast time, human labor, and AI credits for optimistic (`P10`), most likely (`P50`), and pessimistic (`P90`) conditions. Record the resulting task-level values in the SPEC's financial and resource-allocation sections. Risks are inputs to these task-budget scenarios: apply their expected delay, rework, or consumption effects to the affected task rather than creating a separate set of risk scenarios.

Evaluate the three budget dimensions for each task as follows:

| Scenario | Time | Human Labor | AI Credits |
| --- | --- | --- | --- |
| **Optimistic (P10)** | Sprint cycles and deployment pipelines proceed without material compounding delays. | Teams integrate components with high productivity and minimal rework. | Token and compute consumption remains predictable and efficient. |
| **Most Likely (P50)** | Minor knock-on interactions create manageable delays. | Expected debugging, review, and environment reconfiguration require normal rework effort. | Usage fluctuates within anticipated operating limits. |
| **Pessimistic (P90)** | Multiple interacting risks cause significant schedule overruns. | Architectural rework and specialist bottlenecks substantially increase labor demand. | Inefficient logic loops or unexpected compute demand rapidly increase credit consumption. |

## 4. Risk Forecasting and Quantification

Maintain risk identification and quantification as a workflow separate from baseline task estimates. Risks in complex projects are not always isolated: chronic system issues and external changes can interact and compound effects across time, human labor, and AI credits.

### 4.1 Qualitative Risk Forecasting Protocol

Complete the following steps before assigning quantitative risk values:

1. **Identify task-level risks:** Use the task matrix and dependency graph to identify risks arising from tasks, handoffs, and bottlenecks. Use lessons learned, historical estimate overruns, and recurring defects from comparable work as primary evidence.
2. **Identify contextual risks:** Analyze market volatility, vendor lock-in, technology-stack maturity, regulation, staffing availability, partner schedules, and environment reliability for systemic risks.
3. **Consolidate and associate risks:** Combine duplicate or related observations into a unique risk register, and associate every risk with the tasks it can materially affect.
4. **Write risk statements:** Describe each risk's nature, trigger, potential cascading effects, and the evidence or expert intuition supporting the forecast.
5. **Classify the interaction profile:** Determine how the risk affects the project so that the appropriate quantitative model can be applied.

### 4.2 Risk-Task Association

Complete the Associated Risk-Task Mapping in Section 3.2 of the SPEC after consolidating the risk register. The mapping is the authoritative one-to-many relationship between each risk and the tasks it can materially affect.

1. Start with the task where the risk can originate, then trace outgoing dependency-graph edges to find downstream tasks exposed to delay, rework, quality degradation, or additional compute consumption.
2. Use project-management evidence to determine whether a similar issue remained local or propagated through comparable handoffs. Associate only tasks with a plausible material impact; do not associate every downstream task by default.
3. Add exposure caused by external factors even when no task created the risk. For example, a vendor outage may affect several API-dependent tasks, and a release freeze may affect deployment work.
4. Use expert intuition to identify cross-cutting exposure that the graph does not show, such as shared specialists, test data, infrastructure, or approval gates. Record the causal path and expected effect in the mapping notes.
5. Confirm that every risk in the Risk Identification Matrix has at least one associated task, every task ID exists in the execution matrix, and every note explains why the association is material.

Use the completed mapping and dependency graph to forecast cascading exposure. A risk affecting a predecessor may justify a higher `P90` estimate for dependent tasks. Keep isolated risks limited to directly affected tasks unless evidence supports propagation.

### 4.3 Risk Interaction Profiles

Classify each risk according to the way it interacts with the project system:

- **Internal amplification (intra-risk):** A risk made more severe by internal conditions, such as limited team maturity, technical debt, or insufficient QA/QC discipline.
- **Knock-on interaction (sequential):** An early risk, such as a data-preparation or pipeline-configuration delay, that propagates to later tasks and worsens their outcomes[cite: 7, 10].
- **Risk compounding or snowballing (reciprocal):** Multiple risks occur together or reinforce each other recursively, such as an AI-agent hallucination loop combined with a senior-developer bottleneck[cite: 7, 10].

### 4.4 Quantitative Risk Inputs

After classifying the risk, convert it into deterministic or stochastic inputs across the three budget dimensions. Avoid applying a flat contingency to every risk. Instead, choose modifiers that reflect the observed complexity and interaction profile.

#### Additive Impact ($\Delta$)

Use an additive impact for isolated risks with limited interaction, such as a hardware-shipping delay or a minor vendor API outage.

- **Calculation:** Add a fixed amount of time, human-labor cost, or AI credits.
- **Application model:** $Baseline + \Delta$

#### Multiplicative or Coupling Impact ($\gamma$)

Use a multiplicative impact for knock-on interactions and internal amplifications that expand a task's base duration or cost through bottlenecks or sequential delays.

- **Calculation:** Apply a percentage multiplier to the baseline estimate.
- **Application model:** $Baseline \times (1 + \gamma)$

#### Compounding or Stochastic Loop Modifier ($N_i$, $T_l$)

Use a compounding modifier when reciprocal interactions require repeated human-AI rework cycles.

- **Calculation:** Estimate the number of stochastic iterations ($N_i$) and the duration of each loop interval ($T_l$).
- **Application model:** Where $\gamma$ is the efficiency degradation per loop:

  $Total\_Rework\_Cost = \sum_{k=1}^{N_i} \left( T_l \times Cost\_Per\_Interval \times (1+\gamma)^k \right)$
