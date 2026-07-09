# AI Working Context

Last updated: 2026-07-09

This is the first-read context for meaningful work on this project. It summarizes the current state and links to the rule system.

This document does not restate the full change rules. For locked, confirmation-required, safe-by-default, and conflict-resolution rules, see `docs/GUARDRAILS.md`.

## Project Direction

This project is a Vite + React + TypeScript MVP viewer for tunnel construction/BIM workflows.

The current product direction is:

- Treat tunnel data as station-based engineering data.
- Visualize tunnel centerline, segments, process steps, members, and cross-sections.
- Keep the app lightweight and practical, closer to a field/engineering review tool than a heavy BIM authoring tool.
- Preserve a path toward BIM-ready geometry and export workflows later.

## Reference Documents

Operating memory:

- `docs/GUARDRAILS.md`: single source of truth for current change rules.
- `docs/DECISION_LOG.md`: why and when durable decisions were made.
- `docs/WORK_LOG.md`: concise handoff notes for meaningful work.
- `docs/RULE_MAINTENANCE.md`: how to maintain, archive, and prune the working-memory system.

Product and structure:

- `docs/PROJECT_BRIEF.md`: project goal and BIM/tunnel centerline direction.
- `docs/UI_UX_MVP.md`: MVP screen and workflow expectations.
- `docs/PROJECT_STRUCTURE_AND_REVIEW.md`: current structure and recommended growth direction.

Supplemental structure notes:

- `docs/FOLDER_STRUCTURE.md`: earlier folder tree and file-role notes.
- `docs/STRUCTURE_REVIEW.md`: earlier structure suitability review.

## Current Domain Model

The app currently understands the project through these concepts:

- `StationPoint`: station-based 3D centerline point with `station`, `x`, `y`, `z`.
- `Segment`: tunnel interval with `id`, `startStation`, `endStation`, `sectionType`.
- `Member`: construction member/process target with `code`, `name`, `category`, `color`, `productivity`.
- `ProcessStep`: ordered construction step with `order`, `name`, `memberCode`, `durationRule`.
- `CrossSectionPoint`: cross-section shape point with `sectionType`, `layerCode`, `pointOrder`, `offset`, `elevation`.
- `ConstructionTask`: calculated task for a segment/process/member over time.
- `ConstructionStateAtTime`: active/completed/not-started state at a timeline position.
- `ViewerProject`: the full project bundle consumed by the viewer.

Current core flow:

```text
StationPoint
  -> Segment
    -> Member
      -> ProcessStep
        -> ConstructionTask
          -> ConstructionStateAtTime
            -> 3D/2D/Cross-section Viewer
```

## Current Important Assumptions

- The app is still an MVP/prototype.
- Sample data is currently the working data source.
- CSV/Excel upload is planned but not yet implemented.
- BIM target format is not decided.
- Horizontal/vertical alignment source formats are not decided.
- Cross-section station-by-station variation format is not decided.
- Current structure is acceptable for MVP but should be separated gradually as features grow.

## Known Cautions

- Be careful when editing Korean labels or docs; some prior shell output displayed mojibake.
- Do not treat `dist/`, `node_modules/`, logs, or TypeScript build info files as source-of-truth code.
- The folder may not be initialized as a Git repository in this environment.
- Avoid broad refactors unless the user explicitly asks for them.

## Start-Of-Work Checklist

Before meaningful work:

1. Read this document.
2. Read `docs/GUARDRAILS.md`.
3. Read `docs/DECISION_LOG.md` if the work touches a prior durable decision.
4. Read `docs/PROJECT_STRUCTURE_AND_REVIEW.md` if touching structure.
5. Read `docs/UI_UX_MVP.md` if touching product flow or UI.
6. Read `docs/PROJECT_BRIEF.md` if touching geometry/BIM direction.

After meaningful work:

1. Update `docs/WORK_LOG.md`.
2. Update `docs/DECISION_LOG.md` if a durable decision was made.
3. Update this document if current project state or domain model changed.
4. Update `docs/GUARDRAILS.md` only when the current rule itself changes.
