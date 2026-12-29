'use strict';

const { METRICS, isFiniteNumber, isPlainObject } = require('../domain/SimulationModel');

const taskIdentifier = /^[A-Za-z][A-Za-z0-9_-]*$/;

class TaskValidator {
  constructor(distributionRegistry) {
    this.distributionRegistry = distributionRegistry;
  }

  validate(model, errors) {
    if (!isPlainObject(model)) return;
    if (!Array.isArray(model.tasks) || model.tasks.length === 0) {
      errors.push('tasks must be a non-empty array.');
      return;
    }
    const taskIds = this.validateTasks(model.tasks, errors);
    this.validateDependencies(model.tasks, taskIds, errors);
  }

  validateTasks(tasks, errors) {
    const taskIds = new Set();
    tasks.forEach((task, index) => this.validateTask(task, index, taskIds, errors));
    return taskIds;
  }

  validateTask(task, index, taskIds, errors) {
    const field = `tasks[${index}]`;
    if (!isPlainObject(task)) {
      errors.push(`${field} must be an object.`);
      return;
    }
    if (typeof task.id !== 'string' || !taskIdentifier.test(task.id)) errors.push(`${field}.id must be a non-empty identifier.`);
    else if (taskIds.has(task.id)) errors.push(`${field}.id duplicates task '${task.id}'.`);
    else taskIds.add(task.id);
    for (const metric of METRICS) this.distributionRegistry.validate(task[metric], `${field}.${metric}`, errors);
    this.validateDependsOn(task, field, errors);
    this.validateFractal(task, field, errors);
    this.validateLoop(task, field, errors);
  }

  validateDependsOn(task, field, errors) {
    if (task.dependsOn !== undefined && (!Array.isArray(task.dependsOn) || task.dependsOn.some((id) => typeof id !== 'string'))) errors.push(`${field}.dependsOn must be an array of task IDs.`);
  }

  validateFractal(task, field, errors) {
    if (task.fractal === undefined) return;
    if (!isPlainObject(task.fractal)) {
      errors.push(`${field}.fractal must be an object.`);
      return;
    }
    if (!isFiniteNumber(task.fractal.probability) || task.fractal.probability < 0 || task.fractal.probability > 1) errors.push(`${field}.fractal.probability must be between 0 and 1.`);
    if (!Number.isInteger(task.fractal.children) || task.fractal.children < 0) errors.push(`${field}.fractal.children must be a non-negative integer.`);
    for (const metric of METRICS) this.distributionRegistry.validate(task.fractal[metric], `${field}.fractal.${metric}`, errors);
  }

  validateLoop(task, field, errors) {
    if (task.loop === undefined) return;
    if (!isPlainObject(task.loop)) {
      errors.push(`${field}.loop must be an object.`);
      return;
    }
    this.distributionRegistry.validate(task.loop.count, `${field}.loop.count`, errors, { integer: true });
    if (!isFiniteNumber(task.loop.interval) || task.loop.interval < 0) errors.push(`${field}.loop.interval must be a non-negative number.`);
    if (!isFiniteNumber(task.loop.creditsPerLoop) || task.loop.creditsPerLoop < 0) errors.push(`${field}.loop.creditsPerLoop must be a non-negative number.`);
  }

  validateDependencies(tasks, taskIds, errors) {
    tasks.forEach((task, index) => {
      if (!isPlainObject(task) || !Array.isArray(task.dependsOn)) return;
      const field = `tasks[${index}].dependsOn`;
      for (const dependency of task.dependsOn) {
        if (!taskIds.has(dependency)) errors.push(`${field} references unknown task '${dependency}'.`);
        if (dependency === task.id) errors.push(`${field} cannot reference itself.`);
      }
      if (new Set(task.dependsOn).size !== task.dependsOn.length) errors.push(`${field} cannot contain duplicates.`);
    });
  }
}

module.exports = { TaskValidator, taskIdentifier };

