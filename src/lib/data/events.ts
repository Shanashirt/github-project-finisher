import type { Event } from "@/lib/types";
export const events: Event[] = [
  {
    id: "event-001",
    title: "ELCSA Community Gathering",
    description:
      "A gathering open to the wider ELCSA community.",
    date: "2026-09-05",
    scopeType: "elcsa",
  },
  {
    id: "event-002",
    title: "Development Diocese Fellowship Day",
    description:
      "A fellowship gathering for members of the Development Diocese.",
    date: "2026-09-12",
    scopeType: "diocese",
    scopeId: "diocese-001",
  },
  {
    id: "event-003",
    title: "Nyezane Parish Worship Gathering",
    description:
      "A worship gathering for members of Nyezane Parish.",
    date: "2026-09-19",
    scopeType: "parish",
    scopeId: "parish-001",
  },
  {
    id: "event-004",
    title: "Nyezane Congregation Fellowship",
    description:
      "A fellowship event specifically for the Nyezane congregation.",
    date: "2026-09-26",
    scopeType: "congregation",
    scopeId: "congregation-003",
  },
  {
    id: "event-005",
    title: "Amatigulu Congregation Fellowship",
    description:
      "A fellowship event specifically for the Amatigulu congregation.",
    date: "2026-10-03",
    scopeType: "congregation",
    scopeId: "congregation-001",
  },
];