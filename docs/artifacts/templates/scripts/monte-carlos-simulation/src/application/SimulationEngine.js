'use strict';

class SimulationEngine {
  constructor({ modelValidator, modelNormalizer, taskSampler, riskProcessor, scheduler, costCalculator, resultReporter, createContext }) {
    this.modelValidator = modelValidator;
    this.modelNormalizer = modelNormalizer;
    this.taskSampler = taskSampler;
    this.riskProcessor = riskProcessor;
    this.scheduler = scheduler;
    this.costCalculator = costCalculator;
    this.resultReporter = resultReporter;
    this.createContext = createContext;
  }

  simulate(input) {
    this.modelValidator.validate(input);
    const model = this.modelNormalizer(input);
    const context = this.createContext(model);
    const iterations = Array.from({ length: model.runs }, () => this.runIteration(model, context));
    return this.resultReporter.build(model, context, iterations);
  }

  runIteration(model, context) {
    const taskValues = this.taskSampler.sampleAll(model.tasks, context);
    this.riskProcessor.apply(model.risks, taskValues, context);
    const schedule = this.scheduler.schedule(model.tasks, taskValues, context);
    return this.costCalculator.calculate(model, taskValues, schedule, context);
  }
}

module.exports = { SimulationEngine };

