'use strict';

function topologicalTasks(tasks) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  const remaining = new Map(tasks.map((task) => [task.id, new Set(task.dependsOn || [])]));
  const ordered = [];
  const ready = [...tasks.filter((task) => remaining.get(task.id).size === 0)].sort((left, right) => left.id.localeCompare(right.id));
  while (ready.length > 0) {
    const task = ready.shift();
    ordered.push(task);
    for (const candidate of tasks) {
      const dependencies = remaining.get(candidate.id);
      if (dependencies.delete(task.id) && dependencies.size === 0) {
        ready.push(candidate);
        ready.sort((left, right) => left.id.localeCompare(right.id));
      }
    }
  }
  if (ordered.length !== tasks.length) throw new Error('tasks dependency graph contains a cycle.');
  return { ordered, byId };
}

module.exports = { topologicalTasks };

