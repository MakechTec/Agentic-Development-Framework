'use strict';

const METRICS = Object.freeze(['duration', 'labor', 'credits']);

class ValidationError extends Error {
  constructor(errors) {
    let errorMessages = errors.map((error) => '- ' + error).join('\n');
    super(`Input validation failed:\n${errorMessages}`);
    this.name = 'ValidationError';
    this.errors = errors;
  }
}

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isFiniteNumber = (value) => typeof value === 'number' && Number.isFinite(value);

function normalizeDistribution(estimate) {
  return { type: 'triangular', ...estimate };
}

function normalizeRisk(risk) {
  const type = risk.additive ? 'additive' : 'multiplier';
  const legacyImpact = risk.additive || risk.multipliers;
  const [metric] = Object.keys(legacyImpact);
  return { ...risk, impact: { type, metric, value: legacyImpact[metric] } };
}

function normalizeModel(model) {
  const normalizeTask = (task) => ({
    ...task,
    ...Object.fromEntries(METRICS.map((metric) => [metric, normalizeDistribution(task[metric])])),
    ...(task.fractal && {
      fractal: {
        ...task.fractal,
        ...Object.fromEntries(METRICS.map((metric) => [metric, normalizeDistribution(task.fractal[metric])])),
      },
    }),
    ...(task.loop && { loop: { ...task.loop, count: normalizeDistribution(task.loop.count) } }),
  });

  return {
    ...model,
    tasks: model.tasks.map(normalizeTask),
    risks: (model.risks || []).map(normalizeRisk),
    ...(model.costs && {
      costs: {
        ...model.costs,
        ...(model.costs.laborRate && { laborRate: normalizeDistribution(model.costs.laborRate) }),
        ...(model.costs.creditPrice && { creditPrice: normalizeDistribution(model.costs.creditPrice) }),
      },
    }),
  };
}

module.exports = { METRICS, ValidationError, isFiniteNumber, isPlainObject, normalizeModel };

