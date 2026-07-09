# Work Log

This file records concise handoff notes for meaningful project work. Keep entries short and useful for the next person or AI.

## 2026-07-09

### Initialized Git repository and pushed to GitHub

Changed:

- Initialized the local Git repository on `main`.
- Added `.gitignore` to exclude dependencies, build outputs, logs, tsbuildinfo files, and local env files.
- Added GitHub remote `origin` at `https://github.com/RealChestnut/TUNNEL4PC_BIM_1.git`.
- Created and pushed the initial project commit.

Preserved:

- No source code behavior changes.
- No domain model, schedule, station, segment, member, process, or viewer behavior changes.
- Generated folders/files such as `node_modules/`, `dist/`, logs, and tsbuildinfo files were not committed.

Verified:

- `git push -u origin main` succeeded.

Cautions:

- Git emitted normal Windows LF-to-CRLF working-copy warnings during staging.

### Audited AGENTS entry-point workflow

Changed:

- Followed `AGENTS.md` by reading `docs/AI_WORKING_CONTEXT.md` before project work.
- Checked linked guardrails, decision history, maintenance rules, product direction, structure notes, and current code flow.
- Ran the existing test and build scripts to verify the project still passes.

Preserved:

- No source code or domain model changes.
- No schedule, station, segment, member, process, or viewer behavior changes.
- Existing working-memory document hierarchy remains unchanged.

Verified:

- `npm.cmd run test` passed: 1 test file, 3 tests.
- `npm.cmd run build` passed.

Cautions:

- `git status` could not run because this folder is not currently recognized as a Git repository.
- `src/App.tsx` contains mojibake-looking labels, matching the existing caution about Korean text encoding.
- Production build emits the existing large chunk warning from Vite.

### Refined working-memory system after external review

Changed:

- Added root `AGENTS.md` as the entry point.
- Added `docs/RULE_MAINTENANCE.md` for rule promotion, pruning, rollup, and superseded-decision policy.
- Made `docs/GUARDRAILS.md` the single source of truth for current rules.
- Reduced duplicated rule text in `docs/AI_WORKING_CONTEXT.md` and `docs/DECISION_LOG.md`.
- Updated `docs/PROJECT_STRUCTURE_AND_REVIEW.md` tree to include current working-memory documents.
- Added MVP implementation status table to `docs/UI_UX_MVP.md`.

Preserved:

- No source code changes.
- No domain model changes.
- No schedule, station, segment, member, process, or viewer behavior changes.
- Existing product and structure documents remain in place.

Verified:

- Documentation review only. No code tests run.

Cautions:

- `docs/GUARDRAILS.md` is now the current-rule SSOT.
- `docs/DECISION_LOG.md` should explain why decisions exist, not restate the full rules.
- `docs/WORK_LOG.md` should keep the latest 10 meaningful entries; older entries should move to `docs/WORK_LOG_ARCHIVE.md` when needed.

### Added project working-memory system

Changed:

- Added `docs/AI_WORKING_CONTEXT.md`.
- Added `docs/GUARDRAILS.md`.
- Added `docs/DECISION_LOG.md`.
- Added `docs/WORK_LOG.md`.

Preserved:

- Existing project docs remain in place.
- No source code or domain model changes.
- No schedule, station, segment, member, process, or viewer behavior changes.

Verified:

- Not run. Documentation-only change.

Cautions:

- Future workers should read `AI_WORKING_CONTEXT.md`, `GUARDRAILS.md`, and `DECISION_LOG.md` before meaningful edits.
- Update this log after meaningful changes.


