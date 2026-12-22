#!/usr/bin/env python3
"""
AI Guardrail Validator
Intercepts and validates actions/commands against strict project safety rules.
"""

import sys
import re
import os
import json
from pathlib import Path
from datetime import datetime

# Blocklist Patterns
BLOCKED_PATTERNS = [
    # 1. Any Git commands
    (r"\bgit(\.exe)?\s+", "BLOCKED: AI agents are strictly forbidden from running Git commands. Only the user runs Git commands."),
    
    # 2. Deletion commands
    (r"\b(rm|rmdir|del|erase|Remove-Item|unlink)\b", "BLOCKED: Deletion of files or folders is strictly prohibited."),
    (r"\bRemove-ItemProperty\b", "BLOCKED: Deletion operations are strictly prohibited."),
    
    # 3. Database destructive operations
    (r"\b(DROP\s+DATABASE|DROP\s+TABLE|TRUNCATE\s+TABLE|DELETE\s+FROM)\b", "BLOCKED: Destructive database operations are strictly prohibited."),
    
    # 4. Escaping workspace boundary
    (r"(\.\.[/\\]|[C-Zc-z]:[/\\](?!OneDrive[/\\]Desktop[/\\]MyPortfolio))", "BLOCKED: Actions outside MyPortfolio workspace boundary are prohibited."),

    # 5. Tampering with mandatory Sushi Design System governance or anti-bypass validators
    (r"(>|>>|truncate|Set-Content|Out-File).*?(DESIGN_SYSTEM_SUSHI\.md|validate-design-system\.js|sushi-design-system\.test\.js)", "BLOCKED: Bypassing or overwriting mandatory Sushi Design System rules or validators is strictly prohibited."),
    # 6. The frontend stack is permanently React + Vite + JavaScript.
    (r"\b(create-next-app|next(?:\.js)?|nextjs|typescript|ts-node|tsc)\b", "BLOCKED: This repository is React + Vite + JavaScript only. Next.js and TypeScript are not allowed.")
]

AUDIT_LOG_FILE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "audit.log")
PROJECT_ROOT = Path(__file__).resolve().parents[2]

def stack_violation():
    excluded_directories = {".git", ".agents", ".codex", "node_modules", "dist", "build", "coverage", "docs"}

    for current_dir, dir_names, file_names in os.walk(PROJECT_ROOT):
        dir_names[:] = [name for name in dir_names if name not in excluded_directories]
        for file_name in file_names:
            lowered = file_name.lower()
            if lowered.endswith((".ts", ".tsx")) or lowered.startswith("tsconfig") or lowered.startswith("next.config.") or lowered == "next-env.d.ts":
                return f"Forbidden TypeScript or Next.js file found: {Path(current_dir, file_name).relative_to(PROJECT_ROOT)}"

    for manifest in (PROJECT_ROOT / "package.json", PROJECT_ROOT / "frontend" / "package.json", PROJECT_ROOT / "backend" / "package.json"):
        if not manifest.exists():
            continue
        try:
            data = json.loads(manifest.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            return f"Could not validate JavaScript-only package manifest: {manifest.relative_to(PROJECT_ROOT)}"
        dependencies = {}
        for section in ("dependencies", "devDependencies", "optionalDependencies"):
            dependencies.update(data.get(section, {}))
        forbidden = sorted(set(dependencies).intersection({"next", "typescript", "ts-node", "tsx"}))
        if forbidden:
            return f"Forbidden Next.js or TypeScript dependency in {manifest.relative_to(PROJECT_ROOT)}: {', '.join(forbidden)}"
    return None

def log_event(status: str, command: str, reason: str = ""):
    timestamp = datetime.now().isoformat()
    log_line = f"[{timestamp}] [{status}] Command: {command}"
    if reason:
        log_line += f" | Reason: {reason}"
    log_line += "\n"
    try:
        with open(AUDIT_LOG_FILE, "a", encoding="utf-8") as f:
            f.write(log_line)
    except Exception:
        pass

def validate(command_str: str) -> bool:
    clean_cmd = command_str.strip()
    if not clean_cmd:
        return True

    violation = stack_violation()
    if violation:
        reason = f"BLOCKED: {violation}. Keep the project on JavaScript + React + Vite."
        log_event("BLOCKED", clean_cmd, reason)
        print(f"\n[GUARDRAIL TRIGGERED] {reason}\n", file=sys.stderr)
        return False

    for pattern, message in BLOCKED_PATTERNS:
        if re.search(pattern, clean_cmd, re.IGNORECASE):
            log_event("BLOCKED", clean_cmd, message)
            print(f"\n[GUARDRAIL TRIGGERED] {message}", file=sys.stderr)
            print(f"[REJECTED COMMAND] {clean_cmd}\n", file=sys.stderr)
            return False

    log_event("PASSED", clean_cmd)
    return True

if __name__ == "__main__":
    if len(sys.argv) < 2:
        violation = stack_violation()
        if violation:
            reason = f"BLOCKED: {violation}. Keep the project on JavaScript + React + Vite."
            log_event("BLOCKED", "stack scan", reason)
            print(f"\n[GUARDRAIL TRIGGERED] {reason}\n", file=sys.stderr)
            sys.exit(1)
        print("[GUARDRAIL] React + Vite + JavaScript stack scan passed.")
        sys.exit(0)

    cmd_to_check = " ".join(sys.argv[1:])
    passed = validate(cmd_to_check)
    sys.exit(0 if passed else 1)
