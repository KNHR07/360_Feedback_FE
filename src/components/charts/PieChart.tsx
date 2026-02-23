interface PieChartProps {
  data: { label: string; value: number; color?: string }[];
  title?: string;
  size?: number;
}

const DEFAULT_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

export function PieChart({ data, title, size = 180 }: PieChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  let acc = 0;
  const segments = data.map((d, i) => {
    const pct = (d.value / total) * 100;
    const start = acc;
    acc += pct;
    return {
      ...d,
      start: (start / 100) * 360,
      sweep: (pct / 100) * 360,
      color: d.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
    };
  });

  const r = 45;
  const cx = 50;
  const cy = 50;
  const path = (startDeg: number, sweepDeg: number) => {
    const start = (startDeg * Math.PI) / 180;
    const end = ((startDeg + sweepDeg) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const large = sweepDeg > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
      {title && (
        <h3 className="text-sm font-semibold text-slate-200 mb-4">{title}</h3>
      )}
      <div className="flex items-center gap-4">
        <svg
          viewBox="0 0 100 100"
          className="flex-shrink-0"
          style={{ width: size, height: size }}
        >
          {segments.map((seg, i) => (
            <path
              key={i}
              d={path(seg.start, seg.sweep)}
              fill={seg.color}
              stroke="rgb(30 41 59)"
              strokeWidth="0.5"
            />
          ))}
        </svg>
        <div className="flex flex-col gap-1 text-sm">
          {data.map((d, i) => (
            <div key={d.label} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{
                  backgroundColor: d.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
                }}
              />
              <span className="text-slate-300">{d.label}</span>
              <span className="text-slate-500">
                {total ? Math.round((d.value / total) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
