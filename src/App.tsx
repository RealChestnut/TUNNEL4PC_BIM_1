import { useMemo, useState } from "react";
import { getSegmentLength } from "./domain/geometry";
import { buildConstructionTasks, getConstructionStateAtTime, getScheduleEndTime } from "./domain/schedule";
import type { ConstructionTaskStatus } from "./domain/types";
import { validateProject } from "./domain/validation";
import { sampleProject } from "./sample-data/sampleProject";
import { CrossSectionView } from "./viewer/CrossSectionView";
import { PlanProfileViews } from "./viewer/PlanProfileViews";
import { TunnelScene } from "./viewer/TunnelScene";

const statusLabels: Record<ConstructionTaskStatus, string> = {
  "not-started": "대기",
  active: "진행",
  completed: "완료",
};

export function App() {
  const project = sampleProject;
  const tasks = useMemo(() => buildConstructionTasks(project.segments, project.members, project.processSteps), [project]);
  const endTime = useMemo(() => getScheduleEndTime(tasks), [tasks]);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedSegmentId, setSelectedSegmentId] = useState(project.segments[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const state = useMemo(
    () => getConstructionStateAtTime(tasks, project.segments, currentTime),
    [tasks, project.segments, currentTime],
  );
  const selectedSegment = project.segments.find((segment) => segment.id === selectedSegmentId) ?? project.segments[0];
  const validationIssues = useMemo(() => validateProject(project), [project]);
  const activeTask = state.activeTasks[0];

  function stepTime(direction: -1 | 1) {
    setCurrentTime((time) => clamp(time + direction * 1, 0, endTime));
  }

  if (isPlaying) {
    window.setTimeout(() => {
      setCurrentTime((time) => {
        if (time >= endTime) {
          setIsPlaying(false);
          return endTime;
        }
        return Math.min(time + 0.08, endTime);
      });
    }, 80);
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">sample auto loaded</p>
          <h1>{project.projectName}</h1>
        </div>
        <div className="header-stats">
          <span>{project.stationPoints.length} station points</span>
          <span>{project.segments.length} segments</span>
          <span>{tasks.length} tasks</span>
          <span>{endTime.toFixed(1)} days</span>
        </div>
      </header>

      <section className="workspace">
        <aside className="left-panel panel">
          <div className="panel-heading">Data Status</div>
          <div className="status-list">
            {validationIssues.map((issue) => (
              <div key={issue.message} className={`issue issue-${issue.level}`}>
                <span>{issue.level}</span>
                {issue.message}
              </div>
            ))}
          </div>
          <div className="panel-heading">Segment Control</div>
          <label className="field">
            Segment length
            <input value="20 m" readOnly />
          </label>
          <div className="panel-heading">Layer Filters</div>
          <div className="toggle-list">
            {project.members.map((member) => (
              <label key={member.code} className="toggle-row">
                <input type="checkbox" defaultChecked />
                <span className="swatch" style={{ backgroundColor: member.color }} />
                {member.name}
              </label>
            ))}
          </div>
        </aside>

        <section className="main-views">
          <div className="scene-card">
            <TunnelScene
              stationPoints={project.stationPoints}
              segments={project.segments}
              members={project.members}
              state={state}
              selectedSegmentId={selectedSegmentId}
              onSelectSegment={setSelectedSegmentId}
            />
          </div>
          <PlanProfileViews
            stationPoints={project.stationPoints}
            segments={project.segments}
            state={state}
            selectedSegmentId={selectedSegmentId}
            onSelectSegment={setSelectedSegmentId}
          />
        </section>

        <aside className="right-panel panel">
          <div className="panel-heading">Current State</div>
          <dl className="info-grid">
            <div>
              <dt>Time</dt>
              <dd>{currentTime.toFixed(1)} days</dd>
            </div>
            <div>
              <dt>Process</dt>
              <dd>{activeTask ? activeTask.processName : "완료"}</dd>
            </div>
            <div>
              <dt>Segment</dt>
              <dd>{selectedSegment.id}</dd>
            </div>
            <div>
              <dt>Station</dt>
              <dd>
                {selectedSegment.startStation}+{selectedSegment.endStation}
              </dd>
            </div>
          </dl>

          <div className="panel-heading">Selected Segment</div>
          <div className="segment-summary">
            <strong>{selectedSegment.sectionType}</strong>
            <span>{getSegmentLength(selectedSegment)} m</span>
            <span>{getSegmentStatusLabel(state.segmentStates.find((item) => item.segmentId === selectedSegment.id)?.status)}</span>
          </div>

          <div className="panel-heading">Active Members</div>
          <div className="member-list">
            {state.activeTasks.length === 0 ? (
              <span className="muted">No active task at this time.</span>
            ) : (
              state.activeTasks.map((task) => {
                const member = project.members.find((item) => item.code === task.memberCode);
                return (
                  <div key={task.id} className="member-row">
                    <span className="swatch" style={{ backgroundColor: member?.color }} />
                    <span>{member?.name ?? task.memberCode}</span>
                    <span>{task.segmentId}</span>
                  </div>
                );
              })
            )}
          </div>

          <CrossSectionView crossSections={project.crossSections} selectedSegment={selectedSegment} />
        </aside>
      </section>

      <footer className="timeline">
        <div className="timeline-actions">
          <button type="button" onClick={() => stepTime(-1)} aria-label="Previous time step">
            ◀
          </button>
          <button type="button" onClick={() => setIsPlaying((playing) => !playing)}>
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => stepTime(1)} aria-label="Next time step">
            ▶
          </button>
        </div>
        <input
          type="range"
          min={0}
          max={endTime}
          step={0.1}
          value={currentTime}
          onChange={(event) => {
            setIsPlaying(false);
            setCurrentTime(Number(event.target.value));
          }}
        />
        <div className="timeline-readout">
          <strong>{currentTime.toFixed(1)} d</strong>
          <span>{activeTask ? `${activeTask.segmentId} / ${activeTask.processName}` : "All tasks completed"}</span>
        </div>
      </footer>
    </main>
  );
}

function getSegmentStatusLabel(status: ConstructionTaskStatus | undefined) {
  return status ? statusLabels[status] : "대기";
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
