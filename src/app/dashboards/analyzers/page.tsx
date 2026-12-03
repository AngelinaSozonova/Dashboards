"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Chip from "@/ui-components/Chip/Chip";
import DatePicker from "@/ui-components/DatePicker/DatePicker";
import SearchSelect from "@/ui-components/SearchSelect/SearchSelect";
import BarTooltip from "@/ui-components/Tooltips/BarTooltip/BarTooltip";
import MetricCard from "@/ui-components/MetricCard/MetricCard";
import {
  AnalyzerRow,
  DataDiagramItem,
  DataTableItem,
  UsageItem,
} from "./types";
import { filterData } from "./utils";
import { Item } from "@/types";
import axios from "axios";

const BASE_CHART: AnalyzerRow[] = [
  { name: "Точка 1", ALT: 3, Глюкоза: 2.5, Креатинин: 1.8, Билирубин: 8.5 },
  { name: "Точка 2", ALT: 5.2, Глюкоза: 7.3, Креатинин: 11.1, Билирубин: 12.8 },
  { name: "Точка 3", ALT: 11.5, Глюкоза: 4.6, Креатинин: 1.5, Билирубин: 17.6 },
  {
    name: "Точка 4",
    ALT: 12.3,
    Глюкоза: 15.5,
    Креатинин: 15.5,
    Билирубин: 1.7,
  },
];

const BASE_USAGE: UsageItem[] = [
  { analyzer: "Точка 1", reagent: "Билирубин", unit: "мл", quantity: 340 },
  { analyzer: "Точка 1", reagent: "ALT", unit: "мл", quantity: 120 },
  { analyzer: "Точка 2", reagent: "Креатинин", unit: "мл", quantity: 555 },
  { analyzer: "Точка 2", reagent: "Билирубин", unit: "мл", quantity: 640 },
  { analyzer: "Точка 3", reagent: "Билирубин", unit: "мл", quantity: 880 },
  { analyzer: "Точка 3", reagent: "ALT", unit: "мл", quantity: 575 },
  { analyzer: "Точка 4", reagent: "Глюкоза", unit: "мл", quantity: 775 },
];

// ---------- Главный компонент ----------
export default function AnalyzersDashboard() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [organization, setOrganization] = useState<Item | null>(null);
  const [warehouse, setWarehouse] = useState<Item | null>(null);
  const [analyzer, setAnalyzer] = useState<Item | null>(null);
  const [reagent, setReagent] = useState<Item | null>(null);
  const [unit, setUnit] = useState<Item | null>(null);

  const [organizations, setOrganizations] = useState<Item[]>([]);
  const [warehouses, setWarehouses] = useState<Item[]>([]);
  const [analyzers, setAnalyzers] = useState<Item[]>([]);
  const [nomenclatures, setNomenclatures] = useState<Item[]>([]);
  const [units, setUnits] = useState<Item[]>([]);

  const [dataDiagram, setDataDiagram] = useState<DataDiagramItem[]>([]);
  const [kpi, setKpi] = useState(null);
  const [tableData, setTableData] = useState<DataTableItem[]>([]);
  const [topAnalyzer, setTopAnalyzer] = useState<Item | null>(null);

  const activeCount = [
    dateFrom,
    dateTo,
    organization,
    warehouse,
    analyzer,
    reagent,
    unit,
  ].filter(Boolean).length;
  const hasFilters = activeCount > 0;

  const resetAll = () => {
    setDateFrom("");
    setDateTo("");
    setOrganization(null);
    setWarehouse(null);
    setAnalyzer(null);
    setReagent(null);
    setUnit(null);
  };

  const { chart, usage } = useMemo(
    () =>
      filterData(
        organization,
        warehouse,
        analyzer,
        reagent,
        dataDiagram,
        tableData
      ),
    [organization, warehouse, analyzer, reagent, dataDiagram]
  );

  const total = useMemo(
    () => usage.reduce((s, u) => s + u.quantity, 0),
    [usage]
  );

  const kpiKey = `${dateFrom}|${dateTo}|${organization}|${warehouse}|${analyzer}|${reagent}|${unit}|kpi`;

  useEffect(() => {
    let isMounted = true;
    let timeoutId: NodeJS.Timeout;

    const sleep = (ms: number) =>
      new Promise((resolve) => {
        timeoutId = setTimeout(resolve, ms);
      });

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

      if (!isMounted) return;
      await sleep(500);

      try {
        const whResponse = await axios.get(
          "/InfoBase/hs/dashboards/warehouses",
          config
        );
        if (isMounted) setWarehouses(whResponse.data);
      } catch (err) {
        console.log("Ошибка складов:", err);
      }

      if (!isMounted) return;
      await sleep(500);

      try {
        const unitResponse = await axios.get(
          "/InfoBase/hs/dashboards/unit",
          config
        );
        if (isMounted) setUnits(unitResponse.data);
      } catch (err) {
        console.log("Ошибка единицы измерения:", err);
      }

      if (!isMounted) return;
      await sleep(500);

      try {
        const analyzersResponse = await axios.get(
          "/InfoBase/hs/dashboards/analyzers",
          config
        );
        if (isMounted) {
          setAnalyzers(analyzersResponse.data);
        }
      } catch (err) {
        console.log("Ошибка:", err);
      } finally {
        if (isMounted) console.log("ОК");
      }

      if (!isMounted) return;
      await sleep(500);

      try {
        const nomenclaturesResponse = await axios.get(
          "/InfoBase/hs/dashboards/nomenclature",
          config
        );
        if (isMounted) {
          setNomenclatures(nomenclaturesResponse.data);
        }
      } catch (err) {
        console.log("Ошибка:", err);
      } finally {
        if (isMounted) console.log("ОК");
      }
    };

    fetchAllData();

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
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
        ...(warehouse && { warehouse: warehouse?.id }),
        ...(unit && { unit: unit?.id }),
        ...(analyzer && { analyzers: analyzer?.id }),
        ...(reagent && { nomenclature: reagent?.id }),
      },
    };

    const fetchAllData = async () => {
      try {
        const dataResponse = await axios.get(
          "/InfoBase/hs/dashboards/flowAnalyzers",
          config
        );
        if (isMounted) {
          setDataDiagram(dataResponse.data?.diagram || []);
          setKpi(dataResponse.data?.kpi || null);
          setTableData(dataResponse.data?.table || []);
          setTopAnalyzer(dataResponse.data?.topAnalyzer || null);
        }
      } catch (err) {
        console.log("Ошибка:", err);
      }
    };

    fetchAllData();
  }, [dateFrom, dateTo, organization, warehouse, unit, analyzer, reagent]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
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
            Расход по анализаторам
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Потребление реагентов каждым прибором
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
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-700 ring-1 ring-inset ring-violet-200">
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DatePicker
              label="Дата начала"
              value={dateFrom}
              onChange={setDateFrom}
            />
            <DatePicker
              label="Дата окончания"
              value={dateTo}
              onChange={setDateTo}
            />
            <SearchSelect
              label="Организация"
              value={organization}
              onChange={setOrganization}
              options={organizations}
            />
            <SearchSelect
              label="Склад"
              value={warehouse}
              onChange={setWarehouse}
              options={warehouses}
            />
            <SearchSelect
              label="Анализатор"
              value={analyzer}
              onChange={setAnalyzer}
              options={analyzers}
            />
            <SearchSelect
              label="Номенклатура"
              value={reagent}
              onChange={setReagent}
              options={nomenclatures}
            />
            <SearchSelect
              label="Ед. изм."
              value={unit}
              onChange={setUnit}
              options={units}
            />
          </div>
        </div>

        {/* KPI */}
        <div
          key={kpiKey}
          className="animate-content-refresh mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <MetricCard
            label="Всего израсходовано"
            value={kpi || ""}
            accent="text-violet-600"
            bg="bg-violet-50"
            dot="bg-violet-500"
          />
          <MetricCard
            label="Топ-анализатор"
            value={topAnalyzer?.name || ""}
            accent="text-indigo-600"
            bg="bg-indigo-50"
            dot="bg-indigo-500"
            text="text-sm"
          />
        </div>

        {/* Диаграмма */}
        <div className="mb-6 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Потребление реактивов по анализаторам
          </h2>
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dataDiagram}
                layout="vertical"
                margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e2e8f0"
                  horizontal={false}
                />
                <XAxis type="number" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="analyzer.name"
                  stroke="#94a3b8"
                  tick={{ fontSize: 12 }}
                  width={80}
                />
                <Tooltip
                  content={<BarTooltip unit="мл" />}
                  cursor={{ fill: "rgba(139,92,246,0.06)" }}
                />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  iconSize={10}
                  formatter={(v) => (
                    <span className="text-sm text-slate-700">{v}</span>
                  )}
                />
                <Bar
                  dataKey="quantity"
                  name="Расход"
                  fill="#0EA5E9"
                  radius={[0, 6, 6, 0]}
                  barSize={28}
                  animationDuration={600}
                  animationEasing="ease-out"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Таблица */}
        <div className="animate-content-refresh rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl">
          <div className="border-b border-slate-200/80 p-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Использованные реактивы
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Детализация по каждому анализатору
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip color="violet">Записей: {usage.length}</Chip>
              <Chip color="indigo">Всего: {total}</Chip>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/80 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Анализатор</th>
                  <th className="px-5 py-3 font-medium">Номенклатура</th>
                  <th className="px-5 py-3 font-medium">Ед. измерения</th>
                  <th className="px-5 py-3 text-right font-medium">
                    Количество
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {usage.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-12 text-center text-slate-400"
                    >
                      Нет данных по выбранным фильтрам
                    </td>
                  </tr>
                ) : (
                  usage.map((u, i) => (
                    <tr
                      key={`${u.analyzer}-${u.nomenclature}-${i}`}
                      className="transition-colors hover:bg-violet-50/40"
                    >
                      <td className="px-5 py-3 text-slate-800">
                        {u.analyzer?.name}
                      </td>
                      <td className="px-5 py-3 font-medium text-slate-900">
                        {u.nomenclature?.name}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {u.unit?.name}
                      </td>
                      <td className="px-5 py-3 text-right font-medium text-slate-900">
                        {u.quantity}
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
