import { memo } from "react";

const MetricCard = memo(function MetricCard({
  label,
  value,
  accent,
  bg,
  dot,
  text = "text-2xl",
}: {
  label: string;
  value: number | string;
  accent: string;
  bg: string;
  dot: string;
  text?: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-3">
        <span className={`h-3 w-3 rounded-full ${dot}`} />
        <span className="text-sm font-medium text-slate-600">{label}</span>
      </div>
      <div className={`rounded-lg ${bg} px-3 py-1 ${text} font-bold ${accent}`}>
        {value}
      </div>
    </div>
  );
});

export default MetricCard;
