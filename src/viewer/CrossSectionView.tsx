import type { CrossSectionPoint, Segment } from "../domain/types";

export function CrossSectionView({
  crossSections,
  selectedSegment,
}: {
  crossSections: CrossSectionPoint[];
  selectedSegment: Segment;
}) {
  const points = crossSections
    .filter((point) => point.sectionType === selectedSegment.sectionType)
    .sort((a, b) => a.pointOrder - b.pointOrder);
  const width = 260;
  const height = 190;
  const padding = 26;
  const minOffset = Math.min(...points.map((point) => point.offset));
  const maxOffset = Math.max(...points.map((point) => point.offset));
  const minElevation = Math.min(...points.map((point) => point.elevation));
  const maxElevation = Math.max(...points.map((point) => point.elevation));
  const scaleX = (value: number) => padding + ((value - minOffset) / (maxOffset - minOffset || 1)) * (width - padding * 2);
  const scaleY = (value: number) => height - padding - ((value - minElevation) / (maxElevation - minElevation || 1)) * (height - padding * 2);
  const path = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${scaleX(point.offset)} ${scaleY(point.elevation)}`)
    .join(" ");

  return (
    <section className="cross-section-card">
      <div className="panel-heading">Cross Section</div>
      <div className="section-meta">
        {selectedSegment.id} / {selectedSegment.sectionType}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Tunnel cross section">
        <rect width={width} height={height} rx="6" fill="#0f172a" />
        <line x1={padding} x2={width - padding} y1={height - padding} y2={height - padding} stroke="#334155" />
        <line x1={width / 2} x2={width / 2} y1={padding} y2={height - padding} stroke="#334155" />
        <path d={path} fill="rgba(37, 99, 235, 0.22)" stroke="#38bdf8" strokeWidth={3} />
        {points.map((point) => (
          <circle key={`${point.sectionType}-${point.pointOrder}`} cx={scaleX(point.offset)} cy={scaleY(point.elevation)} r={3} fill="#e5e7eb" />
        ))}
      </svg>
    </section>
  );
}
