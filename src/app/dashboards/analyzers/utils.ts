import { Item } from "@/types";
import {
  AnalyzerRow,
  DataDiagramItem,
  DataTableItem,
  UsageItem,
} from "./types";

export function filterData(
  org: Item | null,
  wh: Item | null,
  analyzer: Item | null,
  nomenclature: Item | null,
  arrDataChart: DataDiagramItem[],
  arrDataUsage: DataTableItem[]
) {
  const chart = arrDataChart.map((r) => ({ ...r }));
  /*     .filter((r) => {
      return (
        (!analyzer || r.analyzer?.id === analyzer?.id) &&
        (!org || r.organization?.id === org?.id) &&
        (!wh || r.warehouse?.id === wh?.id) &&
        (!nomenclature || r.nomenclature?.id === nomenclature?.id)
      );
    }) */

  const usage = arrDataUsage.filter(
    (u) =>
      (!analyzer || u.analyzer?.id === analyzer?.id) &&
      (!nomenclature || u.nomenclature?.id === nomenclature?.id)
  );
  return { chart, usage };
}
