# Monte Carlo Simulation CLI

A dependency-free Node.js CLI that evaluates the JSON forecasting contract defined by `SPEC-0002`. It does **not** parse Markdown specifications; an AI agent or human must first translate the relevant specification tables into an input JSON document.

## Requirements

- Node.js 18 or later
- No package installation is required

## Run

```zsh
cd docs/artifacts/templates/scripts/monte-carlos-simulation
node monte-carlo-simulation.js examples/ai-client-forecast.json /tmp/ai-client-result.json
cat /tmp/ai-client-result.json
```

Run the automated tests:

```zsh
cd docs/artifacts/templates/scripts/monte-carlos-simulation
npm test
```

## Input contract (`4.0.0`)

```json
{
  "contractVersion": "4.0.0",
  "runs": 10000,
  "seed": "optional-reproducible-seed",
  "includeRawIterations": false,
  "costs": {
    "laborRate": { "optimistic": 80, "mostLikely": 100, "pessimistic": 120 },
    "creditPrice": { "optimistic": 0.005, "mostLikely": 0.01, "pessimistic": 0.02 }
  },
  "tasks": [],
  "risks": [],
  "correlations": []
}
```

`runs` is a required integer from 1 through 1,000,000. `seed` is optional; when absent, the CLI creates and records a cryptographically generated seed. Input estimates use `{ "optimistic": minimum, "mostLikely": mode, "pessimistic": maximum }`, must be finite non-negative numbers, and must satisfy `optimistic <= mostLikely <= pessimistic`. These are planning estimates, not computed percentiles.

### Tasks

Every task has an identifier and three base estimates:

```json
{
  "id": "T0001",
  "dependsOn": ["T0000"],
  "duration": { "optimistic": 8, "mostLikely": 12, "pessimistic": 20 },
  "labor": { "optimistic": 8, "mostLikely": 12, "pessimistic": 20 },
  "credits": { "optimistic": 50, "mostLikely": 100, "pessimistic": 200 },
  "fractal": {
    "probability": 0.15,
    "children": 2,
    "duration": { "optimistic": 2, "mostLikely": 4, "pessimistic": 8 },
    "labor": { "optimistic": 2, "mostLikely": 4, "pessimistic": 8 },
    "credits": { "optimistic": 10, "mostLikely": 30, "pessimistic": 80 }
  },
  "loop": {
    "count": { "optimistic": 0, "mostLikely": 1, "pessimistic": 2 },
    "interval": 2,
    "creditsPerLoop": 25
  }
}
```

`dependsOn`, `fractal`, and `loop` are optional. A fractal event creates the configured number of parallel, non-recursive children: child labor and credits are summed and the longest child duration is added to its parent. Loop count is sampled triangularly, rounded with `Math.round`, and clamped at zero. Each loop adds `interval` to duration and labor and `creditsPerLoop` to credits.

### Risks and correlations

A risk maps to one or more task IDs and declares exactly one fixed numeric impact: either additive or multiplicative. Each risk targets exactly one metric: `duration` (elapsed time), `labor` (human labor hours), or `credits` (AI credits). Risk values must be non-negative finite numbers; they are not sampled from a three-point distribution. Model separate risks when the same underlying event affects multiple budget dimensions.

```json
{
  "id": "R0001",
  "probability": 0.25,
  "taskIds": ["T0001", "T0002"],
  "additive": {
    "duration": 8
  }
}
```

For an additive risk, `8` adds eight units of the target metric to each mapped task. For a multiplier risk, `1.15` multiplies the target metric by `1.15` for each mapped task. In each scenario, all occurring additive risks are applied before all occurring multiplier risks. This allows granular risks targeting the same task and metric to compose predictably, while an individual risk remains single-type and single-target.

Contract version 4 supports only **disjoint pairs** of risk occurrences, represented with a Gaussian copula:

```json
{
  "type": "riskOccurrencePair",
  "riskIds": ["R0001", "R0002"],
  "rho": 0.6
}
```

`rho` must be in `[-1, 1]`. A risk may appear in no more than one pair. Correlated task estimates, correlation groups containing more than two risks, and overlapping pairs are deliberately rejected rather than approximated.

## Calculation and output

For every coordinated scenario, the CLI samples base values, fractal work, loops, risks, then schedules each task after its latest prerequisite finish. It sums labor and credits across tasks, samples configured cost rates once, and reports `elapsedHours`, `laborHours`, `aiCredits`, and applicable cost metrics.

Each metric contains `p10`, `p50`, `p90`, `min`, `max`, and `mean`. Percentiles use nearest rank on sorted values: index `ceil(percentile × runCount) - 1`. The output contains the contract version, seed, run count, percentile method, applied correlations, and metric summaries. Set `includeRawIterations` to `true` only when the result size is acceptable.

The output is formatted UTF-8 JSON and is atomically replaced only after successful validation and simulation. Input/output path collisions, invalid JSON, invalid values, unknown IDs, unsupported correlations, cycles, and invalid output directories fail without writing a partial result.

## Architecture and extension points

The executable remains the compatibility adapter for the v4 CLI. The simulation implementation is composed in `src/composition-root.js`, with `SimulationEngine` responsible only for validation, iteration orchestration, and reporting.

- **Distribution registry:** `src/policies/distributions/` registers the current triangular distribution. Add a strategy with `type`, `validate`, and `sample`, then register it in the composition root.
- **Task sampling pipeline:** `src/application/TaskSamplingPipeline.js` applies independent base-estimate, fractal, and feedback-loop contributors in sequence. New task-budget contributors are additive pipeline entries.
- **Risk modifier registry:** `src/policies/risks/RiskProcessor.js` applies normalized additive modifiers before multipliers. New internal, whitelisted modifiers need an `order` and `apply` implementation.
- **Correlation registry:** `src/policies/correlations/` isolates validation and sampling for `riskOccurrencePair`; future correlation policies can be registered without changing the engine.
- **Composable validation:** `src/validation/` separates settings, tasks, risks, correlations, costs, and dependency-graph validation while retaining v4 error behavior.

The public v4 JSON contract remains unchanged. The normalization boundary converts legacy triangular estimates and risk objects into the engine's internal `type` and `impact` representations; it does not execute code supplied by input JSON.

## Appendix: N:N risk impacts and occurrence-pair correlations

### N:N risk-to-task mapping is supported

The specification defines an N:N relationship: a risk can affect multiple tasks and a task can receive multiple risk modifiers. This is already the v4 behavior and is independent of correlations.

- A risk's `taskIds` array lets one risk modify any number of tasks.
- Multiple risks may contain the same task ID, so a task may receive any number of modifiers in a simulation iteration.
- Each individual risk has exactly one modifier kind (`additive` or `multipliers`) and exactly one target budget (`duration`, `labor`, or `credits`). When one underlying event changes more than one budget, model each budget change as a separate risk impact.

For example, all three risks below may modify `T0002` in the same iteration:

```json
{
  "risks": [
    {
      "id": "R-credit-increase",
      "probability": 0.3,
      "taskIds": ["T0001", "T0002"],
      "multipliers": { "credits": 1.35 }
    },
    {
      "id": "R-vendor-delay",
      "probability": 0.1,
      "taskIds": ["T0002"],
      "additive": { "duration": 24 }
    },
    {
      "id": "R-manual-rework",
      "probability": 0.35,
      "taskIds": ["T0002", "T0005"],
      "multipliers": { "labor": 1.2 }
    }
  ]
}
```

If they occur, each modifier is applied to every task named by that risk. All additive modifiers are applied before all multipliers, so modifiers affecting the same metric compose predictably. `riskOccurrencePair` does **not** cap the number of risk modifiers that can affect a task.

### What the v4 occurrence-pair rule limits

`riskOccurrencePair` limits only the statistical dependence of **risk occurrences**:

- it models a Gaussian-copula correlation between exactly two risk IDs;
- a risk ID can appear in no more than one pair; and
- risks not in a pair are sampled independently.

The disjoint-pair constraint is deliberate. If a risk appeared in both `(R1, R2)` and `(R1, R3)`, independently sampling the two pairs could produce contradictory occurrence values for `R1`. Correctly supporting overlapping pairs requires jointly sampling all involved risks and validating the resulting correlation matrix.

The following remains valid: `R0001`, `R0002`, and `R0006` may all affect `T0002`; `R0001` and `R0002` may additionally be correlated as a pair; and `R0006` may remain independent. The pair limits correlation membership, not the N:N task mapping.

### When v4 pairs are insufficient

Pairs are not a complete representation of a shared root cause with three or more consequences. For example, a vendor outage might cause a duration delay, extra human labor, and extra AI-credit consumption. These must be separate v4 risks because one risk has one target metric. A pair can correlate only two of those derived risks.

Using `rho: 1` is also not a general replacement for a shared event: it requires matching probabilities to produce identical threshold outcomes and still applies only to two risks. Use pair correlations for genuinely pairwise statistical relationships, not to represent a known common cause with many impacts.

### Future alternatives (not part of v4)

The v4 contract intentionally keeps only disjoint occurrence pairs. If future requirements need richer dependence modeling, these additive v5 designs are available:

1. **Independent risks (default):** retain the current approach when risks merely happen to affect the same task and no shared-cause evidence exists.
2. **Shared risk events (recommended next step):** separate an event's probability from one-or-more single-budget impacts. One event draw activates all of its impacts, providing exact shared occurrence for any number of task and budget effects.
3. **Occurrence groups with a shared latent factor:** model risks that are related but not guaranteed to co-occur, such as provider reliability effects. The contract must carefully define the meaning of the group-strength parameter.
4. **Full Gaussian-copula correlation matrix:** jointly sample many correlated risks after validating a symmetric, positive-semidefinite matrix. This is suitable only when defensible correlation data and the additional numerical validation are justified.

For a future v5 event model, a conceptual shape would be:

```json
{
  "riskEvents": [
    {
      "id": "E-vendor-outage",
      "probability": 0.1,
      "impacts": [
        {
          "type": "additive",
          "metric": "duration",
          "value": 24,
          "taskIds": ["T0002", "T0005"]
        },
        {
          "type": "additive",
          "metric": "labor",
          "value": 8,
          "taskIds": ["T0002"]
        },
        {
          "type": "additive",
          "metric": "credits",
          "value": 500,
          "taskIds": ["T0002", "T0005"]
        }
      ]
    }
  ]
}
```

This is illustrative only. It is not accepted by the v4 CLI. The current implementation and v4 input contract continue to use `risks` and optional disjoint `riskOccurrencePair` correlations.

