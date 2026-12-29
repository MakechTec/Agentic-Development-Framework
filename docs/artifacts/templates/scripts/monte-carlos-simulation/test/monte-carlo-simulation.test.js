'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { executeCli, simulate, validateModel } = require('../monte-carlo-simulation.js');
const { TaskSamplingPipeline } = require('../src/application/TaskSamplingPipeline');
const { DistributionRegistry } = require('../src/policies/distributions/DistributionRegistry');
const { RiskProcessor } = require('../src/policies/risks/RiskProcessor');

const triple = (value) => ({ optimistic: value, mostLikely: value, pessimistic: value });

function deterministicModel() {
  return {
    contractVersion: '4.0.0',
    runs: 1,
    seed: 'fixture',
    costs: { laborRate: triple(10), creditPrice: triple(1) },
    tasks: [
      {
        id: 'A', duration: triple(2), labor: triple(3), credits: triple(4),
        fractal: { probability: 1, children: 2, duration: triple(1), labor: triple(2), credits: triple(3) },
        loop: { count: triple(2), interval: 1, creditsPerLoop: 4 },
      },
      { id: 'B', dependsOn: ['A'], duration: triple(4), labor: triple(1), credits: triple(1) },
    ],
    risks: [
      { id: 'R-duration-add', probability: 1, taskIds: ['A'], additive: { duration: 2 } },
      { id: 'R-labor-add', probability: 1, taskIds: ['A'], additive: { labor: 2 } },
      { id: 'R-credits-add', probability: 1, taskIds: ['A'], additive: { credits: 2 } },
      { id: 'R-duration-multiply', probability: 1, taskIds: ['A'], multipliers: { duration: 2 } },
      { id: 'R-labor-multiply', probability: 1, taskIds: ['A'], multipliers: { labor: 3 } },
      { id: 'R-credits-multiply', probability: 1, taskIds: ['A'], multipliers: { credits: 0.5 } },
    ],
  };
}

test('applies fractal, loop, additive, multiplier, and dependency rules in order', () => {
  const result = simulate(deterministicModel());
  assert.deepEqual(result.metrics.elapsedHours, { p10: 18, p50: 18, p90: 18, min: 18, max: 18, mean: 18 });
  assert.deepEqual(result.metrics.laborHours, { p10: 34, p50: 34, p90: 34, min: 34, max: 34, mean: 34 });
  assert.deepEqual(result.metrics.aiCredits, { p10: 11, p50: 11, p90: 11, min: 11, max: 11, mean: 11 });
  assert.equal(result.metrics.humanLaborCost.p50, 340);
  assert.equal(result.metrics.aiRuntimeCost.p50, 11);
  assert.equal(result.metrics.totalFinancialExposure.p50, 351);
});

test('is byte-for-byte deterministic for equal seeded input', () => {
  const model = deterministicModel();
  model.runs = 25;
  model.seed = 'repeatable';
  assert.equal(JSON.stringify(simulate(model)), JSON.stringify(simulate(model)));
});

test('supports disjoint correlated risk occurrence pairs', () => {
  const model = deterministicModel();
  model.runs = 10;
  model.risks.push({ id: 'S', probability: 0.5, taskIds: ['B'], additive: { duration: 0 } });
  model.risks[0].probability = 0.5;
  model.correlations = [{ type: 'riskOccurrencePair', riskIds: ['R-duration-add', 'S'], rho: 0.6 }];
  assert.equal(simulate(model).correlationsApplied.length, 1);
});

test('rejects cycles, legacy percentile input fields, invalid triples, non-granular risks, and overlapping correlation pairs', () => {
  const cycle = deterministicModel();
  cycle.tasks[0].dependsOn = ['B'];
  assert.throws(() => validateModel(cycle), /contains a cycle/);

  const legacyTriple = deterministicModel();
  legacyTriple.tasks[0].duration = { p10: 2, p50: 3, p90: 4 };
  assert.throws(() => validateModel(legacyTriple), /optimistic, mostLikely, and pessimistic/);

  const invalidTriple = deterministicModel();
  invalidTriple.tasks[0].duration = { optimistic: 3, mostLikely: 2, pessimistic: 4 };
  assert.throws(() => validateModel(invalidTriple), /must satisfy optimistic <= mostLikely <= pessimistic/);

  const mixedImpact = deterministicModel();
  mixedImpact.risks[0] = {
    id: 'R-mixed', probability: 1, taskIds: ['A'],
    additive: { duration: 2 }, multipliers: { duration: 1.2 },
  };
  assert.throws(() => validateModel(mixedImpact), /exactly one impact type/);

  const multiTargetImpact = deterministicModel();
  multiTargetImpact.risks[0] = {
    id: 'R-multi-target', probability: 1, taskIds: ['A'],
    additive: { duration: 2, labor: 2 },
  };
  assert.throws(() => validateModel(multiTargetImpact), /exactly one target metric/);

  const triangularRiskImpact = deterministicModel();
  triangularRiskImpact.risks[0].additive.duration = triple(2);
  assert.throws(() => validateModel(triangularRiskImpact), /must be a non-negative finite number/);

  const overlap = deterministicModel();
  overlap.risks.push(
    { id: 'S', probability: 0.5, taskIds: ['B'], additive: { duration: 0 } },
    { id: 'Q', probability: 0.5, taskIds: ['B'], additive: { duration: 0 } },
  );
  overlap.correlations = [
    { type: 'riskOccurrencePair', riskIds: ['R-duration-add', 'S'], rho: 0.2 },
    { type: 'riskOccurrencePair', riskIds: ['R-duration-add', 'Q'], rho: 0.2 },
  ];
  assert.throws(() => validateModel(overlap), /must be disjoint/);
});

test('CLI writes output only for valid input and rejects path collisions', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'monte-carlo-'));
  const inputPath = path.join(directory, 'input.json');
  const outputPath = path.join(directory, 'output.json');
  fs.writeFileSync(inputPath, JSON.stringify(deterministicModel()));
  executeCli([inputPath, outputPath]);
  assert.equal(JSON.parse(fs.readFileSync(outputPath, 'utf8')).metrics.elapsedHours.p50, 18);
  assert.throws(() => executeCli([inputPath, inputPath]), /must be different/);
  assert.doesNotThrow(() => JSON.parse(fs.readFileSync(outputPath, 'utf8')));
  fs.rmSync(directory, { recursive: true, force: true });
});

test('CLI leaves no output file when model validation fails', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'monte-carlo-invalid-'));
  const inputPath = path.join(directory, 'input.json');
  const outputPath = path.join(directory, 'output.json');
  const invalid = deterministicModel();
  invalid.tasks[0].duration = { optimistic: 2, mostLikely: 1, pessimistic: 3 };
  fs.writeFileSync(inputPath, JSON.stringify(invalid));
  assert.throws(() => executeCli([inputPath, outputPath]), /Input validation failed/);
  assert.equal(fs.existsSync(outputPath), false);
  fs.rmSync(directory, { recursive: true, force: true });
});

test('delegates sampling and validation to registered distribution strategies', () => {
  const constant = {
    type: 'constant',
    sample(distribution) { return distribution.value; },
    validate(distribution, field, errors) {
      if (typeof distribution.value !== 'number') errors.push(`${field}.value must be a number.`);
    },
  };
  const registry = new DistributionRegistry([constant]);
  const errors = [];
  registry.validate({ type: 'constant', value: 7 }, 'duration', errors);
  assert.deepEqual(errors, []);
  assert.equal(registry.sample({ type: 'constant', value: 7 }, () => 0.5), 7);
  assert.throws(() => registry.sample({ type: 'unknown' }, () => 0.5), /Unsupported distribution type/);
});

test('applies task contributors and risk modifiers through ordered registries', () => {
  const pipeline = new TaskSamplingPipeline([
    { apply(_task, budget) { budget.duration = 2; } },
    { apply(_task, budget) { budget.duration += 3; } },
  ]);
  assert.equal(pipeline.sample({ id: 'A' }, {}).duration, 5);

  const riskProcessor = new RiskProcessor({
    correlationRegistry: { sampleOccurrences: () => new Map([['increase', true], ['double', true]]) },
    modifierRegistry: new Map([
      ['increase', { order: 10, apply(budget, impact) { budget[impact.metric] += impact.value; } }],
      ['double', { order: 20, apply(budget, impact) { budget[impact.metric] *= impact.value; } }],
    ]),
  });
  const values = new Map([['A', { duration: 2, labor: 0, credits: 0 }]]);
  riskProcessor.apply([
    { id: 'double', taskIds: ['A'], impact: { type: 'double', metric: 'duration', value: 2 } },
    { id: 'increase', taskIds: ['A'], impact: { type: 'increase', metric: 'duration', value: 3 } },
  ], values, { model: {}, random: () => 0.5 });
  assert.equal(values.get('A').duration, 10);
});

