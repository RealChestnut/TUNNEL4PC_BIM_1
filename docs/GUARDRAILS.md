# Guardrails

Last updated: 2026-07-09

This file is the single source of truth for current AI/code-change rules. It defines what can be changed safely, what requires confirmation, and how document conflicts are resolved.

This file does not explain why each rule exists. For decision history, see `docs/DECISION_LOG.md`.

## Prime Rule

Do not achieve the final goal by silently changing the project's basic engineering meaning.

If a change makes the app understand tunnel data differently, stop and ask first.

## Conflict Resolution

If `AI_WORKING_CONTEXT.md`, `DECISION_LOG.md`, product docs, structure docs, or this file disagree, priority is:

1. The user's latest explicit instruction
2. `docs/GUARDRAILS.md` as the current rule source
3. The latest dated relevant entry in `docs/DECISION_LOG.md`
4. `docs/AI_WORKING_CONTEXT.md`
5. Product/structure documents
6. `docs/WORK_LOG.md`

If a conflict is found:

- Report the conflict before proceeding.
- Update `docs/GUARDRAILS.md` first when the current rule needs to change.
- Update other documents to point here instead of restating current rules.

## Change Levels

Classify every meaningful change before acting.

```text
Level 0: Docs, comments, typos, small wording fixes
Level 1: File moves, import updates, component/helper extraction
Level 2: UI display or layout improvement that preserves the workflow
Level 3: Type, data-flow, parsing, validation, or calculation semantics
Level 4: Domain model, product goal, BIM/export direction, primary workflow
```

Default handling:

- Level 0-1: proceed when scoped and behavior-preserving.
- Level 2: proceed only when the existing workflow intent is preserved.
- Level 3: propose a plan first.
- Level 4: require explicit user decision before implementation.

## Locked By Default

The following are locked unless the user explicitly approves a change:

- Station-based data model.
- `StationPoint -> Segment -> ProcessStep/Member -> ConstructionTask -> Viewer` flow.
- Meaning of `station`, `startStation`, and `endStation`.
- Meaning of `Segment` as a station interval.
- Meaning of `Member.productivity` as the basis for duration calculation.
- `ProcessStep.order` as construction sequence order.
- `durationRule: "length-productivity"` as the current duration rule.
- Cross-section points as `offset`/`elevation` points tied to `sectionType`.
- 3D + plan/profile + cross-section as the MVP viewer structure.

## Confirmation Required

Ask before making these changes:

- Change `ViewerProject` shape or rename core fields.
- Change schedule/task generation semantics.
- Change timeline behavior in a way that alters construction state meaning.
- Change data import/export assumptions.
- Change BIM target or export strategy.
- Change station interpolation behavior.
- Replace the main UI workflow.
- Add a major screen or panel that is not part of `docs/UI_UX_MVP.md`.
- Remove existing project documents.

Planned MVP screens or states already described in `docs/UI_UX_MVP.md` may be implemented without treating them as workflow replacement, as long as their intent is preserved. Replacing the planned flow, changing its order, or adding a new primary workflow requires confirmation.

## Safe By Default

These changes are normally allowed when behavior is preserved:

- Move files and update imports.
- Split large components.
- Extract hooks/helpers.
- Add focused tests.
- Improve type safety without changing type meaning.
- Improve CSS/layout polish without changing workflow.
- Add docs or update stale docs.
- Fix build/test errors.
- Add `.gitignore` rules for generated files, if requested or clearly needed.

## Meaning Of "기본 틀 유지"

Interpret "기본 틀 유지" as:

- Same domain model meaning.
- Same primary data flow.
- Same expected viewer behavior.
- Same MVP intent.
- Same or better tests.

It does not mean no refactoring. It means refactoring must be behavior-preserving.

## Domain Model Sync Rule

If `src/domain/types.ts` changes, update the `Current Domain Model` section in `docs/AI_WORKING_CONTEXT.md` in the same task.

If schedule, geometry, validation, or data-flow semantics change, update the affected current-context and decision documents in the same task.

## Reporting Rule

After any meaningful change, report separately:

- Preserved: what basic frame remained unchanged.
- Changed: what files/behaviors were changed.
- Verified: tests/build/checks run.
- Cautions: anything the next worker should know.

Also update `docs/WORK_LOG.md` unless the change is truly trivial.

## When Unsure

Use this rule:

```text
If the same input would produce a different engineering interpretation,
ask before changing it.
```
