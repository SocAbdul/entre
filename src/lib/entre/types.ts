export type Lang = "es" | "en";

export type Side = "inbound" | "outbound";

export type Relation =
  | "boss"
  | "landlord"
  | "friend"
  | "family"
  | "stranger"
  | "partner"
  | "client"
  | "classmate";

export type MoveId =
  | "scope_fog"
  | "guilt"
  | "urgency"
  | "dump"
  | "shift"
  | "precedent"
  | "flattery"
  | "public"
  | "money_fog"
  | "authority"
  | "affection"
  | "sunk"
  | "dichotomy"
  | "trap"
  | "ambiguity"
  | "apology"
  | "bind";

export type GapId =
  | "no_price"
  | "no_deadline"
  | "no_exit"
  | "no_scope"
  | "mismatch"
  | "unsafe_pay"
  | "uncited_rule";

export type Level = "clear" | "nuance" | "pressure" | "risk";

export type Range = {
  start: number;
  end: number;
  move: MoveId;
};

export type FoundMove = {
  id: MoveId;
  quotes: string[];
  weight: number;
};

export type Hints = {
  task: string | null;
  extraTask: string | null;
  when: string | null;
  price: string | null;
};

export type Invoice = {
  hoursMin: number;
  hoursMax: number;
  precedent: 0 | 1 | 2 | 3;
  load: 0 | 1 | 2 | 3;
  money: boolean;
};

export type Reading = {
  level: Level;
  intensity: number;
  moves: FoundMove[];
  ranges: Range[];
  gaps: GapId[];
  commits: string[];
  hints: Hints;
  invoice: Invoice;
  clarity: number;
};

export type Example = {
  id: string;
  side: Side;
  relation: Relation;
  text: string;
};
