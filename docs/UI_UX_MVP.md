# Tunnel Construction Viewer MVP UI/UX

## MVP Implementation Status

This table distinguishes planned MVP work from workflow replacement. Implementing a planned item below is not a major workflow change when its stated intent is preserved. Replacing the flow, changing the order, or adding a new primary screen requires confirmation under `docs/GUARDRAILS.md`.

| Area | Status | Notes |
| --- | --- | --- |
| Empty State | Planned | Upload entry and required file guidance are not yet implemented. |
| Validation State | Planned | Validation exists at domain level; full validation screen is not yet implemented. |
| Viewer State | In progress | 3D view, plan/profile views, cross-section preview, and timeline exist using sample data. |
| Cross-Section Detail State | Planned | Right-panel preview exists; expanded detail state is not yet implemented. |
| CSV/Excel Upload | Planned | Current app uses sample data. |
| Export Snapshot/Report | Planned | Not yet implemented. |

## Product Direction

This MVP is a lightweight web viewer for tunnel construction data.

It lets users upload survey/construction data, validate station-based records, view the tunnel in 2D/3D, inspect cross-sections, and scrub through construction sequence steps with a timeline slider.

The app should feel like a practical field/engineering review tool, not a heavy BIM authoring program.

## Primary User Flow

1. Upload station, segment, member, process, and cross-section files.
2. Review upload validation results.
3. Set or adjust station segment length.
4. Inspect plan/profile/3D tunnel views.
5. Move the construction sequence slider.
6. Confirm which members appear at each station range and process step.
7. Select a station or segment to inspect its full tunnel cross-section.

## Main Screen Layout

```text
--------------------------------------------------------------------------------+
| Header                                                                         |
| Project name                  Upload / Validate / Export                       |
+----------------------+--------------------------------------+------------------+
| Left Data Panel      | Main Visualization Area              | Right Info Panel |
|                      |                                      |                  |
| - Uploaded files     | +----------------------------------+ | Current Station  |
| - Validation status  | | 3D Tunnel View                   | | Current Segment  |
| - Segment length     | | - centerline                     | | Process Step     |
| - View toggles       | | - colored construction sections  | | Member List      |
| - Member filters     | | - highlighted active members     | | Warnings         |
|                      | +----------------------------------+ |                  |
|                      | +----------------+-----------------+ | Cross-section    |
|                      | | Plan View      | Profile View    | | Summary          |
|                      | +----------------+-----------------+ |                  |
+----------------------+--------------------------------------+------------------+
| Bottom Timeline Slider                                                          |
| [Process 1] [Process 2] [Process 3] ...     Station range / play controls       |
+--------------------------------------------------------------------------------+
```

## Header

Purpose: keep global actions visible without taking space from the viewer.

Required controls:

- Project name
- Upload data button
- Validate data button
- Export snapshot/report button
- Unit/coordinate summary

States:

- No data loaded
- Data loaded with errors
- Data loaded with warnings
- Ready for visualization

## Left Data Panel

Purpose: manage inputs and display data readiness.

Sections:

- Uploaded files
  - Station coordinates
  - Segment/process table
  - Member code table
  - Cross-section table
- Validation summary
  - Error count
  - Warning count
  - Missing station ranges
  - Unknown member codes
- Segment controls
  - Segment length input
  - Auto split button
  - Preserve process breakpoints toggle
- Layer filters
  - Centerline
  - Excavation
  - Shotcrete
  - Rock bolt
  - Steel rib
  - Lining
  - Invert

UX rule:

- Errors block visualization.
- Warnings allow visualization but remain visible.

## Main Visualization Area

Purpose: make station-based construction flow visible at a glance.

### 3D Tunnel View

Primary view.

Displays:

- 3D centerline
- Station segment bands
- Active construction stage color
- Member geometry or simplified member marks
- Selected segment highlight
- Current process step highlight

Initial MVP geometry:

- Centerline as a 3D polyline
- Segments as colored tube or box-like bands
- Members as simplified colored overlays
- Cross-sections as flat frames at selected stations

Interactions:

- Orbit, pan, zoom
- Click segment to select
- Hover segment to show station range
- Toggle member visibility

### Plan View

Displays tunnel alignment from top view.

Shows:

- XY centerline
- Station ticks
- Segment colors
- Selected/current station marker

### Profile View

Displays station vs elevation.

Shows:

- Z profile line
- Segment bands
- Current station cursor
- Construction process range overlay

## Right Info Panel

Purpose: show precise information for the selected/current construction state.

Sections:

- Current station
- Current segment
  - Start station
  - End station
  - Segment length
  - Section type
- Current process step
  - Order
  - Process name
  - Active member codes
- Member list
  - Code
  - Name
  - Category
  - Color
  - Status
- Cross-section preview summary
  - Section station
  - Section type
  - Available layers
- Validation warnings related to selected segment

## Cross-Section View

Purpose: inspect the full tunnel section for a station or segment.

Recommended placement:

- Right panel preview for quick checking.
- Expandable modal or bottom drawer for detailed review.

Displays:

- Full tunnel cross-section
- Excavation line
- Support/lining layers
- Member markers
- Offset/elevation axes
- Current process visible/highlighted

Interactions:

- Previous/next station
- Jump to selected station
- Toggle section layers
- Fit to view

## Timeline Slider

Purpose: control construction flow.

Two modes:

- Process mode: slider moves through construction process order.
- Station mode: slider moves along the tunnel station range.

MVP default:

- Process mode first.
- Station range still displayed and selectable.

Behavior:

- Moving the slider updates active process step.
- The 3D view highlights members belonging to the active process.
- Plan/profile views update segment colors.
- Right panel updates current process and member list.
- Selected station/segment remains selected unless outside active range.

Controls:

- Slider
- Previous step
- Next step
- Play/pause
- Current process label
- Current station range label

## Visual Language

Use a quiet engineering interface.

Recommended styling:

- Neutral background
- Dense but readable panels
- Clear table-like information
- Color used mainly for process/member state
- Avoid decorative hero layouts
- Avoid oversized cards

Suggested status colors:

- Not started: gray
- Active/current: blue
- Completed: green
- Warning: amber
- Error: red
- Selected segment: cyan outline or bright edge

## MVP Screens

### 1. Empty State

Shows:

- Upload area
- Required file list
- Example data format link or sample template action

Primary action:

- Upload files

### 2. Validation State

Shows:

- Parsed file list
- Error/warning table
- Row number and field name
- Continue disabled if errors exist

Primary action:

- Fix data and re-upload

### 3. Viewer State

Shows:

- 3D tunnel view
- Plan/profile views
- Cross-section preview
- Timeline slider
- Segment/member/process panels

Primary action:

- Scrub process sequence and inspect station ranges

### 4. Cross-Section Detail State

Shows:

- Enlarged cross-section
- Layer toggles
- Active construction step overlay
- Station selector

Primary action:

- Inspect section by station or segment

## Implementation Defaults

- Frontend: React + TypeScript
- 3D: Three.js with React Three Fiber
- 2D: SVG or Canvas with D3 scales
- Data upload: CSV/Excel first
- Internal model: TypeScript domain types
- Validation: domain-level validation before rendering
- Timeline state: central app state, not embedded in individual view components

## Acceptance Criteria

- User can upload station-based sample data.
- App reports validation errors before rendering.
- User can set segment length and see station ranges update.
- User can view centerline and segments in 3D.
- User can inspect plan and profile views.
- User can move the process slider and see active construction stages change.
- User can select a segment and view its cross-section.
- Member colors and process order are driven by uploaded data, not hardcoded in the view.


