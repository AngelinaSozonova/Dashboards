import { memo } from "react";

const BarTooltip = memo(function BarTooltip({
  active,
  payload,
  label,
  unit,
}: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm">
      <div className="mb-1 text-xs font-medium text-slate-500">{label}</div>
      {payload.map((p: any) => (
        <div
          key={p.dataKey}
          className="flex items-center gap-2 text-sm text-slate-800"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: p.color }}
          />
          <span className="flex-1">{p.name}</span>
          <span className="font-semibold">
            {p.value} {unit}
          </span>
        </div>
      ))}
    </div>
  );
});

export default BarTooltip;
