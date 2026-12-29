'use strict';

const { isFiniteNumber } = require('../../domain/SimulationModel');

const triangularDistribution = {
  type: 'triangular',

  validate(distribution, field, errors, { integer = false } = {}) {
    const entries = ['optimistic', 'mostLikely', 'pessimistic'].map((key) => distribution[key]);
    if (!entries.every(isFiniteNumber)) {
      errors.push(`${field} optimistic, mostLikely, and pessimistic must be finite numbers.`);
      return;
    }
    if (entries.some((entry) => entry < 0)) errors.push(`${field} values must be non-negative.`);
    if (distribution.optimistic > distribution.mostLikely || distribution.mostLikely > distribution.pessimistic) {
      errors.push(`${field} must satisfy optimistic <= mostLikely <= pessimistic.`);
    }
    if (integer && entries.some((entry) => !Number.isInteger(entry))) errors.push(`${field} values must be integers.`);
  },

  sample({ optimistic: min, mostLikely: mode, pessimistic: max }, random) {
    if (min === max) return min;
    const pivot = (mode - min) / (max - min);
    const uniform = random();
    return uniform <= pivot
      ? min + Math.sqrt(uniform * (max - min) * (mode - min))
      : max - Math.sqrt((1 - uniform) * (max - min) * (max - mode));
  },
};

module.exports = { triangularDistribution };

