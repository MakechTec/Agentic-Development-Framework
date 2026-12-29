'use strict';

class CostCalculator {
  calculate(model, taskValues, schedule, { distributionRegistry, random }) {
    const laborHours = [...taskValues.values()].reduce((sum, values) => sum + values.labor, 0);
    const aiCredits = [...taskValues.values()].reduce((sum, values) => sum + values.credits, 0);
    const result = { elapsedHours: schedule.elapsedHours, laborHours, aiCredits };
    if (model.costs?.laborRate) result.humanLaborCost = laborHours * distributionRegistry.sample(model.costs.laborRate, random);
    if (model.costs?.creditPrice) result.aiRuntimeCost = aiCredits * distributionRegistry.sample(model.costs.creditPrice, random);
    if (result.humanLaborCost !== undefined || result.aiRuntimeCost !== undefined) result.totalFinancialExposure = (result.humanLaborCost || 0) + (result.aiRuntimeCost || 0);
    return result;
  }
}

module.exports = { CostCalculator };

