'use strict';

class DistributionRegistry {
  constructor(strategies) {
    this.strategies = new Map(strategies.map((strategy) => [strategy.type, strategy]));
  }

  sample(distribution, random) {
    const strategy = this.strategies.get(distribution.type);
    if (!strategy) throw new Error(`Unsupported distribution type '${distribution.type}'.`);
    return strategy.sample(distribution, random);
  }

  validate(distribution, field, errors, options) {
    if (!distribution || typeof distribution !== 'object' || Array.isArray(distribution)) {
      errors.push(`${field} must be an object with optimistic, mostLikely, and pessimistic.`);
      return;
    }
    const strategy = this.strategies.get(distribution.type || 'triangular');
    if (!strategy) {
      errors.push(`${field}.type is unsupported: '${distribution.type}'.`);
      return;
    }
    strategy.validate(distribution, field, errors, options);
  }
}

module.exports = { DistributionRegistry };

