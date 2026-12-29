'use strict';

class DependencyDagScheduler {
  schedule(tasks, taskValues, { graph }) {
    const finishes = new Map();
    let elapsedHours = 0;
    for (const task of graph.ordered) {
      const start = Math.max(0, ...(task.dependsOn || []).map((id) => finishes.get(id)));
      const finish = start + taskValues.get(task.id).duration;
      finishes.set(task.id, finish);
      elapsedHours = Math.max(elapsedHours, finish);
    }
    return { elapsedHours, finishes };
  }
}

module.exports = { DependencyDagScheduler };

