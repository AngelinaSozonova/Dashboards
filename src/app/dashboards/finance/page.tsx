"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import Chip from "@/ui-components/Chip/Chip";
import DatePicker from "@/ui-components/DatePicker/DatePicker";
import SearchSelect from "@/ui-components/SearchSelect/SearchSelect";
import { formatMoney } from "@/helpers";
import PieTooltip from "@/ui-components/Tooltips/PieTooltip/PieTooltip";
import BarTooltip from "@/ui-components/Tooltips/BarTooltip/BarTooltip";
import { InstitutionSlice, TopReagentRow } from "./types";
import { filterData } from "./utils";
import axios from "axios";
import { Item } from "@/types";

export default function FinanceDashboard() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [organization, setOrganization] = useState<Item | null>(null);

  const [organizations, setOrganizations] = useState<Item[]>([]);

  const [dataDiagramOrg, setDataDiagramOrg] = useState([]);
  const [dataDiagramReagents, setDataDiagramReagents] = useState([]);
  const [kpi, setKpi] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [topOrg, setTopOrg] = useState<Item | null>(null);

  const activeCount = [dateFrom, dateTo, organization].filter(Boolean).length;
  const hasFilters = activeCount > 0;

  const resetAll = () => {
    setDateFrom("");
    setDateTo("");
    setOrganization(null);
  };

  const { topChart, details } = useMemo(
    () => filterData(organization, dataDiagramOrg, dataDiagramReagents),
    [organization, dataDiagramOrg, dataDiagramReagents]
  );

  useEffect(() => {
    let isMounted = true;

    const config = {
      auth: {
        username: "ExchangeUser",
        password: "",
      },
      headers: {
        "Content-Type": "application/json",
      },
    };

    const fetchAllData = async () => {
      try {
        const orgResponse = await axios.get(
          "/InfoBase/hs/dashboards/organizations",
          config
        );
        if (isMounted) setOrganizations(orgResponse.data);
      } catch (err) {
        console.log("Ошибка организаций:", err);
      }
    };

    fetchAllData();
  }, []);

  useEffect(() => {
    if (!dateFrom || !dateTo) return;
    let isMounted = true;

    const config = {
      auth: {
        username: "ExchangeUser",
        password: "",
      },
      headers: {
        "Content-Type": "application/json",
      },
      params: {
        dateStart: dateFrom,
        dateEnd: dateTo,
        ...(organization && { organization: organization?.id }),
      },
    };

    const fetchAllData = async () => {
      try {
        const dataResponse = await axios.get(
          "/InfoBase/hs/dashboards/finance",
          config
        );
        if (isMounted) {
          setDataDiagramOrg(dataResponse.data?.diagramOrg || []);
          setDataDiagramReagents(dataResponse.data?.diagramReagents || []);
          setKpi(dataResponse.data?.kpi || null);
          setTableData(dataResponse.data?.table || []);
          setTopOrg(dataResponse.data?.topOrganization || null);
        }
      } catch (err) {
        console.log("Ошибка:", err);
      }
    };

    fetchAllData();
  }, [dateFrom, dateTo, organization]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-800"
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
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          На главную
        </Link>

        <div className="mb-8">
          <h1 className="bg-gradient-to-b from-slate-900 to-slate-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            Финансовый учёт
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Суммы затрат по учреждениям и реактивам
          </p>
        </div>

        {/* Фильтры */}
        <div className="relative z-20 mb-6 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg
                className="h-4 w-4 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z"
                />
              </svg>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Фильтры
              </h2>
              {hasFilters && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
                  {activeCount}
                </span>
              )}
            </div>
            {hasFilters && (
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
              >
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Сбросить всё
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <DatePicker
              label="Дата начала"
              value={dateFrom}
              onChange={setDateFrom}
              color="amber"
            />
            <DatePicker
              label="Дата окончания"
              value={dateTo}
              onChange={setDateTo}
              color="amber"
            />
            <SearchSelect
              label="Организация"
              value={organization}
              onChange={setOrganization}
              options={organizations}
              color="amber"
            />
          </div>
        </div>

        {/* KPI */}
        <div className="animate-content-refresh mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-amber-500" />
              <span className="text-sm font-medium text-slate-600">
                Общая сумма затрат
              </span>
            </div>
            <div className="rounded-lg bg-amber-50 px-3 py-1 text-xl font-bold text-amber-600">
              {/* {formatMoney(total)} */}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-orange-500" />
              <span className="text-sm font-medium text-slate-600">
                Самая затратная больница
              </span>
            </div>
            <div className="rounded-lg bg-orange-50 px-3 py-1 text-sm font-bold text-orange-600">
              {topOrg ? `${topOrg?.name}` : "—"}
            </div>
          </div>
        </div>

        {/* Диаграммы */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Pie */}
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Суммы затрат по учреждениям
            </h2>
            <div className="relative h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={details}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    stroke="#fff"
                    strokeWidth={2}
                    animationDuration={600}
                    animationEasing="ease-out"
                    label={({ percent }: any) =>
                      `${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    labelLine={{ stroke: "#cbd5e1" }}
                  >
                    {details.map((e, index) => (
                      <Cell key={index} fill={"#000"} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={<PieTooltip total={kpi} />}
                    cursor={{ fill: "rgba(245,158,11,0.06)" }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={10}
                    formatter={(v) => (
                      <span className="text-sm text-slate-700">{v}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-10">
                <span className="text-lg font-bold text-slate-900">
                  {kpi && formatMoney(`${kpi}`)}
                </span>
                <span className="text-[10px] uppercase tracking-wide text-slate-400">
                  {kpi && "всего"}
                </span>
              </div>
            </div>
          </div>

          {/* Bar */}
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Топ-5 расходов на реактивы
            </h2>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topChart}
                  layout="vertical"
                  margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
                  barGap={4}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    stroke="#94a3b8"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="reagent"
                    stroke="#94a3b8"
                    tick={{ fontSize: 12 }}
                    width={80}
                  />
                  <Tooltip
                    content={<BarTooltip unit="₽" />}
                    cursor={{ fill: "rgba(245,158,11,0.06)" }}
                  />
                  {/* <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={10}
                    formatter={(v) => (
                      <span className="text-sm text-slate-700">{v}</span>
                    )}
                  /> */}

                  <Bar
                    dataKey="summ"
                    fill={"#000"}
                    radius={[0, 6, 6, 0]}
                    animationDuration={600}
                    animationEasing="ease-out"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Таблица */}
        <div className="animate-content-refresh rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl">
          <div className="border-b border-slate-200/80 p-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Детализация по организациям
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Суммы затрат по каждой организации
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip color="amber">Организаций: {details.length}</Chip>
              <Chip color="orange">Итого: {/* {formatMoney(total)} */}</Chip>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/80 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Организация</th>
                  <th className="px-5 py-3 text-right font-medium">
                    Сумма затрат (руб.)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tableData.length === 0 ? (
                  <tr key={"1"}>
                    <td
                      colSpan={2}
                      className="px-5 py-12 text-center text-slate-400"
                    >
                      Нет данных по выбранным фильтрам
                    </td>
                  </tr>
                ) : (
                  tableData.map((d) => (
                    <tr
                      key={d.organization?.id}
                      className="transition-colors hover:bg-amber-50/40"
                    >
                      <td className="px-5 py-3 font-medium text-slate-900">
                        {d.organization?.name}
                      </td>
                      <td className="px-5 py-3 text-right text-slate-800">
                        {formatMoney(`${d.summ}`)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
