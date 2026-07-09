import type { Segment, StationPoint } from "./types";

export function getStationRange(points: StationPoint[]) {
  if (points.length === 0) {
    return { minStation: 0, maxStation: 0 };
  }

  return {
    minStation: points[0].station,
    maxStation: points[points.length - 1].station,
  };
}

export function getSegmentLength(segment: Segment) {
  return segment.endStation - segment.startStation;
}

export function interpolateStationPoint(points: StationPoint[], station: number): StationPoint {
  if (points.length === 0) {
    throw new Error("Cannot interpolate without station points.");
  }

  if (station <= points[0].station) {
    return points[0];
  }

  const last = points[points.length - 1];
  if (station >= last.station) {
    return last;
  }

  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    if (station >= start.station && station <= end.station) {
      const ratio = (station - start.station) / (end.station - start.station);
      return {
        station,
        x: start.x + (end.x - start.x) * ratio,
        y: start.y + (end.y - start.y) * ratio,
        z: start.z + (end.z - start.z) * ratio,
      };
    }
  }

  return last;
}
