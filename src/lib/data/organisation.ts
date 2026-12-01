import type {
  Diocese,
  Parish,
  Congregation,
  Member,
} from "@/lib/types";
export const dioceses: Diocese[] = [
  {
    id: "diocese-001",
    name: "Development Diocese",
  },
];
export const parishes: Parish[] = [
  {
    id: "parish-001",
    name: "Nyezane Parish",
    dioceseId: "diocese-001",
  },
];
export const congregations: Congregation[] = [
  {
    id: "congregation-001",
    name: "Amatigulu",
    parishId: "parish-001",
  },
  {
    id: "congregation-002",
    name: "Mvutshini",
    parishId: "parish-001",
  },
  {
    id: "congregation-003",
    name: "Nyezane",
    parishId: "parish-001",
  },
  {
    id: "congregation-004",
    name: "Dokodweni",
    parishId: "parish-001",
  },
  {
    id: "congregation-005",
    name: "Mlalazi",
    parishId: "parish-001",
  },
  {
    id: "congregation-006",
    name: "Lambothi",
    parishId: "parish-001",
  },
  {
    id: "congregation-007",
    name: "Thembelihle",
    parishId: "parish-001",
  },
];
export const members: Member[] = [
  {
    id: "member-001",
    firstName: "Demo",
    lastName: "Member",
    email: "demo@example.com",
    congregationId: "congregation-003",
  },
];