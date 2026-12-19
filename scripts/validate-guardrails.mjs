#!/usr/bin/env node
/**
 * AI Guardrail Validator (Node fallback)
 * Same blocklist and audit rules as .agents/hooks/guardrail-validator.py.
 * Used by the build pipeline when Python is unavailable.
 */

import { appendFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const rootDir = dirname(dirname(__filename));
const auditLog = join(rootDir, ".agents", "audit.log");

const blockedPatterns = [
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
