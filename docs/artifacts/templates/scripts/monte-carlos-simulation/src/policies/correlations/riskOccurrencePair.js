'use strict';

const { isFiniteNumber } = require('../../domain/SimulationModel');

function sampleNormal(random) {
  let u = 0;
  let v = 0;
  while (u === 0) u = random();
  while (v === 0) v = random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function normalCdf(value) {
  const sign = value < 0 ? -1 : 1;
  const x = Math.abs(value) / Math.sqrt(2);
  const t = 1 / (1 + 0.3275911 * x);
  const polynomial = (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  return 0.5 * (1 + sign * (1 - polynomial * Math.exp(-x * x)));
}

const riskOccurrencePair = {
  type: 'riskOccurrencePair',

  validate(correlation, field, model, errors, { correlatedRisks }) {
    if (!Array.isArray(correlation.riskIds) || correlation.riskIds.length !== 2) {
      errors.push(`${field} must be a riskOccurrencePair with exactly two riskIds.`);
      return;
    }
    if (!isFiniteNumber(correlation.rho) || correlation.rho < -1 || correlation.rho > 1) errors.push(`${field}.rho must be between -1 and 1.`);
    const riskIds = new Set((model.risks || []).filter((risk) => risk && typeof risk.id === 'string').map((risk) => risk.id));
    for (const riskId of correlation.riskIds) {
      if (!riskIds.has(riskId)) errors.push(`${field}.riskIds references unknown risk '${riskId}'.`);
      if (correlatedRisks.has(riskId)) errors.push(`${field}.riskIds risk '${riskId}' is already in another pair; v4 pairs must be disjoint.`);
      correlatedRisks.add(riskId);
    }
    if (correlation.riskIds[0] === correlation.riskIds[1]) errors.push(`${field}.riskIds must name two different risks.`);
  },

  sample({ riskIds, rho }, risksById, random) {
    const first = sampleNormal(random);
    const second = rho * first + Math.sqrt(1 - rho * rho) * sampleNormal(random);
    const uniforms = [normalCdf(first), normalCdf(second)];
    return riskIds.map((riskId, index) => [riskId, uniforms[index] < risksById.get(riskId).probability]);
  },
};

module.exports = { riskOccurrencePair };

