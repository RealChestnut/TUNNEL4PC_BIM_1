# tunnel4pc + BIM Project Brief

## Goal

Build a program that combines tunnel design data workflows with BIM-ready geometry and model information.

The first core feature is generating a tunnel centerline from alignment data.

## Initial Domain Model

### Input Data

- Plan alignment: horizontal route geometry for station-based XY coordinates.
- Profile alignment: vertical geometry for station-based elevation and grade.
- Cross-section alignment/data: section shape, offsets, slopes, and station-specific changes.

### Core Output

- 3D centerline points by station.
- Tangent, normal, and vertical vectors for each sampled station.
- Section placement frames that can later generate BIM tunnel solids, lining, excavation, supports, and quantity data.

## Centerline Generation Flow

1. Import alignment data.
2. Validate station ranges and units.
3. Sample stations at fixed intervals and key geometry breakpoints.
4. Calculate plan XY position from horizontal alignment.
5. Calculate Z elevation from profile alignment.
6. Combine XY and Z into a 3D centerline.
7. Derive local coordinate frames for cross-section placement.
8. Export or visualize the generated centerline.

## MVP Scope

- Load sample alignment data from local files.
- Generate and inspect a 3D centerline.
- Show tabular station/coordinate output.
- Export centerline as CSV and a BIM-friendly geometry format later.

## Open Decisions

- Source format for tunnel4pc data.
- Whether the first app should be desktop, web, or plugin-based.
- BIM target format: IFC, Revit family/API, Civil 3D, LandXML, or custom exchange format.
- Exact horizontal alignment elements: line, circular curve, clothoid/spiral.
- Exact vertical alignment elements: grade tangent, vertical curve, parabolic curve.
- Cross-section data format and how station-by-station variation is represented.
