import type { ScopeType } from "@/lib/types";

export type Reminder = {
  id: string;
  title: string;
  description: string;
  date: string;
  scopeType: ScopeType;
  scopeId?: string;
};

export const reminders: Reminder[] = [
  {
    id: "reminder-001",
    title: "Sunday Worship",
    description:
      "Join the ELCSA community for Sunday worship and fellowship.",
    date: "2026-08-30",
    scopeType: "elcsa",
  },
  {
    id: "reminder-002",
    title: "Diocese Fellowship Day",
    description:
      "Remember to attend the upcoming Development Diocese fellowship gathering.",
    date: "2026-09-12",
    scopeType: "diocese",
    scopeId: "diocese-001",
  },
  {
    id: "reminder-003",
    title: "Nyezane Parish Worship",
    description:
      "Nyezane Parish members are reminded about the upcoming worship gathering.",
    date: "2026-09-19",
    scopeType: "parish",
    scopeId: "parish-001",
  },
  {
    id: "reminder-004",
    title: "Congregation Fellowship",
    description:
      "Remember to join the Nyezane congregation fellowship gathering.",
    date: "2026-09-26",
    scopeType: "congregation",
    scopeId: "congregation-003",
  },
  {
    id: "reminder-005",
    title: "Amatigulu Fellowship",
    description:
      "Members of the Amatigulu congregation are reminded about the upcoming fellowship.",
    date: "2026-10-03",
    scopeType: "congregation",
    scopeId: "congregation-001",
  },
];