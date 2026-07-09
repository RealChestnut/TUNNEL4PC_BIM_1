# Rule Maintenance

Last updated: 2026-07-09

This document defines how the working-memory system is maintained so it stays useful instead of becoming a pile of stale rules.

This document does not define the current project rules. Current rules live in `docs/GUARDRAILS.md`.

## Document Roles

- `AGENTS.md`: repository entry point for AI/human workers.
- `docs/AI_WORKING_CONTEXT.md`: short current-state summary and reading checklist.
- `docs/GUARDRAILS.md`: single source of truth for current rules.
- `docs/DECISION_LOG.md`: decision history and reasons.
- `docs/WORK_LOG.md`: concise handoff log for meaningful work.
- `docs/RULE_MAINTENANCE.md`: maintenance rules for the memory system itself.

## Size Targets

- `AGENTS.md`: short entry point, ideally under 30 lines.
- `AI_WORKING_CONTEXT.md`: 1-2 pages.
- `GUARDRAILS.md`: core rules only, ideally 25 rule bullets or fewer.
- `WORK_LOG.md`: keep the most recent 10 meaningful work entries in the main file.
- `DECISION_LOG.md`: may grow, but superseded decisions must be clearly marked.

## Promotion Rules

Use this routing:

```text
One-time task note -> WORK_LOG.md
Repeated or costly mistake risk -> GUARDRAILS.md candidate
Durable project decision -> DECISION_LOG.md
Current state change -> AI_WORKING_CONTEXT.md
Maintenance policy change -> RULE_MAINTENANCE.md
```

Do not promote vague preferences into guardrails. A guardrail must be specific enough for another worker to apply.

## Pruning Rules

Remove or rewrite material when:

- It repeats a rule already owned by `GUARDRAILS.md`.
- It describes old implementation details that no longer affect current work.
- It is a temporary note that has not repeated.
- It conflicts with a newer explicit decision.
- It makes the first-read path longer without preventing mistakes.

When in doubt, preserve decision history in `DECISION_LOG.md` but keep current-state docs short.

## Work Log Rollup

Keep `docs/WORK_LOG.md` focused on recent handoff context.

When it exceeds 10 meaningful entries:

1. Keep the latest 10 entries in `WORK_LOG.md`.
2. Move older entries to `docs/WORK_LOG_ARCHIVE.md`.
3. Keep archive entries chronological.
4. Do not archive unresolved cautions until they are resolved or copied into current context.

## Superseded Decisions

When a durable decision changes:

- Do not delete the old entry.
- Mark it with `Superseded by: <date/title>`.
- Add a new decision entry explaining why the new decision replaces the old one.
- Update `GUARDRAILS.md` if the current rule changes.

## Review Triggers

Review the working-memory system when:

- 5-10 meaningful work entries have accumulated.
- A Level 3-4 change is completed.
- A document conflict is discovered.
- A worker reports that the docs are too long or unclear.
- A domain model or primary workflow change is approved.

