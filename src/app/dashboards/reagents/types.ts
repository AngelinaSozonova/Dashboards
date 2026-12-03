import { Item } from "@/types";

export interface SeriesSlice {
  category: string;
  quanity: number;
  color: string;
}

export interface CriticalItem {
  organization: Item | null;
  warehouse: Item | null;
  nomenclature: Item | null;
  unit: Item | null;
  series: string;
  expiryDate: string;
  status?: "expired" | "expiring";
}
