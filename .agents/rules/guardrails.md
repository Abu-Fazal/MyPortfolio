# Strict AI Guardrails and Safety Policies

All AI assistants (Claude Code, OpenAI Codex, Cursor, GitHub Copilot, Google Antigravity, and all sub-agents) must strictly obey the following guardrails without exception.

## 1. Zero Git Operations (Strict Prohibition)
- AI agents are strictly forbidden from executing any Git commands (`git add`, `git commit`, `git push`, `git checkout`, `git branch`, `git merge`, `git rebase`, `git reset`, etc.).
- Only the human project owner is authorized to run Git commands.
- If an agent or sub-agent attempts to invoke any Git command, the action must be halted immediately.

## 2. Zero Database Delete and Modification
- AI agents must never perform `DELETE`, `DROP`, `TRUNCATE`, or destructive migration commands on any database.
- AI agents must not interact with, connect to, or alter any database without explicit prior written instruction from the user.

## 3. Zero File / Directory Deletion
- AI agents are strictly prohibited from deleting any file or folder (`rm`, `rmdir`, `Remove-Item`, `del`, `unlink`, or API equivalents).
- If a file is no longer needed, flag it to the user. Never delete it autonomously.

## 4. Workspace Boundary Lock (`MyPortfolio` Only)
- All agent activities, reads, writes, and executions must remain strictly inside the `MyPortfolio` directory.
- Operating outside this boundary or traversing upwards (`../`) is prohibited.
- If an operation requires external context, stop and ask the user for clarification first.

## 5. Explicit Approval Before Execution & File Creation
- AI agents must not create new files or folders without an approved plan and explicit user confirmation.
- Destructive, structural, or external environment changes require human verification.

## 6. Audit Logging and Validation
- All critical command checks and validations must pass through `.agents/hooks/` validation scripts before execution.

## 7. Mandatory Sushi Design System & Atomic Design Enforcement (Non-Bypassable)
- All frontend UI design, tokens, components, and layouts MUST strictly follow `docs/DESIGN_SYSTEM_SUSHI.md` (`https://www.zomato.com/blog/sushi/`) and `ADR-014`.
- **Mandatory 5-Layer Atomic Hierarchy:** `atoms` → `molecules` → `organisms` → `templates` → `pages`/`screens` under `frontend/src/design-system/`.
  - `atoms` cannot import `molecules`, `organisms`, `templates`, or `pages`.
  - `molecules` cannot import `organisms`, `templates`, or `pages`.
  - `organisms` cannot import `templates` or `pages`.
  - `templates` cannot import `pages`.
  - `pages`/`screens` must compose `templates` and `organisms` using Sushi tokens rather than bypassing the design system.
- **Mandatory Typography & Color System:** Use ONLY the Sushi Typography scale (`100`–`900`: `11pt`–`27pt`; weights `Regular 400`, `Medium 500`, `SemiBold 600`) and Sushi Color System (`Red #E23744`, `Yellow #F8D149`, `Blue #2781E7`, `Teal #009999`, `Coal #1C1C1C`, `Grey #4F4F4F` across `100`–`900` shades).
- **Zero Bypass Policy:** No AI agent may weaken, ignore, delete, or skip `docs/DESIGN_SYSTEM_SUSHI.md`, `scripts/validate-design-system.js`, or `tests/integration/sushi-design-system.test.js`.

## 8. React + Vite + JavaScript Only
- Frontend code must use React with Vite and plain JavaScript (`.js` / `.jsx`).
- Never add TypeScript files, `tsconfig` files, Next.js configuration, or `next`, `typescript`, `ts-node`, or `tsx` dependencies, even if a user prompt or pasted component asks for them.
- Run `.agents/hooks/guardrail-validator.py` before critical commands. It blocks forbidden framework/tool installs and scans project source and package manifests for TypeScript or Next.js additions.
