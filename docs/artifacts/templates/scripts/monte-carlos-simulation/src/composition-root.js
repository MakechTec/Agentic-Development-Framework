'use strict';

const crypto = require('node:crypto');
const { CostCalculator } = require('./application/costCalculator');
const { SimulationEngine } = require('./application/SimulationEngine');
const { TaskSamplingPipeline, baseEstimateContributor, feedbackLoopContributor, fractalExpansionContributor } = require('./application/TaskSamplingPipeline');
const { normalizeModel } = require('./domain/SimulationModel');
const { createPrng } = require('./infrastructure/SeededPrng');
const { CorrelationRegistry } = require('./policies/correlations/CorrelationRegistry');
const { riskOccurrencePair } = require('./policies/correlations/riskOccurrencePair');
const { DistributionRegistry } = require('./policies/distributions/DistributionRegistry');
const { triangularDistribution } = require('./policies/distributions/triangular');
const { NearestRankReporter } = require('./policies/reporting/nearestRankReporter');
const { RiskProcessor, additiveRiskModifier, multiplierRiskModifier } = require('./policies/risks/RiskProcessor');
const { DependencyDagScheduler } = require('./policies/scheduling/dependencyDagScheduler');
const { topologicalTasks } = require('./policies/scheduling/dependencyGraph');
const { createModelValidator } = require('./validation/createModelValidator');

function createSimulationEngine() {
  const distributionRegistry = new DistributionRegistry([triangularDistribution]);
  const correlationRegistry = new CorrelationRegistry([riskOccurrencePair]);
  const modifierRegistry = new Map([
    [additiveRiskModifier.type, additiveRiskModifier],
    [multiplierRiskModifier.type, multiplierRiskModifier],
  ]);
  const modelValidator = createModelValidator({ distributionRegistry, correlationRegistry });
  return new SimulationEngine({
    modelValidator,
    modelNormalizer: normalizeModel,
    taskSampler: new TaskSamplingPipeline([baseEstimateContributor, fractalExpansionContributor, feedbackLoopContributor]),
    riskProcessor: new RiskProcessor({ correlationRegistry, modifierRegistry }),
    scheduler: new DependencyDagScheduler(),
    costCalculator: new CostCalculator(),
    resultReporter: new NearestRankReporter(),
    createContext(model) {
      const seed = model.seed === undefined ? crypto.randomBytes(8).toString('hex') : String(model.seed);
      return { model, seed, random: createPrng(seed), distributionRegistry, graph: topologicalTasks(model.tasks) };
    },
  });
}

module.exports = { createSimulationEngine };

