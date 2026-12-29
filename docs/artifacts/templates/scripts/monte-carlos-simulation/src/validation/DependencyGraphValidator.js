'use strict';

const { isPlainObject } = require('../domain/SimulationModel');
const { topologicalTasks } = require('../policies/scheduling/dependencyGraph');
const { taskIdentifier } = require('./TaskValidator');

class DependencyGraphValidator {
  validate(model, errors) {
    if (!this.canCheckGraph(model)) return;
    try {
      topologicalTasks(model.tasks);
    } catch (error) {
      errors.push(error.message);
    }
  }

  canCheckGraph(model) {
    if (!isPlainObject(model) || !Array.isArray(model.tasks)) return false;
    const taskIds = new Set();
    for (const task of model.tasks) {
      if (!isPlainObject(task) || typeof task.id !== 'string' || !taskIdentifier.test(task.id) || taskIds.has(task.id)) return false;
      taskIds.add(task.id);
      if (task.dependsOn !== undefined && (!Array.isArray(task.dependsOn) || task.dependsOn.some((id) => typeof id !== 'string'))) return false;
    }
    return model.tasks.every((task) => (task.dependsOn || []).every((id) => taskIds.has(id)));
  }
}

module.exports = { DependencyGraphValidator };


