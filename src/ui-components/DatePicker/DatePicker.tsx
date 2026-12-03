"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { DatePickerColor, PALETTES } from "../constants";

export const MONTHS_RU = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];
export const WEEKDAYS_RU = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function parseISODate(s: string): Date | null {
  if (!s) return null;
  const [y, m, d] = s.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  )
    return null;
  return date;
}

export function formatHuman(s: string) {
  const d = parseISODate(s);
  return d
    ? d.toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";
}

export function formatTyping(s: string) {
  const d = parseISODate(s);
  return d ? toISODate(d).split("-").reverse().join(".") : "";
}

// Принимает "28.11.2026", "28/11/2026", "28-11-2026", "28.11.26"
export function parseHumanInput(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const m = trimmed.match(/^(\d{1,2})[./\-](\d{1,2})[./\-](\d{2,4})$/);
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  let year = Number(m[3]);
  if (year < 100) year += year < 50 ? 2000 : 1900;
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > 31) return null;
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  )
    return null;
  return toISODate(date);
}

// Маска: "28112" → "28.1.12", "28112026" → "28.11.2026"
export function maskInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  const parts: string[] = [];
  if (digits.length > 0) parts.push(digits.slice(0, 2));
  if (digits.length > 2) parts.push(digits.slice(2, 4));
  if (digits.length > 4) parts.push(digits.slice(4, 8));
  return parts.join(".");
}

function buildMonthMatrix(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startWeekday = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<{ date: Date | null }> = [];
  for (let i = 0; i < startWeekday; i++) cells.push({ date: null });
  for (let d = 1; d <= daysInMonth; d++)
    cells.push({ date: new Date(year, month, d) });
  while (cells.length % 7 !== 0) cells.push({ date: null });
  return cells;
}

export interface DatePickerProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  color?: DatePickerColor;
  placeholder?: string;
}

const DatePicker = memo(function DatePicker({
  label,
  value,
  onChange,
  color = "violet",
  placeholder = "дд.мм.гггг",
}: DatePickerProps) {
  const p = PALETTES[color];
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [invalid, setInvalid] = useState(false);
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState<Date>(
    () =>
      parseISODate(value) ?? new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open)
      setViewDate(
        parseISODate(value) ??
          new Date(today.getFullYear(), today.getMonth(), 1)
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        if (typing) commitTyping();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typing, draft]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        cancelTyping();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typing) requestAnimationFrame(() => inputRef.current?.focus());
  }, [typing]);

  const startTyping = () => {
    setTyping(true);
    setDraft(formatTyping(value));
    setInvalid(false);
    setOpen(false);
  };

  const commitTyping = () => {
    const parsed = parseHumanInput(draft);
    if (parsed === "") {
      onChange("");
      setTyping(false);
      setInvalid(false);
    } else if (parsed) {
      onChange(parsed);
      setTyping(false);
      setInvalid(false);
    } else {
      setInvalid(true);
    }
  };

  const cancelTyping = () => {
    setTyping(false);
    setDraft("");
    setInvalid(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDraft(maskInput(e.target.value));
    setInvalid(false);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitTyping();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelTyping();
      setOpen(false);
    }
  };

  const cells = useMemo(
    () => buildMonthMatrix(viewDate.getFullYear(), viewDate.getMonth()),
    [viewDate]
  );
  const todayISO = toISODate(today);

  const prevMonth = () =>
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  const nextMonth = () =>
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  const prevYear = () =>
    setViewDate(new Date(viewDate.getFullYear() - 1, viewDate.getMonth(), 1));
  const nextYear = () =>
    setViewDate(new Date(viewDate.getFullYear() + 1, viewDate.getMonth(), 1));

  const fieldClasses = `flex w-full items-center gap-2 rounded-xl border bg-white px-3 py-2 text-left text-sm shadow-sm transition-all duration-200 outline-none focus-within:outline-none ${
    invalid
      ? p.invalid
      : open
        ? `${p.borderOpen} ${p.ring}`
        : value || typing
          ? p.borderActive
          : `border-slate-200 ${p.border} hover:shadow-md ${p.ringSoft}`
  }`;

  return (
    <div ref={wrapperRef} className="relative flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </span>

      <div className={fieldClasses}>
        {/* Клик по иконке — открыть календарь */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTyping(false);
            setOpen((o) => !o);
          }}
          className={`shrink-0 ${p.icon} outline-none`}
          aria-label="Открыть календарь"
          tabIndex={-1}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
            />
          </svg>
        </button>

        {/* Текстовая зона — либо input, либо отображение */}
        {typing ? (
          <input
            ref={inputRef}
            type="text"
            inputMode="numeric"
            value={draft}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
            onBlur={commitTyping}
            placeholder="дд.мм.гггг"
            className={`flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 ${invalid ? "text-rose-600" : ""}`}
            aria-label={label}
          />
        ) : (
          <button
            type="button"
            onClick={startTyping}
            className="flex-1 cursor-text truncate text-left text-sm outline-none"
          >
            <span className={value ? "text-slate-900" : "text-slate-400"}>
              {value ? formatHuman(value) : placeholder}
            </span>
          </button>
        )}

        {/* Кнопка очистки или «календарик» справа */}
        {value && !typing ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800"
            aria-label={`Очистить ${label}`}
          >
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTyping(false);
              setOpen((o) => !o);
            }}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            aria-label="Открыть календарь"
            tabIndex={-1}
          >
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </button>
        )}
      </div>

      {invalid && (
        <span className="text-xs text-rose-600">Неверный формат даты</span>
      )}
      {open && (
        <div className="animate-dropdown absolute left-0 top-full z-40 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl ring-1 ring-black/5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prevYear}
                className={`flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors ${p.navHover} ${p.navHoverText}`}
                aria-label="Предыдущий год"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18.75 19.5l-7.5-7.5 7.5-7.5M5.25 19.5l7.5-7.5-7.5-7.5"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={prevMonth}
                className={`flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors ${p.navHover} ${p.navHoverText}`}
                aria-label="Предыдущий месяц"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
              </button>
            </div>
            <div className="text-sm font-semibold text-slate-900">
              {MONTHS_RU[viewDate.getMonth()]} {viewDate.getFullYear()}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={nextMonth}
                className={`flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors ${p.navHover} ${p.navHoverText}`}
                aria-label="Следующий месяц"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextYear}
                className={`flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors ${p.navHover} ${p.navHoverText}`}
                aria-label="Следующий год"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5.25 4.5l7.5 7.5-7.5 7.5M18.75 4.5l-7.5 7.5 7.5 7.5"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-medium uppercase tracking-wide text-slate-400">
            {WEEKDAYS_RU.map((d) => (
              <span key={d} className="py-1">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((cell, i) => {
              if (!cell.date) return <span key={i} className="h-9" />;
              const iso = toISODate(cell.date);
              const isSelected = value === iso;
              const isToday = iso === todayISO;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`flex h-9 w-full items-center justify-center rounded-lg text-sm transition-all outline-none focus:outline-none focus-visible:ring-2 ${
                    isSelected
                      ? `${p.selectedGradient} font-semibold text-white shadow-md ${p.focusRing}`
                      : isToday
                        ? `${p.today} font-semibold ring-1 ring-inset ${p.todayHover} ${p.focusRing}`
                        : `text-slate-700 ${p.dayHover} ${p.dayHoverText} ${p.focusRing}`
                  }`}
                >
                  {cell.date.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => {
                onChange(toISODate(new Date()));
                setOpen(false);
              }}
              className={`rounded-lg px-2 py-1 text-xs font-medium transition-colors ${p.todayBtn} ${p.todayBtnHover} outline-none focus-visible:ring-2 ${p.focusRing}`}
            >
              Сегодня
            </button>
            <button
              type="button"
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className="rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Очистить
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

export default DatePicker;
