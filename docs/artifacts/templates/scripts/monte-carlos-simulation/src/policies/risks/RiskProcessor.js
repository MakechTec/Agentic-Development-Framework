'use strict';

class RiskProcessor {
  constructor({ correlationRegistry, modifierRegistry }) {
    this.correlationRegistry = correlationRegistry;
    this.modifierRegistry = modifierRegistry;
  }

  apply(risks, taskValues, context) {
    const occurrences = this.correlationRegistry.sampleOccurrences(context.model.correlations || [], risks, context.random);
    const orderedRisks = [...risks].sort((left, right) => this.modifierRegistry.get(left.impact.type).order - this.modifierRegistry.get(right.impact.type).order);
    for (const risk of orderedRisks) {
      if (!occurrences.get(risk.id)) continue;
      const modifier = this.modifierRegistry.get(risk.impact.type);
      for (const taskId of risk.taskIds) modifier.apply(taskValues.get(taskId), risk.impact);
    }
  }
}

const additiveRiskModifier = {
  type: 'additive',
  order: 10,
  apply(budget, impact) { budget[impact.metric] += impact.value; },
};

const multiplierRiskModifier = {
  type: 'multiplier',
  order: 20,
  apply(budget, impact) { budget[impact.metric] *= impact.value; },
};

module.exports = { RiskProcessor, additiveRiskModifier, multiplierRiskModifier };

