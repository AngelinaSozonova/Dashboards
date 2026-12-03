"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Chip from "@/ui-components/Chip/Chip";
import MetricCard from "@/ui-components/MetricCard/MetricCard";
import { CriticalItem, SeriesSlice } from "./types";
import { filterData } from "./utils";
import SearchSelect from "@/ui-components/SearchSelect/SearchSelect";
import PieTooltip from "@/ui-components/Tooltips/PieTooltip/PieTooltip";
import { Item } from "@/types";
import axios from "axios";

interface KpiItem {
  expired: number;
  total: number;
  expiringIn7Days: number;
}

export default function ReagentsDashboard() {
  const [organization, setOrganization] = useState<Item | null>(null);
  const [warehouse, setWarehouse] = useState<Item | null>(null);
  const [nomenclature, setNomenclature] = useState<Item | null>(null);

  const [organizations, setOrganizations] = useState<Item[]>([]);
  const [warehouses, setWarehouses] = useState<Item[]>([]);
  const [nomenclatures, setNomenclatures] = useState<Item[]>([]);

  const [dataDiagram, setDataDiagram] = useState<SeriesSlice[]>([]);
  const [kpi, setKpi] = useState<KpiItem | null>(null);
  const [tableData, setTableData] = useState<CriticalItem[]>([]);

  const activeCount = [organization, warehouse, nomenclature].filter(
    Boolean
  ).length;
  const hasFilters = activeCount > 0;

  const resetAll = () => {
    setOrganization(null);
    setWarehouse(null);
    setNomenclature(null);
  };

  const { items, series } = useMemo(
    () =>
      filterData(organization, warehouse, nomenclature, tableData, dataDiagram),
    [organization, warehouse, nomenclature, dataDiagram, tableData]
  );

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
        const nomenclatureResponse = await axios.get(
          "/InfoBase/hs/dashboards/nomenclature",
          config
        );
        if (isMounted) setNomenclatures(nomenclatureResponse.data);
      } catch (err) {
        console.log("Ошибка:", err);
      }

      if (!isMounted) return;
      await sleep(500);

      try {
        const dataResponse = await axios.get(
          "/InfoBase/hs/dashboards/remains",
          config
        );
        if (isMounted) {
          setDataDiagram(dataResponse.data?.diagram || []);
          setKpi(dataResponse.data?.kpi || null);
          setTableData(dataResponse.data?.critical || []);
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
        ...(organization && { organization: organization?.id }),
        ...(warehouse && { organization: warehouse?.id }),
        ...(nomenclature && { organization: nomenclature?.id }),
      },
    };

    const fetchAllData = async () => {
      try {
        const dataResponse = await axios.get(
          "/InfoBase/hs/dashboards/remains",
          config
        );
        if (isMounted) {
          setDataDiagram(dataResponse.data?.diagram || []);
          setKpi(dataResponse.data?.kpi || null);
          setTableData(dataResponse.data?.critical || []);
        }
      } catch (err) {
        console.log("Ошибка:", err);
      }
    };

    fetchAllData();
  }, [organization, warehouse, nomenclature]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-b from-slate-50 via-white to-slate-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />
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
          <h1 className="bg-linear-to-b from-slate-900 to-slate-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            Остатки реактивов
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Актуальные данные на текущую дату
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
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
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
            <SearchSelect
              label="Организация"
              value={organization}
              onChange={setOrganization}
              options={organizations}
              color="emerald"
            />
            <SearchSelect
              label="Склад"
              value={warehouse}
              onChange={setWarehouse}
              options={warehouses}
              color="emerald"
            />
            <SearchSelect
              label="Номенклатура"
              value={nomenclature}
              onChange={setNomenclature}
              options={nomenclatures}
              color="emerald"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="animate-content-refresh flex flex-col gap-4">
              <MetricCard
                label="Всего остаток"
                value={kpi?.total || 0}
                accent="text-emerald-600"
                bg="bg-emerald-50"
                dot="bg-emerald-500"
              />
              <MetricCard
                label="Просрочено"
                value={kpi?.expired || 0}
                accent="text-rose-600"
                bg="bg-rose-50"
                dot="bg-rose-500"
              />
              <MetricCard
                label="Истекает через 7 дней"
                value={kpi?.expiringIn7Days || 0}
                accent="text-amber-600"
                bg="bg-amber-50"
                dot="bg-amber-500"
              />
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
                Распределение по сериям
              </h2>

              <div className="relative h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={series}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={95}
                      paddingAngle={2}
                      minAngle={5}
                      stroke="#fff"
                      strokeWidth={2}
                      animationDuration={500}
                      animationEasing="ease-out"
                      isAnimationActive
                    >
                      {series.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={<PieTooltip total={kpi?.total} />}
                      cursor={{ fill: "rgba(16,185,129,0.06)" }}
                      wrapperStyle={{ zIndex: 50 }}
                    />
                    <Legend
                      verticalAlign="bottom"
                      iconType="circle"
                      iconSize={10}
                      formatter={(value) => (
                        <span className="text-sm text-slate-700">{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-10">
                  <span className="text-2xl font-bold text-slate-900">
                    {kpi?.total}
                  </span>
                  <span className="text-[10px] uppercase tracking-wide text-slate-400">
                    всего
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-content-refresh rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl">
            <div className="border-b border-slate-200/80 p-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Критические остатки
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Просроченные и истекающие реактивы
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Chip color="amber">Просрочено: {kpi?.expired}</Chip>
                <Chip color="yellow">Истекает: {kpi?.expiringIn7Days}</Chip>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/80 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Организация</th>
                    <th className="px-5 py-3 font-medium">Склад</th>
                    <th className="px-5 py-3 font-medium">Номенклатура</th>
                    <th className="px-5 py-3 font-medium">Ед. изм.</th>
                    <th className="px-5 py-3 font-medium">Серия</th>
                    <th className="px-5 py-3 font-medium">Срок годности</th>
                    <th className="px-5 py-3 font-medium">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center text-slate-400"
                      >
                        Нет критических остатков
                      </td>
                    </tr>
                  ) : (
                    items.map((item, i) => {
                      const date = new Date(item.expiryDate).toLocaleDateString(
                        "ru-RU"
                      );
                      return (
                        <tr
                          key={`${item.nomenclature}-${i}`}
                          className="transition-colors hover:bg-emerald-50/40"
                        >
                          <td className="px-5 py-3 text-slate-800">
                            {item.organization?.name}
                          </td>
                          <td className="px-5 py-3 text-slate-600">
                            {item.warehouse?.name}
                          </td>
                          <td className="px-5 py-3 font-medium text-slate-900">
                            {item.nomenclature?.name}
                          </td>
                          <td className="px-5 py-3 text-slate-600">
                            {item.unit?.name}
                          </td>
                          <td className="px-5 py-3 text-slate-600">
                            {item.series}
                          </td>
                          <td className="px-5 py-3 text-slate-600">{date}</td>
                          <td className="px-5 py-3">
                            {item.status === "expired" ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-200">
                                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                                Просрочено
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                Истекает
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
