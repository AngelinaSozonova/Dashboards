import { memo } from "react";

const COLOR_STYLES: Record<string, string> = {
  amber: "bg-amber-50 text-amber-700 ring-amber-200",
  orange: "bg-orange-50 text-orange-700 ring-orange-200",
  violet: "bg-violet-50 text-violet-700 ring-violet-200",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  yellow: "bg-yellow-50 text-yellow-700 ring-yellow-200",
};

// ---------- Chip ----------
const Chip = memo(function Chip({
  children,
  color,
}: {
  children: React.ReactNode;
  color: "amber" | "orange" | "violet" | "indigo" | "yellow";
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${COLOR_STYLES[color]}`}
    >
      {children}
    </span>
  );
});

export default Chip;
