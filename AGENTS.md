# Universal AI Agent Guidelines (AGENTS.md)

This file is the single source of truth for all AI agents working on this repository, specifically configured for **Cline**, **Qoder**, and **Google Antigravity**.

## Active AI Agents
- **Cline:** Integrated via `.clinerules`.
- **Qoder:** Integrated via `.qoder/rules.md`.
- **Antigravity:** Integrated via `.antigravity/rules/unified-rules.md`.

## Multi-Agent State Protocol
All 3 agents share live memory and synchronization through `.agents/state/`:
- **Live Status:** [.agents/state/CURRENT_STATE.md](.agents/state/CURRENT_STATE.md) (Check on session start, update on completion)
- **Roadmap Checklist:** [.agents/state/ROADMAP.md](.agents/state/ROADMAP.md) (Task status tracking)
- **Decisions Log:** [.agents/state/DECISIONS.md](.agents/state/DECISIONS.md) (Immutable architectural decisions)

## Critical Guardrails (Mandatory & Non-Bypassable)

Detailed security policies are defined in [.agents/rules/guardrails.md](.agents/rules/guardrails.md).
1. **Zero Git Execution:** AI agents must never run any Git command (`add`, `commit`, `push`, etc.). Only the user runs Git commands.
2. **Zero Database Destruction:** Never execute `DELETE`, `DROP`, or touch databases without explicit instruction.
3. **Zero Deletion:** Never delete any file or folder.
4. **Strict Boundary:** Never access or modify anything outside `MyPortfolio`.
5. **No Unapproved Creation:** Do not create files or folders without an approved plan and explicit user permission.
6. **No Autonomous Execution:** Never execute scripts or commands without user permission.
7. **Mandatory Sushi Design System & Atomic Design:** Every UI change MUST strictly follow [docs/DESIGN_SYSTEM_SUSHI.md](docs/DESIGN_SYSTEM_SUSHI.md) (`https://www.zomato.com/blog/sushi/`): 5-layer Atomic Design (`atoms` → `molecules` → `organisms` → `templates` → `pages`/`screens`), Sushi Typography (`100`–`900`, `11pt`–`27pt`, `Regular`/`Medium`/`SemiBold`), and Sushi Color System (`Red`, `Yellow`, `Blue`, `Teal`, `Coal`, `Grey` × 9 shades `100`–`900`). Bypassing atomic layers or introducing off-system colors/typography is strictly prohibited and blocked by `scripts/validate-design-system.js`.
8. **React + Vite + JavaScript Only:** Frontend work must stay in React + Vite with `.js` / `.jsx`. Never add TypeScript, `tsconfig` files, Next.js config, or Next.js/TypeScript dependencies. The shared guardrail validator blocks these additions.

## Shared Modules

Detailed standards are defined under `.agents/rules/` and `docs/`:
- [Sushi Design System Standard](docs/DESIGN_SYSTEM_SUSHI.md)
- [Strict Guardrails](.agents/rules/guardrails.md)
- [Core Standards](.agents/rules/core-standards.md)
- [Architecture & Code Standards](.agents/rules/architecture-and-code.md)
- [Git & Commit Standards](.agents/rules/git-workflow.md)
- [Security & Safety Standards](.agents/rules/security-and-safety.md)
