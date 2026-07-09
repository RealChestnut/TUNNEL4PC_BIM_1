import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { interpolateStationPoint } from "../domain/geometry";
import type { ConstructionStateAtTime, Member, Segment, StationPoint } from "../domain/types";

type TunnelSceneProps = {
  stationPoints: StationPoint[];
  segments: Segment[];
  members: Member[];
  state: ConstructionStateAtTime;
  selectedSegmentId: string;
  onSelectSegment: (segmentId: string) => void;
};

const statusColors = {
  "not-started": "#3f4653",
  active: "#2f80ed",
  completed: "#31a66a",
};

export function TunnelScene({
  stationPoints,
  segments,
  members,
  state,
  selectedSegmentId,
  onSelectSegment,
}: TunnelSceneProps) {
  const centerline = useMemo(
    () => stationPoints.map((point) => new THREE.Vector3(point.x, point.z * 4, point.y)),
    [stationPoints],
  );
  const segmentStateById = new Map(state.segmentStates.map((segmentState) => [segmentState.segmentId, segmentState]));

  return (
    <Canvas camera={{ position: [90, 130, 180], fov: 42 }} shadows>
      <color attach="background" args={["#111827"]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[80, 120, 40]} intensity={1.1} />
      <gridHelper args={[260, 26, "#374151", "#1f2937"]} position={[100, 0, 10]} />
      <LinePath points={centerline} color="#f8fafc" />
      {segments.map((segment, index) => {
        const segmentState = segmentStateById.get(segment.id);
        const status = segmentState?.status ?? "not-started";
        const activeTask = segmentState?.activeTasks[0];
        const activeMember = members.find((member) => member.code === activeTask?.memberCode);
        const color = activeMember?.color ?? statusColors[status];
        return (
          <SegmentBand
            key={segment.id}
            segment={segment}
            index={index}
            stationPoints={stationPoints}
            color={color}
            status={status}
            isSelected={segment.id === selectedSegmentId}
            onSelectSegment={onSelectSegment}
          />
        );
      })}
      <OrbitControls makeDefault enableDamping />
    </Canvas>
  );
}

function LinePath({ points, color }: { points: THREE.Vector3[]; color: string }) {
  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color });
    return new THREE.Line(geometry, material);
  }, [color, points]);

  return <primitive object={line} />;
}

function SegmentBand({
  segment,
  index,
  stationPoints,
  color,
  status,
  isSelected,
  onSelectSegment,
}: {
  segment: Segment;
  index: number;
  stationPoints: StationPoint[];
  color: string;
  status: string;
  isSelected: boolean;
  onSelectSegment: (segmentId: string) => void;
}) {
  const start = interpolateStationPoint(stationPoints, segment.startStation);
  const end = interpolateStationPoint(stationPoints, segment.endStation);
  const startVector = new THREE.Vector3(start.x, start.z * 4, start.y);
  const endVector = new THREE.Vector3(end.x, end.z * 4, end.y);
  const midpoint = startVector.clone().lerp(endVector, 0.5);
  const direction = endVector.clone().sub(startVector);
  const length = direction.length();
  const angleY = Math.atan2(direction.x, direction.z);
  const opacity = status === "not-started" ? 0.35 : 0.9;
  const heightOffset = 1.2 + (index % 2) * 0.08;

  return (
    <mesh
      position={[midpoint.x, midpoint.y + heightOffset, midpoint.z]}
      rotation={[0, angleY, 0]}
      onClick={(event) => {
        event.stopPropagation();
        onSelectSegment(segment.id);
      }}
    >
      <boxGeometry args={[4.8, isSelected ? 4.8 : 3.2, length]} />
      <meshStandardMaterial color={isSelected ? "#22d3ee" : color} transparent opacity={opacity} />
    </mesh>
  );
}

