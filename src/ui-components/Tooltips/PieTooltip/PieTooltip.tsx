import { formatMoney } from "@/helpers";
import { memo } from "react";

const PieTooltip = memo(function PieTooltip({ active, payload, total }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  const pct = total === 0 ? "0.0" : ((item.value / total) * 100).toFixed(1);
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.payload.color }}
        />
        {item.name}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-900">
        {item.value} ({pct}%)
      </div>
    </div>
  );
});

export default PieTooltip;
