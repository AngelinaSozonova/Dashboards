// ---------- Палитры ----------
export type DatePickerColor =
  | "violet"
  | "amber"
  | "emerald"
  | "sky"
  | "rose"
  | "slate"
  | "indigo";

export const PALETTES: Record<
  DatePickerColor,
  {
    borderOpen: string;
    border: string;
    borderActive: string;
    ring: string;
    ringSoft: string;
    icon: string;
    today: string;
    todayHover: string;
    dayHover: string;
    dayHoverText: string;
    navHover: string;
    navHoverText: string;
    selectedGradient: string;
    todayBtn: string;
    todayBtnHover: string;
    focusRing: string;
    invalid: string;
  }
> = {
  violet: {
    borderOpen: "border-violet-400",
    border: "hover:border-violet-300",
    borderActive:
      "border-violet-300 ring-1 ring-violet-100 hover:border-violet-400 hover:ring-violet-200/70",
    ring: "ring-2 ring-violet-200",
    ringSoft: "hover:ring-1 hover:ring-violet-100",
    icon: "text-violet-500",
    today: "bg-violet-50 text-violet-700 ring-violet-200",
    todayHover: "hover:bg-violet-100",
    dayHover: "hover:bg-violet-50",
    dayHoverText: "hover:text-violet-700",
    navHover: "hover:bg-violet-50",
    navHoverText: "hover:text-violet-600",
    selectedGradient: "bg-gradient-to-br from-violet-500 to-indigo-600",
    todayBtn: "text-violet-600",
    todayBtnHover: "hover:bg-violet-50",
    focusRing: "focus-visible:ring-violet-300",
    invalid: "border-rose-400 ring-1 ring-rose-100",
  },
  amber: {
    borderOpen: "border-amber-400",
    border: "hover:border-amber-300",
    borderActive:
      "border-amber-300 ring-1 ring-amber-100 hover:border-amber-400 hover:ring-amber-200/70",
    ring: "ring-2 ring-amber-200",
    ringSoft: "hover:ring-1 hover:ring-amber-100",
    icon: "text-amber-500",
    today: "bg-amber-50 text-amber-700 ring-amber-200",
    todayHover: "hover:bg-amber-100",
    dayHover: "hover:bg-amber-50",
    dayHoverText: "hover:text-amber-700",
    navHover: "hover:bg-amber-50",
    navHoverText: "hover:text-amber-600",
    selectedGradient: "bg-gradient-to-br from-amber-500 to-orange-600",
    todayBtn: "text-amber-600",
    todayBtnHover: "hover:bg-amber-50",
    focusRing: "focus-visible:ring-amber-300",
    invalid: "border-rose-400 ring-1 ring-rose-100",
  },
  emerald: {
    borderOpen: "border-emerald-400",
    border: "hover:border-emerald-300",
    borderActive:
      "border-emerald-300 ring-1 ring-emerald-100 hover:border-emerald-400 hover:ring-emerald-200/70",
    ring: "ring-2 ring-emerald-200",
    ringSoft: "hover:ring-1 hover:ring-emerald-100",
    icon: "text-emerald-500",
    today: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    todayHover: "hover:bg-emerald-100",
    dayHover: "hover:bg-emerald-50",
    dayHoverText: "hover:text-emerald-700",
    navHover: "hover:bg-emerald-50",
    navHoverText: "hover:text-emerald-600",
    selectedGradient: "bg-gradient-to-br from-emerald-500 to-teal-600",
    todayBtn: "text-emerald-600",
    todayBtnHover: "hover:bg-emerald-50",
    focusRing: "focus-visible:ring-emerald-300",
    invalid: "border-rose-400 ring-1 ring-rose-100",
  },
  sky: {
    borderOpen: "border-sky-400",
    border: "hover:border-sky-300",
    borderActive:
      "border-sky-300 ring-1 ring-sky-100 hover:border-sky-400 hover:ring-sky-200/70",
    ring: "ring-2 ring-sky-200",
    ringSoft: "hover:ring-1 hover:ring-sky-100",
    icon: "text-sky-500",
    today: "bg-sky-50 text-sky-700 ring-sky-200",
    todayHover: "hover:bg-sky-100",
    dayHover: "hover:bg-sky-50",
    dayHoverText: "hover:text-sky-700",
    navHover: "hover:bg-sky-50",
    navHoverText: "hover:text-sky-600",
    selectedGradient: "bg-gradient-to-br from-sky-500 to-blue-600",
    todayBtn: "text-sky-600",
    todayBtnHover: "hover:bg-sky-50",
    focusRing: "focus-visible:ring-sky-300",
    invalid: "border-rose-400 ring-1 ring-rose-100",
  },
  rose: {
    borderOpen: "border-rose-400",
    border: "hover:border-rose-300",
    borderActive:
      "border-rose-300 ring-1 ring-rose-100 hover:border-rose-400 hover:ring-rose-200/70",
    ring: "ring-2 ring-rose-200",
    ringSoft: "hover:ring-1 hover:ring-rose-100",
    icon: "text-rose-500",
    today: "bg-rose-50 text-rose-700 ring-rose-200",
    todayHover: "hover:bg-rose-100",
    dayHover: "hover:bg-rose-50",
    dayHoverText: "hover:text-rose-700",
    navHover: "hover:bg-rose-50",
    navHoverText: "hover:text-rose-600",
    selectedGradient: "bg-gradient-to-br from-rose-500 to-pink-600",
    todayBtn: "text-rose-600",
    todayBtnHover: "hover:bg-rose-50",
    focusRing: "focus-visible:ring-rose-300",
    invalid: "border-rose-400 ring-1 ring-rose-100",
  },
  slate: {
    borderOpen: "border-slate-400",
    border: "hover:border-slate-300",
    borderActive:
      "border-slate-300 ring-1 ring-slate-100 hover:border-slate-400 hover:ring-slate-200/70",
    ring: "ring-2 ring-slate-200",
    ringSoft: "hover:ring-1 hover:ring-slate-100",
    icon: "text-slate-500",
    today: "bg-slate-50 text-slate-700 ring-slate-200",
    todayHover: "hover:bg-slate-100",
    dayHover: "hover:bg-slate-50",
    dayHoverText: "hover:text-slate-700",
    navHover: "hover:bg-slate-50",
    navHoverText: "hover:text-slate-600",
    selectedGradient: "bg-gradient-to-br from-slate-500 to-slate-700",
    todayBtn: "text-slate-600",
    todayBtnHover: "hover:bg-slate-50",
    focusRing: "focus-visible:ring-slate-300",
    invalid: "border-rose-400 ring-1 ring-rose-100",
  },
  indigo: {
    borderOpen: "border-indigo-400",
    border: "hover:border-indigo-300",
    borderActive:
      "border-indigo-300 ring-1 ring-indigo-100 hover:border-indigo-400 hover:ring-indigo-200/70",
    ring: "ring-2 ring-indigo-200",
    ringSoft: "hover:ring-1 hover:ring-indigo-100",
    icon: "text-indigo-500",
    today: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    todayHover: "hover:bg-indigo-100",
    dayHover: "hover:bg-indigo-50",
    dayHoverText: "hover:text-indigo-700",
    navHover: "hover:bg-indigo-50",
    navHoverText: "hover:text-indigo-600",
    selectedGradient: "bg-gradient-to-br from-indigo-500 to-violet-600",
    todayBtn: "text-indigo-600",
    todayBtnHover: "hover:bg-indigo-50",
    focusRing: "focus-visible:ring-indigo-300",
    invalid: "border-rose-400 ring-1 ring-rose-100",
  },
};
