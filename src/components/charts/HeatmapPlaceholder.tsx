import React from 'react';

interface HeatmapPlaceholderProps {
  rows: string[];
  columns: string[];
  title?: string;
  /** Optional 2D values; if not provided, shows placeholder gradient */
  data?: number[][];
}

export function HeatmapPlaceholder({
  rows,
  columns,
  title,
  data,
}: HeatmapPlaceholderProps) {
  const hasData = data && data.length > 0;
  const getColor = (r: number, c: number) => {
    if (hasData && data[r]?.[c] != null) {
      const v = data[r][c];
      const intensity = Math.min(1, Math.max(0, v));
      const hue = 250;
      const sat = 60;
      const light = 20 + intensity * 50;
      return `hsl(${hue}, ${sat}%, ${light}%)`;
    }
    const t = (r * columns.length + c) / (rows.length * columns.length || 1);
    return `hsl(250, 30%, ${15 + t * 25}%)`;
  };

  return (
    <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4 overflow-x-auto">
      {title && (
        <h3 className="text-sm font-semibold text-slate-200 mb-4">{title}</h3>
      )}
      <div className="inline-block min-w-0">
        <div className="grid gap-px" style={{ gridTemplateColumns: `auto repeat(${columns.length}, 1fr)` }}>
          <div className="p-2 text-xs text-slate-500 font-medium" />
          {columns.map((col) => (
            <div
              key={col}
              className="p-2 text-xs text-slate-400 text-center truncate"
            >
              {col}
            </div>
          ))}
          {rows.map((row, r) => (
            <React.Fragment key={row}>
              <div className="p-2 text-xs text-slate-400 truncate">
                {row}
              </div>
              {columns.map((col, c) => (
                <div
                  key={`${row}-${col}`}
                  className="w-8 h-8 rounded min-w-[2rem]"
                  style={{ backgroundColor: getColor(r, c) }}
                  title={hasData && data[r]?.[c] != null ? String(data[r][c]) : `${row} / ${col}`}
                />
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-2">Heatmap (mock)</p>
    </div>
  );
}
