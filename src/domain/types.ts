export type StationPoint = {
  station: number;
  x: number;
  y: number;
  z: number;
};

export type Segment = {
  id: string;
  startStation: number;
  endStation: number;
  sectionType: string;
};

export type Member = {
  code: string;
  name: string;
  category: string;
  color: string;
  productivity: number;
};

export type ProcessStep = {
  order: number;
  name: string;
  memberCode: string;
  durationRule: "length-productivity";
};

export type CrossSectionPoint = {
  sectionType: string;
  layerCode: string;
  pointOrder: number;
  offset: number;
  elevation: number;
};

export type ConstructionTaskStatus = "not-started" | "active" | "completed";

export type ConstructionTask = {
  id: string;
  segmentId: string;
  memberCode: string;
  processOrder: number;
  processName: string;
  startTime: number;
  endTime: number;
};

export type ConstructionTaskState = ConstructionTask & {
  status: ConstructionTaskStatus;
};

export type SegmentState = {
  segmentId: string;
  status: ConstructionTaskStatus;
  activeTasks: ConstructionTaskState[];
  completedTasks: ConstructionTaskState[];
};

export type ConstructionStateAtTime = {
  time: number;
  tasks: ConstructionTaskState[];
  segmentStates: SegmentState[];
  activeTasks: ConstructionTaskState[];
  completedTasks: ConstructionTaskState[];
};

export type ViewerProject = {
  projectName: string;
  stationPoints: StationPoint[];
  segments: Segment[];
  members: Member[];
  processSteps: ProcessStep[];
  crossSections: CrossSectionPoint[];
};
