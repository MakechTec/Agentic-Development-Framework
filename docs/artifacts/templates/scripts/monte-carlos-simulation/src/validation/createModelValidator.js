'use strict';

const { CompositeValidator } = require('./CompositeValidator');
const { ContractAndSettingsValidator, MAX_RUNS } = require('./ContractAndSettingsValidator');
const { CorrelationValidator } = require('./CorrelationValidator');
const { CostValidator } = require('./CostValidator');
const { DependencyGraphValidator } = require('./DependencyGraphValidator');
const { RiskValidator } = require('./RiskValidator');
const { TaskValidator } = require('./TaskValidator');

function createModelValidator({ distributionRegistry, correlationRegistry }) {
  return new CompositeValidator([
    new ContractAndSettingsValidator(),
    new TaskValidator(distributionRegistry),
    new RiskValidator(),
    new CorrelationValidator(correlationRegistry),
    new CostValidator(distributionRegistry),
    new DependencyGraphValidator(),
  ]);
}

module.exports = { MAX_RUNS, createModelValidator };
