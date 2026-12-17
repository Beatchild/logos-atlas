import type { EraId } from "@/domain/types";

export type ThinkerField =
  | "theology"
  | "philosophy"
  | "science"
  | "literature"
  | "art-music"
  | "statecraft"
  | "georgia";

export interface DirectoryThinker {
  id: string;
  year: string;
  yearNum: number;
  era: EraId;
  field: ThinkerField;
  linkedNodeId: string;
  isCore?: boolean;
  ka: { name: string; role: string };
  en: { name: string; role: string };
}

/** Compact tuple: [id, year, yearNum, era, field, linkedNodeId, nameKa, roleKa, nameEn, roleEn] */
export type CompactThinkerTuple = [
  string,
  string,
  number,
  EraId,
  ThinkerField,
  string,
  string,
  string,
  string,
  string,
];

export function expandTuples(tuples: CompactThinkerTuple[]): DirectoryThinker[] {
  return tuples.map(([id, year, yearNum, era, field, linkedNodeId, nameKa, roleKa, nameEn, roleEn]) => ({
    id,
    year,
    yearNum,
    era,
    field,
    linkedNodeId,
    ka: { name: nameKa, role: roleKa },
    en: { name: nameEn, role: roleEn },
  }));
}
