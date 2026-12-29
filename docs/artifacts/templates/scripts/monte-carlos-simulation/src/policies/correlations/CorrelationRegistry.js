'use strict';

class CorrelationRegistry {
  constructor(strategies) {
    this.strategies = new Map(strategies.map((strategy) => [strategy.type, strategy]));
  }

  validate(correlation, field, model, errors, state) {
    const strategy = this.strategies.get(correlation?.type);
    if (!strategy) {
      errors.push(`${field} must be a riskOccurrencePair with exactly two riskIds.`);
      return;
    }
    strategy.validate(correlation, field, model, errors, state);
  }

  sampleOccurrences(correlations, risks, random) {
    const occurrences = new Map();
    const risksById = new Map(risks.map((risk) => [risk.id, risk]));
    for (const correlation of correlations) {
      const strategy = this.strategies.get(correlation.type);
      for (const [riskId, occurred] of strategy.sample(correlation, risksById, random)) occurrences.set(riskId, occurred);
    }
    for (const risk of risks) if (!occurrences.has(risk.id)) occurrences.set(risk.id, random() < risk.probability);
    return occurrences;
  }
}

module.exports = { CorrelationRegistry };

