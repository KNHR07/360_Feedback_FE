interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  title?: string;
  height?: number;
  maxValue?: number;
}

export function BarChart({ data, title, height = 240, maxValue }: BarChartProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value), 1);
  const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

  return (
    <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
      {title && (
        <h3 className="text-sm font-semibold text-slate-200 mb-4">{title}</h3>
      )}
      <div className="flex items-end gap-2 h-[240px]" style={{ height: `${height}px` }}>
        {data.map((d, i) => (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full min-h-[4px] rounded-t transition-all"
              style={{
                height: `${Math.round((d.value / max) * (height - 24))}px`,
                backgroundColor: d.color ?? colors[i % colors.length],
              }}
              title={`${d.label}: ${d.value}`}
            />
            <span className="text-xs text-slate-400 truncate w-full text-center">
              {d.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
