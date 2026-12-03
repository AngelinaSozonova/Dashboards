import { Item } from "@/types";

export interface AnalyzerRow {
  name: string;
  [reagent: string]: string | number;
}

export interface UsageItem {
  analyzer: string;
  reagent: string;
  unit: string;
  quantity: number;
}

export interface DataDiagramItem {
  analyzer: Item;
  quantity: number;
  unit: Item;
  organization: Item;
  warehouse: Item;
  nomenclature: Item;
}

export interface DataTableItem {
  analyzer: Item;
  quantity: number;
  unit: Item;
  nomenclature: Item;
}
