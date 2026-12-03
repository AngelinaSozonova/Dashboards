import { Item } from "@/types";
import { DetailRow, InstitutionSlice, TopReagentRow } from "./types";

export function filterData(
  org: Item | null,
  arrDataInstitutions: InstitutionSlice[],
  arrDataTopCharts: TopReagentRow[]
) {
  /*   const institutions = arrDataInstitutions.filter(
    (i) => !org || i.name === org
  ); */
  const topChart = arrDataTopCharts.map((r) => ({ ...r }));
  const details: DetailRow[] = arrDataInstitutions.map((i) => ({
    name: i?.organization?.name,
    value: i.summ,
  }));
  return { topChart, details };
}
