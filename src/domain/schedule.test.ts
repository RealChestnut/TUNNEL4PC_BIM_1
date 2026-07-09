import { describe, expect, it } from "vitest";
import { sampleProject } from "../sample-data/sampleProject";
import { buildConstructionTasks, getConstructionStateAtTime, getScheduleEndTime } from "./schedule";
import { validateProject } from "./validation";

describe("construction schedule", () => {
  it("builds serial tasks from segments and process steps", () => {
    const tasks = buildConstructionTasks(
      sampleProject.segments,
      sampleProject.members,
      sampleProject.processSteps,
    );

    expect(tasks).toHaveLength(sampleProject.segments.length * sampleProject.processSteps.length);
    expect(tasks[0].startTime).toBe(0);
    expect(tasks[1].startTime).toBe(tasks[0].endTime);
  });

  it("returns start, active, and completed states by time", () => {
    const tasks = buildConstructionTasks(
      sampleProject.segments,
      sampleProject.members,
      sampleProject.processSteps,
    );
    const endTime = getScheduleEndTime(tasks);

    expect(getConstructionStateAtTime(tasks, sampleProject.segments, 0).activeTasks).toHaveLength(1);
    expect(getConstructionStateAtTime(tasks, sampleProject.segments, endTime).completedTasks).toHaveLength(
      tasks.length,
    );
  });

  it("validates station range and member references", () => {
    const issues = validateProject(sampleProject);
    expect(issues.some((issue) => issue.level === "error")).toBe(false);
  });
});
