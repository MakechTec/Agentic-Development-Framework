#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ARTIFACTS_DIRECTORIES = [
  'anchor/adrs',
  'anchor/components',
  'anchor/analysis',
  'anchor/stamats/accmats',
  'anchor/stamats/regmats',
  'flow/spers',
  'flow/tmers',
  'feed/epics',
  'feed/stories',
  'feed/specs',
  'feed/spikes',
  'feed/dynmats/intmats',
  'feed/dynmats/unitmats',
  'feed/preferences/facts',
  'feed/preferences/understandings',
  'public/contracts',
  'public/developer',
  'public/user',
  'public/external',
  'backward',
  'reports/handbooks',
  'reports/history/inception',
  'reports/history/weekly',
  'reports/history/monthly',
  'reports/history/quarterly',
];

function ensureArtifactsStructure(rootDir = process.cwd()) {
  const resolvedRoot = path.resolve(rootDir);
  const artifactsRoot = path.join(resolvedRoot, 'docs', 'artifacts');
  const created = [];
  const existing = [];

  for (const relativeDir of ARTIFACTS_DIRECTORIES) {
    const targetDir = path.join(artifactsRoot, relativeDir);
    if (fs.existsSync(targetDir)) {
      if (!fs.statSync(targetDir).isDirectory()) {
        throw new Error(`Expected directory but found file at '${targetDir}'.`);
      }
      existing.push(relativeDir);
    } else {
      fs.mkdirSync(targetDir, { recursive: true });
      created.push(relativeDir);
    }
  }

  return {
    artifactsRoot,
    created,
    existing,
  };
}

function printUsage() {
  process.stdout.write(
    'Usage: node init-artifacts-structure.js [project-root]\n' +
    '\n' +
    'Checks <project-root>/docs/artifacts/ and creates any missing subdirectories.\n' +
    'Defaults to the current working directory when [project-root] is omitted.\n'
  );
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    printUsage();
    process.exit(0);
  }
  if (args.length > 1) {
    process.stderr.write('Error: Expected at most one argument ([project-root]).\n');
    printUsage();
    process.exit(1);
  }

  try {
    const { artifactsRoot, created, existing } = ensureArtifactsStructure(args[0]);
    for (const dir of created) {
      process.stdout.write(`[created] ${dir}\n`);
    }
    for (const dir of existing) {
      process.stdout.write(`[exists]  ${dir}\n`);
    }
    process.stdout.write(
      `\nChecked ${ARTIFACTS_DIRECTORIES.length} directories under ${artifactsRoot} ` +
      `(${created.length} created, ${existing.length} already existed).\n`
    );
  } catch (error) {
    process.stderr.write(`Error: ${error.message}\n`);
    process.exitCode = 1;
  }
}

module.exports = {
  ARTIFACTS_DIRECTORIES,
  ensureArtifactsStructure,
};
