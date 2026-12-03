import { Item } from "@/types";
import { DetailRow, DiagramOrg, ReagentsDiagram } from "./types";

export function filterData(
  org: Item | null,
  arrDataInstitutions: DiagramOrg[],
  arrDataTopCharts: ReagentsDiagram[]
) {
  /*   const institutions = arrDataInstitutions.filter(
    (i) => !org || i.name === org
  ); */
  const topChart = arrDataTopCharts.map((r) => ({ ...r }));
  const details = arrDataInstitutions.map((i) => ({
    name: i?.organization?.name,
    value: i.summ,
  }));
  return { topChart, details };
}
