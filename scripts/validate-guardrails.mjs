#!/usr/bin/env node
/**
 * AI Guardrail Validator (Node fallback)
 * Same blocklist and audit rules as .agents/hooks/guardrail-validator.py.
 * Used by the build pipeline when Python is unavailable.
 */

import { appendFileSync, mkdirSync, readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const rootDir = dirname(dirname(__filename));
const auditLog = join(rootDir, ".agents", "audit.log");

// Keep the JavaScript-only stack check available when Python is unavailable.
function findStackViolation(directory = rootDir) {
  const excluded = new Set([".git", ".agents", ".codex", "node_modules", "dist", "build", "coverage", "docs"]);
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excluded.has(entry.name)) {
        const violation = findStackViolation(join(directory, entry.name));
        if (violation) return violation;
      }
    } else if (/\.(ts|tsx)$/i.test(entry.name) || /^(tsconfig|next\.config\.)/i.test(entry.name)) {
      return join(directory, entry.name);
    }
  }
  return null;
}

function findManifestViolation() {
  for (const file of ["package.json", "frontend/package.json", "backend/package.json"]) {
    const path = join(rootDir, file);
    if (!existsSync(path)) continue;
    const manifest = JSON.parse(readFileSync(path, "utf8"));
    for (const section of ["dependencies", "devDependencies", "optionalDependencies"]) {
      for (const name of ["next", "typescript", "ts-node", "tsx"]) {
        if (Object.hasOwn(manifest[section] ?? {}, name)) return `${file}: ${name}`;
      }
    }
  }
  return null;
}

const blockedPatterns = [
  {
    pattern: /\b(create-next-app|next(?:\.js)?|nextjs|typescript|ts-node|tsc)\b/i,
    reason: "BLOCKED: This repository uses React, Vite and JavaScript only."
  },
  {
    pattern: /\bgit(\.exe)?\s+/i,
    reason: "BLOCKED: AI agents are strictly forbidden from running Git commands. Only the user runs Git commands."
  },
  {
    pattern: /\b(rm|rmdir|del|erase|Remove-Item|unlink)\b/i,
    reason: "BLOCKED: Deletion of files or folders is strictly prohibited."
  },
  {
    pattern: /\bRemove-ItemProperty\b/i,
    reason: "BLOCKED: Deletion operations are strictly prohibited."
  },
  {
    pattern: /\b(DROP\s+DATABASE|DROP\s+TABLE|TRUNCATE\s+TABLE|DELETE\s+FROM)\b/i,
    reason: "BLOCKED: Destructive database operations are strictly prohibited."
  },
  {
    pattern: /(\.\.[/\\]|[C-Zc-z]:[/\\](?!OneDrive[/\\]Desktop[/\\]MyPortfolio))/,
    reason: "BLOCKED: Actions outside MyPortfolio workspace boundary are prohibited."
  },
  {
    pattern: /(>|>>|truncate|Set-Content|Out-File).*?(DESIGN_SYSTEM_SUSHI\.md|validate-design-system\.js|sushi-design-system\.test\.js)/i,
    reason: "BLOCKED: Bypassing or overwriting mandatory Sushi Design System rules or validators is strictly prohibited."
  }
];

function logEvent(status, command, reason = "") {
  const line = `[${new Date().toISOString()}] [${status}] Command: ${command}${
    reason ? ` | Reason: ${reason}` : ""
  }\n`;
  try {
    mkdirSync(dirname(auditLog), { recursive: true });
    appendFileSync(auditLog, line, "utf8");
  } catch {
    // Audit logging must never break the build.
  }
}

export function validate(command) {
  const clean = command.trim();
  const violation = findStackViolation() || findManifestViolation();
  if (violation) {
    console.error(`[STACK VALIDATION] React + Vite + JavaScript required: ${violation}`);
    return false;
  }
  if (!clean) return true;

  for (const { pattern, reason } of blockedPatterns) {
    if (pattern.test(clean)) {
      logEvent("BLOCKED", clean, reason);
      console.error(`\n[GUARDRAIL TRIGGERED] ${reason}`);
      console.error(`[REJECTED COMMAND] ${clean}\n`);
      return false;
    }
  }

  logEvent("PASSED", clean);
  return true;
}

const command = process.argv.slice(2).join(" ");
process.exit(validate(command) ? 0 : 1);
