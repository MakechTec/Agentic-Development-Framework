'use strict';

const { isPlainObject } = require('../domain/SimulationModel');

const MAX_RUNS = 1_000_000;

class ContractAndSettingsValidator {
  validate(model, errors) {
    if (!isPlainObject(model)) {
      errors.push('Document root must be a JSON object.');
      return;
    }
    this.validateContract(model, errors);
    this.validateSettings(model, errors);
  }

  validateContract(model, errors) {
    if (typeof model.contractVersion !== 'string' || !/^4\.\d+\.\d+$/.test(model.contractVersion)) {
      errors.push('contractVersion must be a supported 4.x.x semantic version string.');
    }
  }

  validateSettings(model, errors) {
    if (!Number.isInteger(model.runs) || model.runs < 1 || model.runs > MAX_RUNS) errors.push(`runs must be an integer between 1 and ${MAX_RUNS}.`);
    if (model.seed !== undefined && !(typeof model.seed === 'string' || (Number.isInteger(model.seed) && model.seed >= 0))) errors.push('seed, when supplied, must be a string or a non-negative integer.');
    if (model.includeRawIterations !== undefined && typeof model.includeRawIterations !== 'boolean') errors.push('includeRawIterations must be a boolean when supplied.');
  }
}

module.exports = { ContractAndSettingsValidator, MAX_RUNS };

