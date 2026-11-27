import type { ScopeType } from "@/lib/types";

export type AlmanakEntry = {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  scopeType: ScopeType;
  scopeId?: string;
};

export const almanak: AlmanakEntry[] = [
  {
    id: "almanak-001",
    title: "Sunday Worship",
    description:
      "Weekly worship service for the ELCSA community.",
    date: "2026-08-30",
    category: "Worship",
    scopeType: "elcsa",
  },
  {
    id: "almanak-002",
    title: "Development Diocese Fellowship Day",
    description:
      "A day of fellowship and connection across the Development Diocese.",
    date: "2026-09-12",
    category: "Fellowship",
    scopeType: "diocese",
    scopeId: "diocese-001",
  },
  {
    id: "almanak-003",
    title: "Nyezane Parish Worship Gathering",
    description:
      "A special worship gathering for members of Nyezane Parish.",
    date: "2026-09-19",
    category: "Worship",
    scopeType: "parish",
    scopeId: "parish-001",
  },
  {
    id: "almanak-004",
    title: "Nyezane Congregation Fellowship",
    description:
      "A fellowship gathering for members of the Nyezane congregation.",
    date: "2026-09-26",
    category: "Fellowship",
    scopeType: "congregation",
    scopeId: "congregation-003",
  },
  {
    id: "almanak-005",
    title: "Amatigulu Congregation Fellowship",
    description:
      "A fellowship gathering for members of the Amatigulu congregation.",
    date: "2026-10-03",
    category: "Fellowship",
    scopeType: "congregation",
    scopeId: "congregation-001",
  },
];