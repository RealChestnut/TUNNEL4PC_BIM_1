# Decision Log

This file records durable project decisions: what was decided, why it was decided, and what must be true before changing it.

This file is not the current rule source. Current rules live in `docs/GUARDRAILS.md`.

Use `Superseded by: ...` when a decision is replaced. Do not delete old decisions only because they are no longer current.

## 2026-07-09

### Decision: Project memory lives in `docs/`

Reason:

- Chat context can be lost.
- AI can repeat old mistakes if prior constraints are not written down.
- Future workers need a short path to current project intent and guardrails.

Current rule source:

- `docs/AI_WORKING_CONTEXT.md`
- `docs/GUARDRAILS.md`
- `docs/RULE_MAINTENANCE.md`

Change requires:

- Explicit confirmation before moving project memory outside `docs/` or replacing this documentation workflow.

### Decision: Station/segment/process/member flow is the basic frame

Reason:

- This is the current way the app understands tunnel construction data.
- It anchors the viewer, schedule, and cross-section behavior.
- Changing it would alter the engineering meaning of the project, not just the code structure.

Current rule source:

- `docs/GUARDRAILS.md`
- `docs/AI_WORKING_CONTEXT.md`

Change requires:

- Explicit confirmation before changing the meaning of station, segment, member, process step, productivity, or construction task.
- Explicit confirmation before changing how tasks are generated from segment length and productivity.

### Decision: "기본 틀 유지" means behavior-preserving improvement

Reason:

- The user wants AI help without accidental drift from the intended tunnel/BIM workflow.
- Refactoring is allowed, but domain meaning must remain stable.

Current rule source:

- `docs/GUARDRAILS.md`

Change requires:

- Explicit confirmation before allowing "기본 틀 유지" work to alter domain type meaning, schedule calculation meaning, main workflow, or data model.

### Decision: Working-memory documents are additive

Reason:

- Existing documents describe product direction and structure.
- Working-memory documents describe operating context, current rules, decisions, and handoff state.

Current rule source:

- `docs/AI_WORKING_CONTEXT.md`
- `docs/RULE_MAINTENANCE.md`

Change requires:

- Explicit confirmation before deleting or merging documents in a way that makes first-read context less clear.

### Decision: `GUARDRAILS.md` is the current-rule SSOT

Reason:

- Current rules were duplicated across `AI_WORKING_CONTEXT.md`, `GUARDRAILS.md`, and `DECISION_LOG.md`.
- Duplicated rule text creates drift risk when one document is updated and the others are not.

Current rule source:

- `docs/GUARDRAILS.md`

Change requires:

- Explicit confirmation before moving current rule text into multiple documents again.
