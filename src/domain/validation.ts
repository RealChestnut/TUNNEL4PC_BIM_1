import { getStationRange } from "./geometry";
import type { ViewerProject } from "./types";

export type ValidationIssue = {
  level: "error" | "warning";
  message: string;
};

export function validateProject(project: ViewerProject): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const { stationPoints, segments, members, processSteps } = project;
  const memberCodes = new Set(members.map((member) => member.code));

  for (let index = 1; index < stationPoints.length; index += 1) {
    if (stationPoints[index].station <= stationPoints[index - 1].station) {
      issues.push({
        level: "error",
        message: `Station point ${stationPoints[index].station} is not in increasing order.`,
      });
    }
  }

  const { minStation, maxStation } = getStationRange(stationPoints);
  for (const segment of segments) {
    if (segment.startStation >= segment.endStation) {
      issues.push({ level: "error", message: `${segment.id} has an invalid station range.` });
    }

    if (segment.startStation < minStation || segment.endStation > maxStation) {
      issues.push({
        level: "error",
        message: `${segment.id} is outside centerline station range ${minStation}-${maxStation}.`,
      });
    }
  }

  for (const processStep of processSteps) {
    if (!memberCodes.has(processStep.memberCode)) {
      issues.push({
        level: "error",
        message: `${processStep.name} references unknown member code ${processStep.memberCode}.`,
      });
    }
  }

  if (issues.length === 0) {
    issues.push({ level: "warning", message: "Sample data loaded. Replace it with field data later." });
  }

  return issues;
}
