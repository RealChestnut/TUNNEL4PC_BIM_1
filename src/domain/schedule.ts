import { getSegmentLength } from "./geometry";
import type {
  ConstructionStateAtTime,
  ConstructionTask,
  ConstructionTaskStatus,
  Member,
  ProcessStep,
  Segment,
} from "./types";

export function buildConstructionTasks(
  segments: Segment[],
  members: Member[],
  processSteps: ProcessStep[],
): ConstructionTask[] {
  const memberByCode = new Map(members.map((member) => [member.code, member]));
  const sortedSegments = [...segments].sort((a, b) => a.startStation - b.startStation);
  const sortedSteps = [...processSteps].sort((a, b) => a.order - b.order);
  const tasks: ConstructionTask[] = [];
  let cursor = 0;

  for (const segment of sortedSegments) {
    for (const step of sortedSteps) {
      const member = memberByCode.get(step.memberCode);
      if (!member) {
        continue;
      }

      const duration = getSegmentLength(segment) / member.productivity;
      const startTime = cursor;
      const endTime = cursor + duration;
      tasks.push({
        id: `${segment.id}-${step.order}-${member.code}`,
        segmentId: segment.id,
        memberCode: member.code,
        processOrder: step.order,
        processName: step.name,
        startTime,
        endTime,
      });
      cursor = endTime;
    }
  }

  return tasks;
}

export function getScheduleEndTime(tasks: ConstructionTask[]) {
  return tasks.reduce((endTime, task) => Math.max(endTime, task.endTime), 0);
}

export function getConstructionStateAtTime(
  tasks: ConstructionTask[],
  segments: Segment[],
  time: number,
): ConstructionStateAtTime {
  const taskStates = tasks.map((task) => ({
    ...task,
    status: getTaskStatus(task, time),
  }));

  const segmentStates = segments.map((segment) => {
    const segmentTasks = taskStates.filter((task) => task.segmentId === segment.id);
    const activeTasks = segmentTasks.filter((task) => task.status === "active");
    const completedTasks = segmentTasks.filter((task) => task.status === "completed");
    let status: ConstructionTaskStatus = "not-started";
    if (activeTasks.length > 0) {
      status = "active";
    } else if (segmentTasks.length > 0 && completedTasks.length === segmentTasks.length) {
      status = "completed";
    }

    return {
      segmentId: segment.id,
      status,
      activeTasks,
      completedTasks,
    };
  });

  return {
    time,
    tasks: taskStates,
    segmentStates,
    activeTasks: taskStates.filter((task) => task.status === "active"),
    completedTasks: taskStates.filter((task) => task.status === "completed"),
  };
}

export function getTaskStatus(task: ConstructionTask, time: number): ConstructionTaskStatus {
  if (time < task.startTime) {
    return "not-started";
  }

  if (time >= task.endTime) {
    return "completed";
  }

  return "active";
}
