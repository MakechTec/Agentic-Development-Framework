'use strict';

const { METRICS, isFiniteNumber, isPlainObject } = require('../domain/SimulationModel');

class RiskValidator {
  validate(model, errors) {
    if (!isPlainObject(model)) return;
    if (model.risks !== undefined && !Array.isArray(model.risks)) {
      errors.push('risks must be an array when supplied.');
      return;
    }
    const taskIds = new Set((model.tasks || []).filter(isPlainObject).map((task) => task.id));
    const riskIds = new Set();
    (model.risks || []).forEach((risk, index) => this.validateRisk(risk, index, taskIds, riskIds, errors));
  }

  validateRisk(risk, index, taskIds, riskIds, errors) {
    const field = `risks[${index}]`;
    if (!isPlainObject(risk)) {
      errors.push(`${field} must be an object.`);
      return;
    }
    this.validateIdentity(risk, field, riskIds, errors);
    this.validateTargets(risk, field, taskIds, errors);
    this.validateImpact(risk, field, errors);
  }

  validateIdentity(risk, field, riskIds, errors) {
    if (typeof risk.id !== 'string' || !risk.id) errors.push(`${field}.id must be a non-empty string.`);
    else if (riskIds.has(risk.id)) errors.push(`${field}.id duplicates risk '${risk.id}'.`);
    else riskIds.add(risk.id);
    if (!isFiniteNumber(risk.probability) || risk.probability < 0 || risk.probability > 1) errors.push(`${field}.probability must be between 0 and 1.`);
  }

  validateTargets(risk, field, taskIds, errors) {
    if (!Array.isArray(risk.taskIds) || risk.taskIds.length === 0 || risk.taskIds.some((id) => typeof id !== 'string')) {
      errors.push(`${field}.taskIds must be a non-empty array of task IDs.`);
      return;
    }
    for (const taskId of risk.taskIds) if (!taskIds.has(taskId)) errors.push(`${field}.taskIds references unknown task '${taskId}'.`);
    if (new Set(risk.taskIds).size !== risk.taskIds.length) errors.push(`${field}.taskIds cannot contain duplicates.`);
  }

  validateImpact(risk, field, errors) {
    const impactKinds = ['additive', 'multipliers'].filter((kind) => risk[kind] !== undefined);
    if (impactKinds.length !== 1) {
      errors.push(`${field} must declare exactly one impact type: additive or multipliers.`);
      return;
    }
    const kind = impactKinds[0];
    const impact = risk[kind];
    if (!isPlainObject(impact)) {
      errors.push(`${field}.${kind} must be an object.`);
      return;
    }
    const metrics = Object.keys(impact);
    if (metrics.length !== 1 || !METRICS.includes(metrics[0])) {
      errors.push(`${field}.${kind} must declare exactly one target metric: duration, labor, or credits.`);
      return;
    }
    if (!isFiniteNumber(impact[metrics[0]]) || impact[metrics[0]] < 0) errors.push(`${field}.${kind}.${metrics[0]} must be a non-negative finite number.`);
  }
}

module.exports = { RiskValidator };

