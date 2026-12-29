'use strict';

const CONTRACT_VERSION = '4.0.0';

function summarize(values) {
  const sorted = [...values].sort((left, right) => left - right);
  const nearestRank = (percentile) => sorted[Math.max(0, Math.ceil(percentile * sorted.length) - 1)];
  return {
    p10: nearestRank(0.10),
    p50: nearestRank(0.50),
    p90: nearestRank(0.90),
    min: sorted[0],
    max: sorted.at(-1),
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
  };
}

class NearestRankReporter {
  build(model, context, iterations) {
    const metricNames = Object.keys(iterations[0]);
    const output = {
      contractVersion: CONTRACT_VERSION,
      seed: context.seed,
      runs: model.runs,
      percentileMethod: 'nearest-rank',
      correlationsApplied: (model.correlations || []).map(({ type, riskIds, rho }) => ({ type, riskIds, rho })),
      metrics: Object.fromEntries(metricNames.map((name) => [name, summarize(iterations.map((iteration) => iteration[name]))])),
    };
    if (model.includeRawIterations) output.rawIterations = iterations;
    return output;
  }
}

module.exports = { CONTRACT_VERSION, NearestRankReporter, summarize };

