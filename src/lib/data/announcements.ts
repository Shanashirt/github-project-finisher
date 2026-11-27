import type { Announcement } from "@/lib/types";

export const announcements: Announcement[] = [
  {
    id: "announcement-001",
    title: "Welcome to the ELCSA Community",
    content:
      "Stay connected with worship, fellowship and important updates from across the ELCSA community.",
    createdAt: "2026-08-25",
    scopeType: "elcsa",
  },
  {
    id: "announcement-002",
    title: "Development Diocese Fellowship",
    content:
      "Members of the Development Diocese are invited to take part in the upcoming fellowship gathering.",
    createdAt: "2026-08-24",
    scopeType: "diocese",
    scopeId: "diocese-001",
  },
  {
    id: "announcement-003",
    title: "Nyezane Parish Worship Update",
    content:
      "Nyezane Parish members are reminded to join the upcoming worship gathering and fellowship.",
    createdAt: "2026-08-23",
    scopeType: "parish",
    scopeId: "parish-001",
  },
  {
    id: "announcement-004",
    title: "Nyezane Congregation Notice",
    content:
      "Members of the Nyezane congregation are invited to participate in the upcoming congregation fellowship.",
    createdAt: "2026-08-22",
    scopeType: "congregation",
    scopeId: "congregation-003",
  },
  {
    id: "announcement-005",
    title: "Amatigulu Congregation Notice",
    content:
      "Members of the Amatigulu congregation are invited to take note of the upcoming congregation activities.",
    createdAt: "2026-08-21",
    scopeType: "congregation",
    scopeId: "congregation-001",
  },
];