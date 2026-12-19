#!/usr/bin/env node
/**
 * Monorepo Build Orchestrator
 * Runs guardrail validation, linter checks, and builds the frontend distribution.
 */
import { execSync, spawnSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function runStep(name, command) {
  console.log(`\n========================================`);
  console.log(`[BUILD STEP] ${name}`);
  console.log(`Command: ${command}`);
  console.log(`========================================`);
  try {
    execSync(command, { cwd: rootDir, stdio: 'inherit' });
    console.log(`[PASSED] ${name}`);
  } catch {
    console.error(`[FAILED] ${name}`);
    process.exit(1);
  }
}

function findPython() {
  for (const command of ['python', 'py']) {
    const result = spawnSync(command, ['--version'], { encoding: 'utf8' });
    const output = `${result.stdout || ''}${result.stderr || ''}`;
    if (result.status === 0 && !/no installed python/i.test(output)) {
      return command;
    }
  }
  return null;
}

const python = findPython();

console.log('[BUILD] Starting full monorepo build pipeline...');

// 1. Validate guardrails
runStep(
  'AI Guardrail Validation',
  python
    ? `python .agents/hooks/guardrail-validator.py "build validation"`
    : 'node scripts/validate-guardrails.mjs "build validation"'
);

// 2. Validate environment
runStep('Environment Validation', 'node scripts/validate-env.js');

// 3. Validate Zomato Sushi Design System & Atomic Design rules
runStep('Sushi Design System Validation', 'node scripts/validate-design-system.js');

// 4. Lint codebase with Oxlint
runStep('Oxlint Code Quality', 'npm run lint');

// 4. Build Frontend Distribution
runStep('Frontend Vite Build', 'npm run build --workspace=frontend');

console.log('\n========================================');
console.log('[SUCCESS] Monorepo build completed cleanly.');
console.log('========================================\n');
process.exit(0);
