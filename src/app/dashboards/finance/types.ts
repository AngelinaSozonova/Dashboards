export interface InstitutionSlice {
  name: string;
  value: number;
  color: string;
}

export interface TopReagentRow {
  name: string;
  [reagent: string]: string | number;
}

export interface DetailRow {
  organization: string;
  summ: number;
}
