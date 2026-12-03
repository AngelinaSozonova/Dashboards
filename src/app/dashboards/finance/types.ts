import { Item } from "@/types";

export interface DiagramOrg {
  organization: Item;
  summ: number;
}

export interface DetailRow {
  name: Item;
  value: number;
}

export interface ReagentsDiagram {
  reagent: Item;
  summ: number;
}

export interface TableData {
  organization: Item;
  summ: number;
}
