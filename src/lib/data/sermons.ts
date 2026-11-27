import type { Sermon } from "@/lib/types";

export const sermons: Sermon[] = [
  {
    id: "sermon-001",
    title: "Walking Together in Faith",
    description:
      "A message of faith, unity and hope for the wider ELCSA community.",
    date: "2026-08-30",
    scopeType: "elcsa",
  },
  {
    id: "sermon-002",
    title: "Serving One Another",
    description:
      "A reflection on Christian fellowship, service and our responsibility to one another.",
    date: "2026-09-06",
    scopeType: "diocese",
    scopeId: "diocese-001",
  },
  {
    id: "sermon-003",
    title: "Faith in the Family",
    description:
      "A message encouraging families and communities to grow together in faith.",
    date: "2026-09-13",
    scopeType: "parish",
    scopeId: "parish-001",
  },
  {
    id: "sermon-004",
    title: "Rooted in Christ",
    description:
      "A congregation-focused message about remaining rooted in Christ through worship and fellowship.",
    date: "2026-09-20",
    scopeType: "congregation",
    scopeId: "congregation-003",
  },
  {
    id: "sermon-005",
    title: "Hope for the Journey",
    description:
      "A message of encouragement for the journey of faith and the challenges we face together.",
    date: "2026-09-27",
    scopeType: "congregation",
    scopeId: "congregation-001",
  },
];