'use strict';

const { METRICS } = require('../domain/SimulationModel');

class TaskSamplingPipeline {
  constructor(contributors) {
    this.contributors = contributors;
  }

  sample(task, context) {
    const budget = Object.fromEntries(METRICS.map((metric) => [metric, 0]));
    for (const contributor of this.contributors) contributor.apply(task, budget, context);
    return budget;
  }

  sampleAll(tasks, context) {
    return new Map(tasks.map((task) => [task.id, this.sample(task, context)]));
  }
}

const baseEstimateContributor = {
  apply(task, budget, { distributionRegistry, random }) {
    for (const metric of METRICS) budget[metric] += distributionRegistry.sample(task[metric], random);
  },
};

const fractalExpansionContributor = {
  apply(task, budget, { distributionRegistry, random }) {
    if (!task.fractal || random() >= task.fractal.probability) return;
    let longestChildDuration = 0;
    for (let index = 0; index < task.fractal.children; index += 1) {
      longestChildDuration = Math.max(longestChildDuration, distributionRegistry.sample(task.fractal.duration, random));
      budget.labor += distributionRegistry.sample(task.fractal.labor, random);
      budget.credits += distributionRegistry.sample(task.fractal.credits, random);
    }
    budget.duration += longestChildDuration;
  },
};

const feedbackLoopContributor = {
  apply(task, budget, { distributionRegistry, random }) {
    if (!task.loop) return;
    const count = Math.max(0, Math.round(distributionRegistry.sample(task.loop.count, random)));
    budget.duration += count * task.loop.interval;
    budget.labor += count * task.loop.interval;
    budget.credits += count * task.loop.creditsPerLoop;
  },
};

module.exports = { TaskSamplingPipeline, baseEstimateContributor, feedbackLoopContributor, fractalExpansionContributor };

