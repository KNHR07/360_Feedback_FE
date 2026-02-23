interface LineChartProps {
  data: { label: string; value: number }[];
  title?: string;
  height?: number;
  color?: string;
}

export function LineChart({
  data,
  title,
  height = 200,
  color = '#6366f1',
}: LineChartProps) {
  const values = data.map((d) => d.value);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const w = 100 / (data.length - 1 || 1);

  const points = data
    .map((d, i) => {
      const x = i * w;
      const y = 100 - ((d.value - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
      {title && (
        <h3 className="text-sm font-semibold text-slate-200 mb-4">{title}</h3>
      )}
      <div style={{ height: `${height}px` }} className="relative">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <polyline
            fill="none"
            stroke={color}
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>
      </div>
      <div className="flex justify-between mt-2 text-xs text-slate-400">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  );
}
