'use strict';

const { isPlainObject } = require('../domain/SimulationModel');

class CorrelationValidator {
  constructor(correlationRegistry) {
    this.correlationRegistry = correlationRegistry;
  }

  validate(model, errors) {
    if (!isPlainObject(model)) return;
    if (model.correlations !== undefined && !Array.isArray(model.correlations)) {
      errors.push('correlations must be an array when supplied.');
      return;
    }
    const state = { correlatedRisks: new Set() };
    (model.correlations || []).forEach((correlation, index) => {
      this.correlationRegistry.validate(correlation, `correlations[${index}]`, model, errors, state);
    });
  }
}

module.exports = { CorrelationValidator };

