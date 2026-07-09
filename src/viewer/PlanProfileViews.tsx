import type { ConstructionStateAtTime, Segment, StationPoint } from "../domain/types";

type PlanProfileViewsProps = {
  stationPoints: StationPoint[];
  segments: Segment[];
  state: ConstructionStateAtTime;
  selectedSegmentId: string;
  onSelectSegment: (segmentId: string) => void;
};

const segmentColors = {
  "not-started": "#4b5563",
  active: "#2563eb",
  completed: "#16a34a",
};

export function PlanProfileViews({
  stationPoints,
  segments,
  state,
  selectedSegmentId,
  onSelectSegment,
}: PlanProfileViewsProps) {
  const stateBySegment = new Map(state.segmentStates.map((segmentState) => [segmentState.segmentId, segmentState]));
  return (
    <div className="mini-view-grid">
      <MiniView title="Plan View">
        <PolylineView
          points={stationPoints.map((point) => ({ a: point.x, b: point.y }))}
          segments={segments}
          stateBySegment={stateBySegment}
          selectedSegmentId={selectedSegmentId}
          onSelectSegment={onSelectSegment}
        />
      </MiniView>
      <MiniView title="Profile View">
        <PolylineView
          points={stationPoints.map((point) => ({ a: point.station, b: point.z }))}
          segments={segments}
          stateBySegment={stateBySegment}
          selectedSegmentId={selectedSegmentId}
          onSelectSegment={onSelectSegment}
        />
      </MiniView>
    </div>
  );
}

function MiniView({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mini-view">
      <div className="mini-view-title">{title}</div>
      {children}
    </section>
  );
}

function PolylineView({
  points,
  segments,
  stateBySegment,
  selectedSegmentId,
  onSelectSegment,
}: {
  points: { a: number; b: number }[];
  segments: Segment[];
  stateBySegment: Map<string, { status: "not-started" | "active" | "completed" }>;
  selectedSegmentId: string;
  onSelectSegment: (segmentId: string) => void;
}) {
  const width = 420;
  const height = 140;
  const padding = 18;
  const minA = Math.min(...points.map((point) => point.a));
  const maxA = Math.max(...points.map((point) => point.a));
  const minB = Math.min(...points.map((point) => point.b));
  const maxB = Math.max(...points.map((point) => point.b));
  const scaleA = (value: number) => padding + ((value - minA) / (maxA - minA || 1)) * (width - padding * 2);
  const scaleB = (value: number) => height - padding - ((value - minB) / (maxB - minB || 1)) * (height - padding * 2);
  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${scaleA(point.a)} ${scaleB(point.b)}`).join(" ");
  const stationScale = (station: number) => padding + ((station - segments[0].startStation) / (segments.at(-1)!.endStation - segments[0].startStation)) * (width - padding * 2);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Tunnel 2D view">
      <rect width={width} height={height} rx="6" fill="#111827" />
      {segments.map((segment) => {
        const status = stateBySegment.get(segment.id)?.status ?? "not-started";
        const x = stationScale(segment.startStation);
        const segmentWidth = stationScale(segment.endStation) - x;
        return (
          <rect
            key={segment.id}
            x={x}
            y={height - 18}
            width={segmentWidth}
            height={8}
            fill={segmentColors[status]}
            stroke={segment.id === selectedSegmentId ? "#22d3ee" : "transparent"}
            strokeWidth={2}
            onClick={() => onSelectSegment(segment.id)}
          />
        );
      })}
      <path d={path} fill="none" stroke="#e5e7eb" strokeWidth={2} />
    </svg>
  );
}
