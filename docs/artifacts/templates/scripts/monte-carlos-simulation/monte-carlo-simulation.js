#!/usr/bin/env node
'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { ValidationError } = require('./src/domain/SimulationModel');
const { createPrng } = require('./src/infrastructure/SeededPrng');
const { triangularDistribution } = require('./src/policies/distributions/triangular');
const { createSimulationEngine } = require('./src/composition-root');

const engine = createSimulationEngine();

function sampleTriangular(triple, random) {
  return triangularDistribution.sample(triple, random);
}

function validateModel(model) {
  return engine.modelValidator.validate(model);
}

function simulate(input) {
  return engine.simulate(input);
}

function atomicWrite(outputPath, document) {
  const directory = path.dirname(outputPath);
  if (!fs.existsSync(directory) || !fs.statSync(directory).isDirectory()) {
    throw new Error(`Output directory does not exist: ${directory}`);
  }
  const temporaryPath = path.join(directory, `.${path.basename(outputPath)}.${process.pid}.${crypto.randomBytes(6).toString('hex')}.tmp`);
  try {
    fs.writeFileSync(temporaryPath, `${JSON.stringify(document, null, 2)}\n`, 'utf8');
    fs.renameSync(temporaryPath, outputPath);
  } catch (error) {
    try { fs.unlinkSync(temporaryPath); } catch { /* Nothing was written. */ }
    throw error;
  }
}

function executeCli(argumentsList) {
  if (argumentsList.length !== 2) throw new Error('Usage: node monte-carlo-simulation.js <input.json> <output.json>');
  const inputPath = path.resolve(argumentsList[0]);
  const outputPath = path.resolve(argumentsList[1]);
  if (inputPath === outputPath) throw new Error('Input and output paths must be different.');
  let input;
  try { input = JSON.parse(fs.readFileSync(inputPath, 'utf8')); }
  catch (error) { throw new Error(`Unable to read valid JSON input '${inputPath}': ${error.message}`); }
  const output = simulate(input);
  atomicWrite(outputPath, output);
  return output;
}

if (require.main === module) {
  try {
    executeCli(process.argv.slice(2));
  } catch (error) {
    const message = error.name === 'ValidationError' ? error.message : `Error: ${error.message}`;
    process.stderr.write(`${message}\n`);
    process.exitCode = 1;
  }
}

module.exports = { ValidationError, createPrng, executeCli, sampleTriangular, simulate, validateModel };
