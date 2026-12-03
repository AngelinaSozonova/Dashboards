import { Item } from "@/types";
import { CriticalItem, SeriesSlice } from "./types";

export interface ChartSeriesItem extends SeriesSlice {
  name: SeriesSlice["category"];
  value: number;
}

export interface FilteredDataResult {
  items: CriticalItem[];
  series: ChartSeriesItem[];
}

export const filterData = (
  org: Item | null,
  wh: Item | null,
  u: Item | null,
  arrDataCritical: CriticalItem[],
  arrDataSeries: SeriesSlice[]
): FilteredDataResult => {
  const items = arrDataCritical.filter(
    (it) =>
      it.organization != null &&
      (!org || it.organization?.id === org?.id) &&
      (!wh || it.warehouse?.id === wh?.id) /* &&
      (!u || it.nomenclature?.id === u?.id) */
  );
  const factor = org || wh || u ? 0.7 : 1;
  const series = arrDataSeries.map((s) => ({
    ...s,
    name: s.category,
    value: Math.round(s.quanity * factor),
  }));
  return { items, series };
};
