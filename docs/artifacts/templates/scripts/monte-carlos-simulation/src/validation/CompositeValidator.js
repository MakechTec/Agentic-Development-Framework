'use strict';

const { ValidationError } = require('../domain/SimulationModel');

class CompositeValidator {
  constructor(validators) {
    this.validators = validators;
  }

  validate(model) {
    const errors = [];
    for (const validator of this.validators) validator.validate(model, errors);
    if (errors.length > 0) throw new ValidationError(errors);
    return model;
  }
}

module.exports = { CompositeValidator };

