'use strict';

const { isPlainObject } = require('../domain/SimulationModel');

class CostValidator {
  constructor(distributionRegistry) {
    this.distributionRegistry = distributionRegistry;
  }

  validate(model, errors) {
    if (!isPlainObject(model) || model.costs === undefined) return;
    if (!isPlainObject(model.costs)) {
      errors.push('costs must be an object when supplied.');
      return;
    }
    if (model.costs.laborRate !== undefined) this.distributionRegistry.validate(model.costs.laborRate, 'costs.laborRate', errors);
    if (model.costs.creditPrice !== undefined) this.distributionRegistry.validate(model.costs.creditPrice, 'costs.creditPrice', errors);
  }
}

module.exports = { CostValidator };

